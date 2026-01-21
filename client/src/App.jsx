import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { ShopProvider } from './context/ShopContext';
import Header from './components/Header';
import Hero from './components/Hero';
import CategoryGrid from './components/CategoryGrid';
import About from './components/About';
import Arrivals from './components/Arrivals';
import Community from './components/Community';
import Footer from './components/Footer';

// Placeholder pages
const Shop = () => <div className="pt-20 px-8"><h1 className="text-3xl font-bold">Shop Page</h1><p>Product listing goes here.</p></div>;
const Contact = () => <div className="pt-20 px-8"><h1 className="text-3xl font-bold">Contact Us</h1><p>Contact form goes here.</p></div>;
const NotFound = () => <div className="pt-20 px-8"><h1 className="text-3xl font-bold">404 Not Found</h1></div>;

function App() {
  return (
    <ShopProvider>
      <Router>
        <div className="min-h-screen bg-white font-sans">
          <Header />
          <Routes>
            <Route path="/" element={
              <main>
                <Hero />
                <CategoryGrid />
                <About />
                <Arrivals />
                <Community />
              </main>
            } />
            <Route path="/shop" element={<Shop />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
          <Footer />
        </div>
      </Router>
    </ShopProvider>
  );
}


export default App;
