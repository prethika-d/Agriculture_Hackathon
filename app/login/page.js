'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  function handleSubmit(e) {
    e.preventDefault();
    setError('');

    if (email === 'prethika.d23@gmail.com' && password === 'v12345') {
      sessionStorage.setItem('samunnati_auth', 'true');
      router.push('/');
    } else {
      setError('Invalid email or password. Please try again.');
    }
  }

  return (
    <div className="min-h-screen bg-green-950 flex items-center justify-center px-4">
      <div className="w-full max-w-md">
        {/* Logo */}
        <div className="flex flex-col items-center mb-10">
          <div className="w-14 h-14 bg-gradient-to-br from-green-500 to-green-400 rounded-[50%_4px_50%_4px] flex items-center justify-center text-2xl shadow-[0_0_30px_rgba(102,187,106,0.4)] mb-4">
            🌿
          </div>
          <h1 className="font-playfair text-3xl text-white font-bold tracking-[-0.02em]">
            Sam<em className="not-italic text-amber-400">unnati</em>
          </h1>
          <span className="bg-green-800 text-green-300 font-mono text-[0.65rem] px-2 py-[3px] rounded-full border border-green-700 tracking-[0.08em] uppercase mt-2">
            AI Platform
          </span>
        </div>

        {/* Heading */}
        <div className="text-center mb-8">
          <h2 className="font-playfair text-2xl text-white font-bold mb-2">Welcome Back</h2>
          <p className="text-green-400 text-sm">Sign in to access the Agri Loan Intelligence Platform</p>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label htmlFor="email" className="block text-green-300 text-xs font-medium mb-1.5 tracking-wide uppercase">
              Email
            </label>
            <input
              id="email"
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              className="w-full px-4 py-3 bg-green-900/50 border border-green-700 rounded-lg text-white placeholder-green-600 text-sm focus:outline-none focus:border-green-500 focus:ring-1 focus:ring-green-500 transition-colors"
            />
          </div>

          <div>
            <label htmlFor="password" className="block text-green-300 text-xs font-medium mb-1.5 tracking-wide uppercase">
              Password
            </label>
            <input
              id="password"
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter your password"
              className="w-full px-4 py-3 bg-green-900/50 border border-green-700 rounded-lg text-white placeholder-green-600 text-sm focus:outline-none focus:border-green-500 focus:ring-1 focus:ring-green-500 transition-colors"
            />
          </div>

          {error && (
            <p className="text-red-400 text-sm text-center bg-red-900/20 border border-red-800/40 rounded-lg py-2">
              {error}
            </p>
          )}

          <button
            type="submit"
            className="w-full py-3 bg-gradient-to-r from-green-600 to-green-500 text-white font-semibold rounded-lg text-sm hover:from-green-500 hover:to-green-400 transition-all shadow-[0_0_20px_rgba(102,187,106,0.3)] cursor-pointer"
          >
            Sign In
          </button>
        </form>
      </div>
    </div>
  );
}
