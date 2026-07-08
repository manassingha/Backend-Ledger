const express = require('express');
const router = express.Router();
const authController = require('../controllers/auth.controller')

//register route
router.post('/register',authController.userRegisterController)

// login route
router.post('/login',authController.userLoginController)

module.exports = router;