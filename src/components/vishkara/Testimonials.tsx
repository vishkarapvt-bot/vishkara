import { Quote, Star } from "lucide-react";

const testimonials = [
  { name: "Priya Sharma", role: "Software Engineer @ TCS", text: "Vishkara transformed my resume and built me a portfolio that landed 3 interviews in a week. Absolutely worth it!", initial: "P" },
  { name: "Arjun Mehta", role: "Data Analyst Fresher", text: "Their interview prep is brutally honest and incredibly effective. I cleared my first interview thanks to them.", initial: "A" },
  { name: "Sneha Patel", role: "Marketing Associate", text: "The LinkedIn optimization brought me 5x more recruiter messages. The team genuinely cares about your growth.", initial: "S" },
  { name: "Rahul Verma", role: "Web Developer", text: "From zero to a stunning portfolio website — Vishkara delivered beyond expectations. Highly recommend!", initial: "R" },
];

export function Testimonials() {
  return (
    <section className="relative py-24 px-5">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-14">
          <span className="text-xs tracking-[0.3em] text-gradient-bronze uppercase font-medium">Testimonials</span>
          <h2 className="mt-4 text-3xl md:text-5xl font-bold">
            Loved by <span className="text-gradient-purple">Students</span>
          </h2>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {testimonials.map((t) => (
            <div key={t.name} className="glass-card glass-card-hover rounded-2xl p-6 relative">
              <Quote className="absolute top-4 right-4 text-primary/30" size={32} />
              <div className="flex gap-1 mb-4">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={14} className="fill-accent text-accent" />
                ))}
              </div>
              <p className="text-sm text-muted-foreground leading-relaxed mb-6">"{t.text}"</p>
              <div className="flex items-center gap-3">
                <div className="w-11 h-11 rounded-full flex items-center justify-center font-bold text-primary-foreground font-display"
                  style={{ background: "var(--gradient-purple)", boxShadow: "var(--shadow-glow)" }}>
                  {t.initial}
                </div>
                <div>
                  <div className="font-semibold text-sm text-foreground">{t.name}</div>
                  <div className="text-xs text-muted-foreground">{t.role}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
