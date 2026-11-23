const jwt = require('jsonwebtoken');

const auth = (req, res, next) => {

    let token = req.headers.authorization;
    // const token = req.headers['authorization']

    // cdvfdbnrjfnrjbgjrtbgjtbgjtbjtnjghtn

    if (!token) {
        return res.status(400).json({
            status: 400,
            error: true,
            message: "Token is missing..."
        })
    }

    try {

        token = token.slice(7)

        const decode = jwt.verify(token, process.env.SECRET_KEY);

        console.log(decode);

        // if (decode.role !== "Admin") {
        //     return res.status(400).json({
        //         status: 400,
        //         error: true,
        //         message: "Not authorization..."
        //     })
        // }

        req.user = decode;

        next()
    } catch (err) {
        console.log("Token Invalid : ", err);
        return res.status(400).json({
            status: 400,
            error: true,
            message: "Token is invalid..."
        });
    }
}

module.exports = auth;