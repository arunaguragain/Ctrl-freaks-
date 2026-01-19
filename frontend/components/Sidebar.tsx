'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';

interface NavItem {
  label: string;
  href: string;
  description?: string;
  icon: React.ReactNode;
  iconColor?: string;
  hoverBg?: string;
  hoverIconColor?: string;
  hoverTextColor?: string;
  hoverBorder?: string;
}

interface SidebarProps {
  isOpen?: boolean;
  onClose?: () => void;
  navItems?: NavItem[];
}

const defaultNavItems: NavItem[] = [
  {
    label: 'Interpreter',
    href: '/interpreter',
    description: 'Real-time sign translation',
    iconColor: 'text-blue-600',
    hoverBg: 'hover:from-blue-50 hover:to-blue-100',
    hoverIconColor: 'group-hover:text-blue-700',
    hoverTextColor: 'group-hover:text-blue-800',
    hoverBorder: 'hover:border-blue-200',
    icon: (
      <svg
        className="w-5 h-5"
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={2}
          d="M7 4v16M17 4v16M3 8h4m10 0h4M3 12h18M3 16h4m10 0h4M4 20h16a1 1 0 001-1V5a1 1 0 00-1-1H4a1 1 0 00-1 1v14a1 1 0 001 1z"
        />
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={2}
          d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z"
        />
      </svg>
    ),
  },
  {
    label: 'Emergency',
    href: '/emergency',
    description: 'Quick emergency phrases',
    iconColor: 'text-red-600',
    hoverBg: 'hover:from-red-50 hover:to-orange-50',
    hoverIconColor: 'group-hover:text-red-700',
    hoverTextColor: 'group-hover:text-red-800',
    hoverBorder: 'hover:border-red-200',
    icon: (
      <svg
        className="w-5 h-5"
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={2}
          d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"
        />
        <circle cx="12" cy="12" r="9" strokeWidth={2} fill="none" />
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M12 8v4M12 16h.01" />
      </svg>
    ),
  },
  {
    label: 'About / How it Works',
    href: '/about',
    description: 'Learn about the system',
    iconColor: 'text-purple-600',
    hoverBg: 'hover:from-purple-50 hover:to-indigo-50',
    hoverIconColor: 'group-hover:text-purple-700',
    hoverTextColor: 'group-hover:text-purple-800',
    hoverBorder: 'hover:border-purple-200',
    icon: (
      <svg
        className="w-5 h-5"
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={2}
          d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"
        />
      </svg>
    ),
  },
];

export default function Sidebar({ isOpen = true, onClose, navItems = defaultNavItems }: SidebarProps) {
  return (
    <>
      {/* Overlay */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/40 backdrop-blur-sm z-30 animate-in fade-in duration-200"
          onClick={onClose}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed left-0 top-0 h-full w-72 bg-white shadow-2xl transform transition-all duration-300 ease-out z-40 ${
          isOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div className="flex flex-col h-full">
          {/* Sidebar Header */}
          <div className="relative bg-gradient-to-br from-white to-slate-50 border-b border-slate-200 h-16 flex items-center justify-between px-5">
            <h2 className="text-lg font-bold bg-gradient-to-r from-slate-900 to-slate-700 bg-clip-text text-transparent">Menu</h2>
            <button
              onClick={onClose}
              className="p-2 rounded-lg hover:bg-slate-100 transition-colors group"
              aria-label="Close sidebar"
            >
              <svg className="w-5 h-5 text-slate-600 group-hover:text-slate-900 transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>

          {/* Navigation Items */}
          <nav className="flex-1 overflow-y-auto p-5">
            <ul className="space-y-2">
              {navItems.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className={`group flex items-start gap-3 px-4 py-3.5 rounded-xl text-slate-700 text-sm hover:bg-gradient-to-r ${item.hoverBg || 'hover:from-blue-50 hover:to-indigo-50'} ${item.hoverTextColor || 'hover:text-blue-700'} transition-all duration-200 hover:shadow-sm border border-transparent ${item.hoverBorder || 'hover:border-blue-100'}`}
                    onClick={onClose}
                  >
                    <div className={`mt-0.5 ${item.iconColor || 'text-slate-500'} ${item.hoverIconColor || 'group-hover:text-blue-600'} transition-colors`}>
                      {item.icon}
                    </div>
                    <div className="flex-1">
                      <span className="block font-semibold">{item.label}</span>
                      {item.description && (
                        <span className={`text-xs text-slate-500 ${item.hoverIconColor || 'group-hover:text-blue-600'}/80`}>{item.description}</span>
                      )}
                    </div>
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Quick Tips */}
          <div className="border-t border-slate-200 bg-gradient-to-br from-slate-50 to-white p-5">
            <p className="text-xs font-bold text-slate-700 mb-3 flex items-center gap-2">
              <svg className="w-4 h-4 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              Quick Tips
            </p>
            <ul className="space-y-2.5 text-xs text-slate-600">
              <li className="flex gap-2 items-start">
                <span className="text-blue-600 font-bold">•</span>
                <span>Ensure good lighting</span>
              </li>
              <li className="flex gap-2 items-start">
                <span className="text-blue-600 font-bold">•</span>
                <span>Keep hands visible</span>
              </li>
              <li className="flex gap-2 items-start">
                <span className="text-blue-600 font-bold">•</span>
                <span>Hold gesture steady for a moment</span>
              </li>
            </ul>
          </div>

         
        </div>
      </aside>
    </>
  );
}
