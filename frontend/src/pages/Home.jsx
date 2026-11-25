import { useEffect, useState } from "react";

import { Search, Sparkles } from "lucide-react";

import { getAllBlogs } from "../services/blogService";
import BlogCard from "../components/BlogCard";

const categories = [
  "All",
  "Technology",
  "Startup",
  "Lifestyle",
  "Finance",
  "Education"
];

function Home() {

  const [blogs, setBlogs] = useState([]);

  const [searchInput, setSearchInput] = useState("");
  const [search, setSearch] = useState("");

  const [category, setCategory] = useState("All");

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {

    const fetchBlogs = async () => {
      try {
        setLoading(true);
        setError("");

        const selectedCategory =
          category === "All" ? "" : category;

        const data = await getAllBlogs(search, selectedCategory);

        setBlogs(data.blogs);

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
    <main className="min-h-screen bg-white">

      {/* Hero Section */}
      <section className="relative overflow-hidden px-5 pt-16 pb-12">

        {/* Background Gradient */}
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute w-96 h-96 bg-purple-200/40 blur-[120px] rounded-full top-20 left-1/4" />

          <div className="absolute w-96 h-96 bg-blue-100/50 blur-[120px] rounded-full top-20 right-1/4" />
        </div>

        <div className="relative max-w-3xl mx-auto text-center">

          {/* Badge */}
          <div className="inline-flex items-center gap-2 border border-indigo-300 bg-indigo-50/80 text-indigo-600 rounded-full px-5 py-2 text-xs mb-5">

            <span>New: AI feature integrated</span>

            <Sparkles size={13} fill="currentColor" />

          </div>

          {/* Heading */}
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-700 tracking-tight leading-tight">

            Your own{" "}

            <span className="text-indigo-600">
              blogging
            </span>

            <br />

            platform.

          </h1>

          {/* Description */}
          <p className="text-sm text-gray-500 leading-6 max-w-xl mx-auto mt-6">
            This is your space to think out loud, to share what matters,
            and to write without filters. Whether it's one word or a
            thousand, your story starts right here.
          </p>

          {/* Search */}
          <form
            onSubmit={handleSearch}
            className="max-w-xl mx-auto mt-8 flex items-center border border-gray-300 rounded-md p-1 bg-white shadow-sm"
          >

            <input
              type="text"
              placeholder="Search for blog"
              value={searchInput}
              onChange={(e) => setSearchInput(e.target.value)}
              className="flex-1 min-w-0 px-3 py-2 text-sm outline-none text-gray-700"
            />

            <button
              type="submit"
              className="bg-indigo-600 hover:bg-indigo-700 text-white px-7 py-2.5 rounded-md text-sm font-medium transition"
            >
              Search
            </button>

          </form>

          {/* Categories */}
          <div className="flex flex-wrap justify-center items-center gap-3 md:gap-6 mt-8">

            {categories.map((item) => (

              <button
                key={item}
                onClick={() => setCategory(item)}
                className={`text-sm px-4 py-1.5 rounded-full transition ${
                  category === item
                    ? "bg-indigo-600 text-white"
                    : "text-gray-600 hover:text-indigo-600"
                }`}
              >
                {item}
              </button>

            ))}

          </div>

        </div>

      </section>

      {/* Blog Grid */}
      <section className="max-w-[1500px] mx-auto px-6 md:px-12 pb-20">

        {loading && (
          <div className="text-center py-16 text-gray-500">
            Loading blogs...
          </div>
        )}

        {error && (
          <div className="text-center py-16 text-red-500">
            {error}
          </div>
        )}

        {!loading && !error && blogs.length === 0 && (
          <div className="text-center py-16">
            <h2 className="text-xl font-semibold text-gray-700">
              No blogs found
            </h2>

            <p className="text-gray-500 mt-2">
              Try searching with another keyword or category.
            </p>
          </div>
        )}

        {!loading && !error && blogs.length > 0 && (

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">

            {blogs.map((blog) => (
              <BlogCard
                key={blog._id}
                blog={blog}
              />
            ))}

          </div>

        )}

      </section>

    </main>
  );
}

export default Home;