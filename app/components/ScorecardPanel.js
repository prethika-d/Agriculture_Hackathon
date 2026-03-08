'use client';

import { useState, useEffect, useCallback } from 'react';
import { ENTITY_TYPES, STATES, CROPS, CROP_RATIOS, formatIndian, scorecardSteps } from '@/lib/constants';
import ProcessingOverlay from './ProcessingOverlay';

export default function ScorecardPanel() {
  const [entityType, setEntityType] = useState('Individual Farmer');
  const [applicantName, setApplicantName] = useState('Ramesh Kumar');
  const [state, setState] = useState('Maharashtra');
  const [district, setDistrict] = useState('Nashik');
  const [crop, setCrop] = useState('Onion');
  const [landHolding, setLandHolding] = useState('4.5');
  const [loanRequest, setLoanRequest] = useState('2,00,000');
  const [showResult, setShowResult] = useState(false);
  const [processing, setProcessing] = useState(false);
  const [result, setResult] = useState(null);
  const [fillWidth, setFillWidth] = useState(0);

  function formatLoanInput(value) {
    const raw = value.replace(/[^0-9]/g, '');
    if (raw === '') return '';
    return formatIndian(parseInt(raw, 10));
  }

  function handleLoanKeyDown(e) {
    const allowed = ['Backspace', 'Delete', 'ArrowLeft', 'ArrowRight', 'Tab', 'Home', 'End'];
    if (!(e.key >= '0' && e.key <= '9') && !allowed.includes(e.key)) e.preventDefault();
  }

  const handleComplete = useCallback(() => {
    const loanRaw = loanRequest.replace(/[^0-9]/g, '') || '200000';
    const loanNum = parseInt(loanRaw, 10);
    const d = CROP_RATIOS[crop] || CROP_RATIOS['Onion'];
    const recommended = Math.round((loanNum * d.ratio) / 1000) * 1000;
    const pct = ((d.score - 300) / 600) * 100;
    setResult({
      name: applicantName || 'Farmer',
      meta: entityType.toUpperCase().split(' ').slice(0, 2).join(' ') + ' · ' + district.toUpperCase() + ', ' + state.toUpperCase() + ' · ' + crop.toUpperCase(),
      score: d.score, risk: d.risk, riskClass: d.riskClass, recommended, loanNum, rate: d.rate, tenure: d.tenure, pct, landHolding: landHolding || '4.5',
    });
    setProcessing(false);
    setShowResult(true);
  }, [applicantName, crop, district, entityType, landHolding, loanRequest, state]);

  useEffect(() => {
    if (showResult && result) {
      const t = setTimeout(() => setFillWidth(result.pct), 100);
      return () => clearTimeout(t);
    }
  }, [showResult, result]);

  const signals = result ? [
    { icon: '🛰️', name: 'Satellite NDVI', val: '0.72', sub: 'Healthy crop index', cls: 'border-green-500' },
    { icon: '🌧️', name: 'Rainfall Index', val: '98%', sub: 'Normal season', cls: 'border-green-500' },
    { icon: '📊', name: 'Mandi Trend', val: '-12%', sub: `Price dip (${crop.toLowerCase()})`, cls: 'border-amber-500' },
    { icon: '📜', name: 'Land Records', val: 'Verified', sub: `${result.landHolding} ac · Bhulekh`, cls: 'border-green-500' },
    { icon: '🌾', name: 'Crop History', val: '5 Seasons', sub: 'Consistent yield', cls: 'border-green-500' },
    { icon: '🔥', name: 'Drought Risk', val: 'Moderate', sub: 'Next 90 days', cls: 'border-amber-500' },
    { icon: '🛡️', name: 'Crop Insurance', val: 'Active', sub: 'PMFBY enrolled', cls: 'border-green-500' },
    { icon: '💳', name: 'Past Defaults', val: '1 Instance', sub: '2021 KCC loan', cls: 'border-[#f44336]' },
  ] : [];

  const riskBadgeColors = {
    'risk-low': 'text-[#1b5e20] bg-[#e8f5e9] border-[#4caf50]',
    'risk-medium': 'text-[#e65100] bg-[#fff3e0] border-[#ff9800]',
    'risk-high': 'text-[#b71c1c] bg-[#ffebee] border-[#f44336]',
  };

  return (
    <>
      <ProcessingOverlay isOpen={processing} title="Processing" steps={scorecardSteps} onComplete={handleComplete} />

      <div className="scorecard-grid grid grid-cols-[340px_1fr] min-h-[680px]">
        {/* Sidebar */}
        <div className="sidebar-glow bg-green-950 p-8 relative overflow-hidden">
          <h2 className="font-playfair text-[1.3rem] text-white font-bold mb-1">Applicant Profile</h2>
          <p className="text-[0.78rem] text-white/[0.45] mb-8 leading-relaxed">Enter applicant details to generate the AI credit scorecard.</p>

          {[
            { label: 'Entity Type', type: 'select', value: entityType, onChange: setEntityType, options: ENTITY_TYPES },
            { label: 'Applicant / FPO Name', type: 'text', value: applicantName, onChange: setApplicantName, placeholder: 'e.g. Ramesh Kumar / Vidarbha FPO' },
            { label: 'State', type: 'select', value: state, onChange: setState, options: STATES },
            { label: 'District', type: 'text', value: district, onChange: setDistrict, placeholder: 'e.g. Nashik' },
            { label: 'Primary Crop', type: 'select', value: crop, onChange: setCrop, options: CROPS },
            { label: 'Land Holding (Acres)', type: 'number', value: landHolding, onChange: setLandHolding, placeholder: 'e.g. 4.5' },
          ].map((f, i) => (
            <div key={i} className="mb-5">
              <label className="block text-[0.7rem] font-semibold uppercase tracking-[0.1em] text-white/50 mb-1.5">{f.label}</label>
              {f.type === 'select' ? (
                <select className="form-control" value={f.value} onChange={(e) => f.onChange(e.target.value)}>
                  {f.options.map((o) => <option key={o}>{o}</option>)}
                </select>
              ) : (
                <input className="form-control" type={f.type} placeholder={f.placeholder} value={f.value} onChange={(e) => f.onChange(e.target.value)} />
              )}
            </div>
          ))}

          {/* Loan Amount */}
          <div className="mb-5">
            <label className="block text-[0.7rem] font-semibold uppercase tracking-[0.1em] text-white/50 mb-1.5">Loan Amount Requested (₹)</label>
            <div className="relative">
              <span className="absolute left-2.5 top-1/2 -translate-y-1/2 text-white/50 text-[0.85rem] pointer-events-none">₹</span>
              <input className="form-control !pl-7" type="text" placeholder="e.g. 2,00,000" value={loanRequest} onChange={(e) => setLoanRequest(formatLoanInput(e.target.value))} onKeyDown={handleLoanKeyDown} />
            </div>
            <div className="text-[0.62rem] text-white/30 mt-1 pl-0.5">Enter amount in Indian format (e.g. 1,50,000)</div>
          </div>

          <button onClick={() => setProcessing(true)} className="w-full py-3.5 bg-gradient-to-br from-green-600 to-green-500 border-none rounded-[10px] text-white font-sans text-[0.9rem] font-semibold cursor-pointer flex items-center justify-center gap-2 mt-6 transition-all shadow-[0_4px_20px_rgba(46,125,50,0.4)] hover:-translate-y-0.5 hover:shadow-[0_8px_28px_rgba(46,125,50,0.5)] active:translate-y-0">
            ⚡ Submit
          </button>
        </div>

        {/* Main */}
        <div className="p-8 bg-cream overflow-y-auto">
          {!showResult ? (
            <div className="flex flex-col items-center justify-center h-full min-h-[400px] text-txt-light text-center">
              <div className="text-[3.5rem] mb-4 opacity-30">🌾</div>
              <p className="text-[0.9rem] opacity-60 max-w-[260px] leading-relaxed">
                Fill in the applicant details and click <strong>Submit</strong> to generate the credit scorecard.
              </p>
            </div>
          ) : result && (
            <div className="animate-fade-in">
              {/* Header */}
              <div className="flex items-start justify-between mb-7 flex-wrap gap-4">
                <div>
                  <h3 className="font-playfair text-[1.4rem] font-bold text-txt-dark mb-0.5">{result.name}</h3>
                  <p className="text-[0.78rem] text-txt-light font-mono">{result.meta}</p>
                </div>
                <div className={`px-5 py-2 rounded-[40px] font-mono text-[0.8rem] font-medium tracking-[0.06em] border-2 ${riskBadgeColors[result.riskClass]}`}>
                  {result.risk} RISK
                </div>
              </div>

              {/* Score Meter */}
              <div className="bg-white rounded-[14px] p-6 mb-5 shadow-card">
                <div className="flex justify-between items-center mb-4">
                  <h4 className="text-[0.75rem] font-semibold uppercase tracking-[0.1em] text-txt-light">AI Credit Score</h4>
                  <div className="font-playfair text-[2.2rem] font-black text-green-600">{result.score}</div>
                </div>
                <div className="h-3 bg-cream-dark rounded-md overflow-hidden mb-2">
                  <div className="meter-bar-fill" style={{ width: `${fillWidth}%` }} />
                </div>
                <div className="flex justify-between font-mono text-[0.62rem] text-txt-light">
                  <span>300</span><span>450</span><span>600</span><span>750</span><span>900</span>
                </div>
              </div>

              {/* Signal Cards */}
              <div className="signal-cards-grid grid grid-cols-[repeat(auto-fit,minmax(160px,1fr))] gap-3 mb-5">
                {signals.map((s, i) => (
                  <div key={i} className={`bg-white rounded-xl p-4 shadow-card border-l-4 transition-transform hover:-translate-y-0.5 ${s.cls}`}>
                    <div className="text-[1.3rem] mb-1.5">{s.icon}</div>
                    <div className="text-[0.68rem] font-semibold uppercase tracking-[0.08em] text-txt-light mb-0.5">{s.name}</div>
                    <div className="font-playfair text-[1.1rem] font-bold text-txt-dark">{s.val}</div>
                    <div className="text-[0.65rem] text-txt-light mt-0.5">{s.sub}</div>
                  </div>
                ))}
              </div>

              {/* Loan Recommendation */}
              <div className="loan-rec-wrap bg-gradient-to-br from-green-900 to-green-800 rounded-[14px] p-6 flex items-center justify-between gap-6 flex-wrap">
                <div>
                  <h4 className="font-mono text-[0.68rem] text-white/50 uppercase tracking-[0.1em] mb-1">Recommended Loan Amount</h4>
                  <div className="font-playfair text-[2.4rem] font-black text-amber-400">
                    ₹{formatIndian(result.recommended)}{' '}
                    <span className="text-base text-white/60 font-sans font-normal">/ Requested ₹{formatIndian(result.loanNum)}</span>
                  </div>
                </div>
                <div className="flex gap-4">
                  {[
                    { val: result.rate, lbl: 'Interest Rate' },
                    { val: result.tenure, lbl: 'Tenure' },
                    { val: result.risk, lbl: 'Risk Tier' },
                  ].map((d, i) => (
                    <div key={i} className="bg-white/[0.07] rounded-lg py-2.5 px-4 text-center">
                      <div className="font-mono text-[0.9rem] text-amber-300 font-medium">{d.val}</div>
                      <div className="text-[0.62rem] text-white/40 uppercase tracking-[0.06em]">{d.lbl}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </>
  );
}
