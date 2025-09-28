import React from "react";
import pic from './assets/shop.webp'
const Hero=(props)=>{
    return(
        <>
        <section>
            <div className="flex justify-evenly pt-36">
                <div>
                    <h1 className="font-bold text-4xl leading-tight">
                        {props.title} <br/><span className="text-orange-600">{props.highlight1}</span>& <span className="text-orange-500">{props.highlight2}</span><br/>{props.subtitle}
                    </h1>
                    <p>
                    {props.description}<br/>
                    </p>
                    <button className="bg-orange-600 p-2 rounded-2xl">{props.buttonText}</button>
                   

                </div>
                <div>
                    <img src={pic} alt="" />
                </div>
            </div>
        </section>
        </>
    )
}
export default Hero