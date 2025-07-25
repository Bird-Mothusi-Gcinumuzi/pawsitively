
import React from 'react';
import { Animal } from '../types';
import Badge from './Badge';
import { HeartIcon } from './icons';

interface AnimalCardProps {
  animal: Animal;
  style?: React.CSSProperties;
  onLike: (animalId: number) => void;
}

const AnimalCard: React.FC<AnimalCardProps & React.HTMLAttributes<HTMLDivElement>> = ({ animal, style, onLike, ...props }) => {
  return (
    <div
      {...props}
      style={style}
      className="absolute w-full h-full touch-none cursor-grab active:cursor-grabbing"
    >
        <div className="relative h-full w-full bg-white rounded-2xl shadow-2xl overflow-hidden flex flex-col">
          <img
            src={animal.imageUrl}
            alt={animal.name}
            className="w-full h-3/5 object-cover"
          />
          <div className="absolute top-2 left-2 flex flex-wrap gap-2">
            {animal.badges.map((badgeType) => (
              <Badge key={badgeType} type={badgeType} />
            ))}
          </div>

          <div className="p-4 flex-grow flex flex-col justify-between">
            <div>
                <div className="flex justify-between items-baseline">
                    <h2 className="text-3xl font-bold text-gray-900">{animal.name}, {animal.age}</h2>
                    <span className="text-sm font-semibold text-gray-500">{animal.distance}km away</span>
                </div>
                <p className="text-gray-600 text-sm mb-2">{animal.species}</p>
                <p className="text-gray-700 text-base leading-relaxed">{animal.bio}</p>
            </div>
             <div className="flex justify-center mt-4">
                <button
                    onClick={() => onLike(animal.id)}
                    className="flex items-center gap-2 px-6 py-3 bg-rose-500 text-white font-bold rounded-full shadow-lg hover:bg-rose-600 transition-colors"
                >
                    <HeartIcon className="w-6 h-6" />
                    Like
                </button>
            </div>
            <p className="text-center text-xs text-gray-400 mt-2">
                At {animal.shelterId}
            </p>
          </div>
        </div>
    </div>
  );
};

export default AnimalCard;