import React from 'react'
import { IoLogoInstagram } from 'react-icons/io'
import { RiTwitterXLine } from 'react-icons/ri'
import { TbBrandMeta } from 'react-icons/tb'
import { FiPhoneCall, FiMail, FiSend } from 'react-icons/fi'
import { Link } from "react-router-dom"

function Footer() {
    return (
        <footer className="bg-[#020617] border-t border-slate-900 pt-20 pb-10">
            <div className="container mx-auto px-6 lg:px-10">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8">
                    
                    {/* Brand & Newsletter Section */}
                    <div className="space-y-6">
                        <div className="flex items-center gap-2">
                            <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
                                <span className="text-white font-black text-xl">C</span>
                            </div>
                            <h2 className="text-white text-2xl font-black tracking-tighter uppercase">Brand ...</h2>
                        </div>
                        <p className="text-slate-500 text-sm font-medium leading-relaxed">
                            Join our elite network to get first-access to data insights, exclusive events, and pipeline optimizations.
                        </p>
                        <form className="relative group">
                            <input 
                                type="email" 
                                placeholder="Email address" 
                                className="w-full bg-slate-900/50 border border-slate-800 text-white p-4 pr-14 rounded-2xl text-xs font-bold focus:outline-none focus:border-blue-600 focus:ring-1 focus:ring-blue-600 transition-all placeholder:text-slate-600"
                            />
                            <button type="submit" className="absolute right-2 top-2 p-2 bg-blue-600 text-white rounded-xl hover:bg-blue-500 transition-colors">
                                <FiSend size={18} />
                            </button>
                        </form>
                    </div>

                    {/* Navigation Links */}
                    <div className="lg:pl-10">
                        <h3 className="text-xs font-black text-white uppercase tracking-[0.2em] mb-8">Navigation</h3>
                        <ul className="space-y-4 text-sm font-bold">
                            <li><Link to="#" className="text-slate-500 hover:text-blue-500 transition-colors">Dashboard</Link></li>
                            <li><Link to="#" className="text-slate-500 hover:text-blue-500 transition-colors">Lead Engine</Link></li>
                            <li><Link to="#" className="text-slate-500 hover:text-blue-500 transition-colors">Analytics</Link></li>
                            <li><Link to="#" className="text-slate-500 hover:text-blue-500 transition-colors">Integrations</Link></li>
                        </ul>
                    </div>

                    {/* Support Links */}
                    <div>
                        <h3 className="text-xs font-black text-white uppercase tracking-[0.2em] mb-8">Resources</h3>
                        <ul className="space-y-4 text-sm font-bold">
                            <li><Link to="#" className="text-slate-500 hover:text-blue-500 transition-colors">API Documentation</Link></li>
                            <li><Link to="#" className="text-slate-500 hover:text-blue-500 transition-colors">Security Protocol</Link></li>
                            <li><Link to="#" className="text-slate-500 hover:text-blue-500 transition-colors">Privacy Policy</Link></li>
                            <li><Link to="#" className="text-slate-500 hover:text-blue-500 transition-colors">Terms of Service</Link></li>
                        </ul>
                    </div>

                    {/* Contact & Social Section */}
                    <div className="space-y-8">
                        <div>
                            <h3 className="text-xs font-black text-white uppercase tracking-[0.2em] mb-8">Connect</h3>
                            <div className="flex gap-4">
                                {[
                                    { icon: <TbBrandMeta size={20}/>, url: "https://facebook.com" },
                                    { icon: <IoLogoInstagram size={20}/>, url: "https://instagram.com" },
                                    { icon: <RiTwitterXLine size={18}/>, url: "https://twitter.com" }
                                ].map((social, i) => (
                                    <a key={i} href={social.url} target="_blank" rel="noopener noreferrer" className="w-10 h-10 bg-slate-900 border border-slate-800 flex items-center justify-center rounded-xl text-slate-400 hover:bg-blue-600 hover:text-white hover:border-blue-600 transition-all">
                                        {social.icon}
                                    </a>
                                ))}
                            </div>
                        </div>
                        <div className="space-y-4">
                            <div className="flex items-center gap-3 text-slate-500 text-sm font-bold">
                                <div className="p-2 bg-slate-900 rounded-lg text-blue-500"><FiPhoneCall size={14}/></div>
                                +91 1234567890
                            </div>
                            <div className="flex items-center gap-3 text-slate-500 text-sm font-bold">
                                <div className="p-2 bg-slate-900 rounded-lg text-blue-500"><FiMail size={14}/></div>
                                support@compiletab.com
                            </div>
                        </div>
                    </div>
                </div>

                {/* Footer Bottom */}
                <div className="mt-20 pt-8 border-t border-slate-900 flex flex-col md:flex-row justify-between items-center gap-4">
                    <p className="text-slate-600 text-[10px] font-black uppercase tracking-widest">
                        © 2026 CompileTab Engine. All Rights Reserved.
                    </p>
                    <div className="flex gap-6 text-[10px] font-black text-slate-600 uppercase tracking-widest">
                        <span className="hover:text-blue-500 cursor-pointer transition-colors">Status: Operational</span>
                        <span className="hover:text-blue-500 cursor-pointer transition-colors">System v3.0</span>
                    </div>
                </div>
            </div>
        </footer>
    )
}

export default Footer