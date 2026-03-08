'use client';

import { useEffect, useRef, useState } from 'react';

export default function ProcessingOverlay({ isOpen, title, steps, onComplete }) {
  const [currentStep, setCurrentStep] = useState(-1);
  const [stepStates, setStepStates] = useState([]);
  const timerRef = useRef(null);

  useEffect(() => {
    if (!isOpen || !steps?.length) {
      setCurrentStep(-1);
      setStepStates([]);
      return;
    }

    const init = steps.map(() => 'pending');
    init[0] = 'active';
    setStepStates(init);
    setCurrentStep(0);

    let step = 0;
    const total = title === 'Processing' ? 2400 : 2800;
    const interval = total / steps.length;

    timerRef.current = setInterval(() => {
      step++;
      if (step < steps.length) {
        setStepStates(prev => {
          const n = [...prev];
          n[step - 1] = 'done';
          n[step] = 'active';
          return n;
        });
        setCurrentStep(step);
      } else {
        clearInterval(timerRef.current);
        timerRef.current = null;
        onComplete?.();
      }
    }, interval);

    return () => { if (timerRef.current) clearInterval(timerRef.current); };
  }, [isOpen, steps, title, onComplete]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-green-950/85 z-[1000] flex items-center justify-center flex-col backdrop-blur-[4px]">
      <div className="bg-white rounded-[20px] py-10 px-12 text-center max-w-[360px] w-[90%]">
        {/* Spinner */}
        <div className="w-14 h-14 border-[3px] border-cream-dark border-t-green-500 rounded-full animate-spin-loader mx-auto mb-5" />
        <div className="font-playfair text-[1.2rem] font-bold text-txt-dark mb-1">
          {title}
        </div>
        <div className="text-[0.78rem] text-txt-light font-mono">
          {steps && currentStep >= 0 ? steps[currentStep] : 'Initializing...'}
        </div>
        <div className="text-left mt-5 flex flex-col gap-2">
          {steps?.map((s, i) => {
            const st = stepStates[i];
            return (
              <div
                key={i}
                className={`flex items-center gap-2 text-[0.75rem] py-1.5 px-3 rounded-md ${
                  st === 'done'
                    ? 'text-green-700 bg-green-300/15'
                    : st === 'active'
                    ? 'text-txt-dark bg-cream'
                    : 'text-txt-light'
                }`}
              >
                <div
                  className={`w-2 h-2 rounded-full shrink-0 ${
                    st === 'done'
                      ? 'bg-green-500'
                      : st === 'active'
                      ? 'bg-amber-400 animate-pulse-dot-fast'
                      : 'bg-cream-dark'
                  }`}
                />
                <span>{s}</span>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
