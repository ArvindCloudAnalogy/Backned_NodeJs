const userModel = require('../module/user.model');
const jwt = require('jsonwebtoken');
const bcrypt = require("bcryptjs")



async function registerUser(req, res) {
    const { username, email, password, role = "user" } = req.body;

    const isUserExists = await userModel.findOne({
        $or: [
            { username },
            { email }
        ]
    });

    if (isUserExists) {
        return res.status(409).json({
            message: "User Already Exists"
        })
    }
    const hashPassword = await bcrypt.hash(password, 10)
    const user = await userModel.create({
        username,
        email,
        password: hashPassword,
        role

    });

    const token = jwt.sign({
        id: user._id,
        role: user.role
    },
        process.env.JWT_SECRET);

    res.cookie("token", token);

    res.status(201).json({
        message: "User registered successfully",
        user: {
            id: user._id,
            username: user.username,
            email: user.email,
            role: user.role
        }

    })
}

async function loginUser(req, res) {
    const { username, email, password } = req.body;

    const user = await userModel.findOne({
        $or: [
            { username },
            { email }
        ]
    })
    if (!user) {
        return res.status(401).json({
            message: "Invalid Crdentials"
        })

    }

    const isPasswordValid = await bcrypt.compare(password, user.password);
    if (!isPasswordValid) {
        return res.status(401).json({
            message: "Invalid Crdentials"
        })

    }

    const token = jwt.sign({
        id: user._id,
        role: user.role
    },
        process.env.JWT_SECRET);

    res.cookie("token", token);


    res.status(200).json({
        message: "User LOgged in successfully",
        user: {
            id: user._id,
            username: user.username,
            email: user.email,
            role: user.role
        }

    })




}

async function logout(req,res) {

    res.clearCookie("token");
    res.status(200).json({
        message:"User Logout Successfully"
    })
    
}

module.exports = { registerUser, loginUser ,logout};