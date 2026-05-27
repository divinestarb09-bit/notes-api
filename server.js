 const express = require('express');
const app = express();

app.use(express.json());

let notes = [];
let nextId = 1;

// CREATE a note
app.post('/notes', (req, res) => {
  const { title, body } = req.body;

  if (!title || title.trim() === '') {
    return res.status(400).json({ error: 'Title is required' });
  }
  if (!body || body.length < 5) {
    return res.status(422).json({ error: 'Body must be at least 5 characters' });
  }

  const note = { id: nextId++, title, body };
  notes.push(note);
  return res.status(201).json(note);
});

// GET ALL notes
app.get('/notes', (req, res) => {
  return res.status(200).json(notes);
});

// GET ONE note
app.get('/notes/:id', (req, res) => {
  const note = notes.find(n => n.id === parseInt(req.params.id));

  if (!note) {
    return res.status(404).json({ error: 'Note not found' });
  }

  return res.status(200).json(note);
});

// UPDATE a note
app.patch('/notes/:id', (req, res) => {
  const note = notes.find(n => n.id === parseInt(req.params.id));

  if (!note) {
    return res.status(404).json({ error: 'Note not found' });
  }

  const { title, body } = req.body;
  if (title) note.title = title;
  if (body) note.body = body;

  return res.status(200).json(note);
});

// DELETE a note
app.delete('/notes/:id', (req, res) => {
  const index = notes.findIndex(n => n.id === parseInt(req.params.id));

  if (index === -1) {
    return res.status(404).json({ error: 'Note not found' });
  }

  notes.splice(index, 1);
  return res.status(200).json({ message: 'Note deleted successfully' });
});

// Start server
app.listen(3000, () => {
  console.log('Notes API running on http://localhost:3000');
});
