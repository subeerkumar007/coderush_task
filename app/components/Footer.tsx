export default function Footer() {
  return (
    <footer className="w-full py-8 border-t border-[#dbdfe6] dark:border-white/10">
      <div className="max-w-[1200px] mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-4">
        <p className="text-sm text-[#60728a] dark:text-slate-400">
          © 2026 Coderush. All rights reserved.
        </p>
        <div className="flex gap-6">
          <a
            className="text-xs font-bold uppercase tracking-wider hover:text-primary"
            href="#"
          >
            Privacy
          </a>
          <a
            className="text-xs font-bold uppercase tracking-wider hover:text-primary"
            href="#"
          >
            Terms
          </a>
          <a
            className="text-xs font-bold uppercase tracking-wider hover:text-primary"
            href="#"
          >
            Press Kit
          </a>
        </div>
      </div>
    </footer>
  );
}
