const express = require("express");
const app = express();

app.get("/",(req,res) => {
    res.send("PlaceTrack is running")
})

app.get("/about", (req, res) => {
  res.send("This is the about page of PlaceTrack.");
});

app.listen(3000, () => {
    console.log("Server is running on port 3000");
});
