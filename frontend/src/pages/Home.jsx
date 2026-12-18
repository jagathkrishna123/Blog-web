
import { useEffect, useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";

function Home() {

  const [blogs, setBlogs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {

    const fetchBlogs = async () => {

      try {

        const response = await axios.get(
          "http://localhost:5000/api/blogs"
        );

        setBlogs(response.data.blogs);

      } catch (error) {

        console.log(error);
        setError("Unable to load blogs. Please try again.");

      } finally {

        setLoading(false);

      }

    };

    fetchBlogs();

  }, []);

  return (
    <div className="min-h-screen">

      {/* Hero Section */}
      <section className="bg-indigo-50 text-center py-24 px-6">

        <h1 className="text-4xl md:text-5xl font-bold text-gray-900">
          Welcome to QuickBlog
        </h1>

        <p className="text-gray-500 mt-4">
          Discover interesting articles and share your ideas.
        </p>

      </section>

      {/* Blogs Section */}
      <section className="max-w-[1500px] mx-auto px-6 py-12">

        <h2 className="text-2xl font-bold mb-8">
          Latest Blogs
        </h2>

        {loading && (
          <p className="text-center py-10">Loading blogs...</p>
        )}

        {!loading && error && (
          <p className="text-center text-red-500 py-10">
            {error}
          </p>
        )}

        {!loading && !error && (

          blogs.length > 0 ? (

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">

              {blogs.map((blog) => (

                <Link
                  key={blog._id}
                  to={`/blog/${blog._id}`}
                  className="border border-gray-300 rounded-lg overflow-hidden hover:shadow-md transition"
                >

                  <img
                    src={`http://localhost:5000${blog.image}`}
                    alt={blog.title}
                    className="w-full h-48 object-cover"
                  />

                  <div className="p-4">

                    <span className="text-sm text-indigo-600">
                      {blog.category}
                    </span>

                    <h3 className="font-semibold mt-2">
                      {blog.title}
                    </h3>

                    <p className="text-sm text-gray-500 mt-2 line-clamp-2">
                      {blog.subtitle || blog.description}
                    </p>

                  </div>

                </Link>

              ))}

            </div>

          ) : (

            <p className="text-center py-10 text-gray-500">
              No blogs available.
            </p>

          )

        )}

      </section>

    </div>
  );
}

export default Home;
