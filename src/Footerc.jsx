import React from "react";

const Footerc = (props) => {
  return (
    <div>
        <div className="bg-amber-950 text-white text-center p-6 mt-10 h-70  pt-16">
         <h2>{props.name}.</h2>
         <p>{props.title}</p>
         <p>{props.des}</p>
       </div>
      
    </div>
   
  );
};

export default Footerc;




