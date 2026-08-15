import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Volume2, VolumeX, Sparkles, Plus, Compass, Menu, X, User } from 'lucide-react';
import { soundEngine } from '../utils/audio';
import { Friend } from '../types';

interface NavbarProps {
  activeSection: string;
  onNavigate: (section: string) => void;
  onOpenChaos: () => void;
  onOpenUpload: () => void;
  onOpenAuth: () => void;
  onStartReel: () => void;
  activeUser: Friend | null;
}

export const Navbar: React.FC<NavbarProps> = ({
  activeSection,
  onNavigate,
  onOpenChaos,
  onOpenUpload,
  onOpenAuth,
  onStartReel,
  activeUser,
}) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMuted, setIsMuted] = useState(soundEngine.getMuted());
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 40);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleAudio = () => {
    const newState = soundEngine.toggleMute();
    setIsMuted(newState);
  };

  const navItems = [
    { id: 'home', label: 'HOME' },
    { id: 'years', label: 'OUR YEARS' },
    { id: 'memories', label: 'MEMORIES' },
    { id: 'the-six', label: 'THE SIX' },
    { id: 'chaos', label: 'THE CHAOS' },
    { id: 'chat', label: 'GROUP CHAT' },
    { id: 'videos', label: 'VIDEOS' },
    { id: 'letters', label: 'LETTERS' },
    { id: 'map', label: 'MAP' },
    { id: 'rewind', label: 'REWIND' },
  ];

  const handleNavClick = (id: string) => {
    soundEngine.playMemoryClick();
    if (id === 'chaos') {
      onOpenChaos();
    } else if (id === 'rewind') {
      onStartReel();
    } else {
      onNavigate(id);
    }
    setMobileMenuOpen(false);
  };

  return (
    <>
      {/* Floating Desktop & Tablet Header */}
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 flex justify-center px-4 py-3 sm:py-4 select-none ${
          isScrolled ? 'backdrop-blur-xl bg-[#0B0B0D]/85 border-b border-[#1F1F24]' : 'bg-transparent'
        }`}
      >
        <div className="w-full max-w-7xl flex items-center justify-between">
          {/* Logo: 🤲🏻🫶🏻🙏🏻 */}
          <button
            onClick={() => handleNavClick('home')}
            className="flex items-center gap-2 group cursor-pointer text-left"
            title="WE WERE HERE — 2024 to 2026"
            id="nav-logo-emojis"
          >
            <span className="text-xl sm:text-2xl transition-transform duration-300 group-hover:scale-110">
              🤲🏻🫶🏻🙏🏻
            </span>
            <div className="hidden lg:flex flex-col">
              <span className="font-serif text-sm tracking-widest text-[#F5F0E8] font-medium leading-none">
                WE WERE HERE
              </span>
              <span className="text-[9px] font-sans tracking-[0.2em] text-[#B8B1A5]/60 uppercase leading-tight mt-0.5">
                2024 — 2026
              </span>
            </div>
          </button>

          {/* Desktop Nav Links */}
          <nav className="hidden xl:flex items-center gap-1 bg-[#141416]/80 backdrop-blur-md border border-[#1F1F24] rounded-full px-3 py-1.5 shadow-2xl">
            {navItems.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => handleNavClick(item.id)}
                  className={`relative px-3.5 py-1 text-xs font-sans tracking-widest rounded-full transition-all duration-300 cursor-pointer ${
                    isActive
                      ? 'text-[#F5F0E8] font-medium'
                      : 'text-[#B8B1A5] hover:text-[#F5F0E8] hover:bg-[#1B1B1F]/60'
                  }`}
                >
                  {isActive && (
                    <motion.div
                      layoutId="active-pill"
                      className="absolute inset-0 bg-[#1B1B1F] border border-[#D6B56D]/40 rounded-full -z-10 shadow-[0_0_15px_rgba(214,181,109,0.1)]"
                      transition={{ type: 'spring', damping: 25, stiffness: 350 }}
                    />
                  )}
                  {item.label}
                </button>
              );
            })}
          </nav>

          {/* Right Action Icons & Controls */}
          <div className="flex items-center gap-2 sm:gap-3">
            {/* Chaos 🎲 Quick Trigger */}
            <button
              onClick={onOpenChaos}
              className="flex items-center gap-1.5 px-3 py-1.5 bg-[#1B1B1F]/80 hover:bg-[#D6B56D]/15 border border-[#D6B56D]/30 hover:border-[#D6B56D] rounded-full text-xs font-sans text-[#D6B56D] transition-all duration-200 cursor-pointer"
              title="Give me a random memory"
              id="nav-chaos-btn"
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span className="hidden sm:inline font-medium tracking-wider">CHAOS</span>
            </button>

            {/* Add Memory Button */}
            <button
              onClick={onOpenUpload}
              className="flex items-center gap-1.5 px-3 py-1.5 bg-[#1B1B1F] hover:bg-[#25252B] border border-[#1F1F24] hover:border-[#B8B1A5]/40 rounded-full text-xs font-sans text-[#F5F0E8] transition-all duration-200 cursor-pointer"
              title="Add a new photo or video memory"
              id="nav-upload-btn"
            >
              <Plus className="w-3.5 h-3.5 text-[#D6B56D]" />
              <span className="hidden md:inline font-medium">Add Memory</span>
            </button>

            {/* Sound Toggle */}
            <button
              onClick={toggleAudio}
              className={`p-2 rounded-full border transition-all duration-200 cursor-pointer ${
                !isMuted
                  ? 'bg-[#D6B56D]/15 border-[#D6B56D] text-[#D6B56D] shadow-[0_0_12px_rgba(214,181,109,0.25)]'
                  : 'bg-[#1B1B1F] border-[#1F1F24] text-[#B8B1A5] hover:text-[#F5F0E8]'
              }`}
              title={isMuted ? 'Turn Sound ON' : 'Turn Sound OFF'}
            >
              {!isMuted ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
            </button>

            {/* User Session Avatar Badge */}
            <button
              onClick={onOpenAuth}
              className="flex items-center gap-2 p-1.5 sm:px-2.5 sm:py-1 bg-[#141416] hover:bg-[#1B1B1F] border border-[#1F1F24] rounded-full text-xs text-[#F5F0E8] transition-all cursor-pointer"
              title={activeUser ? `Active Profile: ${activeUser.name}` : 'Login / Switch Friend Profile'}
              id="nav-user-btn"
            >
              {activeUser ? (
                <img
                  src={activeUser.avatarUrl}
                  alt={activeUser.name}
                  className="w-5 h-5 rounded-full object-cover border border-[#D6B56D]/50"
                />
              ) : (
                <User className="w-3.5 h-3.5 text-[#B8B1A5]" />
              )}
              <span className="hidden sm:inline text-xs text-[#B8B1A5] font-sans">
                {activeUser ? activeUser.name.split(' ')[0] : 'The 6'}
              </span>
            </button>

            {/* Mobile Menu Hamburger */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="xl:hidden p-2 rounded-full bg-[#1B1B1F] border border-[#1F1F24] text-[#F5F0E8] cursor-pointer"
            >
              {mobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer / Overlay */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-40 bg-[#0B0B0D]/95 backdrop-blur-2xl flex flex-col pt-24 pb-8 px-6 xl:hidden overflow-y-auto"
          >
            <div className="flex flex-col items-center gap-4 text-center my-auto">
              <div className="text-4xl mb-2">🤲🏻🫶🏻🙏🏻</div>
              <p className="font-serif text-2xl text-[#F5F0E8]">WE WERE HERE.</p>
              <p className="text-xs text-[#B8B1A5] tracking-widest uppercase mb-6 font-sans">
                Six People · Three Years
              </p>

              <div className="grid grid-cols-2 gap-3 w-full max-w-sm">
                {navItems.map((item) => (
                  <button
                    key={item.id}
                    onClick={() => handleNavClick(item.id)}
                    className={`py-3 px-4 rounded-xl border text-sm font-sans tracking-widest transition-all ${
                      activeSection === item.id
                        ? 'bg-[#1B1B1F] border-[#D6B56D] text-[#D6B56D]'
                        : 'bg-[#141416] border-[#1F1F24] text-[#B8B1A5] hover:text-[#F5F0E8]'
                    }`}
                  >
                    {item.label}
                  </button>
                ))}
              </div>

              <div className="flex items-center gap-4 mt-8">
                <button
                  onClick={() => {
                    onOpenUpload();
                    setMobileMenuOpen(false);
                  }}
                  className="px-5 py-2.5 bg-[#D6B56D]/20 border border-[#D6B56D] text-[#D6B56D] rounded-full text-xs font-sans uppercase tracking-widest font-medium"
                >
                  + Add Memory
                </button>
                <button
                  onClick={() => {
                    onStartReel();
                    setMobileMenuOpen(false);
                  }}
                  className="px-5 py-2.5 bg-[#1B1B1F] border border-[#1F1F24] text-[#F5F0E8] rounded-full text-xs font-sans uppercase tracking-widest font-medium"
                >
                  Start Reel 🎬
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Floating Bottom Quick Bar on Mobile */}
      <div className="fixed bottom-4 left-1/2 -translate-x-1/2 z-40 flex xl:hidden items-center gap-3 bg-[#141416]/90 backdrop-blur-xl border border-[#1F1F24] px-4 py-2 rounded-full shadow-2xl">
        <button
          onClick={() => handleNavClick('home')}
          className={`text-xs px-2.5 py-1 rounded-full ${
            activeSection === 'home' ? 'text-[#D6B56D] font-bold' : 'text-[#B8B1A5]'
          }`}
        >
          Home
        </button>
        <button
          onClick={() => handleNavClick('memories')}
          className={`text-xs px-2.5 py-1 rounded-full ${
            activeSection === 'memories' ? 'text-[#D6B56D] font-bold' : 'text-[#B8B1A5]'
          }`}
        >
          Gallery
        </button>
        <button
          onClick={() => handleNavClick('the-six')}
          className={`text-xs px-2.5 py-1 rounded-full ${
            activeSection === 'the-six' ? 'text-[#D6B56D] font-bold' : 'text-[#B8B1A5]'
          }`}
        >
          The Six
        </button>
        <button
          onClick={onOpenChaos}
          className="text-xs px-3 py-1 bg-[#D6B56D]/20 text-[#D6B56D] border border-[#D6B56D]/40 rounded-full font-medium"
        >
          🎲 Chaos
        </button>
      </div>
    </>
  );
};
