
import React from 'react';
import ModalWrapper from './ModalWrapper';
import { Animal } from '../../types';
import { PawIcon } from '../icons';

interface ShareModalProps {
  isOpen: boolean;
  onClose: () => void;
  animal: Animal | null;
  onShared: () => void;
}

const ShareModal: React.FC<ShareModalProps> = ({ isOpen, onClose, animal, onShared }) => {
  if (!animal) return null;

  const handleShare = async () => {
    const shareData = {
        title: `Help ${animal.name} find a home!`,
        text: `Check out ${animal.name} on Pawsitively. ${animal.bio}`,
        url: window.location.href, // In a real app, this would be a deep link
    };

    if (navigator.share) {
        try {
            await navigator.share(shareData);
            onShared(); // Notify parent on successful share
        } catch (error) {
            console.error('Error sharing:', error);
        }
    } else {
        // Fallback for browsers that don't support Web Share API
        navigator.clipboard.writeText(`${shareData.text} ${shareData.url}`);
        alert('Sharing not supported, but the link has been copied to your clipboard!');
        onShared(); // Notify parent on fallback
    }
  };

  return (
    <ModalWrapper title={`Share ${animal.name}'s Profile`} isOpen={isOpen} onClose={onClose}>
      <p className="mb-6">Share a link to help {animal.name} find a walker, a donor, or a forever home. Choose a format below or use the share button.</p>
      
      <div className="flex justify-around items-center gap-4 mb-6">
        {/* Square 1:1 Preview */}
        <div className="w-32 h-32 bg-gray-200 rounded-lg flex flex-col justify-between p-2 relative overflow-hidden">
            <img src={animal.imageUrl} alt={animal.name} className="absolute inset-0 w-full h-full object-cover opacity-40" />
            <PawIcon className="w-5 h-5 text-gray-800 opacity-70" />
            <p className="text-gray-900 font-bold text-sm z-10">{animal.name}</p>
            <p className="text-xs text-gray-700 font-semibold z-10 bg-white/50 px-1 rounded">Square Post</p>
        </div>

        {/* Story 9:16 Preview */}
        <div className="w-24 h-40 bg-gray-200 rounded-lg flex flex-col justify-between p-2 relative overflow-hidden">
             <img src={animal.imageUrl} alt={animal.name} className="absolute inset-0 w-full h-full object-cover opacity-40" />
            <PawIcon className="w-5 h-5 text-gray-800 opacity-70" />
            <p className="text-gray-900 font-bold text-sm z-10">{animal.name}</p>
            <p className="text-xs text-gray-700 font-semibold z-10 bg-white/50 px-1 rounded">Story / Reel</p>
        </div>
      </div>
      
      <button 
        onClick={handleShare}
        className="w-full bg-green-600 text-white font-bold py-3 px-4 rounded-lg hover:bg-green-500 transition-colors text-center">
          Share Now
      </button>
    </ModalWrapper>
  );
};

export default ShareModal;
