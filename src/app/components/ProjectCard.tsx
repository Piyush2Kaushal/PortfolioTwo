import { useEffect, useRef } from 'react';
import { motion } from 'motion/react';
import VanillaTilt from 'vanilla-tilt';
import { ExternalLink, Github } from 'lucide-react';

interface ProjectCardProps {
  title: string;
  type: string;
  company?: string;
  description: string;
  tech: string[];
  isLive?: boolean;
}

export default function ProjectCard({ title, type, company, description, tech, isLive }: ProjectCardProps) {
  const tiltRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (tiltRef.current) {
      VanillaTilt.init(tiltRef.current, {
        max: 15,
        speed: 400,
        glare: true,
        'max-glare': 0.3,
        scale: 1.05
      });
    }

    return () => {
      if (tiltRef.current) {
        const instance = tiltRef.current as any;
        if (instance.vanillaTilt) {
          instance.vanillaTilt.destroy();
        }
      }
    };
  }, []);

  return (
    <motion.div
      ref={tiltRef}
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="bg-[#111111] border border-[#00d4ff]/20 rounded-lg p-6 hover:border-[#00d4ff] hover:shadow-[0_0_30px_rgba(0,212,255,0.3)] transition-all relative overflow-hidden group"
    >
      {/* Gradient overlay on hover */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#00d4ff]/5 to-[#7c3aed]/5 opacity-0 group-hover:opacity-100 transition-opacity" />

      <div className="relative z-10">
        {isLive && (
          <div className="absolute top-0 right-0 px-3 py-1 bg-gradient-to-r from-[#00d4ff] to-[#06b6d4] text-black text-xs font-bold rounded-bl-lg rounded-tr-lg">
            LIVE
          </div>
        )}

        <div className="mb-4">
          <h3 className="text-xl font-bold text-white mb-2 group-hover:text-[#00d4ff] transition-colors">
            {title}
          </h3>
          <div className="text-sm text-[#00d4ff] mb-1">{type}</div>
          {company && <div className="text-xs text-[#a0a0a0]">{company}</div>}
        </div>

        <p className="text-sm text-[#a0a0a0] leading-relaxed mb-4 line-clamp-4">
          {description}
        </p>

        <div className="flex flex-wrap gap-2 mb-4">
          {tech.map((t, idx) => (
            <span
              key={idx}
              className="px-2 py-1 text-xs bg-[#1a1a1a] border border-[#7c3aed]/30 text-[#a0a0a0] rounded group-hover:border-[#7c3aed] group-hover:text-white transition-all"
            >
              {t}
            </span>
          ))}
        </div>

        {/* <div className="flex gap-3">
          <button className="flex-1 px-4 py-2 bg-[#1a1a1a] border border-[#00d4ff]/30 rounded text-sm hover:bg-[#00d4ff]/10 hover:border-[#00d4ff] transition-all flex items-center justify-center gap-2">
            <ExternalLink className="w-4 h-4" />
            <span>Live Demo</span>
          </button>
          <button className="flex-1 px-4 py-2 bg-[#1a1a1a] border border-[#7c3aed]/30 rounded text-sm hover:bg-[#7c3aed]/10 hover:border-[#7c3aed] transition-all flex items-center justify-center gap-2">
            <Github className="w-4 h-4" />
            <span>GitHub</span>
          </button>
        </div> */}
      </div>
    </motion.div>
  );
}
