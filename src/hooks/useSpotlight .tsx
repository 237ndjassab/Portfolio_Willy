import { useRef } from "react";

//version pedagogique pour comprendre l'animation 

/**
 * 📍 Met à jour la position de la souris dans la carte
 * → Permet de déplacer la lumière (spotlight)
 */
// const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
//   const element = e.currentTarget;

//   // 📦 Récupère la position et taille de la carte
//   const rect = element.getBoundingClientRect();

//   // 📐 Position de la souris RELATIVE à la carte
//   const x = e.clientX - rect.left;
//   const y = e.clientY - rect.top;

//   // 🎨 On enregistre ces valeurs dans des variables CSS
//   element.style.setProperty("--mouse-x", `${x}px`);
//   element.style.setProperty("--mouse-y", `${y}px`);
// };




/**
 * 🎯 Hook pour créer un effet "spotlight"
 * → Une lumière suit la souris sur un élément
 */
export const useSpotlight = () => {
  // 📌 Stocke l'id de la frame en cours (pour éviter trop d'updates)
  const animationFrameId = useRef<number | null>(null);

  /**
   * 📍 Fonction appelée quand la souris bouge
   */
  const handleMouseMove = (event: React.MouseEvent<HTMLDivElement>) => {
    const element = event.currentTarget;

    // ⛔ Si une animation est déjà en cours, on ignore
    if (animationFrameId.current !== null) return;

    // 🎬 On limite les updates à 60fps avec requestAnimationFrame
    animationFrameId.current = requestAnimationFrame(() => {
      // 📦 Récupère la position de l'élément
      const elementBounds = element.getBoundingClientRect();

      // 🖱️ Position de la souris dans l'élément
      const mouseX = event.clientX - elementBounds.left;
      const mouseY = event.clientY - elementBounds.top;

      // 🎨 On met à jour les variables CSS
      element.style.setProperty("--mouse-x", `${mouseX}px`);
      element.style.setProperty("--mouse-y", `${mouseY}px`);

      // 🔁 On libère pour permettre la prochaine frame
      animationFrameId.current = null;
    });
  };

  return handleMouseMove;
};