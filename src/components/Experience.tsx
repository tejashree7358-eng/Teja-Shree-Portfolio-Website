import { motion } from 'motion/react';
import { Briefcase, Calendar, CheckCircle2 } from 'lucide-react';

const experience = [
  {
    company: "Infosys",
    role: "Full Stack Development Virtual Intern",
    period: "May 2023 - July 2023",
    description: "Completed a virtual internship focused on full-stack development, gaining hands-on experience in building and integrating frontend and backend systems.",
    learnings: ["REST API design", "Frontend-backend integration", "Git & Version Control", "System Architecture"],
    tools: ["React", "Node.js", "JavaScript", "Git"]
  }
];

export default function Experience() {
  return (
    <section id="experience" className="py-24 bg-black/5 dark:bg-white/5">
      <div className="container mx-auto px-6">
        <h2 className="text-3xl md:text-5xl font-display font-bold mb-16 text-center">
          Work <span className="text-lavender">Experience</span>
        </h2>

        <div className="max-w-4xl mx-auto space-y-12">
          {experience.map((exp, idx) => (
            <motion.div
              key={exp.company}
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ delay: idx * 0.2 }}
              className="relative pl-8 md:pl-0"
            >
              <div className="hidden md:block absolute left-1/2 -ml-px h-full w-0.5 bg-lavender/20" />
              
              <div className="flex flex-col md:flex-row items-start md:items-center gap-8">
                {/* Timeline Dot */}
                <div className="md:absolute md:left-1/2 md:-ml-[13px] z-10 w-6 h-6 rounded-full bg-lavender shadow-[0_0_15px_rgba(196,181,253,0.5)] border-4 border-white dark:border-navy-deep animate-pulse" />
                
                <div className="md:w-1/2 md:pr-12 md:text-right">
                  <div className="flex items-center md:justify-end gap-2 text-lavender font-bold mb-2">
                    <Calendar size={16} /> {exp.period}
                  </div>
                  <h3 className="text-2xl font-bold mb-1">{exp.role}</h3>
                  <p className="text-lg text-baby-blue font-medium mb-4">{exp.company}</p>
                </div>

                <div className="md:w-1/2 md:pl-12">
                  <div className="glass-card">
                    <p className="opacity-80 mb-6 leading-relaxed italic border-l-2 border-lavender/30 pl-4">
                      "{exp.description}"
                    </p>
                    
                    <div className="mb-6">
                      <h4 className="font-bold mb-3 flex items-center gap-2 text-sm uppercase tracking-wider opacity-60">
                        <CheckCircle2 size={16} /> Key Learnings
                      </h4>
                      <div className="grid grid-cols-2 gap-y-2">
                        {exp.learnings.map(l => (
                          <div key={l} className="text-sm opacity-70 flex items-center gap-2">
                            <div className="w-1 h-1 rounded-full bg-lavender" /> {l}
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="flex flex-wrap gap-2">
                      {exp.tools.map(t => (
                        <span key={t} className="px-3 py-1 glass rounded-full text-xs font-semibold">{t}</span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
