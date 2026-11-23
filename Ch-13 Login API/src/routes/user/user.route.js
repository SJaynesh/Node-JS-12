const express = require('express');
const { storage } = require('../../middleware/user.middleware')

const multer = require('multer');
const { userRegister, userLogin } = require('../../controller/user/user.controller');

const upload = multer({ storage });

const userRouter = express.Router();

userRouter.post('/register', upload.single('image'), userRegister);
userRouter.post('/login', userLogin);

module.exports = userRouter;