import logo from "@/assets/vishkara-logo.jpg.asset.json";
import { MessageCircle, Mail, Facebook } from "lucide-react";

export function Footer() {
  return (
    <footer className="relative pt-16 pb-8 px-5 border-t border-border/50 mt-12">
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-3 gap-10 mb-10">
          <div>
            <div className="flex items-center gap-3">
              <img src={logo.url} alt="Vishkara" className="h-12 w-12 rounded-lg object-cover ring-1 ring-primary/40" />
              <span className="font-display font-bold text-xl tracking-wider text-gradient-bronze">VISHKARA</span>
            </div>
            <p className="mt-4 text-sm text-muted-foreground leading-relaxed max-w-xs">
              Your career, our responsibility. Premium support for students and freshers ready to launch.
            </p>
          </div>
          <div>
            <h4 className="text-sm font-semibold text-foreground uppercase tracking-wider mb-4">Quick Links</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              {[
                ["About", "#about"], ["Services", "#services"], ["Why Us", "#why"],
                ["Portfolio", "#portfolio"], ["FAQ", "#faq"], ["Contact", "#contact"],
              ].map(([l, h]) => (
                <li key={h}><a href={h} className="hover:text-accent transition-colors">{l}</a></li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className="text-sm font-semibold text-foreground uppercase tracking-wider mb-4">Connect</h4>
            <div className="flex gap-3">
              <a href="https://wa.me/918536016355" target="_blank" rel="noopener noreferrer"
                className="w-11 h-11 rounded-xl glass flex items-center justify-center hover:bg-primary/20 transition" aria-label="WhatsApp">
                <MessageCircle size={18} className="text-accent" />
              </a>
              <a href="mailto:vishkarar.pvt@gmail.com"
                className="w-11 h-11 rounded-xl glass flex items-center justify-center hover:bg-primary/20 transition" aria-label="Email">
                <Mail size={18} className="text-accent" />
              </a>
              <a href="https://facebook.com/vishkaraedu" target="_blank" rel="noopener noreferrer"
                className="w-11 h-11 rounded-xl glass flex items-center justify-center hover:bg-primary/20 transition" aria-label="Facebook">
                <Facebook size={18} className="text-accent" />
              </a>
            </div>
            <p className="mt-4 text-sm text-muted-foreground">+91 85360 16355</p>
            <p className="text-sm text-muted-foreground">vishkarar.pvt@gmail.com</p>
          </div>
        </div>
        <div className="pt-6 border-t border-border/50 text-center text-xs text-muted-foreground">
          © {new Date().getFullYear()} Vishkara. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
