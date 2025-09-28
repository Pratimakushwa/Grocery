

import React from "react";

const Rservice = (props) => {
  return (
    <>
    <div className="p-8 shadow-2xl max-w-sm w-60 flex flex-col bg-white rounded-2xl items-center">
      <div>
        <h3>{props.icon}</h3><br/>
      </div>

      <div className="text-center text-shadow-cyan-600">
        <p className="  mb-2">{props.name}</p>
      </div>
    </div>
    </>
    
  );
};

export default Rservice;
