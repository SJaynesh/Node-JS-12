const express = require('express');
const { register, verifyOTP, resentOTP, login, forgotPassword, changePassword } = require('../../controllers/auth/auth.controller');
const { storage } = require('../../middleware/user.storage.middleware');

const { registrationValidation, loginValidation, forgotPasswordValidation } = require("../../middleware/validator.middleware");

const multer = require('multer');

const upload = multer({ storage });

const authRouter = express.Router();

authRouter.post('/register', upload.single('avatar'), registrationValidation, register);
authRouter.post('/verifyOTP', verifyOTP);
authRouter.post('/resentOTP', resentOTP);

authRouter.post('/login', loginValidation, login);
authRouter.post('/forgotPassword', forgotPasswordValidation, forgotPassword);
authRouter.post('/changePassword', loginValidation, changePassword);

module.exports = authRouter;