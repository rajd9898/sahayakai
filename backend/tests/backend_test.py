"""SahayakAI backend end-to-end pytest suite."""
import os
import time
import uuid
import pytest
import requests

BASE_URL = os.environ.get("REACT_APP_BACKEND_URL", "https://sahayak-ai-6.preview.emergentagent.com").rstrip("/")
API = f"{BASE_URL}/api"

ADMIN_EMAIL = "admin@sahayakai.in"
ADMIN_PASSWORD = "Admin@12345"

# Unique citizen for this test run
_uid = uuid.uuid4().hex[:8]
CITIZEN_EMAIL = f"ravi.test.{_uid}@sahayak.com"
CITIZEN_PASSWORD = "test1234"
CITIZEN_NAME = "Ravi Test"


@pytest.fixture(scope="session")
def citizen():
    r = requests.post(f"{API}/auth/signup", json={
        "name": CITIZEN_NAME, "email": CITIZEN_EMAIL, "password": CITIZEN_PASSWORD
    })
    assert r.status_code == 200, r.text
    d = r.json()
    return {"token": d["token"], "user": d["user"]}


@pytest.fixture(scope="session")
def citizen_headers(citizen):
    return {"Authorization": f"Bearer {citizen['token']}"}


@pytest.fixture(scope="session")
def admin_headers():
    r = requests.post(f"{API}/auth/login", json={"email": ADMIN_EMAIL, "password": ADMIN_PASSWORD})
    assert r.status_code == 200, r.text
    return {"Authorization": f"Bearer {r.json()['token']}"}


# ---------- Auth ----------
class TestAuth:
    def test_signup_duplicate(self, citizen):
        r = requests.post(f"{API}/auth/signup", json={
            "name": CITIZEN_NAME, "email": CITIZEN_EMAIL, "password": CITIZEN_PASSWORD
        })
        assert r.status_code == 400

    def test_login_ok(self):
        r = requests.post(f"{API}/auth/login", json={"email": CITIZEN_EMAIL, "password": CITIZEN_PASSWORD})
        assert r.status_code == 200
        assert "token" in r.json() and r.json()["user"]["email"] == CITIZEN_EMAIL

    def test_login_wrong_password(self):
        r = requests.post(f"{API}/auth/login", json={"email": CITIZEN_EMAIL, "password": "wrongpass"})
        assert r.status_code == 401

    def test_me(self, citizen_headers):
        r = requests.get(f"{API}/auth/me", headers=citizen_headers)
        assert r.status_code == 200
        assert r.json()["email"] == CITIZEN_EMAIL
        assert r.json()["role"] == "citizen"


# ---------- Profile ----------
class TestProfile:
    def test_update_profile(self, citizen_headers):
        payload = {
            "age": 45, "gender": "Male", "state": "West Bengal",
            "occupation": "Farmer", "income": 150000, "category": "OBC",
            "is_farmer": True, "is_student": False, "is_disabled": False,
            "language": "en"
        }
        r = requests.put(f"{API}/profile", headers=citizen_headers, json=payload)
        assert r.status_code == 200, r.text
        u = r.json()
        assert u["onboarded"] is True
        assert u["profile"]["is_farmer"] is True
        assert u["profile"]["age"] == 45

    def test_senior_auto_flag(self):
        # Signup a temp senior
        email = f"senior.{uuid.uuid4().hex[:6]}@sahayak.com"
        s = requests.post(f"{API}/auth/signup", json={"name": "S", "email": email, "password": "test1234"}).json()
        h = {"Authorization": f"Bearer {s['token']}"}
        r = requests.put(f"{API}/profile", headers=h, json={"age": 65, "income": 50000})
        assert r.status_code == 200
        assert r.json()["profile"].get("is_senior") is True


# ---------- Schemes ----------
class TestSchemes:
    def test_list_all(self):
        r = requests.get(f"{API}/schemes")
        assert r.status_code == 200
        data = r.json()
        assert len(data) >= 18

    def test_categories(self):
        r = requests.get(f"{API}/schemes/categories")
        assert r.status_code == 200
        assert isinstance(r.json(), list) and len(r.json()) >= 3

    def test_search_and_filter(self):
        r = requests.get(f"{API}/schemes", params={"q": "farmer"})
        assert r.status_code == 200 and len(r.json()) >= 1
        r2 = requests.get(f"{API}/schemes", params={"category": "Healthcare"})
        assert r2.status_code == 200
        assert all(s["category"] == "Healthcare" for s in r2.json())

    def test_scheme_detail_and_view(self, citizen_headers):
        r = requests.get(f"{API}/schemes/pm-kisan", headers=citizen_headers)
        assert r.status_code == 200
        d = r.json()
        assert d["id"] == "pm-kisan"
        assert "eligibility" in d
        assert "matched" in d["eligibility"] and "missing" in d["eligibility"]

    def test_save_unsave(self, citizen_headers):
        r = requests.post(f"{API}/schemes/ayushman-bharat/save", headers=citizen_headers)
        assert r.status_code == 200 and r.json()["saved"] is True
        r = requests.delete(f"{API}/schemes/ayushman-bharat/save", headers=citizen_headers)
        assert r.status_code == 200 and r.json()["saved"] is False
        # Save again for dashboard test
        requests.post(f"{API}/schemes/ayushman-bharat/save", headers=citizen_headers)


# ---------- Eligibility ----------
class TestEligibility:
    def test_farmer_wb_obc(self, citizen_headers):
        r = requests.get(f"{API}/eligibility", headers=citizen_headers)
        assert r.status_code == 200
        d = r.json()
        eligible_ids = [s["id"] for s in d["eligible"]]
        assert "pm-kisan" in eligible_ids, f"PM Kisan missing. Got: {eligible_ids}"
        assert "ayushman-bharat" in eligible_ids, f"Ayushman Bharat missing. Got: {eligible_ids}"


# ---------- Dashboard ----------
class TestDashboard:
    def test_dashboard(self, citizen_headers):
        r = requests.get(f"{API}/dashboard", headers=citizen_headers)
        assert r.status_code == 200
        d = r.json()
        assert "stats" in d and "eligible_count" in d["stats"]
        assert "saved" in d and "recently_viewed" in d
        assert d["stats"]["eligible_count"] >= 1


# ---------- Chat ----------
class TestChat:
    def test_chat_farmer(self, citizen_headers):
        r = requests.post(f"{API}/chat", headers=citizen_headers,
                          json={"message": "I am a farmer in West Bengal, what schemes can help me?"},
                          timeout=90)
        assert r.status_code == 200, r.text
        d = r.json()
        assert d["reply"] and len(d["reply"]) > 20
        assert "session_id" in d
        assert isinstance(d["citations"], list)
        # Reuse session
        r2 = requests.post(f"{API}/chat", headers=citizen_headers,
                           json={"message": "What documents do I need?", "session_id": d["session_id"]},
                           timeout=90)
        assert r2.status_code == 200
        assert r2.json()["session_id"] == d["session_id"]

    def test_chat_history(self, citizen_headers):
        r = requests.get(f"{API}/chat/history", headers=citizen_headers)
        assert r.status_code == 200
        assert isinstance(r.json(), list) and len(r.json()) >= 2


# ---------- Admin ----------
class TestAdminAccess:
    def test_citizen_forbidden(self, citizen_headers):
        r = requests.get(f"{API}/admin/stats", headers=citizen_headers)
        assert r.status_code == 403

    def test_admin_stats(self, admin_headers):
        r = requests.get(f"{API}/admin/stats", headers=admin_headers)
        assert r.status_code == 200
        d = r.json()
        for k in ["users", "schemes", "chats", "top_viewed", "categories"]:
            assert k in d

    def test_admin_users(self, admin_headers):
        r = requests.get(f"{API}/admin/users", headers=admin_headers)
        assert r.status_code == 200 and isinstance(r.json(), list)


class TestAdminCRUD:
    scheme_id = None

    def test_create(self, admin_headers):
        payload = {
            "name": "TEST_Scheme",
            "category": "Agriculture",
            "short_description": "Test scheme",
            "benefits": ["b1"],
            "eligibility_text": ["e1"],
            "eligibility_rules": {"age_min": 18},
            "documents": ["Aadhaar"],
            "application_steps": ["step 1"],
            "official_link": "https://example.com",
        }
        r = requests.post(f"{API}/admin/schemes", headers=admin_headers, json=payload)
        assert r.status_code == 200, r.text
        TestAdminCRUD.scheme_id = r.json()["id"]
        assert TestAdminCRUD.scheme_id

    def test_update(self, admin_headers):
        sid = TestAdminCRUD.scheme_id
        assert sid
        payload = {
            "name": "TEST_Scheme_Updated",
            "category": "Agriculture",
            "short_description": "Updated",
            "benefits": ["b1"],
            "eligibility_text": ["e1"],
            "eligibility_rules": {"age_min": 21},
            "documents": ["Aadhaar"],
            "application_steps": ["step 1"],
            "official_link": "https://example.com",
        }
        r = requests.put(f"{API}/admin/schemes/{sid}", headers=admin_headers, json=payload)
        assert r.status_code == 200
        assert r.json()["name"] == "TEST_Scheme_Updated"

    def test_delete(self, admin_headers):
        sid = TestAdminCRUD.scheme_id
        r = requests.delete(f"{API}/admin/schemes/{sid}", headers=admin_headers)
        assert r.status_code == 200 and r.json()["deleted"] == 1
