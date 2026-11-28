import {Route,Routes} from 'react-router-dom'
import './App.css'
import Navbar from './components/nav'
import Section1 from './sections/section1'
// import Section2 from './sections/section2'
import Footer from './components/footer'

function App() {
  // const [count, setCount] = useState(0)

  return (
    <>
    <Navbar/>
    <Routes>
      <Route path='/' element={<Section1/>} ></Route>
      {/* <Route path='/' element={<Footer/>} ></Route> */}
      </Routes>




      <Footer/>
    </>
  )
}

export default App
