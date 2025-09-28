
import React from "react";
import { GiCheckMark } from "react-icons/gi";
import { MdSupportAgent } from "react-icons/md";
import { FaLeaf } from "react-icons/fa";
import { BsGift } from "react-icons/bs";
import { RiWallet3Line } from "react-icons/ri";
import Rservice from "./Rservice";

const Service = () => {
  return (
    <>
    <h1 className="text-2xl text-center pt-20 text-orange-500  italic">Service</h1>
     <div className="flex pt-20 justify-evenly flex-wrap gap-8 ">
      <Rservice
        icon={<GiCheckMark className="text-green-600 text-5xl" />}
        name="We ensure top-quality fruits and vegetables, fresh and organic."
      />
      <Rservice
        icon={<MdSupportAgent className="text-blue-600 text-5xl"/>}
        name="Our friendly team is available 24/7 to assist you with any queries."
      />
      <Rservice
        icon={<FaLeaf className="text-teal-600 text-5xl" />}
        name="Sustainable packaging and eco-friendly farming practices."
      />
      <Rservice
        icon={<BsGift className="text-orange-500 text-5xl"/>}
        name="Special seasonal discounts on fresh fruits and veggies."
      />
      <Rservice
        icon={<RiWallet3Line className="text-purple-600 text-5xl" />}
        name="Multiple payment options for a hassle-free shopping experience."
      />
    </div>
    </>
   
  );
};

export default Service;

