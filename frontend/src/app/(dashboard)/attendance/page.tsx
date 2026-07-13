"use client";

import React, { useState, useRef, useEffect } from 'react';
import { useRole } from "../../context/RoleContext";

type DetectedFace = {
  bbox: [number, number, number, number]; // x, y, width, height
  student_id: string;
  name: string;
  confidence: number;
  distance: number;
};

type ProcessResult = {
  detected: DetectedFace[];
  unknown_count: number;
};

export default function AttendancePage() {
  const { role } = useRole();
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [status, setStatus] = useState<'idle' | 'uploading' | 'processed' | 'confirming' | 'success' | 'error'>('idle');
  const [results, setResults] = useState<ProcessResult | null>(null);
  const [courseName, setCourseName] = useState('');
  const [message, setMessage] = useState('');
  const [imageScale, setImageScale] = useState({ x: 1, y: 1 });
  const imageRef = useRef<HTMLImageElement>(null);
  const updateScale = () => {
    if (imageRef.current) {
      const { naturalWidth, naturalHeight, clientWidth, clientHeight } = imageRef.current;
      if (naturalWidth && naturalHeight) {
        setImageScale({
          x: clientWidth / naturalWidth,
          y: clientHeight / naturalHeight,
        });
      }
    }
  };

  // Recalculate scale if window resizes
  useEffect(() => {
    window.addEventListener('resize', updateScale);
    return () => window.removeEventListener('resize', updateScale);
  }, []);

  if (role !== "lecturer") {
    return (
      <div className="min-h-screen p-8 md:p-12 flex flex-col items-center justify-center text-center">
        <div className="w-16 h-16 rounded-full bg-rose-50 border border-rose-200 flex items-center justify-center mb-4 text-rose-600">
          <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" /></svg>
        </div>
        <h2 className="text-xl font-bold text-slate-800 mb-2">Access Denied</h2>
        <p className="text-slate-500 max-w-sm mb-6">You must be logged in as a Lecturer to capture attendance and process classroom scans.</p>
        <button
          onClick={() => window.location.href = "/dashboard"}
          className="px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg text-sm font-semibold transition-colors"
        >
          Go to Dashboard
        </button>
      </div>
    );
  }

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      setSelectedFile(file);
      setPreviewUrl(URL.createObjectURL(file));
      setResults(null);
      setStatus('idle');
      setMessage('');
    }
  };

  const handleProcessImage = async () => {
    if (!selectedFile) return;

    setStatus('uploading');
    setMessage('');
    
    const formData = new FormData();
    formData.append('file', selectedFile);

    try {
      const response = await fetch('/api/v1/process-class-photo', {
        method: 'POST',
        body: formData,
      });

      if (!response.ok) {
        throw new Error('Failed to process image');
      }

      const responseData = await response.json();
      setResults(responseData.result);
      setStatus('processed');
    } catch (error) {
      setStatus('error');
      setMessage(error instanceof Error ? error.message : 'An error occurred while processing');
    }
  };

  const handleConfirmAttendance = async () => {
    if (!results || results.detected.length === 0) return;

    setStatus('confirming');
    setMessage('');

    if (!courseName) {
      setStatus('error');
      setMessage('Please enter a course name');
      return;
    }

    const studentIds = results.detected.map(d => d.student_id);

    try {
      const response = await fetch('/api/v1/confirm-attendance', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ student_ids: studentIds, course_name: courseName }),
      });

      if (!response.ok) {
        throw new Error('Failed to confirm attendance');
      }

      setStatus('success');
      setMessage('Attendance confirmed successfully!');
    } catch (error) {
      setStatus('error');
      setMessage(error instanceof Error ? error.message : 'An error occurred while confirming attendance');
    }
  };

  return (
    <div className="min-h-screen flex flex-col md:flex-row bg-slate-50 text-slate-900">
      {/* Main Content Area */}
      <div className="flex-1 p-6 md:p-10 flex flex-col items-center overflow-y-auto">
        <div className="w-full max-w-4xl">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-8 gap-4">
            <div>
              <h1 className="text-3xl font-bold text-slate-900 mb-2 tracking-tight">Class Attendance</h1>
              <p className="text-slate-600">Upload a class photo to automatically take attendance.</p>
            </div>
            
            {status === 'processed' && results && (
              <div className="flex gap-3 items-center w-full md:w-auto">
                <input
                  type="text"
                  value={courseName}
                  onChange={(e) => setCourseName(e.target.value)}
                  placeholder="Course Name (e.g. CS101)"
                  className="px-4 py-2.5 bg-white border border-slate-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-all outline-none text-slate-900 placeholder-slate-400 w-full md:w-48"
                />
                <button
                  onClick={handleConfirmAttendance}
                  disabled={!courseName}
                  className="px-6 py-2.5 bg-indigo-600 hover:bg-indigo-700 disabled:bg-indigo-400 text-white font-medium rounded-lg shadow-sm transition-all flex items-center gap-2 shrink-0"
                >
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path></svg>
                  Confirm
                </button>
              </div>
            )}
          </div>

          <div className="bg-white border border-slate-200 rounded-2xl p-6 min-h-[400px] flex flex-col items-center justify-center relative overflow-hidden shadow-sm">
            {!previewUrl ? (
              <div className="text-center w-full max-w-md relative z-10">
                <div className="relative group cursor-pointer">
                  <div className="w-full px-4 py-16 border-2 border-dashed border-slate-300 rounded-xl hover:border-indigo-400 transition-all duration-300 flex flex-col items-center justify-center bg-slate-50 group-hover:bg-indigo-50/50">
                    <div className="bg-white p-4 rounded-full mb-4 shadow-sm border border-slate-200 group-hover:border-indigo-200 group-hover:scale-110 transition-all duration-300">
                      <svg className="w-8 h-8 text-slate-400 group-hover:text-indigo-500 transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12"></path></svg>
                    </div>
                    <h3 className="text-lg font-medium text-slate-700 group-hover:text-indigo-700 transition-colors">Upload Class Photo</h3>
                    <p className="text-sm text-slate-500 mt-2">Click or drag and drop to upload</p>
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handleFileChange}
                      className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                    />
                  </div>
                </div>
              </div>
            ) : (
              <div className="w-full flex flex-col items-center gap-8 relative z-10">
                <div className="relative inline-block max-w-full">
                  <img
                    ref={imageRef}
                    src={previewUrl}
                    alt="Class Preview"
                    className="max-w-full h-auto max-h-[50vh] object-contain rounded-lg border border-slate-200 shadow-sm"
                    onLoad={updateScale}
                  />
                  
                  {results?.detected.map((face, idx) => (
                    <div
                      key={idx}
                      className="absolute group transition-all duration-300 ease-in-out hover:z-10 cursor-crosshair"
                      style={{
                        left: face.bbox[0] * imageScale.x,
                        top: face.bbox[1] * imageScale.y,
                        width: face.bbox[2] * imageScale.x,
                        height: face.bbox[3] * imageScale.y,
                        border: '2px solid #10b981',
                        backgroundColor: 'rgba(16, 185, 129, 0.1)',
                        borderRadius: '4px'
                      }}
                    >
                      <div className="absolute -top-8 left-1/2 -translate-x-1/2 bg-emerald-600 text-white text-xs font-semibold px-2 py-1 rounded shadow-md whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity flex items-center gap-1 pointer-events-none">
                        <span>{face.name}</span>
                        <span className="bg-emerald-800/50 px-1 py-0.5 rounded text-[10px]">{(face.confidence * 100).toFixed(0)}%</span>
                        {/* Down arrow triangle */}
                        <div className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-0 h-0 border-l-[4px] border-r-[4px] border-t-[4px] border-transparent border-t-emerald-600"></div>
                      </div>
                    </div>
                  ))}
                </div>

                {status === 'idle' && (
                  <button
                    onClick={handleProcessImage}
                    className="px-8 py-3 bg-emerald-600 hover:bg-emerald-700 text-white font-medium rounded-lg shadow-sm transition-all flex items-center gap-2"
                  >
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path></svg>
                    Process Photo
                  </button>
                )}
                
                {status === 'uploading' && (
                  <div className="flex items-center gap-3 text-emerald-700 bg-emerald-50 px-6 py-3 rounded-full border border-emerald-200">
                    <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none"></circle>
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                    <span className="font-medium text-sm">Analyzing faces...</span>
                  </div>
                )}
                
                {status === 'confirming' && (
                  <div className="flex items-center gap-3 text-indigo-700 bg-indigo-50 px-6 py-3 rounded-full border border-indigo-200">
                    <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none"></circle>
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                    <span className="font-medium text-sm">Confirming attendance...</span>
                  </div>
                )}

                {message && status !== 'idle' && status !== 'uploading' && status !== 'confirming' && (
                  <div className={`px-4 py-3 rounded-lg flex items-center gap-3 w-full max-w-md ${
                    status === 'error' ? 'bg-rose-50 text-rose-700 border border-rose-200' : 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                  }`}>
                    {status === 'error' ? (
                      <svg className="w-5 h-5 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                    ) : (
                      <svg className="w-5 h-5 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                    )}
                    <span className="font-medium text-sm">{message}</span>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Sidebar for Results */}
      <div className="w-full md:w-80 lg:w-96 bg-white border-t md:border-t-0 md:border-l border-slate-200 p-6 flex flex-col h-auto md:h-screen sticky top-0 overflow-y-auto">
        <h2 className="text-lg font-bold text-slate-900 mb-6 flex items-center gap-2">
          <svg className="w-5 h-5 text-indigo-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"></path></svg>
          Detection Results
        </h2>
        
        {!results ? (
          <div className="flex-1 flex flex-col items-center justify-center text-slate-500 text-center py-12 px-4">
            <div className="bg-slate-50 p-4 rounded-full mb-4 border border-slate-200">
              <svg className="w-8 h-8 opacity-50" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"></path></svg>
            </div>
            <p className="text-sm">Upload and process an image to see recognized students here.</p>
          </div>
        ) : (
          <div className="flex flex-col gap-6 animate-in fade-in slide-in-from-right-4 duration-500">
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-emerald-50 border border-emerald-200 rounded-xl p-4 flex flex-col relative overflow-hidden">
                <span className="text-emerald-700 text-xs font-bold uppercase tracking-wider mb-1">Recognized</span>
                <span className="text-3xl font-bold text-emerald-600">{results.detected.length}</span>
              </div>
              <div className="bg-amber-50 border border-amber-200 rounded-xl p-4 flex flex-col relative overflow-hidden">
                <span className="text-amber-700 text-xs font-bold uppercase tracking-wider mb-1">Unknown</span>
                <span className="text-3xl font-bold text-amber-600">{results.unknown_count}</span>
              </div>
            </div>

            <div className="flex-1">
              <h3 className="text-xs font-bold text-slate-500 mb-4 uppercase tracking-wider border-b border-slate-200 pb-2">Identified Students</h3>
              {results.detected.length === 0 ? (
                <p className="text-slate-500 text-sm text-center py-4 bg-slate-50 rounded-lg border border-slate-200">No faces recognized.</p>
              ) : (
                <ul className="space-y-3">
                  {results.detected.map((face, idx) => (
                    <li key={idx} className="bg-white hover:bg-slate-50 transition-colors border border-slate-200 rounded-xl p-3 flex items-center justify-between shadow-sm">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-full bg-emerald-100 flex items-center justify-center text-emerald-700 font-bold">
                          {face.name.charAt(0).toUpperCase()}
                        </div>
                        <div>
                          <p className="font-semibold text-slate-900 text-sm">{face.name}</p>
                          <p className="text-xs text-slate-500 font-mono mt-0.5">{face.student_id}</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <span className="inline-flex items-center gap-1 bg-emerald-50 border border-emerald-200 text-emerald-700 text-[10px] uppercase font-bold px-2 py-1 rounded-full">
                          <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
                          {(face.confidence * 100).toFixed(0)}%
                        </span>
                      </div>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
