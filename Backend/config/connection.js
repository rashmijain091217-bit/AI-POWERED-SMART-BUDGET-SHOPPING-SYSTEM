const mongoose = require('mongoose');

const dbconnect = async () => {
    try {
        await mongoose.connect(process.env.DATABASE_URL);

        console.log("MongoDB connection successful");
    } catch (err) {
        console.log("MONGO ERROR:");
        console.log(err.message);
    }
};

module.exports = dbconnect;