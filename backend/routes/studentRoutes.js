const express = require('express');
const router = express.Router();
const multer = require('multer');
const path = require('path');
const studentController = require('../controllers/studentController');
const auth = require('../middlewares/authMiddleware');
const rbac = require('../middlewares/rbacMiddleware');

const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, 'uploads/student_photos'),
  filename: (req, file, cb) => cb(null, `${Date.now()}-${file.originalname}`)
});
const upload = multer({ storage: storage });

router.get('/', auth, rbac(['admin', 'teacher']), studentController.getStudents);
router.get('/:id', auth, rbac(['admin', 'teacher']), studentController.getStudentById);

router.post('/add', auth, rbac(['admin']), upload.single('photo'), studentController.addStudent);
router.put('/:id', auth, rbac(['admin']), upload.single('photo'), studentController.updateStudent);
router.delete('/:id', auth, rbac(['admin']), studentController.deleteStudent);

module.exports = router;