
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

export interface Shelter {
  id: string;
  name: string;
}

export interface Animal {
  id: number;
  name: string;
  age: number;
  species: string;
  bio: string;
  imageUrl: string;
  distance: number; // in km
  shelter: Shelter;
  badges: BadgeType[];
}

export type Dog = Animal;

export enum ModalType {
    None,
    Donate,
    Walk,
    Share,
    AddAnimal,
    EditAnimal,
    Gamification,
}