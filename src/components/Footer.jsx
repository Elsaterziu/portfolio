const Footer = () => {
  return (
    <footer className="border-t border-white/10 bg-slate-950 py-8 px-6 text-white">
      <div className="max-w-7xl mx-auto flex items-center justify-center text-center text-sm text-slate-400">
        <p>
          © {new Date().getFullYear()} Elsa Terziu. Built with React & Tailwind.
        </p>
      </div>
    </footer>
  );
};

export default Footer;