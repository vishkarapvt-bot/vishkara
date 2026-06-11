import { useState } from "react";
import { MessageCircle, Mail, Facebook, Send } from "lucide-react";
import { toast } from "sonner";

export function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name.trim() || !form.email.trim() || !form.message.trim()) {
      toast.error("Please fill all fields");
      return;
    }
    const text = `Hi Vishkara! I'm ${form.name} (${form.email}).%0A${encodeURIComponent(form.message)}`;
    window.open(`https://wa.me/918536016355?text=${text}`, "_blank");
    toast.success("Opening WhatsApp...");
    setForm({ name: "", email: "", message: "" });
  };

  return (
    <section id="contact" className="relative py-24 px-5">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-14">
          <span className="text-xs tracking-[0.3em] text-gradient-bronze uppercase font-medium">Contact</span>
          <h2 className="mt-4 text-3xl md:text-5xl font-bold">
            Let's Build Your <span className="text-gradient-purple">Career</span>
          </h2>
        </div>
        <div className="grid lg:grid-cols-2 gap-6">
          <div className="space-y-4">
            <a href="https://wa.me/918536016355" target="_blank" rel="noopener noreferrer"
              className="glass-card glass-card-hover rounded-2xl p-5 flex items-center gap-4 group">
              <div className="w-12 h-12 rounded-xl flex items-center justify-center shrink-0"
                style={{ background: "linear-gradient(135deg, #25D366, #128C7E)" }}>
                <MessageCircle size={22} className="text-white" />
              </div>
              <div className="flex-1">
                <div className="text-xs text-muted-foreground uppercase tracking-wider">WhatsApp</div>
                <div className="font-semibold text-foreground">+91 85360 16355</div>
              </div>
            </a>
            <a href="mailto:vishkarar.pvt@gmail.com"
              className="glass-card glass-card-hover rounded-2xl p-5 flex items-center gap-4 group">
              <div className="w-12 h-12 rounded-xl flex items-center justify-center shrink-0"
                style={{ background: "var(--gradient-purple)", boxShadow: "var(--shadow-glow)" }}>
                <Mail size={22} className="text-primary-foreground" />
              </div>
              <div className="flex-1">
                <div className="text-xs text-muted-foreground uppercase tracking-wider">Email</div>
                <div className="font-semibold text-foreground break-all">vishkarar.pvt@gmail.com</div>
              </div>
            </a>
            <a href="https://facebook.com/vishkaraedu" target="_blank" rel="noopener noreferrer"
              className="glass-card glass-card-hover rounded-2xl p-5 flex items-center gap-4 group">
              <div className="w-12 h-12 rounded-xl flex items-center justify-center shrink-0"
                style={{ background: "linear-gradient(135deg, #1877F2, #0d5fc7)" }}>
                <Facebook size={22} className="text-white" />
              </div>
              <div className="flex-1">
                <div className="text-xs text-muted-foreground uppercase tracking-wider">Facebook</div>
                <div className="font-semibold text-foreground">Vishkara Edu</div>
              </div>
            </a>
          </div>

          <form onSubmit={onSubmit} className="glass-card rounded-2xl p-6 md:p-8 space-y-4">
            <div>
              <label className="text-xs uppercase tracking-wider text-muted-foreground">Name</label>
              <input
                type="text"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                maxLength={100}
                className="mt-1.5 w-full bg-input/40 border border-border rounded-xl px-4 py-3 text-foreground placeholder:text-muted-foreground/60 focus:outline-none focus:ring-2 focus:ring-primary/50 transition"
                placeholder="Your full name"
              />
            </div>
            <div>
              <label className="text-xs uppercase tracking-wider text-muted-foreground">Email</label>
              <input
                type="email"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                maxLength={255}
                className="mt-1.5 w-full bg-input/40 border border-border rounded-xl px-4 py-3 text-foreground placeholder:text-muted-foreground/60 focus:outline-none focus:ring-2 focus:ring-primary/50 transition"
                placeholder="you@example.com"
              />
            </div>
            <div>
              <label className="text-xs uppercase tracking-wider text-muted-foreground">Message</label>
              <textarea
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                maxLength={1000}
                rows={5}
                className="mt-1.5 w-full bg-input/40 border border-border rounded-xl px-4 py-3 text-foreground placeholder:text-muted-foreground/60 focus:outline-none focus:ring-2 focus:ring-primary/50 transition resize-none"
                placeholder="How can we help you?"
              />
            </div>
            <button type="submit" className="btn-glow w-full px-6 py-3.5 rounded-xl font-medium text-primary-foreground inline-flex items-center justify-center gap-2">
              Send via WhatsApp <Send size={16} />
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
