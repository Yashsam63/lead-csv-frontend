import React, { useState, useEffect } from 'react';
import axios from 'axios';
import {
  Calendar, Mail, User, Zap, Trash2,
  CheckSquare, Square, Download, ExternalLink,
  X, Building2, Globe, Phone, Tag, MapPin, ListOrdered, MessageCircle, Clock, AlertTriangle, Loader2
} from 'lucide-react';
import { toast } from 'react-toastify'; // Toast add kiya

const RecentLeads = () => {
  const [leads, setLeads] = useState([]);
  const [sortBy, setSortBy] = useState('leadSentDate');
  const [loading, setLoading] = useState(false);
  const [selectedIds, setSelectedIds] = useState([]);
  const [selectedLead, setSelectedLead] = useState(null);

  // Delete Modal States
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);

  const fetchLeads = async () => {
    setLoading(true);
    try {
      const response = await axios.get(`${import.meta.env.VITE_BACKEND_URL}/all-leads?sortBy=${sortBy}`);
      const validLeads = response.data.filter(lead => lead.name && lead.name.trim() !== "");
      setLeads(validLeads);
    } catch (err) {
      console.error(err);
      toast.error("Leads load nahi ho payi!");
    } finally { setLoading(false); }
  };

  useEffect(() => { fetchLeads(); }, [sortBy]);

  const formatDate = (dateStr) => {
    if (!dateStr) return "";
    const d = new Date(dateStr);
    if (isNaN(d.getTime())) return dateStr;
    return `${String(d.getDate()).padStart(2, '0')}/${String(d.getMonth() + 1).padStart(2, '0')}/${d.getFullYear()}`;
  };

  const handleDownload = () => {
    const selectedData = leads.filter(lead => selectedIds.includes(lead._id));
    if (selectedData.length === 0) return;

    // ... (Your existing CSV logic is fine)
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
    const csvRows = [headerRow];

    selectedData.forEach(row => {
      const values = columns.map(col => {
        let val = row[col.key] || "";
        if (col.key === 'leadResponseDate' || col.key === 'leadSentDate') {
          val = formatDate(val);
        }
        return `"${val.toString().replace(/"/g, '""')}"`;
      });
      csvRows.push(values.join(','));
    });

    const blob = new Blob([csvRows.join('\n')], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `Leads_Export_${new Date().toLocaleDateString('en-GB').replace(/\//g, '-')}.csv`;
    link.click();

    toast.success(`${selectedIds.length} Leads exported successfully! 📂`);
  };

  const handleBulkDelete = async () => {
    setIsDeleting(true);
    try {
      await axios.post(`${import.meta.env.VITE_BACKEND_URL}/leads/delete-multiple`, { ids: selectedIds });
      setLeads(leads.filter(lead => !selectedIds.includes(lead._id)));
      setSelectedIds([]);
      setShowDeleteModal(false);
      toast.success("Leads permanently deleted! 🗑️");
    } catch (err) {
      toast.error("Delete fail ho gaya!");
    } finally {
      setIsDeleting(false);
    }
  };

  const toggleSelect = (id, e) => {
    e.stopPropagation();
    setSelectedIds(prev => prev.includes(id) ? prev.filter(sid => sid !== id) : [...prev, id]);
  };

  const groupLeadsByDay = (data) => {
    const groups = {};
    data.forEach((lead) => {
      const date = lead.leadSentDate ? new Date(lead.leadSentDate) : new Date();
      const dayKey = date.toLocaleDateString('en-GB', {
        weekday: 'long',
        day: '2-digit',
        month: 'short',
        year: 'numeric'
      });
      if (!groups[dayKey]) groups[dayKey] = [];
      groups[dayKey].push(lead);
    });
    return groups;
  };

  const groupedLeads = groupLeadsByDay(leads);

  return (
    <div className="min-h-screen bg-[#F8FAFC] dark:bg-[#020617] p-8 font-sans">
      <div className="max-w-7xl mx-auto">

        {/* Header */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-10 gap-4">
          <div>
            <h1 className="text-4xl font-black dark:text-white flex items-center gap-3 tracking-tighter uppercase">
              <Clock className="text-blue-600" /> DAILY LEADS
            </h1>
            <p className="text-[10px] font-black text-slate-400 uppercase tracking-[0.3em] mt-2">Clean data sorted by day</p>
          </div>

          <div className="flex flex-wrap gap-3">
            {selectedIds.length > 0 && (
              <div className="flex gap-2 animate-in slide-in-from-right-4 duration-300">
                <button onClick={handleDownload} className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-6 py-2.5 rounded-2xl text-[10px] font-black uppercase tracking-widest shadow-lg shadow-blue-500/20 transition-all active:scale-95">
                  <Download size={14} /> Export ({selectedIds.length})
                </button>
                <button onClick={() => setShowDeleteModal(true)} className="flex items-center gap-2 bg-red-500 hover:bg-red-600 text-white px-6 py-2.5 rounded-2xl text-[10px] font-black uppercase tracking-widest transition-all active:scale-95">
                  <Trash2 size={14} /> Delete
                </button>
              </div>
            )}
            <select value={sortBy} onChange={(e) => setSortBy(e.target.value)} className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 dark:text-white px-4 py-2.5 rounded-2xl font-black text-[10px] uppercase tracking-widest outline-none shadow-sm cursor-pointer">
              <option value="leadSentDate">Sort: Newest First</option>
              <option value="name">Sort: Alphabetical</option>
            </select>
          </div>
        </div>

        {/* Day-wise Sections */}
        {loading ? (
          <div className="flex flex-col items-center justify-center py-20 gap-4">
            <Loader2 size={40} className="animate-spin text-blue-600" />
            <p className="text-[10px] font-black uppercase text-slate-400 tracking-widest">Loading Leads...</p>
          </div>
        ) : Object.keys(groupedLeads).length > 0 ? (
          Object.keys(groupedLeads).map((day) => (
            <div key={day} className="mb-12">
              {/* Day Header */}
              <div className="flex items-center gap-4 mb-6">
                <div className="bg-blue-600 text-white px-5 py-2 rounded-2xl flex items-center gap-2 shadow-xl shadow-blue-500/20">
                  <Calendar size={14} />
                  <span className="text-[10px] font-black uppercase tracking-widest">{day}</span>
                </div>
                <div className="h-[1px] bg-slate-200 dark:bg-slate-800 flex-grow"></div>
                <span className="text-[10px] font-black text-slate-400 uppercase">{groupedLeads[day].length} Leads</span>
              </div>

              {/* Table Container */}
              <div className="bg-white dark:bg-slate-900/50 rounded-[2.5rem] border border-slate-100 dark:border-slate-800 overflow-hidden shadow-sm transition-all hover:shadow-md backdrop-blur-sm">
                <table className="w-full text-left">
                  <thead>
                    <tr className="border-b border-slate-50 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-800/30">
                      <th className="p-6 w-16 text-center">#</th>
                      <th className="p-6 text-[10px] font-black uppercase tracking-widest text-slate-400">Prospect Info</th>
                      <th className="p-6 text-[10px] font-black uppercase tracking-widest text-slate-400">Company</th>
                      <th className="p-6 text-[10px] font-black uppercase tracking-widest text-slate-400 text-center">Contact</th>
                      <th className="p-6 text-[10px] font-black uppercase tracking-widest text-slate-400 text-center">Sent Date</th>
                      <th className="p-6 text-[10px] font-black uppercase tracking-widest text-slate-400 text-center">Source</th>
                      <th className="p-6 text-[10px] font-black uppercase tracking-widest text-slate-400 text-right">Action</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-50 dark:divide-slate-800">
                    {groupedLeads[day].map((lead) => (
                      <tr key={lead._id} className="group hover:bg-slate-50 dark:hover:bg-blue-600/5 transition-all cursor-pointer">
                        {/* Checkbox */}
                        <td className="p-6 text-center" onClick={(e) => toggleSelect(lead._id, e)}>
                          {selectedIds.includes(lead._id) ?
                            <CheckSquare className="text-blue-600 mx-auto" size={20} /> :
                            <Square className="text-slate-300 dark:text-slate-700 mx-auto" size={20} />
                          }
                        </td>

                        {/* Name & Email (Prospect Info) */}
                        <td className="p-6" onClick={() => setSelectedLead(lead)}>
                          <div className="flex items-center gap-3">
                            <div className="w-10 h-10 bg-blue-100 dark:bg-blue-900/30 text-blue-600 rounded-xl flex items-center justify-center font-black text-sm uppercase">
                              {lead.name.charAt(0)}
                            </div>
                            <div>
                              <div className="font-black text-slate-800 dark:text-slate-200 uppercase tracking-tight leading-none">{lead.name}</div>
                              <div className="text-[10px] text-blue-500 font-bold mt-1 uppercase tracking-tighter">
                                {lead.email}
                              </div>
                            </div>
                          </div>
                        </td>

                        {/* Company Name */}
                        <td className="p-6" onClick={() => setSelectedLead(lead)}>
                          <div className="text-[11px] font-black text-slate-700 dark:text-slate-300 uppercase italic">
                            {lead.companyName || "N/A"}
                          </div>
                        </td>

                        {/* Phone Number */}
                        <td className="p-6 text-center" onClick={() => setSelectedLead(lead)}>
                          <div className="flex flex-col items-center gap-1">
                            <div className="text-[10px] font-black text-slate-600 dark:text-slate-400">
                              <Phone size={10} className="inline mr-1 text-blue-500" />
                              {lead.phoneNumber || "No Contact"}
                            </div>
                          </div>
                        </td>

                        {/* Sent to you date */}
                        <td className="p-6 text-center" onClick={() => setSelectedLead(lead)}>
                          <div className="text-[10px] font-black text-slate-500 dark:text-slate-400 uppercase">
                            {formatDate(lead.leadSentDate)}
                          </div>
                        </td>

                        {/* Source */}
                        <td className="p-6 text-center" onClick={() => setSelectedLead(lead)}>
                          <span className="bg-slate-100 dark:bg-slate-800 px-3 py-1.5 rounded-lg text-[9px] font-black uppercase tracking-widest dark:text-slate-300 border border-transparent group-hover:border-blue-500/30">
                            {lead.leadGeneratorName}
                          </span>
                        </td>

                        {/* Action */}
                        <td className="p-6 text-right">
                          <button onClick={(e) => { e.stopPropagation(); setSelectedLead(lead) }} className="p-3 bg-slate-100 dark:bg-slate-800 rounded-2xl text-slate-600 dark:text-slate-400 hover:bg-blue-600 hover:text-white transition-all shadow-sm">
                            <ExternalLink size={16} />
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          ))
        ) : (
          <div className="text-center py-20 opacity-40">
            <User size={48} className="mx-auto mb-4" />
            <p className="font-black uppercase tracking-widest text-xs dark:text-white">No valid leads found</p>
          </div>
        )}

        {/* --- DELETE CONFIRMATION MODAL --- */}
        {showDeleteModal && (
          <div className="fixed inset-0 z-[1000] flex items-center justify-center p-6 bg-slate-950/80 backdrop-blur-md animate-in fade-in duration-300">
            <div className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 p-10 rounded-[3rem] shadow-2xl max-w-md w-full text-center relative overflow-hidden">
              <div className="w-20 h-20 bg-red-500/10 text-red-500 rounded-3xl flex items-center justify-center mx-auto mb-6 border border-red-500/20">
                <AlertTriangle size={40} />
              </div>

              <h3 className="text-2xl font-black text-slate-900 dark:text-white uppercase tracking-tighter">Confirm Bulk Delete</h3>
              <p className="text-slate-500 mt-3 font-bold text-sm leading-relaxed">
                Bhai, aap <span className="text-red-500">{selectedIds.length} leads</span> ko hamesha ke liye uda rahe ho.
              </p>

              <div className="flex flex-col gap-3 mt-10">
                <button
                  onClick={handleBulkDelete}
                  disabled={isDeleting}
                  className="w-full py-4 bg-red-600 hover:bg-red-500 text-white rounded-2xl font-black text-xs uppercase tracking-[0.2em] transition-all shadow-xl shadow-red-600/20 flex items-center justify-center gap-2"
                >
                  {isDeleting ? <Loader2 className="animate-spin" size={18} /> : "Yes, Delete Data"}
                </button>
                <button
                  onClick={() => setShowDeleteModal(false)}
                  className="w-full py-4 bg-transparent text-slate-400 hover:text-slate-900 dark:hover:text-white rounded-2xl font-black text-xs uppercase tracking-[0.2em] transition-all"
                >
                  Cancel
                </button>
              </div>
            </div>
          </div>
        )}

        {/* --- DETAIL MODAL --- */}
        {selectedLead && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm">
            <div className="bg-white dark:bg-slate-900 w-full max-w-2xl rounded-[2.5rem] shadow-2xl border border-white/20 overflow-hidden flex flex-col max-h-[90vh]">
              <div className="p-8 border-b border-slate-100 dark:border-slate-800 flex justify-between items-center bg-blue-600 text-white">
                <div className="flex items-center gap-4">
                  <div className="w-14 h-14 bg-white/20 rounded-2xl flex items-center justify-center font-black text-2xl uppercase">{selectedLead.name.charAt(0)}</div>
                  <div>
                    <h2 className="text-xl font-black uppercase tracking-tight">{selectedLead.name}</h2>
                    <p className="text-[10px] font-black uppercase tracking-[0.2em] opacity-70">{selectedLead.companyName || 'Lead Details'}</p>
                  </div>
                </div>
                <button onClick={() => setSelectedLead(null)} className="p-2 hover:bg-white/10 rounded-full transition-colors"><X size={24} /></button>
              </div>

              <div className="flex-1 overflow-y-auto p-8 custom-scrollbar">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-slate-800 dark:text-white">
                  <DetailItem icon={<ListOrdered />} label="SNo" value={selectedLead.sNo} />
                  <DetailItem icon={<Mail />} label="Email" value={selectedLead.email} />
                  <DetailItem icon={<Phone />} label="Phone" value={selectedLead.phoneNumber} />
                  <DetailItem icon={<Globe />} label="Website" value={selectedLead.website} isLink />
                  <DetailItem icon={<Tag />} label="Source" value={selectedLead.leadGeneratorName} />
                  <DetailItem icon={<MapPin />} label="Address" value={selectedLead.address || selectedLead.location} />
                </div>
                <div className="mt-10 grid grid-cols-2 gap-4">
                  <div className="p-5 bg-slate-50 dark:bg-slate-800/50 rounded-2xl border border-slate-100 dark:border-slate-800">
                    <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest mb-1">Sent to You</p>
                    <p className="font-black text-slate-800 dark:text-white text-lg">{formatDate(selectedLead.leadSentDate)}</p>
                  </div>
                  <div className="p-5 bg-slate-50 dark:bg-slate-800/50 rounded-2xl border border-slate-100 dark:border-slate-800">
                    <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest mb-1">Response Date</p>
                    <p className="font-black text-slate-800 dark:text-white text-lg">{formatDate(selectedLead.leadResponseDate) || 'Pending'}</p>
                  </div>
                </div>
                <div className="mt-8 p-6 bg-blue-50 dark:bg-blue-900/10 rounded-3xl border border-blue-100 dark:border-blue-900/20">
                  <h4 className="text-[10px] font-black text-blue-500 uppercase tracking-widest mb-3 flex items-center gap-2"><MessageCircle size={14} /> Response to Email</h4>
                  <p className="text-slate-700 dark:text-slate-300 italic font-bold leading-relaxed">{selectedLead.response || "N/A"}</p>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      <style dangerouslySetInnerHTML={{
        __html: `
        .custom-scrollbar::-webkit-scrollbar { width: 4px; }
        .custom-scrollbar::-webkit-scrollbar-thumb { background: #cbd5e1; border-radius: 10px; }
      `}} />
    </div>
  );
};

const DetailItem = ({ icon, label, value, isLink }) => (
  <div className="space-y-1">
    <div className="flex items-center gap-2 text-slate-400">
      {React.cloneElement(icon, { size: 12 })}
      <span className="text-[9px] font-black uppercase tracking-widest">{label}</span>
    </div>
    {isLink && value ? (
      <a href={value.startsWith('http') ? value : `https://${value}`} target="_blank" rel="noreferrer" className="text-blue-600 font-black hover:underline block truncate text-sm uppercase">{value}</a>
    ) : (
      <p className="text-slate-800 dark:text-slate-100 font-black truncate text-sm uppercase tracking-tight">{value || 'N/A'}</p>
    )}
  </div>
);

export default RecentLeads;