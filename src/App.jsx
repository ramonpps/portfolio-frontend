import React from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation, Link } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import AboutPage from './pages/AboutPage';
import AcademicProjects from './pages/AcademicProjects';
import PersonalProjects from './pages/PersonalProjects';
import ProfessionalExperience from './pages/ProfessionalExperience';
import PersonalExperience from './pages/PersonalExperience';
import Resumes from './pages/Resumes';
import Contact from './pages/Contact';
import './i18n';

function ScrollToTop() {
  const { pathname } = useLocation();
  React.useEffect(() => { window.scrollTo(0, 0); }, [pathname]);
  return null;
}

export default function App() {
  return (
    <Router>
      <ScrollToTop />
      <div className="min-h-screen flex flex-col bg-[#f4f1ea]">
        <Navbar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/projects/academic" element={<AcademicProjects />} />
          <Route path="/projects/personal" element={<PersonalProjects />} />
          <Route path="/experience/professional" element={<ProfessionalExperience />} />
          <Route path="/experience/personal" element={<PersonalExperience />} />
          <Route path="/resumes" element={<Resumes />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>
        
        {/* FOOTER ESTILIZADO IGUAL NAVBAR */}
        <footer className="bg-ruby-brand text-bg-paper py-12 border-t border-white/10">
          <div className="max-w-7xl mx-auto px-8 flex flex-col md:flex-row justify-between items-center gap-6">
            
            {/* Identidade */}
            <div className="flex flex-col items-center md:items-start gap-2">
               <span className="text-[12px] font-black tracking-[0.3em] uppercase italic">
                 Ramon Santos <span className="opacity-50 mx-2">•</span> Dev
               </span>
               <span className="text-[9px] font-mono uppercase tracking-widest opacity-80">
                 Software Engineer & Solutions Architect
               </span>
            </div>

            {/* Links Rápidos */}
            <div className="flex gap-8 text-[10px] font-bold uppercase tracking-[0.2em]">
               <Link to="/projects/academic" className="hover:opacity-70 transition-opacity">Projetos</Link>
               <Link to="/experience/professional" className="hover:opacity-70 transition-opacity">Carreira</Link>
               <Link to="/contact" className="hover:opacity-70 transition-opacity">Contato</Link>
            </div>

            {/* Copyright */}
            <div className="text-[9px] font-mono opacity-50 uppercase tracking-widest">
              &copy; 2026 Rio de Janeiro, BR
            </div>
          </div>
        </footer>
      </div>
    </Router>
  );
}