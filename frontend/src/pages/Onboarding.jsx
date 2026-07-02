import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "@/context/AuthContext";
import { useLang } from "@/context/LangContext";
import { t } from "@/lib/i18n";
import { api } from "@/lib/api";
import { ONBOARD } from "@/constants/testIds";
import { ArrowRight, ArrowLeft, Loader2, Check } from "lucide-react";

const STATES = [
  "Andhra Pradesh","Arunachal Pradesh","Assam","Bihar","Chhattisgarh","Goa","Gujarat","Haryana",
  "Himachal Pradesh","Jharkhand","Karnataka","Kerala","Madhya Pradesh","Maharashtra","Manipur",
  "Meghalaya","Mizoram","Nagaland","Odisha","Punjab","Rajasthan","Sikkim","Tamil Nadu","Telangana",
  "Tripura","Uttar Pradesh","Uttarakhand","West Bengal","Delhi","Jammu and Kashmir","Ladakh"
];
const OCCUPATIONS = ["Farmer","Student","Salaried","Self-Employed","Homemaker","Unemployed","Retired","Street Vendor","Daily Wager","Other"];
const CATEGORIES = ["General","OBC","SC","ST"];
const GENDERS = ["Male","Female","Other"];

export default function Onboarding() {
  const { user, refresh, setUser } = useAuth();
  const { lang } = useLang();
  const nav = useNavigate();
  const [step, setStep] = useState(1);
  const [saving, setSaving] = useState(false);

  const [form, setForm] = useState({
    age: "",
    gender: "",
    state: "",
    district: "",
    occupation: "",
    income: "",
    category: "General",
    is_student: false,
    is_disabled: false,
    is_farmer: false,
    is_senior: false,
    language: lang,
  });

  const set = (k, v) => setForm((f) => ({ ...f, [k]: v }));

  const submit = async () => {
    setSaving(true);
    try {
      const payload = {
        ...form,
        age: form.age ? parseInt(form.age) : null,
        income: form.income ? parseInt(form.income) : null,
      };
      const { data } = await api.put("/profile", payload);
      setUser(data);
      nav("/dashboard");
    } catch (e) {
      alert(e?.response?.data?.detail || "Failed to save profile");
    } finally {
      setSaving(false);
    }
  };

  const TOTAL = 3;

  return (
    <div className="max-w-2xl mx-auto px-4 py-10 sm:py-16 fade-up">
      <div className="mb-8">
        <div className="text-xs tracking-[0.2em] uppercase font-bold text-terracotta mb-2">
          {t(lang, "step")} {step} {t(lang, "of")} {TOTAL}
        </div>
        <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-gray-900 mb-2">{t(lang, "onboard_title")}</h1>
        <p className="text-gray-600">{t(lang, "onboard_sub")}</p>
        <div className="mt-6 h-1.5 bg-gray-100 rounded-full overflow-hidden">
          <div className="h-full bg-terracotta transition-all duration-500" style={{ width: `${(step / TOTAL) * 100}%` }} />
        </div>
      </div>

      <div className="bg-white rounded-3xl border border-gray-100 shadow-sm p-6 sm:p-8">
        {step === 1 && (
          <div className="space-y-5">
            <h2 className="text-xl font-semibold text-gray-900 mb-2">Basic details</h2>
            <div className="grid sm:grid-cols-2 gap-4">
              <Field label="Age">
                <input
                  data-testid={ONBOARD.ageInput}
                  type="number"
                  min={0}
                  max={120}
                  value={form.age}
                  onChange={(e) => set("age", e.target.value)}
                  className="input"
                  placeholder="35"
                />
              </Field>
              <Field label="Gender">
                <select data-testid={ONBOARD.genderSelect} value={form.gender} onChange={(e) => set("gender", e.target.value)} className="input">
                  <option value="">Select</option>
                  {GENDERS.map((g) => <option key={g}>{g}</option>)}
                </select>
              </Field>
              <Field label="State">
                <select data-testid={ONBOARD.stateSelect} value={form.state} onChange={(e) => set("state", e.target.value)} className="input">
                  <option value="">Select state</option>
                  {STATES.map((s) => <option key={s}>{s}</option>)}
                </select>
              </Field>
              <Field label="District">
                <input data-testid={ONBOARD.districtInput} value={form.district} onChange={(e) => set("district", e.target.value)} className="input" placeholder="e.g. Kolkata" />
              </Field>
            </div>
          </div>
        )}

        {step === 2 && (
          <div className="space-y-5">
            <h2 className="text-xl font-semibold text-gray-900 mb-2">Occupation & income</h2>
            <div className="grid sm:grid-cols-2 gap-4">
              <Field label="Occupation">
                <select data-testid={ONBOARD.occupationSelect} value={form.occupation} onChange={(e) => set("occupation", e.target.value)} className="input">
                  <option value="">Select</option>
                  {OCCUPATIONS.map((o) => <option key={o}>{o}</option>)}
                </select>
              </Field>
              <Field label="Annual family income (₹)">
                <input
                  data-testid={ONBOARD.incomeInput}
                  type="number"
                  min={0}
                  value={form.income}
                  onChange={(e) => set("income", e.target.value)}
                  className="input"
                  placeholder="150000"
                />
              </Field>
              <Field label="Category">
                <select data-testid={ONBOARD.categorySelect} value={form.category} onChange={(e) => set("category", e.target.value)} className="input">
                  {CATEGORIES.map((c) => <option key={c}>{c}</option>)}
                </select>
              </Field>
            </div>
          </div>
        )}

        {step === 3 && (
          <div className="space-y-5">
            <h2 className="text-xl font-semibold text-gray-900 mb-2">Additional info</h2>
            <p className="text-sm text-gray-500 mb-4">Toggle any that apply to you.</p>
            <div className="grid sm:grid-cols-2 gap-3">
              <Toggle testid={ONBOARD.studentSwitch} label="I am a student" value={form.is_student} onChange={(v) => set("is_student", v)} />
              <Toggle testid={ONBOARD.farmerSwitch} label="I am a farmer" value={form.is_farmer} onChange={(v) => set("is_farmer", v)} />
              <Toggle testid={ONBOARD.disabledSwitch} label="I have a disability" value={form.is_disabled} onChange={(v) => set("is_disabled", v)} />
              <Toggle testid={ONBOARD.seniorSwitch} label="I am a senior citizen (60+)" value={form.is_senior} onChange={(v) => set("is_senior", v)} />
            </div>
          </div>
        )}

        <div className="mt-8 flex items-center justify-between">
          <button
            data-testid={ONBOARD.backBtn}
            onClick={() => setStep(Math.max(1, step - 1))}
            disabled={step === 1}
            className="inline-flex items-center gap-1 px-4 py-2.5 text-gray-700 font-medium rounded-lg hover:bg-gray-100 disabled:opacity-40"
          >
            <ArrowLeft className="w-4 h-4" /> Back
          </button>

          {step < TOTAL ? (
            <button
              data-testid={ONBOARD.nextBtn}
              onClick={() => setStep(step + 1)}
              className="inline-flex items-center gap-2 px-5 py-2.5 bg-terracotta text-white font-semibold rounded-xl bg-terracotta-hover active:scale-95 transition-all"
            >
              Next <ArrowRight className="w-4 h-4" />
            </button>
          ) : (
            <button
              data-testid={ONBOARD.submitBtn}
              onClick={submit}
              disabled={saving}
              className="inline-flex items-center gap-2 px-5 py-2.5 bg-terracotta text-white font-semibold rounded-xl bg-terracotta-hover active:scale-95 transition-all disabled:opacity-60"
            >
              {saving ? <Loader2 className="w-4 h-4 animate-spin" /> : <Check className="w-4 h-4" />}
              {t(lang, "save_profile")}
            </button>
          )}
        </div>
      </div>

      <style>{`
        .input { width: 100%; padding: 0.75rem 1rem; border: 1px solid #E5E7EB; border-radius: 0.5rem; background: #fff; font-size: 0.95rem; outline: none; transition: all 0.15s; }
        .input:focus { border-color: #E76F51; box-shadow: 0 0 0 3px rgba(231,111,81,0.15); }
      `}</style>
    </div>
  );
}

function Field({ label, children }) {
  return (
    <div>
      <label className="text-xs tracking-[0.15em] uppercase font-bold text-gray-500 mb-1.5 block">{label}</label>
      {children}
    </div>
  );
}

function Toggle({ label, value, onChange, testid }) {
  return (
    <button
      type="button"
      data-testid={testid}
      onClick={() => onChange(!value)}
      className={`flex items-center justify-between px-4 py-3 rounded-xl border transition-all text-left ${
        value ? "bg-orange-50 border-terracotta text-terracotta font-semibold" : "bg-white border-gray-200 text-gray-700 hover:border-gray-300"
      }`}
    >
      <span className="text-sm">{label}</span>
      <span className={`w-10 h-6 rounded-full relative transition-colors ${value ? "bg-terracotta" : "bg-gray-200"}`}>
        <span className={`absolute top-0.5 w-5 h-5 rounded-full bg-white shadow transition-transform ${value ? "translate-x-4" : "translate-x-0.5"}`} />
      </span>
    </button>
  );
}
