import Hero from "@/components/Hero";
import About from "@/components/About";
import Work from "@/components/Work";
import Socials from "@/components/Socials";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import Banner from "@/components/Banner";
import StructuredData from "@/components/StructuredData";

export default function Home() {
  return (
    <main
      id="content"
      className="mx-auto w-full max-w-7xl px-5 py-3 sm:px-6 lg:px-8"
    >
      <StructuredData />
      <Banner />
      <Hero />

      <div className="section-divider" aria-hidden="true" />
      <About />

      <div className="section-divider" aria-hidden="true" />
      <Work />

      <div className="section-divider" aria-hidden="true" />
      <Socials />

      <div className="section-divider" aria-hidden="true" />
      <Contact />

      <Footer />
    </main>
  );
}
