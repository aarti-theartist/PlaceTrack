import { useState, useEffect } from "react";

const API = "http://localhost:3000/applications";
const STATUSES = ["Applied", "Interview", "Offer", "Rejected"];

function App() {
  const [applications, setApplications] = useState([]);
  const [company, setCompany] = useState("");
  const [status, setStatus] = useState("Applied");
  const [editingId, setEditingId] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    async function loadApplications() {
      try {
        const response = await fetch(API);
        if (!response.ok) throw new Error("Could not load applications");
        setApplications(await response.json());
      } catch (err) {
        setError(err.message);
      }
    }
    loadApplications();
  }, []);

  function resetForm() {
    setCompany("");
    setStatus("Applied");
    setEditingId(null);
  }

  function startEdit(item) {
    setEditingId(item.id);
    setCompany(item.company);
    setStatus(item.status);
    setError("");
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setError("");

    if (!company.trim()) {
      setError("Company is required");
      return;
    }

    const isEditing = editingId !== null;

    try {
      const response = await fetch(isEditing ? `${API}/${editingId}` : API, {
        method: isEditing ? "PUT" : "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ company: company.trim(), status }),
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error);

      if (isEditing) {
        setApplications((previous) =>
          previous.map((item) =>
            item.id === editingId ? data.application : item
          )
        );
      } else {
        setApplications((previous) => [...previous, data]);
      }
      resetForm();
    } catch (err) {
      setError(err.message);
    }
  }

  async function handleDelete(id) {
    setError("");
    try {
      const response = await fetch(`${API}/${id}`, { method: "DELETE" });
      if (!response.ok) throw new Error("Could not delete application");
      setApplications((previous) => previous.filter((item) => item.id !== id));
      if (id === editingId) resetForm();
    } catch (err) {
      setError(err.message);
    }
  }

  return (
    <div>
      <h1>PlaceTrack</h1>

      <form onSubmit={handleSubmit}>
        <input
          placeholder="Company name"
          value={company}
          onChange={(e) => setCompany(e.target.value)}
        />
        <select value={status} onChange={(e) => setStatus(e.target.value)}>
          {STATUSES.map((s) => (
            <option key={s}>{s}</option>
          ))}
        </select>
        <button type="submit">
          {editingId !== null ? "Save Changes" : "Add Application"}
        </button>
        {editingId !== null && (
          <button type="button" onClick={resetForm}>Cancel</button>
        )}
      </form>

      {error && <p>{error}</p>}

      <ul>
        {applications.map((item) => (
          <li key={item.id}>
            {item.company} - {item.status}{" "}
            <button onClick={() => startEdit(item)}>Edit</button>
            <button onClick={() => handleDelete(item.id)}>Delete</button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;