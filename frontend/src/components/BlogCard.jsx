import { useEffect, useState } from "react";
import axios from "axios";

import BlogCard from "../components/BlogCard";

function Home() {

  const [blogs, setBlogs] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {

    const fetchBlogs = async () => {
      try {
        const response = await axios.get(
          "http://localhost:5000/api/blogs"
        );

        setBlogs(response.data.blogs);

      } catch (error) {
        console.log(error);

      } finally {
        setLoading(false);
      }
    };

    fetchBlogs();

  }, []);

  return (
    <div>

      <h1>Latest Blogs</h1>

      {loading ? (
        <p>Loading...</p>
      ) : (
        <div>
          {blogs.map((blog) => (
            <BlogCard key={blog._id} blog={blog} />
          ))}
        </div>
      )}

    </div>
  );
}

export default Home;