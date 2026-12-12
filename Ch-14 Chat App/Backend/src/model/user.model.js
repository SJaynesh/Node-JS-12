const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true,
    },
    username: {
        type: String,
        required: true,
        unique: true
    },
    email: {
        type: String,
        required: true,
        unique: true
    },
    password: {
        type: String,
        required: true,
    },
    avatar: {
        type: String,
        required: true
    },
    phone: {
        type: String,
        required: true,
        unique: true
    },
    bio: {
        type: String,
        required: true
    },
    isEmailVerified: {
        type: Boolean,
        default: false
    },
    status: {
        type: String,
        enum: ["Active", "Inactive", "Suspended"],
        default: "Active"
    },
    otp: {
        type: Number,
    },
    expiryOTP: {
        type: Date
    },
    attemp: {
        type: Number,
        default: 1
    },
    expiryAttemp: {
        type: Date
    },
    verify: {
        type: Number,
        default: 0
    },
    expiryVerify: {
        type: Date
    },
    lastSeenAt: {
        type: String,
        default: ""
    },
    createdAt: {
        type: String,
        required: true
    },
    updatedAt: {
        type: String,
        required: true
    }
});

module.exports = mongoose.model("Users", userSchema, "Users");