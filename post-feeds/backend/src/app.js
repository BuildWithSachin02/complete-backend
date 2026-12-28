const express = require('express')
const multer = require('multer')
const uploadFiles = require("./service/storage.service.js")
const postModel = require("./model/post.model.js")
const cors = require("cors")

const app = express()
app.use(cors()) //as middleware
app.use(express.json()) // this is for json formate data types 


const upload = multer({ storage: multer.memoryStorage() })

app.post("/post", upload.single("img"), async (req, res) => {
    try {

        if (!req.file) {
            return res.status(400).json({
                status: false,
                message: "Image is required"
            })
        }

        console.log("Image received successfully")

        const result = await uploadFiles(req.file.buffer)

        console.log("ImageKit upload successful:", result.url)

        const post = await postModel.create({
            img: result.url,
            caption: req.body.caption
        })

        console.log("Post saved in MongoDB")
        console.log("MongoDB Document:", post)
        return res.status(201).json({
            status: true,
            message: "Post created successfully",
            post
        })

    } catch (error) {

        console.log("POST ERROR:", error)

        return res.status(500).json({
            status: false,
            message: "Unable to post!",
            error: error.message
        })
    }
})
app.get("/get", async (req, res) => {
    try {
        const result = await postModel.find()
        res.status(200).json({
            status: true,
            message: "all fetched successfully!",
            result
        })
    } catch (error) {
        res.status(404).json({
            message: "cant fetched all posts!",
            error: error.message
        })
    }
})

app.delete("/delete-post/:id", async (req, res) => {
    try {
        const id = req.params.id
        const result = await postModel.findOneAndDelete({ _id: id })
        if (!result) {
            return res.status(404).json({
                message: "not found!"
            })
        }
        res.status(200).json({
            status: true,
            message: "this post deleted successfully!",
            result
        })
    } catch (error) {
        res.status(404).json({
            message: "unable to delete this post!",
            error: error.message
        })
    }
})

app.patch("/update-post/:id", upload.single("img"),async(req,res)=>{
    try{
        const id = req.params.id
        const body = {...req.body}// merge all fields and get all the fields data's
        if(req.file){
            const updatedImg = await uploadFiles(req.file.buffer) // making the url from imgkit
            body.img = updatedImg.url //updated url img getting this 
        }
        const result = await postModel.findOneAndUpdate({_id:id}, body,{new:true , runValidators:true})
        if(!result){
            return res.status(404).json({
                status:false,
                message:"Post not found!"
            })
        }
        res.status(200).json({
            status:true,
            message:"Post is updated successfully!",
            result
        })
    }catch{
        res.status(404).json({
            message: "unable to update this post!",
            error: error.message
        })
    }
})

module.exports = app    