import { useState } from 'react'
import './App.css'
import {BrowserRouter,Route,Routes} from "react-router-dom";
import Header from "./Header/Header.jsx";
import HomePage from "./HomePage/HomePage.jsx";
import BlogsPage from "./BlogsPage/BlogsPage.jsx";
import BlogPost from "./BlogsPage/OneBlogs/Blogs.jsx";
import FooterSection from "./Footer/Footer.jsx";
function App() {
  const [count, setCount] = useState(0)

  return (
      <>
         <BrowserRouter>
             <Header/>
             <Routes>
                <Route index element={<HomePage/>} />
                <Route path='/HomePage' element={<HomePage/>} />
                <Route path='/Blogs' element={<BlogsPage/>} />
                 <Route path='/BlogPost' element={<BlogPost/>} />
             </Routes>
             <FooterSection/>
         </BrowserRouter>
      </>
  )
}

export default App
