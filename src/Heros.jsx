 import React from "react"
 import Hero from "./Hero"
import About from "./About"
import Product from "./Product"
import Footer from "./Footer"
import Service from "./Service"
 const Heros =()=>{
    return(
        <>
         <Hero
          title="Tasty Organic"
          highlight1="Fruit"
          highlight2="Veggies"
          subtitle="in Your City"
          description="Bred for a high content of beneficial substances, our products are always fresh and healthy."
          buttonText="Shop Now"
        />
        <About/>
        <Product/>
        <Service/>
        <Footer/>

        </>

    )
   
 }
 
 
 export default Heros
 
 
 
 
 