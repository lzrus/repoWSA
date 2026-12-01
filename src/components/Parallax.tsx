import React, { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useSpring, useTransform } from 'framer-motion';

interface ParallaxProps {
  children?: React.ReactNode;
  className?: string;
  /**
   * Amplitude du déplacement vertical en pixels pendant la traversée de l'écran.
   * Positif : l'élément remonte plus vite que la page ; négatif : il est « en retard ».
   */
  speed?: number;
  /** Légère rotation (en degrés) sur la même traversée, pour les motifs décoratifs. */
  rotate?: number;
}

/**
 * Déplace son contenu à une vitesse différente du défilement (effet de profondeur).
 * Désactivé automatiquement si l'utilisateur préfère réduire les animations.
 */
export const Parallax: React.FC<ParallaxProps> = ({ children, className, speed = 60, rotate = 0 }) => {
  const ref = useRef<HTMLDivElement>(null);
  const reduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const smooth = useSpring(scrollYProgress, { stiffness: 120, damping: 30, mass: 0.4 });
  const y = useTransform(smooth, [0, 1], [speed, -speed]);
  const r = useTransform(smooth, [0, 1], [-rotate, rotate]);

  return (
    <motion.div
      ref={ref}
      className={className}
      style={reduceMotion ? undefined : { y, rotate: rotate ? r : undefined }}
    >
      {children}
    </motion.div>
  );
};
