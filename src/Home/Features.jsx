import React from 'react'
import { img1, img2, img3, img4, img5, img6 } from "../assets"

const Features = () => {
  return (
    <div>

            
    <section id="Features" className="section-p1">
        <div className="fe-box">
            <img src={img1} alt="" />
            <h6>Free Shiping</h6>
        </div>

        <div className="fe-box">
            <img src={img2} alt="" />
            <h6>Online Order</h6>
        </div>

        <div className="fe-box">
            <img src={img3} alt="" />
            <h6>Save Money</h6>
        </div>

        <div className="fe-box">
            <img src={img4} alt="" />
            <h6>Promotions</h6>
        </div>

        <div className="fe-box">
            <img src={img5} alt="" />
            <h6>Happy Sall</h6>
        </div>

        <div className="fe-box">
            <img src={img6} alt="" />
            <h6>F24/7 Support</h6>
        </div>

        
    </section>
    


    </div>
  )
}

export default Features