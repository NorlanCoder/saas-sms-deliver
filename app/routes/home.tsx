import type { Route } from "./+types/home";
import Navbar from "../components/layout/Navbar";
import Hero from "../components/sections/Hero";
import About from "../components/sections/About";
import Features from "../components/sections/Features";
import Testimonial from "../components/sections/Testimonial";
import Integration from "../components/sections/Integration";
import Pricing from "../components/sections/Pricing";
import Resources from "../components/sections/Resources";
import Cta from "../components/sections/Cta";
import Footer from "../components/layout/Footer";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "Helpdesk" },
    { name: "description", content: "Helpdesk description" },
  ];
}

export default function Home() {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <main className="pt-16">
        <Hero />
        <About />
        <Features />
        <Testimonial />
        <Integration />
        <Pricing />
        <Resources />
        <Cta />
      </main>
      <Footer />
    </div>
  );
}
