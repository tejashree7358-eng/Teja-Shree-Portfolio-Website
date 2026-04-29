import { motion } from 'motion/react';
import { ArrowRight, BookOpen } from 'lucide-react';

const blogs = [
  {
    title: "What I Learned from My Infosys Virtual Internship",
    excerpt: "Insights into real-world full-stack development, from API integration to agile team collaboration.",
    date: "July 2023",
    tag: "Experience",
    image: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&q=80&w=600"
  },
  {
    title: "How I Built My First Full-Stack Project",
    excerpt: "The challenges of connecting React with Node.js and the joy of seeing your data persist for the first time.",
    date: "Aug 2023",
    tag: "Tutorial",
    image: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&q=80&w=600"
  }
];

export default function Blog() {
  return (
    <section className="py-24">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
          <div>
            <h2 className="text-3xl md:text-5xl font-display font-bold mb-4">
              Micro <span className="text-lavender">Blog</span>
            </h2>
            <p className="opacity-60 text-lg">Sharing my journey and technical insights.</p>
          </div>
          <button className="btn-secondary">View All Articles <ArrowRight size={18} /></button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {blogs.map((blog, idx) => (
            <motion.div
              key={blog.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.2 }}
              whileHover={{ y: -10 }}
              className="glass-card p-0 overflow-hidden flex flex-col sm:flex-row group"
            >
              <div className="w-full sm:w-2/5 h-48 sm:h-auto overflow-hidden">
                <img src={blog.image} alt={blog.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
              </div>
              <div className="p-8 flex flex-col justify-center flex-1">
                <div className="flex items-center gap-3 mb-4">
                  <span className="text-xs font-bold uppercase tracking-widest text-lavender">{blog.tag}</span>
                  <span className="w-1 h-1 rounded-full bg-white/20" />
                  <span className="text-xs opacity-40">{blog.date}</span>
                </div>
                <h3 className="text-xl font-bold mb-4 group-hover:text-lavender transition-colors">{blog.title}</h3>
                <p className="text-sm opacity-60 mb-6 line-clamp-2">{blog.excerpt}</p>
                <button className="text-sm font-bold flex items-center gap-2 hover:translate-x-2 transition-transform">
                  Read More <ArrowRight size={16} />
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
