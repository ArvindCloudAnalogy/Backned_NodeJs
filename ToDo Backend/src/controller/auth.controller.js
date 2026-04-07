const { userModel: User } = require('../module/user.model');
const jwt = require('jsonwebtoken');
require('dotenv').config();
const bcrypt = require("bcryptjs");



const register = async (req, res) => {
    try {
        const { name, email, password } = req.body;

        if (!name || !email || !password) {
            return res.status(400).json({ message: 'All fields are required' });
        }

        const existingUser = await User.findOne({ email });
        if (existingUser) {
            return res.status(409).json({ message: 'Email already registered' });
        }

        const hashPassword = await bcrypt.hash(password, 10);
        const user = await User.create({ name, email, password: hashPassword });
        const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET);

        res.cookie("token", token);
        res.status(201).json({
            message: "User registered successfully",
            user: {
                name: user.name,
                email: user.email

            }

        })
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};


const login = async (req, res) => {
    try {
        const { email, password } = req.body;
        if (!email || !password) {
            return res.status(400).json({ message: 'Email and password required' });
        }
        const user = await User.findOne({ email });

        if (!user) {
            return res.status(401).json({ message: 'Invalid credentials' });
        }

        const isMatch = await bcrypt.compare(password, user.password);

        if (!isMatch) {
            return res.status(401).json({ message: 'Invalid credentials' });
        }

        const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET);

        res.cookie("token", token, { httpOnly: true });

        res.status(200).json({ message: "Login successful", user: { name: user.name, email: user.email } });
    }
    catch (err) { res.status(500).json({ message: err.message }); }
};

const logout = (req, res) => {
    res.clearCookie('token');
    res.status(200).json({ message: 'Logged out successfully' });
};


const getMe = (req, res) => {
    res.status(200).json({ user: req.user });
};

module.exports = { register, login, logout, getMe };