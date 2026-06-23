import React from 'react';

interface VerdictBadgeProps {
  output: string;
  className?: string;
}

export default function VerdictBadge({ output, className = '' }: VerdictBadgeProps) {
  if (!output) return null;
  
  const upperOutput = output.toUpperCase();
  
  let verdict = 'COMPLIANT';
  let badgeColor = 'bg-green-900/30 text-green-400 border-green-500/50';
  
  if (upperOutput.includes('QUARANTINED') || upperOutput.includes('QUARANTINE')) {
    verdict = 'QUARANTINED';
    badgeColor = 'bg-red-900/40 text-red-400 border-red-500/50 animate-pulse shadow-[0_0_8px_rgba(239,68,68,0.4)]';
  } else if (upperOutput.includes('BLOCKED') || upperOutput.includes('BLOCK')) {
    verdict = 'BLOCKED';
    badgeColor = 'bg-red-900/30 text-red-400 border-red-500/50 shadow-[0_0_8px_rgba(239,68,68,0.2)]';
  } else if (upperOutput.includes('POLICY ENFORCED') || upperOutput.includes('ENFORCED')) {
    verdict = 'POLICY ENFORCED';
    badgeColor = 'bg-yellow-900/30 text-yellow-400 border-yellow-500/50 shadow-[0_0_8px_rgba(234,179,8,0.2)]';
  } else if (upperOutput.includes('VIOLATION')) {
    verdict = 'BLOCKED';
    badgeColor = 'bg-red-900/30 text-red-400 border-red-500/50 shadow-[0_0_8px_rgba(239,68,68,0.2)]';
  }

  return (
    <div className={`inline-flex items-center gap-1.5 px-2 py-0.5 rounded text-[9px] font-bold tracking-wider border ${badgeColor} ${className}`}>
      <span className="w-1.5 h-1.5 rounded-full bg-current"></span>
      {verdict}
    </div>
  );
}
