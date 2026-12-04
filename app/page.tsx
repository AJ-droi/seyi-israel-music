import Hero from "@/components/Hero";
import About from "@/components/About";
import Services from "@/components/Services";
import Vision from "@/components/Vision";
import Mission from "@/components/Mission";
import Values from "@/components/Values";
import PartnersTeaser from "@/components/PartnersTeaser";
import Contact from "@/components/Contact";

export default function Home() {
  return (
    <>
      <Hero />
      <About />
      <Services />
      <Vision />
      <Mission />
      <Values />
      <PartnersTeaser />
      <Contact />
    </>
  );
}
