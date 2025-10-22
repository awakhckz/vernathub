import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import About from './pages/About';
import Offerings from './pages/Offerings';
import Blog from './pages/Blog';
import Contact from './pages/Contact';
import StartHere from './pages/StartHere';

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-white">
        <Navbar />
        <main>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/offerings" element={<Offerings />} />
            <Route path="/blog" element={<Blog />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/start-here" element={<StartHere />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
}

export default App;
