import { Link } from "react-router-dom";
import { Sparkles } from "lucide-react";

function Navbar() {
  return (
    <nav className="bg-white border-b border-gray-100">
      <div className="max-w-[1500px] mx-auto px-6 md:px-12 py-5 flex items-center justify-between">

        <Link to="/" className="flex items-center gap-2">
          <div className="bg-indigo-600 text-white p-2 rounded-lg">
            <Sparkles size={22} fill="white" />
          </div>

          <span className="text-2xl font-bold text-gray-950">
            Quickblog
          </span>
        </Link>

        <Link
          to="/admin"
          className="bg-indigo-600 text-white px-5 py-2.5 rounded-lg text-sm font-medium hover:bg-indigo-700 transition"
        >
          Admin Dashboard
        </Link>

      </div>
    </nav>
  );
}

export default Navbar;