import React, { useState, useEffect } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import axios from 'axios';
import {
  Globe, Mail, Phone, Calendar, X, ExternalLink,
  MessageCircle, Building2, User, MapPin, Tag, Info,
  Trash2, Download, Briefcase, Hash, ListOrdered, ArrowLeft
} from 'lucide-react';

// 1. React Toastify Imports
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

const SearchData = () => {
  const [results, setResults] = useState([]);
  const [selectedUser, setSelectedUser] = useState(null);
  const [loading, setLoading] = useState(false);
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const queryFromUrl = searchParams.get("query") || "";

  useEffect(() => {
    const fetchSearchResults = async () => {
      if (!queryFromUrl) return;
      setLoading(true);
      try {
        const res = await axios.get(`${import.meta.env.VITE_BACKEND_URL}/search?query=${queryFromUrl}`);
        setResults(res.data);
        if (res.data.length > 0) setSelectedUser(res.data[0]);
      } catch (err) {
        console.error("Search error:", err);
        toast.error("Bhai, data load nahi ho raha!");
      } finally {
        setLoading(false);
      }
    };
    fetchSearchResults();
  }, [queryFromUrl]);

  // Updated handleDelete with Custom Toast Confirmation
const handleDelete = (id, e) => {
    e.stopPropagation();

    toast(( { closeToast } ) => (
      <div className="flex flex-col gap-4 p-2 min-w-[280px]">
        {/* Top Section with Animated Icon */}
        <div className="flex items-center gap-3">
          <div className="p-2 bg-red-500/10 rounded-xl">
            <Trash2 size={22} className="text-red-500 animate-pulse" />
          </div>
          <div>
            <h3 className="text-sm font-black text-white uppercase tracking-tight">Confirm Deletion</h3>
            <p className="text-[10px] text-gray-400 font-bold uppercase tracking-widest mt-0.5">This action cannot be undone.</p>
          </div>
        </div>

        {/* Buttons Section */}
        <div className="flex gap-3 mt-2">
          <button
            onClick={closeToast}
            className="flex-1 px-4 py-2.5 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all bg-transparent border border-gray-700 text-gray-400 hover:bg-gray-800 hover:text-white"
          >
            Cancel
          </button>
          <button
            onClick={async () => {
              await executeDelete(id);
              closeToast();
            }}
            className="flex-1 px-4 py-2.5 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all bg-gradient-to-r from-red-600 to-red-500 text-white shadow-[0_0_20px_rgba(239,68,68,0.3)] hover:shadow-[0_0_25px_rgba(239,68,68,0.5)] active:scale-95"
          >
            Confirm
          </button>
        </div>
      </div>
    ), {
      position: "top-center",
      autoClose: false,
      closeOnClick: false,
      draggable: false,
      // Premium Dark Styling
      style: {
        background: '#111827', // Deep Slate/Black
        border: '1px solid #1f2937',
        borderRadius: '1.5rem',
        boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.5)',
        padding: '12px'
      },
      icon: false,
      closeButton: false, // Default close button hata diya for clean look
    });
  };

  const executeDelete = async (id) => {
    try {
      await axios.delete(`${import.meta.env.VITE_BACKEND_URL}/leads/${id}`);
      const updated = results.filter(u => u._id !== id);
      setResults(updated);

      if (selectedUser?._id === id) setSelectedUser(updated[0] || null);

      toast.success("Delete successful !", { autoClose: 2000 });
    } catch (err) {
      toast.error("Error! Kuch gadbad ho gayi.");
    }
  };

  const formatDate = (dateStr) => {
    if (!dateStr) return "";
    const d = new Date(dateStr);
    if (isNaN(d.getTime())) return dateStr;
    return `${String(d.getDate()).padStart(2, '0')}/${String(d.getMonth() + 1).padStart(2, '0')}/${d.getFullYear()}`;
  };

  const handleDownload = (user) => {
    try {
      const columns = [
        { label: "SNo", key: "sNo" },
        { label: "Name", key: "name" },
        { label: "Company Name", key: "companyName" },
        { label: "Website", key: "website" },
        { label: "Phone Number", key: "phoneNumber" },
        { label: "Email", key: "email" },
        { label: "Response to Email", key: "response" },
        { label: "Lead Generator Name", key: "leadGeneratorName" },
        { label: "Lead Response Date", key: "leadResponseDate" },
        { label: "Sent to you date", key: "leadSentDate" }
      ];

      const headerRow = columns.map(col => col.label).join(',');
      const dataRow = columns.map(col => {
        let val = user[col.key] || "";
        if (col.key === 'leadResponseDate' || col.key === 'leadSentDate') {
          val = formatDate(val);
        }
        return `"${val.toString().replace(/"/g, '""')}"`;
      }).join(',');

      const csvContent = "data:text/csv;charset=utf-8," + headerRow + "\n" + dataRow;
      const encodedUri = encodeURI(csvContent);
      const link = document.createElement("a");
      link.setAttribute("href", encodedUri);
      link.setAttribute("download", `${user.name}_Lead_Data.csv`);
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);

      toast.info("Downloading CSV... 📂");
    } catch (error) {
      toast.error("Download fail ho gaya!");
    }
  };

  return (
    <div className="min-h-screen bg-[#f8fafc] dark:bg-[#0b0e14] p-4 md:p-8 font-sans">

      <ToastContainer
        position="top-right"
        autoClose={3000}
        hideProgressBar={false}
        newestOnTop={false}
        closeOnClick
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
        theme="colored"
      />

      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-6 flex justify-between items-center border-b border-gray-200 dark:border-gray-800 pb-6">
          <div className="flex items-center gap-4">
            <button
              onClick={() => navigate(-1)}
              className="p-2 bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-xl hover:bg-gray-100 dark:hover:bg-gray-800 transition-all shadow-sm group"
            >
              <ArrowLeft size={20} className="text-gray-600 dark:text-gray-400 group-hover:text-blue-500" />
            </button>
            <div>
              <h1 className="text-2xl font-black text-gray-900 dark:text-white tracking-tight italic">Search Results</h1>
              <p className="text-[10px] text-gray-400 font-bold uppercase tracking-[0.3em] mt-1">
                Query: <span className="text-blue-500">{queryFromUrl}</span>
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="bg-slate-900 dark:bg-white text-white dark:text-black px-4 py-1.5 rounded-lg text-[10px] font-black uppercase shadow-lg">
              {results.length} Leads Found
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 h-[calc(100vh-220px)]">
          {/* Sidebar */}
          <div className="lg:col-span-4 bg-white dark:bg-gray-900 rounded-3xl border border-gray-200 dark:border-gray-800 flex flex-col shadow-sm overflow-hidden">
            <div className="p-4 bg-gray-50 dark:bg-gray-800/50 border-b border-gray-100 dark:border-gray-700">
              <span className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Database Records</span>
            </div>
            <div className="flex-1 overflow-y-auto custom-scrollbar p-3 space-y-2">
              {loading ? (
                <div className="p-10 text-center animate-pulse text-gray-400 font-black tracking-widest uppercase">Fetching Data...</div>
              ) : results.length > 0 ? (
                results.map((user) => (
                  <div
                    key={user._id}
                    onClick={() => setSelectedUser(user)}
                    className={`p-4 rounded-2xl cursor-pointer transition-all border group relative ${selectedUser?._id === user._id
                        ? 'bg-blue-600 border-blue-600 text-white shadow-xl scale-[1.02]'
                        : 'bg-transparent border-transparent hover:bg-gray-100 dark:hover:bg-gray-800 text-gray-700 dark:text-gray-300'
                      }`}
                  >
                    <div className="flex items-center gap-3">
                      <span className="text-[10px] font-black opacity-40">#{user.sNo || '0'}</span>
                      <p className="font-black truncate pr-6">{user.name}</p>
                    </div>
                    <p className="text-[10px] opacity-70 truncate font-bold uppercase mt-1 ml-6 tracking-tight">{user.email}</p>
                    <Trash2
                      size={14}
                      onClick={(e) => handleDelete(user._id, e)}
                      className={`absolute right-4 top-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-100 transition-opacity ${selectedUser?._id === user._id ? 'text-white' : 'text-red-500'}`}
                    />
                  </div>
                ))
              ) : (
                <div className="p-10 text-center text-gray-400 text-xs font-black uppercase tracking-widest">No Results Found</div>
              )}
            </div>
          </div>

          {/* Details Panel */}
          <div className="lg:col-span-8 bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-3xl overflow-hidden shadow-2xl flex flex-col">
            {selectedUser ? (
              <>
                <div className="p-6 border-b border-gray-100 dark:border-gray-800 flex justify-between items-center bg-white dark:bg-gray-900">
                  <div className="flex items-center gap-4">
                    <div className="w-14 h-14 bg-blue-600 text-white rounded-2xl flex items-center justify-center font-black text-2xl shadow-xl shadow-blue-500/30">
                      {selectedUser.name.charAt(0)}
                    </div>
                    <div>
                      <h2 className="text-xl font-black text-gray-900 dark:text-white uppercase tracking-tight">{selectedUser.name}</h2>
                      <p className="text-[10px] text-blue-500 font-black tracking-[0.2em]">{selectedUser.companyName || 'INDEPENDENT'}</p>
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <button
                      onClick={() => handleDownload(selectedUser)}
                      className="flex items-center gap-2 px-5 py-2.5 bg-blue-600 text-white rounded-xl text-[10px] font-black uppercase tracking-widest transition-all hover:bg-blue-700 active:scale-95 shadow-lg shadow-blue-500/20"
                    >
                      <Download size={14} /> Download CSV
                    </button>
                    <button onClick={() => setSelectedUser(null)} className="p-2 text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-full transition-colors">
                      <X size={20} />
                    </button>
                  </div>
                </div>

                <div className="flex-1 overflow-y-auto custom-scrollbar p-8">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-10">
                    <DetailItem icon={<User />} label="Full Name" value={selectedUser.name} />
                    <DetailItem icon={<Building2 />} label="Company Name" value={selectedUser.companyName} />
                    <DetailItem icon={<Globe />} label="Website / Domain" value={selectedUser.website} isLink />
                    <DetailItem icon={<Phone />} label="Phone Number" value={selectedUser.phoneNumber} />
                    <DetailItem icon={<Mail />} label="Email Address" value={selectedUser.email} />
                    <DetailItem icon={<Tag />} label="Lead Generator" value={selectedUser.leadGeneratorName} />
                  </div>

                  <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="p-6 bg-slate-50 dark:bg-gray-800/50 rounded-2xl border border-gray-100 dark:border-gray-700">
                      <div className="flex items-center gap-2 mb-2">
                        <Calendar size={14} className="text-blue-500" />
                        <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Sent To You Date</p>
                      </div>
                      <p className="font-black text-gray-800 dark:text-gray-100 text-lg">
                        {formatDate(selectedUser.leadSentDate) || '—'}
                      </p>
                    </div>
                    <div className="p-6 bg-slate-50 dark:bg-gray-800/50 rounded-2xl border border-gray-100 dark:border-gray-700">
                      <div className="flex items-center gap-2 mb-2">
                        <Calendar size={14} className="text-green-500" />
                        <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Lead Response Date</p>
                      </div>
                      <p className="font-black text-gray-800 dark:text-gray-100 text-lg">
                        {formatDate(selectedUser.leadResponseDate) || 'PENDING'}
                      </p>
                    </div>
                  </div>

                  <div className="mt-8 p-8 bg-blue-50/30 dark:bg-blue-900/10 rounded-[2rem] border border-blue-100 dark:border-blue-900/30">
                    <h4 className="text-[10px] font-black text-blue-500 uppercase tracking-widest mb-4 flex items-center gap-2">
                      <MessageCircle size={16} /> Response to Email
                    </h4>
                    <p className="text-gray-700 dark:text-gray-300 italic font-bold leading-relaxed text-lg">
                      {selectedUser.response ? `"${selectedUser.response}"` : "No response record found for this lead."}
                    </p>
                  </div>
                </div>
              </>
            ) : (
              <div className="h-full flex flex-col items-center justify-center p-20 text-center opacity-30">
                <div className="w-24 h-24 bg-gray-100 dark:bg-gray-800 rounded-full flex items-center justify-center mb-6">
                  <User size={48} className="text-gray-400" />
                </div>
                <p className="text-xs font-black uppercase tracking-[0.4em] text-gray-500">Select a Lead Profile</p>
              </div>
            )}
          </div>
        </div>
      </div>

      <style dangerouslySetInnerHTML={{
        __html: `
        .custom-scrollbar::-webkit-scrollbar { width: 4px; }
        .custom-scrollbar::-webkit-scrollbar-track { background: transparent; }
        .custom-scrollbar::-webkit-scrollbar-thumb { background: #cbd5e1; border-radius: 10px; }
        .dark .custom-scrollbar::-webkit-scrollbar-thumb { background: #334155; }
      `}} />
    </div>
  );
};

const DetailItem = ({ icon, label, value, isLink }) => (
  <div className="group border-l-2 border-transparent hover:border-blue-500 pl-4 transition-all">
    <div className="flex items-center gap-2 mb-1.5">
      <div className="text-blue-500">
        {React.cloneElement(icon, { size: 14 })}
      </div>
      <span className="text-[9px] font-black text-gray-400 uppercase tracking-widest">{label}</span>
    </div>
    {isLink && value ? (
      <a href={value.startsWith('http') ? value : `https://${value}`} target="_blank" rel="noreferrer" className="text-blue-600 dark:text-blue-400 font-black hover:underline block truncate text-sm">
        {value} <ExternalLink size={10} className="inline ml-1" />
      </a>
    ) : (
      <p className="text-gray-800 dark:text-gray-100 font-black truncate text-base tracking-tight">{value || 'N/A'}</p>
    )}
  </div>
);

export default SearchData;