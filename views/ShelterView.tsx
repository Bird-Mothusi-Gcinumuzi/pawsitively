
import React, { useMemo } from 'react';
import { LogoutIcon, PawIcon, PencilIcon, TrashIcon } from '../components/icons';
import { Animal } from '../types';

interface ShelterViewProps {
  onLogout: () => void;
  shelterId: string;
  animals: Animal[];
  onOpenAddAnimalModal: () => void;
  onOpenEditAnimalModal: (animal: Animal) => void;
  onDeleteAnimal: (animalId: number) => void;
}

const ShelterView: React.FC<ShelterViewProps> = ({ onLogout, shelterId, animals, onOpenAddAnimalModal, onOpenEditAnimalModal, onDeleteAnimal }) => {
  const { shelter, shelterAnimals } = useMemo(() => {
    const shelterAnimals = animals.filter(animal => animal.shelter.id === shelterId);
    const shelter = shelterAnimals.length > 0 ? shelterAnimals[0].shelter : { id: shelterId, name: 'Your Shelter' };
    return { shelter, shelterAnimals };
  }, [animals, shelterId]);


  return (
    <div className="w-full max-w-4xl mx-auto h-full flex flex-col gap-4">
      <div className="flex justify-between items-center mb-4 flex-wrap gap-4">
        <div>
          <h2 className="text-3xl font-bold text-gray-900">Shelter Dashboard</h2>
          <p className="text-gray-500">{shelter.name}</p>
        </div>
        <button
          onClick={onLogout}
          className="flex items-center gap-2 px-4 py-2 bg-gray-200 text-gray-700 font-semibold rounded-lg hover:bg-gray-300 transition-colors"
        >
          <LogoutIcon className="w-5 h-5" />
          <span>Logout</span>
        </button>
      </div>

      <div className="bg-white p-6 rounded-2xl shadow-sm">
        <div className="flex justify-between items-center mb-4">
            <h3 className="text-xl font-bold text-gray-800">Your Animals ({shelterAnimals.length})</h3>
            <button
              onClick={onOpenAddAnimalModal}
              className="flex items-center gap-2 px-4 py-2 bg-rose-500 text-white font-semibold rounded-lg hover:bg-rose-600 transition-colors"
            >
              <PawIcon className="w-5 h-5" />
              <span>Add New Animal</span>
            </button>
        </div>
        <div className="space-y-4">
          {shelterAnimals.length > 0 ? (
            shelterAnimals.map(animal => (
              <div key={animal.id} className="flex items-center gap-4 p-4 border border-gray-200 rounded-xl hover:bg-gray-50 transition-colors">
                <img src={animal.imageUrl} alt={animal.name} className="w-20 h-20 rounded-md object-cover" />
                <div className="flex-grow">
                  <p className="font-bold text-lg text-gray-900">{animal.name}</p>
                  <p className="text-sm text-gray-600">{animal.species}</p>
                  <div className="flex gap-2 mt-1">
                    {animal.badges.map(badge => (
                      <span key={badge} className="text-xs font-semibold px-2 py-0.5 rounded-full bg-rose-100 text-rose-800">{badge}</span>
                    ))}
                  </div>
                </div>
                <div className="flex items-center gap-2">
                    <button onClick={() => onOpenEditAnimalModal(animal)} className="p-2 text-gray-500 hover:text-indigo-600 hover:bg-indigo-100 rounded-full transition-colors" aria-label={`Edit ${animal.name}`}>
                        <PencilIcon className="w-5 h-5" />
                    </button>
                    <button onClick={() => onDeleteAnimal(animal.id)} className="p-2 text-gray-500 hover:text-red-600 hover:bg-red-100 rounded-full transition-colors" aria-label={`Delete ${animal.name}`}>
                        <TrashIcon className="w-5 h-5" />
                    </button>
                </div>
              </div>
            ))
          ) : (
            <p className="text-gray-500 text-center py-8">You have no animals listed currently.</p>
          )}
        </div>
      </div>
    </div>
  );
};

export default ShelterView;