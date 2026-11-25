import { useEffect, useState } from "react";
import axios from "axios";
import { Search } from "lucide-react";
import BlogCard from "../components/BlogCard";

function Home() {

  const [blogs, setBlogs] = useState([]);

  const [searchInput, setSearchInput] = useState("");
  const [search, setSearch] = useState("");

  const [category, setCategory] = useState("All");

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const categories = [
    "All",
    "Technology",
    "Startup",
    "Lifestyle",
    "Finance",
    "Education",
  ];

  useEffect(() => {

    const fetchBlogs = async () => {

      try {

        setLoading(true);
        setError("");

        const response = await axios.get(
          "http://localhost:5000/api/blogs",
          {
            params: {
              search: search,
              category: category === "All" ? "" : category,
            },
          }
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

  }, [search, category]);

  const handleSearch = (e) => {

    e.preventDefault();

    setSearch(searchInput.trim());

  };

  return (

    <div className="min-h-screen bg-white">

      {/* Hero Section */}

      <section className="relative overflow-hidden">

        <div className="absolute inset-0 bg-gradient-to-b from-indigo-100 via-purple-50 to-white opacity-80"></div>

        <div className="relative max-w-5xl mx-auto text-center px-6 pt-24 pb-20">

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

          {/* Search */}

          <form
            onSubmit={handleSearch}
            className="flex max-w-xl mx-auto mt-10 bg-white p-2 rounded-xl shadow-lg border border-gray-200"
          >

            <input
              type="text"
              placeholder="Search blogs..."
              value={searchInput}
              onChange={(e) => setSearchInput(e.target.value)}
              className="flex-1 px-4 py-3 outline-none text-gray-700 min-w-0"
            />

            <button
              type="submit"
              className="bg-indigo-600 text-white px-5 py-3 rounded-lg flex items-center gap-2 hover:bg-indigo-700"
            >
              <Search size={18} />
              Search
            </button>

          </form>

        </div>

      </section>

      {/* Blog Section */}

      <section className="max-w-[1500px] mx-auto px-6 md:px-12 pb-20">

        {/* Categories */}

        <div className="flex flex-wrap justify-center gap-3 mb-12">

          {categories.map((item) => (

            <button
              key={item}
              onClick={() => setCategory(item)}
              className={`px-5 py-2 rounded-full text-sm font-medium transition ${
                category === item
                  ? "bg-indigo-600 text-white"
                  : "bg-gray-100 text-gray-600 hover:bg-indigo-100 hover:text-indigo-600"
              }`}
            >
              {item}
            </button>

          ))}

        </div>

        {/* Heading */}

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
              No blogs found.
            </p>

          )

        )}

      </section>

    </div>

  );
}

export default Home;