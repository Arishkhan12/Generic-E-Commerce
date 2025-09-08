import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Header from './components/Header'
import Hero from './components/Hero'
import Features from './components/Features'
import TrendingProducts from './components/TrendingProducts'
import { CartProvider } from './context/CartContext'
import FlashSale from './components/FlashSale'
import Categories from './components/Categories'
import Stats from './components/Stats'
import PopularProducts from './components/PopularProducts'
import Testimonials from './components/Testimonials'
import PlantHero from './components/PlantHero'
import Footer from './components/Footer'
import Contact from './components/Contact'
import 'bootstrap/dist/css/bootstrap.min.css'

function App() {
  return (
    <CartProvider>
      <Router>
        <div>
          <Header />
          <Routes>
            <Route path="/" element={
              <>
                <Hero />
                <Features />
                <TrendingProducts />
                <FlashSale />
                <Categories />
                <Stats />
                <PopularProducts />
                <Testimonials />
                <PlantHero />
                <Footer />
              </>
            } />
            <Route path="/contact" element={<Contact />} />
          </Routes>
        </div>
      </Router>
    </CartProvider>
  )
}

export default App;
