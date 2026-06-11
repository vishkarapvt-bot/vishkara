import { GraduationCap, FileText, Globe, MessageSquare, Briefcase, Linkedin } from "lucide-react";

const services = [
  { icon: GraduationCap, title: "Training & Certification", desc: "Hands-on industry-aligned training programs with recognized certifications." },
  { icon: FileText, title: "Resume Building & Marketing", desc: "ATS-friendly, recruiter-ready resumes that get you noticed and shortlisted." },
  { icon: Globe, title: "Website & Portfolio Building", desc: "Stunning personal portfolio websites that showcase your skills professionally." },
  { icon: MessageSquare, title: "Interview Support", desc: "Mock interviews, expert feedback, and proven strategies to crack any round." },
  { icon: Briefcase, title: "Job Support", desc: "End-to-end job placement assistance — from openings to onboarding." },
  { icon: Linkedin, title: "LinkedIn Optimization", desc: "Magnetic LinkedIn profiles that attract recruiters and opportunities." },
];

export function Services() {
  return (
    <section id="services" className="relative py-24 px-5">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-14">
          <span className="text-xs tracking-[0.3em] text-gradient-bronze uppercase font-medium">Our Services</span>
          <h2 className="mt-4 text-3xl md:text-5xl font-bold">
            Everything You Need to <span className="text-gradient-purple">Launch</span>
          </h2>
          <p className="mt-4 text-muted-foreground max-w-2xl mx-auto">
            Premium career services crafted for ambitious students and freshers.
          </p>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {services.map(({ icon: Icon, title, desc }) => (
            <div key={title} className="glass-card glass-card-hover rounded-2xl p-7 group relative overflow-hidden">
              <div className="absolute -top-20 -right-20 w-40 h-40 bg-primary/20 rounded-full blur-3xl group-hover:bg-primary/40 transition-colors" />
              <div className="relative">
                <div className="w-14 h-14 rounded-xl flex items-center justify-center mb-5"
                  style={{ background: "var(--gradient-purple)", boxShadow: "var(--shadow-glow)" }}>
                  <Icon size={26} className="text-primary-foreground" />
                </div>
                <h3 className="text-xl font-semibold text-foreground">{title}</h3>
                <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
