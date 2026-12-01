import React, { useState } from 'react';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { LegalModal } from './components/LegalModal';
import { HomeView } from './views/HomeView';

export default function App() {
  const [isLegalOpen, setIsLegalOpen] = useState<boolean>(false);

  return (
    <div className="min-h-screen flex flex-col bg-[#F5F7FA] text-[#171717] font-sans antialiased">

      {/* Navbar */}
      <Navbar />

      {/* Main Content - Single Page with Sections */}
      <main className="flex-1">
        <HomeView />
      </main>

      {/* Footer */}
      <Footer onOpenLegal={() => setIsLegalOpen(true)} />

      {/* Modal mentions légales */}
      <LegalModal
        isOpen={isLegalOpen}
        onClose={() => setIsLegalOpen(false)}
      />

    </div>
  );
}
