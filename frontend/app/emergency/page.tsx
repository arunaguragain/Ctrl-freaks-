'use client';

import { useState } from 'react';

interface EmergencyPhrase {
  english: string;
  nepali: string;
  icon: React.ReactNode;
  color: string;
}

interface EmergencyContact {
  name: string;
  phone: string;
  icon: React.ReactNode;
  color: string;
}

const emergencyContacts: EmergencyContact[] = [
  {
    name: 'Ambulance',
    phone: '112',
    color: 'bg-slate-100 hover:bg-slate-200 text-slate-900 border border-slate-300',
    icon: <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 3v2m6-2v2M9 19v2m6-2v2M5 9H3m2 6H3m18-6h-2m2 6h-2M7 19h10a2 2 0 002-2V7a2 2 0 00-2-2H7a2 2 0 00-2 2v10a2 2 0 002 2zM9 9h6v6H9V9z" /></svg>,
  },
  {
    name: 'Police',
    phone: '100',
    color: 'bg-slate-100 hover:bg-slate-200 text-slate-900 border border-slate-300',
    icon: <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" /></svg>,
  },
  {
    name: 'Fire',
    phone: '101',
    color: 'bg-slate-100 hover:bg-slate-200 text-slate-900 border border-slate-300',
    icon: <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 18.657A8 8 0 016.343 7.343S7 9 9 10c0-2 .5-5 2.986-7C14 5 16.09 5.777 17.656 7.343A7.975 7.975 0 0120 13a7.975 7.975 0 01-2.343 5.657z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.879 16.121A3 3 0 1012.015 11L11 14H9c0 .768.293 1.536.879 2.121z" /></svg>,
  },
  {
    name: 'Hospital',
    phone: '1166',
    color: 'bg-slate-100 hover:bg-slate-200 text-slate-900 border border-slate-300',
    icon: <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" /></svg>,
  },
];

const emergencyPhrases: EmergencyPhrase[] = [
  {
    english: 'I need a doctor',
    nepali: 'मलाई डाक्टर चाहिन्छ',
    color: 'bg-red-100 hover:bg-red-200 border-red-200 text-red-800',
    icon: <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" /></svg>,
  },
  {
    english: 'I am in pain',
    nepali: 'मलाई दुखाइ छ',
    color: 'bg-orange-100 hover:bg-orange-200 border-orange-200 text-orange-800',
    icon: <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" /></svg>,
  },
  {
    english: 'Help me',
    nepali: 'मलाई मदत गर्नुहोस्',
    color: 'bg-pink-100 hover:bg-pink-200 border-pink-200 text-pink-800',
    icon: <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" /></svg>,
  },
  {
    english: 'Emergency',
    nepali: 'आकस्मिक',
    color: 'bg-red-100 hover:bg-red-200 border-red-200 text-red-800',
    icon: <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" /></svg>,
  },
  {
    english: 'Call someone',
    nepali: 'कसैलाई बोलाउनुहोस्',
    color: 'bg-blue-100 hover:bg-blue-200 border-blue-200 text-blue-800',
    icon: <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" /></svg>,
  },
  {
    english: 'Cannot breathe',
    nepali: 'सास फेर्न सक्दिन',
    color: 'bg-red-100 hover:bg-red-200 border-red-200 text-red-800',
    icon: <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" /></svg>,
  },
  {
    english: 'Need ambulance',
    nepali: 'एम्बुलेन्स चाहिन्छ',
    color: 'bg-yellow-100 hover:bg-yellow-200 border-yellow-200 text-yellow-800',
    icon: <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 17h16M4 17a2 2 0 01-2-2v-3a2 2 0 012-2h12l4 4v1a2 2 0 01-2 2M4 17v1a2 2 0 002 2h10M9 17v1m6-1v1M6 13h4" /></svg>,
  },
  {
    english: 'Allergic reaction',
    nepali: 'एलर्जी प्रतिक्रिया भएको छ',
    color: 'bg-purple-100 hover:bg-purple-200 border-purple-200 text-purple-800',
    icon: <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 2a7 7 0 00-7 7c0 5 7 13 7 13s7-8 7-13a7 7 0 00-7-7zm0 9a2 2 0 110-4 2 2 0 010 4z" /></svg>,
  },
];

export default function Emergency() {
  const [speaking, setSpeaking] = useState<string | null>(null);
  const [language, setLanguage] = useState<'english' | 'nepali'>('nepali');

  const speakPhrase = (phrase: EmergencyPhrase) => {
    setSpeaking(phrase.english);
    if ('speechSynthesis' in window) {
      const text = language === 'english' ? phrase.english : phrase.nepali;
      const lang = language === 'english' ? 'en-US' : 'ne-NP';
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = lang;
      utterance.onend = () => setSpeaking(null);
      window.speechSynthesis.speak(utterance);
    }
    setTimeout(() => setSpeaking(null), 3000);
  };


  const getLangClass = (showOnLang: 'english' | 'nepali') => 
    language === showOnLang ? 'text-inherit' : 'opacity-75';

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50/30 flex flex-col">
      <div className="w-full flex-1 flex flex-col px-8 py-8">
        <div className="flex items-start justify-between mb-8">
          <div>
            <h1 className="text-2xl font-bold text-slate-900 mb-1">Emergency Communication</h1>
            <p className="text-slate-600 text-sm">Quick access to common emergency phrases. Click any button to speak the phrase aloud.</p>
          </div>
          
          <div className="flex gap-2 bg-slate-100 rounded-lg p-1 flex-shrink-0">
            {['english', 'nepali'].map((lang) => (
              <button 
                key={lang}
                onClick={() => setLanguage(lang as 'english' | 'nepali')}
                className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-all ${
                  language === lang ? 'bg-blue-600 text-white shadow-md' : 'text-slate-700 hover:bg-white'
                }`}
              >
                {lang === 'english' ? 'English' : 'नेपाली'}
              </button>
            ))}
          </div>
        </div>

        <div className="flex-1 flex flex-col min-h-0">
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-4 gap-3 mb-8">
            {emergencyPhrases.map((phrase) => (
              <button
                key={phrase.english}
                onClick={() => speakPhrase(phrase)}
                className={`${phrase.color} rounded-lg p-3 border-2 transition-all duration-300 transform hover:scale-110 hover:shadow-xl hover:-translate-y-1 active:scale-95 active:shadow-inner text-left flex flex-col gap-1.5 ${
                  speaking === phrase.english ? 'ring-4 ring-blue-400 scale-110 animate-pulse' : ''
                }`}
              >
                <div className="text-xl">{phrase.icon}</div>
                <div>
                  <p className={`font-bold text-sm ${getLangClass('english')}`}>{phrase.english}</p>
                  <p className={`text-xs leading-tight ${getLangClass('nepali')}`}>{phrase.nepali}</p>
                </div>
              </button>
            ))}
          </div>

          {/* Emergency Contacts Section */}
          <div className="bg-white rounded-xl shadow-md p-8">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-bold text-slate-900">Emergency Reference</h2>
              <p className="text-sm font-semibold text-red-700">SOS - Emergency Alert</p>
            </div>

            {/* Emergency Numbers Cards */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {emergencyContacts.map((contact) => (
                <div
                  key={contact.phone}
                  className="bg-slate-100 border border-slate-200 rounded-lg p-4 flex items-center gap-4 transition-all duration-200 hover:shadow-md"
                >
                  <div className="text-slate-600">{contact.icon}</div>
                  <div>
                    <div className="text-sm font-semibold text-slate-700">{contact.name}</div>
                    <div className="text-xl font-bold text-slate-900 font-mono">{contact.phone}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
