import React, { useState, useEffect } from 'react';
import { Menu, X, Instagram, Twitter, Youtube } from 'lucide-react';
import Button from './components/ui/Button';

// Views
import HomeView from './views/HomeView';
import AboutView from './views/AboutView';
import FormatView from './views/FormatView';
import JudgesView from './views/JudgesView';
import SponsorsView from './views/SponsorsView';
import GalleryView from './views/GalleryView';
import FAQView from './views/FAQView';
import ContactView from './views/ContactView';
import ResultsView from './views/ResultsView';
import RegisterView from './views/RegisterView';
import { PARTNERS } from './data/constants.jsx';

export default function App() {
  const [activePage, setActivePage] = useState('home');
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [preSelectedRole, setPreSelectedRole] = useState('artist');

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navigateTo = (page, role = 'artist') => {
    setActivePage(page);
    if (page === 'register') setPreSelectedRole(role);
    setIsMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="bg-[#050505] min-h-screen text-white font-sans selection:bg-[#C5A059] selection:text-black">
      {/* Navbar */}
      <nav className={`fixed top-0 w-full z-50 transition-all duration-1000 ease-in-out ${scrolled ? 'bg-[#050505]/95 backdrop-blur-xl border-b border-white/5 py-4' : 'bg-transparent py-10'}`}>
        <div className="container mx-auto px-12 flex justify-between items-center">
          <div className="flex items-center gap-4 cursor-pointer group" onClick={() => navigateTo('home')}>
            <div className="w-10 h-10 border border-[#C5A059] rounded-full flex items-center justify-center font-['Cinzel'] text-[#C5A059] text-lg transition-all duration-700 group-hover:bg-[#C5A059] group-hover:text-black">M</div>
          </div>

          <div className="hidden md:flex items-center gap-12">
            {['Home', 'About', 'Format', 'Judges', 'Contact'].map((item) => (
              <button
                key={item}
                onClick={() => navigateTo(item.toLowerCase())}
                className={`font-['Montserrat'] text-[9px] uppercase tracking-[0.25em] transition-all duration-500 hover:text-[#C5A059] ${activePage === item.toLowerCase() ? 'text-white border-b border-[#C5A059] pb-1' : 'text-gray-500 border-b border-transparent pb-1'}`}
              >
                {item}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-8">
            <Button
              variant="primary"
              className="hidden md:flex px-8 py-3"
              onClick={() => navigateTo('register', 'artist')}
            >
              Register
            </Button>
            <button className="md:hidden text-white hover:text-[#C5A059] transition-colors" onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}>
              {isMobileMenuOpen ? <X strokeWidth={1} /> : <Menu strokeWidth={1} />}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="fixed inset-0 z-40 bg-[#050505] flex flex-col items-center justify-center space-y-10 animate-fade-in md:hidden overflow-y-auto py-10">
          {['HOME', 'ABOUT', 'FORMAT', 'JUDGES', 'SPONSORS', 'GALLERY', 'FAQ', 'CONTACT', 'RESULTS', 'REGISTER'].map((item) => (
            <button
              key={item}
              onClick={() => navigateTo(item.toLowerCase())}
              className="font-['Cinzel'] text-3xl text-white hover:text-[#C5A059] transition-colors tracking-widest"
            >
              {item}
            </button>
          ))}
        </div>
      )}

      {/* Main Content */}
      <main className="transition-opacity duration-1000 ease-in-out">
        {activePage === 'home' && <HomeView navigateTo={navigateTo} />}
        {activePage === 'about' && <AboutView />}
        {activePage === 'format' && <FormatView navigateTo={navigateTo} />}
        {activePage === 'judges' && <JudgesView />}
        {activePage === 'sponsors' && <SponsorsView navigateTo={navigateTo} />}
        {activePage === 'gallery' && <GalleryView />}
        {activePage === 'faq' && <FAQView />}
        {activePage === 'contact' && <ContactView />}
        {activePage === 'results' && <ResultsView navigateTo={navigateTo} />}
        {activePage === 'register' && <RegisterView preSelectedRole={preSelectedRole} navigateTo={navigateTo} />}
      </main>

      {/* Footer */}
      <footer className="bg-[#050505] pt-32 pb-12 border-t border-white/5">
        <div className="container mx-auto px-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-12 mb-20">
            <div className="text-center md:text-left">
              <h2 className="font-['Cinzel'] text-3xl text-white mb-4 tracking-[0.2em]">MIX MASTERS CLUB</h2>
              <p className="font-['Cormorant_Garamond'] text-gray-500 italic text-lg">"In Pursuit of Sonic Perfection."</p>
            </div>
            <div className="flex gap-12 opacity-60 hover:opacity-100 transition-opacity duration-700">
              <Instagram size={20} strokeWidth={1} className="text-white hover:text-[#C5A059] transition-colors cursor-pointer" />
              <Twitter size={20} strokeWidth={1} className="text-white hover:text-[#C5A059] transition-colors cursor-pointer" />
              <Youtube size={20} strokeWidth={1} className="text-white hover:text-[#C5A059] transition-colors cursor-pointer" />
            </div>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-20 text-center md:text-left">
            <div>
              <h4 className="font-['Montserrat'] text-[9px] text-white uppercase tracking-[0.2em] mb-6 font-bold">Explore</h4>
              <ul className="space-y-4">
                <li className="font-['Montserrat'] text-[9px] text-gray-600 uppercase tracking-[0.2em] hover:text-[#C5A059] cursor-pointer transition-colors" onClick={() => navigateTo('about')}>About</li>
                <li className="font-['Montserrat'] text-[9px] text-gray-600 uppercase tracking-[0.2em] hover:text-[#C5A059] cursor-pointer transition-colors" onClick={() => navigateTo('judges')}>The Council</li>
                <li className="font-['Montserrat'] text-[9px] text-gray-600 uppercase tracking-[0.2em] hover:text-[#C5A059] cursor-pointer transition-colors" onClick={() => navigateTo('gallery')}>Archive</li>
              </ul>
            </div>
            <div>
              <h4 className="font-['Montserrat'] text-[9px] text-white uppercase tracking-[0.2em] mb-6 font-bold">Details</h4>
              <ul className="space-y-4">
                <li className="font-['Montserrat'] text-[9px] text-gray-600 uppercase tracking-[0.2em] hover:text-[#C5A059] cursor-pointer transition-colors" onClick={() => navigateTo('format')}>Format</li>
                <li className="font-['Montserrat'] text-[9px] text-gray-600 uppercase tracking-[0.2em] hover:text-[#C5A059] cursor-pointer transition-colors" onClick={() => navigateTo('faq')}>Intel</li>
                <li className="font-['Montserrat'] text-[9px] text-gray-600 uppercase tracking-[0.2em] hover:text-[#C5A059] cursor-pointer transition-colors" onClick={() => navigateTo('results')}>Results</li>
              </ul>
            </div>
            <div>
              <h4 className="font-['Montserrat'] text-[9px] text-white uppercase tracking-[0.2em] mb-6 font-bold">Alliance</h4>
              <ul className="space-y-4">
                <li className="font-['Montserrat'] text-[9px] text-gray-600 uppercase tracking-[0.2em] hover:text-[#C5A059] cursor-pointer transition-colors" onClick={() => navigateTo('sponsors')}>Partners</li>
                <li className="font-['Montserrat'] text-[9px] text-gray-600 uppercase tracking-[0.2em] hover:text-[#C5A059] cursor-pointer transition-colors" onClick={() => navigateTo('contact')}>Concierge</li>
              </ul>
            </div>
            <div>
              <h4 className="font-['Montserrat'] text-[9px] text-white uppercase tracking-[0.2em] mb-6 font-bold">Legal</h4>
              <ul className="space-y-4">
                <li className="font-['Montserrat'] text-[9px] text-gray-600 uppercase tracking-[0.2em] hover:text-[#C5A059] cursor-pointer transition-colors">Privacy</li>
                <li className="font-['Montserrat'] text-[9px] text-gray-600 uppercase tracking-[0.2em] hover:text-[#C5A059] cursor-pointer transition-colors">Terms</li>
              </ul>
            </div>
          </div>

          {/* Patrons Footer Strip */}
          <div className="border-t border-white/5 py-12 flex flex-col items-center gap-8">
            <span className="font-['Montserrat'] text-[9px] text-gray-600 uppercase tracking-[0.3em]">Presented By</span>
            <div className="flex flex-wrap justify-center gap-12 opacity-40">
              {PARTNERS.map((p, i) => (
                <span key={i} className="font-['Cinzel'] text-xs text-white uppercase tracking-widest hover:text-[#C5A059] transition-colors cursor-pointer">{p.name}</span>
              ))}
            </div>
          </div>

          <div className="border-t border-white/5 pt-12 text-center">
            <p className="font-['Montserrat'] text-[9px] text-gray-700 uppercase tracking-widest">© 2026 Mix Masters Club</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
