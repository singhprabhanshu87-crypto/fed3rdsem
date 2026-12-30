const mongoose = require('mongoose');
const Student = require('../models/Student');

// Helper: validate MongoDB ObjectId
const isValidObjectId = (id) => mongoose.Types.ObjectId.isValid(id);

// POST /students - Add a new student record (201 Created)
const createStudent = async (req, res) => {
  try {
    const { name, email, age, course, enrollmentDate } = req.body;

    if (email) {
      const existing = await Student.findOne({ email: email.toLowerCase().trim() });
      if (existing) {
        return res.status(400).json({ error: 'A student with this email already exists' });
      }
    }

    const student = await Student.create({ name, email, age, course, enrollmentDate });
    return res.status(201).json(student);
  } catch (err) {
    if (err.code === 11000) {
      return res.status(400).json({ error: 'A student with this email already exists' });
    }
    if (err.name === 'ValidationError') {
      return res.status(400).json({ error: err.message });
    }
    return res.status(500).json({ error: 'Server error while creating student' });
  }
};

// GET /students - Get all students (optional query ?minAge=20)
const getAllStudents = async (req, res) => {
  try {
    const filter = {};
    if (req.query.minAge !== undefined) {
      const minAge = Number(req.query.minAge);
      if (Number.isNaN(minAge)) {
        return res.status(400).json({ error: 'minAge must be a valid number' });
      }
      filter.age = { $gte: minAge };
    }

    const students = await Student.find(filter);
    return res.status(200).json(students);
  } catch (err) {
    return res.status(500).json({ error: 'Server error while fetching students' });
  }
};

// GET /students/:id - Fetch a student by ID (404 if not found)
const getStudentById = async (req, res) => {
  try {
    const { id } = req.params;
    if (!isValidObjectId(id)) {
      return res.status(400).json({ error: 'Invalid student ID format' });
    }

    const student = await Student.findById(id);
    if (!student) {
      return res.status(404).json({ error: 'Student not found' });
    }

    return res.status(200).json(student);
  } catch (err) {
    return res.status(500).json({ error: 'Server error while fetching student' });
  }
};

// PUT /students/:id - Update a student's age or details (using $set)
const updateStudent = async (req, res) => {
  try {
    const { id } = req.params;
    if (!isValidObjectId(id)) {
      return res.status(400).json({ error: 'Invalid student ID format' });
    }

    const updatedStudent = await Student.findByIdAndUpdate(
      id,
      { $set: req.body },
      { new: true, runValidators: true }
    );

    if (!updatedStudent) {
      return res.status(404).json({ error: 'Student not found' });
    }

    return res.status(200).json(updatedStudent);
  } catch (err) {
    if (err.code === 11000) {
      return res.status(400).json({ error: 'A student with this email already exists' });
    }
    if (err.name === 'ValidationError') {
      return res.status(400).json({ error: err.message });
    }
    return res.status(500).json({ error: 'Server error while updating student' });
  }
};

// DELETE /students/:id - Delete a student from the database
const deleteStudent = async (req, res) => {
  try {
    const { id } = req.params;
    if (!isValidObjectId(id)) {
      return res.status(400).json({ error: 'Invalid student ID format' });
    }

    const deletedStudent = await Student.findByIdAndDelete(id);
    if (!deletedStudent) {
      return res.status(404).json({ error: 'Student not found' });
    }

    return res.status(200).json({ message: 'Student deleted successfully', student: deletedStudent });
  } catch (err) {
    return res.status(500).json({ error: 'Server error while deleting student' });
  }
};

module.exports = {
  createStudent,
  getAllStudents,
  getStudentById,
  updateStudent,
  deleteStudent,
};
