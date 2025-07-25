
import React, { useMemo } from 'react';
import { Animal, Shelter, ShelterStatus } from '../types';
import { LogoutIcon, PencilIcon, TrashIcon, CheckCircleIcon, XCircleIcon } from '../components/icons';

interface AdminViewProps {
  onLogout: () => void;
  animals: Animal[];
  shelters: Shelter[];
  onOpenEditAnimalModal: (animal: Animal) => void;
  onDeleteAnimal: (animalId: number) => void;
  onUpdateShelterStatus: (shelterId: string, status: ShelterStatus) => void;
}

const AdminView: React.FC<AdminViewProps> = ({ onLogout, animals, shelters, onOpenEditAnimalModal, onDeleteAnimal, onUpdateShelterStatus }) => {
  
  const pendingShelters = useMemo(() => {
    return shelters.filter(s => s.status === ShelterStatus.Pending);
  }, [shelters]);

  const getAnimalShelter = (shelterId: string) => {
    return shelters.find(s => s.id === shelterId);
  }

  return (
    <div className="w-full max-w-4xl mx-auto h-full flex flex-col gap-8">
      <div className="flex justify-between items-center mb-4 flex-wrap gap-4">
        <div>
          <h2 className="text-3xl font-bold text-gray-900">Admin Dashboard</h2>
          <p className="text-gray-500">Global application overview & management.</p>
        </div>
        <button
          onClick={onLogout}
          className="flex items-center gap-2 px-4 py-2 bg-gray-200 text-gray-700 font-semibold rounded-lg hover:bg-gray-300 transition-colors"
        >
          <LogoutIcon className="w-5 h-5" />
          <span>Logout</span>
        </button>
      </div>

      {/* Shelter Approval Section */}
      {pendingShelters.length > 0 && (
        <div className="bg-white p-6 rounded-2xl shadow-sm">
          <h3 className="text-xl font-bold text-gray-800 mb-4">Pending Shelter Approvals ({pendingShelters.length})</h3>
          <div className="space-y-4">
            {pendingShelters.map(shelter => (
              <div key={shelter.id} className="flex items-center justify-between gap-4 p-4 border border-gray-200 rounded-xl">
                <div>
                  <p className="font-bold text-lg text-gray-900">{shelter.name}</p>
                  <p className="text-sm text-gray-500">Status: <span className="font-semibold text-amber-600">{shelter.status}</span></p>
                </div>
                <div className="flex items-center gap-2">
                  <button onClick={() => onUpdateShelterStatus(shelter.id, ShelterStatus.Approved)} className="p-2 text-gray-500 hover:text-green-600 hover:bg-green-100 rounded-full transition-colors" aria-label={`Approve ${shelter.name}`}>
                    <CheckCircleIcon className="w-6 h-6" />
                  </button>
                  <button onClick={() => onUpdateShelterStatus(shelter.id, ShelterStatus.Rejected)} className="p-2 text-gray-500 hover:text-red-600 hover:bg-red-100 rounded-full transition-colors" aria-label={`Reject ${shelter.name}`}>
                    <XCircleIcon className="w-6 h-6" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
      
      {/* Animal Management Section */}
      <div className="bg-white p-6 rounded-2xl shadow-sm">
        <h3 className="text-xl font-bold text-gray-800 mb-4">Animal Management ({animals.length})</h3>
        <div className="space-y-4">
          {animals.length > 0 ? (
            animals.map(animal => {
              const shelter = getAnimalShelter(animal.shelterId);
              return (
                <div key={animal.id} className="flex items-center gap-4 p-4 border border-gray-200 rounded-xl hover:bg-gray-50 transition-colors">
                  <img src={animal.imageUrl} alt={animal.name} className="w-20 h-20 rounded-md object-cover" />
                  <div className="flex-grow">
                    <p className="font-bold text-lg text-gray-900">{animal.name}</p>
                    <p className="text-sm text-gray-600">{animal.species} at <span className="font-medium">{shelter?.name || 'Unknown Shelter'}</span></p>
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
              );
            })
          ) : (
            <p className="text-gray-500 text-center py-8">There are no animals on the platform currently.</p>
          )}
        </div>
      </div>
    </div>
  );
};

export default AdminView;