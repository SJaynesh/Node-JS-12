const mongoose = require('mongoose');

mongoose.connect(process.env.MONGODB_URI).then(() => {
    console.log("DB is connected..");
}).catch((error) => {
    console.log("DB is not conncted bcz of ", error);
});