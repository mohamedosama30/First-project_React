import React from 'react'
import { Link } from 'react-router'
import { VidoAbout } from '../assets'


const InmatoinVido = () => {
     console.log("VidoAbout");
  return (
    <div>
            <section id="about_app"  className="section-p1 ">
     <h1>Download Our <Link to={'#'}>App</Link> </h1>

     

  <div class="video" >
        <video src={VidoAbout} autoPlay loop muted/>
    </div>
   
    

    </section>
    </div>
  )
}

export default InmatoinVido