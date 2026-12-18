
import { useEffect, useState } from "react";
import axios from "axios";
import BlogCard from "../components/BlogCard";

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

    <div className="min-h-screen bg-white">

      {/* Hero Section */}

      <section className="bg-gradient-to-b from-indigo-100 via-purple-50 to-white">

        <div className="max-w-5xl mx-auto text-center px-6 pt-24 pb-20">

          <span className="inline-block bg-white border border-indigo-100 text-indigo-600 text-sm px-4 py-2 rounded-full mb-6 shadow-sm">
            Welcome to Quickblog
          </span>

          <h1 className="text-4xl md:text-6xl font-bold text-gray-900 leading-tight">
            Your own blogging platform.
          </h1>

          <p className="text-gray-500 mt-5 text-base md:text-lg max-w-2xl mx-auto leading-7">
            Discover interesting articles, explore new ideas and
            share knowledge with the world.
          </p>

        </div>

      </section>

      {/* Blog Section */}

      <section className="max-w-[1500px] mx-auto px-6 md:px-12 py-16">

        <div className="mb-8">

          <h2 className="text-2xl font-bold text-gray-900">
            Latest Blogs
          </h2>

          <p className="text-gray-500 mt-2">
            Explore our latest articles and stories.
          </p>

        </div>

        {/* Loading */}

        {loading && (
          <p className="text-center py-16 text-gray-500">
            Loading blogs...
          </p>
        )}

        {/* Error */}

        {!loading && error && (
          <p className="text-center py-16 text-red-500">
            {error}
          </p>
        )}

        {/* Blog Grid */}

        {!loading && !error && (

          blogs.length > 0 ? (

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">

              {blogs.map((blog) => (

                <BlogCard
                  key={blog._id}
                  blog={blog}
                />

              ))}

            </div>

          ) : (

            <p className="text-center py-16 text-gray-500">
              No blogs available.
            </p>

          )

        )}

      </section>

    </div>

  );

}

export default Home;
