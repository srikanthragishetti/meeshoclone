
import { useState } from 'react';
import { Eye, EyeOff } from 'lucide-react';
import { useMeesho } from '../context/MeeshoContext';

export default function Auth() {
  const [isLogin, setIsLogin] = useState(true);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    phone: ''
  });
  const [errors, setErrors] = useState({});
  const [showPassword, setShowPassword] = useState(false);

  const { setIsAuthenticated, setCurrentUser, setCurrentPage } = useMeesho();

  const USERS_KEY = 'meesho_users';

  const getStoredUsers = () => {
    try {
      return JSON.parse(localStorage.getItem(USERS_KEY) || '[]');
    } catch {
      return [];
    }
  };

  const saveUser = (user) => {
    const users = getStoredUsers();
    users.push(user);
    localStorage.setItem(USERS_KEY, JSON.stringify(users));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setErrors({});

    if (!formData.email || !formData.password) {
      setErrors({ general: 'Please fill all required fields' });
      return;
    }

    if (!isLogin && !formData.name) {
      setErrors({ name: 'Name is required' });
      return;
    }

    const users = getStoredUsers();

    if (isLogin) {
      // Login flow
      const found = users.find(
        (u) => u.email.toLowerCase() === formData.email.toLowerCase() && u.password === formData.password
      );
      if (!found) {
        setErrors({ general: 'Invalid email or password' });
        return;
      }
      setIsAuthenticated(true);
      setCurrentUser({ name: found.name, email: found.email, phone: found.phone });
      setCurrentPage('home');
      alert('Login successful!');
    } else {
      // Registration flow
      const exists = users.find((u) => u.email.toLowerCase() === formData.email.toLowerCase());
      if (exists) {
        setErrors({ general: 'An account with this email already exists. Please login.' });
        return;
      }
      const newUser = {
        name: formData.name || 'User',
        email: formData.email,
        phone: formData.phone,
        password: formData.password
      };
      saveUser(newUser);
      setIsAuthenticated(true);
      setCurrentUser({ name: newUser.name, email: newUser.email, phone: newUser.phone });
      setCurrentPage('home');
      alert('Registration successful! You are logged in.');
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-500 via-purple-500 to-pink-600 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md p-8">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            {isLogin ? 'Welcome Back!' : 'Create Account'}
          </h1>
          <p className="text-gray-600">
            {isLogin ? 'Login to continue shopping' : 'Sign up to get started'}
          </p>
        </div>

        <div className="flex gap-2 mb-6">
          <button
            onClick={() => {
              setIsLogin(true);
              setErrors({});
            }}
            className={`flex-1 py-2 rounded-lg font-semibold transition-all ${
              isLogin
                ? 'bg-pink-600 text-white'
                : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
            }`}
          >
            Login
          </button>
          <button
            onClick={() => {
              setIsLogin(false);
              setErrors({});
            }}
            className={`flex-1 py-2 rounded-lg font-semibold transition-all ${
              !isLogin
                ? 'bg-pink-600 text-white'
                : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
            }`}
          >
            Sign Up
          </button>
        </div>

        {errors.general && (
          <div className="bg-red-50 text-red-600 p-3 rounded-lg mb-4 text-sm">
            {errors.general}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          {!isLogin && (
            <div>
              <label className="block text-gray-700 font-medium mb-2">Full Name</label>
              <input
                type="text"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:outline-none focus:border-pink-500"
                placeholder="Enter your name"
                required
              />
              {errors.name && <p className="text-red-500 text-sm mt-1">{errors.name}</p>}
            </div>
          )}

          <div>
            <label className="block text-gray-700 font-medium mb-2">Email Address</label>
            <input
              type="email"
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:outline-none focus:border-pink-500"
              placeholder="Enter your email"
              required
            />
          </div>

          {!isLogin && (
            <div>
              <label className="block text-gray-700 font-medium mb-2">Phone Number</label>
              <input
                type="tel"
                value={formData.phone}
                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:outline-none focus:border-pink-500"
                placeholder="Enter your phone number"
                required
              />
            </div>
          )}

          <div className="relative">
            <label className="block text-gray-700 font-medium mb-2">Password</label>
            <input
              type={showPassword ? 'text' : 'password'}
              value={formData.password}
              onChange={(e) => setFormData({ ...formData, password: e.target.value })}
              className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:outline-none focus:border-pink-500 pr-12 "
              placeholder="Enter your password"
              required
            />
            <button
              type="button"
              aria-label={showPassword ? 'Hide password' :'Show password' }
              onClick={() => setShowPassword((s) => !s)}
              className="absolute right-3 pt-10 top-9 transform -translate-y-1/2 text-gray-500 hover:text-gray-700"
            >
              {showPassword ? <Eye size={18} />  :  <EyeOff size={20} />}
            </button>
          </div>

          <button
            type="submit"
            className="w-full bg-pink-600 text-white py-3 rounded-lg font-semibold hover:bg-pink-700 transition-colors mt-6"
          >
            {isLogin ? 'Login' : 'Sign Up'}
          </button>
        </form>

        <div className="mt-4">
          <button
            onClick={() => setCurrentPage('home')}
            className="w-full bg-gradient-to-r from-blue-600 to-purple-600 text-white py-3 rounded-lg font-semibold hover:from-blue-700 hover:to-purple-700 transition-all shadow-lg"
          >
            Continue as Guest
          </button>
        </div>

        <div className="mt-3 text-center text-sm text-gray-500">
          {isLogin ? (
            <p>
              Don't have an account?{' '}
              <button
                onClick={() => {
                  setIsLogin(false);
                  setErrors({});
                }}
                className="text-pink-600 font-medium"
              >
                Create one
              </button>
            </p>
          ) : (
            <p>
              Already have an account?{' '}
              <button
                onClick={() => {
                  setIsLogin(true);
                  setErrors({});
                }}
                className="text-pink-600 font-medium"
              >
                Login
              </button>
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
// ...existing code...

