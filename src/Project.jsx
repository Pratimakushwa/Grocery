import React from "react";
import "./Project.css"
import  Navbar from './Navbar.jsx'
import Heros from './Heros.jsx'
import { Routes ,Route } from "react-router-dom";
import Rhome from "./Rhome";
import Rcontact from "./Rcontact"

import Product from "./Product";
import About from "./About.jsx";

import Service from "./Service";
import Footer from "./Footer.jsx";



const Project =()=>{
    return(
        <>
        <Navbar
        logo="Grocery"
        link1="about"
        link2="service"
        link3="contact"
        link4="product"
        
        
        
        />

 <Routes>
 
  <Route path="/about" element={<About />} />
  <Route path="/home" element={<Heros/>} />
  <Route index element={<Heros/>} />
  
  <Route path="/service" element={<Product />} />
  <Route path="/contact" element={<Rcontact />} />
  <Route path="/product" element={<Product />} />
  <Route path="/services" element={<Service />} />
</Routes> 



      

   


        </>

    )
}
export default Project