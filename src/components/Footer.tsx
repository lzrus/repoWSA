import React from 'react';
import { WSA_CONTACT_INFO } from '../data/wsaInfoData';
import { Facebook, Youtube } from 'lucide-react';

interface FooterProps {
  onOpenLegal: () => void;
}

export const Footer: React.FC<FooterProps> = () => {
  return (
    <footer className="relative text-slate-300 pt-16 pb-12 border-t border-[#363073] overflow-hidden">
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: "url('/657028601_1625077545511512_4514708218984559695_n-Picsart-AiImageEnhancer.jpg')" }}
      />
      <div className="absolute inset-0 bg-[#29245B]/95" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Haut : logo + coordonnées */}
        <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-10 pb-12 border-b border-white/10">

          {/* Logo */}
          <div>
            <div className="flex items-center gap-3">
              <div className="bg-white p-2 rounded-xl inline-block shadow-sm">
                <img
                  src="/logo.png"
                  alt="WSA - We Engine the Future"
                  className="h-16 sm:h-20 w-auto object-contain"
                />
              </div>
            </div>
          </div>

          {/* Contact */}
          <div className="space-y-3 md:max-w-md">
            <h4 className="text-xs font-bold text-white uppercase tracking-wider">
              Contact
            </h4>
            <ul className="space-y-2 text-xs text-slate-300">
              <li>
                <span className="text-slate-400 block text-[11px]">Téléphone :</span>
                {WSA_CONTACT_INFO.phones.map((phone) => (
                  <a key={phone.tel} href={`tel:${phone.tel}`} className="block hover:text-[#FFE600] transition-colors">
                    {phone.display}
                  </a>
                ))}
              </li>
              {WSA_CONTACT_INFO.sites.map((site) => (
                <li key={site.label}>
                  <span className="text-slate-400 block text-[11px]">{site.label} :</span>
                  <span>{site.street}, {site.detail.charAt(0).toLowerCase() + site.detail.slice(1)}</span>
                </li>
              ))}
            </ul>
          </div>

        </div>

        {/* Bottom Bar: Copyright & Social Links */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
          <div>
            © {new Date().getFullYear()} WSA. Tous droits réservés.
          </div>
          
          <div className="flex items-center gap-4">
            <a
              href="#"
              className="w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center transition-colors"
            >
              <Facebook className="w-5 h-5" />
            </a>
            <a
              href="#"
              className="w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center transition-colors"
            >
              <Youtube className="w-5 h-5" />
            </a>
            <a
              href="#"
              className="w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center transition-colors"
            >
              <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.15 1.07-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.02-12.07z" />
              </svg>
            </a>
          </div>
        </div>

      </div>
    </footer>
  );
};
