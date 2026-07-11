const express = require('express');
const router = express.Router();
const authController = require('../controllers/auth.controller')

//register route - api/auth/register
router.post('/register',authController.userRegisterController)

// login route - api/auth/login
router.post('/login',authController.userLoginController)

// logout route - api/auth/logout
router.post('/logout',authController.userLogOutController)

module.exports = router;