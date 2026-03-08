'use client';

import { useState } from 'react';
import ScorecardPanel from './ScorecardPanel';
import DocIntelPanel from './DocIntelPanel';

export default function TabSwitcher() {
  const [activeTab, setActiveTab] = useState('scorecard');

  return (
    <div className="max-w-[1200px] mx-auto mt-12 px-6">
      {/* Tab buttons */}
      <div className="flex bg-white rounded-t-2xl border border-cream-dark border-b-0 overflow-hidden shadow-card">
        <button
          className={`flex-1 py-[1.1rem] px-6 border-none cursor-pointer flex items-center justify-center gap-2.5 font-sans text-[0.9rem] font-medium transition-all border-b-[3px] ${
            activeTab === 'scorecard'
              ? 'bg-cream text-green-700 border-b-green-600 font-semibold'
              : 'bg-transparent text-txt-light border-b-transparent hover:bg-cream hover:text-txt-dark'
          }`}
          onClick={() => setActiveTab('scorecard')}
        >
          <div className={`w-7 h-7 rounded-lg flex items-center justify-center text-sm ${
            activeTab === 'scorecard' ? 'bg-green-500/20' : 'bg-green-500/10'
          }`}>🌾</div>
          <div className="flex flex-col items-start">
            <span>Agri Credit Scorecard</span>
            <span className="tab-sub-label text-[0.68rem] opacity-60 font-normal">Creditworthiness Assessment</span>
          </div>
        </button>
        <button
          className={`flex-1 py-[1.1rem] px-6 border-none cursor-pointer flex items-center justify-center gap-2.5 font-sans text-[0.9rem] font-medium transition-all border-b-[3px] ${
            activeTab === 'docint'
              ? 'bg-cream text-green-700 border-b-green-600 font-semibold'
              : 'bg-transparent text-txt-light border-b-transparent hover:bg-cream hover:text-txt-dark'
          }`}
          onClick={() => setActiveTab('docint')}
        >
          <div className={`w-7 h-7 rounded-lg flex items-center justify-center text-sm ${
            activeTab === 'docint' ? 'bg-amber-400/20' : 'bg-amber-400/10'
          }`}>📄</div>
          <div className="flex flex-col items-start">
            <span>Document Intelligence</span>
            <span className="tab-sub-label text-[0.68rem] opacity-60 font-normal">KYC & Loan Document Verification</span>
          </div>
        </button>
      </div>

      {/* Panels */}
      <div className="bg-white border border-cream-dark border-t-0 rounded-b-2xl shadow-card overflow-hidden">
        <div className={activeTab === 'scorecard' ? 'block' : 'hidden'}>
          <ScorecardPanel />
        </div>
        <div className={activeTab === 'docint' ? 'block' : 'hidden'}>
          <DocIntelPanel />
        </div>
      </div>
    </div>
  );
}
