const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

const colleges = require("./data.json");

// Home route
app.get("/", (req, res) => {
  res.send("Backend is working 🚀");
});

// Get all colleges
app.get("/colleges", (req, res) => {
  res.json(colleges);
});

// Get one college
app.get("/college/:id", (req, res) => {
  const college = colleges.find(
    c => c.id == req.params.id
  );

  res.json(college);
});

app.listen(5000, () => {
  console.log("Server running on port 5000");
});