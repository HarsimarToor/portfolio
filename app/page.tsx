import Loader from '@/components/Loader';
import Nav from '@/components/Nav';
import Hero from '@/components/Hero';
import { About, Experience, Highlights, Paths, Skills, Work } from '@/components/Sections';
import Wins from '@/components/Wins';
import Contact from '@/components/Contact';

export default function Home() {
  return (
    <>
      <Loader />
      <Nav />
      <main>
        <Hero />
        <Highlights />
        <Paths />
        <About />
        <Work />
        <Experience />
        <Wins />
        <Skills />
        <Contact />
      </main>
    </>
  );
}
