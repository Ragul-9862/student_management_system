const { Student } = require('../models');
const sequelize = require('sequelize');

exports.getDashboardData = async (req, res) => {
  try {
    const totalStudents = await Student.count();
    
    const studentsPerClass = await Student.findAll({
      attributes: ['class', [sequelize.fn('COUNT', sequelize.col('class')), 'count']],
      group: ['class']
    });

    const genderRatio = await Student.findAll({
      attributes: ['gender', [sequelize.fn('COUNT', sequelize.col('gender')), 'count']],
      group: ['gender']
    });

    res.json({
      totalStudents,
      studentsPerClass,
      genderRatio
    });
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch dashboard data.' });
  }
};