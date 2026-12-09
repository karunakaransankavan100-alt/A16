const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

require('dotenv').config();

const Student = require('./models/Student');

const app = express();
app.use(cors()); // lets the front end call this server
app.use(express.json()); // reads JSON sent in the request body

// 1. Check the server and the database connection
app.get('/api/status', (req, res) => {
  const connected = mongoose.connection.readyState === 1;
  res.json({ server: 'running', database: connected ? 'connected' : 'not connected' });
});

// 2. Save a new student
app.post('/api/students', async (req, res) => {
  try {
    const { name, email, course } = req.body || {};
    if (!name || !email || !course) {
      return res.status(400).json({ message: 'name, email and course are required' });
    }
    const student = await Student.create({ name, email, course });
    res.status(201).json(student);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// 3. Read all students
app.get('/api/students', async (req, res) => {
  try {
    const students = await Student.find().sort({ createdAt: -1 });
    res.json(students);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});
// Update a student
// Update a student
app.put('/api/students/:id', async (req, res) => {
  try {
    const student = await Student.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );

    if (!student) {
      return res.status(404).json({ message: 'Student not found' });
    }

    res.json(student);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

mongoose.connect(process.env.MONGO_URI)
  .then(() => {
    console.log('MongoDB connected');

    app.listen(5000, () => {
      console.log('Server running on http://localhost:5000');
    });
  })
  .catch((error) => {
    console.log('MongoDB connection failed:', error.message);
  });
// Get student by ID
app.get("/api/students/:id", async (req, res) => {
  console.log("GET BY ID ROUTE LOADED");
  try {
    const student = await Student.findById(req.params.id);

    if (!student) {
      return res.status(404).json({
        message: "Student not found"
      });
    }

    res.status(200).json(student);
  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
});
console.log("SERVER FILE UPDATED");

// DELETE student
app.delete("/api/students/:id", async (req, res) => {
  try {
    const student = await Student.findByIdAndDelete(req.params.id);

    if (!student) {
      return res.status(404).json({
        message: "Student not found"
      });
    }

    res.status(200).json({
      message: "Student deleted successfully"
    });
  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
});

app.listen(5000, () => {
  console.log('Server running on http://localhost:5000');
});