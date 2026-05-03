import React, { useState } from 'react';
import axios from 'axios';
import { 
  Upload, Cloud, CheckCircle2, AlertTriangle, 
  AlertCircle, Trash2, FileSpreadsheet, Files, X 
} from 'lucide-react';

const UploadData = () => {
    const [files, setFiles] = useState([]);
    const [isDragging, setIsDragging] = useState(false);
    const [uploadStatus, setUploadStatus] = useState('idle'); 
    const [message, setMessage] = useState("");
    
    // Modal state for duplicates
    const [showWarning, setShowWarning] = useState(false);
    const [pendingFiles, setPendingFiles] = useState([]);

    const validateAndAddFiles = async (selectedFiles) => {
        if (!selectedFiles || selectedFiles.length === 0) return;

        const incomingFiles = Array.from(selectedFiles);
        const validNewFiles = [];
        const filesToConfirm = [];

        for (const file of incomingFiles) {
            const fileExt = file.name.toLowerCase();
            const isValid = fileExt.endsWith('.csv') || fileExt.endsWith('.xlsx') || fileExt.endsWith('.xls');
            
            if (!isValid) {
                alert(`${file.name} invalid hai!`);
                continue;
            }

            // Backend se check karo ki ye file name database mein hai ya nahi
            try {
                const res = await axios.post(`${import.meta.env.VITE_BACKEND_URL}/check-file`, { fileName: file.name });
                if (res.data.exists) {
                    filesToConfirm.push(file);
                } else {
                    validNewFiles.push(file);
                }
            } catch (err) {
                validNewFiles.push(file); // Fallback to normal if check fails
            }
        }

        // Agar purani files mili toh warning dikhao
        if (filesToConfirm.length > 0) {
            setPendingFiles(filesToConfirm);
            setShowWarning(true);
        }

        // Unique files ko turant add kardo
        if (validNewFiles.length > 0) {
            setFiles(prev => {
                const existingNames = new Set(prev.map(f => f.name));
                const unique = validNewFiles.filter(f => !existingNames.has(f.name));
                return [...prev, ...unique];
            });
        }
    };

    const confirmDuplicateUpload = () => {
        setFiles(prev => {
            const existingNames = new Set(prev.map(f => f.name));
            const unique = pendingFiles.filter(f => !existingNames.has(f.name));
            return [...prev, ...unique];
        });
        setShowWarning(false);
        setPendingFiles([]);
    };

    const handleUpload = async () => {
        if (files.length === 0) return;
        setUploadStatus('uploading');
        const formData = new FormData();
        files.forEach(file => formData.append('files', file));
        
        try {
            const response = await axios.post(`${import.meta.env.VITE_BACKEND_URL}/upload`, formData);
            setUploadStatus('success');
            setMessage(`${response.data.totalRecords} records sync ho gaye!`);
            setFiles([]);
            setTimeout(() => setUploadStatus('idle'), 4000);
        } catch (err) {
            setUploadStatus('error');
            setMessage(err.response?.data?.error || "Upload failed!");
            setTimeout(() => setUploadStatus('idle'), 4000);
        }
    };

    return (
        <div className="min-h-screen bg-[#F8FAFC] dark:bg-[#020617] p-6 md:p-12 transition-colors duration-300 font-sans">
            <div className="max-w-4xl mx-auto">
                
                {/* Header */}
                <div className="mb-10">
                    <div className="flex items-center gap-3 mb-2">
                        <div className="p-2 bg-blue-600 rounded-lg text-white"><Files size={20} /></div>
                        <h1 className="text-4xl font-black text-slate-900 dark:text-white tracking-tighter">
                            Bulk <span className="text-blue-600">Ingestion</span>
                        </h1>
                    </div>
                    <p className="text-slate-500 dark:text-slate-400 font-medium">Database mein data push karein. Duplicate files update ho jayengi.</p>
                </div>

                <div className="bg-white dark:bg-slate-900 rounded-[2.5rem] shadow-2xl border border-slate-100 dark:border-slate-800 p-8 md:p-12 relative">
                    
                    {/* Success Overlay */}
                    {uploadStatus === 'success' && (
                        <div className="absolute inset-0 bg-green-500/10 backdrop-blur-md z-40 flex flex-col items-center justify-center rounded-[2.5rem]">
                            <CheckCircle2 size={64} className="text-green-500 mb-4 animate-bounce" />
                            <h3 className="text-2xl font-black text-green-600">Sync Complete!</h3>
                            <p className="font-bold text-green-700/70">{message}</p>
                        </div>
                    )}

                    {/* Warning Modal */}
                    {showWarning && (
                        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm">
                            <div className="bg-white dark:bg-slate-900 w-full max-w-md p-8 rounded-[2rem] shadow-2xl border border-orange-200 dark:border-orange-900/30">
                                <div className="flex justify-between items-start mb-6">
                                    <div className="p-3 bg-orange-100 dark:bg-orange-900/30 rounded-2xl text-orange-600">
                                        <AlertTriangle size={28} />
                                    </div>
                                    <button onClick={() => setShowWarning(false)} className="text-slate-400 hover:text-slate-600"><X /></button>
                                </div>
                                <h3 className="text-xl font-black text-slate-900 dark:text-white mb-2">File Already Exists!</h3>
                                <p className="text-slate-500 dark:text-slate-400 text-sm mb-6 font-medium">
                                    Database mein <span className="text-orange-600 font-bold">{pendingFiles.map(f => f.name).join(', ')}</span> pehle se hai. 
                                    Still upload karne par purana data <span className="text-slate-900 dark:text-white font-bold">overwrite/update</span> ho jayega.
                                </p>
                                <div className="flex gap-3">
                                    <button onClick={confirmDuplicateUpload} className="flex-1 py-3 bg-orange-600 text-white rounded-xl font-bold text-sm hover:bg-orange-700 transition-all">Update Data</button>
                                    <button onClick={() => setShowWarning(false)} className="flex-1 py-3 bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 rounded-xl font-bold text-sm">Cancel</button>
                                </div>
                            </div>
                        </div>
                    )}

                    <div className="relative z-10">
                        {/* Drop Zone */}
                        <label 
                            className={`relative flex flex-col items-center justify-center w-full h-56 border-4 border-dashed rounded-[3rem] transition-all cursor-pointer 
                            ${isDragging ? 'border-blue-500 bg-blue-50/50' : 'border-slate-100 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-800/30 hover:border-blue-400'}`}
                            onDragOver={(e) => { e.preventDefault(); setIsDragging(true); }}
                            onDragLeave={() => setIsDragging(false)}
                            onDrop={(e) => { e.preventDefault(); setIsDragging(false); validateAndAddFiles(e.dataTransfer.files); }}
                        >
                            <Cloud size={40} className="text-blue-600 mb-3" />
                            <h3 className="text-lg font-black text-slate-900 dark:text-white">Select Lead Files</h3>
                            <p className="text-xs font-bold text-slate-400 uppercase tracking-tighter mt-1">CSV, XLSX supported</p>
                            <input type="file" multiple className="hidden" onChange={(e) => validateAndAddFiles(e.target.files)} accept=".csv, .xlsx, .xls" />
                        </label>

                        {/* File Preview */}
                        {files.length > 0 && (
                            <div className="mt-8 space-y-3">
                                <h4 className="text-xs font-black text-slate-400 uppercase ml-2 tracking-widest">Queue ({files.length})</h4>
                                <div className="max-h-52 overflow-y-auto pr-2 space-y-2 custom-scrollbar">
                                    {files.map((f, idx) => (
                                        <div key={idx} className="flex items-center justify-between p-4 bg-slate-50 dark:bg-slate-800/50 rounded-2xl border border-slate-100 dark:border-slate-800 animate-in slide-in-from-bottom-2">
                                            <div className="flex items-center gap-3">
                                                <FileSpreadsheet className="text-blue-600" size={20} />
                                                <span className="text-sm font-bold text-slate-900 dark:text-white truncate max-w-[250px]">{f.name}</span>
                                            </div>
                                            <button onClick={() => setFiles(prev => prev.filter(file => file.name !== f.name))} className="text-slate-400 hover:text-red-500"><Trash2 size={18} /></button>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        )}

                        {/* Action Area */}
                        <div className="mt-10 pt-8 border-t border-slate-100 dark:border-slate-800 flex flex-col md:flex-row items-center justify-between gap-4">
                            <div className="text-sm">
                                {uploadStatus === 'uploading' && <span className="text-blue-600 font-black animate-pulse uppercase tracking-widest">Processing Data...</span>}
                                {uploadStatus === 'error' && <span className="text-red-500 font-bold flex items-center gap-1"><AlertCircle size={16}/> {message}</span>}
                            </div>
                            <button 
                                onClick={handleUpload}
                                disabled={files.length === 0 || uploadStatus === 'uploading'}
                                className={`w-full md:w-auto px-12 py-4 rounded-2xl font-black text-xs tracking-widest transition-all 
                                ${files.length === 0 ? 'bg-slate-100 text-slate-400 cursor-not-allowed' : 'bg-slate-900 dark:bg-blue-600 text-white hover:scale-105 active:scale-95 shadow-xl shadow-blue-500/20'}`}
                            >
                                {uploadStatus === 'uploading' ? 'WORKING...' : `PUSH ${files.length} FILES`}
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default UploadData;