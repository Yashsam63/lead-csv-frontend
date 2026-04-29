import React from 'react';
import { Mail, Briefcase, Calendar } from 'lucide-react';

const Card = ({ lead }) => {
    if (!lead) return null;

    return (
        <div className="group bg-[#0f172a] rounded-3xl p-7 border border-slate-800/50 hover:border-blue-500/50 transition-all duration-500 flex flex-col h-full shadow-2xl">
            {/* Header: SNo or Initial */}
            <div className="flex justify-between items-center mb-6">
                <div className="w-10 h-10 bg-slate-800 rounded-xl flex items-center justify-center text-blue-500 font-black group-hover:bg-blue-600 group-hover:text-white transition-all">
                    {lead.name.charAt(0)}
                </div>
                <div className="text-[10px] font-black text-slate-500 uppercase tracking-widest bg-slate-900/50 px-3 py-1 rounded-full border border-slate-800">
                    {lead.leadGeneratorName || "Agent"}
                </div>
            </div>

            <div className="flex-grow">
                <h3 className="text-xl font-bold text-white mb-1 group-hover:text-blue-400 transition-colors tracking-tight">
                    {lead.name}
                </h3>
                <div className="flex items-center gap-2 text-slate-500 text-xs font-bold uppercase tracking-wider mb-6">
                    <Briefcase size={12} /> {lead.companyName}
                </div>
                
                <div className="bg-slate-950/50 rounded-2xl p-4 border border-slate-800/30 group-hover:bg-slate-900 transition-all">
                    <div className="flex items-center gap-3 text-xs font-medium text-slate-400">
                        <Mail size={14} className="text-blue-500" />
                        <span className="truncate">{lead.email}</span>
                    </div>
                </div>
            </div>

            <div className="mt-8 pt-5 border-t border-slate-800/50 flex justify-between items-center">
                <div className="flex items-center gap-2 text-[10px] font-black text-slate-500 uppercase tracking-tighter">
                    <Calendar size={12} /> {lead.leadSentDate ? new Date(lead.leadSentDate).toLocaleDateString('en-GB') : '--'}
                </div>
                <button className="text-[10px] font-black text-blue-500 uppercase tracking-widest hover:text-white transition-colors">
                    Details
                </button>
            </div>
        </div>
    );
};

export default Card;