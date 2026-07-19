
/**
 * Reusable ProfileCard component.
 * Displays brief information (avatar, name, role) and expands to show
 * extra details (bio, GitHub link) upon click.
 */
function ProfileCard({ name, role, photoUrl, bio, gitHubLink, isExpanded, onToggle }) {
  return (
    <div
      onClick={onToggle}
      className={`group relative flex flex-col items-center text-center p-6 rounded-2xl cursor-pointer select-none transition-all duration-300 border bg-white/80 dark:bg-slate-900/80 border-slate-200/50 dark:border-slate-800/50 hover:border-brand-violet/30 dark:hover:border-brand-violet-dark/30 hover:shadow-2xl hover:shadow-brand-violet-glow/10 dark:hover:shadow-brand-violet-dark-glow/10 hover:-translate-y-1.5 focus-within:ring-2 focus-within:ring-brand-violet dark:focus-within:ring-brand-violet-dark focus-within:outline-none ${
        isExpanded
          ? 'shadow-xl shadow-brand-violet-glow/5 dark:shadow-brand-violet-dark-glow/5 border-brand-violet/40 dark:border-brand-violet-dark/40 ring-1 ring-brand-violet/40 dark:ring-brand-violet-dark/40'
          : 'shadow-md shadow-slate-100/50 dark:shadow-slate-950/20'
      }`}
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onToggle();
        }
      }}
      aria-expanded={isExpanded}
      role="button"
    >
      {/* Decorative gradient blur in background of the card */}
      <div className={`absolute -top-16 -left-16 w-32 h-32 rounded-full bg-brand-violet dark:bg-brand-violet-dark opacity-10 blur-2xl group-hover:opacity-20 transition-opacity duration-300 ${isExpanded ? 'opacity-25' : ''}`} />
      
      {/* Profile Photo with Glow Ring */}
      <div className="relative mb-5">
        <div className={`absolute inset-0 rounded-full bg-gradient-to-tr from-brand-violet to-fuchsia-500 blur-sm opacity-30 group-hover:opacity-60 transition-opacity duration-300 ${isExpanded ? 'opacity-80 scale-105' : ''}`} />
        <img
          src={photoUrl}
          alt={`Portrait of ${name}`}
          className="relative w-28 h-28 rounded-full object-cover border-4 border-white dark:border-slate-950 shadow-lg transition-transform duration-300 group-hover:scale-105"
        />
      </div>

      {/* Name */}
      <h3 className="text-xl font-bold text-slate-800 dark:text-slate-100 transition-colors duration-300">
        {name}
      </h3>

      {/* Role Pill */}
      <span className="mt-2 px-3 py-1 bg-brand-violet/10 dark:bg-brand-violet-dark/10 text-brand-violet dark:text-brand-violet-dark text-[10px] font-bold rounded-full uppercase tracking-wider transition-colors duration-300">
        {role}
      </span>

      {/* Chevron Expand Indicator */}
      <div className="mt-4 flex items-center justify-center w-8 h-8 rounded-full bg-slate-50 dark:bg-slate-800/50 group-hover:bg-brand-violet/5 dark:group-hover:bg-brand-violet-dark/5 transition-colors duration-300">
        <svg
          className={`w-4 h-4 text-slate-400 dark:text-slate-500 transition-transform duration-300 ease-out ${
            isExpanded ? 'rotate-180 text-brand-violet dark:text-brand-violet-dark' : ''
          }`}
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M19 9l-7 7-7-7" />
        </svg>
      </div>

      {/* Expandable Section with smooth CSS Grid height transition */}
      <div
        className={`grid transition-all duration-300 ease-in-out w-full ${
          isExpanded ? 'grid-rows-[1fr] opacity-100 mt-4' : 'grid-rows-[0fr] opacity-0'
        }`}
      >
        <div className="overflow-hidden">
          <div className="border-t border-slate-100 dark:border-slate-800/80 pt-4 mt-1 flex flex-col items-center">
            <p className="text-sm text-slate-600 dark:text-slate-400 mb-4 leading-relaxed max-w-[250px]">
              {bio}
            </p>
            <a
              href={gitHubLink}
              target="_blank"
              rel="noopener noreferrer"
              onClick={(e) => {
                e.stopPropagation(); // Avoid triggering card toggle when clicking the link
              }}
              className="inline-flex items-center gap-2 px-4 py-2 bg-slate-900 hover:bg-slate-800 dark:bg-slate-100 dark:hover:bg-slate-200 text-white dark:text-slate-900 text-xs font-semibold rounded-xl transition-all duration-200 shadow-md hover:shadow-lg focus:outline-none focus:ring-2 focus:ring-slate-900 dark:focus:ring-slate-100 focus:ring-offset-2 dark:focus:ring-offset-slate-900"
            >
              {/* GitHub SVG Icon */}
              <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
              </svg>
              GitHub Profile
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ProfileCard;
