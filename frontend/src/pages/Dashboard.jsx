import { useEffect, useMemo, useState } from "react";
import Navbar from "../components/Navbar";
import StatsCards from "../components/StatsCards";
import LeadsTable from "../components/LeadsTable";
import LeadModal from "../components/LeadModal";
import api from "../services/api";

function Dashboard() {
  const [leads, setLeads] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [activeLead, setActiveLead] = useState(null);
  const [showAddForm, setShowAddForm] = useState(false);
  const [newLead, setNewLead] = useState({ name: "", email: "", source: "" });
   const handleLogout = () => {
    localStorage.removeItem("crm_token");
    window.location.href = "/login";
  };
  const sortedLeads = useMemo(() => {
    return [...leads].sort(
      (a, b) => new Date(b.createdAt || 0).getTime() - new Date(a.createdAt || 0).getTime()
    );
  }, [leads]);

  const fetchLeads = async () => {
    try {
      setLoading(true);
      const response = await api.get("/leads");
      setLeads(response.data || []);
      setError("");
    } catch (err) {
      setError(err.response?.data?.message || "Failed to fetch leads");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchLeads();
  }, []);

  const handleStatusChange = async (id, status) => {
    try {
      const response = await api.put(`/leads/${id}`, { status });
      setLeads((prev) => prev.map((lead) => (lead._id === id ? response.data : lead)));
      setActiveLead((prev) => (prev && prev._id === id ? response.data : prev));
    } catch (err) {
      setError(err.response?.data?.message || "Failed to update status");
    }
  };

  const handleAddNote = async (id, text) => {
    try {
      const response = await api.post(`/leads/${id}/notes`, { text });
      setLeads((prev) => prev.map((lead) => (lead._id === id ? response.data : lead)));
      setActiveLead((prev) => (prev && prev._id === id ? response.data : prev));
    } catch (err) {
      setError(err.response?.data?.message || "Failed to add note");
    }
  };

  const handleCreateLead = async (event) => {
    event.preventDefault();
    try {
      const response = await api.post("/leads", newLead);
      setLeads((prev) => [response.data, ...prev]);
      setNewLead({ name: "", email: "", source: "" });
      setShowAddForm(false);
      setError("");
    } catch (err) {
      setError(err.response?.data?.message || "Failed to create lead");
    }
  };

  return (
    <main className="dashboard-page">
      <div className="dashboard-shell">
        <Navbar onAddLead={() => setShowAddForm((prev) => !prev)} />

<button
  onClick={handleLogout}
  style={{
    position: "absolute",
    top: "20px",
    right: "20px",
    padding: "8px 12px",
    background: "red",
    color: "white",
    border: "none",
    cursor: "pointer"
  }}
>
  Logout
</button>

        {showAddForm ? (
          <section className="add-lead-card">
            <h3>Add New Lead</h3>
            <form className="add-lead-form" onSubmit={handleCreateLead}>
              <input
                type="text"
                placeholder="Name"
                value={newLead.name}
                onChange={(e) => setNewLead((prev) => ({ ...prev, name: e.target.value }))}
                required
              />
              <input
                type="email"
                placeholder="Email"
                value={newLead.email}
                onChange={(e) => setNewLead((prev) => ({ ...prev, email: e.target.value }))}
                required
              />
              <input
                type="text"
                placeholder="Source"
                value={newLead.source}
                onChange={(e) => setNewLead((prev) => ({ ...prev, source: e.target.value }))}
                required
              />
              <button className="btn btn-primary" type="submit">
                Save Lead
              </button>
            </form>
          </section>
        ) : null}

        <StatsCards leads={sortedLeads} />

        {error ? <p className="error-text">{error}</p> : null}
        {loading ? (
          <div className="table-card">
            <p className="muted">Loading leads...</p>
          </div>
        ) : (
          <LeadsTable
            leads={sortedLeads}
            onStatusChange={handleStatusChange}
            onOpenNotes={setActiveLead}
          />
        )}
      </div>

      {activeLead ? (
        <LeadModal
          lead={activeLead}
          onClose={() => setActiveLead(null)}
          onStatusUpdate={handleStatusChange}
          onAddNote={handleAddNote}
        />
      ) : null}
    </main>
  );
}

export default Dashboard;

