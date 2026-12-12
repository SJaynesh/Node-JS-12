require('dotenv').config();

const express = require('express');
require("./config/db.config");

const app = express();

const PORT = process.env.PORT || 8000;

app.use(express.urlencoded());
app.use(express.json());

app.use('/api', require('./routes/'));

app.listen(PORT, (err) => {
    if (err) {
        console.log("Error : ", err);
        return;
    }

    console.log("Server is started...");
});