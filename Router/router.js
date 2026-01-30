const express = require('express');
const router = express.Router();

const studentController = require('../Controller/controller');
const logger = require('../Middleware/middleware');

router.get('/', logger, studentController.getStudents);
router.post('/add',logger, studentController.addStudent);

module.exports = router;