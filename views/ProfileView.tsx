import React from 'react';
import {
    UserCircleIcon, 
    PencilIcon, 
    BellIcon, 
    ShieldCheckIcon, 
    LogoutIcon, 
    ChevronRightIcon, 
    WalkIcon, 
    DonateIcon, 
    ShareIcon, 
    HeartIcon 
} from '../components/icons';
import { allBadges, BadgeInfo, BadgeKey } from '../data/badges';

import { useAuth } from '../src/context/AuthContext';

interface ProfileViewProps {  activityStats: {
      adoptions: number;
      walks: number;
      donatedAmount: number;
      shares: number;
  };
  earnedBadges: Set<BadgeKey>;
  walkRequests: any[];
}

const StatItem: React.FC<{ icon: React.ReactNode; value: string; label: string }> = ({ icon, value, label }) => (
    <div className="bg-white rounded-xl p-4 flex flex-col items-center justify-center text-center shadow-sm">
        <div className="text-rose-500 mb-2">{icon}</div>
        <p className="text-2xl font-bold text-gray-900">{value}</p>
        <p className="text-xs text-gray-500 font-medium uppercase tracking-wider">{label}</p>
    </div>
);

const ActionItem: React.FC<{ icon: React.ReactNode; label: string; onClick?: () => void; isLogout?: boolean }> = ({ icon, label, onClick, isLogout = false }) => {
    const textColor = isLogout ? 'text-red-500' : 'text-gray-800';
    return (
        <button onClick={onClick} className={`w-full flex items-center gap-4 p-4 bg-white rounded-xl shadow-sm text-left transition-colors hover:bg-gray-50`}>
            <div className="text-gray-500">{icon}</div>
            <span className={`flex-grow font-semibold ${textColor}`}>{label}</span>
            {!isLogout && <ChevronRightIcon className="w-5 h-5 text-gray-400" />}
        </button>
    );
};

const BadgeDisplay: React.FC<{ badgeInfo: BadgeInfo; isEarned: boolean }> = ({ badgeInfo, isEarned }) => {
    const color = isEarned ? 'text-rose-500 bg-rose-100' : 'text-gray-400 bg-gray-200';
    const iconColor = isEarned ? 'text-rose-500' : 'text-gray-400';
    return (
        <div className="relative group flex flex-col items-center" aria-label={`${badgeInfo.name}: ${badgeInfo.description}`}>
            <div className={`w-16 h-16 rounded-full flex items-center justify-center transition-all duration-300 ${color}`}>
                <badgeInfo.icon className={`w-8 h-8 ${iconColor}`} />
            </div>
            <p className={`mt-2 text-xs font-semibold text-center ${isEarned ? 'text-gray-800' : 'text-gray-500'}`}>{badgeInfo.name}</p>
            {/* Tooltip for desktop */}
            <div className="absolute bottom-full mb-2 w-48 bg-gray-800 text-white text-xs rounded py-1 px-2 text-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none z-10">
                {badgeInfo.description}
                {!isEarned && <span className="block font-bold">({badgeInfo.stat.replace(/s$/, '')} x{badgeInfo.unlocksAt})</span>}
            </div>
        </div>
    );
};

const WalkRequestItem: React.FC<{ request: any }> = ({ request }) => (
    <div className="flex items-center justify-between gap-4 p-4 border border-gray-200 rounded-xl">
        <div>
            <p className="font-bold text-lg text-gray-900">Walk on {request.slot}</p>
            <p className="text-sm text-gray-500">Status: {request.status}</p>
        </div>
    </div>
);


const ProfileView: React.FC<ProfileViewProps> = ({ activityStats, earnedBadges, walkRequests }) => {
    const { logout } = useAuth();

  return (
    <div className="w-full max-w-md h-full flex flex-col gap-8 animate-fade-in-up">
      {/* Profile Header */}
      <div className="flex flex-col items-center text-center">
        <UserCircleIcon className="w-24 h-24 text-gray-300" />
        <h2 className="text-3xl font-bold text-gray-900 mt-4">Alex Ray</h2>
        <p className="text-gray-500">Joined June 2024</p>
      </div>

      {/* Stats Grid */}
      <div>
        <h3 className="text-lg font-semibold text-gray-700 mb-3 px-1">Your Activity</h3>
        <div className="grid grid-cols-2 gap-4">
            <StatItem icon={<HeartIcon className="w-8 h-8"/>} value={activityStats.adoptions.toString()} label="Animals Liked" />
            <StatItem icon={<WalkIcon className="w-8 h-8"/>} value={activityStats.walks.toString()} label="Walks Booked" />
            <StatItem icon={<DonateIcon className="w-8 h-8"/>} value={`R${activityStats.donatedAmount}`} label="Total Donated" />
            <StatItem icon={<ShareIcon className="w-8 h-8"/>} value={activityStats.shares.toString()} label="Profiles Shared" />
        </div>
      </div>
      
       {/* Walk Requests Section */}
        <div>
            <h3 className="text-lg font-semibold text-gray-700 mb-3 px-1">Your Walk Requests</h3>
            <div className="space-y-4">
                {walkRequests.length > 0 ? (
                    walkRequests.map(request => (
                        <WalkRequestItem key={request.id} request={request} />
                    ))
                ) : (
                    <p className="text-gray-500 text-center py-8">No walk requests found.</p>
                )}
            </div>
        </div>

       {/* Badges Section */}
      <div>
        <h3 className="text-lg font-semibold text-gray-700 mb-3 px-1">Badges Unlocked</h3>
        <div className="p-4 bg-white rounded-xl shadow-sm">
            <div className="grid grid-cols-4 gap-y-4 gap-x-2">
                {(Object.keys(allBadges) as BadgeKey[]).map(key => (
                    <BadgeDisplay key={key} badgeInfo={allBadges[key]} isEarned={earnedBadges.has(key)} />
                ))}
            </div>
        </div>
      </div>

      {/* Action List */}
      <div>
        <h3 className="text-lg font-semibold text-gray-700 mb-3 px-1">Settings</h3>
        <div className="flex flex-col gap-3">
             <ActionItem
                icon={<PencilIcon className="w-6 h-6" />}
                label="Edit Profile"
                onClick={() => alert('Edit Profile clicked!')}
            />
             <ActionItem
                icon={<BellIcon className="w-6 h-6" />}
                label="Notification Settings"
                onClick={() => alert('Notifications clicked!')}
            />
             <ActionItem
                icon={<ShieldCheckIcon className="w-6 h-6" />}
                label="Privacy Policy"
                onClick={() => alert('Privacy Policy clicked!')}
            />
             <ActionItem
                icon={<LogoutIcon className="w-6 h-6" />}
                label="Logout"
                onClick={logout}
                isLogout
            />
        </div>
      </div>
    </div>
  );
};

export default ProfileView;
