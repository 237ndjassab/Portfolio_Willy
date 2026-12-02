import { ArrowRight, ExternalLink } from "lucide-react";
import { motion } from "motion/react";

// On réutilise notre SVG GitHub "pixel-perfect"
const GithubIcon = () => (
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
  >
    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
    <path d="M9 18c-4.51 2-5-2-7-2" />
  </svg>
);

const projects = [
  {
    id: 1,
    title: "Entry Ecommerce Web ",
    description:
      "Une application de e-commerce complete avec interface utilisateur et interface admin pour la gestion des produits .",
    image: "/projects/HomePageEntry.png", // Image d'exemple
    tags: [
      "React Js",
      "TailwindCSS",
      "Node Js",
      "Framer Motion",
      "TypeScript",
      "Express",
    ],
    demoUrl: "https://entry.Jan2025.smartskills.ovh/home",
    githubUrl: "https://github.com/237ndjassab/ecommerce_projet",
  },
  {
    id: 2,
    title: "Entry Ecommerce API Backend",
    description:
      "API RESTful pour la gestion complète d'une plateforme e-commerce : authentification sécurisée (JWT), gestion du catalogue produits, panier et passage de commandes.",
    image: "/projects/EntryApi.png", // Image représentant la doc de l'API ou le schéma de la base de données
    tags: [
      "Node.js",
      "Express.js",
      "REST API",
      "JWT",
      "Prisma",
      "JavaScript",
    ],
    demoUrl: "#", // Remplace par l'URL du déploiement (Render, Railway...) ou de la doc Postman/Swagger si disponible
    githubUrl:
      "https://github.com/GetsmarterStudents/ecommerce_entry_api_getsmarter_react_jour_janvier_2025/tree/develop/src",
  },
  {
    id: 3,
    title: "ShortDrama Africa Dashboard",
    description:
      "Tableau de bord interactif de l'application mobile ShortDrama Africa, avec visualisation de données en temps réel.",
    image: "/projects/AcceuilShortDrama.png",
    tags: [
      "TypeScript",
      "React Js",
      "TailwindCSS",
      "Node Js",
      "Express",
      "Cloudinary",
    ],
    demoUrl: "https://short-drama-africa.vercel.app/admin/dashboard",
    githubUrl:
      "https://github.com/GetsmarterStudentProjects/ShortDramaAfrica_web/tree/master/ShortDrama_Africa",
  },
  {
    id: 4,
    title: "Application Mobile Shoea",
    description:
      "Interface mobile de l'application Entry. concus avec une implementation de chat en temps reel pour illustrer nos connaissance de Socket Io et Socket Io Client",
    image:
      "/projects/Shoe.png", // Remplace par le chemin réel de ton image ou mock
    tags: ["React Native", "Node.js", "Stripe", "Socket Io", "Express"],
    demoUrl: "#",
    githubUrl:
      "https://github.com/GetsmarterStudents/RN_shoea_jour_janvier_2025",
  },
  {
    id: 5,
    title: "ShortDrama Africa Mobile",
    description:
      "Application mobile de streaming de vidéos courtes (format vertical) avec intégration du paiement mobile money pour l'accès aux contenus premium.",
    image: "/projects/ShortDramaMobile.png", // Remplace par le chemin réel de ton image ou mock
    tags: [
      "React Native CLI",
      "TypeScript",
      "Node.js",
      "Prisma",
      "CamPay API",
      "Redux Toolkit",
    ],
    demoUrl: "#", // Ou lien vers la landing page / APK si disponible
    githubUrl:
      "https://github.com/GetsmarterStudentProjects/ShortDramaAfrica_mobile", // Ajuste selon l'URL exacte de ton dépôt
  },
  {
    id: 6,
    title: "ShortDrama Africa API Backend",
    description:
      "API RESTful robuste gérant l'authentification, le traitement des médias via Cloudinary, la gestion des abonnements et l'intégration des paiements mobile money via CamPay.",
    image: "/projects/ShortDramaApi.png", // Une illustration de ton schéma DB ou Swagger
    tags: [
      "Node.js",
      "Express.js",
      "Prisma ORM",
      "PostgreSQL",
      "REST API",
      "JWT",
    ],
    demoUrl: "#", // Ou le lien de ta doc Swagger / Postman
    githubUrl:
      "https://github.com/GetsmarterStudentProjects/ShortDramaAfrica_api/tree/develop", // Remplace par ton lien exact
  },
];

// Variantes pour l'animation de cascade (stagger)
// Ajoute "as const" ici pour verrouiller les types pour TypeScript
const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.2 },
  },
} as const; // <--- TRÈS IMPORTANT

const itemVariants = {
  hidden: { y: 20, opacity: 0 },
  visible: {
    y: 0,
    opacity: 1,
    transition: {
      duration: 0.5,
      ease: "easeOut", // Maintenant TS sait que c'est exactement "easeOut"
    },
  },
} as const; // <--- TRÈS IMPORTANT

export const ProjectsSection = () => {
  return (
    <section id="projects" className="py-32 px-6 relative overflow-hidden">
      {/* Background Decor */}
      <div className="absolute top-0 right-0 -z-10 w-96 h-96 bg-primary/5 blur-[120px] rounded-full" />
      <div className="absolute bottom-0 left-0 -z-10 w-96 h-96 bg-primary/5 blur-[120px] rounded-full" />

      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-20">
          <motion.h2
            initial={{ opacity: 0, y: -10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-bold mb-6 tracking-tight"
          >
            Projets{" "}
            <span className="text-primary italic font-serif">Sélectionnés</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-muted-foreground max-w-2xl mx-auto text-lg leading-relaxed"
          >
            Chaque réalisation est une fusion entre performance technique et
            design intuitif.
          </motion.p>
        </div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10"
        >
          {projects.map((project) => (
            <motion.div
              key={project.id}
              variants={itemVariants}
              className="group relative bg-card/50 backdrop-blur-sm rounded-3xl border border-border/50 overflow-hidden hover:border-primary/40 hover:shadow-2xl hover:shadow-primary/5 transition-all duration-500"
            >
              {/* Image Container */}
              <div className="relative h-60 overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-t from-background/80 to-transparent z-10 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover transition-transform duration-700 ease-in-out group-hover:scale-110"
                />

                {/* Liens flottants au hover */}
                <div className="absolute inset-0 z-20 flex items-center justify-center gap-4 translate-y-10 group-hover:translate-y-0 opacity-0 group-hover:opacity-100 transition-all duration-500">
                  <a
                    href={project.demoUrl}
                    className="p-3 rounded-full bg-white text-black hover:bg-primary hover:text-white transition-colors"
                  >
                    <ExternalLink size={20} />
                  </a>
                  <a
                    href={project.githubUrl}
                    className="p-3 rounded-full bg-white text-black hover:bg-primary hover:text-white transition-colors"
                  >
                    <GithubIcon />
                  </a>
                </div>
              </div>

              {/* Contenu */}
              <div className="p-8">
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-3 py-1 text-[10px] uppercase tracking-widest font-bold border border-primary/20 rounded-lg bg-primary/5 text-primary/80"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <h3 className="text-2xl font-bold mb-3 group-hover:text-primary transition-colors">
                  {project.title}
                </h3>
                <p className="text-muted-foreground/80 text-sm leading-relaxed mb-6">
                  {project.description}
                </p>

                <div className="pt-4 border-t border-border/40">
                  <a
                    href={project.demoUrl}
                    className="flex items-center gap-2 text-sm font-semibold group/link"
                  >
                    Voir le projet
                    <ArrowRight
                      size={16}
                      className="group-hover/link:translate-x-1 transition-transform"
                    />
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Call to action final */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-20 text-center"
        >
          <a
            href="https://github.com/237ndjassab"
            target="_blank"
            className="inline-flex items-center gap-3 px-8 py-4 rounded-2xl bg-secondary hover:bg-primary hover:text-white transition-all duration-300 font-bold shadow-sm"
          >
            Découvrir plus sur GitHub <GithubIcon />
          </a>
        </motion.div>
      </div>
    </section>
  );
};
