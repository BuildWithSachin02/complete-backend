
import React, { useState } from 'react'
import axios from "axios"

export default function CreatePost() {

    const [img, setImg] = useState(null)
    const [caption, setCaption] = useState("")

    const handlePost = async () => {

        try {
            const formData = new FormData()

            formData.append("img", img)
            formData.append("caption", caption)

            const res = await axios.post(
                "http://localhost:1234/post",
                formData
            )

            console.log(res.data)
            alert("Post created successfully!")

            setImg(null)
            setCaption("")

        } catch (error) {
            console.log(error)
            alert("Post failed!")
        }
    }

    return (
        <div className="container mt-5 pt-5">

            <div className="card shadow border-0 rounded-4 p-4 mx-auto"
                style={{ maxWidth: "500px" }}>

                <h3 className="text-center fw-bold mb-4">
                    Create New Post
                </h3>

                <label className="form-label fw-semibold">
                    Select Image
                </label>

                <input
                    type="file"
                    className="form-control mb-3"
                    accept="image/*"
                    onChange={(e) => setImg(e.target.files[0])}
                />

                <label className="form-label fw-semibold">
                    Caption
                </label>

                <input
                    type="text"
                    className="form-control mb-4"
                    placeholder="Write your caption..."
                    value={caption}
                    onChange={(e) => setCaption(e.target.value)}
                />

                <button
                    className="btn btn-primary w-100 rounded-pill"
                    onClick={handlePost}
                    disabled={!img || !caption.trim()}
                >
                    <i className="bi bi-cloud-upload me-2"></i>
                    Create Post
                </button>

            </div>

        </div>
    )
}
