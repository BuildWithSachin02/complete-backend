const mongoose = require("mongoose");

const dbConnection = async () => {
    try {
        await mongoose.connect(process.env.DATABASE_URL);

        console.log("Database connected successfully ✅");
    } catch (error) {
        console.log("Database connection failed ❌", error.message);
        throw error;
    }
};

module.exports = dbConnection;