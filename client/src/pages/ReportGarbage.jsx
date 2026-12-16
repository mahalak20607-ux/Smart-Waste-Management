import { useState } from "react";
import apiRequest from "../api";

function ReportGarbage() {
  const [form, setForm] = useState({
    area: "",
    landmark: "",
    description: "",
    wasteType: "Household",
  });
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage("");
    setError("");
    setLoading(true);

    try {
      const data = await apiRequest("/reports", {
        method: "POST",
        body: JSON.stringify(form),
      });

      setMessage(data.message || "Waste report submitted successfully!");
      setForm({
        area: "",
        landmark: "",
        description: "",
        wasteType: "Household",
      });
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="form-page">
      <div className="page-heading">
        <span className="eyebrow">COMMUNITY ACTION</span>
        <h1>Report Garbage</h1>
        <p>Help us identify waste-filled areas and keep your neighbourhood clean.</p>
      </div>

      <div className="report-layout">
        <form className="report-form" onSubmit={handleSubmit}>
          <h2>Location & Waste Details</h2>
          <p className="form-description">Please provide accurate details about the location.</p>

          {message && <div className="success-message">{message}</div>}
          {error && <div className="error-message">{error}</div>}

          <label>Area / Locality *</label>
          <input
            name="area"
            value={form.area}
            onChange={handleChange}
            placeholder="e.g. Avadi, Chennai"
            required
          />

          <label>Nearby Landmark *</label>
          <input
            name="landmark"
            value={form.landmark}
            onChange={handleChange}
            placeholder="e.g. Near bus stand"
            required
          />

          <label>Waste Type *</label>
          <select name="wasteType" value={form.wasteType} onChange={handleChange} required>
            <option value="Household">Household Waste</option>
            <option value="Plastic">Plastic Waste</option>
            <option value="Construction">Construction Waste</option>
            <option value="Other">Other</option>
          </select>

          <label>Description *</label>
          <textarea
            name="description"
            value={form.description}
            onChange={handleChange}
            placeholder="Describe the garbage problem (minimum 10 characters)..."
            minLength={10}
            rows={5}
            required
          />

          <button className="primary-btn" type="submit" disabled={loading}>
            {loading ? "Submitting..." : "Submit Waste Report ?"}
          </button>
        </form>

        <aside className="report-info">
          <span className="info-icon">{"\u267B"}</span>
          <h3>Be a part of the solution</h3>
          <p>Your report helps the administration identify and manage waste collection efficiently.</p>
          <div className="info-point">? Accurate location details</div>
          <div className="info-point">? Track your report status</div>
          <div className="info-point">? Support a cleaner community</div>
        </aside>
      </div>
    </main>
  );
}

export default ReportGarbage;

