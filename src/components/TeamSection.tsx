import React from 'react';
import { motion, useReducedMotion } from 'motion/react';

interface TeamMember {
  id: string;
  name: string;
  role: string;
  avatarUrl: string;
}

const TEAM_MEMBERS: TeamMember[] = [
  {
    id: '1',
    name: 'Vihangi Madushika',
    role: 'Chief QA Architect',
    avatarUrl: '/TEAM.png',
  },
  {
    id: '2',
    name: 'Noah Williams',
    role: 'Head of Quality Engineering',
    avatarUrl: '/TEAM (3).png',
  },
  {
    id: '3',
    name: 'Camila Scott',
    role: 'Principal Test Automation Lead',
    avatarUrl: '/TEAM (2).png',
  },
  {
    id: '4',
    name: 'Rohan Sharma',
    role: 'Lead QA Product Strategist',
    avatarUrl: '/TEAM (4).png',
  },
];

export const TeamSection: React.FC = () => {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section id="team" className="bg-[#F8FAFF] py-10 sm:py-12 lg:py-14">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-16">
          <div className="mb-2 text-xs sm:text-sm font-semibold tracking-wider text-[#F5A623] uppercase">
            Leadership &amp; Experts
          </div>
          <h2 className="font-display font-medium text-4xl sm:text-5xl lg:text-6xl tracking-tight text-[#121E38] leading-[1.12]">
            Meet Our QA Experts
          </h2>
          <p className="mt-3.5 text-sm sm:text-base leading-relaxed text-[#5D6A85] max-w-2xl mx-auto">
            Seasoned software testing practitioners and quality architects dedicated to raising software standards worldwide.
          </p>
        </div>

        {/* 4 Team Member Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 items-stretch">
          {TEAM_MEMBERS.map((member, idx) => (
            <motion.div
              key={member.id}
              initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{
                duration: 0.4,
                delay: idx * 0.08,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="group flex flex-col justify-between rounded-2xl sm:rounded-3xl bg-white p-5 sm:p-6 border border-[#E5E7EB] shadow-[0_8px_24px_rgb(0,0,0,0.03)] transition-all duration-300 hover:shadow-[0_16px_36px_rgb(35,56,118,0.08)] hover:-translate-y-1"
            >
              <div>
                {/* Member Avatar */}
                <div className="relative aspect-square w-full overflow-hidden rounded-xl sm:rounded-2xl bg-[#F8FAFF] mb-5">
                  <img
                    src={member.avatarUrl}
                    alt={member.name}
                    loading="lazy"
                    className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#121E38]/20 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                </div>

                {/* Name & Role */}
                <div className="font-display font-medium text-lg sm:text-xl text-[#121E38] tracking-tight">
                  {member.name}
                </div>
                <div className="mt-1 text-xs sm:text-[13px] font-semibold text-[#F5A623]">
                  {member.role}
                </div>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
};

