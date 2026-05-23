const authController = require('../controller/RegisterUser.controller');
const userAuth = require('../middleware/register.middleware');
const express = require('express');
const router = express.Router();

router.post('/register', authController.registerUser);
router.post('/login', authController.LoginUser);
router.get('/allusers', userAuth, authController.AllUsers);


module.exports = router;