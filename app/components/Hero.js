export default function Hero() {
  return (
    <div className="hero-curve bg-green-950 pt-20 pb-16 px-8 text-center relative overflow-hidden">
      {/* Background pattern */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_50%_at_20%_40%,rgba(46,125,50,0.15)_0%,transparent_60%),radial-gradient(ellipse_60%_40%_at_80%_60%,rgba(245,158,11,0.08)_0%,transparent_60%)]" />
      {/* Grid */}
      <div className="absolute inset-0" style={{ backgroundImage: 'linear-gradient(rgba(46,125,50,0.08) 1px, transparent 1px), linear-gradient(90deg, rgba(46,125,50,0.08) 1px, transparent 1px)', backgroundSize: '40px 40px' }} />

      <div className="relative z-[2] max-w-[800px] mx-auto">
        <div className="inline-flex items-center gap-2 bg-[rgba(245,158,11,0.1)] border border-[rgba(245,158,11,0.3)] text-amber-300 font-mono text-[0.7rem] tracking-[0.15em] uppercase px-4 py-1.5 rounded-full mb-6 animate-fade-slide-down">
          ⚡ Loan Origination & Underwriting Suite
        </div>
        <h2 className="font-playfair text-[clamp(2.2rem,5vw,3.8rem)] font-black text-white leading-[1.1] tracking-[-0.03em] mb-5 animate-fade-slide-down-1">
          Agri Credit Intelligence<br />
          for <em className="not-italic text-amber-400">Farmers &amp; FPOs</em>
        </h2>
        <p className="text-[1.05rem] text-white/60 max-w-[560px] mx-auto mb-10 leading-[1.7] animate-fade-slide-down-2">
          AI-powered creditworthiness assessment and document verification to
          accelerate rural loan origination with non-traditional data signals.
        </p>
        <div className="flex justify-center gap-10 flex-wrap animate-fade-slide-down-3">
          {[
            { val: '94%', lbl: 'Accuracy Rate' },
            { val: '3 min', lbl: 'Avg. Processing' },
            { val: '5 Lac+', lbl: 'Farmers Assessed' },
          ].map((s, i) => (
            <div key={i} className="text-center">
              <div className="font-playfair text-[1.8rem] font-bold text-amber-400">{s.val}</div>
              <div className="text-[0.72rem] text-white/[0.45] uppercase tracking-[0.08em]">{s.lbl}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
