
import React from 'react';
import { BadgeType } from '../types';

interface BadgeProps {
  type: BadgeType;
}

const badgeColorMap: Record<BadgeType, string> = {
  [BadgeType.Urgent]: 'bg-red-500 text-white',
  [BadgeType.NeedsWalker]: 'bg-teal-500 text-white',
  [BadgeType.New]: 'bg-green-500 text-white',
};

const Badge: React.FC<BadgeProps> = ({ type }) => {
  return (
    <span className={`text-xs font-semibold px-2.5 py-1 rounded-full ${badgeColorMap[type]}`}>
      {type}
    </span>
  );
};

export default Badge;