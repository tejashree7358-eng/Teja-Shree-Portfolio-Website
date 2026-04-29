import { motion } from 'motion/react';
import { Send, Github, Linkedin, Mail, MapPin } from 'lucide-react';
import { useState, FormEvent } from 'react';

export default function Contact() {
  const [formState, setFormState] = useState<'idle' | 'sending' | 'success'>('idle');

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setFormState('sending');
    setTimeout(() => {
      setFormState('success');
      setTimeout(() => setFormState('idle'), 3000);
    }, 1500);
  };

  return (
    <section id="contact" className="py-24 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-1/2 left-0 w-96 h-96 bg-lavender/10 blur-[120px] rounded-full -z-10" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-baby-blue/10 blur-[120px] rounded-full -z-10" />

      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
          >
            <h2 className="text-3xl md:text-5xl font-display font-bold mb-8">
              Let's <span className="text-lavender">Connect</span>
            </h2>
            <p className="text-lg opacity-70 mb-12 max-w-md">
              I'm always open to discussing new projects, internship opportunities, or just chatting about technology.
            </p>

            <div className="space-y-8 mb-12">
              <div className="flex items-center gap-6 group">
                <div className="w-14 h-14 rounded-2xl glass flex items-center justify-center text-lavender group-hover:scale-110 group-hover:rotate-3 transition-transform">
                  <Mail size={24} />
                </div>
                <div>
                  <p className="text-xs font-bold uppercase opacity-40">Email Me</p>
                  <p className="text-xl font-medium">teja.shree7358@gmail.com</p>
                </div>
              </div>
              <div className="flex items-center gap-6 group">
                <div className="w-14 h-14 rounded-2xl glass flex items-center justify-center text-baby-blue group-hover:scale-110 group-hover:rotate-3 transition-transform">
                  <MapPin size={24} />
                </div>
                <div>
                  <p className="text-xs font-bold uppercase opacity-40">Location</p>
                  <p className="text-xl font-medium">Remote / India</p>
                </div>
              </div>
            </div>

            <div className="p-6 glass-card inline-flex items-center gap-3">
              <div className="relative">
                <div className="w-3 h-3 rounded-full bg-green-400 animate-ping absolute inset-0" />
                <div className="w-3 h-3 rounded-full bg-green-400 relative z-10 shadow-[0_0_10px_rgba(74,222,128,0.5)]" />
              </div>
              <span className="text-sm font-semibold">Currently Learning: <span className="text-lavender">Advanced React & System Design</span></span>
            </div>

            <div className="flex gap-4 mt-12">
              {[
                { icon: <Github size={24} />, href: "https://github.com/tejashree7358" },
                { icon: <Linkedin size={24} />, href: "#" },
                { icon: <Mail size={24} />, href: "mailto:teja.shree7358@gmail.com" }
              ].map((social, i) => (
                <a 
                  key={i} 
                  href={social.href}
                  target="_blank"
                  rel="noreferrer"
                  className="w-12 h-12 rounded-full glass flex items-center justify-center hover:scale-110 hover:-translate-y-1 transition-all duration-300"
                >
                  {social.icon}
                </a>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
          >
            <form onSubmit={handleSubmit} className="glass-card p-8 md:p-12 space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-sm font-bold opacity-60 ml-2">Name</label>
                  <input required type="text" className="w-full glass bg-white/10 dark:bg-black/20 rounded-2xl px-6 py-4 outline-none focus:ring-2 ring-lavender/50 transition-all font-medium" placeholder="Your Name" />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold opacity-60 ml-2">Email</label>
                  <input required type="email" className="w-full glass bg-white/10 dark:bg-black/20 rounded-2xl px-6 py-4 outline-none focus:ring-2 ring-lavender/50 transition-all font-medium" placeholder="your@email.com" />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-sm font-bold opacity-60 ml-2">Message</label>
                <textarea required rows={5} className="w-full glass bg-white/10 dark:bg-black/20 rounded-2xl px-6 py-4 outline-none focus:ring-2 ring-lavender/50 transition-all font-medium resize-none" placeholder="How can I help you?" />
              </div>
              
              <button 
                type="submit" 
                disabled={formState !== 'idle'}
                className={`w-full py-4 rounded-2xl font-bold flex items-center justify-center gap-2 transition-all duration-500 overflow-hidden relative group ${
                  formState === 'success' ? 'bg-green-400 text-white shadow-[0_0_20px_rgba(74,222,128,0.4)]' : 'btn-primary'
                }`}
              >
                 {formState === 'idle' && (
                    <>Send Message <Send size={20} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" /></>
                 )}
                 {formState === 'sending' && (
                    <motion.div 
                       animate={{ rotate: 360 }}
                       transition={{ repeat: Infinity, duration: 1, ease: "linear" }}
                       className="w-6 h-6 border-2 border-current border-t-transparent rounded-full"
                    />
                 )}
                 {formState === 'success' && (
                    <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }}>Message Sent Successfully!</motion.div>
                 )}
              </button>
            </form>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
