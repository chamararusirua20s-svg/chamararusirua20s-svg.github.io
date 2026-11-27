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
  "RESTful APIs",
  "Spring Security & JWT",
  "OAuth 2.0 Auth",
  "MySQL Database",
  "Nodemailer Automation",
  "Multer File Streams",
  "Android Studio & XML",
  "Framer Motion",
  "Vite Tooling",
  "Postman API Testing",
  "Maven Architecture",
  "Problem Solving",
];

export const SkillsMarquee: React.FC = () => {
  return (
    <div className="w-full py-6 overflow-hidden space-y-3 relative select-none" aria-label="Skills ticker">
      {/* Edge gradient masks for smooth fade */}
      <div className="absolute left-0 top-0 bottom-0 w-16 sm:w-28 bg-gradient-to-r from-[#F7F8FC] to-transparent z-10 pointer-events-none" />
      <div className="absolute right-0 top-0 bottom-0 w-16 sm:w-28 bg-gradient-to-l from-[#F7F8FC] to-transparent z-10 pointer-events-none" />

      {/* Row 1: Leftward Marquee */}
      <div className="flex w-max animate-marquee hover:[animation-play-state:paused]">
        {[...marqueeSkillsRow1, ...marqueeSkillsRow1].map((skill, idx) => (
          <div
            key={idx}
            className="flex items-center gap-2 mx-1.5 px-3.5 py-2 rounded-2xl bg-white border border-slate-200/90 shadow-sm text-xs font-mono font-semibold text-[#0B1020] hover:text-[#4F46E5] hover:border-indigo-300 hover:shadow-md hover:-translate-y-0.5 transition-all cursor-default"
          >
            <span className="h-2 w-2 rounded-full bg-[#4F46E5]" />
            <span>{skill}</span>
          </div>
        ))}
      </div>

      {/* Row 2: Rightward (Reverse) Marquee */}
      <div className="flex w-max animate-marquee-reverse hover:[animation-play-state:paused]">
        {[...marqueeSkillsRow2, ...marqueeSkillsRow2].map((skill, idx) => (
          <div
            key={idx}
            className="flex items-center gap-2 mx-1.5 px-3.5 py-2 rounded-2xl bg-white border border-slate-200/90 shadow-sm text-xs font-mono font-semibold text-[#0B1020] hover:text-[#06B6D4] hover:border-cyan-300 hover:shadow-md hover:-translate-y-0.5 transition-all cursor-default"
          >
            <span className="h-2 w-2 rounded-full bg-[#06B6D4]" />
            <span>{skill}</span>
          </div>
        ))}
      </div>
    </div>
  );
};
