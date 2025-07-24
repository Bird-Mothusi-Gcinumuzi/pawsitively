
import React from 'react';
import { Dog } from '../types';
import Badge from './Badge';

interface DogCardProps {
  dog: Dog;
  style?: React.CSSProperties;
}

const DogCard: React.FC<DogCardProps & React.HTMLAttributes<HTMLDivElement>> = ({ dog, style, ...props }) => {
  return (
    <div
      {...props}
      style={style}
      className="absolute w-full h-full touch-none cursor-grab active:cursor-grabbing"
    >
        <div className="relative h-full w-full bg-white rounded-2xl shadow-2xl overflow-hidden flex flex-col">
          <img
            src={dog.imageUrl}
            alt={dog.name}
            className="w-full h-3/5 object-cover"
          />
          <div className="absolute top-2 left-2 flex flex-wrap gap-2">
            {dog.badges.map((badgeType) => (
              <Badge key={badgeType} type={badgeType} />
            ))}
          </div>

          <div className="p-4 flex-grow flex flex-col justify-between">
            <div>
                <div className="flex justify-between items-baseline">
                    <h2 className="text-3xl font-bold text-gray-900">{dog.name}, {dog.age}</h2>
                    <span className="text-sm font-semibold text-gray-500">{dog.distance}km away</span>
                </div>
                <p className="text-gray-600 text-sm mb-2">{dog.species}</p>
                <p className="text-gray-700 text-base leading-relaxed">{dog.bio}</p>
            </div>
            <p className="text-center text-xs text-gray-400 mt-2">
                At {dog.shelter.name}
            </p>
          </div>
        </div>
    </div>
  );
};

export default DogCard;