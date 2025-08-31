import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import DonateModal from './components/modals/DonateModal';
import WalkModal from './components/modals/WalkModal';
import ShareModal from './components/modals/ShareModal';
import AddAnimalModal from './components/modals/AddAnimalModal';
import EditAnimalModal from './components/modals/EditAnimalModal';
import GamificationModal from './components/modals/GamificationModal';
import { useAnimalData } from './hooks/useAnimalData';
import { ModalType, AppView, Role, AuthScreen, Animal, Shelter, ShelterStatus, User, Like, Donation } from './types';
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
import { AuthProvider, useAuth } from './src/context/AuthContext';

const App: React.FC = () => {
  const [role, setRole] = useState<Role | null>(null);
  const [authScreen, setAuthScreen] = useState<AuthScreen>(AuthScreen.Login);
  const [animals, setAnimals] = useState<Animal[]>(initialAnimals);
  const [animalToEdit, setAnimalToEdit] = useState<Animal | null>(null);
  const [users, setUsers] = useState<User[]>([{
    id: 'user-123',
    name: 'Alex Ray',
    role: Role.User
  }]); // Mock user
  const [shelters, setShelters] = useState<Shelter[]>([{
    id: 'spca1',
    name: 'Cape Town SPCA',
    status: ShelterStatus.Approved,
    availableWalkSlots: ["Saturday 9:00 AM", "Saturday 11:00 AM", "Sunday 10:00 AM", "Sunday 2:00 PM"]
  }, {
    id: 'darg',
    name: 'DARG Hout Bay',
    status: ShelterStatus.Approved,
    availableWalkSlots: ["Monday 10:00 AM", "Wednesday 3:00 PM"]
  }, {
    id: 'awss',
    name: 'AWSS Stellenbosch',
    status: ShelterStatus.Approved,
    availableWalkSlots: ["Tuesday 11:00 AM", "Thursday 1:00 PM"]
  }, {
    id: 'tears',
    name: 'TEARS Animal Rescue',
    status: ShelterStatus.Pending,
    availableWalkSlots: []
  }
]); // Mock shelters, one pending
  const [walkRequests, setWalkRequests] = useState<any[]>([
        {
            id: 'walk-req-1',
            animalId: 4,
            shelterId: 'spca1',
            userId: 'user-123',
            slot: 'Saturday 9:00 AM',
            status: 'pending'
        },
        {
            id: 'walk-req-2',
            animalId: 7,
            shelterId: 'awss',
            userId: 'user-123',
            slot: 'Sunday 2:00 PM',
            status: 'accepted'
        }
    ]); // Mock walk requests
  const [likes, setLikes] = useState<Like[]>([
    { userId: 'user-123', animalId: 1 },
    { userId: 'user-123', animalId: 2 },
    { userId: 'user-123', animalId: 4 },
  ]); // Mock likes
  const [donations, setDonations] = useState<Donation[]>([
    { id: 'don-1', userId: 'user-123', animalId: 4, shelterId: 'spca1', amount: 100, date: Date.now() },
    { id: 'don-2', userId: 'user-123', animalId: 1, shelterId: 'spca1', amount: 50, date: Date.now() },
  ]); // Mock donations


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

  const handleLogin = (email: string, password: string, selectedRole: Role) => {
    console.log('App.tsx handleLogin called with:', { email, selectedRole });

    // Mock authentication logic - REPLACE THIS WITH REAL AUTHENTICATION
    let authenticated = false;
    let userName = '';

    if (password === 'password') { // Simple mock password
      if (selectedRole === Role.User && email === 'user@example.com') {
        authenticated = true;
        userName = 'Alex Ray';
      } else if (selectedRole === Role.Shelter && email === 'shelter@example.com') {
        authenticated = true;
        userName = 'Cape Town SPCA';
      } else if (selectedRole === Role.Admin && email === 'admin@example.com') {
        authenticated = true;
        userName = 'Admin User';
      }
    }

    console.log('Mock authentication result:', authenticated);
    if (authenticated) {
      setRole(selectedRole);
      setShowToast(`Welcome back, ${userName}!`);
      if (selectedRole === Role.User) {
        setActiveView(AppView.Discover);
      } else if (selectedRole === Role.Admin) {
        setActiveView(AppView.Dashboard); // Admins might start on a dashboard or admin view
      } else if (selectedRole === Role.Shelter) {
        setActiveView(AppView.Dashboard); // Shelters might start on a dashboard or shelter view
      }
    } else {
      setShowToast('Login failed. Please check your credentials and role.');
    }
    console.log('App.tsx handleLogin finished');
  };

  const handleSignUp = (details: { role: Role; email: string; name: string; address?: string }) => {
    const { role, name } = details;
    if (role === Role.User) {
        const newUser: User = { id: `user-${Date.now()}`, name, role };
        setUsers(prev => [...prev, newUser]);
        setShowToast(`Welcome, ${name}! Your account has been created.`);
    } else if (role === Role.Shelter) {
        const newShelter: Shelter = { id: `shelter-${Date.now()}`, name, status: ShelterStatus.Pending, availableWalkSlots: [] };
        setShelters(prev => [...prev, newShelter]);
        setShowToast(`Thank you for registering, ${name}! Your application is pending approval.`);
    }
    setRole(role);
    setAuthScreen(AuthScreen.Login);
  };

  const handleUpdateShelterStatus = (shelterId: string, status: ShelterStatus) => {
    setShelters(prev => prev.map(s => s.id === shelterId ? { ...s, status } : s));
    const shelter = shelters.find(s => s.id === shelterId);
    if(shelter) {
        setShowToast(`Shelter "${shelter.name}" has been ${status.toLowerCase()}.`);
    }
  };

   const handleUpdateShelterWalkSlots = (shelterId: string, newSlots: string[]) => {
        setShelters(prev =>
            prev.map(shelter =>
                shelter.id === shelterId ? { ...shelter, availableWalkSlots: newSlots } : shelter
            )
        );
        setShowToast("Walk Slots Updated");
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

  const handleDonateConfirm = (amount: number, shelterId: string) => {
    if (!currentAnimal) return;
    const newDonation: Donation = {
        id: `don-${Date.now()}`,
        userId: users.length > 0 ? users[0].id : 'unknown-user', // Assign to a mock user for now
        animalId: currentAnimal.id,
        shelterId,
        amount,
        date: Date.now()
    };
    setDonations(prev => [...prev, newDonation]);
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

    const handleAcceptWalkRequest = (requestId: string) => {
        setWalkRequests(prev =>
            prev.map(request =>
                request.id === requestId ? { ...request, status: 'accepted' } : request
            )
        );
        setShowToast("Walk Request Accepted");
    };

    const handleDeclineWalkRequest = (requestId: string) => {
        setWalkRequests(prev =>
            prev.map(request =>
                request.id === requestId ? { ...request, status: 'declined' } : request
            )
        );
        setShowToast("Walk Request Declined");
    };

   const handleWalkRequest = (animalId: number, slot: string) => {
        if (!role) return;

        // Ensure currentAnimal is defined and has a shelterId
        if (!currentAnimal) {
            console.error("No animal selected.");
            return;
        }

        const shelter = shelters.find(shelter => shelter.id === currentAnimal.shelterId);

        if (!shelter) {
            console.error("Shelter not found for animal.");
            return;
        }

        const newRequest = {
            id: `walk-req-${Date.now()}`,
            animalId: animalId,
            shelterId: shelter.id,
            userId: users.length > 0 ? users[0].id : 'unknown-user',
            slot: slot,
            status: 'pending'
        };

        setWalkRequests(prev => [...prev, newRequest]);
        setActiveModal(ModalType.None);
        setShowToast(`Walk requested with ${currentAnimal.name} on ${slot}!`);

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

  const handleAddAnimalConfirm = (newAnimalData: Omit<Animal, 'id' | 'shelterId' | 'badges' | 'distance'>) => {
    const newAnimal: Animal = {
        ...newAnimalData,
        id: Date.now(), // simple unique id
        shelterId: 'spca1', // Hardcoded for prototype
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
        return <DashboardView animals={animals} shelters={shelters} />;
      case AppView.Profile:
        return <ProfileView onLogout={handleLogout} activityStats={activityStats} earnedBadges={earnedBadges}  walkRequests={walkRequests.filter(req => req.userId === users[0].id)} donations={donations.filter(don => don.userId === users[0].id)} />;
      case AppView.Discover:
      default:
        return <DiscoverView 
                  animalData={animalData}
                  onAdopt={handleAdopt}
                  onOpenDonate={() => setActiveModal(ModalType.Donate)}
                  onOpenWalk={() => setActiveModal(ModalType.Walk)}
                  onOpenShare={() => setActiveModal(ModalType.Share)}
                  onLike={handleLike}
                />;
    }
  };

  // Simple Protected Route Component
  const ProtectedRoute: React.FC<{ children: JSX.Element }> = ({ children }) => {
    const { user, loading } = useAuth();

    if (loading) {
      // You can render a loading spinner or component here
      return <div className="flex justify-center items-center h-screen">Loading...</div>;
    }

    if (!user) {
      // Redirect to the login page if not authenticated
      return <Navigate to="/login" replace />;
    }

    // Render the children if authenticated
    return children;
  };

  // If we reach this point, we are rendering the authenticated routes
  return (
    <div className="h-screen w-screen bg-gray-100 text-gray-800 flex flex-col overflow-hidden font-sans">
      <Header />

      <main className="flex-grow w-full flex flex-col items-center pt-20 pb-24 relative p-4 overflow-y-auto">
        {/* We'll use react-router-dom Routes here */}
        <Routes>
          <Route path="/login" element={<LoginView onLogin={handleLogin} onNavigateToSignUp={() => setAuthScreen(AuthScreen.SignUp)} />} />
          <Route path="/signup" element={<SignUpView onSignUp={handleSignUp} onNavigateToLogin={() => setAuthScreen(AuthScreen.Login)} />} />
          
          {/* Protected Routes */}
          <Route path="/discover" element={<ProtectedRoute><DiscoverView 
                  animalData={animalData}
                  onAdopt={handleAdopt}
                  onOpenDonate={() => setActiveModal(ModalType.Donate)}
                  onOpenWalk={() => setActiveModal(ModalType.Walk)}
                  onOpenShare={() => setActiveModal(ModalType.Share)}
                  onLike={handleLike}
                /></ProtectedRoute>} />
          <Route path="/dashboard" element={<ProtectedRoute><DashboardView animals={animals} shelters={shelters} /></ProtectedRoute>} />
          <Route path="/profile" element={<ProtectedRoute><ProfileView onLogout={handleLogout} activityStats={activityStats} earnedBadges={earnedBadges}  walkRequests={walkRequests.filter(req => req.userId === users[0].id)} donations={donations.filter(don => don.userId === users[0].id)} /></ProtectedRoute>} />
          
          {/* Shelter Protected Route (needs role check eventually) */}
           <Route path="/shelter" element={<ProtectedRoute>
               {/* A real app would get the shelter's ID upon login. */}
                {/* Needs role check here to ensure only shelters access this */}
               <ShelterView
                    onLogout={handleLogout}
                    shelterId={'spca1'} // Hardcoded for prototype
                    animals={animals}
                    shelters={shelters}
                    walkRequests={walkRequests.filter(req => req.shelterId === 'spca1')}
                    likes={likes.filter(like => animals.find(animal => animal.id === like.animalId)?.shelterId === 'spca1')}
                    donations={donations.filter(don => don.shelterId === 'spca1')}
                    onOpenAddAnimalModal={() => setActiveModal(ModalType.AddAnimal)}
                    onOpenEditAnimalModal={handleOpenEditAnimalModal}
                    onDeleteAnimal={handleDeleteAnimal}
                    onAcceptWalkRequest={handleAcceptWalkRequest}
                    onDeclineWalkRequest={handleDeclineWalkRequest}
                    onUpdateShelterWalkSlots={handleUpdateShelterWalkSlots}
               />
           </ProtectedRoute>} />

          {/* Admin Protected Route (needs role check eventually) */}
           <Route path="/admin" element={<ProtectedRoute>
                {/* Needs role check here to ensure only admins access this */}
               <AdminView onLogout={handleLogout} animals={animals} shelters={shelters} onOpenEditAnimalModal={handleOpenEditAnimalModal} onDeleteAnimal={handleDeleteAnimal} onUpdateShelterStatus={handleUpdateShelterStatus} />
           </ProtectedRoute>} />
          {/* Default route to redirect to login or discover based on auth state */}
        </Routes>
      </main>

  // If we reach this point, role must be Role.User
      <main className="flex-grow w-full flex flex-col items-center pt-20 pb-24 relative p-4 overflow-y-auto">
        {renderUserView()}
      </main> */}

      {/* Render BottomNav only if user is authenticated and not on auth screen */}
      <BottomNav activeView={activeView} onNavigate={setActiveView} />
      <>
        <DonateModal isOpen={activeModal === ModalType.Donate} onClose={closeModal} animal={currentAnimal} onConfirm={handleDonateConfirm} />
        <WalkModal isOpen={activeModal === ModalType.Walk} onClose={closeModal} animal={currentAnimal} handleWalkRequest={handleWalkRequest} availableWalkSlots={shelters.find(shelter => shelter.id === currentAnimal?.shelterId)?.availableWalkSlots || []} />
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

      <style>
        {`
        @keyframes fade-in-up {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fade-in-up { animation: fade-in-up 0.3s ease-out forwards; }
        `}
      </style>
    </div>
  );
};

export default App;