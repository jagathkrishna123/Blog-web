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

        <Route path="/" element={<Home/>} />        {/* page to show all blogs */}
        

        <Route path="/blog/:id" element={<BlogDetails />} />
        

        <Route path="/admin" element={<AddBlogPage />} />

      </Routes>
    </>

  );

}

export default App;







// App.jsx – Instructions.........................................................................

// 1. Import Routes and Route from react-router-dom to handle page navigation.

// 2. Import the Navbar component to display the navigation bar.

// 3. Import the three page components: Home, BlogDetails, and AddBlogPage.

// 4. Create an App function component.

// 5. Display the Navbar component outside the Routes so that it appears on every page.

// 6. Use Routes to define all the application routes.

// 7. Create the following routes:

//- / – Displays all blogs using the Home component.

//- /blog/:id – Displays a single blog using the BlogDetails component. :id represents the dynamic blog ID.

//- /admin – Displays the Add Blog page using the AddBlogPage component.

// 8. Export the App component.