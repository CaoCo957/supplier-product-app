const express = require('express');
const router = express.Router();
const authController = require('../controllers/authController');

router.get('/register', authController.registerForm);
router.post('/register', authController.register);
router.get('/login', authController.loginForm);
router.post('/login', authController.login);
router.post('/logout', authController.logout);

router.get('/forgot', authController.forgotForm);
router.post('/forgot', authController.forgot);

module.exports = router;
