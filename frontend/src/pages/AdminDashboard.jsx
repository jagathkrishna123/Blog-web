import { useState } from "react";
import axios from "axios";
import { useNavigate, Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";

function AdminDashboard() {
  const navigate = useNavigate();

  const [title, setTitle] = useState("");
  const [subtitle, setSubtitle] = useState("");
  const [description, setDescription] = useState("");
  const [category, setCategory] = useState("Technology");
  const [status, setStatus] = useState("Published");
  const [image, setImage] = useState(null);

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      setLoading(true);
      setError("");

      const formData = new FormData();

      formData.append("title", title);
      formData.append("subtitle", subtitle);
      formData.append("description", description);
      formData.append("category", category);
      formData.append("status", status);
      formData.append("image", image);

      const response = await axios.post(
        "http://localhost:5000/api/blogs",
        formData
      );
      console.log(response);
      

      alert("Blog added successfully!");

      navigate("/");

    } catch (error) {
      console.log(error);

      setError(
        error.response?.data?.message || "Failed to add blog."
      );

    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 py-10 px-5">

      <div className="max-w-3xl mx-auto">

        <Link
          to="/"
          className="flex items-center gap-2 text-gray-500 hover:text-indigo-600 mb-8"
        >
          <ArrowLeft size={18} />
          Back to Home
        </Link>

        <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-6 md:p-10">

          <h1 className="text-3xl font-bold text-gray-900">
            Admin Dashboard
          </h1>

          <p className="text-gray-500 mt-2 mb-8">
            Create and publish a new blog.
          </p>

          <form onSubmit={handleSubmit} className="space-y-6">

            {/* Blog Image */}

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Blog Image
              </label>

              <input
                type="file"
                accept="image/*"
                onChange={(e) => setImage(e.target.files[0])}
                className="w-full border border-gray-300 rounded-lg p-3"
                required
              />
            </div>

            {/* Title */}

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Blog Title
              </label>

              <input
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="Enter blog title"
                className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:border-indigo-500"
                required
              />
            </div>

            {/* Subtitle */}

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Subtitle
              </label>

              <input
                type="text"
                value={subtitle}
                onChange={(e) => setSubtitle(e.target.value)}
                placeholder="Enter blog subtitle"
                className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:border-indigo-500"
              />
            </div>

            {/* Description */}

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Description
              </label>

              <textarea
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Write your blog content..."
                rows="7"
                className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:border-indigo-500"
                required
              />
            </div>

            {/* Category */}

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Category
              </label>

              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:border-indigo-500"
              >
                <option value="Technology">Technology</option>
                <option value="Startup">Startup</option>
                <option value="Lifestyle">Lifestyle</option>
                <option value="Finance">Finance</option>
                <option value="Education">Education</option>
              </select>
            </div>

            {/* Status */}

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Status
              </label>

              <select
                value={status}
                onChange={(e) => setStatus(e.target.value)}
                className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:border-indigo-500"
              >
                <option value="Published">Published</option>
                <option value="Unpublished">Unpublished</option>
              </select>
            </div>

            {/* Error */}

            {error && (
              <p className="text-red-500 text-sm">{error}</p>
            )}

            {/* Submit */}

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-indigo-600 text-white py-3 rounded-lg font-medium hover:bg-indigo-700 disabled:opacity-60"
            >
              {loading ? "Adding Blog..." : "Add Blog"}
            </button>

          </form>

        </div>
      </div>
    </div>
  );
}

export default AdminDashboard;