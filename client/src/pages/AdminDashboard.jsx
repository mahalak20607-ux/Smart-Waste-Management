import { useEffect, useState } from "react";
import apiRequest from "../api";

function AdminDashboard() {
  const [reports, setReports] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [updating, setUpdating] = useState("");

  const loadReports = async () => {
    try {
      setError("");
      const data = await apiRequest("/reports");
      setReports(data.data || []);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadReports();
  }, []);

  const updateStatus = async (id, status) => {
    try {
      setUpdating(id);
      await apiRequest(`/reports/${id}/status`, {
        method: "PUT",
        body: JSON.stringify({ status }),
      });
      await loadReports();
    } catch (err) {
      setError(err.message);
    } finally {
      setUpdating("");
    }
  };

  const reported = reports.filter((r) => r.status === "Reported").length;
  const progress = reports.filter((r) => r.status === "In Progress").length;
  const collected = reports.filter((r) => r.status === "Collected").length;

  return (
    <main className="dashboard admin-page">
      <div className="page-heading">
        <span className="eyebrow">ADMINISTRATION PANEL</span>
        <h1>Waste Management Dashboard</h1>
        <p>Monitor citizen reports and manage waste collection activities.</p>
      </div>

      <section className="stats-grid admin-stats">
        <div className="stat-card">
          <span className="stat-icon">{"\u267B"}</span>
          <p>Total Reports</p>
          <h2>{reports.length}</h2>
        </div>
        <div className="stat-card">
          <span className="stat-icon">{"\u267B"}</span>
          <p>Reported</p>
          <h2>{reported}</h2>
        </div>
        <div className="stat-card">
          <span className="stat-icon">{"\u267B"}</span>
          <p>In Progress</p>
          <h2>{progress}</h2>
        </div>
        <div className="stat-card">
          <span className="stat-icon">?</span>
          <p>Collected</p>
          <h2>{collected}</h2>
        </div>
      </section>

      <section className="admin-table-section">
        <div className="table-heading">
          <div>
            <h2>Citizen Waste Reports</h2>
            <p>Review reports and update collection status.</p>
          </div>
          <button className="refresh-btn" onClick={loadReports}>? Refresh</button>
        </div>

        {error && <div className="error-message">{error}</div>}

        {loading ? (
          <div className="empty-state">Loading reports...</div>
        ) : reports.length === 0 ? (
          <div className="empty-state">No waste reports available.</div>
        ) : (
          <div className="table-wrapper">
            <table className="admin-table">
              <thead>
                <tr>
                  <th>Location</th>
                  <th>Waste Type</th>
                  <th>Reported By</th>
                  <th>Date</th>
                  <th>Status</th>
                  <th>Update Status</th>
                </tr>
              </thead>
              <tbody>
                {reports.map((report) => (
                  <tr key={report._id}>
                    <td>
                      <strong>{report.area}</strong>
                      <small>{report.landmark}</small>
                    </td>
                    <td>{report.wasteType}</td>
                    <td>
                      {report.reportedBy?.name || "Citizen"}
                      <small>{report.reportedBy?.email || ""}</small>
                    </td>
                    <td>{new Date(report.date).toLocaleDateString()}</td>
                    <td>
                      <span className={`status-badge ${report.status.toLowerCase().replace(/\s+/g, "-")}`}>
                        {report.status}
                      </span>
                    </td>
                    <td>
                      <select
                        className="status-select"
                        value={report.status}
                        disabled={updating === report._id}
                        onChange={(e) => updateStatus(report._id, e.target.value)}
                      >
                        <option value="Reported">Reported</option>
                        <option value="In Progress">In Progress</option>
                        <option value="Collected">Collected</option>
                      </select>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </main>
  );
}

export default AdminDashboard;

