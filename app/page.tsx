import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Experience from "@/components/Experience";
import Services from "@/components/Services";
import Skills from "@/components/Skills";
import ClientStories from "@/components/ClientStories";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import BackToTop from "@/components/BackToTop";
import Projects from "@/components/Projects";

export default function Home() {
  return (
    <main>
      {/* <Navbar /> */}
      <Hero />
      <Services />
      <About />
      <Experience />
      <Skills />
      <Projects />
      <ClientStories />
      <Contact />
      <Footer />
      <BackToTop />
    </main>
  );
}
