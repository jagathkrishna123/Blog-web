import axios from 'axios'
import React, { useState } from 'react'

const AddBlogComp = () => {
    const [title, setTitle] = useState("")
    const [subtitle, SetSubtitle] = useState("")
    const [description, setDescription] = useState("")
    const [category, setCategory] = useState("Technology")
    const [status, setStatus] = useState("Published")
    const [image, setImage] = useState(null)

const [loading, setLoading] = useState(false);
const [error, setError] = useState("");


const handleSubmit = async (e) => {
    e.preventDefault();

    try {
        setLoading(true)
        setError("")

        const newBlog = new FormData(); // creates an empty obj

        newBlog.append("title", title);
        newBlog.append("subtitle", subtitle);
        newBlog.append("description", description);
        newBlog.append("category", category);
        newBlog.append("status", status);
        newBlog.append("image", image);


        const response = await axios.post(
            "http://localhost:5000/api/blogs",newBlog
        )

        console.log(response);

        alert("blog added succesfully")
        
        
        

    } catch (error) {
        console.log(error);
        setError(error.response?.data?.message || "failed to add blog")
        
        
    }
    finally{
        setLoading(false)
    }
}

  return (
    <div>
        <input onChange={(e) => setTitle(e.target.value)} value={title} type="text" placeholder='Enter title' />
        <input onChange={(e) => SetSubtitle(e.target.value)} value={subtitle} type="text" placeholder='Enter subtitle' />
        <input onChange={(e) => setDescription(e.target.value)} value={description} type="text" placeholder='Enter description' />

        <select onChange={(e) => setCategory(e.target.value)} value={category}>
            <option value="Technology">Technology</option>
            <option value="Startup">Startup</option>
            <option value="Lifestyle">Lifestyle</option>
            <option value="Education">Education</option>
        </select>

        <select onChange={(e) => setStatus(e.target.value)} value={status}>
            <option value="Published">Published</option>
            <option value="Unpublished">Unpublished</option>
        </select>

        <input type="file" accept='image/*' onChange={(e) => setImage(e.target.files[0])}/>

        

    </div>
  )
}

export default AddBlogComp