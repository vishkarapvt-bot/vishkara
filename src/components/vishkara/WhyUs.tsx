import { Check } from "lucide-react";

const reasons = [
  "Fresher-focused guidance",
  "Affordable pricing",
  "Personalized support",
  "Modern portfolio solutions",
  "Practical interview preparation",
  "Career-oriented mentorship",
  "Industry-ready approach",
];

export function WhyUs() {
  return (
    <section id="why" className="relative py-24 px-5">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-14">
          <span className="text-xs tracking-[0.3em] text-gradient-bronze uppercase font-medium">Why Choose Us</span>
          <h2 className="mt-4 text-3xl md:text-5xl font-bold">
            Built for Your <span className="text-gradient-purple">Success</span>
          </h2>
        </div>
        <div className="glass-card rounded-3xl p-8 md:p-12">
          <div className="grid sm:grid-cols-2 gap-4">
            {reasons.map((r) => (
              <div key={r} className="flex items-center gap-4 p-4 rounded-xl hover:bg-primary/10 transition-colors">
                <div className="w-10 h-10 rounded-full flex items-center justify-center shrink-0"
                  style={{ background: "var(--gradient-bronze)", boxShadow: "var(--shadow-bronze)" }}>
                  <Check size={18} className="text-background" strokeWidth={3} />
                </div>
                <span className="text-foreground font-medium">{r}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
