import React, { useState } from 'react';
import { X, ShieldCheck } from 'lucide-react';
import { WSA_CONTACT_INFO } from '../data/wsaInfoData';

interface LegalModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const LegalModal: React.FC<LegalModalProps> = ({
  isOpen,
  onClose
}) => {
  const [tab, setTab] = useState<'mentions' | 'confidentialite'>('mentions');

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/50" onClick={onClose} />
      <div className="relative bg-white rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-hidden shadow-2xl">
        <div className="sticky top-0 bg-white border-b border-slate-200 px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <ShieldCheck className="w-5 h-5 text-[#00A6D6]" />
            <h2 className="text-lg font-bold text-[#29245B]">Mentions Légales & Confidentialité</h2>
          </div>
          <button
            onClick={onClose}
            className="p-2 text-slate-500 hover:text-slate-700 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="flex border-b border-slate-200">
          <button
            onClick={() => setTab('mentions')}
            className={`flex-1 px-4 py-3 text-sm font-semibold cursor-pointer border-b-2 ${
              tab === 'mentions'
                ? 'border-[#FFE600] text-[#29245B]'
                : 'border-transparent text-slate-500 hover:text-slate-800'
            }`}
          >
            Mentions Légales
          </button>
          <button
            onClick={() => setTab('confidentialite')}
            className={`flex-1 px-4 py-3 text-sm font-semibold cursor-pointer border-b-2 ${
              tab === 'confidentialite'
                ? 'border-[#FFE600] text-[#29245B]'
                : 'border-transparent text-slate-500 hover:text-slate-800'
            }`}
          >
            Confidentialité
          </button>
        </div>

        <div className="p-6 overflow-y-auto max-h-[60vh] text-xs text-slate-700 leading-relaxed space-y-4">
          {tab === 'mentions' ? (
            <div className="space-y-4">
              <div>
                <h3 className="text-sm font-bold text-slate-900 mb-2">Éditeur du site</h3>
                <p>Le présent site est édité par <strong>WSA (We Engine the Future)</strong>.</p>
                <ul className="mt-2 space-y-1 list-disc pl-5 text-slate-600">
                  <li><strong>Dénomination :</strong> WSA - We Engine the Future</li>
                  <li><strong>Forme juridique :</strong> À compléter par WSA</li>
                  <li><strong>Siège social :</strong> {WSA_CONTACT_INFO.addressDisplay}</li>
                  <li><strong>Téléphone :</strong> {WSA_CONTACT_INFO.phoneDisplay}</li>
                </ul>
              </div>
              <div>
                <h3 className="text-sm font-bold text-slate-900 mb-2">Propriété intellectuelle</h3>
                <p>L'ensemble des contenus présentés sur ce site sont la propriété exclusive de WSA. Toute reproduction sans accord écrit préalable est interdite.</p>
              </div>
              <div>
                <h3 className="text-sm font-bold text-slate-900 mb-2">Absence de paiement en ligne</h3>
                <p>Aucune transaction bancaire n'est réalisée sur ce site. Le règlement s'effectue directement au centre selon les modalités convenues avec WSA.</p>
              </div>
            </div>
          ) : (
            <div className="space-y-4">
              <div>
                <h3 className="text-sm font-bold text-slate-900 mb-2">Données collectées</h3>
                <p>WSA collecte uniquement les données nécessaires au traitement de votre demande : nom, prénom, téléphone, e-mail (facultatif), formation souhaitée et message.</p>
              </div>
              <div>
                <h3 className="text-sm font-bold text-slate-900 mb-2">Finalité des traitements</h3>
                <p>Ces informations servent à traiter votre demande de préinscription ou d'information et à vous contacter pour vous présenter les modalités de formation.</p>
              </div>
              <div>
                <h3 className="text-sm font-bold text-slate-900 mb-2">Non-transmission à des tiers</h3>
                <p>WSA s'engage à ne jamais vendre, louer ni céder vos coordonnées à des entreprises tierces.</p>
              </div>
              <div>
                <h3 className="text-sm font-bold text-slate-900 mb-2">Vos droits</h3>
                <p>Vous disposez d'un droit d'accès, de rectification et de suppression de vos données. Contactez-nous par téléphone pour exercer ce droit.</p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
