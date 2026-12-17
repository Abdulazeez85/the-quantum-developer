
import { connection } from "next/server";

import { HeroSection } from "@/components/public/sections/hero-section";
import { AboutSection } from "@/components/public/sections/about-section";
import { ServicesSection } from "@/components/public/sections/services-section";
import { FeaturedProjectsSection } from "@/components/public/sections/featured-projects-section";
import { SkillsSection } from "@/components/public/sections/skills-section";
import { ContactSection } from "@/components/public/sections/contact-section";

import {
  getActiveServices,
  getFeaturedSkills,
  getPublicProfile,
} from "@/lib/public-site/service";

import { getFeaturedProjects } from "@/lib/projects/service";

export const instant = false;

export default async function HomePage() {
  await connection();

  const [profile, services, projects, skills] = await Promise.all([
    getPublicProfile(),
    getActiveServices(),
    getFeaturedProjects(3),
    getFeaturedSkills(),
  ]);

  const name = profile?.name ?? "The Quantum Developer";
  const headline =
    profile?.headline ??
    "Full-Stack Software Engineer building modern digital solutions.";
  const bio =
    profile?.bio ??
    "I build modern websites, web applications, APIs, and business-focused digital solutions that help businesses grow.";

  return (
    <>
      <HeroSection
        name={name}
        headline={headline}
        bio={bio}
        resumeUrl={profile?.resumeUrl ?? null}
      />

      <AboutSection
        name={name}
        bio={bio}
        location={profile?.location ?? null}
      />

      <ServicesSection services={services} />

      <FeaturedProjectsSection projects={projects} />

      <SkillsSection skills={skills} />

      <ContactSection
        email={profile?.email ?? null}
        location={profile?.location ?? null}
        socialLinks={profile?.socialLinks ?? []}
      />
    </>
  );
}
