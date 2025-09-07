const { Student, AuditLog, User } = require('../models');
const { Op } = require('sequelize');

// Add a new student
exports.addStudent = async (req, res) => {
  try {
    const { name, email, class: studentClass, gender } = req.body;
    const photo = req.file ? `/uploads/student_photos/${req.file.filename}` : null;
    const student = await Student.create({ name, email, class: studentClass, gender, photo });

    await AuditLog.create({
      userId: req.user.id,
      action: 'ADD_STUDENT',
      details: { studentId: student.id, name: student.name }
    });

    res.status(201).json(student);
  } catch (error) {
    res.status(500).json({ error: 'Failed to add student.' });
  }
};

// Get all students with pagination, search, and filter
exports.getStudents = async (req, res) => {
  try {
    const { page = 1, limit = 10, name, class: studentClass } = req.query;
    const offset = (page - 1) * limit;

    const where = {};
    if (name) {
      where.name = { [Op.like]: `%${name}%` };
    }
    if (studentClass) {
      where.class = studentClass;
    }

    const { count, rows } = await Student.findAndCountAll({
      where,
      limit: parseInt(limit),
      offset: parseInt(offset),
      order: [['id', 'DESC']]
    });

    res.json({
      totalItems: count,
      students: rows,
      totalPages: Math.ceil(count / limit),
      currentPage: parseInt(page)
    });
  } catch (error) {
    res.status(500).json({ error: 'Failed to retrieve students.' });
  }
};

// Get a single student by ID
exports.getStudentById = async (req, res) => {
  try {
    const student = await Student.findByPk(req.params.id);
    if (!student) {
      return res.status(404).json({ error: 'Student not found.' });
    }
    res.json(student);
  } catch (error) {
    res.status(500).json({ error: 'Failed to retrieve student.' });
  }
};

// Update a student
exports.updateStudent = async (req, res) => {
  try {
    const { name, email, class: studentClass, gender } = req.body;
    const student = await Student.findByPk(req.params.id);
    if (!student) {
      return res.status(404).json({ error: 'Student not found.' });
    }

    const oldData = student.toJSON();
    const newPhoto = req.file ? `/uploads/student_photos/${req.file.filename}` : student.photo;
    
    await student.update({ name, email, class: studentClass, gender, photo: newPhoto });

    await AuditLog.create({
      userId: req.user.id,
      action: 'UPDATE_STUDENT',
      details: { studentId: student.id, oldData, newData: student.toJSON() }
    });

    res.json(student);
  } catch (error) {
    res.status(500).json({ error: 'Failed to update student.' });
  }
};

// Delete a student
exports.deleteStudent = async (req, res) => {
  try {
    const student = await Student.findByPk(req.params.id);
    if (!student) {
      return res.status(404).json({ error: 'Student not found.' });
    }

    await student.destroy();
    
    await AuditLog.create({
      userId: req.user.id,
      action: 'DELETE_STUDENT',
      details: { studentId: student.id, name: student.name }
    });

    res.status(204).end();
  } catch (error) {
    res.status(500).json({ error: 'Failed to delete student.' });
  }
};