import React from 'react';
import { HashRouter, Routes, Route } from 'react-router-dom';
import Navigation from './components/Navigation';
import Home from './pages/Home';
import Nglegena from './pages/Nglegena';
import Pasangan from './pages/Pasangan';
import Sandhangan from './pages/Sandhangan';
import AiExamples from './pages/AiExamples';
import Quiz from './pages/Quiz';
import About from './pages/About';

const App: React.FC = () => {
  return (
    <HashRouter>
      <div className="flex flex-col min-h-screen">
        <Navigation />
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/nglegena" element={<Nglegena />} />
            <Route path="/pasangan" element={<Pasangan />} />
            <Route path="/sandhangan" element={<Sandhangan />} />
            <Route path="/ai-examples" element={<AiExamples />} />
            <Route path="/quiz" element={<Quiz />} />
            <Route path="/about" element={<About />} />
          </Routes>
        </main>
        <footer className="bg-red-900 text-white py-6 text-center border-t-4 border-gold-500">
          <p className="font-javanese text-gold-400 text-xl mb-1">ꦩꦠꦸꦂꦤꦸꦮꦸꦤ꧀</p>
          <p className="text-sm opacity-80">&copy; {new Date().getFullYear()} Sinau Aksara Jawa. Karya Guruh Saputra.</p>
        </footer>
      </div>
    </HashRouter>
  );
};

export default App;
