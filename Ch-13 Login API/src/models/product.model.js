const mongoose = require('mongoose');

const productSchema = new mongoose.Schema({
    title: {
        type: String,
        required: true
    },
    description: {
        type: String,
        required: true
    },
    price: {
        type: Number,
        required: true
    },
    category: {
        type: String,
        required: true,
        enum: ["Electronics", "Fashion", "Sports", "Home"]
    },
    image: {
        type: String,
        required: true,
    },
    create_at: {
        type: String,
        required: true,
    },
    update_at: {
        type: String,
        required: true,
    }
});

module.exports = mongoose.model('Product', productSchema, "Products");