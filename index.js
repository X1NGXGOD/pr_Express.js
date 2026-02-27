const express = require('express');
const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

// GET / - redirect to tasks
app.get('/', (req, res) => {
  res.redirect('/tasks');
});

// In-memory storage for tasks
const tasks = [
  { id: 1, title: 'Купити молоко' },
  { id: 2, title: 'Вивчити Express API' },
  { id: 3, title: 'Написати тести' }
];
let nextId = 4;

// GET /tasks - return list of tasks
app.get('/tasks', (req, res) => {
  res.json(tasks);
});

// POST /tasks - add a task
app.post('/tasks', (req, res) => {
  const { title } = req.body;
  if (!title || typeof title !== 'string') {
    return res.status(400).json({ error: 'Title is required' });
  }
  const task = {
    id: nextId++,
    title: title.trim()
  };
  tasks.push(task);
  res.status(201).json(task);
});

// GET /tasks/:id - get task by id
app.get('/tasks/:id', (req, res) => {
  const id = parseInt(req.params.id, 10);
  const task = tasks.find((t) => t.id === id);
  if (!task) {
    return res.status(404).json({ error: 'Task not found' });
  }
  res.json(task);
});

// PATCH /tasks/:id - update task by id
app.patch('/tasks/:id', (req, res) => {
  const id = parseInt(req.params.id, 10);
  const task = tasks.find((t) => t.id === id);
  if (!task) {
    return res.status(404).json({ error: 'Task not found' });
  }
  const { title } = req.body;
  if (title !== undefined) {
    if (typeof title !== 'string') {
      return res.status(400).json({ error: 'Title must be a string' });
    }
    task.title = title.trim();
  }
  res.json(task);
});

// DELETE /tasks/:id - delete task by id
app.delete('/tasks/:id', (req, res) => {
  const id = parseInt(req.params.id, 10);
  const index = tasks.findIndex((t) => t.id === id);
  if (index === -1) {
    return res.status(404).json({ error: 'Task not found' });
  }
  tasks.splice(index, 1);
  res.status(204).send();
});

app.listen(PORT, () => {
  console.log(`Todo API server running at http://localhost:${PORT}`);
});
