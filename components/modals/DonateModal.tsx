import React, { useState } from 'react';
import ModalWrapper from './ModalWrapper';
import { Animal } from '../../types';

interface DonateModalProps {
  isOpen: boolean;
  onClose: () => void;
  animal: Animal | null;
  onConfirm: (amount: number, shelterId: string) => void;
}

const DonateModal: React.FC<DonateModalProps> = ({ isOpen, onClose, animal, onConfirm }) => {
  const [amount, setAmount] = useState<number>(50);
  const amounts = [50, 100, 250, 500];

  if (!animal) return null;

  const handleConfirm = () => {
    // In a real app, this would trigger the payment gateway
    onConfirm(amount, animal.shelterId);
  };

  return (
    <ModalWrapper title={`Donate to ${animal.name}`} isOpen={isOpen} onClose={onClose}>
        <p className="mb-4">
            Your contribution helps {animal.shelterId} provide food, shelter, and medical care. 100% of your donation goes directly to the shelter.
        </p>
        <div className="grid grid-cols-2 gap-4 mb-6">
            {amounts.map((a) => (
                <button 
                    key={a}
                    onClick={() => setAmount(a)}
                    className={`p-4 rounded-lg font-bold text-lg transition-colors ${amount === a ? 'bg-indigo-500 text-white' : 'bg-gray-200 text-gray-800 hover:bg-gray-300'}`}>
                    R{a}
                </button>
            ))}
        </div>
         <button 
            onClick={handleConfirm}
            className="w-full bg-green-600 text-white font-bold py-3 px-4 rounded-lg hover:bg-green-500 transition-colors text-center"
        >
            Donate R{amount} via SnapScan/PayFast
        </button>
    </ModalWrapper>
  );
};

export default DonateModal;
