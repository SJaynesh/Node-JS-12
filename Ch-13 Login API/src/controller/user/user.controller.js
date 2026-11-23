const User = require("../../models/user.model");
const moment = require('moment');
const bcrypt = require('bcrypt');
const jwt = require("jsonwebtoken");

// $2b$11$udKACNm1QqrNZHya6vQNh.xJ6fAPDScsNUHZotTHVRI5v0CxRiX/e

module.exports.userRegister = async (req, res) => {
    try {
        console.log(req.body);
        console.log(req.file);

        const oldUserWithUserName = await User.findOne({ username: req.body.username });

        if (oldUserWithUserName) {
            return res.status(400).json({
                status: 400,
                message: "Username is already taken",
                error: true
            });
        }

        const oldUser = await User.findOne({ email: req.body.email });

        if (oldUser) {
            return res.status(400).json({
                status: 400,
                message: "Email is already registered",
                error: true
            });
        }

        req.body.image = req.file.path;

        req.body.create_at = moment().format('DD/MM/YYYY, h:mm:ss a');
        req.body.update_at = moment().format('DD/MM/YYYY, h:mm:ss a');

        req.body.password = await bcrypt.hash(req.body.password, 11);

        const newUser = await User.create(req.body);

        if (newUser) {
            return res.status(201).json({
                status: 201,
                message: "User registed successfully..",
                error: false,
                newUser
            });
        } else {
            return res.status(400).json({
                status: 400,
                message: "User registion failed..",
                error: true
            });
        }
    } catch (err) {
        console.log("Register User Error : ", err);

        return res.status(500).json({
            status: 500,
            message: "Something went wrong...",
            error: true,
        })
    }
}

module.exports.userLogin = async (req, res) => {
    try {

        console.log(req.body);

        const myUser = await User.findOne({ email: req.body.email })

        if (!myUser) {
            return res.status(400).json({
                status: 400,
                message: "Email is not found",
                error: true
            });
        }


        const isLogin = await bcrypt.compare(req.body.password, myUser.password);

        if (isLogin) {

            // JWT Token

            const payload = {
                id: myUser.id,
                username: myUser.username,
                role: "User"
            }

            const token = jwt.sign(payload, process.env.SECRET_KEY, {
                expiresIn: "24h"
            });

            return res.status(200).json({
                status: 200,
                message: "User login successfully..",
                error: false,
                token
            })
        } else {
            return res.status(400).json({
                status: 400,
                message: "Password is wrong..",
                error: true
            })
        }


    } catch (err) {
        console.log("Login User Error : ", err);

        return res.status(500).json({
            status: 500,
            message: "Something went wrong...",
            error: true,
        })
    }
}