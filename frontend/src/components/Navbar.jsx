import { Link } from "react-router-dom";
import { Sparkles } from "lucide-react";

function Navbar() {
  return (
    <nav className="bg-white">
      <div className="max-w-[1500px] mx-auto px-6 md:px-12 py-5 flex items-center">

        <Link to="/" className="flex items-center gap-2">
          <div className="bg-indigo-600 text-white p-2 rounded-lg">
            <Sparkles size={22} fill="white" />
          </div>

          <span className="text-2xl font-bold text-gray-950 tracking-tight">
            Quickblog
          </span>
        </Link>

      </div>
    </nav>
  );
}

export default Navbar;