const express = require("express");
const multer = require("multer");
const uploadFile = require("./services/storage.service")
const postModel = require("./module/post.model")
const cors = require('cors');


const app = express();
app.use(cors());
app.use(express.json());


const upload = multer({ storage: multer.memoryStorage() })

app.post('/createPost', upload.single("image"), async (req, res) => {

    // await console.log(req.body);
    // await console.log(req.file);
    const result = await uploadFile(req.file.buffer);
    const post = await postModel.create({
        image: result.url,
        caption:req.body.caption

    })
   return res.status(201).json({
    message: "Post created",
    post:post
});



})

app.get("/posts", async (req,res)=>{

    const posts = await postModel.find()
    return res.status(201).json({
    message: "Post Fetched successfully",
    posts:posts
})


})





module.exports = app