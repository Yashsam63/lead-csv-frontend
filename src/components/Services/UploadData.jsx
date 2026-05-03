import React, { useState } from 'react';
import axios from 'axios';
import { 
  Upload, Cloud, CheckCircle2, 
  AlertCircle, Trash2, FileSpreadsheet, Files 
} from 'lucide-react';

const UploadData = () => {
    // Changed state to an array for multiple files
    const [files, setFiles] = useState([]);
    const [isDragging, setIsDragging] = useState(false);
    const [uploadStatus, setUploadStatus] = useState('idle'); 
    const [message, setMessage] = useState("");

    const validateAndAddFiles = (selectedFiles) => {
        if (!selectedFiles || selectedFiles.length === 0) return;

        const newFiles = Array.from(selectedFiles).filter(file => {
            const fileName = file.name.toLowerCase();
            const isValid = fileName.endsWith('.csv') || fileName.endsWith('.xlsx') || fileName.endsWith('.xls');
            
            if (!isValid) {
                alert(`${file.name} invalid hai! Sirf CSV ya Excel chalegi.`);
            }
            return isValid;
        });

        // Merge new valid files with existing ones (avoiding duplicates by name)
        setFiles(prev => {
            const existingNames = new Set(prev.map(f => f.name));
            const uniqueNewFiles = newFiles.filter(f => !existingNames.has(f.name));
            return [...prev, ...uniqueNewFiles];
        });
        
        setUploadStatus('idle');
        setMessage("");
    };

    const removeFile = (fileName) => {
        setFiles(prev => prev.filter(f => f.name !== fileName));
    };

    const handleUpload = async () => {
        if (files.length === 0) return;

        setUploadStatus('uploading');
        const formData = new FormData();
        
        // Append all files to the same key 'files' (or 'file' depending on backend)
        files.forEach((file) => {
            formData.append('files', file); 
        });
        
        try {
            // Updated endpoint to reflect multiple files if needed
            const response = await axios.post(`${import.meta.env.VITE_BACKEND_URL}/upload`, formData);

            setUploadStatus('success');
            setMessage(`${response.data.count || files.length} files sync ho gayi hain!`);
            setFiles([]); // Clear list on success

            setTimeout(() => {
                setUploadStatus('idle');
                setMessage("");
            }, 4000);
        } catch (err) {
            console.error(err);
            setUploadStatus('error');
            setMessage(err.response?.data?.error || "Upload failed!");
            setTimeout(() => setUploadStatus('idle'), 4000);
        }
    };

    return (
        <div className="min-h-screen bg-[#F8FAFC] dark:bg-[#020617] p-6 md:p-12 transition-colors duration-300">
            <div className="max-w-4xl mx-auto">
                
                {/* Header */}
                <div className="mb-10">
                    <div className="flex items-center gap-3 mb-2">
                        <div className="p-2 bg-blue-600 rounded-lg text-white">
                            <Files size={20} />
                        </div>
                        <h1 className="text-4xl font-black text-slate-900 dark:text-white tracking-tighter">
                            Bulk <span className="text-blue-600">Ingestion</span>
                        </h1>
                    </div>
                    <p className="text-slate-500 dark:text-slate-400 font-medium">
                        Multiple Excel ya CSV files ek saath upload karein.
                    </p>
                </div>

                <div className="grid grid-cols-1 gap-8">
                    <div className="bg-white dark:bg-slate-900 rounded-[2.5rem] shadow-2xl border border-slate-100 dark:border-slate-800 p-8 md:p-12 relative overflow-hidden">
                        
                        {uploadStatus === 'success' && (
                            <div className="absolute inset-0 bg-green-500/10 backdrop-blur-[2px] z-20 flex flex-col items-center justify-center animate-in fade-in duration-500">
                                <div className="bg-white dark:bg-slate-900 p-6 rounded-full shadow-2xl mb-4">
                                    <CheckCircle2 size={48} className="text-green-500 animate-bounce" />
                                </div>
                                <h3 className="text-2xl font-black text-green-600">Success!</h3>
                                <p className="text-green-700/70 font-bold">{message}</p>
                            </div>
                        )}

                        <div className="relative z-10">
                            {/* Drop Zone */}
                            <label 
                                className={`
                                    relative flex flex-col items-center justify-center w-full h-48 
                                    border-4 border-dashed rounded-[3rem] transition-all cursor-pointer group
                                    ${isDragging ? 'border-blue-500 bg-blue-50/50' : 'border-slate-100 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-800/30 hover:border-blue-400'}
                                `}
                                onDragOver={(e) => { e.preventDefault(); setIsDragging(true); }}
                                onDragLeave={() => setIsDragging(false)}
                                onDrop={(e) => {
                                    e.preventDefault();
                                    setIsDragging(false);
                                    validateAndAddFiles(e.dataTransfer.files);
                                }}
                            >
                                <div className="flex flex-col items-center text-center">
                                    <Cloud size={32} className="text-blue-600 mb-2 group-hover:scale-110 transition-transform" />
                                    <h3 className="text-lg font-black text-slate-900 dark:text-white">Drop multiple files</h3>
                                    <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">or click to browse</p>
                                </div>
                                <input 
                                    type="file" 
                                    multiple // CRITICAL: Allows multiple selection
                                    className="hidden" 
                                    onChange={(e) => validateAndAddFiles(e.target.files)} 
                                    accept=".csv, .xlsx, .xls" 
                                />
                            </label>

                            {/* File List Preview */}
                            {files.length > 0 && (
                                <div className="mt-8 space-y-3 max-h-60 overflow-y-auto pr-2 custom-scrollbar">
                                    {files.map((f, idx) => (
                                        <div key={idx} className="flex items-center justify-between p-4 bg-slate-50 dark:bg-slate-800/50 rounded-2xl border border-slate-100 dark:border-slate-800 animate-in slide-in-from-bottom-2">
                                            <div className="flex items-center gap-3">
                                                <FileSpreadsheet className="text-blue-600" size={20} />
                                                <div>
                                                    <p className="text-sm font-bold text-slate-900 dark:text-white truncate max-w-[200px]">{f.name}</p>
                                                    <p className="text-[10px] font-black text-slate-400 uppercase">{(f.size / 1024).toFixed(1)} KB</p>
                                                </div>
                                            </div>
                                            <button onClick={() => removeFile(f.name)} className="text-slate-400 hover:text-red-500 transition-colors">
                                                <Trash2 size={18} />
                                            </button>
                                        </div>
                                    ))}
                                </div>
                            )}

                            {/* Action Area */}
                            <div className="mt-10 flex flex-col md:flex-row items-center justify-between gap-6 border-t border-slate-100 dark:border-slate-800 pt-8">
                                <div className="flex items-center gap-4">
                                    {uploadStatus === 'uploading' && (
                                        <div className="flex items-center gap-3">
                                            <div className="w-5 h-5 border-3 border-blue-600 border-t-transparent rounded-full animate-spin"></div>
                                            <span className="text-blue-600 font-black text-sm uppercase tracking-widest">Uploading {files.length} Files...</span>
                                        </div>
                                    )}
                                    {uploadStatus === 'error' && (
                                        <div className="flex items-center gap-2 text-red-500 font-bold text-sm">
                                            <AlertCircle size={18} /> {message}
                                        </div>
                                    )}
                                </div>

                                <button 
                                    onClick={handleUpload}
                                    disabled={files.length === 0 || uploadStatus === 'uploading'}
                                    className={`
                                        w-full md:w-auto px-10 py-4 rounded-2xl font-black tracking-widest text-xs transition-all
                                        ${files.length === 0 ? 'bg-slate-100 dark:bg-slate-800 text-slate-400 cursor-not-allowed' : 'bg-slate-900 dark:bg-blue-600 text-white hover:scale-105 active:scale-95 shadow-xl shadow-blue-500/20'}
                                    `}
                                >
                                    {uploadStatus === 'uploading' ? 'UPLOADING...' : `SYNC ${files.length} FILES`}
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default UploadData;