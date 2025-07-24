
import React, { useState } from 'react';
import ModalWrapper from './ModalWrapper';
import { Animal } from '../../types';

interface WalkModalProps {
  isOpen: boolean;
  onClose: () => void;
  animal: Animal | null;
  onConfirm: () => void;
}

const WalkModal: React.FC<WalkModalProps> = ({ isOpen, onClose, animal, onConfirm }) => {
  const [selectedSlot, setSelectedSlot] = useState<string | null>(null);

  if (!animal) return null;

  const timeSlots = ["Saturday 9:00 AM", "Saturday 11:00 AM", "Sunday 10:00 AM", "Sunday 2:00 PM"];

  const handleConfirm = () => {
    if (selectedSlot) {
      onConfirm();
    }
  };

  return (
    <ModalWrapper title={`Book a walk with ${animal.name}`} isOpen={isOpen} onClose={onClose}>
      <p className="mb-4">
        Choose an available 45-minute slot to take {animal.name} for a walk. You'll receive a confirmation and a digital waiver via email.
      </p>
      <div className="flex flex-col gap-3 mb-6">
        {timeSlots.map(slot => (
          <button
            key={slot}
            onClick={() => setSelectedSlot(slot)}
            className={`p-3 rounded-lg text-left font-semibold transition-colors ${selectedSlot === slot ? 'bg-teal-500 text-white' : 'bg-gray-200 text-gray-800 hover:bg-gray-300'}`}
          >
            {slot}
          </button>
        ))}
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