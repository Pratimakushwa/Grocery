
import React from "react";

const Rproduct = (props) => {
  return (
    <div className="p-8 shadow-2xl max-w-sm w-90 flex flex-col bg-white rounded-2xl">
      <div>
        <img 
          src={props.image} 
          alt={props.name} 
          className="w-full h-64 object-cover rounded-2xl mb-4"
        />
      </div>

      <div className="text-center">
        <h2 className="text-2xl font-bold mb-2">{props.name}</h2>
        <p className="font-bold text-gray-700 leading-relaxed">{props.des}</p>
      </div>
    </div>
  );
};

export default Rproduct;
