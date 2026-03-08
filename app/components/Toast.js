'use client';

import { useEffect, useState } from 'react';

export default function Toast({ message, type = 'success', onDone }) {
  const [visible, setVisible] = useState(true);
  const [fading, setFading] = useState(false);

  useEffect(() => {
    const t1 = setTimeout(() => setFading(true), 3200);
    const t2 = setTimeout(() => { setVisible(false); onDone?.(); }, 3600);
    return () => { clearTimeout(t1); clearTimeout(t2); };
  }, [onDone]);

  if (!visible) return null;
  const ok = type === 'success';

  return (
    <div
      className={`fixed bottom-6 right-6 z-[9998] px-4 py-2.5 rounded-[10px] text-[0.8rem] max-w-[320px] font-sans animate-toast-in border-l-4 ${
        ok ? 'border-green-400 bg-[#f1f8f1] text-[#1b5e20]' : 'border-[#f44336] bg-[#fff5f5] text-[#b71c1c]'
      }`}
      style={{
        boxShadow: '0 8px 32px rgba(0,0,0,0.18)',
        opacity: fading ? 0 : 1,
        transition: fading ? 'opacity 0.4s' : 'none',
      }}
      dangerouslySetInnerHTML={{ __html: message }}
    />
  );
}
