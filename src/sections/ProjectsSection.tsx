import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { LiveProjectButton } from '../components/LiveProjectButton';
import { FadeIn } from '../components/FadeIn';

interface ProjectData {
  num: string;
  name: string;
  category: string;
  col1Image1: string;
  col1Image2: string;
  col2Image: string;
}

const PROJECTS: ProjectData[] = [
  {
    num: "01",
    name: "Nextlevel Studio",
    category: "Client",
    col1Image1: "https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260412_055344_5eff02e0-87a5-41ce-b64f-eb08da8f33db.png&w=1280&q=85",
    col1Image2: "https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260412_055431_11d841fd-8b41-46a5-82e4-b04f2407a7d8.png&w=1280&q=85",
    col2Image: "https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260412_055451_e317bf2d-28d4-48cc-86b0-6f72f25b6327.png&w=1280&q=85"
  },
  {
    num: "02",
    name: "Aura Brand Identity",
    category: "Personal",
    col1Image1: "https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260412_055654_911201c5-36d9-4bc6-bac7-331adfce159f.png&w=1280&q=85",
    col1Image2: "https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260412_055723_5ceda0b8-d9c2-4665-b2e3-83ba19ba76d1.png&w=1280&q=85",
    col2Image: "https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260412_055753_adc5dcbd-a8e6-49c0-b43a-9b030d835cea.png&w=1280&q=85"
  },
  {
    num: "03",
    name: "Solaris Digital",
    category: "Client",
    col1Image1: "https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260412_055759_963cfb0b-4bd1-4b0f-9d0a-09bd6cf95b2f.png&w=1280&q=85",
    col1Image2: "https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260412_060108_438f781a-9846-4dcc-89ab-c4e6cb830f5b.png&w=1280&q=85",
    col2Image: "https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260412_055818_9d062121-ad7e-46b9-999a-1a6a692ef1ee.png&w=1280&q=85"
  }
];

interface ProjectCardProps {
  project: ProjectData;
  index: number;
  totalCards: number;
}

const ProjectCard: React.FC<ProjectCardProps> = ({ project, index, totalCards }) => {
  const containerRef = useRef<HTMLDivElement>(null);

  // Set up scroll tracking for this card within its h-[85vh] sticky viewport container
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "start start"],
  });

  // Calculate target scale transformation: targetScale = 1 - (totalCards - 1 - index) * 0.03
  const finalScale = 1 - (totalCards - 1 - index) * 0.03;

  // We map the scroll progress to scale down as you scroll past it
  const scale = useTransform(scrollYProgress, [0.8, 1], [1, finalScale]);

  return (
    <div
      ref={containerRef}
      className="sticky h-[85vh] flex items-center justify-center w-full z-10"
      style={{
        top: `calc(96px + ${index * 28}px)`, // sticky offset top: index * 28px
      }}
    >
      <motion.div
        style={{ scale }}
        className="w-full max-w-6xl rounded-[40px] sm:rounded-[50px] md:rounded-[60px] border-2 border-[#D7E2EA] bg-[#0C0C0C] p-4 sm:p-6 md:p-8 flex flex-col justify-between h-[75vh] min-h-[450px] sm:min-h-[500px] md:min-h-[600px] overflow-hidden shadow-[0_30px_60px_rgba(0,0,0,0.8)]"
      >
        {/* Top Row */}
        <div className="flex justify-between items-center w-full pb-4 sm:pb-6 border-b border-[#D7E2EA]/10">
          <div className="flex items-center gap-4 sm:gap-6 md:gap-8">
            <span
              className="font-black text-[#D7E2EA]"
              style={{ fontSize: 'clamp(2.5rem, 8vw, 100px)' }}
            >
              {project.num}
            </span>
            <div className="flex flex-col text-left">
              <span className="text-[#D7E2EA]/60 uppercase tracking-widest text-xs sm:text-sm font-light">
                {project.category}
              </span>
              <h3 className="text-[#D7E2EA] font-semibold text-lg sm:text-2xl md:text-3xl uppercase tracking-tight">
                {project.name}
              </h3>
            </div>
          </div>

          <LiveProjectButton className="hidden xs:inline-block" />
        </div>

        {/* Bottom Row - Two Column Image Grid */}
        <div className="grid grid-cols-10 gap-3 sm:gap-5 md:gap-6 flex-1 pt-4 sm:pt-6 md:pt-8 min-h-0 overflow-hidden">
          {/* Left Column (40% width / 4 cols) */}
          <div className="col-span-4 flex flex-col justify-between h-full gap-3 sm:gap-4">
            <div className="w-full overflow-hidden rounded-[20px] sm:rounded-[30px] md:rounded-[40px] h-[45%] flex-shrink-0">
              <img
                src={project.col1Image1}
                alt={`${project.name} 1`}
                className="w-full h-full object-cover select-none pointer-events-none hover:scale-105 transition-transform duration-500"
              />
            </div>
            <div className="w-full overflow-hidden rounded-[20px] sm:rounded-[30px] md:rounded-[40px] h-[52%] flex-shrink-0">
              <img
                src={project.col1Image2}
                alt={`${project.name} 2`}
                className="w-full h-full object-cover select-none pointer-events-none hover:scale-105 transition-transform duration-500"
              />
            </div>
          </div>

          {/* Right Column (60% width / 6 cols) */}
          <div className="col-span-6 h-full overflow-hidden rounded-[20px] sm:rounded-[30px] md:rounded-[40px]">
            <img
              src={project.col2Image}
              alt={`${project.name} Featured`}
              className="w-full h-full object-cover select-none pointer-events-none hover:scale-105 transition-transform duration-500"
            />
          </div>
        </div>

        {/* Live Project mobile fallback */}
        <div className="xs:hidden flex justify-center pt-3">
          <LiveProjectButton className="w-full text-center" />
        </div>
      </motion.div>
    </div>
  );
};

export const ProjectsSection: React.FC = () => {
  return (
    <section
      id="projects"
      className="bg-[#0C0C0C] text-[#D7E2EA] rounded-t-[40px] sm:rounded-t-[50px] md:rounded-t-[60px] -mt-10 sm:-mt-12 md:-mt-14 z-10 relative px-5 sm:px-8 md:px-10 pt-24 pb-32 overflow-hidden w-full select-none"
    >
      <div className="max-w-6xl mx-auto flex flex-col items-center">
        {/* Heading */}
        <FadeIn delay={0} y={40}>
          <h2
            className="hero-heading font-black uppercase tracking-tight text-center mb-16 sm:mb-20 md:mb-28 leading-none"
            style={{ fontSize: 'clamp(3rem, 12vw, 160px)' }}
          >
            Project
          </h2>
        </FadeIn>

        {/* Sticky Stacking Cards Container */}
        <div className="relative flex flex-col items-center w-full gap-0">
          {PROJECTS.map((proj, idx) => (
            <ProjectCard
              key={proj.num}
              project={proj}
              index={idx}
              totalCards={PROJECTS.length}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProjectsSection;
