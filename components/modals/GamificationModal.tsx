
import React from 'react';
import ModalWrapper from './ModalWrapper';
import { TrophyIcon } from '../icons';

interface GamificationModalProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  description: string;
}

const GamificationModal: React.FC<GamificationModalProps> = ({ isOpen, onClose, title, description }) => {
  return (
    <ModalWrapper title="Achievement Unlocked!" isOpen={isOpen} onClose={onClose}>
        <div className="text-center flex flex-col items-center p-4">
            <TrophyIcon className="w-24 h-24 text-amber-400 mb-4 animate-bounce" />
            <h3 className="text-2xl font-bold text-gray-900 mb-2">{title}</h3>
            <p className="text-gray-600 mb-6">{description}</p>
            <button
                onClick={onClose}
                className="w-full bg-green-600 text-white font-bold py-3 px-4 rounded-lg hover:bg-green-500 transition-colors text-center"
            >
                Keep Going!
            </button>
        </div>
        <style>{`
            @keyframes bounce {
                0%, 100% {
                    transform: translateY(-5%);
                    animation-timing-function: cubic-bezier(0.8, 0, 1, 1);
                }
                50% {
                    transform: translateY(0);
                    animation-timing-function: cubic-bezier(0, 0, 0.2, 1);
                }
            }
            .animate-bounce {
                animation: bounce 1s infinite;
            }
        `}</style>
    </ModalWrapper>
  );
};

export default GamificationModal;
