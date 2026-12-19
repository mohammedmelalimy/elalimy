import type { Metadata } from 'next';

export const metadata: Metadata = { alternates: { canonical: '/' } };
import HeroSection from '../components/home/hero-section';
import SelectedWork from '../components/home/selected-work';
import ContactCTA from '../components/home/contact-cta';
import EngineeringProjects from '@/components/projects/engineering-projects';
import AboutPreview from '../components/home/about-preview';

const page = () => {
  return (
    <div>
      <HeroSection />
      <AboutPreview />
      <EngineeringProjects home />
      <SelectedWork />
      <ContactCTA />
    </div>
  );
}

export default page
