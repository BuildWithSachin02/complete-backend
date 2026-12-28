
import React, { useState, useEffect } from 'react'
import axios from "axios"

export default function Feed() {

    const [posts, setposts] = useState([])
    const [editModel, setEditModal] = useState(false)
    const [editIndex, setEditIndex] = useState(null)

    useEffect(() => {
        axios.get("http://localhost:1234/get")
            .then((res) => {
                setposts(res.data.result)
            })
            .catch((err) => console.log(err))
    }, [])

    const handleDelete = (id) => {
        axios.delete(`http://localhost:1234/delete-post/${id}`)
            .then((res) => {
                alert("this post deleted successfully!")
                console.log(res.data)
                setposts((prevPost) => prevPost.filter((post) => post._id !== id))
            })
            .catch((err) => console.log(err))
    }
    const editModal = (post) => {
        setEditIndex(post)
        setEditModal(true)
    }

    const handleUpdate = () => {
  const formData = new FormData()

  formData.append("caption", editIndex.caption)

  // Only send image if user selected a new one
  if (editIndex.img instanceof File) {
    formData.append("img", editIndex.img)
  }

  axios.patch(
    `http://localhost:1234/update-post/${editIndex._id}`,
    formData
  )
  .then((res) => {
    setposts((prev) =>
      prev.map((post) =>
        post._id === editIndex._id
          ? res.data.result
          : post
      )
    )

    setEditModal(false)
  })
  .catch((err) => console.log(err))
}
    return (
        <div className="container py-5">

            <h2 className="text-center fw-bold mb-5">
                <i className="bi bi-grid-3x3-gap-fill me-2"></i>
                Explore Posts
            </h2>

            <div className="row g-4 justify-content-center">

                {posts.map((post, i) => {

                    return (
                        <div className="col-12 col-sm-8 col-md-6 col-lg-4" key={post._id || i}>

                            <div className="card border-0 shadow rounded-4 overflow-hidden h-100">

                                {/* Post Image */}
                                <div className="position-relative">
                                    <img
                                        src={post.img}
                                        alt="Post"
                                        className="card-img-top"
                                        style={{
                                            height: "280px",
                                            objectFit: "cover"
                                        }}
                                    />

                                    <span className="badge bg-dark position-absolute top-0 end-0 m-3">
                                        Post #{i + 1}
                                    </span>
                                </div>

                                {/* Post Content */}
                                <div className="card-body p-4">

                                    <h5 className="fw-bold mb-3">
                                        Post Caption
                                    </h5>

                                    <p className="text-secondary mb-4">
                                        {post.caption}
                                    </p>

                                    <hr />

                                    {/* Action Buttons */}
                                    <div className="d-flex justify-content-end gap-2">

                                        <button
                                            className="btn btn-outline-primary rounded-pill px-3"
                                            title="Edit Post"
                                            onClick={(e) => editModal(post)}
                                        >

                                            <i className="bi bi-pencil-square me-1"></i>
                                            Edit
                                        </button>
                                        {editModel && (
                                            <div className="modal show d-block" tabIndex="-1">
                                                <div className="modal-dialog modal-dialog-centered">
                                                    <div className="modal-content">

                                                        <div className="modal-header">
                                                            <h5 className="modal-title">Edit Post</h5>

                                                            <button
                                                                className="btn-close"
                                                                onClick={() => setEditModal(false)}
                                                            ></button>
                                                        </div>

                                                        <div className="modal-body">

                                                            <img
                                                                src={editIndex?.img instanceof File ? URL.createObjectURL(editIndex.img):editIndex?.img}
                                                                alt="Post"
                                                                className="w-100 mb-3"
                                                            />{/* Select new image */}
<input
  type="file"
  className="form-control"
  accept="image/*"
  onChange={(e) =>
    setEditIndex({
      ...editIndex,
      img: e.target.files[0]
    })
  }
/>

                                                            <input
                                                                type="text"
                                                                className="form-control"
                                                                value={editIndex?.caption || ""}
                                                                onChange={(e) => setEditIndex({ ...editIndex, caption: e.target.value })}
                                                            />

                                                        </div>

                                                        <div className="modal-footer">
                                                            <button
                                                                className="btn btn-secondary"
                                                                onClick={() => setEditModal(false)}
                                                            >
                                                                Close
                                                            </button>

                                                            <button onClick={() => handleUpdate()} className="btn btn-primary">
                                                                Update
                                                            </button>
                                                        </div>

                                                    </div>
                                                </div>
                                            </div>
                                        )}
                                        <button
                                            className="btn btn-outline-danger rounded-pill px-3"
                                            title="Delete Post"
                                            onClick={() => handleDelete(post._id)}
                                        >
                                            <i className="bi bi-trash3 me-1"></i>
                                            Delete
                                        </button>

                                    </div>

                                </div>

                            </div>

                        </div>
                    )
                })}

            </div>

        </div>
    )
}
