const express = require('express')
const authMiddleware = require('../middleware/auth.middleware')
const accountController = require('../controllers/account.controller')

const router = express.Router()


/**
 * POST- /api/accounts/
 * -craete a new account
 * - protected route, requires authentication
 */

router.post('/',authMiddleware.authMiddleware,accountController.createAccountController)

module.exports = router