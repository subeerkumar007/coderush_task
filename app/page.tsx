import Header from "./components/Header";
import Footer from "./components/Footer";
import RegistrationForm from "./components/RegistrationForm";

export default function Home() {
  return (
    <>
      <Header />
      <main className="flex-1 relative overflow-hidden flex flex-col items-center justify-center py-12 px-6">
        {/* Background Decor */}
        <div className="absolute inset-0 grid-pattern pointer-events-none"></div>
        <div className="absolute -top-24 -right-24 w-96 h-96 bg-primary/10 blur-[100px] rounded-full pointer-events-none"></div>
        <div className="absolute -bottom-24 -left-24 w-96 h-96 bg-primary/5 blur-[100px] rounded-full pointer-events-none"></div>

        <div className="max-w-[960px] w-full flex flex-col items-center gap-12 relative z-10">
          {/* Hero Section Header */}
          <div className="text-center space-y-4 max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-bold uppercase tracking-widest mb-2">
              <span className="material-symbols-outlined text-sm">bolt</span>
              Hackathon 2026
            </div>
            <h1 className="text-5xl md:text-7xl font-black tracking-tight leading-[1.1]">
              Join <span className="text-primary">Coderush</span>
            </h1>
            <p className="text-lg md:text-xl text-[#60728a] dark:text-slate-400 font-medium max-w-lg mx-auto leading-relaxed">
              Push your coding limits and win big. Join the ultimate hackathon
              for developers.
            </p>
          </div>

          {/* Registration Form */}
          <RegistrationForm />

          {/* Social Proof / Sponsors */}
          <div className="flex flex-wrap justify-center items-center gap-10 opacity-50 grayscale hover:grayscale-0 transition-all duration-500">
            <div className="flex items-center gap-2">
              <span className="material-symbols-outlined">data_object</span>
              <span className="font-bold text-lg">TechFlow</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="material-symbols-outlined">api</span>
              <span className="font-bold text-lg">Endpoint</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="material-symbols-outlined">cloud</span>
              <span className="font-bold text-lg">Nimbus</span>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
