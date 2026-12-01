const Users = require('../../model/user.model');

const moment = require('moment');
const bcrypt = require('bcrypt');

const { validationResult } = require('express-validator');

const { StatusCodes } = require('http-status-codes');
const { successResponse, errorResponse } = require('../../utils/response');
const { MSG } = require('../../utils/message');
const transporter = require('../../config/nodemailer.config');

module.exports.register = async (req, res) => {
    try {

        const error = validationResult(req);

        if (!error.isEmpty()) {
            return res.status(StatusCodes.BAD_REQUEST).json(
                errorResponse(StatusCodes.BAD_REQUEST, { validationError: error.array() }, true)
            );
        }

        console.log(req.body);

        let currentUser = await Users.findOne({ username: req.body.username });

        if (currentUser) {
            return res.status(StatusCodes.BAD_REQUEST).json(
                errorResponse(StatusCodes.BAD_REQUEST, MSG.USER_ALREADY_EXISTS, true)
            );
        }

        currentUser = await Users.findOne({ email: req.body.email });

        if (currentUser) {
            return res.status(StatusCodes.BAD_REQUEST).json(
                errorResponse(StatusCodes.BAD_REQUEST, MSG.USER_EMAIL_ALREADY_EXISTS, true)
            );
        }

        req.body.avatar = req.file.path;

        req.body.password = await bcrypt.hash(req.body.password, 11);

        req.body.createdAt = moment().format("DD/MM/YYYY hh:mm:s a");
        req.body.updatedAt = moment().format("DD/MM/YYYY hh:mm:s a");


        // Generate 6-digit OTP
        const OTP = Math.floor(100000 + Math.random() * 900000);



        req.body.otp = OTP;
        // OTP Expiry (2 Minutes)
        req.body.expiryOTP = new Date(Date.now() + 1000 * 60 * 2)

        // 03:20 + 2 = 03:22

        // 03:25 < 03:22

        // 1 second = 1000 ms
        // 60 second = 60000 ms  = 1 minutes

        // 5 minutes = 300000

        // Send OTP Email
        await transporter.sendMail({

            from: '"ChatSphere" <rw5.jaynesh.pc@gmail.com>',

            to: req.body.email,

            subject: "Your ChatSphere Verification Code 🔐",

            html: `
    <!DOCTYPE html>
    <html lang="en">
    <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>ChatSphere OTP Verification</title>
    </head>

    <body style="
        margin: 0;
        padding: 0;
        background-color: #f1f5f9;
        font-family: Arial, Helvetica, sans-serif;
        color: #1e293b;
    ">

        <table width="100%" cellpadding="0" cellspacing="0"
            style="background-color: #f1f5f9; padding: 40px 15px;">

            <tr>
                <td align="center">

                    <!-- Main Container -->
                    <table width="100%" cellpadding="0" cellspacing="0"
                        style="
                            max-width: 580px;
                            background-color: #ffffff;
                            border-radius: 16px;
                            overflow: hidden;
                            box-shadow: 0 5px 25px rgba(0,0,0,0.06);
                        ">

                        <!-- Header -->
                        <tr>
                            <td align="center"
                                style="
                                    padding: 35px 20px;
                                    background: linear-gradient(135deg, #4338ca, #6366f1);
                                    color: #ffffff;
                                ">

                                <h1 style="
                                    margin: 0;
                                    font-size: 30px;
                                    font-weight: 700;
                                    letter-spacing: 1px;
                                ">
                                    💬 ChatSphere
                                </h1>

                                <p style="
                                    margin: 10px 0 0;
                                    font-size: 13px;
                                    color: #e0e7ff;
                                    letter-spacing: 2px;
                                ">
                                    CONNECT • CHAT • SHARE
                                </p>

                            </td>
                        </tr>

                        <!-- Body -->
                        <tr>
                            <td style="padding: 40px 30px;">

                                <p style="
                                    margin: 0 0 12px;
                                    color: #6366f1;
                                    font-size: 13px;
                                    font-weight: bold;
                                    letter-spacing: 1px;
                                ">
                                    EMAIL VERIFICATION
                                </p>

                                <h2 style="
                                    margin: 0 0 18px;
                                    font-size: 27px;
                                    line-height: 1.4;
                                    color: #0f172a;
                                ">
                                    Verify Your Email Address
                                </h2>

                                <p style="
                                    margin: 0 0 15px;
                                    font-size: 15px;
                                    color: #475569;
                                    line-height: 1.8;
                                ">
                                    Hello there! 👋
                                </p>

                                <p style="
                                    margin: 0 0 28px;
                                    font-size: 15px;
                                    color: #475569;
                                    line-height: 1.8;
                                ">
                                    Welcome to <strong>ChatSphere</strong>!
                                    We're excited to have you onboard.

                                    To complete your registration, please
                                    use the verification code below.
                                </p>

                                <!-- OTP Box -->
                                <table width="100%" cellpadding="0"
                                    cellspacing="0"
                                    style="
                                        background-color: #eef2ff;
                                        border: 1px solid #c7d2fe;
                                        border-radius: 12px;
                                        margin-bottom: 25px;
                                    ">

                                    <tr>
                                        <td align="center"
                                            style="padding: 28px 15px;">

                                            <p style="
                                                margin: 0 0 18px;
                                                color: #4338ca;
                                                font-size: 12px;
                                                font-weight: bold;
                                                letter-spacing: 2px;
                                            ">
                                                YOUR VERIFICATION CODE
                                            </p>

                                            <h1 style="
                                                margin: 0;
                                                color: #3730a3;
                                                font-size: 36px;
                                                font-weight: bold;
                                                letter-spacing: 10px;
                                            ">
                                                ${OTP}
                                            </h1>

                                            <p style="
                                                margin: 20px 0 0;
                                                color: #64748b;
                                                font-size: 13px;
                                            ">
                                                ⏱ This code is valid for
                                                <strong>2 minutes</strong>.
                                            </p>

                                        </td>
                                    </tr>

                                </table>

                                <!-- Security Notice -->
                                <table width="100%" cellpadding="0"
                                    cellspacing="0"
                                    style="
                                        background-color: #fff7ed;
                                        border-left: 4px solid #f59e0b;
                                        border-radius: 6px;
                                    ">

                                    <tr>
                                        <td style="
                                            padding: 16px;
                                            color: #92400e;
                                            font-size: 13px;
                                            line-height: 1.7;
                                        ">

                                            <strong>🔒 Security Notice</strong>

                                            <p style="margin: 7px 0 0;">
                                                Never share this verification
                                                code with anyone.

                                                Our team will never ask you
                                                for your OTP.
                                            </p>

                                        </td>
                                    </tr>

                                </table>

                                <p style="
                                    margin: 28px 0 0;
                                    font-size: 14px;
                                    line-height: 1.8;
                                    color: #64748b;
                                ">
                                    If you didn't request this verification
                                    code, please ignore this email.
                                    Your account will remain secure.
                                </p>

                                <p style="
                                    margin: 28px 0 0;
                                    font-size: 15px;
                                    color: #334155;
                                    line-height: 1.8;
                                ">
                                    Best Regards,<br>
                                    <strong style="color: #4f46e5;">
                                        Team ChatSphere 💜
                                    </strong>
                                </p>

                            </td>
                        </tr>

                        <!-- Footer -->
                        <tr>
                            <td align="center"
                                style="
                                    padding: 25px 20px;
                                    background-color: #f8fafc;
                                    border-top: 1px solid #e2e8f0;
                                ">

                                <p style="
                                    margin: 0 0 8px;
                                    font-size: 12px;
                                    color: #64748b;
                                ">
                                    Making conversations more meaningful.
                                </p>

                                <p style="
                                    margin: 0;
                                    font-size: 11px;
                                    color: #94a3b8;
                                    line-height: 1.7;
                                ">
                                    © ${new Date().getFullYear()} ChatSphere.
                                    All rights reserved.
                                    <br>
                                    This is an automated email.
                                    Please do not reply.
                                </p>

                            </td>
                        </tr>

                    </table>

                </td>
            </tr>

        </table>

    </body>
    </html>
    `
        });


        const newUser = await Users.create(req.body);

        if (!newUser) {
            return res.status(StatusCodes.BAD_REQUEST).json(
                errorResponse(StatusCodes.BAD_REQUEST, MSG.USER_REGISTER_FAILED, true)
            );
        }

        return res.status(StatusCodes.CREATED).json(successResponse(StatusCodes.CREATED, MSG.USER_REGISTER_SUCCESS, false, newUser));

    } catch (err) {
        console.log("User Registration Error : ", err);

        return res.status(StatusCodes.INTERNAL_SERVER_ERROR).json(
            errorResponse(StatusCodes.INTERNAL_SERVER_ERROR, MSG.SOMETHING_WENT_WRONG, true)
        );
    }
}