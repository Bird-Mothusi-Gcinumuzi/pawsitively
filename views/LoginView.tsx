import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { PawIcon, UserCircleIcon, HomeIcon, TrophyIcon } from '../components/icons';
import { Role } from '../types';
import { auth } from '../scr/utils/firebase'; // Assuming 'auth' is exported from your firebase config file

interface LoginViewProps {
  onLogin: (email: string, password: string, role: Role) => void;
  onNavigateToSignUp: () => void;
}

const LoginView: React.FC<LoginViewProps> = ({ onLogin, onNavigateToSignUp }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const navigate = useNavigate();

  const handleLoginAttempt = (role: Role) => {
    console.log('Login attempt with role:', role, 'Email:', email, 'Password:', password);
    onLogin(email, password, role);
  };

  const handleLogin = async () => {
    try {
      await auth.signInWithEmailAndPassword(email, password);
      // TODO: Fetch user role from Firestore after successful login
      // For now, navigate to dashboard assuming successful login
      navigate('/dashboard');
    } catch (error: any) {
      console.error("Error logging in:", error.message);
      // TODO: Display user-friendly error message
    }
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-rose-50 text-gray-800 p-4 font-sans">
      <main className="flex flex-col items-center justify-center text-center w-full">
        <PawIcon className="w-20 h-20 text-rose-500 mx-auto animate-fade-in-up" />
        <h1 className="text-5xl font-bold text-gray-900 tracking-tight mt-4 animate-fade-in-up" style={{animationDelay: '100ms'}}>
          Pawsitively
        </h1>
        <p className="mt-2 text-lg text-gray-600 animate-fade-in-up" style={{animationDelay: '200ms'}}>
          Welcome back! Please log in.
        </p>

        <div className="w-full max-w-sm mt-8 space-y-4 animate-fade-in-up" style={{animationDelay: '300ms'}}>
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

          <button
            onClick={handleLogin} // Using the new handleLogin function
            aria-label="Login as User"
            className="w-full flex items-center justify-center gap-3 text-lg font-semibold bg-rose-500 text-white px-6 py-4 rounded-xl shadow-md hover:bg-rose-600 transition-all duration-200 ease-in-out transform hover:-translate-y-1"
          >
            <UserCircleIcon className="w-6 h-6 text-white" />
            <span>Login as User</span>
          </button>
          <button
            onClick={handleLogin} // Using the new handleLogin function
            aria-label="Login as a Shelter"
            className="w-full flex items-center justify-center gap-3 text-lg font-semibold bg-white text-gray-700 px-6 py-4 rounded-xl shadow-md hover:bg-gray-50 hover:shadow-lg transition-all duration-200 ease-in-out transform hover:-translate-y-1"
          >
            <HomeIcon className="w-6 h-6 text-teal-500" />
            <span>Login as a Shelter</span>
          </button>
          <button
            onClick={handleLogin} // Using the new handleLogin function
            aria-label="Login as an Admin"
            className="w-full flex items-center justify-center gap-3 text-lg font-semibold bg-white text-gray-700 px-6 py-4 rounded-xl shadow-md hover:bg-gray-50 hover:shadow-lg transition-all duration-200 ease-in-out transform hover:-translate-y-1"
          >
            <TrophyIcon className="w-6 h-6 text-amber-500" />
            <span>Login as an Admin</span>
          </button>
        </div>

        <div className="mt-10 text-center animate-fade-in-up" style={{animationDelay: '400ms'}}>
            <p className="text-sm text-gray-600">
              Don't have an account?{' '}
              <button 
                onClick={onNavigateToSignUp} 
                className="font-semibold text-rose-500 hover:text-rose-600 transition-colors focus:outline-none focus:underline"
              >
                Sign Up
              </button>
            </p>
        </div>
      </main>
      
      <footer className="absolute bottom-6 text-xs text-gray-400 animate-fade-in-up" style={{animationDelay: '500ms'}}>
          <p>Making adoption simpler, one paw at a time.</p>
      </footer>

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

export default LoginView;