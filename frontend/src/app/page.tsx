"use client";

import Link from "next/link";
import React, { useState, useEffect } from "react";

type DemoState = "idle" | "scanning" | "completed";

export default function LandingPage() {
  // Demo states
  const [activeTab, setActiveTab] = useState<"enroll" | "attendance" | "sync">("enroll");
  const [demoState, setDemoState] = useState<DemoState>("idle");
  const [progress, setProgress] = useState(0);
  const [detectedFaces, setDetectedFaces] = useState<any[]>([]);
  
  // Pricing calculator states
  const [studentCount, setStudentCount] = useState(500);

  // FAQ accordion states
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  // Trigger demo scan animation
  const runDemoScan = () => {
    if (demoState === "scanning") return;
    setDemoState("scanning");
    setProgress(0);
    setDetectedFaces([]);

    let currentProgress = 0;
    const interval = setInterval(() => {
      currentProgress += 5;
      setProgress(currentProgress);
      
      if (currentProgress >= 100) {
        clearInterval(interval);
        setDemoState("completed");
        
        // Populate results based on active tab
        if (activeTab === "enroll") {
          setDetectedFaces([
            { name: "Sarah Jenkins", id: "STU-9982", conf: 99.8, box: "top-12 left-12 w-28 h-28" }
          ]);
        } else if (activeTab === "attendance") {
          setDetectedFaces([
            { name: "John Doe", id: "STU-1024", conf: 97.4, box: "top-8 left-8 w-20 h-20" },
            { name: "Mia Dubois", id: "STU-4829", conf: 98.9, box: "top-6 right-8 w-22 h-22" },
            { name: "Sophie Chen", id: "STU-2930", conf: 96.2, box: "bottom-10 left-12 w-20 h-20" },
            { name: "Unknown Face", id: "UNKNOWN", conf: 0, box: "bottom-12 right-12 w-22 h-22", isUnknown: true }
          ]);
        } else {
          setDetectedFaces([
            { target: "Canvas LMS", status: "SUCCESS", code: 200, time: "18ms" },
            { target: "Ellucian Banner (SIS)", status: "SUCCESS", code: 200, time: "42ms" },
            { target: "Registrar Webhook", status: "SUCCESS", code: 201, time: "25ms" }
          ]);
        }
      }
    }, 80);
  };

  // Run scan automatically when tab changes
  useEffect(() => {
    runDemoScan();
  }, [activeTab]);

  const toggleFaq = (index: number) => {
    setOpenFaq(openFaq === index ? null : index);
  };

  // Pricing math
  const hoursSaved = Math.round((studentCount * 3.5) / 60); // 3.5 mins saved per student/week
  const moneySaved = Math.round(hoursSaved * 28); // $28/hour estimated teacher wage value

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 font-sans relative overflow-x-hidden selection:bg-indigo-500 selection:text-white">
      {/* Background glow meshes */}
      <div className="absolute top-0 left-1/4 w-[600px] h-[600px] bg-indigo-600/10 rounded-full blur-[160px] pointer-events-none z-0"></div>
      <div className="absolute top-[800px] right-10 w-[500px] h-[500px] bg-emerald-600/5 rounded-full blur-[140px] pointer-events-none z-0"></div>
      <div className="absolute bottom-[200px] left-10 w-[700px] h-[700px] bg-violet-600/10 rounded-full blur-[180px] pointer-events-none z-0"></div>

      {/* Navigation */}
      <nav className="relative z-50 border-b border-slate-900 bg-slate-950/80 backdrop-blur-md sticky top-0">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-indigo-600 flex items-center justify-center shadow-md shadow-indigo-600/20">
              <svg className="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M12 11c0 3.517-1.009 6.799-2.753 9.571m-3.44-2.04l.054-.09A13.916 13.916 0 008 11a4 4 0 118 0c0 1.017-.07 2.019-.203 3m-2.118 6.844A21.88 21.88 0 0015.171 17m3.839 1.132c.645-2.266.99-4.659.99-7.132A8 8 0 008 4.07M3 15.364c.64-1.319 1-2.8 1-4.364 0-1.457.39-2.823 1.07-4" />
              </svg>
            </div>
            <span className="font-extrabold text-xl tracking-tight bg-gradient-to-r from-white to-slate-300 bg-clip-text text-transparent">
              Lens <span className="text-indigo-400 font-medium">FaceID</span>
            </span>
          </div>
          <div className="hidden md:flex items-center gap-8 text-sm font-semibold text-slate-400">
            <a href="#features" className="hover:text-white transition-colors">Features</a>
            <a href="#demo" className="hover:text-white transition-colors">Live Demo</a>
            <a href="#savings" className="hover:text-white transition-colors">ROI Calculator</a>
            <a href="#integrations" className="hover:text-white transition-colors">Integrations</a>
            <a href="#faqs" className="hover:text-white transition-colors">FAQs</a>
          </div>
          <div className="flex items-center gap-4">
            <Link href="/dashboard" className="px-4 py-2 text-sm font-semibold text-slate-300 bg-slate-900 border border-slate-800 rounded-lg hover:bg-slate-800 hover:text-white transition-all shadow-sm">
              Console Sign In
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <header className="relative pt-16 pb-24 px-6 max-w-7xl mx-auto z-10">
        <div className="flex flex-col lg:flex-row items-center gap-16">
          
          {/* Left Hero Content */}
          <div className="flex-1 max-w-2xl text-center lg:text-left">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-300 text-xs font-bold uppercase tracking-wider mb-6">
              <span className="w-1.5 h-1.5 rounded-full bg-indigo-400 animate-pulse"></span>
              API First Face Biometrics
            </div>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-[1.05] text-white mb-6">
              Next-Gen Student Attendance. <span className="bg-gradient-to-r from-indigo-400 via-violet-400 to-emerald-400 bg-clip-text text-transparent">Powered by AI.</span>
            </h1>
            <p className="text-lg text-slate-400 leading-relaxed mb-10 max-w-lg mx-auto lg:mx-0">
              Eliminate manual roll calls. Scan classrooms in seconds using advanced facial recognition, and auto-sync records to Canvas or Ellucian Banner SIS instantly.
            </p>
            
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 mb-10">
              <Link href="/dashboard" className="w-full sm:w-auto px-8 py-4 bg-indigo-600 hover:bg-indigo-700 text-white font-bold rounded-xl transition-all shadow-lg shadow-indigo-600/30 flex items-center justify-center gap-2 hover:scale-[1.02]">
                Open System Console
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M14 5l7 7m0 0l-7 7m7-7H3"/></svg>
              </Link>
              <a href="#demo" className="w-full sm:w-auto px-8 py-4 bg-slate-900 border border-slate-800 text-slate-300 hover:border-slate-700 hover:text-white font-semibold rounded-xl transition-all flex items-center justify-center gap-2">
                Try Scanner Demo
              </a>
            </div>

            {/* Micro Stats */}
            <div className="grid grid-cols-3 gap-6 pt-8 border-t border-slate-900 max-w-md mx-auto lg:mx-0 text-left">
              <div>
                <div className="text-2xl font-extrabold text-white">99.8%</div>
                <div className="text-slate-500 text-xs mt-0.5">Verification Accuracy</div>
              </div>
              <div>
                <div className="text-2xl font-extrabold text-white">&lt; 3s</div>
                <div className="text-slate-500 text-xs mt-0.5">Full Classroom Scan</div>
              </div>
              <div>
                <div className="text-2xl font-extrabold text-white">0</div>
                <div className="text-slate-500 text-xs mt-0.5">Manual Entry Errors</div>
              </div>
            </div>
          </div>

          {/* Right Hero Content - Interactive Demo Scanner */}
          <div id="demo" className="flex-1 w-full max-w-[540px] lg:max-w-none relative">
            <div className="bg-slate-900/90 border border-slate-800 rounded-2xl shadow-2xl overflow-hidden backdrop-blur-md relative z-10">
              
              {/* Box Top Header */}
              <div className="px-6 py-4 border-b border-slate-800/80 flex items-center justify-between bg-slate-900/50">
                <div className="flex items-center gap-2">
                  <span className="w-3 h-3 rounded-full bg-indigo-500 animate-pulse"></span>
                  <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Interactive Scanner simulator</span>
                </div>
                <div className="flex gap-1.5">
                  <div className="w-2.5 h-2.5 rounded-full bg-slate-800"></div>
                  <div className="w-2.5 h-2.5 rounded-full bg-slate-800"></div>
                  <div className="w-2.5 h-2.5 rounded-full bg-slate-800"></div>
                </div>
              </div>

              {/* Selection Tabs */}
              <div className="flex border-b border-slate-800 bg-slate-950/40 p-2 gap-1">
                <button
                  onClick={() => setActiveTab("enroll")}
                  className={`flex-1 py-2 text-xs font-bold rounded-lg transition-all ${
                    activeTab === "enroll"
                      ? "bg-indigo-600 text-white shadow"
                      : "text-slate-500 hover:text-slate-300"
                  }`}
                >
                  1. Face Enrollment
                </button>
                <button
                  onClick={() => setActiveTab("attendance")}
                  className={`flex-1 py-2 text-xs font-bold rounded-lg transition-all ${
                    activeTab === "attendance"
                      ? "bg-indigo-600 text-white shadow"
                      : "text-slate-500 hover:text-slate-300"
                  }`}
                >
                  2. Snapshot Scan
                </button>
                <button
                  onClick={() => setActiveTab("sync")}
                  className={`flex-1 py-2 text-xs font-bold rounded-lg transition-all ${
                    activeTab === "sync"
                      ? "bg-indigo-600 text-white shadow"
                      : "text-slate-500 hover:text-slate-300"
                  }`}
                >
                  3. LMS API Sync
                </button>
              </div>

              {/* Viewscreen */}
              <div className="p-6 h-[340px] flex flex-col justify-between relative bg-slate-950/60 overflow-hidden">
                
                {/* Scanner laser overlay */}
                {demoState === "scanning" && (
                  <div
                    className="absolute left-0 right-0 h-1 bg-gradient-to-r from-transparent via-cyan-400 to-transparent z-20 shadow-cyan-400/50 shadow-md animate-bounce"
                    style={{ animationDuration: "1.8s" }}
                  ></div>
                )}

                {/* Main Content Area depending on Tab */}
                <div className="flex-1 flex items-center justify-center relative">
                  
                  {activeTab === "enroll" && (
                    <div className="relative">
                      {/* Avatar Mock */}
                      <div className="w-36 h-36 rounded-full bg-slate-800 border-2 border-slate-700 flex items-center justify-center relative overflow-hidden">
                        <span className="text-5xl">👩‍🎓</span>
                        {/* Scanning Box */}
                        {demoState !== "idle" && (
                          <div className={`absolute border-2 border-indigo-400 bg-indigo-500/10 rounded-xl transition-all duration-500 top-4 left-4 w-28 h-28 ${
                            demoState === "completed" ? "border-emerald-400 bg-emerald-500/10" : ""
                          }`}></div>
                        )}
                      </div>
                    </div>
                  )}

                  {activeTab === "attendance" && (
                    <div className="relative w-full max-w-xs grid grid-cols-2 gap-4">
                      {/* Person 1 */}
                      <div className="bg-slate-900 p-2.5 rounded-lg border border-slate-800 flex items-center gap-2 relative">
                        <span className="text-xl">🧑‍🎓</span>
                        <div>
                          <div className="h-2 w-12 bg-slate-700 rounded mb-1"></div>
                          <div className="h-1.5 w-8 bg-slate-800 rounded"></div>
                        </div>
                        {demoState === "completed" && (
                          <div className="absolute inset-0 border border-emerald-400 bg-emerald-500/5 rounded-lg"></div>
                        )}
                      </div>

                      {/* Person 2 */}
                      <div className="bg-slate-900 p-2.5 rounded-lg border border-slate-800 flex items-center gap-2 relative">
                        <span className="text-xl">👩‍🎓</span>
                        <div>
                          <div className="h-2 w-10 bg-slate-700 rounded mb-1"></div>
                          <div className="h-1.5 w-7 bg-slate-800 rounded"></div>
                        </div>
                        {demoState === "completed" && (
                          <div className="absolute inset-0 border border-emerald-400 bg-emerald-500/5 rounded-lg"></div>
                        )}
                      </div>

                      {/* Person 3 */}
                      <div className="bg-slate-900 p-2.5 rounded-lg border border-slate-800 flex items-center gap-2 relative">
                        <span className="text-xl">👨‍🎓</span>
                        <div>
                          <div className="h-2 w-14 bg-slate-700 rounded mb-1"></div>
                          <div className="h-1.5 w-6 bg-slate-800 rounded"></div>
                        </div>
                        {demoState === "completed" && (
                          <div className="absolute inset-0 border border-emerald-400 bg-emerald-500/5 rounded-lg"></div>
                        )}
                      </div>

                      {/* Person 4 */}
                      <div className="bg-slate-900 p-2.5 rounded-lg border border-slate-800 flex items-center gap-2 relative">
                        <span className="text-xl">🦊</span>
                        <div>
                          <div className="h-2 w-12 bg-slate-700 rounded mb-1"></div>
                          <div className="h-1.5 w-8 bg-slate-800 rounded"></div>
                        </div>
                        {demoState === "completed" && (
                          <div className="absolute inset-0 border border-amber-400 bg-amber-500/5 rounded-lg"></div>
                        )}
                      </div>
                    </div>
                  )}

                  {activeTab === "sync" && (
                    <div className="w-full max-w-sm space-y-3">
                      <div className="bg-slate-900/80 p-3 rounded-lg border border-slate-800 flex justify-between items-center text-xs font-semibold">
                        <span className="text-slate-300">Canvas LMS Sync</span>
                        {demoState === "completed" ? (
                          <span className="text-emerald-400 font-bold">SUCCESS (200 OK)</span>
                        ) : (
                          <span className="text-slate-500">Pending</span>
                        )}
                      </div>
                      <div className="bg-slate-900/80 p-3 rounded-lg border border-slate-800 flex justify-between items-center text-xs font-semibold">
                        <span className="text-slate-300">Ellucian Banner Sync</span>
                        {demoState === "completed" ? (
                          <span className="text-emerald-400 font-bold">SUCCESS (200 OK)</span>
                        ) : (
                          <span className="text-slate-500">Pending</span>
                        )}
                      </div>
                      <div className="bg-slate-900/80 p-3 rounded-lg border border-slate-800 flex justify-between items-center text-xs font-semibold">
                        <span className="text-slate-300">Registrar Webhook POST</span>
                        {demoState === "completed" ? (
                          <span className="text-emerald-400 font-bold">SUCCESS (201 Created)</span>
                        ) : (
                          <span className="text-slate-500">Pending</span>
                        )}
                      </div>
                    </div>
                  )}

                </div>

                {/* Progress bar */}
                {demoState === "scanning" && (
                  <div className="w-full bg-slate-900 h-1.5 rounded-full overflow-hidden mb-2">
                    <div className="bg-indigo-500 h-full transition-all duration-75" style={{ width: `${progress}%` }}></div>
                  </div>
                )}

                {/* Scan Results Console text */}
                <div className="bg-slate-900 border border-slate-800 p-3.5 rounded-xl font-mono text-xs text-slate-400 h-14 flex items-center justify-between">
                  {demoState === "idle" && <span>Ready. Click the trigger to run.</span>}
                  {demoState === "scanning" && <span>FaceID algorithm matching [ArcFace-128]...</span>}
                  {demoState === "completed" && (
                    <div className="flex justify-between items-center w-full">
                      {activeTab === "enroll" && (
                        <>
                          <span className="text-emerald-400 font-bold">✓ ENROLL SUCCESS: STU-9982 (Sarah Jenkins)</span>
                          <span className="text-indigo-400 font-semibold">[128d Vector]</span>
                        </>
                      )}
                      {activeTab === "attendance" && (
                        <>
                          <span className="text-emerald-400 font-bold">✓ 3 Present / 1 Unknown flagged</span>
                          <span className="text-indigo-400 font-semibold">[Confidence: 98%]</span>
                        </>
                      )}
                      {activeTab === "sync" && (
                        <>
                          <span className="text-emerald-400 font-bold">✓ 3/3 API Targets Synced Successfully</span>
                          <span className="text-indigo-400 font-semibold">[Logs Generated]</span>
                        </>
                      )}
                    </div>
                  )}
                  {demoState === "idle" && (
                    <button
                      onClick={runDemoScan}
                      className="px-3 py-1 bg-indigo-600 hover:bg-indigo-700 text-white rounded text-[10px] font-bold transition-all"
                    >
                      Run Scanner
                    </button>
                  )}
                </div>

              </div>
            </div>

            {/* Decorative background aura for mockup */}
            <div className="absolute inset-0 bg-indigo-500/20 rounded-2xl blur-3xl pointer-events-none z-0"></div>
          </div>

        </div>
      </header>

      {/* Benefits Showcase Grid */}
      <section id="features" className="py-24 border-t border-slate-900 bg-slate-950/40 relative z-10">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="text-xs font-bold text-indigo-400 uppercase tracking-widest mb-3">Key Features</h2>
            <h3 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">Everything you need, zero fluff.</h3>
            <p className="text-slate-400 mt-4 leading-relaxed">Designed for schools that prioritize efficiency, security, and developer-first API integrations.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Card 1 */}
            <div className="bg-slate-900/60 border border-slate-800 hover:border-slate-700 p-8 rounded-2xl shadow-sm transition-all hover:scale-[1.01] group">
              <div className="w-12 h-12 rounded-xl bg-indigo-500/10 text-indigo-400 flex items-center justify-center mb-6 border border-indigo-500/20 group-hover:bg-indigo-600 group-hover:text-white transition-all">
                <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
                </svg>
              </div>
              <h4 className="text-lg font-bold text-white mb-3">Facial Recognition</h4>
              <p className="text-slate-400 text-sm leading-relaxed">Uses deep convolutional neural networks (ArcFace) to match student snap-scans against registered profiles with 99.8% precision.</p>
            </div>

            {/* Card 2 */}
            <div className="bg-slate-900/60 border border-slate-800 hover:border-slate-700 p-8 rounded-2xl shadow-sm transition-all hover:scale-[1.01] group">
              <div className="w-12 h-12 rounded-xl bg-indigo-500/10 text-indigo-400 flex items-center justify-center mb-6 border border-indigo-500/20 group-hover:bg-indigo-600 group-hover:text-white transition-all">
                <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7h12m0 0l-4-4m4 4l-4 4m0 6H4m0 0l4 4m-4-4l4-4" />
                </svg>
              </div>
              <h4 className="text-lg font-bold text-white mb-3">API Sync Wrappers</h4>
              <p className="text-slate-400 text-sm leading-relaxed">Out-of-the-box support to wrap API payloads and push verified rosters to Canvas LMS, Ellucian Banner, or custom registrar webhooks.</p>
            </div>

            {/* Card 3 */}
            <div className="bg-slate-900/60 border border-slate-800 hover:border-slate-700 p-8 rounded-2xl shadow-sm transition-all hover:scale-[1.01] group">
              <div className="w-12 h-12 rounded-xl bg-indigo-500/10 text-indigo-400 flex items-center justify-center mb-6 border border-indigo-500/20 group-hover:bg-indigo-600 group-hover:text-white transition-all">
                <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h4 className="text-lg font-bold text-white mb-3">Audit Logs & Overrides</h4>
              <p className="text-slate-400 text-sm leading-relaxed">Audit full sync transaction logs with server response values, and manually override specific roster status entries when exceptions arise.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Savings / Pricing Calculator */}
      <section id="savings" className="py-24 border-t border-slate-900 relative z-10">
        <div className="max-w-4xl mx-auto px-6">
          <div className="bg-gradient-to-br from-slate-900 to-indigo-950/40 border border-slate-800 p-8 sm:p-12 rounded-2xl shadow-xl">
            <div className="text-center max-w-xl mx-auto mb-10">
              <h3 className="text-xs font-bold text-indigo-400 uppercase tracking-widest mb-3">ROI Calculator</h3>
              <h4 className="text-3xl font-extrabold text-white tracking-tight">Calculate your school's savings</h4>
              <p className="text-slate-400 text-sm mt-3">See how much administration overhead time and money you recover by deploying Lens.</p>
            </div>

            {/* Slider */}
            <div className="space-y-6 max-w-xl mx-auto">
              <div className="flex justify-between items-center text-sm font-semibold text-slate-300">
                <span>Number of Enrolled Students:</span>
                <span className="text-lg font-bold text-indigo-400">{studentCount} Students</span>
              </div>
              <input
                type="range"
                min="100"
                max="5000"
                step="50"
                value={studentCount}
                onChange={(e) => setStudentCount(parseInt(e.target.value, 10))}
                className="w-full h-2 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-indigo-500 focus:outline-none"
              />
            </div>

            {/* Output metrics */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mt-12 pt-8 border-t border-slate-800 max-w-xl mx-auto">
              <div className="text-center bg-slate-950/50 p-6 rounded-xl border border-slate-800">
                <span className="text-3xl font-black text-indigo-400">{hoursSaved} Hrs</span>
                <p className="text-slate-500 text-xs font-bold uppercase tracking-wider mt-1.5">Hours Saved / Week</p>
              </div>
              <div className="text-center bg-slate-950/50 p-6 rounded-xl border border-slate-800">
                <span className="text-3xl font-black text-emerald-400">${moneySaved}</span>
                <p className="text-slate-500 text-xs font-bold uppercase tracking-wider mt-1.5">Wage Value Saved / Week</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Integrations Showcase */}
      <section id="integrations" className="py-24 border-t border-slate-900 bg-slate-950/40 relative z-10">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <div className="max-w-2xl mx-auto mb-16">
            <h2 className="text-xs font-bold text-indigo-400 uppercase tracking-widest mb-3">Sync Connectivity</h2>
            <h3 className="text-3xl font-extrabold text-white tracking-tight">Connected SIS & LMS Gateways</h3>
            <p className="text-slate-400 mt-4">We wrapper outbound JSON payloads to match these industry-standard educational frameworks.</p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-4xl mx-auto">
            <div className="bg-slate-900 border border-slate-800 p-6 rounded-xl flex flex-col items-center justify-center">
              <span className="text-xl">🏫</span>
              <span className="font-bold text-white text-sm mt-3">Ellucian Banner</span>
              <span className="text-[10px] text-indigo-400 uppercase font-bold mt-1">Direct Sync</span>
            </div>
            <div className="bg-slate-900 border border-slate-800 p-6 rounded-xl flex flex-col items-center justify-center">
              <span className="text-xl">🎨</span>
              <span className="font-bold text-white text-sm mt-3">Canvas LMS</span>
              <span className="text-[10px] text-indigo-400 uppercase font-bold mt-1">REST API</span>
            </div>
            <div className="bg-slate-900 border border-slate-800 p-6 rounded-xl flex flex-col items-center justify-center">
              <span className="text-xl">📓</span>
              <span className="font-bold text-white text-sm mt-3">Blackboard Learn</span>
              <span className="text-[10px] text-indigo-400 uppercase font-bold mt-1">LTI Standard</span>
            </div>
            <div className="bg-slate-900 border border-slate-800 p-6 rounded-xl flex flex-col items-center justify-center">
              <span className="text-xl">🪝</span>
              <span className="font-bold text-white text-sm mt-3">Custom Webhooks</span>
              <span className="text-[10px] text-indigo-400 uppercase font-bold mt-1">JSON Payload</span>
            </div>
          </div>
        </div>
      </section>

      {/* FAQs Section */}
      <section id="faqs" className="py-24 border-t border-slate-900 relative z-10">
        <div className="max-w-3xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-xs font-bold text-indigo-400 uppercase tracking-widest mb-3">Questions & Answers</h2>
            <h3 className="text-3xl font-extrabold text-white tracking-tight">Frequently Asked Questions</h3>
          </div>

          <div className="space-y-4">
            {[
              {
                q: "Is student data private and secure?",
                a: "Absolutely. Lens stores 128-dimensional facial coordinates (biometric templates) as encrypted hashes rather than raw image files, ensuring that faces cannot be reconstructed from database records."
              },
              {
                q: "How does the API synchronization wrapper function?",
                a: "Once a lecturer confirms a class photo scan, the sync gateway compiles a JSON body consisting of student IDs and present statuses. It dispatches it via POST to Canvas or a registrar webhook, saving the output within the Sync Logs database table."
              },
              {
                q: "What camera quality is required for scanning?",
                a: "A standard smartphone or tablet camera is sufficient. The system handles light corrections, sizing offsets, and facial orientations using the ArcFace ML model automatically."
              },
              {
                q: "Can I manually adjust or override attendance records?",
                a: "Yes. Within the Session Details page in the Lecturer Console, lecturers can mark students as present or absent manually to override any scanning discrepancies."
              }
            ].map((faq, i) => (
              <div
                key={i}
                className="bg-slate-900/60 border border-slate-800 rounded-xl overflow-hidden transition-all duration-300"
              >
                <button
                  onClick={() => toggleFaq(i)}
                  className="w-full px-6 py-4 text-left flex justify-between items-center text-white hover:bg-slate-900 transition-colors"
                >
                  <span className="font-bold text-sm sm:text-base">{faq.q}</span>
                  <svg
                    className={`w-5 h-5 text-indigo-400 transition-transform duration-300 ${
                      openFaq === i ? "transform rotate-180" : ""
                    }`}
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M19 9l-7 7-7-7" />
                  </svg>
                </button>
                {openFaq === i && (
                  <div className="px-6 pb-5 pt-1 text-slate-400 text-sm leading-relaxed border-t border-slate-900 bg-slate-950/40">
                    {faq.a}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Call to Action Footer */}
      <section className="py-20 border-t border-slate-900 bg-slate-950 relative z-10 text-center">
        <div className="max-w-4xl mx-auto px-6">
          <h3 className="text-3xl sm:text-4xl font-extrabold text-white mb-6">Ready to automate your classroom rosters?</h3>
          <p className="text-slate-400 max-w-md mx-auto mb-8 text-sm sm:text-base">Get started today with Lens. Deploy the API first attendance portal and sync data with Canvas in minutes.</p>
          <Link href="/dashboard" className="px-8 py-4 bg-indigo-600 hover:bg-indigo-700 text-white font-bold rounded-xl transition-all shadow-lg shadow-indigo-600/30 inline-flex items-center gap-2 hover:scale-[1.02]">
            Open Console
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M14 5l7 7m0 0l-7 7m7-7H3"/></svg>
          </Link>
        </div>
      </section>

      {/* Copyright Footer */}
      <footer className="py-8 bg-slate-950 border-t border-slate-900 text-slate-500 text-xs font-semibold text-center relative z-10">
        <p>© {new Date().getFullYear()} Lens FaceID Attendance System. All rights reserved.</p>
      </footer>
    </div>
  );
}
