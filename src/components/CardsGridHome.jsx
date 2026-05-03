import React, { useState, useEffect } from 'react';
import Card from './Common/Card';
import { NavLink } from 'react-router-dom';
import axios from 'axios';
import {
    Sparkles, ArrowRight, X, Mail, Phone,
    Globe, Tag, MapPin, ListOrdered, MessageCircle, Calendar,
    Briefcase, Building2 // <--- Ye dono add karo
} from 'lucide-react';

const CardsGridHome = () => {
    const [recentLeads, setRecentLeads] = useState([]);
    const [loading, setLoading] = useState(true);
    const [selectedLead, setSelectedLead] = useState(null);

    useEffect(() => {
        const fetchRecentLeads = async () => {
            try {
                // UPDATE: /all-leads pe limit=8 bhej rahe hain taaki sirf top 8 data aaye
                // Isse lakhs of records load nahi honge memory mein
                const res = await axios.get(`${import.meta.env.VITE_BACKEND_URL}/all-leads`, {
                    params: {
                        page: 1,
                        limit: 8
                    }
                });

                // Ab data res.data.leads mein aayega pagination ki wajah se
                const data = res.data.leads || [];

                // Filter verified prospects
                const validLeads = data.filter(lead => lead.client_name && lead.client_name.trim() !== "");
                setRecentLeads(validLeads);

            } catch (err) {
                console.error("Failed to fetch recent leads", err);
            } finally {
                setLoading(false);
            }
        };
        fetchRecentLeads();
    }, []);

    const formatDate = (dateStr) => {
        if (!dateStr) return "N/A";
        return dateStr;
    };

    return (
        <div className="mb-14 relative">
            <div className="absolute -top-10 -left-10 w-64 h-64 bg-blue-100/50 rounded-full blur-3xl -z-10"></div>

            {/* Header Section - Same Design */}
            <div className='w-full bg-white/70 dark:bg-slate-900/70 backdrop-blur-md flex justify-between items-center px-8 py-6 rounded-t-[2.5rem] border-x border-t border-slate-100 dark:border-slate-800 shadow-sm'>
                <div className="flex items-center gap-3">
                    <div className="p-2 bg-blue-600 rounded-lg shadow-lg shadow-blue-200 dark:shadow-none">
                        <Sparkles size={20} className="text-white" />
                    </div>
                    <div>
                        <h2 className='text-2xl font-black text-slate-900 dark:text-white tracking-tight uppercase italic'>Recent Activity</h2>
                        <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mt-0.5">Verified Prospects</p>
                    </div>
                </div>

                <NavLink
                    to="/recent-leads"
                    className="group flex items-center gap-2 bg-slate-900 dark:bg-blue-600 text-white px-5 py-2.5 rounded-2xl text-xs font-black tracking-widest hover:opacity-90 transition-all active:scale-95"
                >
                    VIEW ALL
                    <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
                </NavLink>
            </div>

            {/* Grid Section - Optimized for Data */}
            <div className="bg-white/30 dark:bg-slate-900/30 backdrop-blur-sm grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8 p-8 rounded-b-[2.5rem] border-x border-b border-slate-100 dark:border-slate-800 shadow-sm">
                {loading ? (
                    [...Array(4)].map((_, i) => (
                        <div key={i} className="h-[320px] bg-white dark:bg-slate-800 rounded-[2.5rem] p-8 animate-pulse border border-slate-100 dark:border-slate-800">
                            <div className="w-20 h-4 bg-slate-100 dark:bg-slate-700 rounded-full mb-4"></div>
                            <div className="w-full h-8 bg-slate-200 dark:bg-slate-700 rounded-xl mb-2"></div>
                            <div className="w-3/4 h-4 bg-slate-100 dark:bg-slate-700 rounded-xl"></div>
                        </div>
                    ))
                ) : recentLeads.length > 0 ? (
                    recentLeads.map((item) => (
                        <div
                            key={item._id}
                            className="cursor-pointer transition-all hover:translate-y-[-4px]"
                            onClick={() => setSelectedLead(item)}
                        >
                            <Card lead={item} />
                        </div>
                    ))
                ) : (
                    <div className="col-span-full py-20 text-center opacity-40">
                        <h3 className="text-lg font-black uppercase tracking-widest italic text-slate-500">No Recent Leads Found</h3>
                    </div>
                )}
            </div>

            {/* --- DETAIL VIEW MODAL (Same as your request) --- */}
            {selectedLead && (
                <div className="fixed inset-0 z-[999] flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-md animate-in fade-in duration-300">
                    <div className="bg-white dark:bg-slate-900 w-full max-w-2xl rounded-[3rem] shadow-2xl border border-white/20 overflow-hidden flex flex-col max-h-[90vh]">

                        {/* Modal Header */}
                        <div className="p-8 border-b border-slate-100 dark:border-slate-800 flex justify-between items-center bg-blue-600 text-white">
                            <div className="flex items-center gap-4">
                                <div className="w-14 h-14 bg-white/20 rounded-2xl flex items-center justify-center font-black text-2xl uppercase italic">
                                    {selectedLead.client_name?.charAt(0) || "L"}
                                </div>
                                <div>
                                    <h2 className="text-xl font-black uppercase tracking-tight italic">{selectedLead.client_name}</h2>
                                    <p className="text-[10px] font-black uppercase tracking-widest opacity-70">{selectedLead.company_name || 'Individual Prospect'}</p>
                                </div>
                            </div>
                            <button onClick={() => setSelectedLead(null)} className="p-2 hover:bg-white/10 rounded-full transition-colors">
                                <X size={24} />
                            </button>
                        </div>

                        {/* Modal Body */}
                        <div className="flex-1 overflow-y-auto p-8 custom-scrollbar">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <DetailBox icon={<Mail />} label="Email" value={selectedLead.email} />
                                <DetailBox icon={<Phone />} label="Phone" value={selectedLead.phone} />
                                <DetailBox icon={<Globe />} label="Website" value={selectedLead.website} isLink />
                                <DetailBox icon={<Tag />} label="Company" value={selectedLead.company_name} />
                                <DetailBox icon={<MapPin />} label="Location" value={selectedLead.location} />
                                <DetailBox icon={<Building2 />} label="Industry" value={selectedLead.industry} />
                            </div>

                            <div className="mt-8 grid grid-cols-2 gap-4">
                                <div className="p-5 bg-slate-50 dark:bg-slate-800/50 rounded-2xl border border-slate-100 dark:border-slate-800">
                                    <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest mb-1 flex items-center gap-1">
                                        <Calendar size={10} /> Sent Date
                                    </p>
                                    <p className="font-black text-slate-800 dark:text-white uppercase text-xs">{formatDate(selectedLead.metadata?.sent_date)}</p>
                                </div>
                                <div className="p-5 bg-slate-50 dark:bg-slate-800/50 rounded-2xl border border-slate-100 dark:border-slate-800">
                                    <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest mb-1 flex items-center gap-1">
                                        <Calendar size={10} /> Response Date
                                    </p>
                                    <p className="font-black text-slate-800 dark:text-white uppercase text-xs">{formatDate(selectedLead.response_date)}</p>
                                </div>
                            </div>

                            <div className="mt-6 p-6 bg-blue-50 dark:bg-blue-900/10 rounded-[2rem] border border-blue-100 dark:border-blue-900/20">
                                <h4 className="text-[10px] font-black text-blue-500 uppercase tracking-widest mb-3 flex items-center gap-2">
                                    <MessageCircle size={14} /> Client Response
                                </h4>
                                <p className="text-slate-700 dark:text-slate-300 italic font-bold leading-relaxed text-sm uppercase">
                                    {selectedLead.response_text ? `"${selectedLead.response_text}"` : "No specific response message found."}
                                </p>
                            </div>
                        </div>

                        <div className="p-6 border-t border-slate-100 dark:border-slate-800 flex justify-end">
                            <button
                                onClick={() => setSelectedLead(null)}
                                className="px-8 py-3 bg-slate-900 dark:bg-white text-white dark:text-black rounded-xl text-[10px] font-black uppercase tracking-widest hover:opacity-90 active:scale-95 transition-all"
                            >
                                Close View
                            </button>
                        </div>
                    </div>
                </div>
            )}

            <style dangerouslySetInnerHTML={{
                __html: `
                .custom-scrollbar::-webkit-scrollbar { width: 4px; }
                .custom-scrollbar::-webkit-scrollbar-thumb { background: #cbd5e1; border-radius: 10px; }
                .dark .custom-scrollbar::-webkit-scrollbar-thumb { background: #334155; }
            `}} />
        </div>
    );
};

const DetailBox = ({ icon, label, value, isLink }) => (
    <div className="space-y-1">
        <div className="flex items-center gap-2 text-slate-400">
            {React.cloneElement(icon, { size: 12 })}
            <span className="text-[9px] font-black uppercase tracking-widest">{label}</span>
        </div>
        {isLink && value ? (
            <a href={value.startsWith('http') ? value : `https://${value}`} target="_blank" rel="noreferrer" className="text-blue-600 font-black hover:underline block truncate text-sm uppercase">
                {value}
            </a>
        ) : (
            <p className="text-slate-800 dark:text-slate-100 font-black truncate text-sm uppercase tracking-tight">{value || '---'}</p>
        )}
    </div>
);

export default CardsGridHome;