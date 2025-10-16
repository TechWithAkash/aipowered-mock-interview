"use client";

import Sidebar from "./Sidebar";

export default function DashboardLayout({ children }) {
  return (
    <div className="min-h-screen bg-slate-950 flex">
      <Sidebar />

      {/* Main Content */}
      <main className="flex-1 lg:ml-72">
        {/* Page Content - Centered with max width */}
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8 max-w-7xl">
          {children}
        </div>
      </main>
    </div>
  );
}
