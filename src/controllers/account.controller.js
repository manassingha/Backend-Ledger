const accountModel = require('../models/account.model');

/**
 * @desc Create a new account for the authenticated user
 * @route POST /api/accounts/
 * @access Private
 */

async function createAccountController(req, res) {
    const user = req.user
    const account = await accountModel.create({
        user:user._id
    })

    res.status(201).json({
        message: "Account created successfully",
        account
    })
}

module.exports = {
    createAccountController
};