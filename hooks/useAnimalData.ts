
import { useState, useMemo, useCallback } from 'react';
import { Animal } from '../types';

export const useAnimalData = (allAnimals: Animal[]) => {
  const [distance, setDistance] = useState<number>(50);
  const [currentIndex, setCurrentIndex] =useState<number>(0);
  const [swipedAnimals, setSwipedAnimals] = useState<number[]>([]);

  const filteredAnimals = useMemo(() => {
    return allAnimals.filter(animal => animal.distance <= distance && !swipedAnimals.includes(animal.id));
  }, [distance, swipedAnimals, allAnimals]);

  const currentAnimal = useMemo(() => {
    if (filteredAnimals.length > 0) {
      return filteredAnimals[currentIndex % filteredAnimals.length];
    }
    return null;
  }, [filteredAnimals, currentIndex]);

  const nextAnimal = useCallback((animalId: number) => {
    setSwipedAnimals(prev => [...prev, animalId]);
    // The list will re-filter, so we can just stay at index 0 of the new list
    setCurrentIndex(0);
  }, []);
  
  const hasMoreAnimals = useMemo(() => filteredAnimals.length > 0, [filteredAnimals]);

  return {
    currentAnimal,
    nextAnimal,
    distance,
    setDistance,
    hasMoreAnimals,
    filteredAnimalsCount: filteredAnimals.length
  };
};