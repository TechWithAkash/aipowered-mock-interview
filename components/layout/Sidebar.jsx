"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { UserButton } from "@clerk/nextjs";
import {
  Home,
  PlayCircle,
  BarChart3,
  User,
  Menu,
  X,
  Target,
  TrendingUp,
  Settings,
  HelpCircle,
  LogOut,
} from "lucide-react";

const navigation = [
  { name: "Dashboard", href: "/dashboard", icon: Home },
  { name: "New Interview", href: "/interview/new", icon: PlayCircle },
  { name: "Analytics", href: "/analytics", icon: BarChart3 },
  { name: "Profile", href: "/profile", icon: User },
];

const secondaryNavigation = [
  { name: "Settings", href: "/settings", icon: Settings },
  { name: "Help & Support", href: "/help", icon: HelpCircle },
];

export default function Sidebar() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const pathname = usePathname();

  const isActive = (href) => {
    if (href === "/dashboard") {
      return pathname === "/dashboard";
    }
    return pathname.startsWith(href);
  };

  return (
    <>
      {/* Mobile Menu Button */}
      <button
        onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        className="lg:hidden fixed top-4 left-4 z-50 p-2 rounded-lg bg-white shadow-lg hover:bg-gray-50 transition-colors"
      >
        {isMobileMenuOpen ? (
          <X className="w-6 h-6 text-gray-600" />
        ) : (
          <Menu className="w-6 h-6 text-gray-600" />
        )}
      </button>

      {/* Mobile Overlay */}
      {isMobileMenuOpen && (
        <div
          className="lg:hidden fixed inset-0 bg-black bg-opacity-50 z-30"
          onClick={() => setIsMobileMenuOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed top-0 left-0 z-40 h-screen transition-transform duration-300 ${
          isMobileMenuOpen ? "translate-x-0" : "-translate-x-full"
        } lg:translate-x-0 w-72 bg-gradient-to-b from-blue-600 via-blue-700 to-indigo-800 shadow-2xl`}
      >
        <div className="flex flex-col h-full">
          {/* Logo/Brand */}
          <div className="p-6 border-b border-blue-500">
            <Link
              href="/dashboard"
              className="flex items-center gap-3 group"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              <div className="w-10 h-10 bg-white rounded-lg flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform">
                <Target className="w-6 h-6 text-blue-600" />
              </div>
              <div>
                <h1 className="text-xl font-bold text-white">
                  Mock Interview
                </h1>
                <p className="text-xs text-blue-200">AI-Powered Practice</p>
              </div>
            </Link>
          </div>

          {/* Main Navigation */}
          <nav className="flex-1 overflow-y-auto p-4 space-y-2">
            <div className="space-y-1">
              {navigation.map((item) => {
                const Icon = item.icon;
                const active = isActive(item.href);
                return (
                  <Link
                    key={item.name}
                    href={item.href}
                    onClick={() => setIsMobileMenuOpen(false)}
                    className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-200 group ${
                      active
                        ? "bg-white text-blue-600 shadow-lg"
                        : "text-blue-100 hover:bg-blue-500 hover:text-white"
                    }`}
                  >
                    <Icon
                      className={`w-5 h-5 ${
                        active ? "text-blue-600" : "text-blue-200"
                      } group-hover:scale-110 transition-transform`}
                    />
                    <span className="font-medium">{item.name}</span>
                    {active && (
                      <div className="ml-auto w-2 h-2 bg-blue-600 rounded-full animate-pulse" />
                    )}
                  </Link>
                );
              })}
            </div>

            {/* Divider */}
            <div className="my-6 border-t border-blue-500"></div>

            {/* Secondary Navigation */}
            <div className="space-y-1">
              <p className="px-4 text-xs font-semibold text-blue-300 uppercase tracking-wider mb-2">
                More
              </p>
              {secondaryNavigation.map((item) => {
                const Icon = item.icon;
                const active = isActive(item.href);
                return (
                  <Link
                    key={item.name}
                    href={item.href}
                    onClick={() => setIsMobileMenuOpen(false)}
                    className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-200 group ${
                      active
                        ? "bg-white text-blue-600 shadow-lg"
                        : "text-blue-100 hover:bg-blue-500 hover:text-white"
                    }`}
                  >
                    <Icon
                      className={`w-5 h-5 ${
                        active ? "text-blue-600" : "text-blue-200"
                      } group-hover:scale-110 transition-transform`}
                    />
                    <span className="font-medium">{item.name}</span>
                  </Link>
                );
              })}
            </div>
          </nav>

          {/* User Profile */}
          <div className="p-4 border-t border-blue-500 bg-blue-800 bg-opacity-50">
            <div className="flex items-center gap-3 px-3 py-2 rounded-lg bg-white bg-opacity-10 backdrop-blur-sm">
              <UserButton
                afterSignOutUrl="/"
                appearance={{
                  elements: {
                    avatarBox: "w-10 h-10",
                  },
                }}
              />
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-white truncate">
                  Your Account
                </p>
                <p className="text-xs text-blue-200 truncate">
                  Click to manage
                </p>
              </div>
            </div>
          </div>
        </div>
      </aside>
    </>
  );
}
