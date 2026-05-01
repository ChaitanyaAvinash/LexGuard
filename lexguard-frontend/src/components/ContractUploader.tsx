import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import * as pdfjsLib from 'pdfjs-dist';
import axios from 'axios';
import { Upload, ShieldCheck, AlertTriangle, BookOpen, Eye, Shield } from 'lucide-react';

// The Vite method for loading the PDF worker locally
pdfjsLib.GlobalWorkerOptions.workerSrc = new URL(
  'pdfjs-dist/build/pdf.worker.mjs',
  import.meta.url
).toString();

interface RedFlag {
  clause: string;
  category: string;
  severity: string;
  explanation: string;
  englishTranslation?: string;
}

interface AnalysisResult {
  languageDetected: string;
  redFlags: RedFlag[];
}

export default function ContractUploader() {
  const [loading, setLoading] = useState(false);
  const [results, setResults] = useState<AnalysisResult | null>(null);
  const [pastedText, setPastedText] = useState('');

  // Handles PDF Upload
  const handleFileUpload = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    setLoading(true);
    try {
      const arrayBuffer = await file.arrayBuffer();
      const pdf = await pdfjsLib.getDocument({ data: arrayBuffer }).promise;
      let fullText = '';

      for (let i = 1; i <= pdf.numPages; i++) {
        const page = await pdf.getPage(i);
        const textContent = await page.getTextContent();
        const pageText = textContent.items.map((item: any) => item.str).join(' ');
        fullText += pageText + '\n';
      }

      await sendToAI(fullText);
    } catch (error) {
      console.error("Error processing contract:", error);
      alert("Something went wrong while reading the contract.");
      setLoading(false);
    }
  };

  // Handles Raw Text Submit
  const handleTextSubmit = () => {
    if (!pastedText.trim()) return;
    setLoading(true);
    sendToAI(pastedText);
  };

  // Shared API Call
  const sendToAI = async (text: string) => {
    try {
      const response = await axios.post('https://lexguard-s1by.onrender.com/api/analyze', {
        contractText: text
      });
      setResults(response.data);
    } catch (error) {
      console.error("AI Analysis Failed:", error);
      alert("Failed to analyze the contract.");
    } finally {
      setLoading(false);
    }
  };

  // Resets the app for a new scan
  const handleNewScan = () => {
    setResults(null);
    setPastedText('');
    
    // This targets the hidden file input and clears it so you can re-upload the same file if needed
    const fileInput = document.getElementById('file-upload') as HTMLInputElement;
    if (fileInput) fileInput.value = '';
  };

  return (
    <div className="min-h-screen bg-[#11131A] flex flex-col items-center">
      
      {/* Navbar */}
      <nav className="w-full max-w-6xl flex justify-between items-center py-6 px-8 border-b border-slate-800/50">
        <div className="flex items-center gap-2">
          <Shield className="w-6 h-6 text-blue-500" />
          <span className="text-xl font-bold tracking-tight text-white">LexGuard</span>
        </div>
        <div className="hidden md:flex gap-8 text-sm font-medium">
            <Link to="/" className="text-white hover:text-blue-400 transition-colors">Scanner</Link>
            <Link to="/how-it-works" className="text-slate-400 hover:text-white transition-colors">How it Works</Link>
            <a href="https://github.com/your-username/LexGuard" target="_blank" rel="noopener noreferrer" className="text-slate-400 hover:text-white transition-colors">GitHub</a>
        </div>
        <button 
          onClick={handleNewScan}
          className="bg-blue-600 hover:bg-blue-500 text-white px-5 py-2 rounded-md text-sm font-semibold transition-all">
          New Scan
        </button>
      </nav>

      {/* Main Content */}
      <main className="w-full max-w-4xl px-6 py-16 flex flex-col items-center">
        
        {/* Hero Section */}
        <div className="flex items-center gap-2 border border-slate-700/60 bg-slate-800/30 px-4 py-1.5 rounded-full mb-8">
          <ShieldCheck className="w-4 h-4 text-blue-400" />
          <span className="text-xs font-semibold tracking-wider text-slate-300">AI-POWERED LEGAL PROTECTION</span>
        </div>

        <h1 className="text-5xl md:text-6xl font-serif font-bold text-center text-white mb-6 leading-tight">
          Sign Contracts with <br />
          <span className="text-blue-500 italic">Confidence</span>
        </h1>
        
        <p className="text-slate-400 text-center text-lg mb-12 max-w-2xl">
          Upload your rental agreement or Terms of Service. Our AI instantly highlights predatory clauses and explains them in plain English.
        </p>

        {/* Upload Box */}
        <label htmlFor="file-upload" className="w-full border-2 border-dashed border-slate-700 bg-[#161923] hover:bg-[#1a1e2a] hover:border-blue-500 transition-all rounded-2xl p-12 flex flex-col items-center justify-center cursor-pointer group">
          <div className="bg-slate-800 p-4 rounded-full mb-4 group-hover:scale-110 transition-transform">
            <Upload className="w-6 h-6 text-blue-400" />
          </div>
          <h3 className="text-white font-bold text-lg mb-2">Upload Rental Agreement or ToS</h3>
          <p className="text-slate-500 text-sm">Drag & drop PDF or TXT file, or click to browse</p>
          <input 
            id="file-upload" 
            type="file" 
            accept="application/pdf" 
            className="hidden" 
            onChange={handleFileUpload} 
          />
        </label>

        {/* Divider */}
        <div className="w-full flex items-center gap-4 my-8">
          <div className="flex-1 h-px bg-slate-800"></div>
          <span className="text-xs font-bold tracking-widest text-slate-500">OR PASTE TEXT</span>
          <div className="flex-1 h-px bg-slate-800"></div>
        </div>

        {/* Text Area */}
        <div className="w-full mb-6">
          <textarea 
            value={pastedText}
            onChange={(e) => setPastedText(e.target.value)}
            placeholder="Paste legal text here..."
            className="w-full h-40 bg-[#161923] border border-slate-700 rounded-xl p-6 font-mono text-sm text-slate-300 placeholder:text-slate-600 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 outline-none resize-none transition-all"
          ></textarea>
        </div>

        {/* Action Button */}
        <div className="w-full flex justify-end mb-16">
          <button 
            onClick={handleTextSubmit}
            disabled={loading || (!pastedText && !results)}
            className="bg-[#1C212E] hover:bg-blue-600 border border-slate-700 hover:border-blue-500 text-white px-6 py-3 rounded-xl font-semibold flex items-center gap-2 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {loading ? (
              <span className="animate-pulse">Analyzing Contract...</span>
            ) : (
              <>
                <ShieldCheck className="w-5 h-5" />
                Scan for Red Flags
              </>
            )}
          </button>
        </div>

        {/* Results Section (Only shows if there are results) */}
        {results && (
          <div className="w-full bg-[#161923] border border-slate-700 rounded-2xl p-8 mb-16">
            <h2 className="text-2xl font-serif font-bold text-white mb-6 flex items-center gap-3">
              <AlertTriangle className="w-6 h-6 text-yellow-500" />
              Analysis Results
            </h2>
            
            {results.redFlags.map((flag, index) => (
              <div key={index} className="mb-6 p-6 border border-slate-700/50 bg-slate-800/20 rounded-xl">
                <div className="flex items-center gap-3 mb-4">
                  <span className={`px-3 py-1 rounded-full text-xs font-bold ${
                    flag.severity === 'High' ? 'bg-red-500/20 text-red-400' : 
                    flag.severity === 'Medium' ? 'bg-yellow-500/20 text-yellow-400' : 
                    'bg-blue-500/20 text-blue-400'
                  }`}>
                    {flag.severity} Risk
                  </span>
                  <span className="text-sm font-medium text-slate-400">{flag.category}</span>
                </div>
                <h4 className="text-slate-500 text-xs font-bold uppercase tracking-wider mb-2">Original Clause</h4>
                <p className="text-slate-300 font-mono text-sm bg-slate-900/50 p-4 rounded-lg mb-4">"{flag.clause}"</p>
                
                <h4 className="text-slate-500 text-xs font-bold uppercase tracking-wider mb-2">Plain English Explanation</h4>
                <p className="text-white leading-relaxed">{flag.explanation}</p>
              </div>
            ))}
          </div>
        )}

        {/* Feature Cards */}
        <div className="w-full grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-[#161923] border border-slate-800 p-8 rounded-2xl hover:border-slate-600 transition-colors">
            <div className="bg-yellow-500/10 w-12 h-12 rounded-lg flex items-center justify-center mb-6 border border-yellow-500/20">
              <AlertTriangle className="w-6 h-6 text-yellow-500" />
            </div>
            <h3 className="text-white font-serif font-bold text-xl mb-3">Spot Red Flags</h3>
            <p className="text-slate-400 text-sm leading-relaxed">Instantly identifies risky clauses hidden in dense legal jargon that could cost you money.</p>
          </div>

          <div className="bg-[#161923] border border-slate-800 p-8 rounded-2xl hover:border-slate-600 transition-colors">
            <div className="bg-blue-500/10 w-12 h-12 rounded-lg flex items-center justify-center mb-6 border border-blue-500/20">
              <BookOpen className="w-6 h-6 text-blue-500" />
            </div>
            <h3 className="text-white font-serif font-bold text-xl mb-3">Plain English</h3>
            <p className="text-slate-400 text-sm leading-relaxed">Translates complex legalese into simple, understandable summaries you can actually read.</p>
          </div>

          <div className="bg-[#161923] border border-slate-800 p-8 rounded-2xl hover:border-slate-600 transition-colors">
            <div className="bg-emerald-500/10 w-12 h-12 rounded-lg flex items-center justify-center mb-6 border border-emerald-500/20">
              <Eye className="w-6 h-6 text-emerald-500" />
            </div>
            <h3 className="text-white font-serif font-bold text-xl mb-3">Hidden Risks</h3>
            <p className="text-slate-400 text-sm leading-relaxed">Specifically trained to catch unexpected costs, deposits, and liability traps.</p>
          </div>
        </div>

      </main>

      {/* Footer */}
      <footer className="w-full max-w-6xl border-t border-slate-800/50 py-6 px-8 mt-auto flex justify-between items-center">
        <div className="flex items-center gap-2 text-slate-500 text-sm">
          <ShieldCheck className="w-4 h-4" />
          <span>Secure & Private Analysis</span>
        </div>
        <p className="text-slate-600 text-xs">© 2026 LexGuard AI. Not legal advice.</p>
      </footer>

    </div>
  );
}