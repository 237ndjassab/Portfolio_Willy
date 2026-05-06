import { ArrowDown } from "lucide-react";

export const HeroSection = () => {
  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center px-6 overflow-hidden"
    >
      {/* 🌌 Background décor */}
      <div className="absolute top-1/3 left-1/4 w-96 h-96 bg-primary/10 blur-[120px] rounded-full -z-10" />
      <div className="absolute bottom-1/3 right-1/4 w-96 h-96 bg-blue-500/10 blur-[120px] rounded-full -z-10" />

      <div className="max-w-4xl mx-auto text-center z-10">
        <div className="space-y-8">
          {/* 👋 Intro */}
          <p className="text-sm uppercase tracking-[0.3em] text-primary font-semibold opacity-0 animate-fade-in">
            Bienvenue
          </p>

          {/* 🧠 Headline */}
          <h1 className="text-4xl md:text-6xl font-bold tracking-tight leading-tight">
            <span className="block opacity-0 animate-fade-in">
              Salut, je suis
            </span>

            <span className="block text-primary opacity-0 animate-fade-in-delay-1">
              Ndjassab Willy
            </span>

            <span className="block text-gradient opacity-0 animate-fade-in-delay-2">
              Développeur Fullstack
            </span>
          </h1>

          {/* 📝 Description */}
          <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed opacity-0 animate-fade-in-delay-3">
            Je conçois des applications web et mobiles modernes, performantes
            et centrées sur l’expérience utilisateur.
          </p>

          {/* 🎯 CTA */}
          <div className="flex flex-wrap justify-center gap-4 pt-4 opacity-0 animate-fade-in-delay-4">
            <a href="#projects" className="cosmic-button">
              Voir mes projets
            </a>

            <a
              href="#contact"
              className="px-6 py-2 rounded-full border border-primary text-primary hover:bg-primary/10 transition-all duration-300 hover:scale-105 active:scale-95"
            >
              Me contacter
            </a>
          </div>
        </div>
      </div>

      {/* ⬇️ Scroll indicator */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center animate-bounce">
        <span className="text-xs uppercase tracking-widest text-muted-foreground mb-2">
          Scroll
        </span>
        <ArrowDown className="h-5 w-5 text-primary" />
      </div>
    </section>
  );
};