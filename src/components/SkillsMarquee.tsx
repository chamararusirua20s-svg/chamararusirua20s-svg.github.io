import React from 'react';

const marqueeSkillsRow1 = [
  "React.js",
  "Java & Spring Boot",
  "Node.js & Express",
  "MongoDB",
  "Kotlin (Android)",
  "React Native & Expo",
  "TypeScript",
  "Tailwind CSS",
  "Socket.IO",
  "Docker",
  "PostgreSQL",
  "Git & GitHub",
];

const marqueeSkillsRow2 = [
  "REST APIs",
  "Spring Security & JWT",
  "OAuth 2.0 Auth",
  "MySQL Database",
  "Nodemailer Automation",
  "Multer File Streams",
  "Android Studio & XML",
  "GSAP Animations",
  "Vite Tooling",
  "Postman API Testing",
  "Maven Architecture",
  "Problem Solving",
];

export const SkillsMarquee: React.FC = () => {
  return (
    <div className="w-full py-8 overflow-hidden space-y-3 relative select-none" aria-label="Skills ticker">
      {/* Edge gradient masks for smooth fade */}
      <div className="absolute left-0 top-0 bottom-0 w-16 sm:w-28 bg-gradient-to-r from-[#04060a] to-transparent z-10 pointer-events-none" />
      <div className="absolute right-0 top-0 bottom-0 w-16 sm:w-28 bg-gradient-to-l from-[#04060a] to-transparent z-10 pointer-events-none" />

      {/* Row 1: Leftward Marquee */}
      <div className="flex w-max animate-marquee hover:[animation-play-state:paused]">
        {[...marqueeSkillsRow1, ...marqueeSkillsRow1].map((skill, idx) => (
          <div
            key={idx}
            className="flex items-center gap-2 mx-2 px-4 py-2 rounded-xl bg-white/[0.03] border border-white/[0.08] backdrop-blur-sm text-xs font-mono font-medium text-slate-300 hover:text-[#00F0FF] hover:border-[#00F0FF]/40 transition-colors cursor-default"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-[#00F0FF]" />
            <span>{skill}</span>
          </div>
        ))}
      </div>

      {/* Row 2: Rightward (Reverse) Marquee */}
      <div className="flex w-max animate-marquee-reverse hover:[animation-play-state:paused]">
        {[...marqueeSkillsRow2, ...marqueeSkillsRow2].map((skill, idx) => (
          <div
            key={idx}
            className="flex items-center gap-2 mx-2 px-4 py-2 rounded-xl bg-white/[0.03] border border-white/[0.08] backdrop-blur-sm text-xs font-mono font-medium text-slate-300 hover:text-violet-400 hover:border-violet-500/40 transition-colors cursor-default"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-violet-400" />
            <span>{skill}</span>
          </div>
        ))}
      </div>
    </div>
  );
};
