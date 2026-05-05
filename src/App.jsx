import { LogoDefs } from './components/Logo.jsx'
import Nav from './components/Nav.jsx'
import Hero from './components/Hero.jsx'
import BrandsStrip from './components/BrandsStrip.jsx'
import About from './components/About.jsx'
import Parts from './components/Parts.jsx'
import Cars from './components/Cars.jsx'
import How from './components/How.jsx'
import CtaBanner from './components/CtaBanner.jsx'
import Contact from './components/Contact.jsx'
import Footer from './components/Footer.jsx'
import WhatsAppFloat from './components/WhatsAppFloat.jsx'

export default function App() {
  return (
    <>
      <LogoDefs />
      <Nav />
      <Hero />
      <BrandsStrip />
      <About />
      <Parts />
      <Cars />
      <How />
      <CtaBanner />
      <Contact />
      <Footer />
      <WhatsAppFloat />
    </>
  )
}
