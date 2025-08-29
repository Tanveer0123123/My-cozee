
import './App.css'
import CitySection from './components/CitySection/CitySection'
import Footer from './components/Footer/Footer'
import Home from './components/Home/Home'
import Section1 from './components/Section1/Section1'
import Section2 from './components/Section2/Section2'
import Section3 from './components/Section3/Section3'

function App() {

  return (
   <div className='app'>
    <Home/>
    <Section1/>
    <Section2/>
    <Section3/>
    <Footer/>
    {/* <CitySection/> */}
   </div>
  )
}

export default App
