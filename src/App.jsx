import "./index.css"
import FirstSection from './components/FirstSection'
import AboutMe from './components/AboutMe'
import Footer from './components/Footer'
import Projects from './components/Projects'
import { ToastContainer } from 'react-toastify'
import 'react-toastify/dist/ReactToastify.css';
import Tecnologies from './components/Tecnologies'
import Experience from './components/Experience'

function App() {


  return (
    <>
      <ToastContainer position='top-right' theme='dark' autoClose={3000}/>
      <div className='font-[Poppins] overflow-hidden point-bg'>
          <FirstSection/>
          <AboutMe/>
          <Projects/>
          <Tecnologies/>
          <Experience/>
          <Footer/>
      </div>
    </>
  )
}

export default App
