const express = require("express");
const cookieParser = require("cookie-parser");
const cors = require("cors");

const multer = require("multer");




const app = express();
app.use(cors());
app.use(express.json());
app.use(multer().none());
app.use(cookieParser());
















module.exports = app;