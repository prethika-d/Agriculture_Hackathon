export default function Navbar() {
  return (
    <nav className="bg-green-950 px-8 flex items-center justify-between h-[68px] sticky top-0 z-[100] border-b-2 border-green-800">
      <div className="flex items-center gap-3">
        <div className="w-9 h-9 bg-gradient-to-br from-green-500 to-green-400 rounded-[50%_4px_50%_4px] flex items-center justify-center text-lg shadow-[0_0_20px_rgba(102,187,106,0.4)]">
          🌿
        </div>
        <h1 className="font-playfair text-[1.35rem] text-white font-bold tracking-[-0.02em]">
          Sam<em className="not-italic text-amber-400">unnati</em>
        </h1>
        <span className="bg-green-800 text-green-300 font-mono text-[0.65rem] px-2 py-[3px] rounded-full border border-green-700 tracking-[0.08em] uppercase">
          AI Platform
        </span>
      </div>
      <div className="flex items-center gap-3">
        <div className="flex items-center gap-1.5 text-xs text-green-300">
          <div className="w-[7px] h-[7px] bg-green-400 rounded-full animate-pulse-dot" />
          AI Models Live
        </div>
      </div>
    </nav>
  );
}
