
import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import DonateModal from './components/modals/DonateModal';
import WalkModal from './components/modals/WalkModal';
import ShareModal from './components/modals/ShareModal';
import AddAnimalModal from './components/modals/AddAnimalModal';
import EditAnimalModal from './components/modals/EditAnimalModal';
import GamificationModal from './components/modals/GamificationModal';
import { useAnimalData } from './hooks/useAnimalData';
import { ModalType, AppView, Role, AuthScreen, Animal } from './types';
import { allBadges, BadgeKey } from './data/badges';
import BottomNav from './components/BottomNav';
import DiscoverView from './views/DiscoverView';
import DashboardView from './views/DashboardView';
import ProfileView from './views/ProfileView';
import LoginView from './views/LoginView';
import SignUpView from './views/SignUpView';
import ShelterView from './views/ShelterView';
import AdminView from './views/AdminView';
import { animals as initialAnimals } from './data/animals';

const App: React.FC = () => {
  const [role, setRole] = useState<Role | null>(null);
  const [authScreen, setAuthScreen] = useState<AuthScreen>(AuthScreen.Login);
  const [animals, setAnimals] = useState<Animal[]>(initialAnimals);
  const [animalToEdit, setAnimalToEdit] = useState<Animal | null>(null);
  
  const animalData = useAnimalData(animals);
  const { currentAnimal, nextAnimal } = animalData;
  const [activeView, setActiveView] = useState<AppView>(AppView.Discover);
  const [activeModal, setActiveModal] = useState<ModalType>(ModalType.None);
  const [showToast, setShowToast] = useState<string | null>(null);

  // Gamification State
  const [activityStats, setActivityStats] = useState({
    adoptions: 34,
    walks: 5,
    donations: 3,
    donatedAmount: 450,
    shares: 12,
  });
  const [earnedBadges, setEarnedBadges] = useState<Set<BadgeKey>>(new Set(['firstLike', 'tenLikes', 'firstWalk', 'fiveWalks', 'firstDonation', 'firstShare']));
  const [achievement, setAchievement] = useState<{ title: string; description: string } | null>(null);

  const checkAndAwardBadges = (newStats: typeof activityStats) => {
    for (const key of Object.keys(allBadges) as BadgeKey[]) {
      if (!earnedBadges.has(key)) {
        const badge = allBadges[key];
        const statValue = newStats[badge.stat];
        if (statValue >= badge.unlocksAt) {
          setEarnedBadges(prev => new Set(prev).add(key));
          setAchievement({ title: badge.name, description: badge.description });
          setActiveModal(ModalType.Gamification);
          // Award one badge at a time to not overwhelm the user
          return; 
        }
      }
    }
  };

  const handleLogin = (selectedRole: Role) => {
    setRole(selectedRole);
    if (selectedRole === Role.User) {
      setActiveView(AppView.Discover);
    }
  };
  
  const handleSignUp = (selectedRole: Role) => {
    setRole(selectedRole);
    if (selectedRole === Role.User) {
      setActiveView(AppView.Discover);
    }
  };

  const handleLogout = () => {
    setRole(null);
    setAuthScreen(AuthScreen.Login);
  };

  useEffect(() => {
    if (showToast) {
      const timer = setTimeout(() => setShowToast(null), 3000);
      return () => clearTimeout(timer);
    }
  }, [showToast]);

  const handleAdopt = () => {
    if (!currentAnimal) return;
    setShowToast(`Adoption request for ${currentAnimal.name} sent!`);
    const newStats = { ...activityStats, adoptions: activityStats.adoptions + 1 };
    setActivityStats(newStats);
    checkAndAwardBadges(newStats);
    nextAnimal(currentAnimal.id);
  };
  
  const handleDonateConfirm = (amount: number) => {
    if (!currentAnimal) return;
    setActiveModal(ModalType.None);
    setShowToast(`Thank you for your R${amount} donation to ${currentAnimal.name}!`);
    const newStats = { 
      ...activityStats, 
      donations: activityStats.donations + 1,
      donatedAmount: activityStats.donatedAmount + amount,
    };
    setActivityStats(newStats);
    checkAndAwardBadges(newStats);
    nextAnimal(currentAnimal.id);
  };
  
  const handleWalkConfirm = () => {
    if (!currentAnimal) return;
    setActiveModal(ModalType.None);
    setShowToast(`Your walk with ${currentAnimal.name} is booked!`);
    const newStats = { ...activityStats, walks: activityStats.walks + 1 };
    setActivityStats(newStats);
    checkAndAwardBadges(newStats);
    nextAnimal(currentAnimal.id);
  };

  const handleShareConfirm = () => {
    if(!currentAnimal) return;
    setShowToast(`Thanks for sharing ${currentAnimal.name}'s profile!`);
    const newStats = { ...activityStats, shares: activityStats.shares + 1 };
    setActivityStats(newStats);
    checkAndAwardBadges(newStats);
    // Note: we don't advance the animal on share, so user can perform other actions.
  };

  const handleAddAnimalConfirm = (newAnimalData: Omit<Animal, 'id' | 'shelter' | 'badges' | 'distance'>) => {
    const newAnimal: Animal = {
        ...newAnimalData,
        id: Date.now(), // simple unique id
        shelter: { id: 'spca1', name: 'Cape Town SPCA' }, // Hardcoded for prototype
        badges: [/* can add logic here */],
        distance: Math.floor(Math.random() * 20) + 1, // Random distance for prototype
    };
    setAnimals(prev => [newAnimal, ...prev]);
    setActiveModal(ModalType.None);
    setShowToast(`${newAnimal.name} has been successfully added!`);
  };

  const handleOpenEditAnimalModal = (animal: Animal) => {
    setAnimalToEdit(animal);
    setActiveModal(ModalType.EditAnimal);
  };

  const handleEditAnimalConfirm = (updatedAnimal: Animal) => {
    setAnimals(prev => prev.map(a => a.id === updatedAnimal.id ? updatedAnimal : a));
    closeModal();
    setShowToast(`${updatedAnimal.name}'s profile has been updated!`);
  };

  const handleDeleteAnimal = (animalId: number) => {
    const animal = animals.find(a => a.id === animalId);
    if (animal && window.confirm(`Are you sure you want to delete ${animal.name}'s profile? This cannot be undone.`)) {
        setAnimals(prev => prev.filter(a => a.id !== animalId));
        setShowToast(`${animal.name}'s profile has been deleted.`);
    }
  };

  const closeModal = () => {
    setActiveModal(ModalType.None);
    setAnimalToEdit(null);
    if (achievement) {
      setAchievement(null);
    }
  };

  const renderUserView = () => {
    switch(activeView) {
      case AppView.Dashboard:
        return <DashboardView animals={animals} />;
      case AppView.Profile:
        return <ProfileView onLogout={handleLogout} activityStats={activityStats} earnedBadges={earnedBadges} />;
      case AppView.Discover:
      default:
        return <DiscoverView 
                  animalData={animalData}
                  onAdopt={handleAdopt}
                  onOpenDonate={() => setActiveModal(ModalType.Donate)}
                  onOpenWalk={() => setActiveModal(ModalType.Walk)}
                  onOpenShare={() => setActiveModal(ModalType.Share)}
                />;
    }
  };

  if (!role) {
    switch(authScreen) {
      case AuthScreen.SignUp:
        return <SignUpView onSignUp={handleSignUp} onNavigateToLogin={() => setAuthScreen(AuthScreen.Login)} />;
      case AuthScreen.Login:
      default:
        return <LoginView onLogin={handleLogin} onNavigateToSignUp={() => setAuthScreen(AuthScreen.SignUp)} />;
    }
  }
  
  if (role === Role.Admin) {
    return (
      <div className="h-screen w-screen bg-gray-100 text-gray-800 flex flex-col overflow-hidden font-sans">
        <Header />
        <main className="flex-grow w-full flex flex-col items-center pt-20 pb-24 relative p-4 overflow-y-auto">
          <AdminView onLogout={handleLogout} animals={animals} onOpenEditAnimalModal={handleOpenEditAnimalModal} onDeleteAnimal={handleDeleteAnimal} />
        </main>
        <EditAnimalModal isOpen={activeModal === ModalType.EditAnimal} onClose={closeModal} onConfirm={handleEditAnimalConfirm} animalToEdit={animalToEdit}/>
      </div>
    );
  }
  
  if (role === Role.Shelter) {
    // A real app would get the shelter's ID upon login.
    const myShelterId = 'spca1';
    return (
      <div className="h-screen w-screen bg-gray-100 text-gray-800 flex flex-col overflow-hidden font-sans">
        <Header />
        <main className="flex-grow w-full flex flex-col items-center pt-20 pb-24 relative p-4 overflow-y-auto">
          <ShelterView 
            onLogout={handleLogout} 
            shelterId={myShelterId}
            animals={animals}
            onOpenAddAnimalModal={() => setActiveModal(ModalType.AddAnimal)}
            onOpenEditAnimalModal={handleOpenEditAnimalModal}
            onDeleteAnimal={handleDeleteAnimal}
            />
        </main>
        <AddAnimalModal isOpen={activeModal === ModalType.AddAnimal} onClose={closeModal} onConfirm={handleAddAnimalConfirm} />
        <EditAnimalModal isOpen={activeModal === ModalType.EditAnimal} onClose={closeModal} onConfirm={handleEditAnimalConfirm} animalToEdit={animalToEdit}/>
      </div>
    );
  }

  // If we reach this point, role must be Role.User
  return (
    <div className="h-screen w-screen bg-gray-100 text-gray-800 flex flex-col overflow-hidden font-sans">
      <Header />

      <main className="flex-grow w-full flex flex-col items-center pt-20 pb-24 relative p-4 overflow-y-auto">
        {renderUserView()}
      </main>
      
      <BottomNav activeView={activeView} onNavigate={setActiveView} />

      <>
          <DonateModal isOpen={activeModal === ModalType.Donate} onClose={closeModal} animal={currentAnimal} onConfirm={handleDonateConfirm} />
          <WalkModal isOpen={activeModal === ModalType.Walk} onClose={closeModal} animal={currentAnimal} onConfirm={handleWalkConfirm} />
          <ShareModal isOpen={activeModal === ModalType.Share} onClose={closeModal} animal={currentAnimal} onShared={handleShareConfirm} />
          <GamificationModal 
            isOpen={activeModal === ModalType.Gamification && !!achievement}
            onClose={closeModal}
            title={achievement?.title || ''}
            description={achievement?.description || ''}
          />
      </>
      
      {showToast && (
        <div className="fixed bottom-24 left-1/2 -translate-x-1/2 bg-green-500 text-white px-6 py-3 rounded-full shadow-lg z-50 animate-fade-in-up">
            {showToast}
        </div>
      )}

      <style>{`
        @keyframes fade-in-up {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fade-in-up { animation: fade-in-up 0.3s ease-out forwards; }
      `}</style>
    </div>
  );
};

export default App;