import React, { useMemo, useState } from 'react';
import { LogoutIcon, PawIcon, PencilIcon, TrashIcon, PlusIcon, XMarkIcon } from '../components/icons';
import { Animal, Shelter } from '../types';

interface ShelterViewProps {
  onLogout: () => void;
  shelterId: string;
  animals: Animal[];
  shelters: Shelter[];
  walkRequests: any[];
    onAcceptWalkRequest: (requestId: string) => void;
    onDeclineWalkRequest: (requestId: string) => void;
      onUpdateShelterWalkSlots: (shelterId: string, newSlots: string[]) => void;
  onOpenAddAnimalModal: () => void;
  onOpenEditAnimalModal: (animal: Animal) => void;
  onDeleteAnimal: (animalId: number) => void;
}

const ShelterView: React.FC<ShelterViewProps> = ({ onLogout, shelterId, animals, shelters, walkRequests, onOpenAddAnimalModal, onOpenEditAnimalModal, onDeleteAnimal, onAcceptWalkRequest, onDeclineWalkRequest, onUpdateShelterWalkSlots }) => {
  const { shelter, shelterAnimals } = useMemo(() => {
    const shelter = shelters.find(s => s.id === shelterId) || { id: shelterId, name: 'Your Shelter', availableWalkSlots: [] };
    const shelterAnimals = animals.filter(animal => animal.shelterId === shelterId);
    return { shelter, shelterAnimals };
  }, [animals, shelters, shelterId]);

    const shelterWalkRequests = useMemo(() => {
        return walkRequests.filter(req => req.shelterId === shelterId);
    }, [walkRequests, shelterId]);

    const [newSlot, setNewSlot] = useState('');

    const handleAddSlot = () => {
        if (newSlot && shelter) {
            const updatedSlots = [...(shelter.availableWalkSlots || []), newSlot];
            onUpdateShelterWalkSlots(shelterId, updatedSlots);
            setNewSlot('');
        }
    };

    const handleRemoveSlot = (slotToRemove: string) => {
        if (shelter) {
            const updatedSlots = (shelter.availableWalkSlots || []).filter(slot => slot !== slotToRemove);
            onUpdateShelterWalkSlots(shelterId, updatedSlots);
        }
    };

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

         {/* Walk Slots Management Section */}
        <div className="bg-white p-6 rounded-2xl shadow-sm">
            <h3 className="text-xl font-bold text-gray-800 mb-4">Manage Walk Slots</h3>
            <div className="flex gap-2 mb-4">
                <input
                    type="text"
                    placeholder="New walk slot (e.g., Monday 10:00 AM)"
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-rose-400 focus:border-rose-400 outline-none transition"
                    value={newSlot}
                    onChange={(e) => setNewSlot(e.target.value)}
                />
                <button
                    onClick={handleAddSlot}
                    className="bg-rose-500 text-white font-semibold py-2 px-4 rounded-lg hover:bg-rose-600 transition-colors"
                >
                    <PlusIcon className="w-5 h-5 inline-block mr-1" />Add Slot
                </button>
            </div>
            {shelter && shelter.availableWalkSlots && (shelter.availableWalkSlots || []).length > 0 ? (
                <ul className="list-disc list-inside">
                    {(shelter.availableWalkSlots || []).map((slot) => (
                        <li key={slot} className="flex items-center justify-between py-2">
                            {slot}
                            <button
                                onClick={() => handleRemoveSlot(slot)}
                                className="text-red-500 hover:text-red-700 transition-colors"
                            >
                                <XMarkIcon className="w-5 h-5" />
                            </button>
                        </li>
                    ))}
                </ul>
            ) : (
                <p className="text-gray-500">No walk slots available. Add some slots to allow users to book walks.</p>
            )}
        </div>

        {/* Walk Requests Section */}
        <div className="bg-white p-6 rounded-2xl shadow-sm">
            <h3 className="text-xl font-bold text-gray-800 mb-4">Walk Requests ({shelterWalkRequests.length})</h3>
            <div className="space-y-4">
                {shelterWalkRequests.length > 0 ? (
                    shelterWalkRequests.map(request => {
                        const animal = animals.find(a => a.id === request.animalId);
                        return (
                            <div key={request.id} className="flex items-center justify-between gap-4 p-4 border border-gray-200 rounded-xl">
                                <div>
                                    <p className="font-bold text-lg text-gray-900">{animal?.name} - {request.slot}</p>
                                    <p className="text-sm text-gray-500">User ID: {request.userId}</p>
                                </div>
                                <div className="flex items-center gap-2">
                                    <button onClick={() => onAcceptWalkRequest(request.id)} className="p-2 text-gray-500 hover:text-green-600 hover:bg-green-100 rounded-full transition-colors" aria-label={`Accept Walk Request`}>
                                        Accept
                                    </button>
                                    <button onClick={() => onDeclineWalkRequest(request.id)} className="p-2 text-gray-500 hover:text-red-600 hover:bg-red-100 rounded-full transition-colors" aria-label={`Decline Walk Request`}>
                                        Decline
                                    </button>
                                </div>
                            </div>
                        );
                    })
                ) : (
                    <p className="text-gray-500 text-center py-8">No walk requests at this time.</p>
                )}
            </div>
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