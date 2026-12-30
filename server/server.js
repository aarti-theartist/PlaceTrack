const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors({ origin: "http://localhost:5173" }));
app.use(express.json());

let nextId = 5;

// Our temporary application data
const applications = [
  { id: 1, company: "Test Company", role: "", link: "", status: "Applied" }
];

// A link is optional, but if given it must be a web address
const isValidLink = (link) => !link || /^https?:\/\//i.test(link);

// Home route
app.get("/", (req, res) => {
  res.send("PlaceTrack is running");
});

// Read
app.get("/applications", (req, res) => {
  res.json(applications);
});

// Create
app.post("/applications", (req, res) => {
  const { company, role, link, status } = req.body;

  if (!company || !company.trim()) {
    return res.status(400).json({ error: "Company is required" });
  }
  if (!isValidLink(link)) {
    return res.status(400).json({ error: "Link must start with http or https" });
  }

  const newApplication = {
    id: nextId++,
    company,
    role: role || "",
    link: link || "",
    status: status || "Applied"
  };

  applications.push(newApplication);
  res.status(201).json(newApplication);
});

// Update
app.put("/applications/:id", (req, res) => {
  const id = Number(req.params.id);
  const index = applications.findIndex((a) => a.id === id);

  if (index === -1) {
    return res.status(404).json({ error: "Application not found" });
  }

  const { company, role, link, status } = req.body;

  if (company !== undefined && !company.trim()) {
    return res.status(400).json({ error: "Company cannot be empty" });
  }
  if (!isValidLink(link)) {
    return res.status(400).json({ error: "Link must start with http or https" });
  }

  const old = applications[index];
  applications[index] = {
    ...old,
    company: company ?? old.company,
    role: role ?? old.role,
    link: link ?? old.link,
    status: status ?? old.status
  };

  res.json({ message: "Application updated", application: applications[index] });
});

// Delete
app.delete("/applications/:id", (req, res) => {
  const id = Number(req.params.id);
  const index = applications.findIndex((a) => a.id === id);

  if (index === -1) {
    return res.status(404).json({ error: "Application not found" });
  }

  applications.splice(index, 1);
  res.json({ message: "Deleted" });});

// Start server
app.listen(3000, () => {
  console.log("Server started");});