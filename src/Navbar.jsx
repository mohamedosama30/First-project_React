
import { Link } from "react-router"
import { logo } from "./assets"



const Navbar = () => {
  
  
  return (
    
    <div>
       <section id="header">
        <Link to={"/"}> <img src={logo} alt="" /> </Link>
        
        <div>
            <ul id="navBar">
             <li><Link to={'/'} className="active" >Home</Link></li>
             <li><Link to={'/Shop'}>Shop</Link></li>
             <li><Link to={'/Blog'}>Blog</Link></li>
             <li><Link to={'/Atboite'}>About</Link></li>
             <li><Link to={'/Contact'}>Contact</Link></li>
              <li><Link id="lg_bag" to={'Card'}>Card</Link></li> 
             
             {/* <Link to={"/"} id="close"><i className="fa-solid fa-xmark"></i></Link> */}
            </ul> 
            
        </div>

         <div id="mobil">
            
            <i id="bar" className="fas fa-outdent"></i>
        </div> 


    </section>

    </div>
  )
}

export default Navbar