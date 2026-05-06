import React, { useState } from 'react';
import VirtualKeyboard from '../components/VirtualKeyboard';

function Ultra() {
  const [code, setCode] = useState('');
  const [name, setName] = useState('');
  const [step, setStep] = useState('code'); // 'code', 'input', 'ready_for_webcam'
  const [codeError, setCodeError] = useState(false);

  const handleVerifyCode = (e) => {
    e.preventDefault();
    if (code === 'ultra_satmata') {
      setStep('input');
      setCodeError(false);
    } else {
      setCodeError(true);
    }
  };

  const handleKeyPress = (key) => {
    if (key === 'Backspace') {
      setName(prev => prev.slice(0, -1));
    } else if (key === 'Enter') {
      if (name.trim()) setStep('ready_for_webcam');
    } else if (key === 'Space') {
      setName(prev => prev + ' ');
    } else if (name.length < 20) {
      setName(prev => prev + key);
    }
  };

  return (
    <div className="w-full min-h-screen bg-[#030303] text-white flex flex-col items-center justify-center p-4 pt-24 md:pt-28 pb-8 relative overflow-hidden">
      {/* Decorative gradient blob */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[30rem] h-[30rem] bg-purple-600/20 rounded-full blur-[100px] pointer-events-none"></div>

      {step === 'code' ? (
        <div className="flex flex-col items-center justify-center w-full max-w-6xl relative z-10 mt-0 mb-8">
          {/* Subscription Card Horizontal */}
          <div className="w-full flex flex-col md:flex-row bg-[#111] border border-white/5 shadow-2xl rounded-[2rem] overflow-hidden relative mb-5">
            <div className="absolute -top-32 -left-24 w-96 h-96 bg-purple-500/20 blur-[100px] rounded-full pointer-events-none"></div>
            
            {/* Left side: Image */}
            <div className="w-full md:w-3/12 relative border-b md:border-b-0 md:border-r border-white/5 shrink-0 min-h-[200px] md:min-h-[auto] overflow-hidden">
              <img src="/ultra.jpg" alt="Industrial Safety" className="absolute inset-0 w-full h-full object-cover opacity-60 hover:opacity-80 transition-opacity duration-500" />
              <div className="absolute inset-0 bg-gradient-to-t md:bg-gradient-to-r from-[#111] via-transparent to-transparent pointer-events-none"></div>
            </div>

            {/* Middle side: Tier name & Price */}
            <div className="p-5 md:p-6 relative z-10 w-full md:w-4/12 border-b md:border-b-0 md:border-r border-white/5 flex flex-col">
              <div className="flex justify-between items-center mb-4">
                <div className="w-8 h-8 bg-neutral-800/80 rounded-full flex items-center justify-center">
                  <div className="w-3 h-3 rounded-sm bg-neutral-500/50"></div>
                </div>
                <span className="text-[9px] font-bold px-2.5 py-1 rounded-full bg-orange-500/20 text-orange-500 uppercase tracking-wider">Most Popular</span>
              </div>
              
              <h2 className="text-2xl font-bold text-white mb-2">Industrial Safety</h2>
              <div className="text-sm text-neutral-400 mb-4 leading-relaxed">The ultimate security solution for large-scale industries, R&D centers, and production lines. Optimized for high-risk environments involving hazardous materials (B3) and sterile zones that require the strictest K3 (Health and Safety) standards.</div>
              
              <div className="flex items-baseline gap-1 mt-auto">
                <span className="text-4xl font-black text-white">Rp 3.000.000</span>
                <span className="text-neutral-500 text-xs">/mo</span>
              </div>
            </div>

            {/* Right side: Features */}
            <div className="p-5 md:p-6 relative z-10 w-full md:w-5/12 bg-white/[0.01]">
              <h3 className="text-xs font-semibold text-white mb-3 uppercase tracking-wider">Core Features</h3>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-y-2 gap-x-5">
                {[
                  'Comprehensive APD Scanning: Includes Hairnet, Goggles, and specialized industrial gear detection.',
                  'Strict K3 Standard Compliance: Aligned with industrial safety regulations for large-scale manufacturing.',
                  'B3 Hazardous Material Protocol: Enhanced monitoring for environments dealing with dangerous chemical agents.',
                  'Enterprise-Grade Automated Reporting: Detailed log exports and trend analytics for safety audits.',
                  'Custom Golden Code Access: Seamless deployment for corporate teams using enterprise-wide access keys.',
                  '24/7 Priority Monitoring Support: Dedicated technical assistance for high-stakes industrial environments.'
                ].map((feature, i) => (
                  <li key={i} className="flex items-start gap-3 text-xs text-neutral-300">
                    <svg className="w-4 h-4 text-neutral-400 shrink-0 mt-0" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M5 13l4 4L19 7"></path></svg>
                    <span className="leading-relaxed">{feature}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="w-full max-w-2xl flex flex-col gap-4">
            <div className="flex flex-col sm:flex-row items-center gap-4">
              <form onSubmit={handleVerifyCode} className="w-full flex flex-col sm:flex-row gap-3 opacity-50 pointer-events-none">
                <div className="w-full relative">
                  <input 
                    type="password" 
                    value={code}
                    onChange={(e) => setCode(e.target.value)}
                    placeholder="Golden Code" 
                    className={`w-full bg-[#1a1a1a] border ${codeError ? 'border-red-500' : 'border-neutral-800 focus:border-purple-500'} rounded-xl px-5 py-4 text-white outline-none transition-all focus:ring-2 focus:ring-purple-500/20`}
                  />
                </div>
                <button type="button" className="px-8 py-4 bg-purple-600 text-white font-bold rounded-xl transition-all whitespace-nowrap shadow-lg shadow-purple-500/20">
                  Verify Access
                </button>
              </form>
              
              <div className="px-5 py-4 border border-purple-500/50 bg-purple-500/20 text-purple-300 font-bold rounded-xl text-sm whitespace-nowrap flex items-center gap-2 shadow-[0_0_15px_rgba(168,85,247,0.4)] animate-pulse">
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                COMING SOON
              </div>
            </div>
            
            <button 
              disabled
              className="w-full sm:w-auto px-8 py-4 bg-emerald-600/50 text-white/50 font-bold rounded-xl transition-all shadow-lg shadow-emerald-500/10 cursor-not-allowed flex justify-center items-center gap-2"
            >
              Subscribe Now
            </button>
          </div>
        </div>
      ) : step === 'input' ? (
        <div className="w-full max-w-6xl flex flex-col items-center relative z-10">
          <div className="mb-16 text-center">
            <span className="inline-block py-1 px-3 rounded-full bg-purple-500/10 text-purple-400 text-sm font-semibold tracking-wider mb-4 border border-purple-500/20">
              INDUSTRIAL SAFETY
            </span>
            <h1 className="text-4xl md:text-6xl font-black tracking-tighter text-white">Ultra Tier</h1>
            <div className="text-neutral-400 mt-2 text-sm">Enter your name to initiate APD scan.</div>
          </div>
          
          <div className="w-full max-w-4xl bg-[#0a0a0a]/50 p-6 rounded-3xl border border-white/5 mb-12 text-center shadow-2xl">
            <span className={`text-4xl md:text-7xl font-sans font-black tracking-widest ${name ? 'text-white' : 'text-neutral-700'}`}>
              {name || 'TYPE YOUR NAME'}
            </span>
            <span className="animate-pulse text-purple-500 text-5xl md:text-7xl ml-2">_</span>
          </div>

          <div className="w-full px-4">
            <VirtualKeyboard onKeyPress={handleKeyPress} />
          </div>
        </div>
      ) : (
        <div className="text-center relative z-10 max-w-2xl bg-[#111] p-12 rounded-3xl border border-white/10">
          <h2 className="text-4xl font-bold mb-4 text-purple-400">Hello, {name}!</h2>
          <div className="w-full aspect-video bg-black rounded-xl mb-8 flex items-center justify-center border border-neutral-800">
            <div className="text-neutral-500 font-mono text-sm animate-pulse">[ Space Reserved for Teachable Machine Webcam ]</div>
          </div>
          <button 
            onClick={() => { setStep('input'); setName(''); }}
            className="px-8 py-4 bg-white text-black font-bold rounded-full hover:scale-105 transition-transform"
          >
            Cancel / Go Back
          </button>
        </div>
      )}
    </div>
  );
}

export default Ultra;
