const express = require("express");
const cors = require("cors");
require("dotenv").config();

const db = require("./db");

const app = express();
const PORT = process.env.PORT || 3000;

// This lets Express read JSON from React.
app.use(express.json());

// This lets React on port 5173 talk to Express on port 3000.
app.use(cors());

// GET: React asks for all notes.
app.get("/api/notes", (req, res) => {
  const sql = "SELECT * FROM notes ORDER BY id DESC";

  db.query(sql, (error, notes) => {
    if (error) {
      console.error(error);
      res.status(500).json({ success:false, error:error.message });
      return;
    }

    res.json(notes);
  });
});

// POST: React sends one new note.
app.post("/api/notes", (req, res) => {
  const text = req.body.text;

  if (!text) {
    res.status(400).json({ message: "Note text is required." });
    return;
  }

  const sql = "INSERT INTO notes (text) VALUES (?)";

  db.query(sql, [text], (error, result) => {
    if (error) {
      res.status(500).json({ message: "Could not add note." });
      return;
    }

    res.status(201).json({
      id: result.insertId,
      text: text
    });
  });
});

// DELETE: React sends the id of the note to delete.
app.delete("/api/notes/:id", (req, res) => {
  const id = req.params.id;
  const sql = "DELETE FROM notes WHERE id = ?";

  db.query(sql, [id], (error) => {
    if (error) {
      res.status(500).json({ message: "Could not delete note." });
      return;
    }

    res.json({ message: "Note deleted." });
  });
});

app.listen(PORT, () => {
  console.log(`Backend server running at http://localhost:${PORT}`);
});
