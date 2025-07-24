
import React, { useState, useEffect } from 'react';
import ModalWrapper from './ModalWrapper';
import { Animal } from '../../types';

interface EditAnimalModalProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: (updatedAnimal: Animal) => void;
  animalToEdit: Animal | null;
}

const EditAnimalModal: React.FC<EditAnimalModalProps> = ({ isOpen, onClose, onConfirm, animalToEdit }) => {
  const [name, setName] = useState('');
  const [species, setSpecies] = useState('');
  const [age, setAge] = useState('');
  const [bio, setBio] = useState('');
  const [imageUrl, setImageUrl] = useState('');

  useEffect(() => {
    if (animalToEdit) {
      setName(animalToEdit.name);
      setSpecies(animalToEdit.species);
      setAge(animalToEdit.age.toString());
      setBio(animalToEdit.bio);
      setImageUrl(animalToEdit.imageUrl);
    }
  }, [animalToEdit]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!animalToEdit || !name || !species || !age || !bio || !imageUrl) {
      alert("Please fill out all fields.");
      return;
    }
    const updatedAnimal: Animal = {
      ...animalToEdit,
      name,
      species,
      age: parseInt(age, 10),
      bio,
      imageUrl,
    };
    onConfirm(updatedAnimal);
  };

  if (!animalToEdit) return null;

  return (
    <ModalWrapper title={`Edit ${animalToEdit.name}'s Profile`} isOpen={isOpen} onClose={onClose}>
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
          className="w-full bg-indigo-500 text-white font-bold py-3 px-4 rounded-lg hover:bg-indigo-600 transition-colors text-center shadow-lg"
        >
          Save Changes
        </button>
      </form>
    </ModalWrapper>
  );
};

export default EditAnimalModal;
