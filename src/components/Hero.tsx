import { motion } from 'motion/react';
import { Download, ChevronRight } from 'lucide-react';
import { useEffect, useState } from 'react';

const words = ["Developer", "Problem Solver", "Builder"];

export default function Hero() {
  const [wordIndex, setWordIndex] = useState(0);
  const [currentWord, setCurrentWord] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);
  const [speed, setSpeed] = useState(150);

  useEffect(() => {
    const handleTyping = () => {
      const fullWord = words[wordIndex];
      if (isDeleting) {
        setCurrentWord((prev) => prev.slice(0, -1));
        setSpeed(80);
      } else {
        setCurrentWord((prev) => fullWord.slice(0, prev.length + 1));
        setSpeed(150);
      }

      if (!isDeleting && currentWord === fullWord) {
        setTimeout(() => setIsDeleting(true), 1500);
      } else if (isDeleting && currentWord === "") {
        setIsDeleting(false);
        setWordIndex((prev) => (prev + 1) % words.length);
      }
    };

    const timer = setTimeout(handleTyping, speed);
    return () => clearTimeout(timer);
  }, [currentWord, isDeleting, wordIndex, speed]);

  return (
    <section className="relative min-height-[100vh] flex items-center justify-center pt-24 pb-12 overflow-hidden">
      {/* Background Blobs */}
      <div className="blob w-[500px] h-[500px] bg-lavender/30 -top-24 -left-24" />
      <div className="blob w-[400px] h-[400px] bg-baby-blue/30 bottom-12 right-12" style={{ animationDelay: '-5s' }} />
      <div className="blob w-[300px] h-[300px] bg-pink-200/20 top-1/2 left-1/2" style={{ animationDelay: '-10s' }} />

      <div className="container mx-auto px-6 relative z-10 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <h1 className="text-4xl md:text-7xl font-display font-bold mb-6">
            Hi, I'm <span className="text-lavender">Teja Shree</span> — <br />
            I build full-stack solutions <br />
            that solve <span className="bg-gradient-to-r from-lavender to-baby-blue bg-clip-text text-transparent italic">real problems.</span>
          </h1>

          <p className="text-xl md:text-2xl font-medium mb-4 opacity-80">
            Computer Science Student | {currentWord}<span className="animate-pulse">|</span>
          </p>
          
          <p className="text-lg md:text-xl opacity-60 mb-12 max-w-2xl mx-auto">
            Full Stack Developer | Open to Internships
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
            <motion.a 
              href="#projects"
              className="btn-primary"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              View Projects <ChevronRight size={20} />
            </motion.a>
            <motion.a 
              href="/resume.pdf" 
              download
              className="btn-secondary"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Download Resume <Download size={20} />
            </motion.a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
