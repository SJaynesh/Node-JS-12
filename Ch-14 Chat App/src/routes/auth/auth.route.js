const express = require('express');
const { register } = require('../../controllers/auth/auth.controller');
const { storage } = require('../../middleware/user.storage.middleware');

const validation = require("../../middleware/validator.middleware");

const multer = require('multer');

const upload = multer({ storage });

const authRouter = express.Router();

authRouter.post('/register', upload.single('avatar'), validation, register)
// authRouter.post('/verifyOTP')
// authRouter.post('/resentOTP')

// authRouter.post('/login')
// authRouter.post('/forgotPassword')
// authRouter.post('/changePassword')

module.exports = authRouter;