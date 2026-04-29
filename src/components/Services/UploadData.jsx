import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import axios from 'axios';
import { 
  Upload, Cloud, FileText, CheckCircle2, 
  AlertCircle, X, Search, Trash2, FileSpreadsheet 
} from 'lucide-react';

const UploadData = () => {
    const [searchParams, setSearchParams] = useSearchParams();
    const queryFromUrl = searchParams.get("query") || "";

    const [file, setFile] = useState(null);
    const [isDragging, setIsDragging] = useState(false);
    const [uploadStatus, setUploadStatus] = useState('idle'); // idle, uploading, success, error

    const handleFileChange = (e) => {
        const selectedFile = e.target.files[0];
        validateAndSetFile(selectedFile);
    };

    const validateAndSetFile = (selectedFile) => {
        if (selectedFile && selectedFile.name.endsWith('.csv')) {
            setFile(selectedFile);
            setUploadStatus('idle');
        } else {
            alert("Please upload a valid CSV file");
        }
    };

    const handleUpload = async () => {
        if (!file) return;
        setUploadStatus('uploading');
        const formData = new FormData();
        formData.append('file', file);
        
        try {
            // Simulated delay for better UX feel (Optional)
            await axios.post(`${import.meta.env.VITE_BACKEND_URL}/upload`, formData);
            setUploadStatus('success');
            setFile(null);
            setTimeout(() => setUploadStatus('idle'), 4000);
        } catch (err) {
            setUploadStatus('error');
            setTimeout(() => setUploadStatus('idle'), 4000);
        }
    };

    return (
        <div className="min-h-screen bg-[#F8FAFC] dark:bg-[#020617] p-6 md:p-12 transition-colors duration-300">
            <div className="max-w-4xl mx-auto">
                
                {/* Header Section */}
                <div className="mb-10">
                    <div className="flex items-center gap-3 mb-2">
                        <div className="p-2 bg-blue-600 rounded-lg text-white">
                            <Upload size={20} />
                        </div>
                        <h1 className="text-4xl font-black text-slate-900 dark:text-white tracking-tighter">
                            Data <span className="text-blue-600">Ingestion</span>
                        </h1>
                    </div>
                    <p className="text-slate-500 dark:text-slate-400 font-medium">
                        Sync your local CSV records with the central intelligence database.
                    </p>
                </div>

                <div className="grid grid-cols-1 gap-8">
                    
                    {/* Upload Card */}
                    <div className="bg-white dark:bg-slate-900 rounded-[2.5rem] shadow-2xl shadow-slate-200/50 dark:shadow-none border border-slate-100 dark:border-slate-800 p-8 md:p-12 relative overflow-hidden">
                        
                        {/* Status Overlays */}
                        {uploadStatus === 'success' && (
                            <div className="absolute inset-0 bg-green-500/10 backdrop-blur-[2px] z-20 flex flex-col items-center justify-center animate-in fade-in duration-500">
                                <div className="bg-white dark:bg-slate-900 p-6 rounded-full shadow-2xl mb-4">
                                    <CheckCircle2 size={48} className="text-green-500 animate-bounce" />
                                </div>
                                <h3 className="text-2xl font-black text-green-600">Success!</h3>
                                <p className="text-green-700/70 font-bold">Your database is now up to date.</p>
                            </div>
                        )}

                        <div className="relative z-10">
                            {/* Drop Zone */}
                            {!file ? (
                                <label 
                                    className={`
                                        relative flex flex-col items-center justify-center w-full h-72 
                                        border-4 border-dashed rounded-[3rem] transition-all cursor-pointer group
                                        ${isDragging ? 'border-blue-500 bg-blue-50/50' : 'border-slate-100 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-800/30 hover:bg-white dark:hover:bg-slate-800/50 hover:border-blue-400'}
                                    `}
                                    onDragOver={(e) => { e.preventDefault(); setIsDragging(true); }}
                                    onDragLeave={() => setIsDragging(false)}
                                    onDrop={(e) => {
                                        e.preventDefault();
                                        setIsDragging(false);
                                        validateAndSetFile(e.dataTransfer.files[0]);
                                    }}
                                >
                                    <div className="flex flex-col items-center justify-center text-center px-6">
                                        <div className="p-5 bg-white dark:bg-slate-900 shadow-xl rounded-2xl mb-5 text-blue-600 group-hover:scale-110 transition-transform">
                                            <Cloud size={40} />
                                        </div>
                                        <h3 className="mb-2 text-xl font-black text-slate-900 dark:text-white">
                                            Drop your CSV here
                                        </h3>
                                        <p className="text-sm font-bold text-slate-400 uppercase tracking-[0.2em]">
                                            or click to browse files
                                        </p>
                                    </div>
                                    <input type="file" className="hidden" onChange={handleFileChange} accept=".csv" />
                                </label>
                            ) : (
                                /* Selected File Preview */
                                <div className="w-full h-72 border-4 border-blue-500/20 bg-blue-50/10 dark:bg-blue-500/5 rounded-[3rem] flex flex-col items-center justify-center p-8 animate-in zoom-in-95">
                                    <div className="p-4 bg-blue-600 text-white rounded-2xl mb-4">
                                        <FileSpreadsheet size={40} />
                                    </div>
                                    <h3 className="text-lg font-black text-slate-900 dark:text-white truncate max-w-xs">
                                        {file.name}
                                    </h3>
                                    <p className="text-xs font-black text-blue-600 uppercase mt-1">
                                        {(file.size / 1024).toFixed(2)} KB • CSV Document
                                    </p>
                                    <button 
                                        onClick={() => setFile(null)}
                                        className="mt-6 flex items-center gap-2 text-red-500 hover:text-red-700 font-bold text-xs uppercase tracking-widest transition-colors"
                                    >
                                        <Trash2 size={14} /> Remove File
                                    </button>
                                </div>
                            )}

                            {/* Action Area */}
                            <div className="mt-10 flex flex-col md:flex-row items-center justify-between gap-6">
                                <div className="flex items-center gap-4">
                                    {uploadStatus === 'uploading' && (
                                        <div className="flex items-center gap-3">
                                            <div className="w-5 h-5 border-3 border-blue-600 border-t-transparent rounded-full animate-spin"></div>
                                            <span className="text-blue-600 font-black text-sm uppercase tracking-widest">Encrypting & Syncing...</span>
                                        </div>
                                    )}
                                    {uploadStatus === 'error' && (
                                        <div className="flex items-center gap-2 text-red-500 bg-red-50 dark:bg-red-500/10 px-4 py-2 rounded-xl font-bold text-sm">
                                            <AlertCircle size={18} /> Network Error. Retry?
                                        </div>
                                    )}
                                </div>

                                <button 
                                    onClick={handleUpload}
                                    disabled={!file || uploadStatus === 'uploading'}
                                    className={`
                                        w-full md:w-auto px-12 py-5 rounded-2xl font-black tracking-[0.2em] text-xs transition-all shadow-2xl
                                        ${!file ? 'bg-slate-100 dark:bg-slate-800 text-slate-400 cursor-not-allowed shadow-none' : 'bg-slate-900 dark:bg-blue-600 text-white hover:scale-105 active:scale-95 shadow-blue-500/20'}
                                    `}
                                >
                                    {uploadStatus === 'uploading' ? 'PROCESSING...' : 'INITIALIZE SYNC'}
                                </button>
                            </div>
                        </div>
                    </div>

                    {/* Helper Info */}
                    <div className="flex items-start gap-4 p-6 bg-blue-50/50 dark:bg-blue-900/10 rounded-[2rem] border border-blue-100/50 dark:border-blue-800">
                        <div className="p-2 bg-blue-100 dark:bg-blue-800 rounded-lg text-blue-600 dark:text-blue-400">
                            <AlertCircle size={20} />
                        </div>
                        <div className="space-y-1">
                            <p className="text-sm font-black text-slate-800 dark:text-slate-200 uppercase tracking-tight">Format Requirement</p>
                            <p className="text-xs text-slate-500 dark:text-slate-400 font-medium">
                                Ensure your CSV contains headers matching the database schema (e.g., Name, Email, Response) for a seamless transition.
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default UploadData;