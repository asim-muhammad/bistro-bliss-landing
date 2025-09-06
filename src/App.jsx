import Header from './components/Header'
import Hero from './components/Hero'
import Menu from './components/Menu'
import Gallery from './components/Gallery'
import Testimonials from './components/Testimonials'
import Contact from './components/Contact'
import Footer from './components/Footer'


function App() {

  return (
      <div className='h-screen font-poppins'>
        <Header />
        <Hero />
        <Menu />
        <Gallery />
        <Testimonials />
        <Contact />
        <Footer />
    </div>
  )
}

export default App
