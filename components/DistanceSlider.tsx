import React from 'react';

interface DistanceSliderProps {
  distance: number;
  setDistance: (distance: number) => void;
  animalCount: number;
}

const DistanceSlider: React.FC<DistanceSliderProps> = ({ distance, setDistance, animalCount }) => {
  return (
    <div className="w-full max-w-md mx-auto p-4 bg-white rounded-lg shadow-md">
      <label htmlFor="distance-slider" className="block text-sm font-medium text-gray-600 mb-2">
        Search radius: <span className="font-bold text-gray-900">{distance} km</span>
      </label>
      <input
        id="distance-slider"
        type="range"
        min="1"
        max="50"
        value={distance}
        onChange={(e) => setDistance(Number(e.target.value))}
        className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer range-lg accent-rose-500"
      />
       <p className="text-xs text-gray-500 mt-2 text-center">
        {animalCount} {animalCount === 1 ? 'animal' : 'animals'} found in this area.
      </p>
    </div>
  );
};

export default DistanceSlider;