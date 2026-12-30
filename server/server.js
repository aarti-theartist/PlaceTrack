const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors({ origin: "http://localhost:5173" }));
app.use(express.json());
let nextId = 5;

// Our temporary application data
const applications = [
  {
    id: 1,
    company: "Test Company",
    status: "Applied"
  }
];
app.get("/applications", (req, res) => {
  res.json(applications);
});

// Home route
app.get("/", (req, res) => {
  res.send("PlaceTrack is running");
});

app.post("/applications", (req, res) => {
  const { company, status } = req.body;

  if (!company) {
    return res.status(400).json({ error: "Company is required" });
  }

  const newApplication = {
    id: nextId++,
    company,
    status: status || "Applied"
  };

  applications.push(newApplication);
  res.status(201).json(newApplication);
});
app.delete("/applications/:id", (req, res) => {
  const id = Number(req.params.id);
  const index = applications.findIndex((a) => a.id === id);

  if (index === -1) {
    return res.status(404).json({ error: "Application not found" });
  }

  applications.splice(index, 1);
  res.json({ message: "Deleted" });
});

app.put("/applications/:id", (req, res) => {
  const id = Number(req.params.id);

  const index = applications.findIndex((a) => a.id === id);

  if (index === -1) {
    return res.status(404).json({
      error: "Application not found"
    });
  }

  const { company, status } = req.body;

  if (company !== undefined && !company.trim()) {
    return res.status(400).json({
      error: "Company cannot be empty"
    });
  }

  applications[index] = {
    ...applications[index],
    company: company ?? applications[index].company,
    status: status ?? applications[index].status
  };

  res.json({
    message: "Application updated",
    application: applications[index]
  });
});

// Start server
app.listen(3000, () => {
  console.log("Server started");
});
