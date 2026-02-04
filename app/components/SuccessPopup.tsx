"use client";

import { useEffect, useState } from "react";

interface SuccessPopupProps {
  show: boolean;
  onClose: () => void;
}

export default function SuccessPopup({ show, onClose }: SuccessPopupProps) {
  const [isVisible, setIsVisible] = useState(false);
  const [isAnimating, setIsAnimating] = useState(false);

  useEffect(() => {
    if (show) {
      // Trigger mount and animation
      setIsVisible(true);
      setTimeout(() => setIsAnimating(true), 10);

      // Auto close after 5 seconds
      const timer = setTimeout(() => {
        handleClose();
      }, 5000);

      return () => clearTimeout(timer);
    }
  }, [show]);

  const handleClose = () => {
    setIsAnimating(false);
    setTimeout(() => {
      setIsVisible(false);
      onClose();
    }, 300);
  };

  if (!isVisible) return null;

  return (
    <>
      {/* Backdrop */}
      <div
        className={`fixed inset-0 bg-black/50 backdrop-blur-sm z-50 transition-opacity duration-300 ${
          isAnimating ? "opacity-100" : "opacity-0"
        }`}
        onClick={handleClose}
      />

      {/* Popup */}
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 pointer-events-none">
        <div
          className={`bg-white dark:bg-[#1a2332] border border-[#dbdfe6] dark:border-white/10 rounded-2xl shadow-2xl max-w-md w-full p-8 pointer-events-auto transform transition-all duration-300 ${
            isAnimating
              ? "scale-100 opacity-100 translate-y-0"
              : "scale-95 opacity-0 translate-y-4"
          }`}
        >
          {/* Success Icon with Animation */}
          <div className="flex justify-center mb-6">
            <div
              className={`w-20 h-20 rounded-full bg-green-500/10 dark:bg-green-500/20 flex items-center justify-center transform transition-all duration-500 ${
                isAnimating ? "scale-100 rotate-0" : "scale-0 rotate-180"
              }`}
            >
              <span className="material-symbols-outlined text-5xl text-green-600 dark:text-green-400">
                check_circle
              </span>
            </div>
          </div>

          {/* Success Message */}
          <div
            className={`text-center space-y-3 transition-all duration-500 delay-100 ${
              isAnimating
                ? "opacity-100 translate-y-0"
                : "opacity-0 translate-y-4"
            }`}
          >
            <h3 className="text-2xl font-bold text-[#111418] dark:text-white">
              Welcome to Coderush! 🎉
            </h3>
            <p className="text-[#60728a] dark:text-slate-400 leading-relaxed">
              You've successfully registered for the ultimate hackathon. Check
              your inbox for confirmation and next steps.
            </p>
          </div>

          {/* Action Buttons */}
          <div
            className={`mt-8 flex gap-3 transition-all duration-500 delay-200 ${
              isAnimating
                ? "opacity-100 translate-y-0"
                : "opacity-0 translate-y-4"
            }`}
          >
            <button
              onClick={handleClose}
              className="flex-1 px-6 py-3 bg-primary hover:bg-primary/90 text-white font-bold rounded-lg transition-all transform hover:scale-105 active:scale-95"
            >
              Got it!
            </button>
            <button
              onClick={handleClose}
              className="px-6 py-3 border-2 border-[#dbdfe6] dark:border-white/10 hover:bg-[#f0f2f5] dark:hover:bg-white/5 rounded-lg transition-all font-medium"
            >
              Close
            </button>
          </div>

          {/* Progress Bar */}
          <div className="mt-6 h-1 bg-[#f0f2f5] dark:bg-white/5 rounded-full overflow-hidden">
            <div
              className={`h-full bg-primary transition-all ease-linear ${
                isAnimating ? "w-0" : "w-full"
              }`}
              style={{
                width: isAnimating ? "0%" : "100%",
                transitionDuration: "5000ms",
              }}
            />
          </div>
        </div>
      </div>
    </>
  );
}
