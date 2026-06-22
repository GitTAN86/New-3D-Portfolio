import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { FadeIn } from '../components/FadeIn';
import { LiveProjectButton } from '../components/LiveProjectButton';
import type { ProjectData } from '../data/portfolioData';

interface ProjectCardProps {
  project: ProjectData;
  index: number;
  totalCards: number;
}

const ProjectCard: React.FC<ProjectCardProps & { scrollProgress: any }> = ({ project, index, totalCards, scrollProgress }) => {
  // Calculate scale based on container scroll progress
  // Card starts scaling down after it sticks. 
  // We approximate its stick point as index / totalCards.
  const startProgress = index / totalCards;
  const targetScale = 1 - (totalCards - 1 - index) * 0.03;
  const scale = useTransform(scrollProgress, [startProgress, 1], [1, targetScale]);

  return (
    <motion.div
      className="sticky w-full h-[80vh] sm:h-[85vh] rounded-[40px] sm:rounded-[50px] md:rounded-[60px] border-2 border-[#D7E2EA] bg-[#0C0C0C] p-4 sm:p-6 md:p-8 flex flex-col gap-6 md:gap-8 shadow-[0_-10px_40px_rgba(0,0,0,0.5)] select-none"
      style={{
        scale,
        top: `calc(5vh + ${index * 30}px)`,
        zIndex: index + 1,
      }}
    >
      {/* Card Header Row */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 w-full border-b border-[#D7E2EA]/10 pb-4">
        <div className="flex items-center gap-4 sm:gap-6">
          <span
            className="font-black text-[#D7E2EA] leading-none"
            style={{ fontSize: 'clamp(2rem, 6vw, 80px)' }}
          >
            {project.num}
          </span>
          <div className="flex flex-col items-start leading-tight">
            <span className="text-[#D7E2EA] font-light uppercase tracking-wider text-xs sm:text-sm opacity-50">
              {project.category}
            </span>
            <h3 className="text-[#D7E2EA] font-medium uppercase tracking-wide text-lg sm:text-xl md:text-2xl">
              {project.name}
            </h3>
          </div>
        </div>
        <LiveProjectButton />
      </div>

      {/* Card Image Grid */}
      <div className="grid grid-cols-10 gap-3 sm:gap-4 md:gap-6 w-full flex-grow min-h-0 items-stretch">
        {/* Left Column (40% width) - 2 Stacked Images */}
        <div className="col-span-4 flex flex-col gap-3 sm:gap-4 md:gap-6 min-h-0">
          <img
            src={project.images.col1_1}
            alt="Project visual detail upper"
            className="w-full flex-1 min-h-0 object-cover rounded-[30px] sm:rounded-[40px] md:rounded-[50px] border border-[#D7E2EA]/10"
            loading="lazy"
          />
          <img
            src={project.images.col1_2}
            alt="Project visual detail lower"
            className="w-full flex-1 min-h-0 object-cover rounded-[30px] sm:rounded-[40px] md:rounded-[50px] border border-[#D7E2EA]/10"
            loading="lazy"
          />
        </div>

        {/* Right Column (60% width) - 1 Tall Image */}
        <div className="col-span-6 flex flex-col min-h-0">
          <img
            src={project.images.col2}
            alt="Project hero showcase"
            className="w-full flex-1 min-h-0 object-cover rounded-[30px] sm:rounded-[40px] md:rounded-[50px] border border-[#D7E2EA]/10"
            loading="lazy"
          />
        </div>
      </div>
    </motion.div>
  );
};

interface ProjectsSectionProps {
  projects: ProjectData[];
}

export const ProjectsSection: React.FC<ProjectsSectionProps> = ({ projects }) => {
  const containerRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end end'],
  });

  return (
    <section
      id="projects"
      className="bg-[#0C0C0C] text-[#D7E2EA] rounded-t-[40px] sm:rounded-t-[50px] md:rounded-t-[60px] -mt-10 sm:-mt-12 md:-mt-14 relative z-10 px-5 sm:px-8 md:px-10 pt-20 pb-32"
    >
      <div className="w-full max-w-5xl mx-auto flex flex-col gap-16 md:gap-24">
        {/* Title */}
        <FadeIn delay={0} y={40} className="w-full text-center">
          <h2
            className="hero-heading font-black uppercase text-center"
            style={{ fontSize: 'clamp(3rem, 12vw, 160px)' }}
          >
            Project
          </h2>
        </FadeIn>

        {/* Sticky Stacking Cards Container */}
        <div ref={containerRef} className="flex flex-col gap-[60vh] w-full pb-[10vh]">
          {projects.map((project, idx) => (
            <ProjectCard
              key={project.num}
              project={project}
              index={idx}
              totalCards={projects.length}
              scrollProgress={scrollYProgress}
            />
          ))}
        </div>
      </div>
    </section>
  );
};
