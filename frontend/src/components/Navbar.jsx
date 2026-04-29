import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { MessageSquare, LogOut, LogIn, UserPlus, Search, Bell, Plus, User } from 'lucide-react';

const Navbar = () => {
  const token = localStorage.getItem('token');
  const userString = localStorage.getItem('user');
  const user = userString ? JSON.parse(userString) : null;
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    navigate('/login');
    window.location.reload();
  };

  return (
    <header className="bg-white border-b border-gray-300 sticky top-0 z-50">
      <div className="max-w-[1600px] mx-auto px-4 h-14 flex items-center justify-between">
        {/* Brand */}
        <Link to="/" className="flex items-center gap-2 group flex-shrink-0">
          <div className="bg-orange-500 rounded-full p-1.5 transition-transform group-hover:scale-110">
            <MessageSquare size={20} className="text-white" />
          </div>
          <span className="font-bold text-xl tracking-tight hidden lg:block text-black">
            DiscussNow
          </span>
        </Link>

        {/* Search */}
        <div className="flex-1 max-w-2xl mx-4">
          <div className="bg-gray-100 rounded-full px-4 py-2 hover:bg-gray-200 focus-within:bg-white focus-within:ring-1 focus-within:ring-blue-500 border border-transparent transition-colors flex items-center gap-2">
            <Search size={18} className="text-gray-500" />
            <input 
              type="text" 
              placeholder="Search DiscussNow" 
              className="bg-transparent outline-none w-full text-sm text-black placeholder-gray-500"
            />
          </div>
        </div>

        {/* Auth Buttons */}
        <div className="flex items-center gap-2 sm:gap-3 flex-shrink-0">
          {token && user ? (
            <div className="flex items-center gap-2 sm:gap-3">
              <Link to="/submit" className="text-gray-700 hover:bg-gray-100 p-2 rounded-full transition" title="Create Post">
                <Plus size={22} />
              </Link>
              <button className="text-gray-700 hover:bg-gray-100 p-2 rounded-full transition relative" title="Notifications">
                <Bell size={22} />
                <span className="absolute top-1 right-1.5 w-2 h-2 bg-red-500 rounded-full"></span>
              </button>
              
              <div className="flex items-center gap-2 ml-1 p-1 hover:bg-gray-100 rounded-md transition border border-transparent hover:border-gray-200">
                <div className="w-8 h-8 rounded-md bg-gray-200 flex items-center justify-center overflow-hidden">
                   {user.profilePic ? (
                     <img src={user.profilePic} alt="profile" className="w-full h-full object-cover" />
                   ) : (
                     <User size={20} className="text-gray-500" />
                   )}
                </div>
              </div>
              
              <button
                onClick={handleLogout}
                className="flex items-center gap-2 text-sm font-medium text-gray-700 hover:bg-gray-100 p-2 rounded-md transition"
                title="Logout"
              >
                <LogOut size={20} />
              </button>
            </div>
          ) : (
            <>
              <Link
                to="/login"
                className="bg-gray-100 hover:bg-gray-200 text-black font-bold py-2 px-4 sm:px-6 rounded-full transition-colors flex items-center gap-2 text-sm"
              >
                <LogIn size={18} className="hidden sm:block"/>
                Log In
              </Link>
              <Link
                to="/signup"
                className="bg-orange-500 hover:bg-orange-600 text-white font-bold py-2 px-4 sm:px-6 rounded-full transition-colors flex items-center gap-2 text-sm"
              >
                <UserPlus size={18} className="hidden sm:block"/>
                Sign Up
              </Link>
            </>
          )}
        </div>
      </div>
    </header>
  );
};

export default Navbar;
