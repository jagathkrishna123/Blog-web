import { Link } from "react-router-dom";

function BlogCard({ blog }) {

  return (
    <Link
      to={`/blog/${blog._id}`}
      className="bg-white rounded-xl overflow-hidden border border-gray-200 shadow-sm hover:shadow-md transition duration-300 group"
    >

      <div className="overflow-hidden">
        <img
          src={`http://localhost:5000${blog.image}`}
          alt={blog.title}
          className="w-full h-48 object-cover group-hover:scale-105 transition duration-500"
        />
      </div>

      <div className="p-4">

        <span className="inline-block bg-indigo-100 text-indigo-600 text-xs px-3 py-1 rounded-full">
          {blog.category}
        </span>

        <h2 className="text-base font-semibold text-gray-900 mt-3 mb-2 line-clamp-2">
          {blog.title}
        </h2>

        <p className="text-sm text-gray-500 leading-6 line-clamp-2">
          {blog.subtitle || blog.description}
        </p>

      </div>

    </Link>
  );
}

export default BlogCard;