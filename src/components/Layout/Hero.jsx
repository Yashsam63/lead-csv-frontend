import React from 'react'
import { Link } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';

const Hero = () => {
    return (
        <div className="relative overflow-hidden bg-[#020617] rounded-[2rem] mb-12 border border-slate-800/50">
            {/* Subtle Texture/Pattern in Background */}
            <div className="absolute inset-0 opacity-20" style={{ backgroundImage: 'radial-gradient(#1e293b 1px, transparent 1px)', size: '20px 20px' }}></div>
            
            <section className="relative z-10 px-8 py-24 md:py-32 text-center">
                <h1 className="text-5xl md:text-8xl font-black text-white tracking-tighter uppercase mb-6 italic">
                    Focus <span className="text-blue-500 font-normal">On</span> Results
                </h1>
                
                <p className="text-slate-400 text-sm md:text-base font-medium tracking-widest uppercase mb-10 max-w-lg mx-auto">
                    A raw, powerful interface for lead management.
                </p>

                <div className="flex justify-center gap-6">
                    <Link 
                        to="/upload" 
                        className="bg-white text-black px-8 py-3 rounded-full font-black text-xs tracking-widest hover:bg-blue-500 hover:text-white transition-all uppercase shadow-lg shadow-white/5"
                    >
                        Upload Data
                    </Link>
                    <Link 
                        to="/recent-leads" 
                        className="text-white border border-slate-700 px-8 py-3 rounded-full font-black text-xs tracking-widest hover:border-white transition-all uppercase flex items-center gap-2"
                    >
                        Archive <ChevronRight size={14} />
                    </Link>
                </div>
            </section>
        </div>
    )
}

export default Hero