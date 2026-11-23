const Product = require('../../models/product.model');
const moment = require('moment');

module.exports.addProduct = async (req, res) => {
    try {

        if (req.user.role !== "Admin") {
            return res.status(400).json({
                status: 400,
                error: true,
                message: "Not authorization..."
            })
        }

        req.body.image = req.file.path;
        req.body.create_at = moment().format("DD/MM/YYYY, h:mm:ss a");
        req.body.update_at = moment().format("DD/MM/YYYY, h:mm:ss a")

        const newProduct = await Product.create(req.body);

        if (newProduct) {
            return res.status(201).json({
                status: 201,
                error: false,
                message: "Product added successfully..",
                newProduct
            });
        }
    } catch (err) {
        console.log("Add Product Error : ", err);

        return res.status(500).json({
            status: 500,
            error: true,
            message: "Something went wrong..."
        });
    }
}

module.exports.viewAllProducts = async (req, res) => {
    try {



        const allProducts = await Product.find({});
        return res.status(200).json({
            status: 200,
            error: false,
            message: "Product fetched successfully..",
            allProducts
        });
    } catch (err) {
        return res.status(500).json({
            status: 500,
            error: true,
            message: "Something went wrong..."
        });
    }
}

module.exports.updateProduct = async (req, res) => {
    try {

        if (req.user.role !== "Admin") {
            return res.status(400).json({
                status: 400,
                error: true,
                message: "Not authorization..."
            })
        }


        console.log(req.params);
        console.log(req.body);
        console.log(req.file);

        if (req.file) {
            req.body.image = req.file.path;
        }

        req.body.update_at = moment().format("DD/MM/YYYY, h:mm:ss a");

        const updateProduct = await Product.findByIdAndUpdate(req.params.id, req.body, { new: true });

        if (updateProduct) {
            return res.status(200).json({
                status: 200,
                error: false,
                message: "Product updated successfully..",
                updateProduct
            });
        } else {
            return res.status(400).json({
                status: 400,
                error: true,
                message: "Product updation failed.."
            });
        }
    } catch (err) {
        return res.status(500).json({
            status: 500,
            error: true,
            message: "Something went wrong..."
        });
    }
}

module.exports.deleteProduct = async (req, res) => {
    try {

        if (req.user.role !== "Admin") {
            return res.status(400).json({
                status: 400,
                error: true,
                message: "Not authorization..."
            })
        }

        const deletedProduct = await Product.findByIdAndDelete(req.params.id);

        if (deletedProduct) {
            return res.status(200).json({
                status: 200,
                error: false,
                message: "Product deleted successfully.."
            });
        } else {
            return res.status(400).json({
                status: 400,
                error: true,
                message: "Product deletion failed.."
            });
        }


    } catch (err) {
        return res.status(500).json({
            status: 500,
            error: true,
            message: "Something went wrong..."
        });
    }
}