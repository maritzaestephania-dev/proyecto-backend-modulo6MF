const express = require('express');
const router = express.Router();
const indexController = require('../controllers/index.controller');

router.get('/', indexController.renderHome);
router.get('/status', indexController.getStatus);

module.exports = router;