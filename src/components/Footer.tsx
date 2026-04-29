export default function Footer() {
  return (
    <footer className="py-12 border-t border-black/5 dark:border-white/5">
      <div className="container mx-auto px-6 text-center">
        <p className="text-sm opacity-40 font-medium tracking-widest uppercase mb-4">
          Built with React & Tailwind CSS
        </p>
        <p className="text-lg font-display font-medium">
          © {new Date().getFullYear()} <span className="text-lavender">Teja Shree</span>. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
