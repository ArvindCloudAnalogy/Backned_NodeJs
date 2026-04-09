const mongoose = require("mongoose");


const userSchema = mongoose.Schema({
    email: {
        type: String,
        requireed: true,
        unique: true
    },
    password: {
        type: String,
        requireed: true,
        unique: true
    },
    role: {
        type: String,
        enum: ["ADMIN", "EMPLOYEE"],
        default: "EMPLOYEE",
    }
}, {
    timestamp: true
});


const User = mongoose.models.User || mongoose.model("User", userSchema);

module.exports = { User }