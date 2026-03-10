import { useLocation } from "react-router-dom";
import { useEffect } from "react";

const NotFound = () => {
  const location = useLocation();

  useEffect(() => {
    // Only log the detailed path in development to avoid leaking sensitive data (like tokens or PII) in production logs
    if (import.meta.env.DEV) {
      console.error(
        "404 Error: User attempted to access non-existent route:",
        location.pathname,
      );
    } else {
      console.error("404 Error: Page not found");
    }
  }, [location.pathname]);

  return (
    <div className="min-h-screen flex items-center justify-center bg-background">
      <div className="text-center p-8 glass-card rounded-[2.5rem] border-white/10">
        <h1 className="text-6xl font-black mb-4 text-primary neon-text">404</h1>
        <p className="text-xl text-white/60 mb-8 font-bold uppercase tracking-widest">Mission Objective Not Found</p>
        <a 
          href="/" 
          className="inline-block px-8 py-4 bg-primary text-white font-black rounded-2xl neon-glow hover:bg-primary/90 transition-all active:scale-95"
        >
          RETURN TO BASE
        </a>
      </div>
    </div>
  );
};

export default NotFound;