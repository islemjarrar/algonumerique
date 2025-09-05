import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/footer'; // Correction ici
import Home from './pages/Home';
import Calculator from './pages/Calculator';
import Help from './pages/Help';
import About from './pages/About';

const App: React.FC = () => {
  return (
    <Router>
      <div className="min-h-screen bg-gray-50 flex flex-col">
        {/* Navbar en haut */}
        <Navbar />

        {/* Contenu principal */}
        <main className="flex-grow container mx-auto px-4 py-8">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/calculator" element={<Calculator />} />
            <Route path="/help" element={<Help />} />
            <Route path="/about" element={<About />} />
          </Routes>
        </main>

        {/* Footer en bas */}
        <Footer />
      </div>
    </Router>
  );
};

export default App;
