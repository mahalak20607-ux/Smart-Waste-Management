import { useEffect, useState } from "react";
import apiRequest from "../api";

function MyReports() {
  const [reports, setReports] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const loadReports = async () => {
      try {
        const data = await apiRequest("/reports/my-reports");
        setReports(data.data || []);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    loadReports();
  }, []);

  const getStatusClass = (status) =>
    status.toLowerCase().replace(/\s+/g, "-");

  return (
    <main className="dashboard">
      <div className="page-heading">
        <span className="eyebrow">REPORT MANAGEMENT</span>
        <h1>My Reports</h1>
        <p>View your submitted waste reports and follow their progress.</p>
      </div>

      {error && <div className="error-message">{error}</div>}

      {loading ? (
        <div className="empty-state">Loading your reports...</div>
      ) : reports.length === 0 ? (
        <div className="empty-state">
          <span>{"\u267B"}</span>
          <h3>No reports yet</h3>
          <p>Your submitted garbage reports will appear here.</p>
        </div>
      ) : (
        <div className="reports-list">
          {reports.map((report) => (
            <article className="report-card" key={report._id}>
              <div className="report-card-top">
                <div>
                  <span className="report-type">{report.wasteType} Waste</span>
                  <h3>{report.area}</h3>
                  <p>{"\u267B"} {report.landmark}</p>
                </div>
                <span className={`status-badge ${getStatusClass(report.status)}`}>
                  {report.status}
                </span>
              </div>

              <p className="report-description">{report.description}</p>

              <div className="report-card-bottom">
                <span>Reported on: {new Date(report.date).toLocaleDateString()}</span>
                <span>Report ID: {report._id.slice(-6).toUpperCase()}</span>
              </div>
            </article>
          ))}
        </div>
      )}
    </main>
  );
}

export default MyReports;

