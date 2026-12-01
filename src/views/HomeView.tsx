import React, { useState } from 'react';
import { motion, useInView, useMotionValue, useTransform, animate, useScroll, useReducedMotion } from 'framer-motion';
import { useRef, useEffect } from 'react';
import {
  Languages,
  FileSpreadsheet,
  Palette,
  ArrowRight,
  Phone,
  MapPin,
  CheckCircle2,
  ChevronDown,
  ChevronUp
} from 'lucide-react';
import { COURSES } from '../data/coursesData';
import { WSA_CONTACT_INFO, WSA_PILLARS, FAQ_ITEMS } from '../data/wsaInfoData';
import { StackedFormationCards } from '../components/StackedFormationCards';
import { NewsCarousel } from '../components/NewsCarousel';
import { Parallax } from '../components/Parallax';

const sectionVariants = {
  hidden: { opacity: 0, y: 50 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.4 } }
};

const AnimatedCounter =({ value, suffix = '', duration = 2 }: { value: number; suffix?: string; duration?: number }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });
  const count = useMotionValue(0);
  const rounded = useTransform(count, (latest) => Math.round(latest));

  useEffect(() => {
    if (isInView) {
      const controls = animate(count, value, { duration: duration, ease: "easeOut" });
      return () => controls.stop();
    }
  }, [isInView, count, value, duration]);

  return (
    <motion.span
      ref={ref}
      initial={{ opacity: 0 }}
      animate={isInView ? { opacity: 1 } : { opacity: 0 }}
      transition={{ duration: 0.5 }}
    >
      <motion.span>{rounded}</motion.span>
      {suffix}
    </motion.span>
  );
};

// Courbe « ease out » douce utilisée pour les entrées
const EASE_OUT = [0.22, 1, 0.36, 1] as const;

const HeroSection: React.FC<{ scrollToSection: (id: string) => void }> = ({ scrollToSection }) => {
  const reduceMotion = useReducedMotion();
  const { scrollY } = useScroll();
  // Parallaxe : le fond descend plus lentement que la page, le contenu s'estompe
  const bgY = useTransform(scrollY, [0, 700], [0, 210]);
  const contentY = useTransform(scrollY, [0, 600], [0, -60]);
  const contentOpacity = useTransform(scrollY, [0, 450], [1, 0.15]);

  // Révélation ligne par ligne du titre (chaque phrase sort d'un masque)
  const titleLines = ['Développez vos compétences.', 'Construisez votre avenir.'];
  const enter = (delay: number) =>
    reduceMotion
      ? {}
      : {
          initial: { opacity: 0, y: 28 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.8, delay, ease: EASE_OUT }
        };

  return (
    <section id="home" className="relative py-20 sm:py-28 lg:py-32 overflow-hidden bg-[#29245B]">
      {/* Fond : zoom lent (Ken Burns) à l'ouverture + parallaxe au défilement */}
      <motion.div
        className="absolute inset-x-0 -top-[35%] bottom-0 bg-cover bg-center sm:bg-[center_top_20%] bg-no-repeat"
        style={{ backgroundImage: "url('/backg.png')", y: reduceMotion ? 0 : bgY }}
        initial={reduceMotion ? false : { scale: 1.18 }}
        animate={{ scale: 1 }}
        transition={{ duration: 6, ease: 'easeOut' }}
      />
      <motion.div
        className="absolute inset-0 bg-gradient-to-r from-[#29245B] via-[#29245B]/90 to-[#29245B]/65 lg:to-[#29245B]/40"
        initial={reduceMotion ? false : { opacity: 0.6 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1.2 }}
      />

      <motion.div
        className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"
        style={reduceMotion ? undefined : { y: contentY, opacity: contentOpacity }}
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-8 space-y-6 text-left">
            <h1 className="text-4xl sm:text-5xl lg:text-[3.25rem] font-heading font-extrabold text-white tracking-tight leading-[1.15]">
              {titleLines.map((line, i) => (
                <span key={line} className="block overflow-hidden pb-1">
                  <motion.span
                    className="block"
                    initial={reduceMotion ? false : { y: '110%' }}
                    animate={{ y: 0 }}
                    transition={{ duration: 0.9, delay: 0.35 + i * 0.18, ease: EASE_OUT }}
                  >
                    {line}
                  </motion.span>
                </span>
              ))}
            </h1>

            {/* Trait jaune qui se dessine */}
            <motion.div
              className="h-1 w-24 bg-[#FFE600] rounded-full origin-left"
              initial={reduceMotion ? false : { scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 0.7, delay: 0.9, ease: EASE_OUT }}
            />

            <motion.p className="text-base sm:text-lg text-slate-100 leading-relaxed max-w-xl" {...enter(1.0)}>
              Apprenez de nouvelles langues, maîtrisez les outils numériques et développez votre créativité grâce à des formations adaptées à vos ambitions.
            </motion.p>
            <motion.div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 pt-2" {...enter(1.2)}>
              <button
                onClick={() => scrollToSection('courses')}
                className="px-8 py-3.5 text-base font-bold text-[#171717] bg-[#FFE600] hover:bg-[#ebd300] active:scale-[0.98] rounded-[16px] shadow-md transition-all flex items-center justify-center gap-2 cursor-pointer"
              >
                <span>Découvrir les formations</span>
                <ArrowRight className="w-5 h-5" />
              </button>
              <button
                onClick={() => scrollToSection('contact')}
                className="px-7 py-3.5 text-base font-semibold text-white bg-white/10 hover:bg-white/20 border border-white/30 backdrop-blur-xs rounded-[16px] transition-colors flex items-center justify-center cursor-pointer"
              >
                <span>Nous contacter</span>
              </button>
            </motion.div>
          </div>
          <div className="hidden lg:block lg:col-span-4" />
        </div>
      </motion.div>
    </section>
  );
};

export const HomeView: React.FC = () => {
  const [formData, setFormData] = useState({
    nom: '',
    telephone: '',
    formation: '',
    objet: 'information',
    message: ''
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSent, setIsSent] = useState(false);
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(null);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'langues':
        return <Languages className="w-8 h-8 text-[#00A6D6]" />;
      case 'bureautique':
        return <FileSpreadsheet className="w-8 h-8 text-[#29245B]" />;
      case 'design':
        return <Palette className="w-8 h-8 text-[#29245B]" />;
      default:
        return <Languages className="w-8 h-8 text-[#00A6D6]" />;
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const errs: Record<string, string> = {};
    if (!formData.nom.trim()) errs.nom = 'Le nom est requis.';
    if (!formData.telephone.trim()) errs.telephone = 'Le téléphone est requis.';
    if (!formData.message.trim()) errs.message = 'Le message est requis.';
    setErrors(errs);

    if (Object.keys(errs).length > 0) return;

    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSent(true);
      setFormData({ nom: '', telephone: '', formation: '', objet: 'information', message: '' });
    }, 800);
  };

  return (
    <div>

      {/* 1. HERO */}
      <HeroSection scrollToSection={scrollToSection} />

      {/* 2. À PROPOS */}
      <motion.section
        id="about"
        className="relative overflow-hidden bg-white py-20 lg:py-24"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
        variants={sectionVariants}
      >
        {/* Motifs décoratifs */}
        <div aria-hidden="true" className="pointer-events-none absolute inset-0">
          {/* Trame de points en fond, estompée vers le centre */}
          <div
            className="absolute inset-0 opacity-[0.07]"
            style={{
              backgroundImage: 'radial-gradient(#29245B 1.2px, transparent 1.2px)',
              backgroundSize: '22px 22px',
              maskImage: 'radial-gradient(ellipse at center, transparent 35%, black 85%)',
              WebkitMaskImage: 'radial-gradient(ellipse at center, transparent 35%, black 85%)'
            }}
          />

          <Parallax className="absolute inset-0" speed={90}>
            {/* Angle haut droit : feuille bleu clair + anneau jaune */}
            <svg viewBox="0 0 480 480" className="absolute -top-28 -right-28 w-52 sm:w-60 -rotate-90">
              <path d="M240 480a240 240 0 0 0 240-240L240 0A240 240 0 0 0 0 240l240 240Z" fill="#00A6D6" fillOpacity="0.85" />
            </svg>
            <div className="absolute top-6 right-20 sm:right-28 w-20 h-20 rounded-full border-[8px] border-[#FFE600]/70" />
            <div className="absolute top-28 right-6 w-3.5 h-3.5 rounded-full bg-[#29245B]" />
          </Parallax>

          <Parallax className="absolute inset-0" speed={-60}>
            {/* Angle haut gauche : grille de points jaunes */}
            <div
              className="absolute top-10 left-6 w-36 h-24"
              style={{
                backgroundImage: 'radial-gradient(#FFE600 2px, transparent 2px)',
                backgroundSize: '16px 16px'
              }}
            />
          </Parallax>

          <Parallax className="absolute inset-0" speed={110}>
            {/* Angle bas gauche : feuille bleu marine + cercle jaune pâle */}
            <svg viewBox="0 0 480 480" className="absolute -bottom-28 -left-28 w-48 sm:w-60">
              <path d="M240 480a240 240 0 0 0 240-240L240 0A240 240 0 0 0 0 240l240 240Z" fill="#29245B" />
            </svg>
            <div className="absolute -bottom-12 left-40 sm:left-56 w-24 h-24 rounded-full bg-[#FFE600]/25" />
          </Parallax>

          <Parallax className="absolute inset-0" speed={-80}>
            {/* Angle bas droit : croix et petits cercles */}
            <svg viewBox="0 0 24 24" className="absolute bottom-14 right-10 w-8 h-8 text-[#00A6D6]/50" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round">
              <path d="M12 4v16M4 12h16" />
            </svg>
            <svg viewBox="0 0 24 24" className="absolute bottom-28 right-24 w-5 h-5 text-[#FFE600]" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round">
              <path d="M12 4v16M4 12h16" />
            </svg>
            <div className="absolute bottom-8 right-40 w-3 h-3 rounded-full border-2 border-[#29245B]/40" />
          </Parallax>

        </div>

        <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12 lg:space-y-16">
          {/* Titre centré avec soulignement */}
          <div className="text-center space-y-3">
            <h2 className="text-3xl sm:text-4xl font-heading font-bold text-[#29245B] tracking-tight">
              À propos
            </h2>
            <div className="w-24 h-1 bg-[#00A6D6] rounded-full mx-auto" />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            {/* Texte (citation) + CTA */}
            <div className="text-center space-y-8">
              <p className="text-lg sm:text-xl text-slate-700 leading-relaxed max-w-lg mx-auto">
                « WSA accompagne les étudiants et les professionnels dans l'acquisition de compétences utiles et immédiatement applicables. Notre centre met la pratique au cœur de chaque séance pour vous donner confiance en vos capacités et vous préparer aux opportunités de demain. »
              </p>

              {/* Statistiques */}
              <div className="flex flex-wrap justify-center gap-4 pt-2">
                <div className="min-w-[150px] bg-[#29245B] border-b-4 border-[#FFE600] rounded-xl px-6 py-4 shadow-lg shadow-[#29245B]/20">
                  <div className="text-2xl sm:text-3xl font-bold text-[#FFE600]">
                    <AnimatedCounter value={500} suffix="+" duration={3} />
                  </div>
                  <div className="text-xs font-medium text-white mt-1">Apprenants formés</div>
                </div>
                <div className="min-w-[150px] bg-[#29245B] border-b-4 border-[#00A6D6] rounded-xl px-6 py-4 shadow-lg shadow-[#29245B]/20">
                  <div className="text-2xl sm:text-3xl font-bold text-[#FFE600]">
                    <AnimatedCounter value={10} suffix="+" duration={2} />
                  </div>
                  <div className="text-xs font-medium text-white mt-1">Années d'expérience</div>
                </div>
              </div>
            </div>

            {/* 3 images verticales arrondies, celle du milieu décalée vers le haut */}
            <div className="grid grid-cols-3 gap-3 sm:gap-4 items-center max-w-md lg:max-w-none mx-auto w-full">
              <Parallax speed={40}>
                <img
                  src="/image1.jpg"
                  alt="Centre de formation WSA"
                  className="w-full h-56 sm:h-72 object-cover rounded-[2rem] mt-10"
                />
              </Parallax>
              <Parallax speed={-25}>
                <img
                  src="/626355672_1584109426274991_6613557223738804925_n.jpg"
                  alt="Formateur du centre WSA"
                  className="w-full h-64 sm:h-80 object-cover object-top rounded-[2rem] -mt-8"
                />
              </Parallax>
              <Parallax speed={55}>
                <img
                  src="/895029007_1822925062393425_5446619043352869_n.jpg"
                  alt="La communauté WSA"
                  className="w-full h-56 sm:h-72 object-cover rounded-[2rem] mt-10"
                />
              </Parallax>
            </div>
          </div>
        </div>
      </motion.section>

      {/* 3. NOS FORMATIONS */}
      <motion.section
        id="courses"
        className="bg-[#F5F7FA] py-20 lg:py-24 border-y border-slate-200"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
        variants={sectionVariants}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="text-center max-w-2xl mx-auto space-y-3">
            <h2 className="text-3xl sm:text-4xl font-heading font-bold text-[#29245B] tracking-tight">
              Nos formations
            </h2>
            <p className="text-slate-600 text-sm sm:text-base">
              Des formations pratiques pour progresser et booster vos projets professionnels.
            </p>
          </div>

          <StackedFormationCards scrollToSection={scrollToSection} />
        </div>
      </motion.section>

      {/* 4. POURQUOI CHOISIR WSA ? — split photo + liste numérotée */}
      <section className="relative overflow-hidden bg-[#29245B] py-20 lg:py-28">
        {/* Motifs décoratifs */}
        <div aria-hidden="true" className="pointer-events-none absolute inset-0">
          <div
            className="absolute inset-0 opacity-[0.08]"
            style={{
              backgroundImage: 'radial-gradient(#FFFFFF 1.2px, transparent 1.2px)',
              backgroundSize: '22px 22px',
              maskImage: 'radial-gradient(ellipse at center, transparent 40%, black 90%)',
              WebkitMaskImage: 'radial-gradient(ellipse at center, transparent 40%, black 90%)'
            }}
          />
          <Parallax className="absolute inset-0" speed={70}>
            <div className="absolute -top-24 -right-24 w-72 h-72 rounded-full border-[28px] border-[#00A6D6]/15" />
          </Parallax>
          <Parallax className="absolute inset-0" speed={-50}>
            <svg viewBox="0 0 480 480" className="absolute -bottom-28 -left-28 w-56 sm:w-64">
              <path d="M240 480a240 240 0 0 0 240-240L240 0A240 240 0 0 0 0 240l240 240Z" fill="#FFE600" fillOpacity="0.9" />
            </svg>
          </Parallax>
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 lg:gap-20 items-center">

            {/* Gauche : titre + photo + badge */}
            <motion.div
              className="space-y-8"
              initial={{ opacity: 0, x: -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className="space-y-4">
                <span className="inline-block text-xs font-bold uppercase tracking-[0.2em] text-[#00A6D6]">
                  Nos atouts
                </span>
                <h2 className="text-3xl sm:text-4xl lg:text-5xl font-heading font-bold text-white tracking-tight leading-tight">
                  Pourquoi choisir <span className="text-[#FFE600]">WSA</span> ?
                </h2>
                <p className="text-slate-300 text-base max-w-md">
                  Une pédagogie simple et concrète, orientée vers vos résultats.
                </p>
              </div>

              <div className="relative max-w-lg pb-8 pr-6">
                <Parallax speed={25}>
                  <img
                    src="/salleinfo.jpg"
                    alt="Apprenants en séance pratique au centre WSA"
                    loading="lazy"
                    className="w-full h-64 sm:h-80 object-cover rounded-3xl shadow-2xl"
                  />
                </Parallax>
                {/* Badge */}
                <div className="absolute bottom-0 right-0 bg-[#FFE600] text-[#29245B] rounded-2xl px-6 py-4 shadow-xl">
                  <div className="text-3xl font-heading font-extrabold leading-none">
                    <AnimatedCounter value={500} suffix="+" duration={2.5} />
                  </div>
                  <div className="text-xs font-semibold mt-1">Apprenants formés</div>
                </div>
              </div>
            </motion.div>

            {/* Droite : liste numérotée 01 → 04 */}
            <ol className="divide-y divide-white/10 border-y border-white/10">
              {WSA_PILLARS.map((pillar, index) => (
                <motion.li
                  key={pillar.title}
                  className="group flex gap-6 py-7"
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.5 }}
                  transition={{ duration: 0.6, delay: index * 0.12, ease: [0.22, 1, 0.36, 1] }}
                >
                  <span className="text-4xl sm:text-5xl font-heading font-extrabold text-[#FFE600] leading-none w-16 shrink-0 transition-transform duration-300 group-hover:-translate-y-1">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <div className="space-y-2">
                    <h3 className="text-lg sm:text-xl font-heading font-bold text-white transition-colors duration-300 group-hover:text-[#FFE600]">
                      {pillar.title}
                    </h3>
                    <p className="text-sm text-slate-300 leading-relaxed">
                      {pillar.description}
                    </p>
                  </div>
                </motion.li>
              ))}
            </ol>

          </div>
        </div>
      </section>

      {/* 4b. ACTUALITÉS */}
      <motion.section
        id="actualites"
        className="bg-[#F5F7FA] py-20 lg:py-24 border-y border-slate-200"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.1 }}
        variants={sectionVariants}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="text-center max-w-2xl mx-auto space-y-3">
            <h2 className="text-3xl sm:text-4xl font-heading font-bold text-[#29245B] tracking-tight">
              Nos actualités
            </h2>
            <div className="w-24 h-1 bg-[#00A6D6] rounded-full mx-auto" />
            <p className="text-slate-600 text-sm sm:text-base pt-2">
              Cours pratiques, ateliers d'expression et cérémonies de remise de certificats : suivez les dernières nouvelles du centre WSA.
            </p>
          </div>

          <NewsCarousel />
        </div>
      </motion.section>

      {/* 5. FAQ */}
      <motion.section
        className="bg-white py-20 lg:py-24 border-t border-slate-200"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
        variants={sectionVariants}
      >
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="text-center space-y-3">
            <h2 className="text-3xl sm:text-4xl font-heading font-bold text-[#29245B] tracking-tight">
              Questions fréquentes
            </h2>
            <p className="text-slate-600 text-sm sm:text-base">
              Réponses aux questions courantes sur nos formations.
            </p>
          </div>

          <div className="space-y-4">
            {FAQ_ITEMS.map((faq, idx) => (
              <div key={idx} className="bg-white rounded-xl border border-slate-200 overflow-hidden">
                <button
                  onClick={() => setOpenFaqIndex(openFaqIndex === idx ? null : idx)}
                  className="w-full px-6 py-4 flex items-center justify-between text-left cursor-pointer hover:bg-slate-100 transition-colors"
                >
                  <h3 className="text-sm font-bold text-[#29245B] pr-4">
                    {faq.question}
                  </h3>
                  {openFaqIndex === idx ? (
                    <ChevronUp className="w-5 h-5 text-[#29245B] shrink-0" />
                  ) : (
                    <ChevronDown className="w-5 h-5 text-[#29245B] shrink-0" />
                  )}
                </button>
                {openFaqIndex === idx && (
                  <div className="px-6 pb-4 pt-0">
                    <p className="text-xs text-slate-600 leading-relaxed">
                      {faq.answer}
                    </p>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </motion.section>

      {/* 6. BANNIERE CTA */}
      <motion.section
        className="py-20 lg:py-24 bg-cover bg-center bg-no-repeat relative"
        style={{
          backgroundImage: 'url("/imageCentre.png")'
        }}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
        variants={sectionVariants}
      >
        <div className="absolute inset-0 bg-[#29245B] opacity-90"></div>
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-6 relative z-10">
          <h2 className="text-3xl sm:text-4xl font-heading font-bold text-white tracking-tight">
            Prêt à passer à l'étape suivante ?
          </h2>
          <p className="text-base text-slate-200 max-w-xl mx-auto">
            Remplissez le formulaire ci-dessous pour nous contacter ou vous préinscrire à une formation.
          </p>
          <button
            onClick={() => scrollToSection('contact')}
            className="px-8 py-3.5 text-base font-bold text-[#171717] bg-[#FFE600] hover:bg-[#ebd300] active:scale-[0.98] rounded-[16px] shadow-md transition-all cursor-pointer"
          >
            Nous contacter
          </button>
        </div>
      </motion.section>

      {/* 7. CONTACT */}
      <motion.section
        id="contact"
        className="relative overflow-hidden bg-white py-20 lg:py-24"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
        variants={sectionVariants}
      >
        {/* Motifs décoratifs */}
        <div aria-hidden="true" className="pointer-events-none absolute inset-0">
          {/* Trame de points en fond, estompée vers le centre */}
          <div
            className="absolute inset-0 opacity-[0.07]"
            style={{
              backgroundImage: 'radial-gradient(#29245B 1.2px, transparent 1.2px)',
              backgroundSize: '22px 22px',
              maskImage: 'radial-gradient(ellipse at center, transparent 35%, black 85%)',
              WebkitMaskImage: 'radial-gradient(ellipse at center, transparent 35%, black 85%)'
            }}
          />

          <Parallax className="absolute inset-0" speed={90}>
            {/* Angle haut gauche : feuille jaune + anneau bleu */}
            <svg viewBox="0 0 480 480" className="absolute -top-28 -left-28 w-52 sm:w-60 opacity-90">
              <path d="M240 480a240 240 0 0 0 240-240L240 0A240 240 0 0 0 0 240l240 240Z" fill="#FFE600" />
            </svg>
            <div className="absolute top-6 left-20 sm:left-28 w-20 h-20 rounded-full border-[8px] border-[#00A6D6]/25" />
            <div className="absolute top-28 left-6 w-3.5 h-3.5 rounded-full bg-[#29245B]" />
          </Parallax>

          <Parallax className="absolute inset-0" speed={-60}>
            {/* Angle haut droit : grille de points bleus */}
            <div
              className="absolute top-10 right-6 w-40 h-28 opacity-60"
              style={{
                backgroundImage: 'radial-gradient(#00A6D6 2px, transparent 2px)',
                backgroundSize: '16px 16px'
              }}
            />
          </Parallax>

          <Parallax className="absolute inset-0" speed={110}>
            {/* Angle bas droit : feuille bleu marine + quart de cercle bleu */}
            <svg viewBox="0 0 480 480" className="absolute -bottom-28 -right-28 w-72 sm:w-96 rotate-90">
              <path d="M240 480a240 240 0 0 0 240-240L240 0A240 240 0 0 0 0 240l240 240Z" fill="#29245B" />
            </svg>
            <div className="absolute -bottom-10 right-56 sm:right-80 w-32 h-32 rounded-full bg-[#00A6D6]/15" />
            <div className="absolute bottom-24 right-10 sm:right-24 w-5 h-5 rounded-full bg-[#FFE600]" />
          </Parallax>

          <Parallax className="absolute inset-0" speed={-80}>
            {/* Angle bas gauche : croix et petits cercles */}
            <svg viewBox="0 0 24 24" className="absolute bottom-16 left-8 w-8 h-8 text-[#00A6D6]/50" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round">
              <path d="M12 4v16M4 12h16" />
            </svg>
            <svg viewBox="0 0 24 24" className="absolute bottom-32 left-24 w-5 h-5 text-[#FFE600]" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round">
              <path d="M12 4v16M4 12h16" />
            </svg>
            <div className="absolute bottom-10 left-40 w-3 h-3 rounded-full border-2 border-[#29245B]/40" />
          </Parallax>

        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="text-center max-w-2xl mx-auto space-y-3">
            <h2 className="text-3xl sm:text-4xl font-heading font-bold text-[#29245B] tracking-tight">
              Contact
            </h2>
            <p className="text-slate-600 text-sm sm:text-base">
              Une question sur nos formations ? Écrivez-nous ou retrouvez nos coordonnées.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            <div className="lg:col-span-5 space-y-6">
              <h3 className="text-2xl font-heading font-bold text-[#29245B]">
                Coordonnées du centre
              </h3>
              <div className="space-y-8 text-sm text-slate-700">
                {/* Téléphones */}
                <div className="flex items-start gap-4">
                  <div className="w-11 h-11 rounded-full bg-[#00A6D6]/10 flex items-center justify-center shrink-0">
                    <Phone className="w-5 h-5 text-[#00A6D6]" />
                  </div>
                  <div className="space-y-2">
                    <h4 className="font-heading font-semibold text-[#29245B]">Téléphone</h4>
                    <ul className="space-y-1">
                      {WSA_CONTACT_INFO.phones.map((phone) => (
                        <li key={phone.tel}>
                          <a
                            href={`tel:${phone.tel}`}
                            className="text-base font-semibold text-slate-800 hover:text-[#00A6D6] transition-colors"
                          >
                            {phone.display}
                          </a>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Adresses */}
                <div className="flex items-start gap-4">
                  <div className="w-11 h-11 rounded-full bg-[#00A6D6]/10 flex items-center justify-center shrink-0">
                    <MapPin className="w-5 h-5 text-[#00A6D6]" />
                  </div>
                  <div className="space-y-3 flex-1">
                    <h4 className="font-heading font-semibold text-[#29245B]">Nos sites</h4>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-3">
                      {WSA_CONTACT_INFO.sites.map((site) => (
                        <div key={site.label} className="border-l-4 border-[#FFE600] pl-4 py-1">
                          <p className="text-xs font-bold uppercase tracking-wider text-[#00A6D6]">
                            {site.label}
                          </p>
                          <p className="font-semibold text-slate-800 mt-1">{site.street}</p>
                          <p className="text-slate-500">{site.detail}</p>
                          <p className="text-slate-500">{site.district}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7 bg-[#F5F7FA] p-8 rounded-2xl border border-slate-200">
              <h3 className="text-2xl font-heading font-bold text-[#29245B] mb-2">
                Envoyer un message
              </h3>
              <p className="text-xs text-slate-600 mb-6">
                Remplissez ce formulaire pour poser une question ou vous préinscrire.
              </p>

              {isSent ? (
                <div className="py-8 text-center space-y-3 bg-white rounded-xl p-6 border border-slate-200">
                  <CheckCircle2 className="w-10 h-10 text-emerald-600 mx-auto" />
                  <h4 className="text-base font-bold text-slate-900">Message envoyé avec succès</h4>
                  <p className="text-xs text-slate-600">
                    L'équipe WSA vous répondra dans les meilleurs délais.
                  </p>
                  <button
                    onClick={() => setIsSent(false)}
                    className="px-4 py-2 text-xs font-semibold bg-[#29245B] text-white rounded-[16px] cursor-pointer"
                  >
                    Nouveau message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1">
                        Nom complet <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="text"
                        value={formData.nom}
                        onChange={e => setFormData({ ...formData, nom: e.target.value })}
                        className="w-full px-3 py-2 text-sm rounded-lg border border-slate-300 bg-white focus:outline-none focus:border-[#00A6D6]"
                      />
                      {errors.nom && <p className="text-[11px] text-red-500 mt-1">{errors.nom}</p>}
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1">
                        Téléphone <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="tel"
                        value={formData.telephone}
                        onChange={e => setFormData({ ...formData, telephone: e.target.value })}
                        className="w-full px-3 py-2 text-sm rounded-lg border border-slate-300 bg-white focus:outline-none focus:border-[#00A6D6]"
                      />
                      {errors.telephone && <p className="text-[11px] text-red-500 mt-1">{errors.telephone}</p>}
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      Formation souhaitée
                    </label>
                    <select
                      value={formData.formation}
                      onChange={e => setFormData({ ...formData, formation: e.target.value })}
                      className="w-full px-3 py-2 text-sm rounded-lg border border-slate-300 bg-white focus:outline-none focus:border-[#00A6D6]"
                    >
                      <option value="">Sélectionnez une formation</option>
                      {COURSES.map(course => (
                        <option key={course.id} value={course.id}>
                          {course.title}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      Objet
                    </label>
                    <select
                      value={formData.objet}
                      onChange={e => setFormData({ ...formData, objet: e.target.value })}
                      className="w-full px-3 py-2 text-sm rounded-lg border border-slate-300 bg-white focus:outline-none focus:border-[#00A6D6]"
                    >
                      <option value="information">Demande d'information</option>
                      <option value="preinscription">Préinscription</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      Message <span className="text-red-500">*</span>
                    </label>
                    <textarea
                      rows={4}
                      value={formData.message}
                      onChange={e => setFormData({ ...formData, message: e.target.value })}
                      className="w-full px-3 py-2 text-sm rounded-lg border border-slate-300 bg-white focus:outline-none focus:border-[#00A6D6] resize-none"
                    />
                    {errors.message && <p className="text-[11px] text-red-500 mt-1">{errors.message}</p>}
                  </div>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full py-3 px-4 text-sm font-bold text-[#171717] bg-[#FFE600] hover:bg-[#ebd300] active:scale-[0.98] rounded-[16px] transition-all cursor-pointer disabled:opacity-75"
                  >
                    {isSubmitting ? 'Envoi en cours...' : 'Envoyer mon message'}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </motion.section>

    </div>
  );
};
