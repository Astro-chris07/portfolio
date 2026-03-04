import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import About from '@/components/About';
import Skills from '@/components/Skills';
import Experience from '@/components/Experience';
import Projects from '@/components/Projects';
import Certifications from '@/components/Certifications';
import Contact from '@/components/Contact';
import Footer from '@/components/Footer';
import ParticleWrapper from '@/components/ParticleWrapper';
import ScrollPatternManager from '@/components/ScrollPatternManager';

export default function Home() {
  const sections = [
    <Hero />,
    <About />,
    <Skills />,
    <Experience />,
    <Projects />,
    <Certifications />,
    <Contact />
  ];

  return (
    <>
      <ParticleWrapper />
      <Navbar />
      <main>
        <ScrollPatternManager sections={sections} />
      </main>
      <Footer />
    </>
  );
}
