import React from 'react';

// Pastilles rondes pour les logiciels enseignés (même style que les drapeaux).
interface ToolDef {
  name: string;
  letters: string;
  bg: string;
  fg: string;
}

export const TOOLS: Record<string, ToolDef> = {
  word: { name: 'Word', letters: 'W', bg: '#185ABD', fg: '#FFFFFF' },
  excel: { name: 'Excel', letters: 'X', bg: '#107C41', fg: '#FFFFFF' },
  powerpoint: { name: 'PowerPoint', letters: 'P', bg: '#C43E1C', fg: '#FFFFFF' },
  photoshop: { name: 'Photoshop', letters: 'Ps', bg: '#001E36', fg: '#31A8FF' },
  illustrator: { name: 'Illustrator', letters: 'Ai', bg: '#330000', fg: '#FF9A00' }
};

export const ToolIcon: React.FC<{ id: string; className?: string }> = ({ id, className = 'w-full h-full' }) => {
  const tool = TOOLS[id];
  if (!tool) return null;
  return (
    <svg viewBox="0 0 40 40" className={`${className} rounded-full shrink-0`} aria-hidden="true">
      <rect width="40" height="40" fill={tool.bg} />
      <text
        x="20"
        y="21"
        textAnchor="middle"
        dominantBaseline="middle"
        fontFamily="Poppins, Inter, Arial, sans-serif"
        fontWeight="700"
        fontSize={tool.letters.length > 1 ? 16 : 19}
        fill={tool.fg}
      >
        {tool.letters}
      </text>
    </svg>
  );
};
