
import React from 'react';
import { AppView } from '../types';
import { HomeIcon, ChartBarSquareIcon, UserCircleIcon } from './icons';

interface BottomNavProps {
    activeView: AppView;
    onNavigate: (view: AppView) => void;
}

interface NavItemProps {
  icon: React.ReactNode;
  label: string;
  isActive: boolean;
  onClick: () => void;
}

const NavItem: React.FC<NavItemProps> = ({ icon, label, isActive, onClick }) => {
  const activeClass = isActive ? 'text-rose-500' : 'text-gray-400';
  return (
    <button onClick={onClick} className={`flex flex-col items-center justify-center gap-1 w-20 h-full transition-colors duration-200 hover:text-rose-400 ${activeClass}`}>
      <div className="w-6 h-6">
        {icon}
      </div>
      <span className="text-xs font-medium">{label}</span>
    </button>
  );
};

const BottomNav: React.FC<BottomNavProps> = ({ activeView, onNavigate }) => {
  const navItems = [
    { view: AppView.Discover, label: 'Discover', icon: <HomeIcon className="w-full h-full" /> },
    { view: AppView.Dashboard, label: 'Dashboard', icon: <ChartBarSquareIcon className="w-full h-full" /> },
    { view: AppView.Profile, label: 'Profile', icon: <UserCircleIcon className="w-full h-full" /> },
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 h-20 bg-white border-t border-gray-200 flex justify-around items-center z-20 shadow-[0_-1px_3px_rgba(0,0,0,0.1)]">
      {navItems.map(item => (
        <NavItem
          key={item.label}
          icon={item.icon}
          label={item.label}
          isActive={activeView === item.view}
          onClick={() => onNavigate(item.view)}
        />
      ))}
    </nav>
  );
};

export default BottomNav;