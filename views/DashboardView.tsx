import React, { useMemo } from 'react';
import { BadgeType, Animal, Shelter } from '../types';
import { PawIcon, UserCircleIcon, HeartIcon, WalkIcon } from '../components/icons';
import StatCard from '../components/StatCard';

interface DashboardViewProps {
  animals: Animal[];
  shelters: Shelter[];
}

const DashboardView: React.FC<DashboardViewProps> = ({ animals, shelters }) => {
  const stats = useMemo(() => {
    const approvedShelters = shelters.filter(shelter => shelter.status === 'Approved');
    const uniqueShelterCount = approvedShelters.length;
    const needsWalkers = animals.filter(d => d.badges.includes(BadgeType.NeedsWalker)).length;
    const urgentCases = animals.filter(d => d.badges.includes(BadgeType.Urgent)).length;

    return {
      animalCount: animals.length,
      shelterCount: uniqueShelterCount,
      needsWalkers: needsWalkers,
      urgentCases: urgentCases,
    };
  }, [animals, shelters]);

  return (
    <div className="w-full max-w-md h-full flex flex-col gap-4">
        <div className="text-center mb-4">
            <h2 className="text-3xl font-bold text-gray-900">Community Dashboard</h2>
            <p className="text-gray-500">A live look at our impact.</p>
        </div>
        <StatCard 
            icon={<PawIcon className="w-7 h-7 text-white" />} 
            value={stats.animalCount} 
            label="Friends Waiting" 
            colorClass="bg-rose-500" 
        />
        <StatCard 
            icon={<UserCircleIcon className="w-7 h-7 text-white" />} 
            value={stats.shelterCount} 
            label="Partner Shelters" 
            colorClass="bg-indigo-500" 
        />
        <StatCard 
            icon={<HeartIcon className="w-7 h-7 text-white" />} 
            value={stats.urgentCases} 
            label="Urgent Medical Cases" 
            colorClass="bg-red-500" 
        />
         <StatCard 
            icon={<WalkIcon className="w-7 h-7 text-white" />} 
            value={stats.needsWalkers} 
            label="Animals Needing Walks" 
            colorClass="bg-teal-500" 
        />
    </div>
  );
};

export default DashboardView;