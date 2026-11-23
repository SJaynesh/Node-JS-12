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

        // Mail OTP

        await transporter.sendMail({
            from: '"ChAt App" <rw5.jaynesh.pc@gmail.com>',
            to: req.body.email,
            subject: "Welcome to ChAt App 🚀",

            html: `
    <!DOCTYPE html>
    <html lang="en">
    <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>Welcome to ChAt App</title>
    </head>

    <body style="
        margin: 0;
        padding: 0;
        background-color: #f3f4f8;
        font-family: Arial, Helvetica, sans-serif;
        color: #1f2937;
    ">

        <table width="100%" cellpadding="0" cellspacing="0"
            style="background-color: #f3f4f8; padding: 35px 12px;">

            <tr>
                <td align="center">

                    <!-- Main Card -->
                    <table width="100%" cellpadding="0" cellspacing="0"
                        style="
                            max-width: 600px;
                            background-color: #ffffff;
                            border-radius: 16px;
                            overflow: hidden;
                        ">

                        <!-- Header -->
                        <tr>
                            <td align="center"
                                style="
                                    background-color: #4f46e5;
                                    padding: 35px 25px;
                                    color: #ffffff;
                                ">

                                <div style="
                                    font-size: 30px;
                                    font-weight: bold;
                                    letter-spacing: 1px;
                                ">
                                    💬 ChAt App
                                </div>

                                <p style="
                                    margin: 12px 0 0;
                                    font-size: 14px;
                                    color: #e0e7ff;
                                ">
                                    Connect. Communicate. Stay Connected.
                                </p>

                            </td>
                        </tr>

                        <!-- Body -->
                        <tr>
                            <td style="padding: 35px 30px;">

                                <p style="
                                    margin: 0 0 18px;
                                    font-size: 15px;
                                    color: #6b7280;
                                ">
                                    HELLO THERE 👋
                                </p>

                                <h1 style="
                                    margin: 0 0 18px;
                                    font-size: 27px;
                                    line-height: 1.4;
                                    color: #111827;
                                ">
                                    Welcome to ChAt App!
                                </h1>

                                <p style="
                                    margin: 0 0 18px;
                                    font-size: 15px;
                                    line-height: 1.8;
                                    color: #4b5563;
                                ">
                                    We're excited to have you here.
                                    Thank you for being a part of our community.
                                </p>

                                <p style="
                                    margin: 0 0 25px;
                                    font-size: 15px;
                                    line-height: 1.8;
                                    color: #4b5563;
                                ">
                                    ChAt App makes it easier to stay connected
                                    and communicate with the people who matter.
                                    We're glad you're joining us!
                                </p>

                                <!-- CTA Button -->
                                <table cellpadding="0" cellspacing="0"
                                    align="center"
                                    style="margin: 10px auto 25px;">

                                    <tr>
                                        <td align="center"
                                            bgcolor="#4f46e5"
                                            style="border-radius: 8px;">

                                            <a href="https://example.com"
                                                target="_blank"
                                                style="
                                                    display: inline-block;
                                                    padding: 15px 30px;
                                                    color: #ffffff;
                                                    text-decoration: none;
                                                    font-size: 15px;
                                                    font-weight: bold;
                                                    border-radius: 8px;
                                                ">
                                                Explore ChAt App →
                                            </a>

                                        </td>
                                    </tr>

                                </table>

                                <!-- Info Box -->
                                <table width="100%" cellpadding="0" cellspacing="0"
                                    style="
                                        background-color: #eef2ff;
                                        border-radius: 10px;
                                    ">

                                    <tr>
                                        <td style="
                                            padding: 18px;
                                            font-size: 14px;
                                            line-height: 1.7;
                                            color: #4338ca;
                                        ">
                                            <strong>✨ What's next?</strong>
                                            <br>
                                            Explore the app, connect with others,
                                            and enjoy your experience with ChAt App.
                                        </td>
                                    </tr>

                                </table>

                                <p style="
                                    margin: 28px 0 5px;
                                    font-size: 15px;
                                    line-height: 1.7;
                                    color: #4b5563;
                                ">
                                    If you have any questions, feel free to
                                    contact our support team.
                                </p>

                                <p style="
                                    margin: 20px 0 0;
                                    font-size: 15px;
                                    line-height: 1.7;
                                    color: #374151;
                                ">
                                    Best regards,<br>
                                    <strong style="color: #4f46e5;">
                                        The ChAt App Team
                                    </strong>
                                </p>

                            </td>
                        </tr>

                        <!-- Footer -->
                        <tr>
                            <td align="center"
                                style="
                                    background-color: #f9fafb;
                                    border-top: 1px solid #e5e7eb;
                                    padding: 22px 20px;
                                ">

                                <p style="
                                    margin: 0 0 8px;
                                    font-size: 12px;
                                    color: #6b7280;
                                ">
                                    Thank you for choosing ChAt App.
                                </p>

                                <p style="
                                    margin: 0;
                                    font-size: 12px;
                                    color: #9ca3af;
                                    line-height: 1.7;
                                ">
                                    © ${new Date().getFullYear()} ChAt App.
                                    All rights reserved.
                                    <br>
                                    This is an automated email. Please do not
                                    reply directly to this message.
                                </p>

                            </td>
                        </tr>

                    </table>
                    <!-- End Main Card -->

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