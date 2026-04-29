import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import { Lock, User, LogIn } from 'lucide-react'; // Icons ke liye

const Login = () => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      // Backend URL check kar lena (5000 ya jo bhi aapka port hai)
      const res = await axios.post(`${import.meta.env.VITE_BACKEND_URL}/api/login`, { 
        username, 
        password 
      });

      // 1. Sabse important: Token save karo
      localStorage.setItem('token', res.data.token);
      localStorage.setItem('username', res.data.username);
      
      // 2. Dashboard par bhej do
      navigate('/'); 
      
      // 3. Page refresh taaki ProtectedRoute update ho jaye
      window.location.reload();

    } catch (err) {
      setError(err.response?.data?.message || "Bhai, Password ya Username galat hai!");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#0f172a] p-4">
      <div className="w-full max-w-md bg-[#1e293b] rounded-[2rem] p-8 shadow-2xl border border-slate-700">
        
        <div className="text-center mb-8">
          <div className="bg-blue-600 w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-lg shadow-blue-500/20">
            <Lock className="text-white" size={30} />
          </div>
          <h2 className="text-3xl font-black text-white tracking-tight">Admin Login</h2>
          <p className="text-slate-400 mt-2 text-sm font-medium">Access Restricted - Authorization Required</p>
        </div>

        <form onSubmit={handleLogin} className="space-y-5">
          {/* Username */}
          <div className="relative">
            <User className="absolute left-4 top-4 text-slate-500" size={20} />
            <input 
              type="text" 
              placeholder="Username"
              required
              className="w-full bg-[#0f172a] border border-slate-700 text-white p-4 pl-12 rounded-2xl focus:ring-2 focus:ring-blue-500 outline-none transition-all"
              onChange={(e) => setUsername(e.target.value)}
            />
          </div>

          {/* Password */}
          <div className="relative">
            <Lock className="absolute left-4 top-4 text-slate-500" size={20} />
            <input 
              type="password" 
              placeholder="Password"
              required
              className="w-full bg-[#0f172a] border border-slate-700 text-white p-4 pl-12 rounded-2xl focus:ring-2 focus:ring-blue-500 outline-none transition-all"
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>

          {/* Error Message */}
          {error && (
            <div className="bg-red-500/10 border border-red-500/20 text-red-400 p-3 rounded-xl text-xs font-bold text-center">
              {error}
            </div>
          )}

          {/* Submit Button */}
          <button 
            type="submit" 
            disabled={loading}
            className="w-full bg-blue-600 hover:bg-blue-700 text-white font-black py-4 rounded-2xl flex items-center justify-center gap-3 shadow-xl shadow-blue-600/20 active:scale-[0.98] transition-all disabled:opacity-50"
          >
            {loading ? (
              <div className="w-6 h-6 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
            ) : (
              <>
                <LogIn size={20} /> ENTER DASHBOARD
              </>
            )}
          </button>
        </form>

        <p className="text-center mt-8 text-slate-500 text-[10px] uppercase tracking-[0.2em] font-bold">
          © 2026 Lead Intelligence System
        </p>
      </div>
    </div>
  );
};

export default Login;