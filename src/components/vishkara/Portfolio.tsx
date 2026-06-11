import { FileText, Globe, Linkedin, Sparkles } from "lucide-react";

const items = [
  { icon: FileText, title: "Resume Samples", tag: "ATS-Optimized", desc: "Recruiter-approved resume templates tailored to your industry." },
  { icon: Globe, title: "Portfolio Websites", tag: "Custom Built", desc: "Stunning developer & designer portfolios that convert visitors." },
  { icon: Linkedin, title: "LinkedIn Profiles", tag: "Recruiter Magnet", desc: "Optimized profiles ranking high in recruiter searches." },
  { icon: Sparkles, title: "Personal Branding", tag: "Premium", desc: "Cohesive brand identity across all your professional channels." },
];

export function Portfolio() {
  return (
    <section id="portfolio" className="relative py-24 px-5">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-14">
          <span className="text-xs tracking-[0.3em] text-gradient-bronze uppercase font-medium">Our Work</span>
          <h2 className="mt-4 text-3xl md:text-5xl font-bold">
            Portfolio & <span className="text-gradient-purple">Sample Work</span>
          </h2>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {items.map(({ icon: Icon, title, tag, desc }) => (
            <div key={title} className="glass-card glass-card-hover rounded-2xl overflow-hidden group">
              <div className="aspect-[4/3] relative flex items-center justify-center overflow-hidden"
                style={{ background: "linear-gradient(135deg, oklch(0.30 0.18 295 / 0.6), oklch(0.20 0.10 160 / 0.4))" }}>
                <div className="absolute inset-0 grid-bg opacity-50" />
                <Icon size={64} className="relative text-accent/80 group-hover:scale-110 transition-transform duration-500" />
                <span className="absolute top-3 right-3 text-[10px] tracking-wider px-2.5 py-1 rounded-full bg-background/60 backdrop-blur text-accent font-medium uppercase">
                  {tag}
                </span>
              </div>
              <div className="p-5">
                <h3 className="font-semibold text-foreground">{title}</h3>
                <p className="text-sm text-muted-foreground mt-1.5">{desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
