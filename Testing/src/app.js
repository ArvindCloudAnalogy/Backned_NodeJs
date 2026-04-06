const express = require("express");
const { applyTimestamps } = require("../../Spotify/src/module/music.model");


const app = express();



app.get('/',(req,res)=>{
    res.status(200).json({
        message:"Hi Testing api"
    });
});

module.exports = app;