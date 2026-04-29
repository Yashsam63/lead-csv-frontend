import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom'; // Navigation ke liye
import { Download, Calendar, User, FileSpreadsheet, RefreshCw, LogOut } from 'lucide-react';

const DownloadData = () => {
    const [startDate, setStartDate] = useState('');
    const [endDate, setEndDate] = useState('');
    const [generatorName, setGeneratorName] = useState('');
    const [loading, setLoading] = useState(false);
    const navigate = useNavigate();


    const setQuickDate = (days) => {
        const end = new Date().toISOString().split('T')[0];
        const start = new Date();
        start.setDate(start.getDate() - days);
        setStartDate(start.toISOString().split('T')[0]);
        setEndDate(end);
    };

    const downloadCSV = (data) => {
        if (data.length === 0) {
            alert("No data found for these filters.");
            return;
        }

        const headers = [
            "SNo", "Name", "Company Name", "Website", "Phone Number", 
            "Email", "Response to Email", "Lead Generator Name", 
            "Lead Response Date", "Sent to you date"
        ];

        const formatDate = (dateString) => {
            const cleanDate = dateString ? String(dateString).trim() : '';
            if (!cleanDate || cleanDate === "null") return '';
            const date = new Date(cleanDate);
            if (isNaN(date.getTime())) return cleanDate;
            return `${date.getDate()}/${date.getMonth() + 1}/${date.getFullYear()}`;
        };

        const rows = data.map((item, index) => [
            index + 1,
            item.name,
            item.companyName,
            item.website,
            item.phoneNumber,
            item.email,
            item.response,
            item.leadGeneratorName,
            formatDate(item.leadResponseDate),
            formatDate(item.leadSentDate)
        ].map(value => {
            const cleanValue = (value === null || value === undefined) ? '' : String(value).trim();
            return `"${cleanValue}"`;
        }).join(","));

        const csvContent = [headers.join(","), ...rows].join("\n");
        const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
        const url = URL.createObjectURL(blob);
        const link = document.createElement("a");
        link.href = url;
        link.download = `Leads_Export_${new Date().toISOString().split('T')[0]}.csv`;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    };

    const handleExport = async () => {
        setLoading(true);
        const token = localStorage.getItem('token'); // 1. Token le lo

        try {
            const response = await axios.get(`${import.meta.env.VITE_BACKEND_URL}/export`, {
                params: {
                    start: startDate,
                    end: endDate,
                    generator: generatorName
                },
                headers: {
                    'x-auth-token': token // 2. Header mein bhej do
                }
            });
            downloadCSV(response.data);
        } catch (err) {
            console.error("Export failed", err);
            // 3. Agar 401 (Unauthorized) aaye toh login par bhej do
            if (err.response?.status === 401) {
                alert("Session expired. Please login again.");
                handleLogout();
            } else {
                alert("Error exporting data.");
            }
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-gray-50 dark:bg-[#0b0e14] p-6 md:p-12">
            <div className="max-w-3xl mx-auto">

                {/* Header with Logout */}
                <div className="mb-10 flex justify-between items-start">
                    <div className="text-center md:text-left">
                        <h1 className="text-3xl font-black text-gray-900 dark:text-white flex items-center gap-3">
                            <Download className="text-blue-600" /> Export Intelligence
                        </h1>
                        <p className="text-gray-500 mt-2 font-medium">Download custom lead reports safely.</p>
                    </div>
                </div>

                <div className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-[2.5rem] p-8 shadow-sm">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">

                        {/* Date Range Section */}
                        <div className="space-y-4">
                            <label className="text-xs font-black text-gray-400 uppercase tracking-widest flex items-center gap-2">
                                <Calendar size={14} /> Date Range
                            </label>
                            <div className="space-y-3">
                                <input
                                    type="date"
                                    value={startDate}
                                    onChange={(e) => setStartDate(e.target.value)}
                                    className="w-full bg-gray-50 dark:bg-gray-800 border-none rounded-xl p-3 text-sm dark:text-white focus:ring-2 focus:ring-blue-500"
                                />
                                <p className="text-center text-xs text-gray-400 font-bold">TO</p>
                                <input
                                    type="date"
                                    value={endDate}
                                    onChange={(e) => setEndDate(e.target.value)}
                                    className="w-full bg-gray-50 dark:bg-gray-800 border-none rounded-xl p-3 text-sm dark:text-white focus:ring-2 focus:ring-blue-500"
                                />
                            </div>
                        </div>

                        {/* Filter Section */}
                        <div className="space-y-4">
                            <label className="text-xs font-black text-gray-400 uppercase tracking-widest flex items-center gap-2">
                                <User size={14} /> Lead Generator
                            </label>
                            <div className="space-y-4">
                                <input
                                    type="text"
                                    placeholder="Enter Generator Name..."
                                    value={generatorName}
                                    onChange={(e) => setGeneratorName(e.target.value)}
                                    className="w-full bg-gray-50 dark:bg-gray-800 border-none rounded-xl p-3 text-sm dark:text-white focus:ring-2 focus:ring-blue-500"
                                />
                                <div className="p-4 bg-blue-50 dark:bg-blue-900/10 rounded-2xl border border-blue-100 dark:border-blue-900/20 text-[11px] text-blue-600 dark:text-blue-400 leading-relaxed font-medium">
                                    <RefreshCw size={12} className="inline mr-1 mb-0.5" />
                                    Blank dates fetch all-time data.
                                </div>
                            </div>
                        </div>

                    </div>

                    <div className="mt-10 pt-8 border-t border-gray-100 dark:border-gray-800">
                        <button
                            onClick={handleExport}
                            disabled={loading}
                            className={`w-full py-4 rounded-2xl font-black tracking-widest text-sm flex items-center justify-center gap-3 transition-all ${loading ? 'bg-gray-100 text-gray-400 cursor-not-allowed' : 'bg-blue-600 text-white hover:bg-blue-700 shadow-xl shadow-blue-500/20 active:scale-[0.98]'}`}
                        >
                            {loading ? <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div> : <><FileSpreadsheet size={18} /> GENERATE & DOWNLOAD CSV</>}
                        </button>
                    </div>
                </div>

                <div className="mt-8 flex gap-4 overflow-x-auto pb-4 no-scrollbar">
                    <QuickFilterCard label="Today" onClick={() => setQuickDate(0)} />
                    <QuickFilterCard label="Last 7 Days" onClick={() => setQuickDate(7)} />
                    <QuickFilterCard label="Last 30 Days" onClick={() => setQuickDate(30)} />
                    <button onClick={() => { setStartDate(''); setEndDate(''); setGeneratorName(''); }} className="whitespace-nowrap px-4 py-2 text-[11px] font-bold text-red-500 hover:underline">Clear Filters</button>
                </div>
            </div>
        </div>
    );
};

const QuickFilterCard = ({ label, onClick }) => (
    <button onClick={onClick} className="whitespace-nowrap px-4 py-2 bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-full text-[11px] font-bold text-gray-500 dark:text-gray-400 hover:border-blue-500 hover:text-blue-500 transition-all">{label}</button>
);

export default DownloadData;