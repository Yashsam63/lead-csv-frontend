import React, { useState } from 'react';
import { NavLink, Link, useNavigate } from 'react-router-dom'; // 1. useNavigate import kiya
import { Menu, X, Upload, Download, User, ChevronDown, LayoutGrid, Activity, LogOut } from 'lucide-react';
import SearchBar from '../Common/SearchBar';

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const navigate = useNavigate(); // 2. Navigate hook initialize kiya

  // 3. Logout function
  const handleLogout = () => {
    localStorage.removeItem('token'); // Token delete kiya
    localStorage.removeItem('username'); // User details delete ki
    navigate('/login'); // Login page par bheja
    window.location.reload(); // State reset karne ke liye reload
  };

  const username = localStorage.getItem('username') || 'Admin User';

  return (
    <nav className="bg-[#020617]/80 backdrop-blur-xl border-b border-slate-800/60 sticky top-0 z-[100]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20 gap-8">

          {/* Left: Logo Section */}
          <div className="flex-shrink-0">
            <Link to="/" className="flex items-center gap-2 group">
              <div className="w-9 h-9 bg-blue-600 rounded-xl flex items-center justify-center shadow-lg shadow-blue-500/20 group-hover:rotate-6 transition-transform">
                <Activity size={20} className="text-white" />
              </div>
              <span className="text-xl font-black text-white tracking-tighter uppercase">
                brand<span className="text-blue-500"> ...</span>
              </span>
            </Link>
          </div>

          {/* Centre: Premium Search Bar */}
          <div className="hidden sm:block flex-1 max-w-md">
            <SearchBar />
          </div>

          {/* Right: Actions */}
          <div className="flex items-center space-x-2 md:space-x-5">

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center space-x-1">
              <NavLink
                to="/"
                className="px-4 py-2 text-[11px] font-black uppercase tracking-widest transition-all text-slate-400 hover:text-white"
              >
                Features
              </NavLink>
              <NavLink
                to="/upload"
                className="flex items-center gap-2 bg-slate-900 border border-slate-800 text-white px-5 py-2.5 rounded-xl text-[11px] font-black uppercase tracking-widest hover:bg-blue-600 hover:border-blue-500 transition-all shadow-xl"
              >
                <Upload size={14} />
                <span className="hidden lg:inline">Initialize Sync</span>
              </NavLink>
              <NavLink
                to="/download"
                className="flex items-center gap-2 bg-slate-900 border border-slate-800 text-white px-5 py-2.5 rounded-xl text-[11px] font-black uppercase tracking-widest hover:bg-blue-600 hover:border-blue-500 transition-all shadow-xl"
              >
                <Download size={14} />
                <span className="hidden lg:inline">Download Data</span>
              </NavLink>
            </div>

            {/* Profile Dropdown */}
            <div className="relative">
              <button
                onClick={() => setIsProfileOpen(!isProfileOpen)}
                className="flex items-center gap-2 p-1.5 rounded-2xl bg-slate-900 border border-slate-800 hover:border-slate-600 transition-all"
              >
                <div className="h-8 w-8 rounded-xl bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center shadow-inner">
                  <User size={18} className="text-white" />
                </div>
                <ChevronDown size={14} className={`text-slate-500 transition-transform ${isProfileOpen ? 'rotate-180' : ''}`} />
              </button>

              {isProfileOpen && (
                <div className="absolute right-0 mt-3 w-56 bg-[#0f172a] border border-slate-800 rounded-2xl shadow-2xl py-2 z-50 overflow-hidden animate-in fade-in zoom-in duration-200">
                  <div className="px-4 py-3 border-b border-slate-800 mb-1">
                    <p className="text-[10px] font-black text-slate-500 uppercase tracking-[0.2em]">Current Session</p>
                    <p className="text-sm font-bold text-white">{username}</p>
                  </div>
                  <Link to="/" className="flex items-center gap-3 px-4 py-3 text-sm text-slate-400 hover:bg-slate-800 hover:text-white transition-colors">
                    <User size={16} /> My Profile
                  </Link>
                  <Link to="/settings" className="flex items-center gap-3 px-4 py-3 text-sm text-slate-400 hover:bg-slate-800 hover:text-white transition-colors">
                    <LayoutGrid size={16} /> Settings
                  </Link>
                  <div className="h-[1px] bg-slate-800 my-1"></div>
                  
                  {/* Integrated Sign Out Button */}
                  <button 
                    onClick={handleLogout}
                    className="flex items-center gap-3 w-full text-left px-4 py-3 text-sm text-red-400 hover:bg-red-500/10 transition-colors font-bold"
                  >
                    <LogOut size={16} /> Sign Out
                  </button>
                </div>
              )}
            </div>

            {/* Mobile Toggle */}
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="md:hidden p-2 text-slate-400 hover:text-white bg-slate-900 rounded-xl border border-slate-800"
            >
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="md:hidden bg-[#020617] border-t border-slate-800 px-6 py-8 space-y-6 animate-in slide-in-from-top duration-300">
          <div className="sm:hidden mb-4">
            <SearchBar />
          </div>
          <NavLink to="/features" className="block text-lg font-bold text-slate-400">Features</NavLink>
          <NavLink to="/about" className="block text-lg font-bold text-slate-400">About</NavLink>
          <Link to="/upload" className="flex items-center justify-center gap-3 bg-blue-600 text-white py-4 rounded-2xl font-black uppercase tracking-widest text-sm">
            <Upload size={18} /> Initialize Sync
          </Link>
          {/* Mobile Sign Out */}
          <button 
            onClick={handleLogout}
            className="w-full flex items-center justify-center gap-3 bg-red-500/10 text-red-500 py-4 rounded-2xl font-black uppercase tracking-widest text-sm border border-red-500/20"
          >
            <LogOut size={18} /> Sign Out
          </button>
        </div>
      )}
    </nav>
  );
};

export default Navbar;