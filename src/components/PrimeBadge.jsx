import React from 'react';
import { Check } from 'lucide-react';

const PrimeBadge = ({ compact = false }) => {
  return (
    <span
      className={`inline-flex items-center font-bold tracking-tight text-[#00a8e1] ${
        compact ? 'text-[11px]' : 'text-xs'
      }`}
      aria-label="Prime eligible"
    >
      <Check className={compact ? 'w-3 h-3 mr-0.5 text-[#ff9900] stroke-[3]' : 'w-3.5 h-3.5 mr-0.5 text-[#ff9900] stroke-[3]'} />
      <span>prime</span>
    </span>
  );
};

export default PrimeBadge;
