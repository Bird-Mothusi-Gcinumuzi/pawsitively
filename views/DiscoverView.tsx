
import React, { useState, useRef, useEffect } from 'react';
import { useDrag } from '@use-gesture/react';
import { useAnimalData } from '../hooks/useAnimalData';
import AnimalCard from '../components/AnimalCard';
import ActionButtons from '../components/ActionButtons';
import DistanceSlider from '../components/DistanceSlider';
import { PawIcon } from '../components/icons';
import { Animal } from '../types';

interface DiscoverViewProps {
  animalData: ReturnType<typeof useAnimalData>;
  onAdopt: () => void;
  onOpenDonate: () => void;
  onOpenWalk: () => void;
  onOpenShare: () => void;
}

const DiscoverView: React.FC<DiscoverViewProps> = ({ animalData, onAdopt, onOpenDonate, onOpenWalk, onOpenShare }) => {
    const { currentAnimal, nextAnimal, distance, setDistance, hasMoreAnimals, filteredAnimalsCount } = animalData;
    const [style, setStyle] = useState({ x: 0, y: 0, rotate: 0, scale: 1, transition: 'none' });
    const isAnimating = useRef(false);

    // Reset card position when the animal changes
    useEffect(() => {
        setStyle({ x: 0, y: 0, rotate: 0, scale: 1, transition: 'none' });
    }, [currentAnimal]);


    const animateAndAdvance = (dir: 1 | -1, onComplete: () => void = () => {}) => {
        if (isAnimating.current || !currentAnimal) return;
        isAnimating.current = true;
        
        const flyOutX = (window.innerWidth + 200) * dir;
        
        setStyle({
            x: flyOutX,
            rotate: dir * 35,
            scale: 1.1,
            y: 20,
            transition: 'all 0.4s ease-out'
        });

        setTimeout(() => {
            onComplete();
            nextAnimal(currentAnimal.id);
            isAnimating.current = false;
        }, 400);
    };

    const bind = useDrag(({ active, movement: [mx], direction: [xDir], cancel }) => {
        if (isAnimating.current) return;
        const trigger = Math.abs(mx) > window.innerWidth / 3;

        if (!active && trigger) {
            const dir = xDir > 0 ? 1 : -1;
            animateAndAdvance(dir, dir === 1 ? onAdopt : () => {});
            return;
        }

        setStyle({
            x: active ? mx : 0,
            rotate: mx / 20,
            scale: active ? 1.05 : 1,
            y: 0,
            transition: active ? 'none' : 'all 0.2s ease-out',
        });
    });

    const handleAdoptClick = () => animateAndAdvance(1, onAdopt);

    return (
      <div className="flex-grow w-full h-full flex flex-col justify-between items-center">
        <div className="w-full max-w-md">
          <DistanceSlider distance={distance} setDistance={setDistance} animalCount={filteredAnimalsCount} />
        </div>

        <div className="relative w-full max-w-md flex-grow my-4" style={{ maxHeight: '75vh', aspectRatio: '3 / 4' }}>
          {hasMoreAnimals && currentAnimal ? (
            <>
              {/* Background card for stack effect */}
              <div className="absolute w-full h-full bg-white border-2 border-gray-200 rounded-2xl transform rotate-[-4deg] scale-95 top-0 left-0"></div>
              <AnimalCard
                {...bind()}
                animal={currentAnimal}
                style={{
                  transform: `translate3d(${style.x}px, ${style.y}px, 0) rotate(${style.rotate}deg) scale(${style.scale})`,
                  transition: style.transition,
                }}
              />
            </>
          ) : (
            <div className="w-full h-full flex flex-col justify-center items-center bg-white rounded-2xl p-8 text-center">
                <PawIcon className="w-24 h-24 text-gray-300 mb-4" />
                <h2 className="text-2xl font-bold text-gray-800">All Paws Accounted For!</h2>
                <p className="text-gray-500 mt-2">
                    You've seen all the available animals in this area. Try increasing the search radius or check back later.
                </p>
            </div>
          )}
        </div>

        <div className="w-full max-w-md mt-auto">
          <ActionButtons
            onDonate={onOpenDonate}
            onWalk={onOpenWalk}
            onAdopt={handleAdoptClick}
            onShare={onOpenShare}
            disabled={!hasMoreAnimals || isAnimating.current}
          />
        </div>
      </div>
    );
};

export default DiscoverView;