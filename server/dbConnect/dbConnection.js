const mongoose = require("mongoose");
const dotenv = require("dotenv");
dotenv.config();

const dbConnect = ()=>{
    try {
        mongoose.connect(process.env.DB_URL);
        console.log("Database connected successfully");
    }catch (error) {
        console.log(error);
    }
};


module.exports = dbConnect;