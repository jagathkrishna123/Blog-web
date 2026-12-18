import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import BlogDetails from "./pages/BlogDetails";
import AddBlogPage from "./pages/AddBlogPage";



function App() {

  return (

    <>
      <Navbar />

      <Routes>

        <Route path="/" element={<Home />} />        {/* page to show all blogs */}
        

        <Route path="/blog/:id" element={<BlogDetails />} />

        <Route path="/admin" element={<AddBlogPage />} />

      </Routes>
    </>

  );

}

export default App;