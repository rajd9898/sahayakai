import React, { useEffect, useState } from "react";
import { api } from "@/lib/api";
import { ADMIN } from "@/constants/testIds";
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, Legend } from "recharts";
import { Users, FileText, MessageSquare, Plus, Pencil, Trash2, X, Loader2 } from "lucide-react";

const COLORS = ["#E76F51", "#1E3A8A", "#10B981", "#F59E0B", "#8B5CF6", "#EC4899", "#3B82F6", "#22C55E"];

export default function Admin() {
  const [tab, setTab] = useState("dashboard");
  const [stats, setStats] = useState(null);
  const [schemes, setSchemes] = useState([]);
  const [users, setUsers] = useState([]);
  const [editing, setEditing] = useState(null);
  const [loading, setLoading] = useState(true);

  const loadAll = async () => {
    setLoading(true);
    const [s, sc, u] = await Promise.all([
      api.get("/admin/stats"),
      api.get("/admin/schemes"),
      api.get("/admin/users"),
    ]);
    setStats(s.data);
    setSchemes(sc.data);
    setUsers(u.data);
    setLoading(false);
  };
  useEffect(() => { loadAll(); }, []);

  if (loading) return <div className="max-w-7xl mx-auto p-10 text-center text-gray-500 flex items-center justify-center gap-2"><Loader2 className="w-4 h-4 animate-spin" /> Loading admin…</div>;

  return (
    <div data-testid={ADMIN.wrapper} className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 fade-up">
      <div className="mb-6">
        <div className="text-xs tracking-[0.2em] uppercase font-bold text-terracotta mb-2">Admin</div>
        <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-gray-900">Control panel</h1>
      </div>

      <div className="flex gap-1 mb-6 bg-white p-1 rounded-xl border border-gray-100 w-fit">
        {[
          { k: "dashboard", label: "Overview" },
          { k: "schemes", label: "Schemes" },
          { k: "users", label: "Users" },
        ].map((tt) => (
          <button
            key={tt.k}
            data-testid={`admin-tab-${tt.k}`}
            onClick={() => setTab(tt.k)}
            className={`px-4 py-2 text-sm font-semibold rounded-lg transition-all ${
              tab === tt.k ? "bg-terracotta text-white shadow-sm" : "text-gray-600 hover:text-gray-900"
            }`}
          >
            {tt.label}
          </button>
        ))}
      </div>

      {tab === "dashboard" && (
        <div className="grid gap-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <MetricCard icon={Users} label="Citizens" value={stats.users} color="bg-orange-50 text-terracotta" />
            <MetricCard icon={FileText} label="Schemes" value={stats.schemes} color="bg-blue-50 text-indigo-deep" />
            <MetricCard icon={MessageSquare} label="AI messages" value={stats.chats} color="bg-emerald-50 text-emerald-700" />
          </div>

          <div className="grid lg:grid-cols-2 gap-6">
            <div className="bg-white rounded-2xl border border-gray-100 p-6">
              <h3 className="font-semibold text-gray-900 mb-4">Schemes by category</h3>
              <ResponsiveContainer width="100%" height={280}>
                <PieChart>
                  <Pie data={stats.categories} dataKey="count" nameKey="category" outerRadius={90} label={(e) => e.category}>
                    {stats.categories.map((_, i) => <Cell key={i} fill={COLORS[i % COLORS.length]} />)}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </div>

            <div className="bg-white rounded-2xl border border-gray-100 p-6">
              <h3 className="font-semibold text-gray-900 mb-4">Top viewed schemes</h3>
              {stats.top_viewed.length === 0 ? (
                <div className="text-sm text-gray-500 py-6 text-center">No views yet.</div>
              ) : (
                <ResponsiveContainer width="100%" height={280}>
                  <BarChart data={stats.top_viewed}>
                    <XAxis dataKey="name" tick={{ fontSize: 10 }} interval={0} angle={-15} textAnchor="end" height={70} />
                    <YAxis tick={{ fontSize: 10 }} allowDecimals={false} />
                    <Tooltip />
                    <Bar dataKey="views" fill="#E76F51" radius={[6, 6, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              )}
            </div>
          </div>
        </div>
      )}

      {tab === "schemes" && (
        <div>
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-xl font-semibold text-gray-900">All schemes ({schemes.length})</h2>
            <button
              data-testid={ADMIN.createBtn}
              onClick={() => setEditing({ name: "", category: "", short_description: "", benefits: [], eligibility_text: [], eligibility_rules: {}, documents: [], application_steps: [], official_link: "", processing_time: "", tags: [], level: "Central" })}
              className="inline-flex items-center gap-1 px-4 py-2 bg-terracotta text-white text-sm font-semibold rounded-xl bg-terracotta-hover active:scale-95 transition-all"
            >
              <Plus className="w-4 h-4" /> New scheme
            </button>
          </div>
          <div className="bg-white rounded-2xl border border-gray-100 overflow-hidden">
            <table className="w-full text-sm">
              <thead className="bg-gray-50 text-xs uppercase tracking-wider text-gray-500">
                <tr>
                  <th className="text-left px-4 py-3">Name</th>
                  <th className="text-left px-4 py-3">Category</th>
                  <th className="text-left px-4 py-3">Level</th>
                  <th className="text-right px-4 py-3">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {schemes.map((s) => (
                  <tr key={s.id} className="hover:bg-gray-50">
                    <td className="px-4 py-3 font-medium text-gray-900">{s.name}</td>
                    <td className="px-4 py-3 text-gray-600">{s.category}</td>
                    <td className="px-4 py-3 text-gray-600">{s.level}{s.state ? ` · ${s.state}` : ""}</td>
                    <td className="px-4 py-3 text-right">
                      <button data-testid={ADMIN.editBtn(s.id)} onClick={() => setEditing(s)} className="p-1.5 rounded-lg text-gray-500 hover:bg-gray-100 hover:text-indigo-deep">
                        <Pencil className="w-4 h-4" />
                      </button>
                      <button
                        data-testid={ADMIN.deleteBtn(s.id)}
                        onClick={async () => {
                          if (window.confirm(`Delete "${s.name}"?`)) {
                            await api.delete(`/admin/schemes/${s.id}`);
                            loadAll();
                          }
                        }}
                        className="p-1.5 rounded-lg text-gray-500 hover:bg-rose-50 hover:text-rose-600 ml-1"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {tab === "users" && (
        <div className="bg-white rounded-2xl border border-gray-100 overflow-hidden">
          <table className="w-full text-sm">
            <thead className="bg-gray-50 text-xs uppercase tracking-wider text-gray-500">
              <tr>
                <th className="text-left px-4 py-3">Name</th>
                <th className="text-left px-4 py-3">Email</th>
                <th className="text-left px-4 py-3">State</th>
                <th className="text-left px-4 py-3">Occupation</th>
                <th className="text-left px-4 py-3">Age</th>
                <th className="text-left px-4 py-3">Onboarded</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {users.map((u) => (
                <tr key={u.id} className="hover:bg-gray-50">
                  <td className="px-4 py-3 font-medium text-gray-900">{u.name}</td>
                  <td className="px-4 py-3 text-gray-600">{u.email}</td>
                  <td className="px-4 py-3 text-gray-600">{u.profile?.state || "-"}</td>
                  <td className="px-4 py-3 text-gray-600">{u.profile?.occupation || "-"}</td>
                  <td className="px-4 py-3 text-gray-600">{u.profile?.age || "-"}</td>
                  <td className="px-4 py-3">
                    {u.onboarded ? (
                      <span className="text-xs px-2 py-1 bg-emerald-50 text-emerald-700 rounded-md">Yes</span>
                    ) : (
                      <span className="text-xs px-2 py-1 bg-gray-100 text-gray-500 rounded-md">No</span>
                    )}
                  </td>
                </tr>
              ))}
              {users.length === 0 && (
                <tr><td colSpan={6} className="px-4 py-6 text-center text-gray-500">No users yet.</td></tr>
              )}
            </tbody>
          </table>
        </div>
      )}

      {editing && (
        <SchemeEditor
          scheme={editing}
          onClose={() => setEditing(null)}
          onSaved={() => { setEditing(null); loadAll(); }}
        />
      )}
    </div>
  );
}

function MetricCard({ icon: Icon, label, value, color }) {
  return (
    <div className="bg-white rounded-2xl border border-gray-100 p-6 card-lift">
      <div className={`w-11 h-11 rounded-xl ${color} flex items-center justify-center mb-4`}>
        <Icon className="w-5 h-5" />
      </div>
      <div className="text-4xl font-bold text-gray-900">{value}</div>
      <div className="text-sm text-gray-500 mt-1">{label}</div>
    </div>
  );
}

function SchemeEditor({ scheme, onClose, onSaved }) {
  const [form, setForm] = useState({
    ...scheme,
    benefits_str: (scheme.benefits || []).join("\n"),
    eligibility_str: (scheme.eligibility_text || []).join("\n"),
    docs_str: (scheme.documents || []).join("\n"),
    steps_str: (scheme.application_steps || []).join("\n"),
    tags_str: (scheme.tags || []).join(", "),
  });
  const [saving, setSaving] = useState(false);
  const isNew = !scheme.id;

  const save = async () => {
    setSaving(true);
    const payload = {
      id: form.id,
      name: form.name,
      name_hi: form.name_hi || "",
      category: form.category,
      level: form.level || "Central",
      state: form.state || null,
      short_description: form.short_description,
      benefits: form.benefits_str.split("\n").map((s) => s.trim()).filter(Boolean),
      eligibility_text: form.eligibility_str.split("\n").map((s) => s.trim()).filter(Boolean),
      documents: form.docs_str.split("\n").map((s) => s.trim()).filter(Boolean),
      application_steps: form.steps_str.split("\n").map((s) => s.trim()).filter(Boolean),
      official_link: form.official_link || "",
      processing_time: form.processing_time || "",
      tags: form.tags_str.split(",").map((s) => s.trim()).filter(Boolean),
      eligibility_rules: form.eligibility_rules || {},
    };
    try {
      if (isNew) await api.post("/admin/schemes", payload);
      else await api.put(`/admin/schemes/${scheme.id}`, payload);
      onSaved();
    } catch (e) {
      alert(e?.response?.data?.detail || "Failed to save");
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/40 backdrop-blur-sm flex items-start justify-center p-4 overflow-y-auto">
      <div className="bg-white rounded-3xl w-full max-w-2xl my-8 shadow-2xl">
        <div className="flex justify-between items-center p-5 border-b border-gray-100">
          <h3 className="text-xl font-semibold text-gray-900">{isNew ? "New scheme" : "Edit scheme"}</h3>
          <button onClick={onClose} className="p-2 rounded-lg hover:bg-gray-100"><X className="w-4 h-4" /></button>
        </div>
        <div className="p-5 space-y-4 max-h-[70vh] overflow-y-auto scrollbar-thin">
          <Row label="Name">
            <input className="input" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
          </Row>
          <Row label="Category">
            <input className="input" value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })} placeholder="Healthcare, Agriculture..." />
          </Row>
          <div className="grid grid-cols-2 gap-3">
            <Row label="Level">
              <select className="input" value={form.level} onChange={(e) => setForm({ ...form, level: e.target.value })}>
                <option value="Central">Central</option>
                <option value="State">State</option>
              </select>
            </Row>
            <Row label="State (if applicable)">
              <input className="input" value={form.state || ""} onChange={(e) => setForm({ ...form, state: e.target.value })} />
            </Row>
          </div>
          <Row label="Short description">
            <textarea className="input" rows={2} value={form.short_description} onChange={(e) => setForm({ ...form, short_description: e.target.value })} />
          </Row>
          <Row label="Benefits (one per line)">
            <textarea className="input" rows={3} value={form.benefits_str} onChange={(e) => setForm({ ...form, benefits_str: e.target.value })} />
          </Row>
          <Row label="Eligibility text (one per line)">
            <textarea className="input" rows={3} value={form.eligibility_str} onChange={(e) => setForm({ ...form, eligibility_str: e.target.value })} />
          </Row>
          <Row label="Documents (one per line)">
            <textarea className="input" rows={3} value={form.docs_str} onChange={(e) => setForm({ ...form, docs_str: e.target.value })} />
          </Row>
          <Row label="Application steps (one per line)">
            <textarea className="input" rows={4} value={form.steps_str} onChange={(e) => setForm({ ...form, steps_str: e.target.value })} />
          </Row>
          <div className="grid grid-cols-2 gap-3">
            <Row label="Official link">
              <input className="input" value={form.official_link} onChange={(e) => setForm({ ...form, official_link: e.target.value })} />
            </Row>
            <Row label="Processing time">
              <input className="input" value={form.processing_time} onChange={(e) => setForm({ ...form, processing_time: e.target.value })} />
            </Row>
          </div>
          <Row label="Tags (comma separated)">
            <input className="input" value={form.tags_str} onChange={(e) => setForm({ ...form, tags_str: e.target.value })} />
          </Row>
        </div>
        <div className="p-5 border-t border-gray-100 flex justify-end gap-2">
          <button onClick={onClose} className="px-4 py-2 text-gray-700 font-medium rounded-lg hover:bg-gray-100">Cancel</button>
          <button
            data-testid={ADMIN.saveBtn}
            onClick={save}
            disabled={saving}
            className="inline-flex items-center gap-2 px-5 py-2 bg-terracotta text-white font-semibold rounded-xl bg-terracotta-hover active:scale-95 transition-all disabled:opacity-60"
          >
            {saving && <Loader2 className="w-4 h-4 animate-spin" />} Save
          </button>
        </div>
      </div>
      <style>{`.input { width: 100%; padding: 0.6rem 0.9rem; border: 1px solid #E5E7EB; border-radius: 0.5rem; background: #fff; font-size: 0.9rem; outline: none; transition: all 0.15s; }
      .input:focus { border-color: #E76F51; box-shadow: 0 0 0 3px rgba(231,111,81,0.15); }`}</style>
    </div>
  );
}

function Row({ label, children }) {
  return (
    <div>
      <label className="text-xs tracking-[0.15em] uppercase font-bold text-gray-500 mb-1 block">{label}</label>
      {children}
    </div>
  );
}
