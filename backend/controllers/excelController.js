const { Student } = require('../models');
const ExcelJS = require('exceljs');
const xlsx = require('xlsx');

// Export all students to an Excel file
exports.exportStudents = async (req, res) => {
  try {
    const workbook = new ExcelJS.Workbook();
    const worksheet = workbook.addWorksheet('Students');

    worksheet.columns = [
      { header: 'ID', key: 'id', width: 5 },
      { header: 'Name', key: 'name', width: 25 },
      { header: 'Email', key: 'email', width: 30 },
      { header: 'Class', key: 'class', width: 10 },
      { header: 'Gender', key: 'gender', width: 10 }
    ];

    const students = await Student.findAll({
      attributes: ['id', 'name', 'email', 'class', 'gender']
    });
    worksheet.addRows(students.map(s => s.toJSON()));

    res.setHeader('Content-Type', 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet');
    res.setHeader('Content-Disposition', 'attachment; filename=students.xlsx');
    await workbook.xlsx.write(res);
    res.end();
  } catch (error) {
    res.status(500).json({ error: 'Failed to export students.' });
  }
};

// Import students from an Excel file
exports.importStudents = async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ error: 'No file uploaded.' });
    }
    const workbook = xlsx.read(req.file.buffer);
    const sheetName = workbook.SheetNames[0];
    const data = xlsx.utils.sheet_to_json(workbook.Sheets[sheetName]);

    // Simple validation and de-duplication
    const validStudents = data.filter(student => student.name && student.email);
    const studentEmails = validStudents.map(s => s.email);
    const existingStudents = await Student.findAll({
      where: { email: { [Op.in]: studentEmails } },
      attributes: ['email']
    });
    const existingEmails = new Set(existingStudents.map(s => s.email));
    
    const studentsToCreate = validStudents.filter(s => !existingEmails.has(s.email));

    if (studentsToCreate.length > 0) {
      await Student.bulkCreate(studentsToCreate, { ignoreDuplicates: true });
    }

    res.status(201).json({ message: 'Students imported successfully.', importedCount: studentsToCreate.length });
  } catch (error) {
    res.status(500).json({ error: 'Failed to import students.' });
  }
};