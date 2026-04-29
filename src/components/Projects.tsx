import { motion, AnimatePresence } from 'motion/react';
import { useState } from 'react';
import { ExternalLink, Github, Layers, Code, Server, Smartphone } from 'lucide-react';

const categories = ['All', 'Frontend', 'Backend', 'Full Stack'];

const projects = [
  {
    id: 1,
    title: "Wealth Management & Goal Tracker",
    category: "Full Stack",
    featured: true,
    description: "A personalized platform to manage finances and track financial goals efficiently.",
    problem: "People struggle to track fragmented investments and progress towards specific savings goals.",
    solution: "A unified dashboard that visualizes asset allocation and goal progress in real-time.",
    features: ["Real-time goal tracking", "Interactive wealth charts", "Secure data encryption", "Automated expense categorization"],
    tech: ["React", "Node.js", "Express", "MongoDB", "Chart.js"],
    learned: "Mastered full-stack data flow and complex data visualization using Chart.js.",
    image: "https://images.unsplash.com/photo-1579621970563-ebec7560ff3e?auto=format&fit=crop&q=80&w=800"
  },
  {
    id: 2,
    title: "Task Manager App",
    category: "Frontend",
    description: "Efficiently plan and organize your daily tasks with a focus on productivity.",
    tech: ["React", "Tailwind CSS", "Framer Motion"],
    image: "https://images.unsplash.com/photo-1540350394557-8d14678e7f91?auto=format&fit=crop&q=80&w=800"
  },
  {
    id: 3,
    title: "Expense Tracker",
    category: "Full Stack",
    description: "Track your income and expenses with detailed monthly reports.",
    tech: ["React", "Node.js", "SQL"],
    image: "https://images.unsplash.com/photo-1554224155-6726b3ff858f?auto=format&fit=crop&q=80&w=800"
  },
  {
    id: 4,
    title: "Developer Portfolio",
    category: "Frontend",
    description: "Personal portfolio website with OS-like interaction and glassmorphism.",
    tech: ["React", "Framer Motion", "Tailwind CSS"],
    image: "https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?auto=format&fit=crop&q=80&w=800"
  }
];

export default function Projects() {
  const [filter, setFilter] = useState('All');

  const filteredProjects = projects.filter(p => filter === 'All' || p.category === filter);

  return (
    <section id="projects" className="py-24">
      <div className="container mx-auto px-6">
        <h2 className="text-3xl md:text-5xl font-display font-bold mb-12 text-center">
          Selected <span className="text-lavender">Projects</span>
        </h2>

        {/* Filter Bar */}
        <div className="flex flex-wrap justify-center gap-4 mb-16">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              className={`px-6 py-2 rounded-full font-medium transition-all duration-300 ${
                filter === cat 
                ? 'bg-lavender text-navy-deep shadow-lg scale-105' 
                : 'glass hover:bg-white/50 dark:hover:bg-white/10'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Featured Project */}
        <AnimatePresence mode="wait">
          {filter === 'All' || filter === 'Full Stack' ? (
            <motion.div
              key="featured"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="glass-card mb-16 grid grid-cols-1 lg:grid-cols-2 gap-12 overflow-hidden group"
            >
              <div className="order-2 lg:order-1 flex flex-col justify-center p-4">
                <div className="flex items-center gap-2 text-lavender font-bold mb-4 uppercase tracking-widest text-sm">
                  <Layers size={16} /> Featured Project
                </div>
                <h3 className="text-3xl md:text-5xl font-display font-bold mb-6">{projects[0].title}</h3>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
                  <div>
                    <h4 className="font-bold mb-2 flex items-center gap-2"><Code size={18} className="text-baby-blue"/> Problem</h4>
                    <p className="opacity-70 text-sm">{projects[0].problem}</p>
                  </div>
                  <div>
                    <h4 className="font-bold mb-2 flex items-center gap-2"><Smartphone size={18} className="text-green-400"/> Solution</h4>
                    <p className="opacity-70 text-sm">{projects[0].solution}</p>
                  </div>
                </div>

                <div className="mb-8">
                  <h4 className="font-bold mb-3">Key Features</h4>
                  <ul className="grid grid-cols-2 gap-2">
                    {projects[0].features?.map(f => (
                      <li key={f} className="text-sm opacity-70 flex items-center gap-2">
                        <div className="w-1.5 h-1.5 rounded-full bg-lavender" /> {f}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="flex flex-wrap gap-2 mb-8">
                  {projects[0].tech.map(t => (
                    <span key={t} className="px-3 py-1 glass rounded-md text-xs font-mono">{t}</span>
                  ))}
                </div>

                <div className="p-4 bg-baby-blue/10 rounded-xl mb-8 border-l-4 border-baby-blue">
                  <p className="text-sm italic opacity-80 underline underline-offset-4 decoration-baby-blue/30">
                    <strong>What I Learned:</strong> {projects[0].learned}
                  </p>
                </div>

                <div className="flex gap-4">
                  <button className="btn-primary">Live Demo <ExternalLink size={18}/></button>
                  <button className="btn-secondary"><Github size={18}/></button>
                </div>
              </div>
              <div className="order-1 lg:order-2 h-full min-h-[300px] overflow-hidden rounded-xl">
                <img src={projects[0].image} alt="Project" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
              </div>
            </motion.div>
          ) : null}
        </AnimatePresence>

        {/* Other Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <AnimatePresence>
            {filteredProjects.filter(p => !p.featured).map((project, idx) => (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ delay: idx * 0.1 }}
                whileHover={{ y: -10 }}
                className="glass-card flex flex-col group p-0 overflow-hidden"
              >
                <div className="h-48 overflow-hidden relative">
                  <img src={project.image} alt={project.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                  <div className="absolute top-4 right-4 glass px-3 py-1 rounded-full text-xs font-bold text-navy-deep bg-white/70">
                    {project.category}
                  </div>
                </div>
                <div className="p-6 flex flex-col flex-grow">
                  <h3 className="text-xl font-bold mb-3">{project.title}</h3>
                  <p className="text-sm opacity-70 mb-6 flex-grow">{project.description}</p>
                  <div className="flex flex-wrap gap-2 mb-6">
                    {project.tech.map(t => (
                      <span key={t} className="px-2 py-0.5 glass rounded text-[10px] uppercase font-bold opacity-60 tracking-tighter">{t}</span>
                    ))}
                  </div>
                  <div className="flex gap-4">
                    <button className="text-sm font-bold flex items-center gap-1 hover:text-lavender transition-colors">
                      View <ExternalLink size={14} />
                    </button>
                    <button className="text-sm font-bold flex items-center gap-1 hover:text-lavender transition-colors">
                      Code <Github size={14} />
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
