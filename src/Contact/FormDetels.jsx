import React from 'react'
import { pepole1, pepole2, pepole3 } from '../assets'

const FormDetels = () => {
  return (
    <div>

             <section id="form_deatails" class="section-p1">
        <form action="">
            <span>LEAVE A MESSAGE</span>
            <h2>We Love To Hear From You</h2>
            <input type="text" placeholder="Your Name" />
            <input type="text" placeholder="E-mail" />
            <input type="text" placeholder="Subject" />
            <textarea name="" id="" cols="30" rows="10"  placeholder="TYour Message"></textarea>
            <button class="normal">Submit</button>
        </form>

        <div class="people">
            <div>
                <img src={ pepole1 } alt="" />
                <p>
                    <span>John Doe</span>
                    <br /> Senior Marketing Manager
                    <br /> Phone: +0001230007788
                    <br /> Email: Concate@gmail.com
                    </p>
            </div>

            <div>
                <img src={ pepole2 } alt="" />
                <p>
                    <span>Wiliam Smith</span>
                    <br /> Senior Marketing Manager
                    <br /> Phone: +0001230007788
                    <br /> Email: Concate@gmail.com
                    </p>
            </div>

            <div>
                <img src={ pepole3 } alt="" />
                <p>
                    <span>Emama Stone</span>
                    <br /> Senior Marketing Manager
                    <br /> Phone: +0001230007788
                    <br /> Email: Concate@gmail.com
                    </p>
            </div>
        </div>
        
     </section>

    </div>
  )
}

export default FormDetels