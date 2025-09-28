import React from "react";
import {Link} from "react-router-dom";



import { FaHeart } from "react-icons/fa6";
import { RiShoppingBag4Fill } from "react-icons/ri";
import { IoSearch } from "react-icons/io5";



const Navbar =(props)=>{
    return(
        <>
        <nav className=" sm:flex justify-around bg-amber-400 p-3 fixed top-0 left-0 w-full z-50">
            <div>
                <h2 className="font-bold text-lg tracking-wide">
                  <Link to="/home">
                   {props.logo}
                  </Link>
                </h2>
              

            </div>
            <ul className="flex gap-6">
                <li> <Link to ="/about">{props.link1}</Link></li>
                <li> <Link to ="/services">{props.link2}</Link></li>
                <li> <Link to ="/contact">{props.link3}</Link></li>
                <li> <Link to ="/product">{props.link4}</Link></li>
               

            </ul>
            <div className="flex items-center gap-2">                 

                <div className="flex items-center bg-amber-500 p-2 rounded-3xl"> 

                    <input type="text" name="" placeholder="search" className="bg-amber-500 text-white outline-none px-2 py-1" />

                     <button className="flex items-center justify-center text-white p-1">
                     <IoSearch />
                    </button>
                    
                </div>
            

                <a href="#">
                     <FaHeart />
                </a>
                <a href="#">
                    <RiShoppingBag4Fill />

                </a>

            </div>
           


        </nav>
       











        </>
    )

}
export default Navbar