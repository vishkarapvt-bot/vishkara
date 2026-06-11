import { Sparkles, Target, Users } from "lucide-react";

export function About() {
  return (
    <section id="about" className="relative py-24 px-5">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-14">
          <span className="text-xs tracking-[0.3em] text-gradient-bronze uppercase font-medium">About Vishkara</span>
          <h2 className="mt-4 text-3xl md:text-5xl font-bold">
            Building <span className="text-gradient-purple">Industry-Ready</span> Talent
          </h2>
        </div>
        <div className="grid md:grid-cols-2 gap-10 items-center">
          <div className="space-y-5 text-muted-foreground leading-relaxed">
            <p className="text-lg">
              Vishkara is a premium career support and skill development platform built for students and freshers stepping into the professional world.
            </p>
            <p>
              We empower the next generation with personalized mentorship, modern personal branding, hands-on skill training, and end-to-end job support — everything you need to transform raw potential into a career-ready professional.
            </p>
            <p>
              From your first resume to your dream interview, we walk with you every step of the way.
            </p>
          </div>
          <div className="grid gap-4">
            {[
              { icon: Target, title: "Mission", text: "Bridge the gap between education and employment." },
              { icon: Users, title: "Who We Serve", text: "Students, freshers, and early-career professionals." },
              { icon: Sparkles, title: "Approach", text: "Personalized, practical, and outcome-driven mentorship." },
            ].map(({ icon: Icon, title, text }) => (
              <div key={title} className="glass-card glass-card-hover rounded-2xl p-5 flex gap-4">
                <div className="shrink-0 w-12 h-12 rounded-xl bg-primary/20 flex items-center justify-center ring-1 ring-primary/40">
                  <Icon size={22} className="text-accent" />
                </div>
                <div>
                  <h3 className="font-semibold text-foreground">{title}</h3>
                  <p className="text-sm text-muted-foreground mt-1">{text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
