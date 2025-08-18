
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { PawIcon, UserCircleIcon, HomeIcon, ArrowLeftIcon, TrophyIcon } from '../components/icons';
import { Role, ShelterStatus } from '../types';
import { auth } from '../scr/utils/firebase'; // Assuming auth is exported from your firebase config file
import { createUserWithEmailAndPassword } from 'firebase/auth';

interface SignUpViewProps {
  onSignUp: (details: { role: Role; email: string; name: string; address?: string }) => void;
  onNavigateToLogin: () => void;
}

const SignUpView: React.FC<SignUpViewProps> = ({ onSignUp, onNavigateToLogin }) => {
  const navigate = useNavigate(); // Hook for navigation
  const [signUpType, setSignUpType] = useState<'user' | 'shelter' | 'admin' | null>(null);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [address, setAddress] = useState('');

  const handleSelectType = (type: 'user' | 'shelter' | 'admin') => {
    setSignUpType(type);
  };

  const handleSignUpSubmit = async (e: React.FormEvent) => { // Made function async
    e.preventDefault();

    try {
      // Use Firebase Authentication to create a new user
      const userCredential = await createUserWithEmailAndPassword(auth, email, password);
      const user = userCredential.user;

      console.log("User signed up successfully:", user);

      // Optionally, call the original onSignUp prop to handle additional data storage (like role, name, address) in Firestore
      if (signUpType) {
        const roleMap = {
          user: Role.User,
          shelter: Role.Shelter,
          admin: Role.Admin,
        };
        // This call might need to be adapted to store data in Firestore after Firebase Auth success
        // onSignUp({ role: roleMap[signUpType], email, name, address });
      }
      navigate('/login'); // Navigate to the login page on success
    } catch (error: any) { // Use 'any' for now, you can refine error typing later
      console.error("Error signing up:", error.message);
    }
  };

  const renderChoiceScreen = () => (
    <>
      <PawIcon className="w-16 h-16 text-rose-500" />
      <h2 className="text-3xl font-bold text-gray-900 tracking-tight mt-4">Join Our Community</h2>
      <p className="mt-2 text-lg text-gray-600">First, tell us who you are.</p>

      <div className="w-full max-w-sm mt-8 space-y-4">
        <button
          onClick={() => handleSelectType('user')}
          className="w-full flex items-center gap-4 text-left p-4 bg-white rounded-xl shadow-md hover:bg-gray-50 hover:shadow-lg transition-all duration-200 ease-in-out transform hover:-translate-y-1"
        >
          <UserCircleIcon className="w-10 h-10 text-indigo-500 flex-shrink-0" />
          <div>
            <p className="font-semibold text-gray-800">I'm looking to volunteer</p>
            <p className="text-sm text-gray-500">Create a personal account to help animals.</p>
          </div>
        </button>
        <button
          onClick={() => handleSelectType('shelter')}
          className="w-full flex items-center gap-4 text-left p-4 bg-white rounded-xl shadow-md hover:bg-gray-50 hover:shadow-lg transition-all duration-200 ease-in-out transform hover:-translate-y-1"
        >
          <HomeIcon className="w-10 h-10 text-teal-500 flex-shrink-0" />
          <div>
            <p className="font-semibold text-gray-800">I want to connect with volunteers</p>
            <p className="text-sm text-gray-500">List your shelter and find support.</p>
          </div>
        </button>
         <button
          onClick={() => handleSelectType('admin')}
          className="w-full flex items-center gap-4 text-left p-4 bg-white rounded-xl shadow-md hover:bg-gray-50 hover:shadow-lg transition-all duration-200 ease-in-out transform hover:-translate-y-1"
        >
          <TrophyIcon className="w-10 h-10 text-amber-500 flex-shrink-0" />
          <div>
            <p className="font-semibold text-gray-800">I'm an administrator</p>
            <p className="text-sm text-gray-500">Create an admin account to manage the platform.</p>
          </div>
        </button>
      </div>
    </>
  );

  const renderFormScreen = () => {
    const formType = signUpType || 'user'; // Default to user to prevent null errors
    const titleMap = {
        user: "user",
        shelter: "shelter",
        admin: "administrator"
    }

    return (
      <div className="w-full max-w-sm">
        <button onClick={() => setSignUpType(null)} className="flex items-center gap-2 text-sm font-semibold text-gray-600 hover:text-gray-900 transition-colors mb-4">
          <ArrowLeftIcon className="w-5 h-5" />
          <span>Back</span>
        </button>
        <h2 className="text-3xl font-bold text-gray-900 tracking-tight">Create your account</h2>
        <p className="mt-1 text-gray-600">Signing up as a {titleMap[formType]}.</p>
        
        <form onSubmit={handleSignUpSubmit} className="w-full mt-6 space-y-4">
          <input
            type="email"
            placeholder="Email Address"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            className="w-full px-4 py-3 bg-white border border-gray-300 rounded-lg focus:ring-2 focus:ring-rose-400 focus:border-rose-400 outline-none transition"
          />
          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            className="w-full px-4 py-3 bg-white border border-gray-300 rounded-lg focus:ring-2 focus:ring-rose-400 focus:border-rose-400 outline-none transition"
          />
          {formType === 'user' && (
            <input
              type="text"
              placeholder="Full Name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
              className="w-full px-4 py-3 bg-white border border-gray-300 rounded-lg focus:ring-2 focus:ring-rose-400 focus:border-rose-400 outline-none transition"
            />
          )}
           {formType === 'admin' && (
            <input
              type="text"
              placeholder="Full Name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
              className="w-full px-4 py-3 bg-white border border-gray-300 rounded-lg focus:ring-2 focus:ring-rose-400 focus:border-rose-400 outline-none transition"
            />
          )}
          {formType === 'shelter' && (
            <>
              <input
                type="text"
                placeholder="Shelter Name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
                className="w-full px-4 py-3 bg-white border border-gray-300 rounded-lg focus:ring-2 focus:ring-rose-400 focus:border-rose-400 outline-none transition"
              />
              <input
                type="text"
                placeholder="Shelter Address"
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                required
                className="w-full px-4 py-3 bg-white border border-gray-300 rounded-lg focus:ring-2 focus:ring-rose-400 focus:border-rose-400 outline-none transition"
              />
            </>
          )}
          <button
            type="submit"
            className="w-full bg-rose-500 text-white font-bold py-3 px-4 rounded-lg hover:bg-rose-600 transition-colors text-center shadow-lg hover:shadow-xl transform hover:-translate-y-0.5"
          >
            Create Account
          </button>
        </form>
      </div>
    );
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-rose-50 text-gray-800 p-4 font-sans">
      <main className="flex flex-col items-center justify-center text-center w-full animate-fade-in-up">
        {signUpType ? renderFormScreen() : renderChoiceScreen()}
        <div className="mt-8 text-center">
          <p className="text-sm text-gray-600">
            Already have an account?{' '}
            <button
              onClick={onNavigateToLogin}
              className="font-semibold text-rose-500 hover:text-rose-600 transition-colors focus:outline-none focus:underline"
            >
              Log In
            </button>
          </p>
        </div>
      </main>
       <style>{`
        @keyframes fade-in-up {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fade-in-up { animation: fade-in-up 0.5s ease-out forwards; }
      `}</style>
    </div>
  );
};

export default SignUpView;