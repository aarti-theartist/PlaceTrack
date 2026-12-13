
const express = require("express");
const app = express();
app.use(express.json());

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
    id: applications.length + 1,
    company,
    status: status || "Applied"
  };

  applications.push(newApplication);
  res.status(201).json(newApplication);
});
// Start server
app.listen(3000, () => {
  console.log("Server started");
});
