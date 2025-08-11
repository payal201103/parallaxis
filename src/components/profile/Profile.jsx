import { useState } from 'react';
import { AnimatePresence } from 'framer-motion';
import { DotGridLoader } from './DotGrid';
import { BackgroundElements } from './BackgroundElements';
import { ProfileHero } from './Hero';
import { ProblemSolutionSection } from './PSSection';
import { ServicesSection } from './ServicesSection';
import { FinalCTASection } from './CTA';

export const Profile = (props) => {
  const [isLoading, setIsLoading] = useState(true);

  const profileData = {
    name: props.name || 'John Doe',
    title: props.title || 'Building Tomorrow\'s Digital Solutions',
    jobTitle: props.jobTitle || 'Full Stack Developer',
    description: props.description || 'Passionate developer creating amazing digital experiences with modern technologies.',
    email: props.email || 'john@example.com',
    phone: props.phone || '+1 (555) 123-4567',
    photo: props.photo || '/placeholder-profile.jpg',
    bio: props.bio || 'Passionate developer creating amazing digital experiences with modern technologies.',
    subTitles: props.subTitles || [],
    problems: props.problems || [],
    solutions: props.solutions || [],
    services: props.services || [],
    stats: props.stats || [], // Add stats support
    socialLinks: {
      linkedin: props.socialLinks?.linkedin || '#',
      github: props.socialLinks?.github || '#',
      twitter: props.socialLinks?.twitter || '#',
      website: props.socialLinks?.website || '#',
      whatsapp: props.socialLinks?.whatsapp || '8320508269',
      phone: props.socialLinks?.phone || '#',
      email: props.socialLinks?.email || '#',
      calendy: props.socialLinks?.calendy || '', // Add calendly support
    },
  };

  const photoAlt = `${profileData.name} Profile Photo`;

  const handleLoadingComplete = () => {
    setIsLoading(false);
  };

  return (
    <div className="profile-container relative min-h-screen bg-black/90 text-white overflow-hidden mt-16 lg:mt-24">
      <AnimatePresence mode="wait">
        {isLoading ? (
          <DotGridLoader
            key="loader"
            onComplete={handleLoadingComplete}
            companyLogo={props.companyLogo}
          />
        ) : (
          <div key="content" className="relative z-10">
            {/* <BackgroundElements /> */}

            <div className="scroll-progress fixed top-0 left-0 w-full h-0.5 bg-gradient-to-r from-white/50 to-white/80 z-50 origin-left scale-x-0 transition-transform duration-100" />

            <main className="relative z-10">
              <ProfileHero profileData={profileData} photoAlt={photoAlt} />
              <ProblemSolutionSection profileData={profileData} />
              <ServicesSection profileData={profileData} />
              <FinalCTASection
                email={profileData.email}
                calendlyUrl={profileData.socialLinks.calendy}
              />
            </main>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};