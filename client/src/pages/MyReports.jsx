
import { useEffect, useState } from "react";
import apiRequest from "../api";

function MyReports() {
  const [reports, setReports] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");
  const [editingId, setEditingId] = useState(null);
  const [saving, setSaving] = useState(false);

  const [formData, setFormData] = useState({
    area: "",
    landmark: "",
    description: "",
    wasteType: "Household",
  });

  const loadReports = async () => {
    try {
      setError("");
      const data = await apiRequest("/reports/my-reports");
      setReports(data.data || []);
    } catch (err) {
      setError(err.message || "Unable to load reports.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadReports();
  }, []);

  const startEdit = (report) => {
    setEditingId(report._id);
    setFormData({
      area: report.area || "",
      landmark: report.landmark || "",
      description: report.description || "",
      wasteType: report.wasteType || "Household",
    });
    setError("");
    setMessage("");
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  const handleUpdate = async (e) => {
    e.preventDefault();

    if (formData.description.trim().length < 10) {
      setError("Description must contain at least 10 characters.");
      return;
    }

    try {
      setSaving(true);
      setError("");
      setMessage("");

      await apiRequest(`/reports/${editingId}`, {
        method: "PUT",
        body: JSON.stringify(formData),
      });

      setEditingId(null);
      setMessage("Report updated successfully!");
      await loadReports();
    } catch (err) {
      setError(err.message || "Unable to update report.");
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this report?"
    );

    if (!confirmed) return;

    try {
      setError("");
      setMessage("");

      await apiRequest(`/reports/${id}`, {
        method: "DELETE",
      });

      setReports((previous) =>
        previous.filter((report) => report._id !== id)
      );

      if (editingId === id) setEditingId(null);

      setMessage("Report deleted successfully!");
    } catch (err) {
      setError(err.message || "Unable to delete report.");
    }
  };

  const getStatusClass = (status) =>
    String(status || "").trim().toLowerCase().replace(/\s+/g, "-");

  // Only this user's collected reports
  const collectionLog = reports.filter(
    (report) =>
      String(report.status || "").trim().toLowerCase() === "collected"
  );

  return (
    <main className="dashboard">

      {/* MY REPORTS */}

      <div className="page-heading">
        <span className="eyebrow">REPORT MANAGEMENT</span>
        <h1>My Reports</h1>
        <p>View your submitted waste reports and follow their progress.</p>
      </div>

      {error && <div className="error-message">{error}</div>}
      {message && <div className="success-message">{message}</div>}

      {loading ? (
        <div className="empty-state">Loading your reports...</div>
      ) : reports.length === 0 ? (
        <div className="empty-state">
          <span>♻️</span>
          <h3>No reports yet</h3>
          <p>Your submitted waste reports will appear here.</p>
        </div>
      ) : (
        <div className="reports-list">
          {reports.map((report) => {
            const canManage =
              String(report.status || "").trim().toLowerCase() === "reported";

            return (
              <article className="report-card" key={report._id}>
                <div className="report-card-top">
                  <div>
                    <span className="report-type">
                      {report.wasteType} Waste
                    </span>
                    <h3>{report.area}</h3>
                    <p>📍 {report.landmark}</p>
                  </div>

                  <span className={`status-badge ${getStatusClass(report.status)}`}>
                    {report.status}
                  </span>
                </div>

                <p className="report-description">{report.description}</p>

                <div className="report-card-bottom">
                  <span>
                    Reported on: {new Date(report.date).toLocaleDateString()}
                  </span>
                  <span>
                    Report ID: {String(report._id).slice(-6).toUpperCase()}
                  </span>
                </div>

                {canManage && (
                  <div style={{
                    display: "flex",
                    gap: "12px",
                    marginTop: "20px",
                    flexWrap: "wrap"
                  }}>
                    <button
                      type="button"
                      onClick={() => startEdit(report)}
                      style={{
                        background: "#176b4b",
                        color: "white",
                        padding: "11px 22px",
                        border: "none",
                        borderRadius: "8px",
                        cursor: "pointer",
                        fontWeight: "700"
                      }}
                    >
                      ✏️ Edit Report
                    </button>

                    <button
                      type="button"
                      onClick={() => handleDelete(report._id)}
                      style={{
                        background: "#dc2626",
                        color: "white",
                        padding: "11px 22px",
                        border: "none",
                        borderRadius: "8px",
                        cursor: "pointer",
                        fontWeight: "700"
                      }}
                    >
                      🗑️ Delete Report
                    </button>
                  </div>
                )}

                {!canManage && (
                  <p style={{
                    marginTop: "16px",
                    color: "#64748b",
                    fontSize: "13px"
                  }}>
                    🔒 Editing and deleting are unavailable after processing starts.
                  </p>
                )}

                {editingId === report._id && (
                  <form
                    onSubmit={handleUpdate}
                    style={{
                      marginTop: "22px",
                      padding: "24px",
                      borderRadius: "12px",
                      background: "#f1f8f3",
                      border: "1px solid #dcebe0",
                      display: "grid",
                      gap: "12px"
                    }}
                  >
                    <h3>Edit Waste Report</h3>

                    <label>Area</label>
                    <input
                      name="area"
                      value={formData.area}
                      onChange={handleChange}
                      required
                    />

                    <label>Landmark</label>
                    <input
                      name="landmark"
                      value={formData.landmark}
                      onChange={handleChange}
                      required
                    />

                    <label>Description</label>
                    <textarea
                      name="description"
                      value={formData.description}
                      onChange={handleChange}
                      minLength={10}
                      required
                      rows={4}
                    />

                    <label>Waste Type</label>
                    <select
                      name="wasteType"
                      value={formData.wasteType}
                      onChange={handleChange}
                      required
                    >
                      <option value="Household">Household</option>
                      <option value="Plastic">Plastic</option>
                      <option value="Construction">Construction</option>
                      <option value="Other">Other</option>
                    </select>

                    <div style={{
                      display: "flex",
                      gap: "10px",
                      flexWrap: "wrap",
                      marginTop: "10px"
                    }}>
                      <button type="submit" disabled={saving}>
                        {saving ? "Saving..." : "Save Changes"}
                      </button>

                      <button
                        type="button"
                        onClick={() => setEditingId(null)}
                        disabled={saving}
                      >
                        Cancel
                      </button>
                    </div>
                  </form>
                )}
              </article>
            );
          })}
        </div>
      )}

      {/* USER COLLECTION LOG */}

      <section className="admin-table-section" style={{ marginTop: "35px" }}>
        <div className="table-heading">
          <div>
            <span className="eyebrow">COLLECTION HISTORY</span>
            <h2>♻ My Collection Log</h2>
            <p>Track the waste reports collected from your locations.</p>
          </div>

          <span className="status-badge collected">
            {collectionLog.length} Collected
          </span>
        </div>

        {loading ? (
          <div className="empty-state">Loading collection history...</div>
        ) : collectionLog.length === 0 ? (
          <div className="empty-state">
            <h3>No collection records yet</h3>
            <p>
              Your reports will appear here after the Admin marks them as Collected.
            </p>
          </div>
        ) : (
          <div className="table-wrapper">
            <table className="admin-table">
              <thead>
                <tr>
                  <th>Location</th>
                  <th>Waste Type</th>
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

export default MyReports;
