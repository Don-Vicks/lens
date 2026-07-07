import Link from 'next/link';
import React from 'react';

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-white relative overflow-hidden font-sans">
      {/* Background Glow */}
      <div className="absolute top-0 left-0 w-full h-[800px] bg-hero-glow pointer-events-none"></div>

      {/* Navigation */}
      <nav className="relative z-50">
        <div className="max-w-[1200px] mx-auto px-6 h-20 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="font-bold text-xl tracking-tight text-brand-600">Class<span className="text-surface-900 font-semibold">Attendance</span></span>
          </div>
          <div className="hidden md:flex items-center gap-8 text-sm font-medium text-surface-600">
            <a href="#features" className="hover:text-brand-600 transition-colors">Features</a>
            <a href="#solutions" className="hover:text-brand-600 transition-colors flex items-center gap-1">Solutions <svg width="10" height="6" viewBox="0 0 10 6" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M1 1L5 5L9 1" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg></a>
            <a href="#pricing" className="hover:text-brand-600 transition-colors">Pricing</a>
            <a href="#demo" className="hover:text-brand-600 transition-colors">Demo</a>
          </div>
          <div className="flex items-center gap-4">
            <Link href="/dashboard" className="px-5 py-2.5 text-sm font-medium text-surface-700 bg-white border border-surface-200 rounded-lg hover:bg-surface-50 hover:text-surface-900 transition-colors shadow-sm hidden sm:block">
              Login
            </Link>
            <Link href="/dashboard" className="px-5 py-2.5 bg-brand-600 hover:bg-brand-700 text-white text-sm font-medium rounded-lg transition-all shadow-md shadow-brand-500/20">
              Get Started Free
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <main className="relative pt-20 pb-32 px-6 max-w-[1200px] mx-auto z-10">
        <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-20">
          
          {/* Left Content */}
          <div className="flex-1 max-w-xl text-center lg:text-left">
            <h1 className="text-[3rem] lg:text-[4rem] leading-[1.1] font-bold text-surface-900 tracking-tight mb-6">
              Effortless School Attendance. Built for Modern Education.
            </h1>
            <p className="text-lg leading-[1.6] text-surface-600 mb-10 max-w-lg mx-auto lg:mx-0">
              Streamline daily attendance, save teacher time, and increase parent engagement with a simple, secure, and intuitive cloud-based solution.
            </p>
            
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 mb-12">
              <Link href="/dashboard" className="w-full sm:w-auto px-8 py-4 bg-brand-600 hover:bg-brand-700 text-white font-medium rounded-xl transition-all shadow-lg shadow-brand-500/25 flex items-center justify-center gap-2">
                Start Your 30-Day Free Trial
              </Link>
              <button className="w-full sm:w-auto px-8 py-4 bg-white border border-surface-200 text-surface-700 hover:border-surface-300 hover:bg-surface-50 font-medium rounded-xl transition-all flex items-center justify-center shadow-sm">
                Watch a Demo
              </button>
            </div>

            {/* Feature List */}
            <div className="flex flex-col gap-6 text-left">
              <div className="flex gap-4">
                <div className="w-12 h-12 rounded-full bg-brand-50 flex items-center justify-center flex-shrink-0 text-brand-600">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"></circle><polyline points="12 6 12 12 16 14"></polyline></svg>
                </div>
                <div>
                  <h3 className="font-semibold text-surface-900 mb-1">Real-time Tracking</h3>
                  <p className="text-surface-600 text-sm">Real-time daily attendance, work, and tracking your student's progress.</p>
                </div>
              </div>
              <div className="flex gap-4">
                <div className="w-12 h-12 rounded-full bg-brand-50 flex items-center justify-center flex-shrink-0 text-brand-600">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"></path><path d="M13.73 21a2 2 0 0 1-3.46 0"></path></svg>
                </div>
                <div>
                  <h3 className="font-semibold text-surface-900 mb-1">Automated Alerts</h3>
                  <p className="text-surface-600 text-sm">Automated alerts out, and receive more parent engagement.</p>
                </div>
              </div>
              <div className="flex gap-4">
                <div className="w-12 h-12 rounded-full bg-brand-50 flex items-center justify-center flex-shrink-0 text-brand-600">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path><polyline points="14 2 14 8 20 8"></polyline><line x1="16" y1="13" x2="8" y2="13"></line><line x1="16" y1="17" x2="8" y2="17"></line><polyline points="10 9 9 9 8 9"></polyline></svg>
                </div>
                <div>
                  <h3 className="font-semibold text-surface-900 mb-1">Detailed Reporting</h3>
                  <p className="text-surface-600 text-sm">Receive detailed downloads, settings, and monitoring reporting.</p>
                </div>
              </div>
            </div>

            {/* Social Proof */}
            <div className="mt-12 flex items-center justify-center lg:justify-start gap-4 pt-8 border-t border-surface-100">
               <div className="flex -space-x-3">
                 <div className="w-10 h-10 rounded-full border-2 border-white bg-surface-200"></div>
                 <div className="w-10 h-10 rounded-full border-2 border-white bg-surface-300"></div>
                 <div className="w-10 h-10 rounded-full border-2 border-white bg-brand-100 flex items-center justify-center text-brand-600 text-xs font-bold">+</div>
               </div>
               <div>
                 <div className="font-semibold text-surface-900 text-sm">Trusted by 500+ Schools</div>
                 <div className="text-surface-500 text-xs">Trusted by 50+ 500 Schools</div>
               </div>
            </div>
          </div>

          {/* Right Content - Floating Dashboard UI */}
          <div className="flex-1 w-full max-w-[600px] lg:max-w-none relative mt-12 lg:mt-0">
            {/* The Dashboard Mockup */}
            <div className="relative bg-white rounded-2xl border border-surface-200 shadow-floating overflow-hidden z-20">
              
              {/* App Header */}
              <div className="flex items-center justify-between px-6 py-4 border-b border-surface-100">
                <div className="flex items-center gap-2">
                  <div className="w-6 h-6 rounded-md bg-gradient-to-br from-brand-400 to-brand-600"></div>
                  <span className="font-semibold text-surface-900 text-sm">Class <span className="font-normal text-surface-500">attendance</span></span>
                </div>
                <div className="flex gap-3 text-surface-400">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"></path></svg>
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"></path><path d="M13.73 21a2 2 0 0 1-3.46 0"></path></svg>
                </div>
              </div>

              <div className="flex h-[450px]">
                {/* App Sidebar */}
                <div className="w-16 border-r border-surface-100 flex flex-col items-center py-6 gap-6 text-surface-400 bg-surface-50/50">
                  <div className="p-2 rounded-lg bg-brand-50 text-brand-600"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect><line x1="16" y1="2" x2="16" y2="6"></line><line x1="8" y1="2" x2="8" y2="6"></line><line x1="3" y1="10" x2="21" y2="10"></line></svg></div>
                  <div className="p-2 hover:text-surface-900 transition-colors"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path><polyline points="14 2 14 8 20 8"></polyline><line x1="16" y1="13" x2="8" y2="13"></line><line x1="16" y1="17" x2="8" y2="17"></line><polyline points="10 9 9 9 8 9"></polyline></svg></div>
                  <div className="p-2 hover:text-surface-900 transition-colors"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path><circle cx="9" cy="7" r="4"></circle><path d="M23 21v-2a4 4 0 0 0-3-3.87"></path><path d="M16 3.13a4 4 0 0 1 0 7.75"></path></svg></div>
                  <div className="p-2 hover:text-surface-900 transition-colors"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="22 12 18 12 15 21 9 3 6 12 2 12"></polyline></svg></div>
                  <div className="mt-auto p-2 hover:text-surface-900 transition-colors"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="3"></circle><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z"></path></svg></div>
                </div>

                {/* App Content */}
                <div className="flex-1 p-6 overflow-hidden flex flex-col">
                  <div className="flex items-center justify-between mb-6">
                    <h2 className="text-lg font-bold text-surface-900">Daily Overview</h2>
                    <div className="px-3 py-1.5 rounded-md border border-surface-200 text-sm font-medium text-surface-700 flex items-center gap-2">
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect><line x1="16" y1="2" x2="16" y2="6"></line><line x1="8" y1="2" x2="8" y2="6"></line><line x1="3" y1="10" x2="21" y2="10"></line></svg>
                      Dec 2023
                      <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="9 18 15 12 9 6"></polyline></svg>
                    </div>
                  </div>

                  {/* Table */}
                  <div className="flex-1 bg-white rounded-xl border border-surface-100 shadow-sm overflow-hidden flex flex-col">
                    <div className="grid grid-cols-12 gap-4 px-4 py-3 border-b border-surface-100 bg-surface-50 text-xs font-semibold text-surface-500 uppercase tracking-wider">
                      <div className="col-span-1 flex items-center justify-center"><div className="w-3.5 h-3.5 rounded border border-surface-300"></div></div>
                      <div className="col-span-5">Student Name</div>
                      <div className="col-span-3">Status</div>
                      <div className="col-span-3 text-right">Action</div>
                    </div>
                    
                    {/* Rows */}
                    <div className="flex-1 overflow-y-auto">
                      {[
                        { name: "Mia Dubois", status: "Present", color: "success" },
                        { name: "Noah Jenkins", status: "Absent", color: "danger" },
                        { name: "Sophie Chen", status: "Present", color: "success" },
                        { name: "Maria Bhaner", status: "Late", color: "warning" },
                        { name: "Beob Rianer", status: "Present", color: "success" },
                      ].map((student, i) => (
                        <div key={i} className="grid grid-cols-12 gap-4 px-4 py-3 border-b border-surface-50 items-center hover:bg-surface-50 transition-colors">
                          <div className="col-span-1 flex items-center justify-center"><div className="w-3.5 h-3.5 rounded border border-surface-300"></div></div>
                          <div className="col-span-5 flex items-center gap-3">
                            <div className="w-8 h-8 rounded-full bg-surface-200"></div>
                            <span className="text-sm font-medium text-surface-900">{student.name}</span>
                          </div>
                          <div className="col-span-3">
                            <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium bg-${student.color}-50 text-${student.color}-600`}>
                              <div className={`w-1.5 h-1.5 rounded-full bg-${student.color}-500`}></div>
                              {student.status}
                            </span>
                          </div>
                          <div className="col-span-3 text-right text-surface-400">
                            <svg className="inline" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="1"></circle><circle cx="19" cy="12" r="1"></circle><circle cx="5" cy="12" r="1"></circle></svg>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Floating Elements */}
            <div className="absolute -top-6 left-12 bg-white p-3 rounded-xl shadow-lg border border-surface-100 flex items-center gap-3 z-30 animate-bounce" style={{ animationDuration: '3s' }}>
              <div className="text-xl">👩‍🏫</div>
              <div>
                <div className="text-xs font-bold text-surface-900">Attendance Logged</div>
                <div className="text-[10px] text-surface-500">Just now</div>
              </div>
            </div>

            <div className="absolute top-1/2 -left-12 bg-white p-4 rounded-xl shadow-lg border border-surface-100 z-30 flex flex-col gap-2">
              <div className="text-xs font-bold text-surface-900">Weekly Activity</div>
              <div className="flex items-end gap-1.5 h-10">
                <div className="w-2 bg-brand-200 rounded-t-sm h-[40%]"></div>
                <div className="w-2 bg-brand-300 rounded-t-sm h-[60%]"></div>
                <div className="w-2 bg-brand-500 rounded-t-sm h-[90%]"></div>
                <div className="w-2 bg-brand-400 rounded-t-sm h-[70%]"></div>
                <div className="w-2 bg-warning-400 rounded-t-sm h-[30%]"></div>
              </div>
            </div>

          </div>
        </div>
      </main>

      {/* Benefits Section */}
      <section className="py-24 bg-surface-50 border-t border-surface-100 mt-20">
        <div className="max-w-[1200px] mx-auto px-6 text-center">
          <h2 className="text-3xl font-bold text-surface-900 mb-12">Key Benefits</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white p-8 rounded-2xl shadow-sm border border-surface-100">
              <div className="w-12 h-12 rounded-xl bg-brand-50 text-brand-600 flex items-center justify-center mx-auto mb-6">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="11" cy="11" r="8"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line></svg>
              </div>
              <h3 className="text-lg font-bold text-surface-900 mb-3">Instant Identification</h3>
              <p className="text-surface-600">Scan entire classrooms in seconds with cutting-edge recognition.</p>
            </div>
            <div className="bg-white p-8 rounded-2xl shadow-sm border border-surface-100">
              <div className="w-12 h-12 rounded-xl bg-success-50 text-success-600 flex items-center justify-center mx-auto mb-6">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect><line x1="16" y1="2" x2="16" y2="6"></line><line x1="8" y1="2" x2="8" y2="6"></line><line x1="3" y1="10" x2="21" y2="10"></line></svg>
              </div>
              <h3 className="text-lg font-bold text-surface-900 mb-3">Automated Logs</h3>
              <p className="text-surface-600">No more manual entry. Records sync directly to the registrar.</p>
            </div>
            <div className="bg-white p-8 rounded-2xl shadow-sm border border-surface-100">
              <div className="w-12 h-12 rounded-xl bg-warning-50 text-warning-600 flex items-center justify-center mx-auto mb-6">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="22 12 18 12 15 21 9 3 6 12 2 12"></polyline></svg>
              </div>
              <h3 className="text-lg font-bold text-surface-900 mb-3">Actionable Insights</h3>
              <p className="text-surface-600">Track truancy patterns and improve overall student success.</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
