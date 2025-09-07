const express = require('express');
const router = express.Router();
const multer = require('multer');
const excelController = require('../controllers/excelController');
const auth = require('../middlewares/authMiddleware');
const rbac = require('../middlewares/rbacMiddleware');

const upload = multer({ storage: multer.memoryStorage() });

router.get('/export', auth, rbac(['admin']), excelController.exportStudents);
router.post('/import', auth, rbac(['admin']), upload.single('file'), excelController.importStudents);

module.exports = router;