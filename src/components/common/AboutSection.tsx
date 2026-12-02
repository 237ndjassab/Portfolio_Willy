import { Briefcase, Code, User } from "lucide-react";

const features = [
  {
    icon: Code,
    title: "Développement Web",
    description:
      "Création de sites et d’applications web modernes, performantes et entièrement responsives.",
  },
  {
    icon: User,
    title: "UI/UX Design",
    description:
      "Conception d’interfaces élégantes, intuitives et centrées sur l’expérience utilisateur.",
  },
  {
    icon: Briefcase,
    title: "Gestion de projet",
    description:
      "Pilotage complet de projets digitaux, de l’analyse au déploiement avec méthodologie agile.",
  },
];

export const AboutSection = () => {
  return (
    <section id="about" className="relative py-32 px-6 overflow-hidden">
      {/* 🌌 Background décor */}
      <div className="absolute top-0 left-1/3 w-96 h-96 bg-primary/10 blur-[120px] rounded-full -z-10" />
      <div className="absolute bottom-0 right-1/3 w-96 h-96 bg-blue-500/10 blur-[120px] rounded-full -z-10" />

      <div className="max-w-6xl mx-auto">
        {/* 🧠 Header */}
        <header className="text-center mb-20">
          <span className="text-sm uppercase tracking-[0.2em] text-primary font-semibold">
            À propos
          </span>

          <h2 className="text-4xl md:text-6xl font-bold mt-4 tracking-tight">
            Qui suis-je ?
          </h2>
        </header>

        <div className="grid md:grid-cols-2 gap-16 items-center">
          {/* 📝 Texte */}
          <div className="space-y-6">
            <h3 className="text-2xl md:text-3xl font-semibold leading-tight">
              Développeur{" "}
              <span className="text-primary">Fullstack JavaScript</span>
              <br />
              Web & Mobile
            </h3>

            <p className="text-muted-foreground leading-relaxed">
              Avec plus de 2 ans d’expérience en développement web et mobile, je
              conçois des applications modernes en utilisant JavaScript et ses
              frameworks les plus performants.
            </p>

            <p className="text-muted-foreground leading-relaxed">
              Passionné par les interfaces élégantes et les expériences fluides,
              je m’efforce de transformer des idées complexes en solutions
              simples, efficaces et esthétiques.
            </p>

            {/* 🎯 CTA */}
            <div className="flex flex-wrap gap-4 pt-6">
              <a href="#contact" className="cosmic-button">
                Me contacter
              </a>

              <a
                href="/NDJASSAB_NOUMTCHUE_WILLY.zip"
                // target="_blank"
                download
                className="px-6 py-2 rounded-full border border-primary text-primary hover:bg-primary/10 transition-all duration-300 hover:scale-105 active:scale-95"
              >
                Voir mon CV
              </a>
            </div>
          </div>

          {/* 💼 Cards */}
          <div className="grid gap-6">
            {features.map((feature, index) => {
              const Icon = feature.icon;

              return (
                <div
                  key={index}
                  className="group relative p-6 rounded-2xl border border-border/50 bg-card/40 backdrop-blur-sm hover:border-primary/40 transition-all duration-500 overflow-hidden"
                >
                  {/* ✨ glow hover */}
                  <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 bg-primary/5" />

                  <div className="relative z-10 flex items-start gap-4">
                    <div className="p-3 rounded-xl bg-primary/10 text-primary group-hover:bg-primary group-hover:text-white transition-all duration-500">
                      <Icon className="w-5 h-5" />
                    </div>

                    <div>
                      <h4 className="text-lg font-semibold mb-1">
                        {feature.title}
                      </h4>
                      <p className="text-sm text-muted-foreground leading-relaxed">
                        {feature.description}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
