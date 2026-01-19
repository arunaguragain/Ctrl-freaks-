'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';

interface NavItem {
  label: string;
  href: string;
  description?: string;
  icon: React.ReactNode;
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
          d="M8 12h.01M12 12h.01M16 12h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
        />
      </svg>
    ),
  },
  {
    label: 'Emergency',
    href: '/emergency',
    description: 'Quick emergency phrases',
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
          d="M12 8v4m0 4v.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
        />
      </svg>
    ),
  },
  {
    label: 'About / How it Works',
    href: '/about',
    description: 'Learn about the system',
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
          d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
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
                    className="group flex items-start gap-3 px-4 py-3.5 rounded-xl text-slate-700 text-sm hover:bg-gradient-to-r hover:from-blue-50 hover:to-indigo-50 hover:text-blue-700 transition-all duration-200 hover:shadow-sm border border-transparent hover:border-blue-100"
                    onClick={onClose}
                  >
                    <div className="mt-0.5 text-slate-500 group-hover:text-blue-600 transition-colors">
                      {item.icon}
                    </div>
                    <div className="flex-1">
                      <span className="block font-semibold">{item.label}</span>
                      {item.description && (
                        <span className="text-xs text-slate-500 group-hover:text-blue-600/80">{item.description}</span>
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
                <span>Check confidence score</span>
              </li>
            </ul>
          </div>

         
        </div>
      </aside>
    </>
  );
}
