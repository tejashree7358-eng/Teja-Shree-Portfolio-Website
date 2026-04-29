import { motion } from 'motion/react';
import { Search, Settings, Palette, Beaker, Rocket } from 'lucide-react';

const steps = [
  { icon: <Search size={24} />, title: "Understand", desc: "Deep dive into requirements and user needs.", color: "bg-blue-400" },
  { icon: <Settings size={24} />, title: "Build", desc: "Architecting scalable and efficient backend systems.", color: "bg-purple-400" },
  { icon: <Palette size={24} />, title: "Design", desc: "Crafting intuitive and beautiful user interfaces.", color: "bg-pink-400" },
  { icon: <Beaker size={24} />, title: "Test", desc: "Rigorous testing to ensure reliability and performance.", color: "bg-cyan-400" },
  { icon: <Rocket size={24} />, title: "Ship", desc: "Deploying high-quality software to users.", color: "bg-emerald-400" },
];

export default function Approach() {
  return (
    <section className="py-24 overflow-hidden">
      <div className="container mx-auto px-6">
        <h2 className="text-3xl md:text-5xl font-display font-bold mb-16 text-center">
          My <span className="text-lavender">Approach</span>
        </h2>

        <div className="relative">
          {/* Progress Line */}
          <div className="hidden lg:block absolute top-[44px] left-0 right-0 h-0.5 bg-lavender/20 -z-0" />
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-8">
            {steps.map((step, idx) => (
              <motion.div
                key={step.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.15 }}
                className="flex flex-col items-center text-center relative z-10 group"
              >
                <div className={`w-20 h-20 rounded-2xl ${step.color} flex items-center justify-center text-white mb-6 shadow-lg group-hover:scale-110 group-hover:rotate-6 transition-transform duration-300`}>
                  {step.icon}
                </div>
                <div className="mb-2 text-xs font-bold uppercase tracking-widest opacity-40">Step 0{idx + 1}</div>
                <h3 className="text-xl font-bold mb-3">{step.title}</h3>
                <p className="text-sm opacity-60 max-w-[200px]">{step.desc}</p>
                
                {/* Connector Arrow (Mobile/Tablet) */}
                {idx < steps.length - 1 && (
                  <div className="lg:hidden mt-4 opacity-20">
                    <motion.div 
                      animate={{ y: [0, 5, 0] }}
                      transition={{ repeat: Infinity, duration: 2 }}
                    >
                      ↓
                    </motion.div>
                  </div>
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
