import Link from "next/link";

export default function Home() {
  return (
    <div className="p-8 md:p-12">
      <header className="mb-10">
        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-indigo-50 border border-indigo-100 text-indigo-600 text-xs font-semibold uppercase tracking-wider mb-4">
          <span className="w-1.5 h-1.5 rounded-full bg-indigo-500 animate-pulse"></span>
          School Management
        </div>
        <h1 className="text-3xl md:text-4xl font-bold text-slate-900 mb-3 tracking-tight">Dashboard Overview</h1>
        <p className="text-slate-600 max-w-2xl">
          Welcome back to the FaceID Attendance System. Manage your students and track lecture attendance efficiently.
        </p>
      </header>

      {/* Mock Stats Overview */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
        <div className="bg-white border border-slate-200 rounded-xl p-6 shadow-sm relative overflow-hidden">
          <p className="text-slate-500 text-sm font-medium mb-1">Total Enrolled Students</p>
          <h2 className="text-3xl font-bold text-slate-900">1,248</h2>
          <div className="mt-4 flex items-center gap-1.5 text-xs font-semibold text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-md w-fit border border-emerald-100">
            <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 10l7-7m0 0l7 7m-7-7v18" /></svg>
            +12 this week
          </div>
        </div>

        <div className="bg-white border border-slate-200 rounded-xl p-6 shadow-sm relative overflow-hidden">
          <p className="text-slate-500 text-sm font-medium mb-1">Lectures Tracked</p>
          <h2 className="text-3xl font-bold text-slate-900">342</h2>
          <div className="mt-4 flex items-center gap-1.5 text-xs font-semibold text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-md w-fit border border-emerald-100">
            <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 10l7-7m0 0l7 7m-7-7v18" /></svg>
            +8 today
          </div>
        </div>

        <div className="bg-white border border-slate-200 rounded-xl p-6 shadow-sm relative overflow-hidden">
          <p className="text-slate-500 text-sm font-medium mb-1">Average Attendance</p>
          <h2 className="text-3xl font-bold text-slate-900">94%</h2>
          <div className="mt-4 flex items-center gap-1.5 text-xs font-semibold text-slate-600 bg-slate-100 px-2.5 py-1 rounded-md w-fit border border-slate-200">
            Steady
          </div>
        </div>
      </div>

      <h3 className="text-lg font-bold text-slate-900 mb-5 tracking-tight">Quick Actions</h3>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full max-w-4xl">
        <Link href="/enroll" className="group block">
          <div className="bg-white border border-slate-200 h-full p-8 rounded-xl flex flex-col items-start relative overflow-hidden transition-all duration-200 hover:border-indigo-300 hover:shadow-md cursor-pointer">
            <div className="w-12 h-12 rounded-lg bg-indigo-50 flex items-center justify-center mb-6 text-indigo-600 border border-indigo-100">
              <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M18 9v3m0 0v3m0-3h3m-3 0h-3m-2-5a4 4 0 11-8 0 4 4 0 018 0zM3 20a6 6 0 0112 0v1H3v-1z" />
              </svg>
            </div>
            <h3 className="text-lg font-bold mb-2 text-slate-900">Enroll New Student</h3>
            <p className="text-slate-500 text-sm leading-relaxed">
              Register individuals into the school management system using their facial biometrics, level, and department.
            </p>
          </div>
        </Link>

        <Link href="/attendance" className="group block">
          <div className="bg-white border border-slate-200 h-full p-8 rounded-xl flex flex-col items-start relative overflow-hidden transition-all duration-200 hover:border-indigo-300 hover:shadow-md cursor-pointer">
            <div className="w-12 h-12 rounded-lg bg-indigo-50 flex items-center justify-center mb-6 text-indigo-600 border border-indigo-100">
              <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <h3 className="text-lg font-bold mb-2 text-slate-900">Capture Attendance</h3>
            <p className="text-slate-500 text-sm leading-relaxed">
              Scan class photos in real-time to log attendance instantly to a specific course without manual roll calls.
            </p>
          </div>
        </Link>
      </div>
    </div>
  );
}
