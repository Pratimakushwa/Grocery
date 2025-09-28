import React from "react";
import Rabout from "./Rabout";

import organic from "./assets/organic.jpg";
import photo from "./assets/photo.jpg";
import Rimg from "./assets/R.jpeg";

const About = () => {
  return (
    <>
    <h1 className="text-2xl text-center pt-10 text-orange-500  italic">ABOUT</h1>
      <div className="flex pt-20 justify-evenly flex-wrap gap-6">
      <Rabout
        image={organic}
        title="Fresh from Farms"
        text="Our fruits and vegetables are sourced directly from trusted local farms."
      />
      <Rabout
        image={photo}
        title="100% Organic"
        text="Certified organic products, free from harmful chemicals."
      />
      <Rabout
        image={Rimg}
        title="Healthy & Nutritious"
        text="Packed with vitamins, minerals, and nutrients to keep you healthy."
      />
    </div>
    </>
  
  );
};

export default About;
