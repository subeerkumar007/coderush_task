"use client";

export default function Header() {
  return (
    <header className="w-full border-b border-[#dbdfe6] dark:border-white/10 bg-white/80 dark:bg-background-dark/80 backdrop-blur-md sticky top-0 z-50">
      <div className="max-w-[1200px] mx-auto px-6 h-16 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="text-primary">
            <span className="material-symbols-outlined text-3xl font-bold">
              terminal
            </span>
          </div>
          <h2 className="text-xl font-bold tracking-tight">Coderush</h2>
        </div>
        <nav className="hidden md:flex items-center gap-8">
          <a
            className="text-sm font-medium hover:text-primary transition-colors"
            href="#"
          >
            Challenges
          </a>
          <a
            className="text-sm font-medium hover:text-primary transition-colors"
            href="#"
          >
            Prizes
          </a>
          <a
            className="text-sm font-medium hover:text-primary transition-colors"
            href="#"
          >
            Rules
          </a>
          <a
            className="text-sm font-medium hover:text-primary transition-colors"
            href="#"
          >
            FAQ
          </a>
        </nav>
        <button className="bg-primary text-white px-5 py-2 rounded-lg text-sm font-bold hover:opacity-90 transition-opacity">
          Sign Up
        </button>
      </div>
    </header>
  );
}
