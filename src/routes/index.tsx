import { createFileRoute } from "@tanstack/react-router";
import { Nav } from "@/components/vishkara/Nav";
import { Hero } from "@/components/vishkara/Hero";
import { About } from "@/components/vishkara/About";
import { Services } from "@/components/vishkara/Services";
import { WhyUs } from "@/components/vishkara/WhyUs";
import { Testimonials } from "@/components/vishkara/Testimonials";
import { Portfolio } from "@/components/vishkara/Portfolio";
import { Faq } from "@/components/vishkara/Faq";
import { Contact } from "@/components/vishkara/Contact";
import { Footer } from "@/components/vishkara/Footer";
import { Toaster } from "@/components/ui/sonner";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Vishkara — Your Job, Our Responsibility" },
      { name: "description", content: "Premium career support for students and freshers — resumes, portfolios, interview prep, LinkedIn optimization and job placement." },
      { property: "og:title", content: "Vishkara — Your Job, Our Responsibility" },
      { property: "og:description", content: "Premium career support for students and freshers — resumes, portfolios, interview prep, LinkedIn optimization and job placement." },
      { property: "og:url", content: "/" },
      { property: "og:type", content: "website" },
    ],
    links: [
      { rel: "canonical", href: "/" },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      { rel: "stylesheet", href: "https://fonts.googleapis.com/css2?family=Sora:wght@500;600;700;800&family=Manrope:wght@300;400;500;600&display=swap" },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <main className="relative">
      <Nav />
      <Hero />
      <About />
      <Services />
      <WhyUs />
      <Testimonials />
      <Portfolio />
      <Faq />
      <Contact />
      <Footer />
      <Toaster />
    </main>
  );
}
