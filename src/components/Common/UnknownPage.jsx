import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Home, AlertCircle, ArrowLeft, Ghost } from 'lucide-react';

const UnknownPage = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-[#0b0e14] flex items-center justify-center p-6 font-sans overflow-hidden relative">
      
      {/* Background Decorative Elements - Premium Glow */}
      <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-blue-600/10 blur-[120px] rounded-full" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-red-600/10 blur-[120px] rounded-full" />

      <div className="max-w-md w-full text-center relative z-10">
        {/* Animated Icon Section */}
        <div className="relative mb-8 flex justify-center">
          <div className="absolute inset-0 bg-blue-500/20 blur-3xl rounded-full scale-150 animate-pulse" />
          <div className="relative bg-gray-900/50 border border-white/10 p-8 rounded-[2.5rem] backdrop-blur-xl shadow-2xl">
            <Ghost size={80} className="text-blue-500 animate-bounce transition-all duration-1000" />
          </div>
        </div>

        {/* Text Content */}
        <div className="space-y-4 mb-10">
          <h1 className="text-8xl font-black text-white tracking-tighter italic opacity-20 absolute -top-16 left-1/2 -translate-x-1/2 select-none">
            404
          </h1>
          <h2 className="text-3xl font-black text-white uppercase tracking-tight relative">
            Lost in Space?
          </h2>
          <p className="text-gray-400 font-bold uppercase tracking-[0.2em] text-[10px] leading-relaxed max-w-[280px] mx-auto">
            The page you're looking for has vanished into the void. Let's get you back on track!
          </p>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <button
            onClick={() => navigate(-1)}
            className="w-full sm:w-auto flex items-center justify-center gap-2 px-8 py-4 bg-transparent border border-gray-800 text-gray-400 rounded-2xl text-[10px] font-black uppercase tracking-widest hover:bg-gray-800 hover:text-white transition-all active:scale-95"
          >
            <ArrowLeft size={16} /> Go Back
          </button>
          
          <button
            onClick={() => navigate('/')}
            className="w-full sm:w-auto flex items-center justify-center gap-2 px-8 py-4 bg-blue-600 text-white rounded-2xl text-[10px] font-black uppercase tracking-widest shadow-[0_0_25px_rgba(37,99,235,0.3)] hover:shadow-[0_0_35px_rgba(37,99,235,0.5)] hover:bg-blue-500 transition-all active:scale-95"
          >
            <Home size={16} /> Home Base
          </button>
        </div>

        {/* Footer Credit (Subtle) */}
        <div className="mt-16 pt-8 border-t border-white/5">
          <div className="flex items-center justify-center gap-2 opacity-30">
            <AlertCircle size={12} className="text-gray-500" />
            <span className="text-[9px] font-black text-gray-500 uppercase tracking-[0.4em]">Error Protocol 404-Lead-Gen</span>
          </div>
        </div>
      </div>

      {/* Custom Global Styles for Animations */}
      <style dangerouslySetInnerHTML={{ __html: `
        @keyframes bounce {
          0%, 100% { transform: translateY(-10%) rotate(-5deg); }
          50% { transform: translateY(0) rotate(5deg); }
        }
        .animate-bounce {
          animation: bounce 3s ease-in-out infinite;
        }
      `}} />
    </div>
  );
};

export default UnknownPage;