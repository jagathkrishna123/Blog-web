import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import BlogDetails from "./pages/BlogDetails";
import AdminDashboard from "./pages/AdminDashboard";



function App() {

  return (

    <>
      <Navbar />

      <Routes>

        <Route path="/" element={<Home />} />

        <Route path="/blog/:id" element={<BlogDetails />} />

        <Route path="/admin" element={<AdminDashboard />} />

      </Routes>
    </>

  );

}

export default App;