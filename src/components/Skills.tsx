import { motion } from 'motion/react';
import { Code2, Database, Layout, GitBranch, Terminal } from 'lucide-react';

const skills = [
  { name: 'Python', level: 80, color: 'from-blue-400 to-indigo-500' },
  { name: 'Java', level: 75, color: 'from-red-400 to-orange-500' },
  { name: 'JavaScript', level: 85, color: 'from-yellow-400 to-yellow-600' },
  { name: 'React', level: 80, color: 'from-cyan-400 to-blue-500' },
  { name: 'Node.js', level: 70, color: 'from-green-400 to-emerald-500' },
  { name: 'SQL', level: 75, color: 'from-blue-500 to-indigo-600' },
];

const orbitSkills = [
  'Python', 'Java', 'JavaScript', 'React', 'Node.js', 'SQL', 'Git', 'HTML', 'CSS'
];

export default function Skills() {
  return (
    <section id="skills" className="py-24 bg-black/5 dark:bg-white/5">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          {/* Orbit UI */}
          <div className="relative h-[400px] flex items-center justify-center">
            <div className="absolute w-[240px] h-[240px] border border-lavender/20 rounded-full animate-[spin_30s_linear_infinite]" />
            <div className="absolute w-[360px] h-[360px] border border-baby-blue/10 rounded-full animate-[spin_50s_linear_reverse_infinite]" />
            
            <motion.div 
              className="glass-card flex items-center justify-center rounded-full p-8 z-10"
              animate={{ scale: [1, 1.05, 1] }}
              transition={{ duration: 4, repeat: Infinity }}
            >
              <div className="text-center font-display font-bold">
                <span className="text-lavender text-xl">Full Stack</span>
                <br />
                <span className="text-sm opacity-60">Developer</span>
              </div>
            </motion.div>

            {orbitSkills.map((skill, idx) => (
              <div 
                key={skill}
                className="orbit-item"
                style={{ 
                  animationDelay: `${-idx * (20 / orbitSkills.length)}s`,
                  animationDuration: '25s'
                }}
              >
                <div className="glass px-4 py-2 rounded-full whitespace-nowrap text-xs font-bold border-lavender/20 hover:scale-110 transition-transform">
                  {skill}
                </div>
              </div>
            ))}
          </div>

          {/* Progress Bars */}
          <div className="flex flex-col gap-8">
            <h2 className="text-3xl md:text-5xl font-display font-bold mb-4">
              Core <span className="text-lavender">Tech Stack</span>
            </h2>
            
            <div className="grid gap-6">
              {skills.map((skill, idx) => (
                <div key={skill.name} className="flex flex-col gap-2">
                  <div className="flex justify-between text-sm font-medium">
                    <span>{skill.name}</span>
                    <span className="opacity-60">{skill.level}%</span>
                  </div>
                  <div className="h-3 w-full bg-black/5 dark:bg-white/10 rounded-full overflow-hidden">
                    <motion.div 
                      initial={{ width: 0 }}
                      whileInView={{ width: `${skill.level}%` }}
                      transition={{ duration: 1.5, ease: "easeOut", delay: idx * 0.1 }}
                      className={`h-full rounded-full bg-gradient-to-r ${skill.color}`}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
