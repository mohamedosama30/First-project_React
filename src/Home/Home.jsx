import Banner from "./Banner"
import Features from "./Features"
import Fproduct from "./Fproduct"
import NewsLetr from "./NewsLetr"
import Product1 from "./Product1"
import SmBanner from "./SmBanner"
import StBanner from "./StBanner"
import ThrBanner from "./ThrBanner"


const Home = () => {
  return (
    <div>
      <StBanner  />
      <Features  />
      <Fproduct  />
      <Banner    />
      <Product1  />
      <SmBanner  />
      <ThrBanner />
      <NewsLetr  />
    
       
    </div>
  )
}

export default Home