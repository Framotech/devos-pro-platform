import HeroSection from '@/components/sections/HeroSection';
import AboutSection from '@/components/sections/AboutSection';
import SkillsExperienceSection from '@/components/sections/SkillsExperienceSection';
import HomeFeatured from '@/components/sections/HomeFeatured';
import HomeEvents from '@/components/sections/HomeEvents';
import TestimonialsSection from '@/components/sections/TestimonialsSection';

export default function Home() {
  return (
    <>
      <HeroSection />
      <AboutSection />
      <SkillsExperienceSection />
      <HomeFeatured />
      <HomeEvents />
      <TestimonialsSection />
    </>
  );
}
