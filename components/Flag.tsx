import React from 'react';
import { FlagType } from '../types';
import { TagIcon } from './icons';

interface FlagProps {
  flag: FlagType;
}

const highSeverityFlags: FlagType[] = [
  FlagType.FOLLOWER_VOLATILITY,
  FlagType.AGGRESSIVE_MARKETING,
  FlagType.SUSPICIOUS_LINKS,
  FlagType.INAUTHENTIC_ENGAGEMENT,
  FlagType.IMPERSONATION_RISK,
];

const Flag: React.FC<FlagProps> = ({ flag }) => {
  const isHighSeverity = highSeverityFlags.includes(flag);

  const baseClasses = "flex items-center text-sm font-medium px-4 py-2 rounded-full transition-colors duration-300";
  const colorClasses = isHighSeverity
    ? "bg-amber-900/50 text-amber-300"
    : "bg-brand-gray/50 text-sky-200";

  return (
    <div className={`${baseClasses} ${colorClasses}`}>
      <TagIcon className="w-4 h-4 mr-2" />
      <span>{flag}</span>
    </div>
  );
};

export default Flag;