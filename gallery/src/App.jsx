import { useState, useEffect } from 'react';
import ProfileCard from './components/ProfileCard';

// Profile Avatars
import faisalImg from './assets/profile_faisal.png';
import joshuaImg from './assets/profile_marcus.png';
import marlonImg from './assets/profile_marlon.png';
import reginaImg from './assets/profile_regina.png';
import patrickImg from './assets/profile_patrick.png';
import richmondImg from './assets/profile_solomon.png';

// Team Members Dataset
const teamMembers = [
  {
    id: 'faisal',
    name: 'Mohammed Faisal',
    role: 'Lead Full Stack Engineer',
    photoUrl: faisalImg,
    bio: 'Mohammed crafts sleek digital experiences with modern web tech. He loves React, UI design, and building scalable applications.',
    gitHubLink: 'https://github.com/kingfaisal04',
  },
  {
    id: 'joshua',
    name: 'Joshua Doe',
    role: 'Senior Frontend Engineer',
    photoUrl: joshuaImg,
    bio: 'Joshua is a performance enthusiast who specializes in React and CSS architectures. He loves building fluid animations and accessible UI components.',
    gitHubLink: 'https://github.com/joshuadoe',
  },
  {
    id: 'marlon',
    name: 'Marlon Armah',
    role: 'AI Research Scientist',
    photoUrl: marlonImg,
    bio: 'Marlon focuses on natural language processing and computer vision integrations. He bridges deep learning models with real-time web applications.',
    gitHubLink: 'https://github.com/marlonarmah',
  },
  {
    id: 'regina',
    name: 'Regina Dowuona-Owoh',
    role: 'UI/UX Product Designer',
    photoUrl: reginaImg,
    bio: 'Regina designs elegant user workflows and high-converting interfaces. She brings human-centric visual polish to every project.',
    gitHubLink: 'https://github.com/reginadowuona',
  },
  {
    id: 'patrick',
    name: 'Patrick Annor',
    role: 'DevOps & Cloud Architect',
    photoUrl: patrickImg,
    bio: 'Patrick ensures automated deployment pipelines are fast and reliable. He loves containerization, Kubernetes, and cloud infrastructure.',
    gitHubLink: 'https://github.com/patrickannor',
  },
  {
    id: 'richmond',
    name: 'Richmond Golo',
    role: 'Technical Product Manager',
    photoUrl: richmondImg,
    bio: 'Richmond translates user feedback into actionable features. He collaborates closely with engineers and designers to ship impactful updates.',
    gitHubLink: 'https://github.com/richmondgolo',
  },
];

function App() {
  const [expandedCards, setExpandedCards] = useState({});
  
  // Theme state: default to localStorage preference or system theme
  const [isDark, setIsDark] = useState(() => {
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme) {
      return savedTheme === 'dark';
    }
    return window.matchMedia('(prefers-color-scheme: dark)').matches;
  });

  // Apply manual dark class toggle
  useEffect(() => {
    if (isDark) {
      document.documentElement.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    }
  }, [isDark]);

  const toggleTheme = () => {
    setIsDark((prev) => !prev);
  };

  // Toggle card state
  const handleToggleCard = (id) => {
    setExpandedCards((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  // Calculate live count of expanded cards
  const expandedCount = Object.values(expandedCards).filter(Boolean).length;

  // Reset/Collapse all cards
  const handleCollapseAll = () => {
    setExpandedCards({});
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-800 dark:text-slate-100 py-12 px-4 sm:px-6 lg:px-8 transition-colors duration-300 relative">
      
      {/* Theme Toggle Button (Floating Fixed Top-Right) */}
      <div className="fixed top-6 right-6 md:top-8 md:right-8 z-50">
        <button
          onClick={toggleTheme}
          className="flex items-center justify-center w-11 h-11 rounded-full cursor-pointer bg-white/90 dark:bg-slate-900/90 backdrop-blur-md border border-slate-200/60 dark:border-slate-800/60 shadow-lg hover:shadow-xl hover:scale-105 active:scale-95 transition-all duration-300 text-slate-700 dark:text-slate-300 hover:text-brand-violet dark:hover:text-brand-violet-dark focus:outline-none focus:ring-2 focus:ring-brand-violet dark:focus:ring-brand-violet-dark"
          aria-label="Toggle light and dark mode"
        >
          {isDark ? (
            // Sun Icon for Light Mode
            <svg className="w-5.5 h-5.5 transition-transform duration-500 hover:rotate-45" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364-6.364l-.707.707M6.343 17.657l-.707.707m0-12.728l.707.707m12.728 12.728l.707-.707M12 8a4 4 0 100 8 4 4 0 000-8z" />
            </svg>
          ) : (
            // Moon Icon for Dark Mode
            <svg className="w-5.5 h-5.5 transition-transform duration-500 hover:-rotate-12" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" />
            </svg>
          )}
        </button>
      </div>

      <div className="max-w-6xl mx-auto flex flex-col items-center">
        
        {/* Header Section */}
        <header className="w-full text-center mb-16 flex flex-col items-center">
          <span className="text-xs uppercase tracking-widest font-bold text-brand-violet dark:text-brand-violet-dark mb-3">
            Creative Core
          </span>
          <h1 className="text-4xl sm:text-5xl font-extrabold text-slate-900 dark:text-white tracking-tight mb-4">
            Meet Our Dream Team
          </h1>
          <p className="text-base sm:text-lg text-slate-500 dark:text-slate-400 max-w-xl leading-relaxed">
            Discover the builders, designers, and innovators crafting the future of web experiences.
          </p>
          
          {/* Status Counter & Interactive Controls */}
          <div className="mt-8 flex flex-col sm:flex-row items-center gap-4 bg-white/70 dark:bg-slate-900/60 backdrop-blur-md border border-slate-200/50 dark:border-slate-800/50 rounded-2xl py-3 px-6 shadow-md transition-all duration-300">
            <div className="flex items-center gap-3">
              {/* Animated status ring */}
              <span className="relative flex h-3.5 w-3.5">
                <span className={`animate-ping absolute inline-flex h-full w-full rounded-full opacity-75 ${
                  expandedCount > 0 ? 'bg-emerald-400' : 'bg-brand-violet dark:bg-brand-violet-dark'
                }`} />
                <span className={`relative inline-flex rounded-full h-3.5 w-3.5 ${
                  expandedCount > 0 ? 'bg-emerald-500' : 'bg-brand-violet dark:bg-brand-violet-dark'
                }`} />
              </span>
              <p className="text-sm font-semibold text-slate-700 dark:text-slate-300 select-none">
                Expanded Profiles:{' '}
                <span className="text-base text-brand-violet dark:text-brand-violet-dark font-extrabold">
                  {expandedCount}
                </span>{' '}
                / {teamMembers.length}
              </p>
            </div>
            {expandedCount > 0 && (
              <button
                onClick={handleCollapseAll}
                className="text-xs font-bold text-brand-violet hover:text-brand-violet/85 dark:text-brand-violet-dark dark:hover:text-brand-violet-dark/80 cursor-pointer bg-brand-violet/5 dark:bg-brand-violet-dark/5 hover:bg-brand-violet/10 dark:hover:bg-brand-violet-dark/10 py-1.5 px-3 rounded-lg transition-all duration-200 border border-brand-violet/10 dark:border-brand-violet-dark/10 focus:outline-none focus:ring-2 focus:ring-brand-violet dark:focus:ring-brand-violet-dark"
              >
                Collapse All
              </button>
            )}
          </div>
        </header>

        {/* Gallery Cards Grid */}
        <main className="w-full">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {teamMembers.map((member) => (
              <ProfileCard
                key={member.id}
                name={member.name}
                role={member.role}
                photoUrl={member.photoUrl}
                bio={member.bio}
                gitHubLink={member.gitHubLink}
                isExpanded={!!expandedCards[member.id]}
                onToggle={() => handleToggleCard(member.id)}
              />
            ))}
          </div>
        </main>

        {/* Footer */}
        <footer className="mt-20 text-center text-xs text-slate-400 dark:text-slate-600 select-none border-t border-slate-200/30 dark:border-slate-800/30 pt-8 w-full">
          <p>© {new Date().getFullYear()} Team Card Gallery. Crafted with React, Vite & Tailwind CSS.</p>
        </footer>
      </div>
    </div>
  );
}

export default App;
