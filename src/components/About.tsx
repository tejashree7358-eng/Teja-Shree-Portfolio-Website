import { motion } from 'motion/react';
import { Brain, Zap, Users, Target } from 'lucide-react';

const aboutCards = [
  {
    icon: <Brain className="text-lavender" size={32} />,
    title: "Problem Solver",
    description: "I break complex challenges into structured, solvable modules.",
    bg: "bg-lavender/10"
  },
  {
    icon: <Zap className="text-baby-blue" size={32} />,
    title: "Quick Learner",
    description: "I adapt fast to new tools, frameworks, and domains.",
    bg: "bg-baby-blue/10"
  },
  {
    icon: <Users className="text-pink-400" size={32} />,
    title: "Team Player",
    description: "I thrive in collaborative environments and value diverse perspectives.",
    bg: "bg-pink-400/10"
  },
  {
    icon: <Target className="text-indigo-400" size={32} />,
    title: "Goal-Oriented",
    description: "I stay focused on outcomes and deliver under pressure.",
    bg: "bg-indigo-400/10"
  }
];

export default function About() {
  return (
    <section id="about" className="py-24">
      <div className="container mx-auto px-6">
        <div className="max-w-4xl mx-auto text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            className="text-3xl md:text-5xl font-display font-bold mb-6"
          >
            Interactive <span className="text-lavender">About</span>
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-lg md:text-xl opacity-80 leading-relaxed"
          >
            I'm a Computer Science student passionate about building scalable, user-focused full-stack applications. I completed a virtual internship with Infosys and am actively seeking internship opportunities.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {aboutCards.map((card, idx) => (
            <motion.div
              key={card.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1 }}
              whileHover={{ y: -10 }}
              className={`glass-card group cursor-default h-full flex flex-col justify-center items-center text-center p-12 overflow-hidden relative`}
            >
              <div className={`absolute inset-0 ${card.bg} opacity-0 group-hover:opacity-100 transition-opacity duration-500`} />
              <div className="relative z-10">
                <div className="mb-6 bg-white/50 dark:bg-black/20 p-4 rounded-2xl w-fit mx-auto group-hover:scale-110 transition-transform duration-300">
                  {card.icon}
                </div>
                <h3 className="text-2xl font-bold mb-4">{card.title}</h3>
                <p className="text-lg opacity-0 group-hover:opacity-100 transform translate-y-4 group-hover:translate-y-0 transition-all duration-300">
                  {card.description}
                </p>
                <div className="mt-4 text-lavender font-medium group-hover:hidden animate-bounce">
                  Hover to explore
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
