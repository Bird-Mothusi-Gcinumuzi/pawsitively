
import { useState, useMemo, useCallback, useEffect } from 'react';
import { Animal } from '../types';
import { collection, getDocs, query } from 'firebase/firestore';
import { db } from '../scr/utils/firebase'; // Assuming db is exported from firebase.ts

export const useAnimalData = () => {
  const [allAnimals, setAllAnimals] = useState<Animal[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [distance, setDistance] = useState<number>(50);
  const [currentIndex, setCurrentIndex] =useState<number>(0);
  const [swipedAnimals, setSwipedAnimals] = useState<number[]>([]);

  useEffect(() => {
    const fetchAnimals = async () => {
      try {
        const animalsCollectionRef = collection(db, 'animals');
        const q = query(animalsCollectionRef);
        const querySnapshot = await getDocs(q);
        const animalsData = querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() })) as Animal[];
        setAllAnimals(animalsData);
      } catch (err) {
        console.error("Error fetching animals:", err);
        setError("Failed to fetch animals.");
      } finally {
        setLoading(false);
      }
    };

    fetchAnimals();
  }, []); // Empty dependency array means this runs once on mount

  const filteredAnimals = useMemo(() => {
    return allAnimals.filter(animal => animal.distance <= distance && !swipedAnimals.includes(animal.id));
  }, [distance, swipedAnimals, allAnimals]);

  const nextAnimal = useCallback((animalId: number) => {
    setSwipedAnimals(prev => [...prev, animalId]);
    // The list will re-filter, so we can just stay at index 0 of the new list
    setCurrentIndex(0);
  }, []);
  
  const hasMoreAnimals = useMemo(() => filteredAnimals.length > 0, [filteredAnimals]);

  // Calculate currentAnimal based on the updated filteredAnimals after swiping
  const currentAnimal = useMemo(() => {
    if (filteredAnimals.length > 0) {
      return filteredAnimals[0]; // Always take the first animal after filtering
    }
    return null;
  }, [filteredAnimals]); // Depend on filteredAnimals

  return {
    currentAnimal,
    nextAnimal,
    setDistance,
    hasMoreAnimals,
    filteredAnimalsCount: filteredAnimals.length
  };
};