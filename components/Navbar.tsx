export const Navbar = () => {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 glass">
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
        <div className="text-xl font-bold tracking-tighter text-white">
          ESTATE<span className="text-brand-primary">.</span>
        </div>

        <div className="hidden md:flex items-center gap-8 text-sm font-medium text-brand-muted">
          <a
            href="#services"
            className="hover:text-brand-primary transition-colors"
          >
            Services
          </a>
          <a
            href="#work"
            className="hover:text-brand-primary transition-colors"
          >
            Work
          </a>
          <a
            href="#about"
            className="hover:text-brand-primary transition-colors"
          >
            About
          </a>
          <button className="text-white border border-brand-primary/50 px-5 py-2 rounded-full hover:bg-brand-primary hover:text-black transition-all">
            Contact
          </button>
        </div>
      </div>
    </nav>
  );
};
