import React, { useState } from 'react';
import ModalWrapper from './ModalWrapper';
import { Animal } from '../../types';

interface WalkModalProps {
  isOpen: boolean;
  onClose: () => void;
  animal: Animal | null;
  handleWalkRequest: (animalId: number, slot: string) => void;
  availableWalkSlots: string[];
}

const WalkModal: React.FC<WalkModalProps> = ({ isOpen, onClose, animal, handleWalkRequest, availableWalkSlots }) => {
  const [selectedSlot, setSelectedSlot] = useState<string | null>(null);

  if (!animal) return null;

  const handleConfirm = () => {
    if (selectedSlot) {
      handleWalkRequest(animal.id, selectedSlot)
    }
  };

  return (
    <ModalWrapper title={`Book a walk with ${animal.name}`} isOpen={isOpen} onClose={onClose}>
      <p className="mb-4">
        Choose an available 45-minute slot to take {animal.name} for a walk. You'll receive a confirmation and a digital waiver via email.
      </p>
      <div className="flex flex-col gap-3 mb-6">
        {availableWalkSlots.length > 0 ? (
          availableWalkSlots.map(slot => (
            <button
              key={slot}
              onClick={() => setSelectedSlot(slot)}
              className={`p-3 rounded-lg text-left font-semibold transition-colors ${selectedSlot === slot ? 'bg-teal-500 text-white' : 'bg-gray-200 text-gray-800 hover:bg-gray-300'}`}
            >
              {slot}
            </button>
          ))
        ) : (
          <p className="text-gray-500">No walk slots currently available for this animal.</p>
        )}
      </div>
      <button
        onClick={handleConfirm}
        disabled={!selectedSlot}
        className="w-full bg-teal-600 text-white font-bold py-3 px-4 rounded-lg hover:bg-teal-500 transition-colors text-center disabled:bg-gray-300 disabled:cursor-not-allowed"
      >
        {selectedSlot ? `Book for ${selectedSlot}` : 'Select a slot'}
      </button>
    </ModalWrapper>
  );
};

export default WalkModal;