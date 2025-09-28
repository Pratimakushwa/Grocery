
import React from "react";
import organic from './assets/organic.jpg';
import About from "./About";

const Rabout = (props) => {
  return (
    <>

      <div className="p-8 shadow-2xl max-w-sm    flex flex-col  bg-white rounded-2xl ">
        <div>
          <img 
            src={props.image} 
            alt="Fresh from Farms" 
            className="w-full h-60 object-cover rounded-2xl mb-4"
          />
        </div>

        <div className="text-center">
          <h2 className="text-2xl font-bold mb-2">{props.title}</h2>
          <p className="font-bold text-gray-700 leading-relaxed">
            {props.text}
          </p>
        </div>

      </div>
    </>
  );
};

export default Rabout;
