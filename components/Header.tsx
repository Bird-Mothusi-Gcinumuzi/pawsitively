
import React from 'react';
import { PawIcon } from './icons';

const Header: React.FC = () => {
  return (
    <header className="fixed top-0 left-0 right-0 bg-white/80 backdrop-blur-sm z-20 border-b border-gray-200">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <PawIcon className="w-8 h-8 text-rose-500" />
          <h1 className="text-2xl font-bold text-gray-900 tracking-tight">
            Pawsitively
          </h1>
        </div>
      </div>
    </header>
  );
};

export default Header;