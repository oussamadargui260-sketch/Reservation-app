
import Nav from "./nav";
import Home from "./home";
import { Route, Routes } from "react-router-dom";
import Menu from "./menu";
import About from "./about.js";
import Contact from "./contact.js";

function App() {
  return (
    <>
      <Nav />
      <Routes>
        <Route path="/" element={<Home />} />
       <Route path="/menu" element={<Menu />} />
       <Route path="/about" element={<About />} />
       <Route path="/contact" element={<Contact />} />


        
      </Routes>

      
    </>
  );
}

export default App;