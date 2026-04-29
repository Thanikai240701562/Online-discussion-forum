import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';

const Signup = () => {
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    
    if (!password || !username) {
      setError('All fields are required');
      return;
    }
    
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      setError('Email must be in valid format');
      return;
    }

    setLoading(true);

    try {
      // Mock authentication delay
      await new Promise(resolve => setTimeout(resolve, 500));

      if (email && password && username) {
        localStorage.setItem('token', 'mock-token-12345');
        localStorage.setItem('user', JSON.stringify({
          id: '1',
          username: username,
          email: email
        }));
        
        window.location.href = '/';
      } else {
        setError('Failed to sign up');
      }
    } catch (err) {
      setError('Failed to sign up');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex justify-center items-center py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-md w-full space-y-8 bg-reddit-gray p-8 rounded-xl border border-reddit-lightGray shadow-xl mt-12">
        <div>
          <h2 className="text-center text-3xl font-extrabold text-white">
            Sign Up
          </h2>
          <p className="mt-2 text-center text-sm text-gray-400">
            By continuing, you are setting up a DiscussNow account and agree to our User Agreement and Privacy Policy.
          </p>
        </div>
        
        {error && (
          <div className="bg-red-500/10 border border-red-500/50 text-red-500 rounded p-3 text-sm text-center">
            {error}
          </div>
        )}

        <form className="mt-8 space-y-6" onSubmit={handleSubmit}>
          <div className="rounded-md shadow-sm space-y-4">
            <div>
              <label htmlFor="email" className="sr-only">Email address</label>
              <input
                id="email"
                name="email"
                type="email"
                required
                className="appearance-none relative block w-full px-3 py-3 border border-reddit-lightGray bg-[#1A1A1B] text-white rounded focus:outline-none focus:ring-1 focus:ring-reddit-orange focus:border-reddit-orange sm:text-sm hover:bg-[#272729] transition-colors"
                placeholder="Email address"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>
            <div>
              <label htmlFor="username" className="sr-only">Username</label>
              <input
                id="username"
                name="username"
                type="text"
                required
                className="appearance-none relative block w-full px-3 py-3 border border-reddit-lightGray bg-[#1A1A1B] text-white rounded focus:outline-none focus:ring-1 focus:ring-reddit-orange focus:border-reddit-orange sm:text-sm hover:bg-[#272729] transition-colors"
                placeholder="Username"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
              />
            </div>
            <div>
              <label htmlFor="password" className="sr-only">Password</label>
              <input
                id="password"
                name="password"
                type="password"
                required
                className="appearance-none relative block w-full px-3 py-3 border border-reddit-lightGray bg-[#1A1A1B] text-white rounded focus:outline-none focus:ring-1 focus:ring-reddit-orange focus:border-reddit-orange sm:text-sm hover:bg-[#272729] transition-colors"
                placeholder="Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </div>
          </div>

          <div>
            <button
              type="submit"
              disabled={loading}
              className="group relative w-full flex justify-center py-3 px-4 border border-transparent text-sm font-semibold rounded-full text-white bg-reddit-orange hover:bg-[#e03d00] focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-reddit-dark focus:ring-reddit-orange transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading ? 'Creating Account...' : 'Continue'}
            </button>
          </div>
        </form>
        
        <div className="text-center mt-6">
          <p className="text-sm text-gray-400">
            Already a redditor?{' '}
            <Link to="/login" className="font-medium text-reddit-orange hover:underline">
              Log In
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Signup;
