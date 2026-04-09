const mongoose = require("mongoose");
const config = require("./config")

const connectDB = async () => {
    try {
       await mongoose.connect(config.MONGO_URI);
        console.log("DataBase Connected SuccessFully ✅");

    } catch (error) {
        console.log("DataBase Connection Failed ❌");
        console.error(error);
       

    }
}










module.exports = { connectDB };