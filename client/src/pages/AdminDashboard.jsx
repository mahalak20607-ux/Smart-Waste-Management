
import { useEffect, useState } from "react";
import apiRequest from "../api";

function AdminDashboard() {
  const [reports, setReports] = useState([]);
  const [collectionLog, setCollectionLog] = useState([]);
  const [loading, setLoading] = useState(true);
  const [logLoading, setLogLoading] = useState(true);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");
  const [updating, setUpdating] = useState("");
  const [deleting, setDeleting] = useState("");

  // LOAD ALL REPORTS
  const loadReports = async () => {
    try {
      setError("");
      const data = await apiRequest("/reports");
      setReports(data.data || []);
    } catch (err) {
      setError(err.message || "Unable to load reports.");
    } finally {
      setLoading(false);
    }
  };

  // LOAD COLLECTION LOG
  const loadCollectionLog = async () => {
    try {
      const data = await apiRequest("/reports/collected");
      setCollectionLog(data.data || []);
    } catch (err) {
      setError(err.message || "Unable to load collection log.");
    } finally {
      setLogLoading(false);
    }
  };

  // REFRESH BOTH SECTIONS
  const refreshDashboard = async () => {
    setMessage("");
    await Promise.all([
      loadReports(),
      loadCollectionLog(),
    ]);
  };

  useEffect(() => {
    refreshDashboard();
  }, []);

  // UPDATE REPORT STATUS
  const updateStatus = async (id, status) => {
    try {
      setUpdating(id);
      setError("");
      setMessage("");

      await apiRequest(`/reports/${id}/status`, {
        method: "PUT",
        body: JSON.stringify({ status }),
      });

      setMessage("Report status updated successfully!");
      await refreshDashboard();
    } catch (err) {
      setError(err.message || "Unable to update status.");
    } finally {
      setUpdating("");
    }
  };

  // ADMIN DELETE REPORT
  const deleteReport = async (id) => {
    const confirmed = window.confirm(
      "Are you sure you want to permanently delete this report?"
    );

    if (!confirmed) return;

    try {
      setDeleting(id);
      setError("");
      setMessage("");

      await apiRequest(`/reports/admin/${id}`, {
        method: "DELETE",
      });

      setReports((previous) =>
        previous.filter((report) => report._id !== id)
      );

      setCollectionLog((previous) =>
        previous.filter((report) => report._id !== id)
      );

      setMessage("Report deleted successfully!");
      await refreshDashboard();
    } catch (err) {
      setError(err.message || "Unable to delete report.");
    } finally {
      setDeleting("");
    }
  };

  const reported = reports.filter(
    (r) => r.status === "Reported"
  ).length;

  const progress = reports.filter(
    (r) => r.status === "In Progress"
  ).length;

  const collected = reports.filter(
    (r) => r.status === "Collected"
  ).length;

  const getStatusClass = (status) =>
    String(status || "")
      .toLowerCase()
      .replace(/\s+/g, "-");

  return (
    <main className="dashboard admin-page">

      {/* PAGE HEADING */}

      <div className="page-heading">
        <span className="eyebrow">ADMINISTRATION PANEL</span>
        <h1>Waste Management Dashboard</h1>
        <p>
          Monitor citizen reports and manage waste collection activities.
        </p>
      </div>

      {/* DASHBOARD STATISTICS */}

      <section className="stats-grid admin-stats">

        <div className="stat-card">
          <span className="stat-icon">♻</span>
          <p>Total Reports</p>
          <h2>{reports.length}</h2>
        </div>

        <div className="stat-card">
          <span className="stat-icon">♻</span>
          <p>Reported</p>
          <h2>{reported}</h2>
        </div>

        <div className="stat-card">
          <span className="stat-icon">♻</span>
          <p>In Progress</p>
          <h2>{progress}</h2>
        </div>

        <div className="stat-card">
          <span className="stat-icon">♻</span>
          <p>Collected</p>
          <h2>{collected}</h2>
        </div>

      </section>

      {error && (
        <div className="error-message">{error}</div>
      )}

      {message && (
        <div className="success-message">{message}</div>
      )}

      {/* CITIZEN REPORTS */}

      <section className="admin-table-section">

        <div className="table-heading">
          <div>
            <h2>Citizen Waste Reports</h2>
            <p>Review reports and update collection status.</p>
          </div>

          <button
            className="refresh-btn"
            onClick={refreshDashboard}
            disabled={updating !== "" || deleting !== ""}
          >
            ♻ Refresh
          </button>
        </div>

        {loading ? (
          <div className="empty-state">
            Loading reports...
          </div>
        ) : reports.length === 0 ? (
          <div className="empty-state">
            No waste reports available.
          </div>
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
                  <th>Action</th>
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
                      <small>
                        {report.reportedBy?.email || ""}
                      </small>
                    </td>

                    <td>
                      {new Date(report.date).toLocaleDateString()}
                    </td>

                    <td>
                      <span
                        className={`status-badge ${getStatusClass(
                          report.status
                        )}`}
                      >
                        {report.status}
                      </span>
                    </td>

                    <td>
                      <select
                        className="status-select"
                        value={report.status}
                        disabled={
                          updating === report._id ||
                          deleting === report._id
                        }
                        onChange={(e) =>
                          updateStatus(report._id, e.target.value)
                        }
                      >
                        <option value="Reported">Reported</option>
                        <option value="In Progress">In Progress</option>
                        <option value="Collected">Collected</option>
                      </select>
                    </td>

                    <td>
                      <button
                        type="button"
                        onClick={() => deleteReport(report._id)}
                        disabled={
                          deleting === report._id ||
                          updating === report._id
                        }
                        style={{
                          background: "#dc2626",
                          color: "#ffffff",
                          border: "none",
                          padding: "9px 13px",
                          borderRadius: "7px",
                          cursor: "pointer",
                          fontWeight: "600",
                          whiteSpace: "nowrap",
                        }}
                      >
                        {deleting === report._id
                          ? "Deleting..."
                          : "🗑 Delete"}
                      </button>
                    </td>

                  </tr>
                ))}
              </tbody>

            </table>

          </div>
        )}

      </section>

      {/* COLLECTION LOG */}

      <section
        className="admin-table-section"
        style={{ marginTop: "28px" }}
      >

        <div className="table-heading">
          <div>
            <h2>♻ Collection Log</h2>
            <p>
              View all waste reports marked as collected.
            </p>
          </div>

          <span className="status-badge collected">
            {collectionLog.length} Collected
          </span>
        </div>

        {logLoading ? (
          <div className="empty-state">
            Loading collection log...
          </div>
        ) : collectionLog.length === 0 ? (
          <div className="empty-state">
            <h3>No collection records yet</h3>
            <p>
              Reports will appear here after their status changes to Collected.
            </p>
          </div>
        ) : (
          <div className="table-wrapper">

            <table className="admin-table">

              <thead>
                <tr>
                  <th>Location</th>
                  <th>Waste Type</th>
                  <th>Reported By</th>
                  <th>Reported Date</th>
                  <th>Last Updated</th>
                  <th>Status</th>
                </tr>
              </thead>

              <tbody>
                {collectionLog.map((report) => (
                  <tr key={report._id}>

                    <td>
                      <strong>{report.area}</strong>
                      <small>{report.landmark}</small>
                    </td>

                    <td>{report.wasteType}</td>

                    <td>
                      {report.reportedBy?.name || "Citizen"}
                      <small>
                        {report.reportedBy?.email || ""}
                      </small>
                    </td>

                    <td>
                      {new Date(report.date).toLocaleDateString()}
                    </td>

                    <td>
                      {report.updatedAt
                        ? new Date(report.updatedAt).toLocaleDateString()
                        : "Not available"}
                    </td>

                    <td>
                      <span className="status-badge collected">
                        Collected
                      </span>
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
