'use client';

import Sidebar from './Sidebar';

export default function DashboardLayout({ children }) {
  return (
    <div className="min-h-screen bg-slate-950">
      <Sidebar />
      
      {/* Main Content */}
      <main className="lg:ml-72 min-h-screen">
        {/* Top Header Bar */}
        <div className="sticky top-0 z-20 bg-slate-900/80 backdrop-blur-xl border-b border-slate-800/50 shadow-lg">
          <div className="px-4 sm:px-6 lg:px-8 py-4">
            <div className="flex items-center justify-between">
              <div className="flex-1"></div>
              
              {/* Optional: Add breadcrumbs or search here */}
              <div className="flex items-center gap-4">
                {/* Add notification bell, theme toggle, etc. */}
              </div>
            </div>
          </div>
        </div>

        {/* Page Content */}
        <div className="px-4 sm:px-6 lg:px-8 py-8">
          {children}
        </div>
      </main>
    </div>
  );
}
