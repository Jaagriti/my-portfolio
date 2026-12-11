import React, { useState, useEffect, useRef } from 'react';

const DATA = {
  achievements: [
    { id: 1, title: 'Top Performer 2023', image: 'https://images.unsplash.com/photo-1523240715630-9918c1c46e72?w=800&q=80', description: 'Recognized for outstanding contribution to enterprise modernization projects.' },
    { id: 2, title: 'AI Innovation Award', image: 'https://images.unsplash.com/photo-1485827404703-89b55fcc595e?w=800&q=80', description: 'Awarded for developing a multi-agent orchestration system.' },
    { id: 3, title: 'Certified Cloud Architect', image: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=800&q=80', description: 'Achieved professional certification in AWS Cloud Architecture.' },
  ],
  skills: [
    { id: 4, title: 'React & Frontend', image: 'https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=800&q=80', description: 'Expertise in building modern, responsive UIs with React and Tailwind.' },
    { id: 5, title: 'Agentic AI', image: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?w=800&q=80', description: 'Building autonomous agents using AutoGen and MCP servers.' },
    { id: 6, title: 'Backend Systems', image: 'https://images.unsplash.com/photo-1558494949-ef010cbdcc51?w=800&q=80', description: 'Scalable backend development with Java, Spring, and Python.' },
    { id: 7, title: 'Cloud & DevOps', image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&q=80', description: 'Deploying and managing applications on AWS and Azure.' },
  ],
  projects: [
    { id: 8, title: 'COBOL Modernizer', image: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=800&q=80', description: 'AI-powered platform for transforming legacy COBOL to modern Java.' },
    { id: 9, title: 'AI Documentation Bot', image: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=800&q=80', description: 'Automated documentation generator using LLMs and RAG.' },
    { id: 10, title: 'Enterprise Dashboard', image: 'https://images.unsplash.com/photo-1551288049-bbbda5366392?w=800&q=80', description: 'Real-time analytics dashboard for monitoring system performance.' },
  ],
  certificates: [
    { id: 11, title: 'AWS Solutions Architect', image: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=800&q=80', description: 'Professional certification for designing distributed systems on AWS.' },
    { id: 12, title: 'Full Stack Developer', image: 'https://images.unsplash.com/photo-1515879218367-8466d910aaa4?w=800&q=80', description: 'Comprehensive certification covering modern web technologies.' },
  ]
};

const FirstScreen = ({ onStart }) => {
  return (
    <div className="fixed inset-0 bg-black flex flex-col items-center justify-center z-50 overflow-hidden px-4">
      {/* Ambient floating particles */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none" aria-hidden="true">
        {[...Array(15)].map((_, i) => (
          <div
            key={i}
            className="absolute rounded-full bg-red-500/10 animate-float"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              width: `${Math.random() * 4 + 2}px`,
              height: `${Math.random() * 4 + 2}px`,
              animationDelay: `${Math.random() * 8}s`,
              animationDuration: `${8 + Math.random() * 6}s`,
            }}
          />
        ))}
      </div>

      {/* Main content container */}
      <div className="relative z-10 flex flex-col items-center justify-center flex-1">
        {/* Title with subtle animation */}
        <div className="mb-10 text-center animate-fade-in-up" style={{ animationDelay: '0.3s' }}>
          <h1 className="text-red-600 text-3xl sm:text-4xl md:text-5xl font-black tracking-tight uppercase">
            JAAGRITI BISHT
          </h1>
          <p className="mt-2 text-gray-400 text-sm sm:text-base md:text-lg">
            Designing, Developing & Delivering Software that matters.
          </p>
          
        </div>

        {/* Image container - merged with black background */}
        <div className="relative group">
          {/* Clean image frame - no borders, merged with background */}
          <div 
            className="relative w-72 sm:w-70 md:w-96 rounded-xl overflow-hidden shadow-3xl"
            style={{ 
              boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.8)',
            }}
          >
            {/* Image without water effect */}
            <img 
              src="/me-black.png" 
              alt="Jaagriti Bisht" 
              className="w-full h-full object-contain transition-all duration-500 group-hover:scale-105"
            />
            
            {/* Subtle vignette overlay */}
            <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-black/60 pointer-events-none" />
          </div>
        </div>

        {/* Play button */}
        <div className="mt-10 z-20 animate-fade-in-up" style={{ animationDelay: '0.8s' }}>
          <button
            onClick={onStart}
            className="relative px-10 py-2 bg-gradient-to-r from-red-600 to-red-700 hover:from-red-700 hover:to-red-800 text-white font-bold text-lg rounded-full shadow-2xl transform hover:scale-105 active:scale-95 transition-all duration-300 flex items-center gap-4 tracking-wide border border-red-500/30 overflow-hidden group"
            style={{ 
              boxShadow: '0 10px 30px -10px rgba(0, 0, 0, 0.5)',
            }}
          >
            {/* Button shimmer background */}
            <div 
              className="absolute inset-0 bg-gradient-to-r from-red-400/20 via-transparent to-red-400/20 animate-shimmer"
            />
            
            {/* Play icon with pulse */}
            <span className="relative text-xl flex items-center justify-center w-10 h-8 rounded-full bg-white/10 animate-pulse-icon">
              ▶
            </span>
            
            <span className="relative">Play</span>
            
            {/* Arrow indicator */}
            <span className="relative text-xl animate-bounce-subtle">→</span>
            
            {/* Click ripple effect */}
            <div className="absolute inset-0 bg-white/20 rounded-full transform scale-0 group-active:scale-100 group-active:opacity-0 transition-transform duration-300 transition-opacity duration-300" />
          </button>
          
       
        </div>
      </div>

      {/* Custom styles */}
      <style dangerouslySetInnerHTML={{ __html: `
        @keyframes float {
          0%, 100% { transform: translateY(0) translateX(0) scale(1); opacity: 0.1; }
          25% { transform: translateY(-20px) translateX(10px) scale(1.2); opacity: 0.3; }
          50% { transform: translateY(-40px) translateX(-5px) scale(0.8); opacity: 0.2; }
          75% { transform: translateY(-20px) translateX(-10px) scale(1.1); opacity: 0.3; }
        }
        
        @keyframes fade-in-up {
          from { opacity: 0; transform: translateY(30px); }
          to { opacity: 1; transform: translateY(0); }
        }
        
        @keyframes shimmer {
          0% { transform: translateX(-100%); }
          100% { transform: translateX(100%); }
        }
        
        @keyframes pulse-icon {
          0%, 100% { transform: scale(1); box-shadow: 0 0 0 0 rgba(255,255,255,0.3); }
          50% { transform: scale(1.05); box-shadow: 0 0 20px 5px rgba(255,255,255,0.2); }
        }
        
        @keyframes bounce-subtle {
          0%, 100% { transform: translateX(0); }
          50% { transform: translateX(4px); }
        }
        
        @keyframes fade-in {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        
        .animate-float { animation: float ease-in-out infinite; }
        .animate-fade-in-up { animation: fade-in-up 0.8s forwards ease-out; opacity: 0; }
        .animate-shimmer { animation: shimmer 2s ease-in-out infinite; }
        .animate-pulse-icon { animation: pulse-icon 2s ease-in-out infinite; }
        .animate-bounce-subtle { animation: bounce-subtle 1.5s ease-in-out infinite; }
        .animate-fade-in { animation: fade-in 0.6s forwards ease-out; opacity: 0; }
        
        /* Reduced motion support */
        @media (prefers-reduced-motion: reduce) {
          .animate-float,
          .animate-shimmer,
          .animate-pulse-icon,
          .animate-bounce-subtle {
            animation: none !important;
          }
          .animate-fade-in-up,
          .animate-fade-in {
            animation: none !important;
            opacity: 1 !important;
            transform: none !important;
          }
        }
      `}} />
    </div>
  );
};

const LoadingScreen = ({ onComplete }) => {
  useEffect(() => {
    // Play Netflix TUDUM sound using local asset
    try {
      const audio = new Audio('/jingle-netflix.mp3');
      audio.volume = 0.8;
      audio.play().catch(e => {
        console.log("Audio autoplay blocked or failed:", e);
      });
    } catch (err) {
      console.log("Audio init error:", err);
    }
    
    const timer = setTimeout(() => {
      onComplete();
    }, 3800);
    return () => clearTimeout(timer);
  }, [onComplete]);

  return (
    <div className="fixed inset-0 bg-black flex items-center justify-center z-50 overflow-hidden px-4">
      <h1 className="text-red-600 text-4xl sm:text-6xl md:text-8xl font-black tracking-tight text-center animate-netflix-logo whitespace-nowrap">
        JAAGRITI BISHT
      </h1>
      <style dangerouslySetInnerHTML={{ __html: `
        @keyframes netflix-logo {
          0% { transform: scale(0.6); opacity: 0; letter-spacing: -10px; }
          30% { transform: scale(1.05); opacity: 1; letter-spacing: 2px; }
          75% { transform: scale(1); opacity: 1; }
          100% { transform: scale(1.25); opacity: 0; }
        }
        .animate-netflix-logo {
          animation: netflix-logo 3.8s forwards cubic-bezier(0.16, 1, 0.3, 1);
        }
      `}} />
    </div>
  );
};

const WhosWatching = ({ onSelect }) => {
  const [loadingProfile, setLoadingProfile] = useState(null);
  const profiles = [
    { name: 'Recruiter', color: 'bg-blue-600', icon: '💼' },
    { name: 'Fellow Developer', color: 'bg-red-600', icon: '💻' },
    { name: 'Curious Visitor', color: 'bg-green-600', icon: '👤' },
  ];

  const handleSelect = (profile) => {
    setLoadingProfile(profile);
    setTimeout(() => {
      onSelect(profile);
    }, 1000);
  };

  if (loadingProfile) {
    return (
      <div className="min-h-screen bg-black flex items-center justify-center">
        <div className="w-20 h-20 border-4 border-red-600 border-t-transparent rounded-full animate-spin"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-black flex flex-col items-center justify-center text-white animate-fade-in">
      <h1 className="text-3xl md:text-5xl mb-12 font-medium">Who's watching?</h1>
      <div className="flex flex-wrap justify-center gap-10 md:gap-10">
        {profiles.map((profile) => 
        (
          <div 
            key={profile.name}
            onClick={() => onSelect(profile)}
            className="group cursor-pointer flex flex-col items-center"
          >
            <div className={`w-32 h-32 md:w-40 md:h-40 rounded-md ${profile.color} flex items-center justify-center text-6xl group-hover:border-4 border-white transition-all duration-200`}>
              {profile.icon}
            </div>
            <span className="mt-4 text-gray-400 group-hover:text-white text-lg md:text-xl transition-colors">
              {profile.name}
            </span>
          </div>
        ))}
      </div>
   
    </div>
  );
};

const Reveal = ({ children, className }) => {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={`transition-all duration-700 ease-out ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'} ${className || ''}`}
    >
      {children}
    </div>
  );
};

const Carousel = ({ title, items, onSelect }) => {
  const scrollRef = useRef(null);

  const scroll = (direction) => {
    if (scrollRef.current) {
      const { scrollLeft, clientWidth } = scrollRef.current;
      const scrollTo = direction === 'left' ? scrollLeft - clientWidth : scrollLeft + clientWidth;
      scrollRef.current.scrollTo({ left: scrollTo, behavior: 'smooth' });
    }
  };

  return (
    <div className="mb-12 relative group">
      <h2 className="text-xl md:text-2xl font-bold mb-4 px-4 md:px-12 text-white">{title}</h2>
      
      <div className="relative">
        <button 
          onClick={() => scroll('left')}
          className="absolute left-0 top-0 bottom-0 w-12 bg-black/50 z-10 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center text-white text-3xl"
        >
          ‹
        </button>
        
        <div 
          ref={scrollRef}
          className="flex gap-2 overflow-x-auto no-scrollbar px-4 md:px-12 pb-4"
        >
          {items.map((item) => (
            <div 
              key={item.id}
              onClick={() => onSelect(item)}
              className="flex-none w-48 md:w-64 aspect-video bg-zinc-900 rounded-sm overflow-hidden cursor-pointer hover:scale-110 transition-transform duration-300 relative group/item"
            >
              <img src={item.image} alt={item.title} className="w-full h-full object-cover" />
              <div className="absolute inset-0 bg-black/40 opacity-0 group-hover/item:opacity-100 transition-opacity flex items-end p-2">
                <span className="text-white text-sm font-bold">{item.title}</span>
              </div>
            </div>
          ))}
        </div>

        <button 
          onClick={() => scroll('right')}
          className="absolute right-0 top-0 bottom-0 w-12 bg-black/50 z-10 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center text-white text-3xl"
        >
          ›
        </button>
      </div>
    </div>
  );
};

const MainPage = ({ profile }) => {
  const [selectedItem, setSelectedItem] = useState(null);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 0);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="min-h-screen bg-zinc-950 text-white font-sans">
      {/* Navbar */}
      <nav className={`fixed top-0 w-full z-40 transition-colors duration-500 px-4 md:px-12 py-4 flex items-center justify-between ${isScrolled ? 'bg-black' : 'bg-gradient-to-b from-black/80 to-transparent'}`}>
        <div className="flex items-center gap-8">
          <h1 className="text-red-600 text-2xl md:text-3xl font-black tracking-tighter">JAAGRITI</h1>
          <div className="hidden md:flex gap-5 text-sm font-medium">
            <a href="#" className="hover:text-gray-300 transition">Home</a>
            <a href="#" className="hover:text-gray-300 transition">Projects</a>
            <a href="#" className="hover:text-gray-300 transition">Skills</a>
            <a href="#" className="hover:text-gray-300 transition">Certificates</a>
          </div>
        </div>
        <div className="flex items-center gap-4">
          {/* <span className="hidden md:inline text-sm">Search</span>
          <div className={`w-8 h-8 rounded ${profile.color} flex items-center justify-center text-xs`}>
            {profile.icon}
          </div> */}
        </div>
      </nav>

      {/* Hero Section - About Me on left, full portrait on right with black background */}
      <div className="relative min-h-[100vh] w-full overflow-hidden bg-black">
        {/* Left: About Me content with black background */}
        <div className="absolute left-0 top-0 bottom-0 w-1/2 lg:w-1/2 bg-black">
          <div className="relative z-10 px-6 md:px-20 py-20 max-w-2xl mx-auto flex flex-col justify-center h-full">
            <div className="inline-flex items-center gap-2 self-start bg-red-600/20 border border-red-600/40 text-red-500 font-semibold px-3 py-2 rounded text-xs uppercase tracking-widest backdrop-blur-sm">
              <span>★</span> Building Intelligent Solutions • Engineering what's next
            </div>
            
            <h2 className="text-4xl md:text-6xl font-black tracking-tight text-white leading-tight mt-4">
              About Me
            </h2>

            <p className="text-base md:text-lg text-gray-300 leading-relaxed font-light mt-6">
              Full Stack Developer with <strong className="text-white font-semibold">7+ years of experience</strong> building enterprise applications, AI workflows, and multi-agent orchestration systems. Specialize in accelerating legacy transformation and building modern AI-driven engineering systems.
            </p>

            <div className="flex flex-wrap gap-4 pt-8">
              {/* <button className="px-8 py-3  bg-zinc-800 text-black font-bold rounded flex items-center gap-2 hover:bg-gray-200 transition shadow-lg">
                <span>▶</span> Explore Work
              </button> */}
              <button className="px-8 py-3 bg-zinc-800 text-white font-bold rounded flex items-center gap-2 hover:bg-zinc-700 transition border border-zinc-700">
                <svg aria-hidden="true" className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                  <path d="m7 10 5 5 5-5" />
                  <path d="M12 15V3" />
                </svg>
                Download My Resume
              </button>
            </div>
          </div>
        </div>

        {/* Right: Full portrait covering entire right side - no frame */}
        <div className="absolute right-0 top-0 bottom-0 w-1/2 lg:w-1/2">
          <img 
            src="/me.png" 
            alt="Jaagriti Bisht" 
            className="absolute inset-0 w-full h-90 object-contain object-center"
          />
          {/* Left-edge fade to merge portrait into black background */}
          <div className="absolute inset-y-0 left-0 w-1/6 bg-gradient-to-r from-black via-transparent to-transparent pointer-events-none" />
        </div>
      </div>

      {/* Carousels - revealed on scroll */}
      <div className="relative z-20 mt-20 md:mt-32">
        <Reveal className="mb-12">
          <Carousel title="My Achievements" items={DATA.achievements} onSelect={setSelectedItem} />
        </Reveal>
        <Reveal className="mb-12">
          <Carousel title="My Skills" items={DATA.skills} onSelect={setSelectedItem} />
        </Reveal>
        <Reveal className="mb-12">
          <Carousel title="My Projects" items={DATA.projects} onSelect={setSelectedItem} />
        </Reveal>
        <Reveal className="mb-12">
          <Carousel title="My Certificates" items={DATA.certificates} onSelect={setSelectedItem} />
        </Reveal>
      </div>

      {/* Detail View */}
      {selectedItem && (
        <div className="px-4 md:px-12 py-12 bg-zinc-900/50 border-t border-zinc-800 animate-fade-in">
          <div className="flex flex-col md:flex-row gap-8">
            <div className="w-full md:w-1/3 aspect-video rounded-lg overflow-hidden">
              <img src={selectedItem.image} alt={selectedItem.title} className="w-full h-full object-cover" />
            </div>
            <div className="flex-1">
              <h3 className="text-3xl font-bold mb-4">{selectedItem.title}</h3>
              <p className="text-xl text-gray-300 leading-relaxed">
                {selectedItem.description}
              </p>
              <button 
                onClick={() => setSelectedItem(null)}
                className="mt-8 text-gray-400 hover:text-white transition"
              >
                Close Details ✕
              </button>
            </div>
          </div>
        </div>
      )}

      <footer className="px-4 md:px-12 py-20 text-gray-500 text-sm text-center">
        <div className="flex justify-center gap-8 mb-8 text-2xl">
          <a href="#" className="hover:text-white transition">LinkedIn</a>
          <a href="#" className="hover:text-white transition">GitHub</a>
          <a href="#" className="hover:text-white transition">Email</a>
        </div>
        <p>© 2026 Jaagriti Bisht — AI-Driven Engineering Portfolio</p>
      </footer>

      <style dangerouslySetInnerHTML={{ __html: `
        .no-scrollbar::-webkit-scrollbar { display: none; }
        .no-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }
        @keyframes fade-in {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fade-in { animation: fade-in 0.5s forwards ease-out; }
      `}} />
    </div>
  );
};

export default function PortfolioApp() {
  const [view, setView] = useState('welcome');
  const [selectedProfile, setSelectedProfile] = useState(null);

  if (view === 'welcome') {
    return <FirstScreen onStart={() => setView('loading')} />;
  }

  if (view === 'loading') {
    return <LoadingScreen onComplete={() => setView('profiles')} />;
  }

  if (view === 'profiles') {
    return <WhosWatching onSelect={(profile) => {
      setSelectedProfile(profile);
      setView('home');
    }} />;
  }

  return <MainPage profile={selectedProfile} />;
}

