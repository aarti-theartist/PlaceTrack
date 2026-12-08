
const express = require("express");
const app = express();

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


// Start server
app.listen(3000, () => {
  console.log("Server started");
});
