'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useRouter } from 'next/navigation';

interface NavbarProps {
  title?: string;
  subtitle?: string;
  onMenuToggle?: () => void;
}

const searchSuggestions = [
  { title: 'Interpreter', href: '/interpreter', icon: '🎥' },
  { title: 'Emergency', href: '/emergency', icon: '🚨' },
  { title: 'About', href: '/about', icon: 'ℹ️' },
  { title: 'Home', href: '/', icon: '🏠' },
];

export default function Navbar({ 
  title = 'Hear me', 
  subtitle = 'Nepali Sign Language Interpreter',
  onMenuToggle 
}: NavbarProps) {
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [showResults, setShowResults] = useState(false);
  const [showFAQ, setShowFAQ] = useState(false);
  const router = useRouter();

  const filteredResults = searchSuggestions.filter(item =>
    item.title.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (filteredResults.length > 0) {
      router.push(filteredResults[0].href);
      setIsSearchOpen(false);
      setSearchQuery('');
      setShowResults(false);
    }
  };

  return (
    <nav className="sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b border-slate-200/60 shadow-sm">
      <div className="flex items-center justify-between px-6 py-3">
        <div className="flex items-center gap-4">
          <button
            onClick={onMenuToggle}
            aria-label="Toggle sidebar"
            className="group relative inline-flex items-center justify-center rounded-xl p-2 hover:bg-gradient-to-br hover:from-blue-50 hover:to-indigo-50 focus:outline-none transition-all duration-200 hover:shadow-md"
          >
            <Image
              src="/images/HearMe.png.png"
              alt="HearMe logo"
              width={48}
              height={48}
              className="rounded-lg transition-transform group-hover:scale-105"
              priority
            />
          </button>
          <Link href="/" className="transition-colors hover:opacity-80">
            <h1 className="text-xl font-bold bg-gradient-to-r from-slate-900 to-slate-700 bg-clip-text text-transparent">{title}</h1>
            <p className="text-xs text-slate-600 font-medium">{subtitle}</p>
          </Link>
        </div>

        <div className="flex items-center gap-3">
          {/* Search Bar */}
          <div className="hidden md:flex items-center relative">
            {isSearchOpen ? (
              <div className="relative">
                <form onSubmit={handleSearch} className="flex items-center gap-2">
                  <div className="relative">
                    <input
                      type="text"
                      placeholder="Search pages..."
                      autoFocus
                      value={searchQuery}
                      onChange={(e) => {
                        setSearchQuery(e.target.value);
                        setShowResults(true);
                      }}
                      onBlur={() => {
                        setTimeout(() => {
                          setIsSearchOpen(false);
                          setSearchQuery('');
                          setShowResults(false);
                        }, 200);
                      }}
                      className="px-4 py-2 w-64 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all text-slate-900 bg-white"
                    />
                    {showResults && searchQuery && (
                      <div className="absolute top-full mt-2 w-full bg-white border border-slate-200 rounded-lg shadow-lg overflow-hidden z-50">
                        {filteredResults.length > 0 ? (
                          <>
                            <div className="px-4 py-2 bg-slate-50 border-b border-slate-200">
                              <p className="text-xs font-semibold text-slate-600">RESULTS</p>
                            </div>
                            {filteredResults.map((result) => (
                              <Link
                                key={result.href}
                                href={result.href}
                                className="flex items-center gap-3 px-4 py-3 hover:bg-slate-50 transition-colors border-b border-slate-100 last:border-b-0"
                                onClick={() => {
                                  setIsSearchOpen(false);
                                  setSearchQuery('');
                                  setShowResults(false);
                                }}
                              >
                                <span className="text-xl">{result.icon}</span>
                                <div>
                                  <p className="text-slate-900 font-medium text-sm">{result.title}</p>
                                  <p className="text-slate-500 text-xs">Navigate to {result.title}</p>
                                </div>
                                <span className="ml-auto text-xs text-slate-400">↵</span>
                              </Link>
                            ))}
                          </>
                        ) : (
                          <div className="px-4 py-6 text-center">
                            <p className="text-slate-500 text-sm">No pages found for "<strong>{searchQuery}</strong>"</p>
                            <p className="text-slate-400 text-xs mt-2">Try searching for "interpreter", "home", or "about"</p>
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                </form>
              </div>
            ) : (
              <button
                onClick={() => setIsSearchOpen(true)}
                className="p-2 rounded-lg hover:bg-slate-100 transition-colors group relative"
                aria-label="Search"
                title="Search (Ctrl+K)"
              >
                <svg className="w-5 h-5 text-slate-600 group-hover:text-slate-900" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
                <span className="absolute -bottom-8 left-1/2 transform -translate-x-1/2 bg-slate-900 text-white text-xs px-2 py-1 rounded whitespace-nowrap pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity">
                  Ctrl+K
                </span>
              </button>
            )}
          </div>

          <Link
            href="/emergency"
            className="px-3 py-2 rounded-lg border-2 border-red-500 text-red-600 hover:bg-red-50 transition-all duration-200 font-semibold text-sm flex items-center gap-2 hover:border-red-600 hover:shadow-md"
            title="Emergency Support"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M18.364 5.636l-3.536 3.536m0 5.656l3.536 3.536M9.172 9.172L5.636 5.636m3.536 9.192l-3.536 3.536M21 12a9 9 0 11-18 0 9 9 0 0118 0zm-5 0a4 4 0 11-8 0 4 4 0 018 0z" />
            </svg>
            Emergency
          </Link>

          {/* Quick Actions */}
          <Link
            href="/interpreter"
            className="hidden sm:flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-lg hover:shadow-lg hover:scale-105 transition-all duration-200 text-sm font-medium"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" />
            </svg>
            Start Interpreting
          </Link>

          {/* FAQ Button */}
          <div className="relative group">
            <button
              onClick={() => setShowFAQ(!showFAQ)}
              className="p-2 rounded-lg hover:bg-slate-100 transition-colors group"
              aria-label="FAQ"
              title="Frequently Asked Questions"
            >
              <svg className="w-5 h-5 text-slate-600 group-hover:text-slate-900" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </button>
            {showFAQ && (
              <div className="absolute top-full right-0 mt-2 w-80 bg-white border border-slate-200 rounded-lg shadow-lg p-4 z-50">
                <h3 className="font-bold text-slate-900 mb-4">Frequently Asked Questions</h3>
                <div className="space-y-3 max-h-96 overflow-y-auto">
                  <div className="pb-3 border-b border-slate-200">
                    <p className="font-semibold text-slate-900 text-sm">How do I start interpreting?</p>
                    <p className="text-slate-600 text-xs mt-1">Click the "Start Interpreting" button to access the camera feed and begin real-time translation.</p>
                  </div>
                  <div className="pb-3 border-b border-slate-200">
                    <p className="font-semibold text-slate-900 text-sm">What sign languages are supported?</p>
                    <p className="text-slate-600 text-xs mt-1">Currently supports Nepali Sign Language (NSL) with English translation.</p>
                  </div>
                  <div className="pb-3 border-b border-slate-200">
                    <p className="font-semibold text-slate-900 text-sm">Do I need internet connection?</p>
                    <p className="text-slate-600 text-xs mt-1">Yes, internet connection is required for real-time AI processing and translation.</p>
                  </div>
                  <div className="pb-3 border-b border-slate-200">
                    <p className="font-semibold text-slate-900 text-sm">Is my data private?</p>
                    <p className="text-slate-600 text-xs mt-1">All data is encrypted and only used for translation. We don't store personal information.</p>
                  </div>
                  <div>
                    <p className="font-semibold text-slate-900 text-sm">How accurate is the translation?</p>
                    <p className="text-slate-600 text-xs mt-1">Our AI model achieves 98% accuracy in recognizing NSL gestures under normal lighting conditions.</p>
                  </div>
                </div>
                <button
                  onClick={() => setShowFAQ(false)}
                  className="w-full mt-4 px-4 py-2 bg-slate-100 text-slate-700 rounded-lg hover:bg-slate-200 transition-colors text-sm font-medium"
                >
                  Close
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
}
