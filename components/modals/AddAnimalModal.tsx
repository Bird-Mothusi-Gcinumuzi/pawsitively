
import React, { useState } from 'react';
import ModalWrapper from './ModalWrapper';
import { Animal } from '../../types';

type NewAnimalData = Omit<Animal, 'id' | 'shelter' | 'badges' | 'distance'>;

interface AddAnimalModalProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: (newAnimal: NewAnimalData) => void;
}

const AddAnimalModal: React.FC<AddAnimalModalProps> = ({ isOpen, onClose, onConfirm }) => {
  const [name, setName] = useState('');
  const [species, setSpecies] = useState('');
  const [age, setAge] = useState('');
  const [bio, setBio] = useState('');
  const [imageUrl, setImageUrl] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !species || !age || !bio || !imageUrl) {
        alert("Please fill out all fields.");
        return;
    }
    onConfirm({
        name,
        species,
        age: parseInt(age, 10),
        bio,
        imageUrl,
    });
    // Reset form and close
    setName('');
    setSpecies('');
    setAge('');
    setBio('');
    setImageUrl('');
    onClose();
  };

  return (
    <ModalWrapper title="Add a New Animal" isOpen={isOpen} onClose={onClose}>
        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            <input
                type="text"
                placeholder="Animal's Name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
                className="w-full px-4 py-3 bg-gray-100 border border-gray-300 rounded-lg focus:ring-2 focus:ring-rose-400 focus:border-rose-400 outline-none transition"
            />
            <input
                type="text"
                placeholder="Species (e.g., Cat, Rabbit, Dog)"
                value={species}
                onChange={(e) => setSpecies(e.target.value)}
                required
                className="w-full px-4 py-3 bg-gray-100 border border-gray-300 rounded-lg focus:ring-2 focus:ring-rose-400 focus:border-rose-400 outline-none transition"
            />
            <input
                type="number"
                placeholder="Age"
                value={age}
                onChange={(e) => setAge(e.target.value)}
                required
                className="w-full px-4 py-3 bg-gray-100 border border-gray-300 rounded-lg focus:ring-2 focus:ring-rose-400 focus:border-rose-400 outline-none transition"
            />
            <textarea
                placeholder="Short Bio"
                value={bio}
                onChange={(e) => setBio(e.target.value)}
                required
                className="w-full px-4 py-3 bg-gray-100 border border-gray-300 rounded-lg focus:ring-2 focus:ring-rose-400 focus:border-rose-400 outline-none transition"
                rows={3}
            />
            <input
                type="url"
                placeholder="Image URL"
                value={imageUrl}
                onChange={(e) => setImageUrl(e.target.value)}
                required
                className="w-full px-4 py-3 bg-gray-100 border border-gray-300 rounded-lg focus:ring-2 focus:ring-rose-400 focus:border-rose-400 outline-none transition"
            />
            <button
                type="submit"
                className="w-full bg-rose-500 text-white font-bold py-3 px-4 rounded-lg hover:bg-rose-600 transition-colors text-center shadow-lg"
            >
                Add Animal
            </button>
        </form>
    </ModalWrapper>
  );
};

export default AddAnimalModal;