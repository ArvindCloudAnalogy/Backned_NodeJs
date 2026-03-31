const express = require("express");
const jwt = require("jsonwebtoken");
const userModel = require("../module/user.model");

const router = express.Router();

router.post("/create", async (req, res) => {
    const token = req.cookies.token;

    if (!token) {
        return res.status(401).json({
            message: "Unauthorized"
        });
    }

    try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        console.log(decoded);

        const user = await userModel.findOne({
            _id:decoded._id
        })

        if (!user) {
            return res.status(404).json({
                message: "User not found"
            });
        }

        res.status(200).json({
            message: "User verified",
            user
        });

    } catch (error) {
        return res.status(401).json({
            message: "Token is Invalid"
        });
    }
});

module.exports = router;