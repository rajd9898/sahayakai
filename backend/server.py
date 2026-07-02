"""SahayakAI Backend - FastAPI + MongoDB + Emergent LLM (Gemini 3 Flash)."""

from fastapi import FastAPI, APIRouter, HTTPException, Depends, status
from fastapi.security import HTTPBearer, HTTPAuthorizationCredentials
from fastapi.responses import StreamingResponse
from dotenv import load_dotenv
from starlette.middleware.cors import CORSMiddleware
from motor.motor_asyncio import AsyncIOMotorClient
from pydantic import BaseModel, Field, EmailStr, ConfigDict
from typing import List, Optional, Dict, Any
from datetime import datetime, timezone, timedelta
from pathlib import Path
import os
import uuid
import logging
import json
import bcrypt
import jwt as pyjwt
import asyncio

from schemes_data import SCHEMES, evaluate_eligibility

ROOT_DIR = Path(__file__).parent
load_dotenv(ROOT_DIR / ".env")

# ---------- Config ----------
MONGO_URL = os.environ["MONGO_URL"]
DB_NAME = os.environ["DB_NAME"]
JWT_SECRET = os.environ.get("JWT_SECRET", "dev-secret")
JWT_ALGORITHM = os.environ.get("JWT_ALGORITHM", "HS256")
EMERGENT_LLM_KEY = os.environ.get("EMERGENT_LLM_KEY", "")
ADMIN_EMAIL = os.environ.get("ADMIN_EMAIL", "admin@sahayakai.in")
ADMIN_PASSWORD = os.environ.get("ADMIN_PASSWORD", "Admin@12345")

client = AsyncIOMotorClient(MONGO_URL)
db = client[DB_NAME]

app = FastAPI(title="SahayakAI API")
api = APIRouter(prefix="/api")
security = HTTPBearer(auto_error=False)

logging.basicConfig(level=logging.INFO, format="%(asctime)s %(levelname)s %(message)s")
logger = logging.getLogger("sahayakai")

# ---------- Models ----------
class SignupIn(BaseModel):
    name: str
    email: EmailStr
    password: str = Field(min_length=6)

class LoginIn(BaseModel):
    email: EmailStr
    password: str

class ProfileIn(BaseModel):
    model_config = ConfigDict(extra="ignore")
    age: Optional[int] = None
    gender: Optional[str] = None
    state: Optional[str] = None
    district: Optional[str] = None
    occupation: Optional[str] = None
    income: Optional[int] = None
    category: Optional[str] = None
    is_student: bool = False
    is_disabled: bool = False
    is_farmer: bool = False
    is_senior: bool = False
    language: Optional[str] = "en"

class ChatIn(BaseModel):
    message: str
    session_id: Optional[str] = None

class SchemeIn(BaseModel):
    id: Optional[str] = None
    name: str
    name_hi: Optional[str] = ""
    category: str
    level: str = "Central"
    state: Optional[str] = None
    short_description: str
    benefits: List[str] = []
    eligibility_text: List[str] = []
    eligibility_rules: Dict[str, Any] = {}
    documents: List[str] = []
    application_steps: List[str] = []
    official_link: str = ""
    processing_time: str = ""
    tags: List[str] = []


# ---------- Helpers ----------
def hash_password(p: str) -> str:
    return bcrypt.hashpw(p.encode(), bcrypt.gensalt()).decode()

def verify_password(p: str, hashed: str) -> bool:
    try:
        return bcrypt.checkpw(p.encode(), hashed.encode())
    except Exception:
        return False

def create_token(user_id: str, role: str) -> str:
    payload = {
        "sub": user_id,
        "role": role,
        "exp": datetime.now(timezone.utc) + timedelta(days=30),
    }
    return pyjwt.encode(payload, JWT_SECRET, algorithm=JWT_ALGORITHM)

async def get_current_user(cred: HTTPAuthorizationCredentials = Depends(security)):
    if not cred:
        raise HTTPException(401, "Not authenticated")
    try:
        payload = pyjwt.decode(cred.credentials, JWT_SECRET, algorithms=[JWT_ALGORITHM])
    except pyjwt.PyJWTError:
        raise HTTPException(401, "Invalid token")
    user = await db.users.find_one({"id": payload["sub"]}, {"_id": 0, "password": 0})
    if not user:
        raise HTTPException(401, "User not found")
    return user

async def require_admin(user=Depends(get_current_user)):
    if user.get("role") != "admin":
        raise HTTPException(403, "Admin only")
    return user

def public_user(u: dict) -> dict:
    return {
        "id": u["id"],
        "name": u.get("name"),
        "email": u.get("email"),
        "role": u.get("role", "citizen"),
        "profile": u.get("profile", {}),
        "onboarded": u.get("onboarded", False),
    }


# ---------- Startup: seed schemes + admin ----------
@app.on_event("startup")
async def startup():
    # Seed schemes if empty
    count = await db.schemes.count_documents({})
    if count == 0:
        for s in SCHEMES:
            doc = {**s, "created_at": datetime.now(timezone.utc).isoformat()}
            await db.schemes.insert_one(doc)
        logger.info(f"Seeded {len(SCHEMES)} schemes")
    # Seed admin
    existing = await db.users.find_one({"email": ADMIN_EMAIL})
    if not existing:
        admin = {
            "id": str(uuid.uuid4()),
            "name": "SahayakAI Admin",
            "email": ADMIN_EMAIL,
            "password": hash_password(ADMIN_PASSWORD),
            "role": "admin",
            "onboarded": True,
            "profile": {},
            "created_at": datetime.now(timezone.utc).isoformat(),
        }
        await db.users.insert_one(admin)
        logger.info(f"Seeded admin: {ADMIN_EMAIL}")


@app.on_event("shutdown")
async def shutdown():
    client.close()


# ---------- Public ----------
@api.get("/")
async def root():
    return {"message": "SahayakAI API", "version": "1.0"}


# ---------- Auth ----------
@api.post("/auth/signup")
async def signup(body: SignupIn):
    if await db.users.find_one({"email": body.email.lower()}):
        raise HTTPException(400, "Email already registered")
    user = {
        "id": str(uuid.uuid4()),
        "name": body.name,
        "email": body.email.lower(),
        "password": hash_password(body.password),
        "role": "citizen",
        "onboarded": False,
        "profile": {},
        "saved_schemes": [],
        "viewed_schemes": [],
        "created_at": datetime.now(timezone.utc).isoformat(),
    }
    await db.users.insert_one(user)
    token = create_token(user["id"], "citizen")
    return {"token": token, "user": public_user(user)}


@api.post("/auth/login")
async def login(body: LoginIn):
    user = await db.users.find_one({"email": body.email.lower()})
    if not user or not verify_password(body.password, user["password"]):
        raise HTTPException(401, "Invalid credentials")
    token = create_token(user["id"], user.get("role", "citizen"))
    return {"token": token, "user": public_user(user)}


@api.get("/auth/me")
async def me(user=Depends(get_current_user)):
    return public_user(user)


# ---------- Profile ----------
@api.put("/profile")
async def update_profile(body: ProfileIn, user=Depends(get_current_user)):
    profile = body.model_dump(exclude_none=False)
    if profile.get("age") and profile["age"] >= 60:
        profile["is_senior"] = True
    await db.users.update_one(
        {"id": user["id"]},
        {"$set": {"profile": profile, "onboarded": True}},
    )
    fresh = await db.users.find_one({"id": user["id"]}, {"_id": 0, "password": 0})
    return public_user(fresh)


# ---------- Schemes ----------
@api.get("/schemes")
async def list_schemes(q: Optional[str] = None, category: Optional[str] = None):
    query: Dict[str, Any] = {}
    if category and category != "all":
        query["category"] = category
    if q:
        query["$or"] = [
            {"name": {"$regex": q, "$options": "i"}},
            {"short_description": {"$regex": q, "$options": "i"}},
            {"tags": {"$regex": q, "$options": "i"}},
        ]
    docs = await db.schemes.find(query, {"_id": 0}).to_list(200)
    return docs


@api.get("/schemes/categories")
async def list_categories():
    cats = await db.schemes.distinct("category")
    return sorted(cats)


@api.get("/schemes/{scheme_id}")
async def get_scheme(scheme_id: str, user=Depends(get_current_user)):
    scheme = await db.schemes.find_one({"id": scheme_id}, {"_id": 0})
    if not scheme:
        raise HTTPException(404, "Scheme not found")
    # Track view
    await db.users.update_one(
        {"id": user["id"]},
        {"$pull": {"viewed_schemes": scheme_id}},
    )
    await db.users.update_one(
        {"id": user["id"]},
        {"$push": {"viewed_schemes": {"$each": [scheme_id], "$position": 0, "$slice": 10}}},
    )
    # Add eligibility info if profile exists
    fresh = await db.users.find_one({"id": user["id"]}, {"profile": 1})
    profile = fresh.get("profile") or {}
    scheme["eligibility"] = evaluate_eligibility(scheme, profile)
    return scheme


@api.post("/schemes/{scheme_id}/save")
async def save_scheme(scheme_id: str, user=Depends(get_current_user)):
    scheme = await db.schemes.find_one({"id": scheme_id})
    if not scheme:
        raise HTTPException(404, "Scheme not found")
    await db.users.update_one(
        {"id": user["id"]},
        {"$addToSet": {"saved_schemes": scheme_id}},
    )
    return {"saved": True}


@api.delete("/schemes/{scheme_id}/save")
async def unsave_scheme(scheme_id: str, user=Depends(get_current_user)):
    await db.users.update_one(
        {"id": user["id"]},
        {"$pull": {"saved_schemes": scheme_id}},
    )
    return {"saved": False}


# ---------- Eligibility Engine ----------
@api.get("/eligibility")
async def eligibility(user=Depends(get_current_user)):
    profile = user.get("profile") or {}
    if not profile:
        return {"eligible": [], "partial": [], "missing_profile": True}
    schemes = await db.schemes.find({}, {"_id": 0}).to_list(500)
    eligible, partial = [], []
    for s in schemes:
        res = evaluate_eligibility(s, profile)
        item = {
            "id": s["id"],
            "name": s["name"],
            "name_hi": s.get("name_hi", ""),
            "category": s["category"],
            "level": s.get("level"),
            "short_description": s["short_description"],
            "tags": s.get("tags", []),
            "matched": res["matched"],
            "missing": res["missing"],
        }
        if res["eligible"]:
            eligible.append(item)
        elif res["matched"] and len(res["missing"]) <= 1:
            partial.append(item)
    return {"eligible": eligible, "partial": partial}


# ---------- Dashboard ----------
@api.get("/dashboard")
async def dashboard(user=Depends(get_current_user)):
    fresh = await db.users.find_one({"id": user["id"]}, {"_id": 0, "password": 0})
    profile = fresh.get("profile") or {}
    saved_ids = fresh.get("saved_schemes") or []
    viewed_ids = fresh.get("viewed_schemes") or []

    schemes = await db.schemes.find({}, {"_id": 0}).to_list(500)
    schemes_by_id = {s["id"]: s for s in schemes}

    eligible = []
    for s in schemes:
        res = evaluate_eligibility(s, profile)
        if res["eligible"]:
            eligible.append({
                "id": s["id"], "name": s["name"], "name_hi": s.get("name_hi", ""),
                "category": s["category"], "short_description": s["short_description"],
                "level": s.get("level"), "tags": s.get("tags", []),
            })

    def slim(s):
        return {"id": s["id"], "name": s["name"], "name_hi": s.get("name_hi", ""),
                "category": s["category"], "short_description": s["short_description"],
                "level": s.get("level"), "tags": s.get("tags", [])}

    saved = [slim(schemes_by_id[i]) for i in saved_ids if i in schemes_by_id]
    viewed = [slim(schemes_by_id[i]) for i in viewed_ids if i in schemes_by_id]

    return {
        "user": public_user(fresh),
        "stats": {
            "eligible_count": len(eligible),
            "saved_count": len(saved),
            "total_schemes": len(schemes),
        },
        "eligible": eligible[:6],
        "saved": saved,
        "recently_viewed": viewed,
    }


# ---------- AI Chat ----------
def build_kb_context(schemes: List[dict], profile: dict) -> str:
    """Build a compact scheme knowledge base string for RAG."""
    lines = []
    for s in schemes:
        lines.append(
            f"- SCHEME_ID: {s['id']} | {s['name']} ({s.get('level','Central')}, {s['category']}). "
            f"{s['short_description']} Eligibility: {'; '.join(s.get('eligibility_text', []))}. "
            f"Documents: {', '.join(s.get('documents', []))}. Link: {s.get('official_link','')}"
        )
    prof_str = json.dumps(profile) if profile else "not provided"
    return f"USER PROFILE: {prof_str}\n\nKNOWLEDGE BASE (Indian Government Schemes):\n" + "\n".join(lines)


@api.post("/chat")
async def chat(body: ChatIn, user=Depends(get_current_user)):
    if not EMERGENT_LLM_KEY:
        raise HTTPException(500, "LLM key not configured")

    session_id = body.session_id or str(uuid.uuid4())
    profile = user.get("profile") or {}
    lang = profile.get("language", "en") if profile else "en"

    schemes = await db.schemes.find({}, {"_id": 0}).to_list(500)
    kb = build_kb_context(schemes, profile)

    lang_instr = {
        "en": "Respond in clear English.",
        "hi": "Respond in Hindi (देवनागरी लिपि में)।",
        "bn": "Respond in Bengali.",
        "ta": "Respond in Tamil.",
        "te": "Respond in Telugu.",
        "mr": "Respond in Marathi.",
    }.get(lang, "Respond in clear English.")

    system_message = (
        "You are SahayakAI, a warm, knowledgeable advisor for Indian government benefits and schemes. "
        "Answer ONLY using the knowledge base provided below. If the user asks about a scheme not in the KB, "
        "politely say you don't have verified info on that one yet and suggest a similar scheme. "
        f"{lang_instr} Keep answers concise, structured with bullet points, and include the official link. "
        "When you reference a scheme, mention its exact name so the UI can highlight it. "
        "Always personalise using the user profile if relevant.\n\n" + kb
    )

    # Load prior turns for this session
    history_docs = await db.chats.find(
        {"user_id": user["id"], "session_id": session_id},
        {"_id": 0, "role": 1, "content": 1},
    ).sort("created_at", 1).to_list(50)

    # Save user message
    await db.chats.insert_one({
        "user_id": user["id"],
        "session_id": session_id,
        "role": "user",
        "content": body.message,
        "created_at": datetime.now(timezone.utc).isoformat(),
    })

    # Call LLM
    from emergentintegrations.llm.chat import LlmChat, UserMessage
    chat_client = LlmChat(
        api_key=EMERGENT_LLM_KEY,
        session_id=f"{user['id']}:{session_id}",
        system_message=system_message,
    ).with_model("gemini", "gemini-3-flash-preview")

    # Rebuild context by sending prior messages first (compact)
    # (For simplicity, we rely on emergentintegrations' internal state per LlmChat instance,
    #  but since we create a new instance per request, we replay prior turns.)
    try:
        for m in history_docs:
            if m["role"] == "user":
                await chat_client.send_message(UserMessage(text=m["content"]))
        reply = await chat_client.send_message(UserMessage(text=body.message))
    except Exception as e:
        logger.exception("LLM error")
        raise HTTPException(500, f"AI error: {str(e)[:150]}")

    # Detect referenced schemes
    reply_lower = reply.lower()
    citations = []
    for s in schemes:
        if s["name"].lower() in reply_lower or s["id"] in reply_lower:
            citations.append({
                "id": s["id"],
                "name": s["name"],
                "category": s["category"],
                "short_description": s["short_description"],
            })
        if len(citations) >= 4:
            break

    await db.chats.insert_one({
        "user_id": user["id"],
        "session_id": session_id,
        "role": "assistant",
        "content": reply,
        "citations": citations,
        "created_at": datetime.now(timezone.utc).isoformat(),
    })

    return {
        "session_id": session_id,
        "reply": reply,
        "citations": citations,
    }


@api.get("/chat/history")
async def chat_history(session_id: Optional[str] = None, user=Depends(get_current_user)):
    q: Dict[str, Any] = {"user_id": user["id"]}
    if session_id:
        q["session_id"] = session_id
    msgs = await db.chats.find(q, {"_id": 0}).sort("created_at", 1).to_list(200)
    return msgs


# ---------- Admin ----------
@api.get("/admin/stats")
async def admin_stats(_=Depends(require_admin)):
    users_count = await db.users.count_documents({"role": "citizen"})
    schemes_count = await db.schemes.count_documents({})
    chats_count = await db.chats.count_documents({})
    # Top viewed schemes
    pipeline = [
        {"$unwind": "$viewed_schemes"},
        {"$group": {"_id": "$viewed_schemes", "views": {"$sum": 1}}},
        {"$sort": {"views": -1}},
        {"$limit": 5},
    ]
    top_viewed_raw = await db.users.aggregate(pipeline).to_list(10)
    top_viewed = []
    for t in top_viewed_raw:
        s = await db.schemes.find_one({"id": t["_id"]}, {"_id": 0, "name": 1, "category": 1})
        if s:
            top_viewed.append({"name": s["name"], "category": s["category"], "views": t["views"]})

    # Category breakdown
    cat_pipeline = [{"$group": {"_id": "$category", "count": {"$sum": 1}}}]
    cats = await db.schemes.aggregate(cat_pipeline).to_list(50)
    categories = [{"category": c["_id"], "count": c["count"]} for c in cats]

    return {
        "users": users_count,
        "schemes": schemes_count,
        "chats": chats_count,
        "top_viewed": top_viewed,
        "categories": categories,
    }


@api.get("/admin/schemes")
async def admin_list_schemes(_=Depends(require_admin)):
    docs = await db.schemes.find({}, {"_id": 0}).to_list(500)
    return docs


@api.post("/admin/schemes")
async def admin_create_scheme(body: SchemeIn, _=Depends(require_admin)):
    data = body.model_dump()
    data["id"] = data.get("id") or f"custom-{uuid.uuid4().hex[:8]}"
    if await db.schemes.find_one({"id": data["id"]}):
        raise HTTPException(400, "Scheme id already exists")
    data["created_at"] = datetime.now(timezone.utc).isoformat()
    await db.schemes.insert_one(data)
    data.pop("_id", None)
    return data


@api.put("/admin/schemes/{scheme_id}")
async def admin_update_scheme(scheme_id: str, body: SchemeIn, _=Depends(require_admin)):
    data = body.model_dump()
    data.pop("id", None)
    res = await db.schemes.update_one({"id": scheme_id}, {"$set": data})
    if res.matched_count == 0:
        raise HTTPException(404, "Scheme not found")
    return await db.schemes.find_one({"id": scheme_id}, {"_id": 0})


@api.delete("/admin/schemes/{scheme_id}")
async def admin_delete_scheme(scheme_id: str, _=Depends(require_admin)):
    res = await db.schemes.delete_one({"id": scheme_id})
    return {"deleted": res.deleted_count}


@api.get("/admin/users")
async def admin_list_users(_=Depends(require_admin)):
    users = await db.users.find(
        {"role": "citizen"},
        {"_id": 0, "password": 0}
    ).sort("created_at", -1).to_list(200)
    return users


# ---------- Mount ----------
app.include_router(api)

app.add_middleware(
    CORSMiddleware,
    allow_credentials=True,
    allow_origins=os.environ.get("CORS_ORIGINS", "*").split(","),
    allow_methods=["*"],
    allow_headers=["*"],
)
