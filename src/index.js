const express = require("express");
const dotenv = require("dotenv");

dotenv.config();

const app = express();
app.use(express.json());

const PORT = process.env.PORT || 5000;

let users = [];
let nextId = 1;

app.get("/", (req, res) => {
  res.send("CRUD API Running");
});

app.get("/health", (req, res) => {
  res.json({
    status: "healthy",
    application: "running"
  });
});

app.get("/users", (req, res) => {
  res.json(users);
});

app.post("/users", (req, res) => {
  const user = {
    id: nextId++,
    name: req.body.name,
    email: req.body.email
  };

  users.push(user);

  res.status(201).json(user);
});

app.put("/users/:id", (req, res) => {
  const user = users.find(u => u.id == req.params.id);

  if (!user) {
    return res.status(404).json({ message: "User not found" });
  }

  user.name = req.body.name;
  user.email = req.body.email;

  res.json(user);
});

app.delete("/users/:id", (req, res) => {
  users = users.filter(u => u.id != req.params.id);

  res.json({ message: "User deleted" });
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
