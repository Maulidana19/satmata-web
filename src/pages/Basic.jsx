import React, { useState, useEffect, useRef } from 'react';
import VirtualKeyboard from '../components/VirtualKeyboard';
import * as tmImage from '@teachablemachine/image';
import { db, auth } from '../firebase';
import { onAuthStateChanged } from 'firebase/auth';
import { collection, addDoc, serverTimestamp } from 'firebase/firestore';

const URL = "https://teachablemachine.withgoogle.com/models/deY3enCEV/";

function Basic() {
  const [name, setName] = useState('');
  const [step, setStep] = useState('intro'); // 'intro', 'input', 'ready_for_webcam', 'passed'
  const [isModelLoading, setIsModelLoading] = useState(false);
  const [predictionResult, setPredictionResult] = useState('');
  const [currentUserId, setCurrentUserId] = useState(null);

  const webcamRef = useRef(null);
  const containerRef = useRef(null);
  const consecutivePasses = useRef(0);
  const loopRef = useRef(null);

  // Listen to auth state to always have correct userId
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      setCurrentUserId(user ? user.uid : null);
    });
    return () => unsubscribe();
  }, []);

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

  useEffect(() => {
    let model, webcam, maxPredictions;

    const initTeachableMachine = async () => {
      setIsModelLoading(true);
      const modelURL = URL + "model.json";
      const metadataURL = URL + "metadata.json";

      try {
        model = await tmImage.load(modelURL, metadataURL);
        maxPredictions = model.getTotalClasses();

        const flip = true;
        webcam = new tmImage.Webcam(400, 400, flip);
        await webcam.setup();
        await webcam.play();

        // Set ref SEBELUM mulai loop agar loop pertama tidak gagal
        webcamRef.current = webcam;

        if (containerRef.current) {
          containerRef.current.innerHTML = '';
          const canvas = webcam.canvas;
          // Set style langsung agar canvas tampil memenuhi container
          canvas.style.width = '100%';
          canvas.style.height = '100%';
          canvas.style.objectFit = 'cover';
          canvas.style.display = 'block';
          containerRef.current.appendChild(canvas);
        }

        window.requestAnimationFrame(loop);
      } catch (error) {
        console.error("Error loading Teachable Machine model:", error);
      } finally {
        setIsModelLoading(false);
      }
    };

    const loop = async () => {
      if (webcamRef.current && step === 'ready_for_webcam') {
        webcamRef.current.update();
        await predict();
        loopRef.current = window.requestAnimationFrame(loop);
      }
    };

    const predict = async () => {
      if (!model || !webcamRef.current) return;
      const prediction = await model.predict(webcamRef.current.canvas);

      let topClass = "";
      let highestProb = 0;
      for (let i = 0; i < maxPredictions; i++) {
        if (prediction[i].probability > highestProb) {
          highestProb = prediction[i].probability;
          topClass = prediction[i].className;
        }
      }

      setPredictionResult(`${topClass} (${(highestProb * 100).toFixed(0)}%)`);

      if (topClass === "Memakai Jas Laboratorium" && highestProb > 0.99) {
        consecutivePasses.current += 1;
        if (consecutivePasses.current > 10) { // ~0.3s of consecutive passed frames
          handlePass();
        }
      } else {
        consecutivePasses.current = 0;
      }
    };

    if (step === 'ready_for_webcam') {
      initTeachableMachine();
    }

    return () => {
      if (loopRef.current) window.cancelAnimationFrame(loopRef.current);
      if (webcamRef.current) {
        webcamRef.current.stop();
        webcamRef.current = null;
      }
    };
  }, [step]);

  const handlePass = () => {
    if (loopRef.current) window.cancelAnimationFrame(loopRef.current);
    if (webcamRef.current) {
      webcamRef.current.stop();
      webcamRef.current = null;
    }
    setStep('passed');

    const userId = currentUserId || 'anonymous';

    addDoc(collection(db, "logs"), {
      name: name,
      tier: 'basic',
      status: "Access Granted",
      timestamp: serverTimestamp(),
      userId: userId,
    }).catch(e => {
      console.error("Firebase Error (Rules probably not set). Saving locally instead: ", e);
      const localKey = `satmata_logs_${userId}`;
      const localLogs = JSON.parse(localStorage.getItem(localKey) || '[]');
      localLogs.push({
        id: Date.now().toString(),
        name: name,
        tier: 'basic',
        status: "Access Granted",
        timestamp: new Date().toISOString(),
        userId: userId,
      });
      localStorage.setItem(localKey, JSON.stringify(localLogs));
    });

    setTimeout(() => {
      setStep('input');
      setName('');
      consecutivePasses.current = 0;
      setPredictionResult('');
    }, 1500);
  };

  return (
    <div className="w-full min-h-screen bg-[#030303] text-white flex flex-col items-center justify-start p-4 pt-32 md:pt-40 pb-20 relative overflow-hidden">
      {/* Decorative gradient blob */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[30rem] h-[30rem] bg-blue-600/20 rounded-full blur-[100px] pointer-events-none"></div>

      {step === 'intro' ? (
        <div className="flex flex-col items-center justify-center w-full max-w-6xl relative z-10 mt-0 mb-8">
          {/* Subscription Card Horizontal */}
          <div className="w-full flex flex-col md:flex-row bg-[#111] border border-white/5 shadow-2xl rounded-[2rem] overflow-hidden relative mb-5">
            <div className="absolute -top-32 -left-24 w-96 h-96 bg-blue-500/20 blur-[100px] rounded-full pointer-events-none"></div>

            {/* Left side: Image */}
            <div className="w-full md:w-3/12 relative border-b md:border-b-0 md:border-r border-white/5 shrink-0 min-h-[200px] md:min-h-[auto] overflow-hidden">
              <img src="/basic.jpg" alt="Academic Standard" className="absolute inset-0 w-full h-full object-cover opacity-60 hover:opacity-80 transition-opacity duration-500" />
              <div className="absolute inset-0 bg-gradient-to-t md:bg-gradient-to-r from-[#111] via-transparent to-transparent pointer-events-none"></div>
            </div>

            {/* Middle side: Tier name & Price */}
            <div className="p-5 md:p-6 relative z-10 w-full md:w-4/12 border-b md:border-b-0 md:border-r border-white/5 flex flex-col">
              <div className="flex justify-between items-center mb-4">
                <div className="w-8 h-8 bg-neutral-800/80 rounded-full flex items-center justify-center">
                  <div className="w-3 h-3 rounded-sm bg-neutral-500/50"></div>
                </div>
                <span className="text-[9px] font-bold px-2.5 py-1 rounded-full bg-blue-500/20 text-blue-500 uppercase tracking-wider">Free Access</span>
              </div>

              <h2 className="text-2xl font-bold text-white mb-2">Academic Standard</h2>
              <div className="text-sm text-neutral-400 mb-4 leading-relaxed">The essential security solution for academic environments and standard laboratories. Optimized for educational institutions requiring foundational K3 (Health and Safety) compliance.</div>

              <div className="flex items-baseline gap-1 mt-auto">
                <span className="text-4xl font-black text-white">Rp 0</span>
                <span className="text-neutral-500 text-xs">/ Lifetime</span>
              </div>
            </div>

            {/* Right side: Features */}
            <div className="p-5 md:p-6 relative z-10 w-full md:w-5/12 bg-white/[0.01]">
              <h3 className="text-xs font-semibold text-white mb-3 uppercase tracking-wider">Core Features</h3>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-y-2 gap-x-5">
                {[
                  'Standard APD Scanning: Reliable detection focusing primarily on Lab Coats.',
                  'Academic Compliance: Aligned with standard university laboratory safety guidelines.',
                  'Real-time Verification: Quick and seamless entry for authorized students and staff.',
                  'Basic Safety Logs: Local logging of access events to ensure traceability.',
                  'No Golden Code Required: Open access for all registered academic personnel.',
                  'Standard Support: Community and documentation access for troubleshooting.'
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
          <div className="w-full max-w-xl flex flex-col gap-4">
            <button
              onClick={() => setStep('input')}
              className="w-full px-8 py-4 bg-blue-600 hover:bg-blue-500 text-white font-bold rounded-xl transition-all shadow-lg shadow-blue-500/20 flex justify-center items-center gap-2 active:scale-95"
            >
              Access Now
            </button>
          </div>
        </div>
      ) : null}

      {step === 'input' && (
        <div className="w-full max-w-6xl flex flex-col items-center relative z-10">
          <div className="mb-16 text-center">
            <span className="inline-block py-1 px-3 rounded-full bg-blue-500/10 text-blue-400 text-sm font-semibold tracking-wider mb-4 border border-blue-500/20">
              ACADEMIC STANDARD
            </span>
            <h1 className="text-4xl md:text-6xl font-black tracking-tighter text-white">Basic Tier</h1>
            <p className="text-neutral-400 mt-2">Enter your name to initiate APD scan.</p>
          </div>

          <div className="w-full max-w-4xl bg-[#0a0a0a]/50 p-6 rounded-3xl border border-white/5 mb-12 text-center shadow-2xl">
            <span className={`text-4xl md:text-7xl font-sans font-black tracking-widest ${name ? 'text-white' : 'text-neutral-700'}`}>
              {name || 'TYPE YOUR NAME'}
            </span>
            <span className="animate-pulse text-blue-500 text-5xl md:text-7xl ml-2">_</span>
          </div>

          <div className="w-full px-4">
            <VirtualKeyboard onKeyPress={handleKeyPress} />
          </div>
        </div>
      )}

      {step === 'ready_for_webcam' && (
        <div className="text-center relative z-10 max-w-2xl w-full bg-[#111] p-8 md:p-12 rounded-3xl border border-white/10 flex flex-col items-center">

          {/* Back Button */}
          <button
            onClick={() => {
              setStep('input');
              setName('');
            }}
            className="absolute top-6 left-6 w-10 h-10 bg-white/5 hover:bg-white/10 rounded-full flex items-center justify-center transition-colors text-neutral-400 hover:text-white"
            title="Go Back"
          >
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
            </svg>
          </button>

          <h2 className="text-3xl md:text-4xl font-bold mb-6 text-blue-400">Hello, {name}!</h2>

          <div className="w-full max-w-md aspect-square bg-black rounded-2xl mb-4 flex items-center justify-center border border-neutral-800 overflow-hidden relative shadow-xl">
            {isModelLoading && (
              <div className="absolute inset-0 flex flex-col items-center justify-center bg-black/80 z-10">
                <div className="w-8 h-8 border-4 border-blue-500/30 border-t-blue-500 rounded-full animate-spin mb-4"></div>
                <p className="text-blue-400 text-sm font-mono animate-pulse">Loading AI Model...</p>
              </div>
            )}
            <div ref={containerRef} style={{ width: '100%', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center' }} />
          </div>

          <div className="h-8 mb-8 text-neutral-400 font-mono text-sm">
            {predictionResult ? `Detecting: ${predictionResult}` : 'Waiting for webcam...'}
          </div>

        </div>
      )}

      {step === 'passed' && (
        <div className="text-center relative z-10 max-w-md w-full bg-[#111] p-12 rounded-3xl border border-emerald-500/30 flex flex-col items-center shadow-[0_0_50px_rgba(16,185,129,0.2)] animate-in fade-in zoom-in duration-500">
          <div className="w-24 h-24 bg-emerald-500/20 rounded-full flex items-center justify-center mb-6">
            <svg className="w-12 h-12 text-emerald-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
            </svg>
          </div>
          <h2 className="text-4xl font-bold mb-2 text-white">PASS</h2>
          <p className="text-emerald-400 font-medium">Lab coat detected. Access granted.</p>
          <div className="mt-8 text-neutral-500 text-sm">Preparing for next entry...</div>
        </div>
      )}
    </div>
  );
}

export default Basic;
