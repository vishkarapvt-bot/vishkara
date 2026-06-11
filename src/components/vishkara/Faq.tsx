import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";

const faqs = [
  { q: "Do you create ATS-friendly resumes?", a: "Yes. Every resume we craft is fully ATS-optimized with the right formatting, keywords, and structure to pass automated screening systems and reach human recruiters." },
  { q: "Do you provide interview preparation?", a: "Absolutely. We offer mock interviews, role-specific question banks, behavioral coaching, and real-time feedback to ensure you walk in confident and prepared." },
  { q: "Can you build portfolio websites?", a: "Yes. We design and develop modern, responsive portfolio websites tailored to your domain — from developers and designers to marketers and analysts." },
  { q: "What type of job support do you provide?", a: "End-to-end support: identifying openings, application strategy, referrals, interview rounds, salary negotiation, and onboarding guidance." },
  { q: "How long does resume creation take?", a: "Typically 2–4 business days from our initial discovery call, including a round of revisions to ensure it perfectly represents you." },
];

export function Faq() {
  return (
    <section id="faq" className="relative py-24 px-5">
      <div className="max-w-3xl mx-auto">
        <div className="text-center mb-14">
          <span className="text-xs tracking-[0.3em] text-gradient-bronze uppercase font-medium">FAQ</span>
          <h2 className="mt-4 text-3xl md:text-5xl font-bold">
            Frequently Asked <span className="text-gradient-purple">Questions</span>
          </h2>
        </div>
        <Accordion type="single" collapsible className="space-y-3">
          {faqs.map((f, i) => (
            <AccordionItem key={i} value={`item-${i}`} className="glass-card rounded-xl border-0 px-5">
              <AccordionTrigger className="text-left font-medium hover:no-underline py-5">{f.q}</AccordionTrigger>
              <AccordionContent className="text-muted-foreground pb-5">{f.a}</AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
}
