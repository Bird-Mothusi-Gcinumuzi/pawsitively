
import { useState, useMemo, useCallback } from 'react';
import { Dog } from '../types';
import { dogs as allDogs } from '../data/dogs';

export const useDogData = () => {
  const [distance, setDistance] = useState<number>(50);
  const [currentIndex, setCurrentIndex] = useState<number>(0);
  const [swipedDogs, setSwipedDogs] = useState<number[]>([]);

  const filteredDogs = useMemo(() => {
    return allDogs.filter(dog => dog.distance <= distance && !swipedDogs.includes(dog.id));
  }, [distance, swipedDogs]);

  const currentDog = useMemo(() => {
    if (filteredDogs.length > 0) {
      return filteredDogs[currentIndex % filteredDogs.length];
    }
    return null;
  }, [filteredDogs, currentIndex]);

  const nextDog = useCallback((dogId: number) => {
    setSwipedDogs(prev => [...prev, dogId]);
    // The list will re-filter, so we can just stay at index 0 of the new list
    setCurrentIndex(0);
  }, []);
  
  const hasMoreDogs = useMemo(() => filteredDogs.length > 0, [filteredDogs]);

  return {
    currentDog,
    nextDog,
    distance,
    setDistance,
    hasMoreDogs,
    filteredDogsCount: filteredDogs.length
  };
};
