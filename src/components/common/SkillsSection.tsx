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
// Petit SVG pour l'icône Next.js (Lucide n'en a pas de officielle)
const NextIcon = () => (
  <svg
    viewBox="0 0 180 180"
    width="18" // Aligné sur AtomIcon
    height="18" // Aligné sur AtomIcon
    fill="none" // Standard pour les icônes de type Lucide
    xmlns="http://w3.org"
  >
    <mask
      id="next-mask"
      maskUnits="userSpaceOnUse"
      x="0"
      y="0"
      width="180"
      height="180"
      style={{ maskType: 'alpha' }}
    >
      {/* Le cercle blanc dans le masque délimite la forme ronde externe */}
      <circle cx="90" cy="90" r="90" fill="white" />
    </mask>
    <g mask="url(#next-mask)">
      {/* Le fond du cercle prend la couleur du texte actuel */}
      <circle cx="90" cy="90" r="90" fill="currentColor" />
      {/* Le "N" se dessine en transparence grâce aux dégradés inversés */}
      <path
        d="M149.508 157.52L69.142 54H54V125.97H66.113V68.956L139.055 162.668C142.677 161.417 146.177 159.59 149.508 157.52Z"
        fill="url(#next-gradient-1)"
      />
      <rect
        x="116.19"
        y="54"
        width="12.103"
        height="71.97"
        fill="url(#next-gradient-2)"
      />
    </g>
    <defs>
      {/* Utilisation de la couleur de fond du parent pour créer le contraste du logo */}
      <linearGradient
        id="next-gradient-1"
        x1="109"
        y1="54"
        x2="144.5"
        y2="160.5"
        gradientUnits="userSpaceOnUse"
      >
        <stop stopColor="canvas" /> 
        <stop offset="1" stopColor="canvas" stopOpacity="0" />
      </linearGradient>
      <linearGradient
        id="next-gradient-2"
        x1="122.242"
        y1="54"
        x2="122.242"
        y2="125.97"
        gradientUnits="userSpaceOnUse"
      >
        <stop stopColor="canvas" />
        <stop offset="1" stopColor="canvas" stopOpacity="0" />
      </linearGradient>
    </defs>
  </svg>
);

// SVG Docker
const DockerIcon = (props: any) => (
  <svg
    viewBox="0 0 24 24"
    width="20"
    height="20"
    fill="currentColor"
    xmlns="http://www.w3.org/2000/svg"
    {...props}
  >
    <path d="M13.983 11.078h2.119V9.017h-2.119v2.061Zm-2.42 0h2.12V9.017h-2.12v2.061Zm-2.419 0h2.119V9.017H9.144v2.061Zm-2.42 0h2.12V9.017h-2.12v2.061Zm-2.419 0h2.119V9.017H6.305v2.061Zm4.839-2.362h2.119V6.655h-2.119v2.061Zm-2.42 0h2.12V6.655h-2.12v2.061Zm-2.419 0h2.119V6.655H6.305v2.061Zm2.419-2.362h2.119V4.293H8.724v2.061Zm14.927 5.05c-.607-.412-1.97-.556-3.009-.25-.126-1.022-.745-1.91-1.88-2.687l-.655-.436-.436.654c-.548.823-.755 1.973-.627 3.025.102.668.386 1.27.822 1.731-1.64.947-3.154.73-9.929.73H.39c-.263 1.51-.263 3.106.27 4.555.72 1.91 2.133 3.4 4.177 4.17 3.09 1.16 6.67.93 9.69-.38 2.08-.9 3.67-2.49 4.6-4.54.69-1.53.91-3.18.8-4.81 1.4.1 2.69-.37 3.65-1.37l.49-.51-.41-.42Z" />
  </svg>
);

// SVG Linux
const LinuxIcon = (props: any) => (
  <svg
    viewBox="0 0 24 24"
    width="20"
    height="20"
    fill="currentColor"
    xmlns="http://www.w3.org/2000/svg"
    {...props}
  >
    <path d="M12 2c-2.2 0-3.5 1.8-3.5 4.5 0 1.5.2 2.8.7 3.8-1.8 1.2-3.7 3.4-4.8 5.7-.6 1.3-.2 2.7.8 3.3.7.4 1.5.3 2.1-.1.4.8 1.1 1.3 2 1.3h5.4c.9 0 1.6-.5 2-1.3.6.4 1.4.5 2.1.1 1-.6 1.4-2 .8-3.3-1.1-2.3-3-4.5-4.8-5.7.5-1 .7-2.3.7-3.8C15.5 3.8 14.2 2 12 2Zm-2 5.2a.8.8 0 1 1 0-1.6.8.8 0 0 1 0 1.6Zm4 0a.8.8 0 1 1 0-1.6.8.8 0 0 1 0 1.6Zm-4 2.1c1.3.6 2.7.6 4 0-.3 1.2-1 2-2 2s-1.7-.8-2-2ZM7.1 16.1c.5-.8 1.2-1.5 1.9-2 .5.6 1.2 1 2 1h2c.8 0 1.5-.4 2-1 .7.5 1.4 1.2 1.9 2 .5.9.2 1.7-.4 2.1-.6.4-1.3.1-1.8-.4-.4.7-1.1 1.1-1.9 1.1h-1.6c-.8 0-1.5-.4-1.9-1.1-.5.5-1.2.8-1.8.4-.6-.4-.9-1.2-.4-2.1Z" />
  </svg>
);

// SVG Photoshop
const PhotoshopIcon = (props: any) => (
  <svg
    viewBox="0 0 24 24"
    width="20"
    height="20"
    xmlns="http://www.w3.org/2000/svg"
    {...props}
  >
    <rect width="24" height="24" rx="4" fill="#001E36" />
    <path
      fill="#31A8FF"
      d="M5 5h5.1c3.1 0 4.8 1.7 4.8 4.3s-1.8 4.3-4.8 4.3H7.8V19H5V5Zm2.8 6.2h2.1c1.4 0 2.2-.7 2.2-1.9s-.8-1.9-2.2-1.9H7.8v3.8ZM16 18.7l1.1-2c.6.4 1.4.7 2.1.7.5 0 .8-.2.8-.5 0-.4-.4-.6-1.2-.9-1.6-.6-2.5-1.3-2.5-2.8 0-1.6 1.2-2.6 3.1-2.6 1.1 0 2.1.3 2.9.9l-1.1 2c-.6-.4-1.2-.6-1.8-.6-.5 0-.7.2-.7.5 0 .3.4.5 1.2.8 1.6.6 2.6 1.4 2.6 2.9 0 1.6-1.2 2.7-3.2 2.7-1.2 0-2.4-.4-3.3-1.1Z"
    />
  </svg>
);

// SVG Adobe XD
const AdobeXDIcon = (props: any) => (
  <svg
    viewBox="0 0 24 24"
    width="20"
    height="20"
    xmlns="http://www.w3.org/2000/svg"
    {...props}
  >
    <rect width="24" height="24" rx="4" fill="#470137" />
    <path
      fill="#FF61F6"
      d="m5 7 3.3 5-3.5 5h3.1l2-3.1 2 3.1H15l-3.5-5L15 7h-3.1l-2 3.1L8 7H5Zm10.5 0v10h2.7c3 0 4.8-1.9 4.8-5s-1.8-5-4.8-5h-2.7Zm2.7 7.8V9.2h.1c1.4 0 2.1 1 2.1 2.8s-.7 2.8-2.1 2.8h-.1Z"
    />
  </svg>
);

// Mapping des icônes pour plus de cachet visuel
const skillIcons: Record<string, React.ReactNode> = {
  "HTML/CSS": <Layout size={18} />,
  JavaScript: <Code2 size={18} />,
  React: <AtomIcon />, // SVG Custom ci-dessous
  "Next.js": <NextIcon />, // SVG Custom ci-dessous
  TypeScript: <Settings2 size={18} />,
  "Tailwind CSS": <Palette size={18} />,
  "Node.js": <Globe size={18} />,
  PostgreSQL: <Database size={18} />,
  Figma: <Smartphone size={18} />,
  "Git/GitHub": <GithubIcon size={18} />, // Maintenant ça marche !
  "VS Code": <Terminal size={18} />,
   Docker: <DockerIcon />,
  Linux: <LinuxIcon />,
  Photoshop: <PhotoshopIcon />,
  "Adobe XD": <AdobeXDIcon />,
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
  { name: "TypeScript", level: 80, category: "frontend" },
  { name: "Tailwind CSS", level: 90, category: "frontend" },
  { name: "Angular", level: 60, category: "frontend" },
  { name: "Next.js", level: 70, category: "frontend" },
  // Backend
  { name: "Node.js", level: 80, category: "backend" },
  { name: "Express", level: 80, category: "backend" },
  { name: "MySQL", level: 70, category: "backend" },
  { name: "PostgreSQL", level: 70, category: "backend" },
  { name: "Socket IO", level: 70, category: "backend" },
  // Tools
  { name: "Git/GitHub", level: 90, category: "tools" },
  { name: "Figma", level: 85, category: "tools" },
  { name: "VS Code", level: 95, category: "tools" },
  { name: "Docker", level: 70, category: "tools" },
  { name: "Adobe XD", level: 70, category: "tools" },
  { name: "Photoshop", level: 70, category: "tools" },
  { name: "Linux", level: 70, category: "tools" },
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
