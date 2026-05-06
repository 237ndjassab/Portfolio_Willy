import { ArrowUp, Mail } from "lucide-react";
import { motion } from "motion/react";

// On recrée les icônes manquantes avec le style Lucide (strokeWidth={2})
const GithubIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="18"
    height="18"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
    <path d="M9 18c-4.51 2-5-2-7-2" />
  </svg>
);

const LinkedinIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="18"
    height="18"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect width="4" height="12" x="2" y="9" />
    <circle cx="4" cy="4" r="2" />
  </svg>
);

const TwitterIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="18"
    height="18"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z" />
  </svg>
);

export const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const socialLinks = [
    {
      icon: <GithubIcon />,
      href: "https://github.com/237ndjassab",
      label: "GitHub",
    },
    {
      icon: <LinkedinIcon />,
      href: "https://www.linkedin.com/in/willy-mcbrown-ndjassab-noumtchue-79203b322/",
      label: "LinkedIn",
    },
    {
      icon: <TwitterIcon />,
      href: "https://twitter.com/ton-profil",
      label: "Twitter",
    },
    {
      icon: <Mail size={18} />,
      href: "mailto:ndjassabwilly@gmail.com",
      label: "Email",
    },
  ];

  return (
    <footer className="relative mt-24 border-t border-border/40 bg-card/30 backdrop-blur-md">
      {/* Effet de lueur subtile en haut du footer */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-3xl h-px bg-gradient-to-r from-transparent via-primary/50 to-transparent" />

      <div className="max-w-7xl mx-auto px-6 py-12">
        <div className="flex flex-col md:flex-row justify-between items-center gap-8">
          {/* Section Branding */}
          <div className="flex flex-col items-center md:items-start gap-2">
            <span className="text-xl font-bold tracking-tighter bg-gradient-to-r from-primary to-primary/60 bg-clip-text text-transparent">
              ndjassabwilly@gmail.com
            </span>
            <p className="text-sm text-muted-foreground/80 font-medium">
              &copy; {new Date().getFullYear()} — Conçu avec passion.
            </p>
          </div>

          {/* Section Réseaux Sociaux */}
          <div className="flex items-center gap-3">
            {socialLinks.map((link, index) => (
              <motion.a
                key={index}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ y: -3, scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                className="p-3 rounded-xl bg-secondary/50 border border-border/50 hover:border-primary/30 hover:text-primary transition-all duration-300"
                aria-label={link.label}
              >
                {link.icon}
              </motion.a>
            ))}
          </div>

          {/* Bouton Retour en haut */}
          <motion.button
            onClick={scrollToTop}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="group flex items-center gap-2 px-4 py-2 rounded-full bg-primary text-primary-foreground font-medium shadow-lg shadow-primary/20 hover:shadow-primary/40 transition-all duration-300"
          >
            <span className="text-sm">Retour en haut</span>
            <ArrowUp
              size={18}
              className="group-hover:-translate-y-1 transition-transform"
            />
          </motion.button>
        </div>

        {/* Mentions légales */}
        <div className="mt-12 pt-8 border-t border-border/20 flex flex-col sm:flex-row justify-center gap-6 text-[11px] uppercase tracking-widest text-muted-foreground/50">
          <a href="#" className="hover:text-primary transition-colors">
            Politique de Confidentialité
          </a>
          <a href="#" className="hover:text-primary transition-colors">
            Conditions d'utilisation
          </a>
        </div>
      </div>
    </footer>
  );
};
