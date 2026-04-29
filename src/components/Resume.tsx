import { motion } from 'motion/react';
import { FileText, Download, Eye } from 'lucide-react';

export default function Resume() {
  return (
    <section id="resume" className="py-24 bg-black/5 dark:bg-white/5">
      <div className="container mx-auto px-6">
        <h2 className="text-3xl md:text-5xl font-display font-bold mb-16 text-center">
          My <span className="text-lavender">Resume</span>
        </h2>

        <div className="max-w-4xl mx-auto">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="glass-card p-1 mx-auto overflow-hidden group"
          >
            <div className="bg-white/50 dark:bg-black/40 rounded-xl p-8 md:p-12 border border-white/10 flex flex-col md:flex-row items-center justify-between gap-12">
              <div className="flex-1 text-center md:text-left">
                <div className="inline-flex items-center gap-2 px-4 py-1 rounded-full bg-lavender/20 text-lavender font-bold text-sm mb-6">
                  <FileText size={16} /> CV / Resume
                </div>
                <h3 className="text-3xl font-display font-bold mb-4">Teja Shree</h3>
                <p className="text-lg opacity-70 mb-8 max-w-md">
                  Download my full resume to see all my technical skills, projects, and certifications in detail.
                </p>
                <div className="flex flex-wrap gap-4 justify-center md:justify-start">
                  <button className="btn-primary group">
                    Download PDF <Download size={18} className="group-hover:translate-y-1 transition-transform" />
                  </button>
                  <button className="btn-secondary">
                    View Fullscreen <Eye size={18} />
                  </button>
                </div>
              </div>
              
              <div className="flex-1 w-full max-w-sm aspect-[3/4] glass rounded-xl border-white/20 p-2 shadow-2xl relative group-hover:rotate-1 transition-transform duration-500">
                <div className="w-full h-full bg-white dark:bg-gray-800 rounded-lg overflow-hidden flex items-center justify-center border border-black/5">
                   {/* Placeholder for PDF Preview */}
                   <div className="text-center opacity-30 select-none">
                     <FileText size={80} className="mx-auto mb-4" />
                     <p className="font-bold text-xl uppercase tracking-widest">Preview</p>
                   </div>
                </div>
                {/* Decorative Elements */}
                <div className="absolute -bottom-4 -right-4 w-24 h-24 bg-lavender/30 blur-2xl rounded-full -z-10 group-hover:scale-125 transition-transform" />
                <div className="absolute -top-4 -left-4 w-32 h-32 bg-baby-blue/30 blur-2xl rounded-full -z-10 group-hover:scale-125 transition-transform" />
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
