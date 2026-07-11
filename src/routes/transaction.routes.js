const {Router} = require('express');
const authMiddleware = require('../middleware/auth.middleware');
const transactionRoutes = Router();
const transactionController = require('../controllers/transaction.controller');

/**
 * POST /api/transactions/
 * create a new transaction
 */

transactionRoutes.post('/',authMiddleware.authMiddleware,transactionController.createTransaction);

/**
 * Post /api/transactions/system/initial-funds
 * creates initial funds from the system account to user account
 */
transactionRoutes.post('/system/initial-funds',authMiddleware.authSystemUserMiddleware,transactionController.createInitialFundsTransaction);


module.exports = transactionRoutes;