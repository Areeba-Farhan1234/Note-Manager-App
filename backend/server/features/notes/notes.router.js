const express = require("express");
const router = express.Router();
const {
  getNotes,
  createNote,
  updateNote,
  deleteNote,
} = require("../notes/notes.controller");

// GET all notes
router.get("/", getNotes);

// POST create new note
router.post("/", createNote);

// PUT update note
router.put("/:id", updateNote);

// DELETE note
router.delete("/:id", deleteNote);

module.exports = router;
