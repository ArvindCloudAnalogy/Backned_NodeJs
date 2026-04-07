const userModel = require('../module/user.model')
const jwt = require("jsonwebtoken");
const bcrypt = require("bcryptjs");
const { log } = require('console');

async function registerUser(req, res) {
    const { username, email, password } = req.body;

    const isUserExist = await userModel.findOne({
        email: email
    })

    if (isUserExist) {
        return res.status(409).json({
            message: "User Already Exits"
        })
    };
    const hashPassword = await bcrypt.hash(password, 10)

    const user = await userModel.create({
        username, email, password :hashPassword
    })

    const token = jwt.sign(
        { id: user._id },
        process.env.JWT_SECRET
    )

    res.cookie("token", token)

    res.status(201).json({
        message: "User registered successfully",
        user
    })
}

async function login(req, res) {
    const { username, email, password } = req.body;

    const user = await userModel.findOne({
        $or: [
            { email: email },
            { username: username } 
        ]
    });

    if (!user) {
        return res.status(404).json({
            message: "User not found"
        });
    };
    const isPasswordValid = await bcrypt.compare(password, user.password);
        if (!isPasswordValid) {
            return res.status(401).json({
                message: "Invalid Crdentials"
            })
    
        }

   

   
    const token = jwt.sign(
        { id: user._id },
        process.env.JWT_SECRET
    );
// res.json(token);
    res.cookie("token", token, { httpOnly: true });
res.status(200).json({ message: "Login successful", token });

    res.status(200).json({
        message: "Login successful",
        user
    });
}

module.exports = { registerUser, login }