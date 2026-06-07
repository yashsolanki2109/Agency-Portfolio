import Hero from '@/components/Hero';
import TechStack from '@/components/TechStack';
import Services from '@/components/Services';
import Portfolio from '@/components/Portfolio';
import Process from '@/components/Process';
import Testimonials from '@/components/Testimonials';
import Contact from '@/components/Contact';

export default function Home() {
  return (
    <main>
      <Hero />
      <TechStack />
      <Services />
      <Portfolio />
      <Process />
      <Testimonials />
      <Contact />
    </main>
  );
}
