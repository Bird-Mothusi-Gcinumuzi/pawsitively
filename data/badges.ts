
import React from 'react';
import { HeartIcon, WalkIcon, DonateIcon, ShareIcon } from '../components/icons';

// The keys for the different stats we track for badges
export type BadgeStat = 'adoptions' | 'walks' | 'donations' | 'shares';

// The interface for a badge's metadata
export interface BadgeInfo {
    name: string;
    description: string;
    icon: React.FC<{className?: string}>;
    stat: BadgeStat;
    unlocksAt: number;
}

// A type for the unique keys of each badge
export type BadgeKey = 
    | 'firstLike' 
    | 'tenLikes' 
    | 'fiftyLikes' 
    | 'firstWalk' 
    | 'fiveWalks' 
    | 'firstDonation' 
    | 'fiveDonations' 
    | 'firstShare';

// A record containing all available badges and their unlock criteria
export const allBadges: Record<BadgeKey, BadgeInfo> = {
    firstLike: {
        name: 'First Connection',
        description: "You've shown interest in your first animal!",
        icon: HeartIcon,
        stat: 'adoptions',
        unlocksAt: 1,
    },
    tenLikes: {
        name: 'Animal Lover',
        description: "You've liked 10 different animals.",
        icon: HeartIcon,
        stat: 'adoptions',
        unlocksAt: 10,
    },
    fiftyLikes: {
        name: 'Super Fan',
        description: "You've liked 50 animals! You're a true champion.",
        icon: HeartIcon,
        stat: 'adoptions',
        unlocksAt: 50,
    },
    firstWalk: {
        name: 'First Step',
        description: 'You booked your first walk. Pawsome!',
        icon: WalkIcon,
        stat: 'walks',
        unlocksAt: 1,
    },
    fiveWalks: {
        name: 'Seasoned Walker',
        description: "You've booked 5 walks. Keep up the great work!",
        icon: WalkIcon,
        stat: 'walks',
        unlocksAt: 5,
    },
    firstDonation: {
        name: 'Generous Heart',
        description: 'Thank you for making your first donation!',
        icon: DonateIcon,
        stat: 'donations',
        unlocksAt: 1,
    },
     fiveDonations: {
        name: 'Patron Saint',
        description: 'You have made 5 donations. Your support is incredible!',
        icon: DonateIcon,
        stat: 'donations',
        unlocksAt: 5,
    },
    firstShare: {
        name: 'Town Crier',
        description: "You've shared your first profile. Spreading the word helps!",
        icon: ShareIcon,
        stat: 'shares',
        unlocksAt: 1,
    },
};
