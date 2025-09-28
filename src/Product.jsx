
import React from "react";
import mango from "./assets/mango.jpg";
import apple from "./assets/apple.webp";
import carrot from "./assets/carrot.jpg";
import strawberry from "./assets/strawberry.webp";
import tomato from "./assets/tomato.webp";
import Rproduct from "./Rproduct";

const Product = () => {
  return (
    <>
      <h1 className="text-2xl text-center pt-20 text-orange-500  italic">Product</h1>

     <div className="flex pt-20 justify-evenly flex-wrap gap-8">
      <Rproduct
        image={apple}
        name="Apple"
        des="Crisp and juicy apples, rich in fiber and vitamins for a healthy snack."
      />
      <Rproduct
        image={mango}
        name="Mango"
        des="Sweet and tropical mangoes, perfect for smoothies, desserts, or fresh eating."
      />
      <Rproduct
        image={carrot}
        name="Carrot"
        des="Fresh, crunchy carrots packed with beta-carotene for your daily nutrition."
      />
      <Rproduct
        image={tomato}
        name="Tomato"
        des="Juicy, red tomatoes full of antioxidants for salads, sauces, and cooking."
      />
      <Rproduct
        image={strawberry}
        name="Strawberry"
        des="Fresh strawberries, sweet and tangy, perfect for desserts and snacks."
      />
    </div>
    </>
   
  );
};

export default Product;
