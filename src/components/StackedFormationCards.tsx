import React, { useState } from 'react';
import { CheckCircle2, ChevronDown } from 'lucide-react';
import { FORMATIONS } from '../data/formationsData';
import { FLAGS } from './Flags';
import { ToolIcon, TOOLS } from './ToolIcons';

const LANGUAGE_NAMES: Record<string, string> = {
  en: 'Anglais',
  'zh-CN': 'Chinois',
  de: 'Allemand',
  it: 'Italien',
  es: 'Espagnol'
};

interface StackedFormationCardsProps {
  scrollToSection: (sectionId: string) => void;
}

export const StackedFormationCards: React.FC<StackedFormationCardsProps> = ({ scrollToSection }) => {
  // Sur mobile (pas de survol), un appui sur la carte ouvre/ferme le texte
  const [openId, setOpenId] = useState<string | null>(null);

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
      {FORMATIONS.map((formation) => {
        const isOpen = openId === formation.id;
        return (
          <div
            key={formation.id}
            tabIndex={0}
            onClick={() => setOpenId(isOpen ? null : formation.id)}
            className="group relative h-[420px] rounded-3xl shadow-lg overflow-hidden cursor-pointer focus:outline-none focus-visible:ring-4 focus-visible:ring-[#00A6D6]/50"
          >
            {/* Image de fond */}
            <img
              src={formation.image}
              alt={formation.title}
              loading="lazy"
              className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#29245B] via-[#29245B]/50 via-45% to-transparent" />

            {/* Titre seul (visible par défaut) */}
            <div
              className={`absolute bottom-0 left-0 right-0 px-6 pt-6 pb-5 transition-all duration-500 group-hover:opacity-0 group-hover:translate-y-4 group-focus-within:opacity-0 ${
                isOpen ? 'opacity-0 translate-y-4' : ''
              }`}
            >
              <div className="w-12 h-1 bg-[#FFE600] rounded-full mb-3" />
              <h3 className="text-2xl font-heading font-bold text-white">
                {formation.title}
              </h3>

              {/* Indicateur « Voir plus » */}
              <div className="mt-8 flex flex-col items-center text-white/90">
                <span className="text-xs font-semibold uppercase tracking-wider">Voir plus</span>
                <ChevronDown className="w-5 h-5 text-[#FFE600] animate-bounce mt-0.5" />
              </div>
            </div>

            {/* Texte complémentaire qui remonte au survol */}
            <div
              className={`absolute inset-0 flex flex-col justify-end p-6 bg-[#29245B]/95 transition-all duration-500 ease-out translate-y-full group-hover:translate-y-0 group-focus-within:translate-y-0 ${
                isOpen ? 'translate-y-0' : ''
              }`}
            >
              <h3 className="text-2xl font-heading font-bold text-white mb-2">
                {formation.title}
              </h3>
              <p className="text-sm text-slate-200 mb-4 leading-relaxed">
                {formation.hook}
              </p>

              {formation.languages ? (
                <>
                  <h4 className="text-xs font-bold text-[#FFE600] uppercase tracking-wider mb-3">
                    Langues proposées :
                  </h4>
                  <ul className="flex flex-wrap gap-3 mb-5">
                    {formation.languages.map((code) => {
                      const Flag = FLAGS[code];
                      return (
                        <li key={code} className="flex flex-col items-center gap-1.5 w-14">
                          <span className="w-11 h-11 rounded-full ring-2 ring-white/80 overflow-hidden flex">
                            <Flag className="w-full h-full" round />
                          </span>
                          <span className="text-[11px] font-medium text-white">
                            {LANGUAGE_NAMES[code]}
                          </span>
                        </li>
                      );
                    })}
                  </ul>
                </>
              ) : formation.tools ? (
                <>
                  <h4 className="text-xs font-bold text-[#FFE600] uppercase tracking-wider mb-3">
                    Outils maîtrisés :
                  </h4>
                  <ul className="flex flex-wrap gap-3 mb-5" translate="no">
                    {formation.tools.map((id) => (
                      <li key={id} className="flex flex-col items-center gap-1.5 w-14">
                        <span className="w-11 h-11 rounded-full ring-2 ring-white/80 overflow-hidden flex">
                          <ToolIcon id={id} />
                        </span>
                        <span className="text-[11px] font-medium text-white whitespace-nowrap">
                          {TOOLS[id]?.name}
                        </span>
                      </li>
                    ))}
                  </ul>
                </>
              ) : (
                <>
                  <h4 className="text-xs font-bold text-[#FFE600] uppercase tracking-wider mb-2">
                    Ce que vous apprendrez :
                  </h4>
                  <ul className="space-y-1.5 mb-5">
                    {formation.learnPoints.map((point, idx) => (
                      <li key={idx} className="flex items-start gap-2 text-sm text-white">
                        <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5 text-[#00A6D6]" />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </>
              )}

              <div className="flex gap-3">
                <button
                  onClick={(e) => { e.stopPropagation(); scrollToSection('contact'); }}
                  className="flex-1 px-4 py-2.5 text-sm font-semibold text-white border border-white/40 hover:bg-white/10 rounded-2xl transition-colors cursor-pointer"
                >
                  Informations
                </button>
                <button
                  onClick={(e) => { e.stopPropagation(); scrollToSection('contact'); }}
                  className="flex-1 px-4 py-2.5 text-sm font-bold text-[#171717] bg-[#FFE600] hover:bg-[#ebd300] rounded-2xl transition-colors cursor-pointer"
                >
                  Se préinscrire
                </button>
              </div>

              {formation.note && (
                <p className="text-xs text-slate-300 mt-3">{formation.note}</p>
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
};
