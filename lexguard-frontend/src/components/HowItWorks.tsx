import React from 'react';
import { Link } from 'react-router-dom';
import { Shield, ShieldCheck, Upload, Cpu, CheckCircle } from 'lucide-react';

export default function HowItWorks() {
  return (
    <div className="min-h-screen bg-[#11131A] flex flex-col items-center">
      
      {/* Navbar */}
      <nav className="w-full max-w-6xl flex justify-between items-center py-6 px-8 border-b border-slate-800/50">
        <div className="flex items-center gap-2">
          <Shield className="w-6 h-6 text-blue-500" />
          <span className="text-xl font-bold tracking-tight text-white">LexGuard</span>
        </div>
        <div className="hidden md:flex gap-8 text-sm font-medium">
          <Link to="/" className="text-slate-400 hover:text-white transition-colors">Scanner</Link>
          <Link to="/how-it-works" className="text-white hover:text-blue-400 transition-colors">How it Works</Link>
          <a href="#" className="text-slate-400 hover:text-white transition-colors">GitHub</a>
        </div>
        <Link to="/">
          <button className="bg-blue-600 hover:bg-blue-500 text-white px-5 py-2 rounded-md text-sm font-semibold transition-all">
            New Scan
          </button>
        </Link>
      </nav>

      {/* Main Content */}
      <main className="w-full max-w-4xl px-6 py-16 flex flex-col items-center flex-grow">
        <h1 className="text-4xl md:text-5xl font-serif font-bold text-center text-white mb-6">
          How <span className="text-blue-500 italic">LexGuard</span> Works
        </h1>
        <p className="text-slate-400 text-center text-lg mb-16 max-w-2xl">
          Our system reads complex legal jargon so you don't have to. Here is the step-by-step process of how we keep you protected.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 w-full">
          {/* Step 1 */}
          <div className="bg-[#161923] border border-slate-800 p-8 rounded-2xl relative">
            <div className="absolute -top-5 -left-5 bg-slate-800 text-white w-10 h-10 rounded-full flex items-center justify-center font-bold border-4 border-[#11131A]">1</div>
            <Upload className="w-8 h-8 text-blue-400 mb-6" />
            <h3 className="text-white font-bold text-xl mb-3">Upload Contract</h3>
            <p className="text-slate-400 text-sm leading-relaxed">Securely upload your PDF or paste the text. Everything is processed directly in your browser first to ensure privacy.</p>
          </div>

          {/* Step 2 */}
          <div className="bg-[#161923] border border-slate-800 p-8 rounded-2xl relative">
            <div className="absolute -top-5 -left-5 bg-slate-800 text-white w-10 h-10 rounded-full flex items-center justify-center font-bold border-4 border-[#11131A]">2</div>
            <Cpu className="w-8 h-8 text-yellow-400 mb-6" />
            <h3 className="text-white font-bold text-xl mb-3">AI Analysis</h3>
            <p className="text-slate-400 text-sm leading-relaxed">Our legal-trained AI scans the document line-by-line, comparing clauses against known predatory patterns and hidden fees.</p>
          </div>

          {/* Step 3 */}
          <div className="bg-[#161923] border border-slate-800 p-8 rounded-2xl relative">
            <div className="absolute -top-5 -left-5 bg-slate-800 text-white w-10 h-10 rounded-full flex items-center justify-center font-bold border-4 border-[#11131A]">3</div>
            <CheckCircle className="w-8 h-8 text-emerald-400 mb-6" />
            <h3 className="text-white font-bold text-xl mb-3">Review Risks</h3>
            <p className="text-slate-400 text-sm leading-relaxed">We highlight the exact problematic clauses and provide a plain-English translation so you can negotiate with confidence.</p>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="w-full max-w-6xl border-t border-slate-800/50 py-6 px-8 flex justify-between items-center">
        <div className="flex items-center gap-2 text-slate-500 text-sm">
          <ShieldCheck className="w-4 h-4" />
          <span>Secure & Private Analysis</span>
        </div>
        <p className="text-slate-600 text-xs">© 2026 LexGuard AI. Not legal advice.</p>
      </footer>

    </div>
  );
}