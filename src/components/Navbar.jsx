import { useEffect, useState } from "react";

const navItems = [
  { label: "Home", to: "#home" },
  { label: "About", to: "#about" },
  { label: "Experience", to: "#experience" },
  { label: "Skills", to: "#skills" },
  { label: "Projects", to: "#projects" },
  { label: "Education", to: "#education" },
  { label: "Contact", to: "#contact" },
];

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [active, setActive] = useState("#home");

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 20);

      const y = window.scrollY + 140;

      for (let i = navItems.length - 1; i >= 0; i--) {
        const sectionId = navItems[i].to.replace("#", "");
        const section = document.getElementById(sectionId);

        if (section && section.offsetTop <= y) {
          setActive(navItems[i].to);
          break;
        }
      }
    };

    window.addEventListener("scroll", onScroll);
    onScroll();

    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleNav = (e, hash) => {
    e.preventDefault();
    setMobileOpen(false);

    const sectionId = hash.replace("#", "");
    const section = document.getElementById(sectionId);

    if (section) {
      section.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-slate-950/80 backdrop-blur-xl border-b border-white/10 shadow-xl"
          : "bg-transparent"
      }`}
    >
      <nav className="max-w-7xl mx-auto flex items-center justify-between px-6 md:px-12 py-4">
        <a
          href="#home"
          onClick={(e) => handleNav(e, "#home")}
          className="font-bold text-lg tracking-tight"
        >
          <span className="bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
            E.
          </span>
          <span className="text-white"> T.</span>
        </a>

        <ul className="hidden md:flex items-center gap-8">
          {navItems.map((item) => {
            const isActive = active === item.to;

            return (
              <li key={item.to}>
                <a
                  href={item.to}
                  onClick={(e) => handleNav(e, item.to)}
                  className={`text-sm transition-colors relative after:content-[''] after:absolute after:left-0 after:-bottom-1 after:h-px after:bg-blue-400 after:transition-all ${
                    isActive
                      ? "text-white after:w-full"
                      : "text-slate-400 hover:text-white after:w-0 hover:after:w-full"
                  }`}
                >
                  {item.label}
                </a>
              </li>
            );
          })}
        </ul>

        <a
          href="#contact"
          onClick={(e) => handleNav(e, "#contact")}
          className="hidden md:inline-flex rounded-xl border border-blue-500/40 px-4 py-2 text-sm font-medium text-blue-400 hover:bg-blue-500/10 transition"
        >
          Let's talk
        </a>

        <button
          className="md:hidden text-white"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Menu"
        >
          <div className="space-y-1.5">
            <span className="block h-0.5 w-6 bg-white" />
            <span className="block h-0.5 w-6 bg-white" />
          </div>
        </button>
      </nav>

      {mobileOpen && (
        <div className="md:hidden bg-slate-950/95 backdrop-blur-xl border-t border-white/10">
          <ul className="flex flex-col px-6 py-4 gap-4">
            {navItems.map((item) => (
              <li key={item.to}>
                <a
                  href={item.to}
                  onClick={(e) => handleNav(e, item.to)}
                  className={`text-sm ${
                    active === item.to
                      ? "text-white"
                      : "text-slate-400 hover:text-white"
                  }`}
                >
                  {item.label}
                </a>
              </li>
            ))}

            <li>
              <a
                href="#contact"
                onClick={(e) => handleNav(e, "#contact")}
                className="inline-flex rounded-xl border border-blue-500/40 px-4 py-2 text-sm font-medium text-blue-400 hover:bg-blue-500/10 transition"
              >
                Let's talk
              </a>
            </li>
          </ul>
        </div>
      )}
    </header>
  );
};

export default Navbar;