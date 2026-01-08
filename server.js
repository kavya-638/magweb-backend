const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

// TEMP email list (acts like database)
const emails = ["test@gmail.com", "admin@gmail.com"];

app.post("/api/auth/check-email", (req, res) => {
  const { email } = req.body;
  const exists = emails.includes(email);
  res.json({ exists });
});

app.listen(5000, () => {
  console.log("Backend running on http://localhost:5000");
});
