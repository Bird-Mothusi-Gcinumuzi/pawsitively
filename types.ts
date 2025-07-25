export enum AppView {
  Discover,
  Dashboard,
  Profile,
}

export enum Role {
  User,
  Shelter,
  Admin,
}

export enum AuthScreen {
  Login,
  SignUp,
}

export enum BadgeType {
  Urgent = 'Urgent Medical',
  NeedsWalker = 'Needs Walker Today',
  New = 'New Arrival',
}

export enum ShelterStatus {
  Pending = 'Pending',
  Approved = 'Approved',
  Rejected = 'Rejected',
}

export interface User {
  id: string;
  name: string;
  role: Role.User;
}

export interface Shelter {
  id: string;
  name: string;
  status: ShelterStatus;
  availableWalkSlots: string[];
}

export interface Animal {
  id: number;
  name: string;
  age: number;
  species: string;
  bio: string;
  imageUrl: string;
  distance: number; // in km
  shelterId: string;
  badges: BadgeType[];
}

export interface Like {
  userId: string;
  animalId: number;
}

export enum ModalType {
    None,
    Donate,
    Walk,
    Share,
    AddAnimal,
    EditAnimal,
    Gamification,
}
