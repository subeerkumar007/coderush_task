"use client";

import { useState, lazy, Suspense } from "react";

// Lazy load the success popup for better performance
const SuccessPopup = lazy(() => import("./SuccessPopup"));

export default function RegistrationForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [showSuccess, setShowSuccess] = useState(false);
  const [nameError, setNameError] = useState(false);
  const [emailError, setEmailError] = useState(false);

  const validateEmail = (email: string) => {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setNameError(false);
    setEmailError(false);

    let isValid = true;

    // Empty input check for name
    if (!name.trim()) {
      setNameError(true);
      isValid = false;
    }

    // Email format check
    if (!validateEmail(email)) {
      setEmailError(true);
      isValid = false;
    }

    // Show success message if validation passes
    if (isValid) {
      setShowSuccess(true);
      setName("");
      setEmail("");
    }
  };

  return (
    <>
      <div className="w-full max-w-md bg-white dark:bg-[#1a2332] border border-[#dbdfe6] dark:border-white/10 rounded-xl shadow-xl overflow-hidden p-8">
        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Form Header */}
          <div className="pb-2 border-b border-[#f0f2f5] dark:border-white/5">
            <h2 className="text-xl font-bold">Registration</h2>
            <p className="text-sm text-[#60728a] dark:text-slate-400">
              Claim your spot in the race.
            </p>
          </div>

          {/* Input: Name */}
          <div className="space-y-2">
            <label className="block text-sm font-semibold">Name</label>
            <div className="relative group">
              <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-[#60728a] group-focus-within:text-primary transition-colors">
                person
              </span>
              <input
                className="w-full pl-12 pr-4 py-4 rounded-lg border border-[#dbdfe6] dark:border-white/10 bg-white dark:bg-[#0d1520] focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all placeholder:text-[#60728a]/50"
                placeholder="Enter your full name"
                type="text"
                value={name}
                onChange={e => setName(e.target.value)}
              />
            </div>
            {nameError && (
              <p className="text-[11px] font-medium text-red-500 mt-1 animate-[shake_0.3s_ease-in-out]">
                Please enter your name
              </p>
            )}
          </div>

          {/* Input: Email */}
          <div className="space-y-2">
            <label className="block text-sm font-semibold">Email</label>
            <div className="relative group">
              <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-[#60728a] group-focus-within:text-primary transition-colors">
                mail
              </span>
              <input
                className="w-full pl-12 pr-4 py-4 rounded-lg border border-[#dbdfe6] dark:border-white/10 bg-white dark:bg-[#0d1520] focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all placeholder:text-[#60728a]/50"
                placeholder="Enter your developer email"
                type="email"
                value={email}
                onChange={e => setEmail(e.target.value)}
              />
            </div>
            {emailError && (
              <p className="text-[11px] font-medium text-red-500 mt-1 animate-[shake_0.3s_ease-in-out]">
                Invalid email format
              </p>
            )}
          </div>

          {/* CTA Button */}
          <button
            type="submit"
            className="w-full bg-primary hover:bg-primary/90 text-white font-bold py-4 rounded-lg transition-all flex items-center justify-center gap-2 group"
          >
            <span>Sign Up</span>
            <span className="material-symbols-outlined text-lg group-hover:translate-x-1 transition-transform">
              arrow_forward
            </span>
          </button>

          <p className="text-[10px] text-center text-[#60728a] dark:text-slate-500 uppercase tracking-widest font-bold">
            Limited spots available • Join 2,000+ developers
          </p>
        </form>
      </div>

      {/* Success Popup with Lazy Loading */}
      <Suspense fallback={null}>
        {showSuccess && (
          <SuccessPopup
            show={showSuccess}
            onClose={() => setShowSuccess(false)}
          />
        )}
      </Suspense>
    </>
  );
}
