import logo from "@/assets/vishkara-logo.jpg.asset.json";
import { ArrowRight, MessageCircle } from "lucide-react";

export function Hero() {
  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden pt-24 pb-16">
      <div className="absolute inset-0 grid-bg" />
      {/* Floating particles */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(20)].map((_, i) => (
          <div
            key={i}
            className="absolute rounded-full animate-float"
            style={{
              left: `${(i * 53) % 100}%`,
              top: `${(i * 37) % 100}%`,
              width: `${4 + (i % 4) * 2}px`,
              height: `${4 + (i % 4) * 2}px`,
              background: i % 3 === 0 ? "oklch(0.65 0.13 55 / 0.6)" : "oklch(0.65 0.25 295 / 0.5)",
              boxShadow: "0 0 12px currentColor",
              animationDelay: `${i * 0.3}s`,
              animationDuration: `${5 + (i % 5)}s`,
            }}
          />
        ))}
      </div>
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[600px] h-[600px] rounded-full bg-primary/30 blur-[120px] animate-pulse-glow" />

      <div className="relative max-w-5xl mx-auto px-5 text-center">
        <div className="inline-flex flex-col items-center gap-5 mb-8 animate-fade-up">
          <div className="relative">
            <div className="absolute inset-0 rounded-2xl bg-primary/40 blur-2xl animate-pulse-glow" />
            <img src={logo.url} alt="Vishkara" className="relative h-28 w-28 md:h-36 md:w-36 rounded-2xl object-cover ring-2 ring-primary/50 shadow-2xl" />
          </div>
          <span className="text-xs tracking-[0.4em] text-gradient-bronze font-medium uppercase">Career Growth · Job Support</span>
        </div>
        <h1 className="text-4xl md:text-7xl font-bold font-display leading-[1.05] animate-fade-up" style={{ animationDelay: "0.1s" }}>
          <span className="text-foreground">YOUR JOB,</span>
          <br />
          <span className="text-gradient-purple">OUR RESPONSIBILITY</span>
        </h1>
        <p className="mt-6 text-base md:text-xl text-muted-foreground max-w-2xl mx-auto animate-fade-up" style={{ animationDelay: "0.2s" }}>
          Helping students and freshers build resumes, portfolios, skills, and confidence for their dream careers.
        </p>
        <div className="mt-10 flex flex-col sm:flex-row gap-4 justify-center animate-fade-up" style={{ animationDelay: "0.3s" }}>
          <a href="#services" className="btn-glow px-7 py-3.5 rounded-full font-medium text-primary-foreground inline-flex items-center justify-center gap-2 group">
            Explore Services
            <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
          </a>
          <a
            href="https://wa.me/918536016355"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-bronze px-7 py-3.5 rounded-full font-medium inline-flex items-center justify-center gap-2"
          >
            <MessageCircle size={18} />
            Contact on WhatsApp
          </a>
        </div>

        <div className="mt-16 grid grid-cols-3 gap-4 max-w-2xl mx-auto animate-fade-up" style={{ animationDelay: "0.4s" }}>
          {[
            { v: "500+", l: "Students Helped" },
            { v: "95%", l: "Success Rate" },
            { v: "24/7", l: "Support" },
          ].map((s) => (
            <div key={s.l} className="glass-card rounded-2xl p-4 md:p-5">
              <div className="text-2xl md:text-3xl font-bold text-gradient-bronze font-display">{s.v}</div>
              <div className="text-xs md:text-sm text-muted-foreground mt-1">{s.l}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
