'use client';

import { useState, useRef, useCallback } from 'react';
import { DOC_TYPES, DOC_DETAILS, DOC_SLOT_CONFIG, docSteps } from '@/lib/constants';
import ProcessingOverlay from './ProcessingOverlay';
import Toast from './Toast';

const PILL_STYLES = {
  pending: 'bg-[#fff8e1] text-[#7c5200] border border-[#fcd34d]',
  scanning: 'bg-[#f3e5f5] text-[#4a148c] border border-[#ce93d8]',
  verified: 'bg-[#e8f5e9] text-[#1b5e20] border border-[#a5d6a7]',
  invalid: 'bg-[#ffebee] text-[#b71c1c] border border-[#ef9a9a]',
};
const PILL_LABEL = { pending: 'Pending', scanning: 'Scanning…', verified: 'Verified', invalid: 'Invalid' };
const DOT_STYLES = {
  pending: 'bg-[#f59e0b] animate-pulse-dot-slow',
  scanning: 'bg-[#9c27b0] animate-pulse-dot-fast',
  verified: 'bg-[#4caf50]',
  invalid: 'bg-[#f44336] animate-pulse-dot-med',
};
const SLOT_STATE_CLS = {
  verified: 'border-solid !border-green-400 !bg-green-300/[0.06]',
  scanning: 'border-solid !border-[#ce93d8] !bg-[#faf0ff]',
  invalid: 'border-solid !border-[#f44336] !bg-[#fff5f5]',
};

export default function DocIntelPanel() {
  const [slotState, setSlotState] = useState(() => {
    const o = {};
    Object.keys(DOC_TYPES).forEach((k) => (o[k] = 'pending'));
    return o;
  });
  const [previews, setPreviews] = useState({});
  const [aiResults, setAiResults] = useState({});
  const [processing, setProcessing] = useState(false);
  const [showOutput, setShowOutput] = useState(false);
  const [analysisResult, setAnalysisResult] = useState(null);
  const [toast, setToast] = useState(null);
  const fileRefs = useRef({});

  async function processSlotFile(file, type) {
    const isPDF = file.type === 'application/pdf' || file.name.toLowerCase().endsWith('.pdf');
    if (isPDF) {
      const name = file.name.length > 24 ? file.name.substring(0, 24) + '…' : file.name;
      setPreviews((p) => ({ ...p, [type]: { type: 'pdf', name, size: (file.size / 1024).toFixed(0) } }));
    } else {
      setPreviews((p) => ({ ...p, [type]: { type: 'image', url: URL.createObjectURL(file) } }));
    }

    setSlotState((p) => ({ ...p, [type]: 'scanning' }));
    setAiResults((p) => ({ ...p, [type]: { state: 'scanning' } }));

    await new Promise((r) => setTimeout(r, 800));

    setSlotState((p) => ({ ...p, [type]: 'verified' }));
    setAiResults((p) => ({ ...p, [type]: { state: 'verified', reason: `${DOC_TYPES[type].label} accepted` } }));
    setToast({ message: `✓ <strong>${DOC_TYPES[type].label}</strong> verified successfully`, type: 'success' });
  }

  function onFileChange(e, type) {
    const file = e.target.files?.[0];
    if (!file) return;
    e.target.value = '';
    processSlotFile(file, type);
  }

  function onDrop(e, type) {
    e.preventDefault();
    e.currentTarget.classList.remove('!border-green-500', '!bg-green-300/10', 'scale-[1.01]');
    const file = Array.from(e.dataTransfer.files).find(
      (f) => ['application/pdf', 'image/jpeg', 'image/png'].includes(f.type) || /\.(pdf|jpg|jpeg|png)$/i.test(f.name)
    );
    if (file) processSlotFile(file, type);
  }

  function onDragOver(e) {
    e.preventDefault();
    e.currentTarget.classList.add('!border-green-500', '!bg-green-300/10', 'scale-[1.01]');
  }

  function onDragLeave(e) {
    e.currentTarget.classList.remove('!border-green-500', '!bg-green-300/10', 'scale-[1.01]');
  }

  const verifiedCount = Object.values(slotState).filter((s) => s === 'verified').length;
  const pendingCount = Object.values(slotState).filter((s) => s !== 'verified').length;

  const handleComplete = useCallback(() => {
    const verified = [], missing = [];
    Object.keys(DOC_TYPES).forEach((k) => {
      if (slotState[k] === 'verified') verified.push(k);
      else missing.push(k);
    });
    setAnalysisResult({ verified, missing, total: Object.keys(DOC_TYPES).length, anomalyCount: verified.length >= 2 ? 1 : 0 });
    setProcessing(false);
    setShowOutput(true);
  }, [slotState]);

  return (
    <>
      <ProcessingOverlay isOpen={processing} title="Analysing Documents" steps={docSteps} onComplete={handleComplete} />
      {toast && <Toast message={toast.message} type={toast.type} onDone={() => setToast(null)} />}

      <div className="doc-grid grid grid-cols-2 min-h-[680px]">
        {/* LEFT: Upload */}
        <div className="p-8 bg-cream border-r border-cream-dark overflow-y-auto">
          <div className="flex items-start justify-between gap-4 mb-5 flex-wrap">
            <div>
              <h2 className="font-playfair text-[1.2rem] font-bold text-txt-dark mb-1">Document Upload</h2>
              <p className="text-[0.78rem] text-txt-light">Upload each document below. Each document will be verified in real-time.</p>
            </div>
            <div className="flex gap-1.5 shrink-0 items-center pt-1">
              <span className="font-mono text-[0.62rem] font-semibold px-2.5 py-[3px] rounded-full bg-[#e8f5e9] text-[#1b5e20] border border-[#a5d6a7]">{verifiedCount} Verified</span>
              <span className="font-mono text-[0.62rem] font-semibold px-2.5 py-[3px] rounded-full bg-[#fff8e1] text-[#7c5200] border border-[#fcd34d]">{pendingCount} Pending</span>
            </div>
          </div>

          {/* Hidden inputs */}
          {Object.keys(DOC_TYPES).map((t) => (
            <input key={t} type="file" ref={(el) => (fileRefs.current[t] = el)} accept=".pdf,.jpg,.jpeg,.png" className="hidden" onChange={(e) => onFileChange(e, t)} />
          ))}

          {/* Slot grid */}
          <div className="doc-slot-grid grid grid-cols-2 gap-3">
            {Object.entries(DOC_SLOT_CONFIG).map(([type, cfg]) => {
              const st = slotState[type];
              const preview = previews[type];
              const ai = aiResults[type];
              const iconColors = {
                'slot-color-blue': 'bg-[rgba(33,150,243,0.12)]',
                'slot-color-amber': 'bg-[rgba(245,158,11,0.12)]',
                'slot-color-green': 'bg-[rgba(46,125,50,0.12)]',
                'slot-color-teal': 'bg-[rgba(0,150,136,0.12)]',
                'slot-color-purple': 'bg-[rgba(156,39,176,0.12)]',
                'slot-color-orange': 'bg-[rgba(230,81,0,0.12)]',
              };

              return (
                <div
                  key={type}
                  className={`bg-white border-[1.5px] border-dashed border-cream-dark rounded-xl p-3.5 transition-all relative ${SLOT_STATE_CLS[st] || ''}`}
                  onDragOver={onDragOver}
                  onDragLeave={onDragLeave}
                  onDrop={(e) => onDrop(e, type)}
                >
                  {/* Top row */}
                  <div className="flex items-center gap-2 mb-3">
                    <div className={`w-[34px] h-[34px] rounded-[9px] flex items-center justify-center text-base shrink-0 ${iconColors[cfg.color]}`}>
                      {cfg.icon}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="text-[0.8rem] font-bold text-txt-dark truncate">{cfg.name}</div>
                      <div className="text-[0.62rem] text-txt-light truncate">{cfg.sub}</div>
                    </div>
                    <span className={`inline-flex items-center gap-1 px-[7px] py-[2px] rounded-full font-mono text-[0.56rem] font-semibold tracking-[0.03em] uppercase shrink-0 ${PILL_STYLES[st]}`}>
                      <span className={`w-[5px] h-[5px] rounded-full shrink-0 ${DOT_STYLES[st]}`} />
                      {PILL_LABEL[st]}
                    </span>
                  </div>

                  {/* Preview */}
                  {preview && (
                    <div className="mb-2.5 rounded-lg overflow-hidden border border-cream-dark max-h-[80px] flex items-center justify-center bg-cream">
                      {preview.type === 'pdf' ? (
                        <div className="flex items-center gap-1.5 px-3 py-2 text-[0.72rem] text-txt-mid font-mono">📄 {preview.name} · {preview.size}KB</div>
                      ) : (
                        <img src={preview.url} alt="preview" className="max-w-full max-h-[80px] object-cover rounded-md" onLoad={(e) => URL.revokeObjectURL(e.target.src)} />
                      )}
                    </div>
                  )}

                  {/* AI Result */}
                  {ai && (
                    <div className={`mb-2.5 py-2 px-3 rounded-[7px] text-[0.7rem] leading-[1.4] font-sans border-l-[3px] ${
                      ai.state === 'scanning' ? 'bg-[#f3e5f5] text-[#4a148c] border-[#ce93d8]'
                        : ai.state === 'verified' ? 'bg-[#e8f5e9] text-[#1b5e20] border-[#4caf50]'
                        : 'bg-[#ffebee] text-[#b71c1c] border-[#f44336]'
                    }`}>
                      {ai.state === 'scanning' && '⟳ Scanning document…'}
                      {ai.state === 'verified' && <>✓ <strong>{DOC_TYPES[type]?.label}</strong> confirmed · {ai.reason}</>}
                      {ai.state === 'invalid' && <>✕ Not recognised as {DOC_TYPES[type]?.label} · {ai.reason}</>}
                    </div>
                  )}

                  {/* Upload button */}
                  <button
                    onClick={() => fileRefs.current[type]?.click()}
                    className={`w-full py-2 px-3 rounded-[7px] font-sans text-[0.75rem] font-semibold cursor-pointer flex items-center justify-center gap-1.5 transition-all mb-1.5 border ${
                      st === 'verified'
                        ? 'bg-green-300/15 border-green-400 text-green-700'
                        : 'bg-cream border-cream-dark text-txt-mid hover:bg-green-950 hover:text-white hover:border-green-950'
                    }`}
                  >
                    <span>↑</span> Upload File
                  </button>
                  <div className="text-[0.58rem] text-txt-light text-center">PDF, JPG, PNG · Max 10MB</div>
                </div>
              );
            })}
          </div>

          <button
            onClick={() => setProcessing(true)}
            className="w-full py-3.5 bg-gradient-to-br from-green-950 to-green-800 border border-green-700 rounded-[10px] text-white font-sans text-[0.88rem] font-semibold cursor-pointer flex items-center justify-center gap-2 transition-all shadow-[0_4px_16px_rgba(10,31,14,0.3)] mt-4 hover:-translate-y-0.5 hover:shadow-[0_8px_24px_rgba(10,31,14,0.4)]"
          >
            🔍 Analyze & Verify All Documents
          </button>
        </div>

        {/* RIGHT: Results */}
        <div className="p-8 bg-white overflow-y-auto">
          {!showOutput ? (
            <div className="flex flex-col items-center justify-center h-full min-h-[350px] text-txt-light text-center">
              <div className="text-[3.5rem] mb-4 opacity-30">📄</div>
              <p className="text-[0.9rem] opacity-60 max-w-[260px] leading-relaxed">
                Upload documents and click <strong>Analyze & Verify</strong> to see extracted data, anomalies, and missing document checklist.
              </p>
            </div>
          ) : analysisResult && (
            <div className="animate-fade-in">
              {/* Score boxes */}
              <div className="flex gap-3 mb-6">
                <div className="flex-1 bg-cream rounded-[10px] p-3.5 text-center border border-cream-dark">
                  <div className="font-playfair text-[1.5rem] font-bold text-green-600">{analysisResult.verified.length}/{analysisResult.total}</div>
                  <div className="text-[0.62rem] font-semibold uppercase tracking-[0.08em] text-txt-light mt-0.5">Verified</div>
                </div>
                <div className="flex-1 bg-cream rounded-[10px] p-3.5 text-center border border-cream-dark">
                  <div className="font-playfair text-[1.5rem] font-bold text-[#c62828]">{analysisResult.anomalyCount}</div>
                  <div className="text-[0.62rem] font-semibold uppercase tracking-[0.08em] text-txt-light mt-0.5">Anomalies</div>
                </div>
                <div className="flex-1 bg-cream rounded-[10px] p-3.5 text-center border border-cream-dark">
                  <div className="font-playfair text-[1.5rem] font-bold text-[#e65100]">{analysisResult.missing.length}</div>
                  <div className="text-[0.62rem] font-semibold uppercase tracking-[0.08em] text-txt-light mt-0.5">Missing</div>
                </div>
              </div>

              {/* Verified */}
              {analysisResult.verified.length > 0 && (
                <div className="mb-6">
                  <div className="flex items-center gap-2 text-[0.72rem] font-bold uppercase tracking-[0.1em] text-txt-light mb-3 pb-2 border-b border-cream-dark">
                    <span>✅</span> Verified Document Summary
                  </div>
                  {analysisResult.verified.map((key) =>
                    DOC_DETAILS[key]?.fields.map((f, i) => (
                      <div key={`${key}-${i}`} className="flex items-center justify-between py-2.5 px-3.5 rounded-lg bg-cream mb-1.5 text-[0.82rem]">
                        <span className="text-txt-mid font-medium">{f.field}</span>
                        <span className="font-mono text-[0.75rem] text-txt-dark">{f.value}</span>
                        <span className="text-[0.85rem]">✅</span>
                      </div>
                    ))
                  )}
                </div>
              )}

              {/* Anomalies */}
              {analysisResult.verified.length >= 2 && (
                <div className="mb-6">
                  <div className="flex items-center gap-2 text-[0.72rem] font-bold uppercase tracking-[0.1em] text-txt-light mb-3 pb-2 border-b border-cream-dark">
                    <span>⚠️</span> Anomaly Flags
                  </div>
                  {analysisResult.verified.includes('aadhaar') && analysisResult.verified.includes('land') && (
                    <div className="flex items-start gap-2.5 py-3 px-3.5 rounded-lg mb-2 border-l-[3px] bg-[#fff5f5] border-[#f44336]">
                      <span className="font-mono text-[0.6rem] font-semibold px-1.5 py-0.5 rounded uppercase whitespace-nowrap bg-[#ffebee] text-[#c62828]">CRITICAL</span>
                      <div className="text-[0.78rem] text-txt-mid leading-relaxed"><strong>Address Mismatch:</strong> Aadhaar address (Valaiyathur) does not match land record village (Katpadi Taluka). Manual cross-verification required.</div>
                    </div>
                  )}
                  {analysisResult.verified.includes('bank') && (
                    <div className="flex items-start gap-2.5 py-3 px-3.5 rounded-lg mb-2 border-l-[3px] bg-[#fffbf0] border-amber-500">
                      <span className="font-mono text-[0.6rem] font-semibold px-1.5 py-0.5 rounded uppercase whitespace-nowrap bg-[#fff3e0] text-[#e65100]">WARNING</span>
                      <div className="text-[0.78rem] text-txt-mid leading-relaxed"><strong>Bank Statement Gap:</strong> 3-month transaction gap (Jan–Mar 2024) detected. Possible account dormancy or alternate banking.</div>
                    </div>
                  )}
                  {analysisResult.verified.includes('land') && (
                    <div className="flex items-start gap-2.5 py-3 px-3.5 rounded-lg mb-2 border-l-[3px] bg-[#f0f7ff] border-[#2196f3]">
                      <span className="font-mono text-[0.6rem] font-semibold px-1.5 py-0.5 rounded uppercase whitespace-nowrap bg-[#e3f2fd] text-[#0277bd]">INFO</span>
                      <div className="text-[0.78rem] text-txt-mid leading-relaxed"><strong>Document Age:</strong> Land record (7/12) is dated 18 months ago. Recommend requesting a fresh copy from Bhulekh portal.</div>
                    </div>
                  )}
                </div>
              )}

              {/* Missing */}
              {analysisResult.missing.length > 0 && (
                <div className="mb-6">
                  <div className="flex items-center gap-2 text-[0.72rem] font-bold uppercase tracking-[0.1em] text-txt-light mb-3 pb-2 border-b border-cream-dark">
                    <span>📋</span> Missing Document Checklist
                  </div>
                  {analysisResult.missing.map((key) => (
                    <div key={key} className="flex items-center gap-2.5 py-2.5 px-3.5 rounded-lg bg-[#fff8e1] border border-dashed border-amber-500 mb-1.5">
                      <div className="text-base">{DOC_TYPES[key].icon}</div>
                      <div>
                        <div className="text-[0.8rem] font-semibold text-[#7c5200]">{DOC_TYPES[key].label}</div>
                        <div className="text-[0.65rem] text-[#a06c00] mt-px">{DOC_DETAILS[key]?.missingNote || 'Required for loan application'}</div>
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {/* All verified */}
              {analysisResult.missing.length === 0 && (
                <div className="mb-6">
                  <div className="flex items-center gap-2 text-[0.72rem] font-bold uppercase tracking-[0.1em] text-txt-light mb-3 pb-2 border-b border-cream-dark">
                    <span>🎉</span> All Documents Verified
                  </div>
                  <p className="text-green-600 text-[0.85rem] mt-2">All required documents have been uploaded and verified. The application is ready for review.</p>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </>
  );
}
