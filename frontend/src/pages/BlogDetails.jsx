import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";

function BlogDetails() {

  const { id } = useParams();

  const [blog, setBlog] = useState(null);

  useEffect(() => {

    const fetchBlog = async () => {
      try {
        const response = await axios.get(
          `http://localhost:5000/api/blogs/${id}`
        );

        setBlog(response.data.blog);

      } catch (error) {
        console.log(error);
      }
    };

    fetchBlog();

  }, [id]);

  if (!blog) {
    return <p>Loading...</p>;
  }

  return (
    <div>

      <h1>{blog.title}</h1>

      <h3>{blog.subtitle}</h3>

      <img
        src={`http://localhost:5000${blog.image}`}
        alt={blog.title}
        width="400"
      />

      <p>{blog.description}</p>

    </div>
  );
}

export default BlogDetails;