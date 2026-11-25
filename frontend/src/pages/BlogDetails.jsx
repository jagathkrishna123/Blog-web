import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import axios from "axios";

function BlogDetails() {

  const { id } = useParams();

  const [blog, setBlog] = useState(null);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {

    const fetchBlog = async () => {

      try {

        setLoading(true);
        setError("");

        const response = await axios.get(
          `http://localhost:5000/api/blogs/${id}`
        );

        setBlog(response.data.blog);

      } catch (error) {

        console.log(error);

        setError("Unable to load this blog.");

      } finally {

        setLoading(false);

      }

    };

    fetchBlog();

  }, [id]);

  if (loading) {

    return (
      <p className="text-center py-20 text-gray-500">
        Loading blog...
      </p>
    );

  }

  if (error || !blog) {

    return (
      <div className="text-center py-20">

        <p className="text-red-500 mb-5">
          {error || "Blog not found."}
        </p>

        <Link
          to="/"
          className="text-indigo-600 underline"
        >
          Back to Home
        </Link>

      </div>
    );

  }

  return (

    <div className="max-w-4xl mx-auto px-6 py-12">

      <Link
        to="/"
        className="text-indigo-600 hover:underline"
      >
        ← Back to Blogs
      </Link>

      <div className="mt-8">

        <span className="inline-block bg-indigo-100 text-indigo-600 text-sm px-4 py-2 rounded-full">
          {blog.category}
        </span>

        <h1 className="text-3xl md:text-5xl font-bold text-gray-900 mt-5 leading-tight">
          {blog.title}
        </h1>

        <p className="text-gray-500 mt-4 text-lg">
          {blog.subtitle}
        </p>

        <p className="text-sm text-gray-400 mt-5">
          {new Date(blog.createdAt).toLocaleDateString()}
        </p>

        <img
          src={`http://localhost:5000${blog.image}`}
          alt={blog.title}
          className="w-full h-[300px] md:h-[450px] object-cover rounded-2xl mt-8"
        />

        <div className="mt-10 text-gray-700 leading-8 whitespace-pre-wrap text-base">
          {blog.description}
        </div>

      </div>

    </div>

  );

}

export default BlogDetails;