import { useEffect } from 'react'
import Lenis from '@studio-freight/lenis'
import Navbar from './components/navbar.jsx'
import Mainpage from './components/Mainpage.jsx'
import Aboutpage from './components/Aboutpage.jsx'
import Sectionconnect from './assets/waves.svg'
import Sectionconnect2 from './assets/waves2.svg'
import Skillpage from './components/Skillpage.jsx'
import Contactpage from './components/Contactpage.jsx'
import Footerpage from './components/Footerpage.jsx'
import './App.css'

function App() {
    useEffect(() => {
      const lenis = new Lenis({
        duration: 2,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        direction: 'vertical',
        gestureDirection: 'vertical',
        smooth: true,
        smoothTouch: false,
        touchMultiplier: 2,
      });

      function raf(time) {
        lenis.raf(time);
        requestAnimationFrame(raf);
      }

      requestAnimationFrame(raf);

      return () => {
        lenis.destroy();
      }; 
  }, []);


  return (
      <>
      <Navbar />
      <Mainpage />
      <img 
        src={Sectionconnect} 
        alt="Section divider" 
        className="w-full h-auto block absolute pointer-events-none select-none"
      />
      <Aboutpage />
      <img 
        src={Sectionconnect2}
        alt='Section divider2'
        className='w-full h-auto block absolute pointer-events-none select-none' 
      />
      <Skillpage />
      <img 
        src={Sectionconnect} 
        alt="Section divider" 
        className="w-full h-auto block absolute pointer-events-none select-none"
      />
      <Contactpage />
      <img 
        src={Sectionconnect2}
        alt='Section divider2'
        className='w-full h-auto absolute pointer-events-none select-none hidden sm:hidden md:block lg:block xl:block' 
      />
      <Footerpage />
      </>
  )
}

export default App