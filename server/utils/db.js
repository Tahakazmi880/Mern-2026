require("dotenv").config();

const mongoose = require("mongoose");

const URI = process.env.mongodb_uri

// mongoose.connect(URI);

const connectDb = async () => {
    try {
        await mongoose.connect(URI);
        console.log("\nConnection is establish with MongoDB Successfully");
    } catch (error) {
        console.error('\nDatabase Connection Failed');
        process.exit(0);
    }
}

module.exports = connectDb;