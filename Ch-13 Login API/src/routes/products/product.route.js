const express = require('express');
const { addProduct, viewAllProducts, updateProduct, deleteProduct } = require('../../controller/products/product.controller');
const { storage } = require("../../middleware/product.middleware");

const multer = require('multer');
const auth = require('../../middleware/auth.middleware');

const upload = multer({ storage });

const productRoute = express.Router();

productRoute.use(auth);

productRoute.post('/', upload.single('image'), addProduct);
productRoute.get('/', viewAllProducts);
productRoute.patch('/:id', upload.single('image'), updateProduct);
productRoute.delete('/:id', deleteProduct);

module.exports = productRoute;