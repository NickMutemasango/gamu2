"use client";

import React, { useState } from 'react';
import { AdminCredentials } from '../../types';

interface AdminLoginProps {
  onLogin: (credentials: AdminCredentials) => boolean;
  onBack: () => void;
  highContrast: boolean;
}

const AdminLogin: React.FC<AdminLoginProps> = ({ onLogin, onBack, highContrast }) => {
  const [credentials, setCredentials] = useState<AdminCredentials>({
    username: 'admin',
    password: 'admin123'
  });
  const [error, setError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setError('');
    
    try {
      const success = onLogin(credentials);
      if (!success) {
        setError('Invalid username or password');
      }
    } catch (err) {
      setError('Login failed. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  // Demo credentials for easy testing
  const demoCredentials = [
    { username: 'admin', password: 'admin123', label: 'Admin Account' },
    { username: 'manager', password: 'manager123', label: 'Manager Account' },
    { username: 'staff', password: 'staff123', label: 'Staff Account' }
  ];

  const fillDemoCredentials = (demo: { username: string; password: string }) => {
    setCredentials({
      username: demo.username,
      password: demo.password
    });
    setError('');
  };

  const buttonClasses = highContrast
    ? "bg-yellow-300 text-black border-2 border-yellow-300 hover:bg-yellow-400"
    : "bg-amber-600 text-white hover:bg-amber-700 shadow-md";

  return (
    <div className={`min-h-screen flex items-center justify-center p-4 ${highContrast ? 'bg-black' : 'bg-gray-50'}`}>
      <div className={`p-6 ${highContrast ? 'bg-gray-900 text-yellow-300 border-yellow-300' : 'bg-white border-gray-200'} rounded-lg border shadow-lg max-w-md w-full`}>
        <h2 className="text-2xl font-bold mb-6 text-center">Admin Login</h2>
        
        {/* Demo credentials quick fill */}
        <div className="mb-6">
          <p className={`text-sm mb-3 ${highContrast ? 'text-yellow-200' : 'text-gray-600'}`}>
            Quick login (for testing):
          </p>
          <div className="flex flex-wrap gap-2">
            {demoCredentials.map((demo, index) => (
              <button
                key={index}
                type="button"
                onClick={() => fillDemoCredentials(demo)}
                className={`px-3 py-2 rounded text-sm transition-colors ${
                  highContrast 
                    ? 'bg-yellow-500 text-black hover:bg-yellow-400' 
                    : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                }`}
              >
                {demo.label}
              </button>
            ))}
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className={`block mb-2 font-medium ${highContrast ? 'text-yellow-300' : 'text-gray-700'}`}>
              Username
            </label>
            <input
              type="text"
              value={credentials.username}
              onChange={(e) => setCredentials({...credentials, username: e.target.value})}
              className={`w-full p-3 rounded-lg border ${
                highContrast 
                  ? 'bg-gray-800 border-yellow-300 text-yellow-300 placeholder-yellow-500 focus:ring-yellow-300' 
                  : 'bg-white border-gray-300 text-gray-900 placeholder-gray-400 focus:ring-blue-500'
              } focus:ring-2 focus:border-transparent outline-none transition-colors`}
              placeholder="Enter username"
              disabled={isSubmitting}
            />
          </div>
          
          <div>
            <label className={`block mb-2 font-medium ${highContrast ? 'text-yellow-300' : 'text-gray-700'}`}>
              Password
            </label>
            <input
              type="password"
              value={credentials.password}
              onChange={(e) => setCredentials({...credentials, password: e.target.value})}
              className={`w-full p-3 rounded-lg border ${
                highContrast 
                  ? 'bg-gray-800 border-yellow-300 text-yellow-300 placeholder-yellow-500 focus:ring-yellow-300' 
                  : 'bg-white border-gray-300 text-gray-900 placeholder-gray-400 focus:ring-blue-500'
              } focus:ring-2 focus:border-transparent outline-none transition-colors`}
              placeholder="Enter password"
              disabled={isSubmitting}
            />
          </div>
          
          {error && (
            <div className={`p-3 rounded-lg ${
              highContrast ? 'bg-red-900 text-red-200 border-red-700' : 'bg-red-100 text-red-700 border-red-300'
            } border`}>
              <p className="font-medium flex items-center gap-2">
                <span>⚠️</span>
                {error}
              </p>
            </div>
          )}

          <div className="flex gap-3 pt-2">
            <button 
              type="submit" 
              disabled={isSubmitting}
              className={`flex-1 py-3 rounded-lg font-medium transition-colors ${
                isSubmitting 
                  ? 'bg-gray-400 cursor-not-allowed' 
                  : buttonClasses
              } ${highContrast ? 'text-black' : 'text-white'}`}
            >
              {isSubmitting ? 'Logging in...' : 'Login'}
            </button>
            <button 
              type="button" 
              onClick={onBack}
              disabled={isSubmitting}
              className={`flex-1 py-3 rounded-lg font-medium transition-colors ${
                isSubmitting 
                  ? 'bg-gray-400 cursor-not-allowed' 
                  : 'bg-gray-500 hover:bg-gray-600'
              } text-white`}
            >
              Back to Menu
            </button>
          </div>
        </form>

        {/* Login instructions */}
        <div className={`mt-6 p-4 rounded-lg border ${
          highContrast ? 'bg-gray-800 border-yellow-300 text-yellow-200' : 'bg-gray-100 border-gray-300 text-gray-700'
        }`}>
          <h3 className="font-bold mb-2">Login Credentials:</h3>
          <ul className="text-sm space-y-1">
            <li>• Username: <strong>admin</strong> | Password: <strong>admin123</strong></li>
            <li>• Username: <strong>manager</strong> | Password: <strong>manager123</strong></li>
            <li>• Username: <strong>staff</strong> | Password: <strong>staff123</strong></li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default AdminLogin;