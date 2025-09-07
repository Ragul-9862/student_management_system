const express = require('express');
const router = express.Router();
const dashboardController = require('../controllers/dashboardController');
const auth = require('../middlewares/authMiddleware');
const rbac = require('../middlewares/rbacMiddleware');

router.get('/', auth, rbac(['admin', 'teacher']), dashboardController.getDashboardData);

module.exports = router;