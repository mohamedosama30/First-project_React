import React from 'react'
import { iprodact2, iprodact3, iprodact4, iprodact5, iprodact6 } from '../assets'

const FirstItem = () => {
  return (
    <div>
        
          <section id="proDeatails" class="section-p1">
        <div class="single_pro_image">
            
            <img src={ iprodact2 } width="100%" id="MainImage" alt="" />

            <div class="small-img-group">

                <div class="small-image-col">
                    <img src={ iprodact5 } width="100%" class="small_img" alt="" />
                </div>

                <div class="small-image-col">
                    <img src={ iprodact3 } width="100%" class="small_img" alt="" />
                </div>

                <div class="small-image-col">
                    <img src={ iprodact4 } width="100%" class="small_img" alt="" />
                </div>

                <div class="small-image-col">
                    <img src={ iprodact6 } width="100%" class="small_img" alt="" />
                </div>
            </div>
        </div>

        <div class="single_pro_deatails">
            <h6>Home / T-Shirt</h6>
            <h4>Men's Fashion T-Shirt</h4>
            <h2>$139.00</h2>
            <select>
                <option>Select Size</option>
                <option>XL</option>
                <option>XXL</option>
                <option>Small</option>
                <option>Large</option>
                <option>X Large</option>
            </select>
            

            <input type="number" value="1" />
            <button class="normal">Add To Cart</button>
            <h4>Product Details </h4>
            
            <span>Lorem ipsum dolor sit amet consectetur adipisicing elit. Sint id beatae veritatis dolor pariatur iusto autem quod dolore, quaerat assumenda itaque sed quos corporis a, enim saepe expedita officia delectus.Lorem ipsum dolor sit amet consectetur adipisicing elit. Sint id beatae veritatis dolor pariatur iusto autem quod dolore, quaerat assumenda itaque sed quos corporis a, enim saepe expedita officia delectus.Lorem ipsum dolor sit amet consectetur adipisicing elit. Sint id beatae veritatis dolor pariatur iusto autem quod dolore, quaerat assumenda itaque sed quos corporis a, enim saepe expedita officia delectus.</span>


        </div>
    </section>

    </div>
  )
}

export default FirstItem