const express = require("express");
const app = express();
const noteModel = require("./modules/note.model")
app.use(express.json());



app.post("/notes", async (req, res) => {
    const data = req.body
    await noteModel.create({
        title: data.title,
        description: data.description
    })
    res.status(200).json({
        message: "Note Created"
    })
})

app.get("/notes", async (req, res) => {
    const notes = await noteModel.find()

    res.status(200).json({
        message: "Notes fetched successfully",
        notes: notes
    })
})
app.patch("/notes/:id", async (req, res) => {
    const id = req.params.id;
    const description = req.body.description

    await noteModel.findOneAndUpdate(
        {
            _id: id
        },
        {
            description: description
        })
    res.status(200).json({
        message: `Note updated with id: ${id}`,
        
    })

})

app.delete("/notes/:id", async (req, res) => {
    const id = req.params.id;

    await noteModel.findOneAndDelete({
        _id: id
    })
    res.status(200).json({
        message: `Note deleted with id: ${id}`
    })

})


module.exports = app;

