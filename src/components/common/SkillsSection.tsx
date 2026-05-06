import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { cn } from "../../lib/Utils.ts";
import {
  Code2,
  Terminal,
  Wrench,
  Layers,
  Cpu,
  Globe,
  Database,
  Layout,
  Palette,
  Smartphone,
  Settings2,
} from "lucide-react";
import { useSpotlight } from "../../hooks/useSpotlight .tsx";


// On réutilise notre SVG GitHub "pixel-perfect"
const GithubIcon = (props: any) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="20"
    height="20"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    {...props} // Permet de recevoir d'autres props si nécessaire
  >
    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
    <path d="M9 18c-4.51 2-5-2-7-2" />
  </svg>
);
// Petit SVG pour l'icône React (Lucide n'en a pas de officielle)
const AtomIcon = () => (
  <svg
    viewBox="-11.5 -10.23174 23 20.46348"
    width="18"
    height="18"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
  >
    <circle r="2.05" fill="currentColor" />
    <g stroke="currentColor">
      <ellipse rx="11" ry="4.2" />
      <ellipse rx="11" ry="4.2" transform="rotate(60)" />
      <ellipse rx="11" ry="4.2" transform="rotate(120)" />
    </g>
  </svg>
);
// Mapping des icônes pour plus de cachet visuel
const skillIcons: Record<string, React.ReactNode> = {
  "HTML/CSS": <Layout size={18} />,
  JavaScript: <Code2 size={18} />,
  React: <AtomIcon />, // SVG Custom ci-dessous
  TypeScript: <Settings2 size={18} />,
  "Tailwind CSS": <Palette size={18} />,
  "Node.js": <Globe size={18} />,
  PostgreSQL: <Database size={18} />,
  Figma: <Smartphone size={18} />,
  "Git/GitHub": <GithubIcon size={18} />, // Maintenant ça marche !
  "VS Code": <Terminal size={18} />,
  default: <Cpu size={18} />,
};

const getLevelLabel = (level: number) => {
  if (level >= 90) return "Expert";
  if (level >= 75) return "Avancé";
  if (level >= 60) return "Intermédiaire";
  return "Apprenti";
};
const skills = [
  // Frontend
  { name: "HTML/CSS", level: 95, category: "frontend" },
  { name: "JavaScript", level: 90, category: "frontend" },
  { name: "React", level: 90, category: "frontend" },
  { name: "TypeScript", level: 70, category: "frontend" },
  { name: "Tailwind CSS", level: 90, category: "frontend" },
  { name: "Angular", level: 50, category: "frontend" },
  // Backend
  { name: "Node.js", level: 80, category: "backend" },
  { name: "Express", level: 75, category: "backend" },
  { name: "MySQL", level: 70, category: "backend" },
  { name: "PostgreSQL", level: 70, category: "backend" },
  { name: "Socket IO", level: 60, category: "backend" },
  // Tools
  { name: "Git/GitHub", level: 90, category: "tools" },
  { name: "Figma", level: 85, category: "tools" },
  { name: "VS Code", level: 95, category: "tools" },
];

const categories = [
  { id: "tous", label: "Tous", icon: <Layers size={16} /> },
  { id: "frontend", label: "Frontend", icon: <Code2 size={16} /> },
  { id: "backend", label: "Backend", icon: <Terminal size={16} /> },
  { id: "tools", label: "Outils", icon: <Wrench size={16} /> },
];

const cardVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 },
  exit: { opacity: 0, scale: 0.95 },
};


export const SkillsSection = () => {
  const handleMouseMove = useSpotlight();
  const [activeCategory, setActiveCategory] = useState("tous");

  const filteredSkills = skills.filter(
    (skill) => activeCategory === "tous" || skill.category === activeCategory,
  );

  return (
    <section id="skills" className="py-32 px-6 relative overflow-hidden ">
      {/* Background Decor - Effet de profondeur */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-primary/10 blur-[150px] rounded-full -z-10" />
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-blue-500/10 blur-[150px] rounded-full -z-10" />

      <div className="max-w-6xl mx-auto">
        <header className="text-center mb-20">
          <motion.span
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            className="text-primary text-sm font-bold tracking-[0.2em] uppercase mb-4 block"
          >
            Compétences
          </motion.span>
          <h2 className="text-4xl md:text-6xl font-bold tracking-tighter">
            Mon arsenal{" "}
            <span className="text-primary italic font-serif">technique</span>
          </h2>
        </header>

        {/* Filtres avec indicateur glissant */}
        <div className="flex flex-wrap justify-center gap-2 mb-16 p-2 bg-secondary/20 backdrop-blur-md rounded-2xl w-fit mx-auto border border-border/50">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={cn(
                "relative flex items-center gap-2 px-6 py-2.5 rounded-xl transition-all duration-500",
                activeCategory === cat.id
                  ? "text-primary-foreground"
                  : "text-muted-foreground hover:text-foreground",
              )}
            >
              {activeCategory === cat.id && (
                <motion.div
                  layoutId="activeTab"
                  className="absolute inset-0 bg-primary rounded-xl -z-10 shadow-lg shadow-primary/30"
                  transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                />
              )}
              {cat.icon}
              <span className="text-sm font-semibold">{cat.label}</span>
            </button>
          ))}
        </div>

        {/* Grille */}
        <motion.div
          layout
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          <AnimatePresence mode="popLayout">
            {filteredSkills.map((skill) => (
              <motion.div
                key={skill.name}
                variants={cardVariants}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.3 }}
                layout
                className="group relative p-8 rounded-3xl bg-card/30 border border-border/50 backdrop-blur-xs hover:border-primary/50 transition-colors duration-500 overflow-hidden"
              >
                {/* 
  🎯 Effet "spotlight" :
  → Une lumière suit la souris au hover
*/}
                <div
                  className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500  bg-[radial-gradient(circle_at_var(--mouse-x)_var(--mouse-y),hsl(var(--primary)/0.15),transparent_80%)]"
                  onMouseMove={handleMouseMove}
                />

                <div className="relative z-10">
                  <div className="flex justify-between items-start mb-6">
                    <div className="p-3 rounded-2xl bg-primary/10 text-primary group-hover:scale-110 group-hover:bg-primary group-hover:text-white transition-all duration-500">
                      {skillIcons[skill.name] || skillIcons.default}
                    </div>
                    <div className="text-right">
                      <span className="block text-2xl font-bold tracking-tighter">
                        {skill.level}%
                      </span>
                      <span className="text-[10px] uppercase tracking-widest text-primary font-bold">
                        {getLevelLabel(skill.level)}
                      </span>
                    </div>
                  </div>

                  <h3 className="text-xl font-bold mb-4 group-hover:translate-x-1 transition-transform duration-300">
                    {skill.name}
                  </h3>

                  {/* Barre de progression stylisée */}
                  <div className="h-1.5 w-full bg-secondary/50 rounded-full overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      whileInView={{ width: `${skill.level}%` }}
                      viewport={{ once: true }}
                      transition={{ duration: 1.5, ease: [0.22, 1, 0.36, 1] }}
                      className="h-full bg-primary relative rounded-full"
                    >
                      {/* Animation de flux sur la barre */}
                      <motion.div
                        animate={{ x: ["-100%", "100%"] }}
                        transition={{
                          repeat: Infinity,
                          duration: 2,
                          ease: "linear",
                        }}
                        className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent w-1/2"
                      />
                    </motion.div>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
};
