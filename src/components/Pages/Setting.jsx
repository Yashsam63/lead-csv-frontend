import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { UserPlus, Trash2, Shield, Users, X, AlertTriangle, Loader2 } from 'lucide-react';
import { toast } from 'react-toastify';

const Settings = () => {
    const [users, setUsers] = useState([]);
    const [newUser, setNewUser] = useState({ username: '', password: '' });
    const [loading, setLoading] = useState(false);
    const [isDeleting, setIsDeleting] = useState(false);
    
    // Modal States
    const [showDeleteModal, setShowDeleteModal] = useState(false);
    const [userToDelete, setUserToDelete] = useState(null);

    const token = localStorage.getItem('token');

    const fetchUsers = async () => {
        try {
            if (!token) return;
            const res = await axios.get(`${import.meta.env.VITE_BACKEND_URL}/api/users`, {
                headers: { 'x-auth-token': token }
            });
            setUsers(res.data);
        } catch (err) {
            toast.error("Users load nahi ho paye!");
        }
    };

    useEffect(() => { fetchUsers(); }, []);

    const handleAddUser = async (e) => {
        e.preventDefault();
        setLoading(true);
        try {
            await axios.post(`${import.meta.env.VITE_BACKEND_URL}/api/register`, newUser, {
                headers: { 'x-auth-token': token }
            });
            setNewUser({ username: '', password: '' });
            fetchUsers();
            toast.success("Naya Admin Access Create Ho Gaya! 🔥");
        } catch (err) { 
            toast.error(err.response?.data?.message || "User banane mein error!"); 
        } finally {
            setLoading(false);
        }
    };

    const openDeleteModal = (user) => {
        setUserToDelete(user);
        setShowDeleteModal(true);
    };

    const handleDelete = async () => {
        if (!userToDelete) return;
        setIsDeleting(true);
        try {
            await axios.delete(`${import.meta.env.VITE_BACKEND_URL}/api/users/${userToDelete._id}`, {
                headers: { 'x-auth-token': token }
            });
            toast.success(`${userToDelete.username} ka access hata diya gaya.`);
            fetchUsers();
        } catch (err) { 
            toast.error("Delete karne mein error aaya!"); 
        } finally {
            setIsDeleting(false);
            setShowDeleteModal(false);
            setUserToDelete(null);
        }
    };

    return (
        <div className="min-h-screen bg-[#020617] p-8 text-white relative overflow-hidden">
            {/* Background Glow */}
            <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-blue-900/20 rounded-full blur-[120px] -z-10"></div>

            <div className="max-w-5xl mx-auto relative z-10">
                <header className="mb-12">
                    <h1 className="text-4xl font-black mb-2 flex items-center gap-4 tracking-tighter uppercase">
                        <div className="p-3 bg-blue-600 rounded-2xl shadow-lg shadow-blue-500/20">
                            <Shield size={28} className="text-white" />
                        </div>
                        System Settings
                    </h1>
                    <p className="text-slate-500 font-bold uppercase text-[10px] tracking-[0.3em] ml-16">Security & Access Management</p>
                </header>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">

                    {/* Form Section */}
                    <div className="bg-slate-900/50 backdrop-blur-xl border border-slate-800 p-8 rounded-[2.5rem] h-fit sticky top-8 shadow-2xl">
                        <h2 className="text-xl font-black mb-8 flex items-center gap-3 uppercase tracking-tight">
                            <UserPlus size={22} className="text-blue-500" /> Add Admin
                        </h2>
                        <form onSubmit={handleAddUser} className="space-y-5">
                            <div className="space-y-2">
                                <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest ml-1">Username</label>
                                <input
                                    type="text" placeholder="Username"
                                    className="w-full bg-[#020617] border border-slate-800 p-4 rounded-2xl outline-none focus:ring-2 focus:ring-blue-600 transition-all font-bold text-sm"
                                    value={newUser.username}
                                    onChange={(e) => setNewUser({ ...newUser, username: e.target.value })}
                                    required
                                />
                            </div>
                            <div className="space-y-2">
                                <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest ml-1">Secure Password</label>
                                <input
                                    type="password" placeholder="Password"
                                    className="w-full bg-[#020617] border border-slate-800 p-4 rounded-2xl outline-none focus:ring-2 focus:ring-blue-600 transition-all font-bold text-sm"
                                    value={newUser.password}
                                    onChange={(e) => setNewUser({ ...newUser, password: e.target.value })}
                                    required
                                />
                            </div>
                            <button 
                                disabled={loading} 
                                className="w-full bg-blue-600 hover:bg-blue-500 py-4 rounded-2xl font-black uppercase text-[11px] tracking-[0.2em] transition-all shadow-xl shadow-blue-600/20 flex items-center justify-center gap-2 disabled:opacity-50 mt-4"
                            >
                                {loading ? <Loader2 className="animate-spin" size={18} /> : "Authorize User"}
                            </button>
                        </form>
                    </div>

                    {/* Users List Table */}
                    <div className="lg:col-span-2 bg-slate-900/50 backdrop-blur-xl border border-slate-800 rounded-[2.5rem] overflow-hidden shadow-2xl">
                        <div className="p-8 border-b border-slate-800 flex justify-between items-center bg-slate-900/80">
                            <h2 className="text-xl font-black flex items-center gap-3 uppercase tracking-tight">
                                <Users size={22} className="text-blue-500" /> Active Access
                            </h2>
                            <span className="text-[10px] font-black bg-blue-600 text-white px-4 py-1.5 rounded-full uppercase tracking-widest">
                                {users.length} Users
                            </span>
                        </div>

                        <div className="overflow-x-auto">
                            <table className="w-full text-left">
                                <thead className="bg-[#020617] text-slate-500 text-[9px] uppercase font-black tracking-[0.25em]">
                                    <tr>
                                        <th className="px-8 py-5">Admin Identity</th>
                                        <th className="px-8 py-5">Privilege</th>
                                        <th className="px-8 py-5 text-right">Actions</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-slate-800">
                                    {users.map((user) => (
                                        <tr key={user._id} className="group hover:bg-blue-600/[0.03] transition-colors">
                                            <td className="px-8 py-6 font-black text-sm text-slate-200">{user.username}</td>
                                            <td className="px-8 py-6">
                                                <span className="bg-slate-800 border border-slate-700 text-slate-400 text-[9px] font-black px-3 py-1 rounded-lg uppercase tracking-widest">
                                                    {user.role || 'Admin'}
                                                </span>
                                            </td>
                                            <td className="px-8 py-6 text-right">
                                                <button
                                                    onClick={() => openDeleteModal(user)}
                                                    className="p-3 text-slate-500 hover:text-red-500 hover:bg-red-500/10 rounded-xl transition-all"
                                                >
                                                    <Trash2 size={20} />
                                                </button>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </div>
                </div>
            </div>

            {/* --- PREMIUM DELETE CONFIRMATION MODAL --- */}
            {showDeleteModal && (
                <div className="fixed inset-0 z-[1000] flex items-center justify-center p-6 bg-slate-950/80 backdrop-blur-md animate-in fade-in duration-300">
                    <div className="bg-slate-900 border border-slate-800 p-10 rounded-[3rem] shadow-[0_32px_64px_-12px_rgba(0,0,0,0.5)] max-w-md w-full text-center relative overflow-hidden">
                        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-red-600 to-transparent"></div>
                        
                        <div className="w-20 h-20 bg-red-500/10 text-red-500 rounded-3xl flex items-center justify-center mx-auto mb-6 border border-red-500/20">
                            <AlertTriangle size={40} />
                        </div>
                        
                        <h3 className="text-2xl font-black text-white uppercase tracking-tighter">Terminate Access?</h3>
                        <p className="text-slate-400 mt-3 font-bold text-sm leading-relaxed">
                            Bhai, aap <span className="text-white">@{userToDelete?.username}</span> ka system access delete kar rahe ho. Ye action irreversible hai.
                        </p>
                        
                        <div className="flex flex-col gap-3 mt-10">
                            <button 
                                onClick={handleDelete}
                                disabled={isDeleting}
                                className="w-full py-4 bg-red-600 hover:bg-red-500 text-white rounded-2xl font-black text-xs uppercase tracking-[0.2em] transition-all shadow-xl shadow-red-600/20 flex items-center justify-center gap-2"
                            >
                                {isDeleting ? <Loader2 className="animate-spin" size={18} /> : "Confirm Termination"}
                            </button>
                            <button 
                                onClick={() => setShowDeleteModal(false)}
                                className="w-full py-4 bg-transparent text-slate-500 hover:text-white rounded-2xl font-black text-xs uppercase tracking-[0.2em] transition-all"
                            >
                                Keep Access
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default Settings;