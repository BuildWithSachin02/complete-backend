const express = require("express");
require('dotenv').config();

const dbConnection = require("./src/config/db.js");
const app = require("./src/app.js");

const startServer = async () => {
    try {
        await dbConnection();

        app.listen(process.env.PORT, () => {
            console.log("Server is running on", process.env.PORT);
        });

    } catch (error) {
        console.log('Server failed:', error.message);
    }
};

startServer();