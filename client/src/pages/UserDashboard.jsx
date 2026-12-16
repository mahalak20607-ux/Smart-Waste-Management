import { useEffect, useState } from "react";
import apiRequest from "../api";

function UserDashboard({ setPage }) {
  const [reports, setReports] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadReports = async () => {
      try {
        const data = await apiRequest("/reports/my-reports");
        setReports(data.data || []);
      } catch (error) {
        console.error("Unable to load reports:", error.message);
      } finally {
        setLoading(false);
      }
    };

    loadReports();
  }, []);

  const collected = reports.filter((r) => r.status === "Collected").length;
  const pending = reports.filter((r) => r.status === "Reported").length;
  const inProgress = reports.filter((r) => r.status === "In Progress").length;

  return (
    <main className="dashboard">
      <section className="welcome-banner">
        <div>
          <span className="eyebrow">CLEANER COMMUNITIES START WITH YOU</span>
          <h1>Welcome back!</h1>
          <p>Help make your neighbourhood cleaner, greener and healthier.</p>
          <button className="banner-btn" onClick={() => setPage("report")}>
            + Report Garbage
          </button>
        </div>
        <div className="banner-illustration">{"\u267B"}</div>
      </section>

      <section className="section-heading">
        <div>
          <h2>Your Activity Overview</h2>
          <p>Track your waste collection reports.</p>
        </div>
      </section>

      <section className="stats-grid">
        <div className="stat-card">
          <span className="stat-icon">{"\u267B"}</span>
          <p>Total Reports</p>
          <h2>{loading ? "..." : reports.length}</h2>
        </div>
        <div className="stat-card">
          <span className="stat-icon">{"\u267B"}</span>
          <p>Reported</p>
          <h2>{loading ? "..." : pending}</h2>
        </div>
        <div className="stat-card">
          <span className="stat-icon">{"\u267B"}</span>
          <p>In Progress</p>
          <h2>{loading ? "..." : inProgress}</h2>
        </div>
        <div className="stat-card">
          <span className="stat-icon">?</span>
          <p>Collected</p>
          <h2>{loading ? "..." : collected}</h2>
        </div>
      </section>

      <section className="action-grid">
        <button className="action-card" onClick={() => setPage("report")}>
          <span>{"\u267B"}</span>
          <h3>Report Waste</h3>
          <p>Report a garbage-filled area in your neighbourhood.</p>
          <strong>Submit a report ?</strong>
        </button>

        <button className="action-card" onClick={() => setPage("reports")}>
          <span>{"\u267B"}</span>
          <h3>Track My Reports</h3>
          <p>View your submitted reports and collection status.</p>
          <strong>View reports ?</strong>
        </button>
      </section>

      <section className="impact-banner">
        <span>{"\u267B"}</span>
        <div>
          <h3>Small actions create a cleaner future.</h3>
          <p>Your reports help the community take action against waste.</p>
        </div>
      </section>
    </main>
  );
}

export default UserDashboard;

