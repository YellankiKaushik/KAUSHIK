import { useEffect } from "react";
import HeroSection from "@/components/HeroSection";
import ExperienceSection from "@/components/ExperienceSection";
import CommunitySection from "@/components/CommunitySection";
import EducationSection from "@/components/EducationSection";
import ProjectsSection from "@/components/ProjectsSection";
import CertificationsSection from "@/components/CertificationsSection";
import SkillsSection from "@/components/SkillsSection";
import AchievementsSection from "@/components/AchievementsSection";
import { setPageSeo } from "@/utils/seo";
import WritingSection from "@/components/WritingSection";
import { publicProfile } from "@/data/publicProfile";
import { eventSectionTitle } from "@/data/eventTypes";

const Index = () => {
  useEffect(() => {
    setPageSeo(
      publicProfile.homepageTitle,
      publicProfile.description
    );
  }, []);

  useEffect(() => {
    const targets = document.querySelectorAll(
      "main > section:not(#home) .section-title, " +
      "main > section .record-card, #projects .project-feature"
    );
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        entry.target.setAttribute("data-revealed", "");
        observer.unobserve(entry.target);
      }
    }, { rootMargin: "0px 0px -32px 0px", threshold: 0.08 });

    targets.forEach(target => observer.observe(target));
    return () => {
      observer.disconnect();
      targets.forEach(target => target.removeAttribute("data-revealed"));
    };
  }, []);

  return <>
    <section id="home" data-route-heading tabIndex={-1} aria-label="Introduction"><HeroSection /></section>
    <section id="experience" tabIndex={-1} aria-label="Experience"><ExperienceSection /></section>
    <section id="skills" tabIndex={-1} aria-labelledby="skills-title"><SkillsSection /></section>
    <section id="projects" tabIndex={-1} aria-label="Selected work"><ProjectsSection /></section>
    <section id="community" tabIndex={-1} aria-label={eventSectionTitle}><CommunitySection /></section>
    <section id="education" tabIndex={-1} aria-label="Education"><EducationSection /></section>
    <section id="certifications" tabIndex={-1} aria-label="Certifications"><CertificationsSection /></section>
    <section id="achievements" tabIndex={-1} aria-label="Achievements"><AchievementsSection /></section>
    <section id="writing" tabIndex={-1} aria-labelledby="writing-title"><WritingSection /></section>
  </>;
};

export default Index;
