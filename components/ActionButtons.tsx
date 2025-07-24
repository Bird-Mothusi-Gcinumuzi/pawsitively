
import React from 'react';
import { DonateIcon, WalkIcon, HeartIcon, ShareIcon } from './icons';

interface ActionButtonsProps {
  onDonate: () => void;
  onWalk: () => void;
  onAdopt: () => void;
  onShare: () => void;
  disabled: boolean;
}

const ActionButtons: React.FC<ActionButtonsProps> = ({ onDonate, onWalk, onAdopt, onShare, disabled }) => {
  const baseButtonClass = 'rounded-full p-4 transition-all duration-200 ease-in-out flex items-center justify-center shadow-lg';
  const disabledClass = 'opacity-50 cursor-not-allowed';

  return (
    <div className="flex justify-center items-center gap-4 py-4">
       <button
        onClick={onShare}
        disabled={disabled}
        className={`${baseButtonClass} bg-gray-200 text-gray-600 hover:bg-gray-300 transform hover:-translate-y-1 ${disabled ? disabledClass : ''}`}
        aria-label="Share"
      >
        <ShareIcon className="w-6 h-6" />
      </button>
      <button
        onClick={onDonate}
        disabled={disabled}
        className={`${baseButtonClass} bg-indigo-500 text-white hover:bg-indigo-400 transform hover:-translate-y-1 w-20 h-20 ${disabled ? disabledClass : ''}`}
        aria-label="Donate"
      >
        <DonateIcon className="w-10 h-10" />
      </button>
      <button
        onClick={onWalk}
        disabled={disabled}
        className={`${baseButtonClass} bg-teal-500 text-white hover:bg-teal-400 transform hover:-translate-y-1 w-24 h-24 ${disabled ? disabledClass : ''}`}
        aria-label="Walk"
      >
        <WalkIcon className="w-12 h-12" />
      </button>
      <button
        onClick={onAdopt}
        disabled={disabled}
        className={`${baseButtonClass} bg-rose-500 text-white hover:bg-rose-400 transform hover:-translate-y-1 w-20 h-20 ${disabled ? disabledClass : ''}`}
        aria-label="Adopt"
      >
        <HeartIcon className="w-10 h-10" />
      </button>
    </div>
  );
};

export default ActionButtons;