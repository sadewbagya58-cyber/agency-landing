import { Hero } from '../components/Hero';
import { Services } from '../components/Services';
import { Projects } from '../components/Projects';
import { ProcessSection } from '../components/ProcessSection';
import { WhyChooseUs } from '../components/WhyChooseUs';
import { TechStack } from '../components/TechStack';
import { FinalCTA } from '../components/FinalCTA';
import { usePageMeta } from '../hooks/usePageMeta';

export const HomePage = () => {
  usePageMeta({
    title: 'AuraWeb Digital Agency | Digital Product & Software Engineering Agency',
    description:
      'We design and build high-performance websites, custom business applications (ERP, POS, inventory), and scalable SaaS platforms that help ambitious businesses operate smarter and grow faster.',
    path: '/',
  });

  return (
    <>
      <Hero />
      <Services />
      <Projects />
      <ProcessSection />
      <WhyChooseUs />
      <TechStack />
      <FinalCTA />
    </>
  );
};
