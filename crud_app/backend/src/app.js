const express = require('express');
const notesModel = require("./models/note.model.js");

const app = express();

app.use(express.json());

//POST
app.post('/post', async (req, res) => {
    try {
        const data = req.body;

        const result = await notesModel.create({
            title: data.title,
            description: data.description
        });

        res.status(201).json({
            message: "Note created successfully",
            result
        });

    } catch (error) {
        res.status(500).json({
            message: "Note creation failed",
            error: error.message
        });
    }
});

//GET
app.get('/get',async (req , res)=>{
    try{
        const result = await notesModel.find() 
        //find => [empty if data is empty] or [{when}, {data is exits}]
        //findOne => {object} or null 
        res.json({
            status:true,
            message:"fetched all books",
            result
        })
    }catch(error){
        res.json({
            status:false,
            message:"cant fetched all books!",
            error
        })
    }
})

//DELETE
app.delete('/delete/:id',async(req,res)=>{
    try{
        const id = req.params.id;
        const result = await notesModel.findOneAndDelete({_id:id})
        if(!result){
            return res.status(404).json({
                message:"Note not found!"
            })
        }
        res.status(200).json({
            message:`deleted successfully this ID = ${id}`,
            result
        })
    }catch(error){
        res.json({
            message:'cant deleted !',
            error
        })
    }
})


//UPDATE - PATCH
app.patch("/notes/:id",async (req,res)=>{
    try{
        const id = req.params.id
    const description = req.body.description
    if(!description){
        return res.status(404).json({
            message:"description is required!"
        })
    }
    const result = await notesModel.findOneAndUpdate({_id:id},{description:description}, {new:true})
    if(!result){
        return res.status(404).json({
            message:"not found !"
        })
    }
    res.status(201).json({
        status:true,
        message:"notes is updated successfully",
        result
    })
    }catch(error){
        res.status(404).json({
            status:false,
            message:"updated failed",
            error:error.message
        })
    }
})
module.exports = app; // alws remmber to send to the server to this route