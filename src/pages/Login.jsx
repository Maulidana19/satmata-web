import React from 'react';
import { Link, useNavigate } from 'react-router-dom'; // HMR trigger
import { signInWithPopup } from 'firebase/auth';
import { auth, provider } from '../firebase';
import LiquidEther from '../components/LiquidEther';

function Login() {
  const navigate = useNavigate();

  const handleGoogleLogin = async () => {
    try {
      await signInWithPopup(auth, provider);
      navigate('/');
    } catch (error) {
      console.error("Error signing in with Google:", error);
    }
  };

  return (
    <div className="min-h-screen w-full bg-[#0a0a0a] text-white flex font-sans relative overflow-hidden">
      {/* LiquidEther Background (behind everything) */}
      <div className="absolute inset-0 z-0 pointer-events-auto">
        <LiquidEther colors={['#000000', '#ffffff', '#cccccc']} />
      </div>

      {/* Left Column - Form */}
      <div className="w-full lg:w-1/2 flex flex-col justify-center px-8 sm:px-16 md:px-24 xl:px-32 relative z-10">
        <Link to="/" className="absolute top-8 left-8 p-2 rounded-full hover:bg-white/10 transition-colors hidden sm:block">
          <svg className="w-5 h-5 text-neutral-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
          </svg>
        </Link>


        <div className="w-full max-w-[460px] mx-auto lg:mx-0">
          <h1 className="text-3xl font-bold mb-2 tracking-tight">Welcome back!</h1>
          <p className="text-neutral-400 text-sm mb-6 leading-relaxed tracking-wide">
            We empower developers and technical teams to create, simulate, and manage AI-driven workflows visually
          </p>



          <div className="flex justify-center mb-8">
            <button type="button" onClick={handleGoogleLogin} className="w-full bg-[#1c1c1c] hover:bg-[#27272a] py-3 rounded-lg flex justify-center items-center gap-3 transition-colors border border-white/5">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4" />
                <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853" />
                <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05" />
                <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335" />
              </svg>
              <span className="text-sm font-medium text-neutral-300">Continue with Google</span>
            </button>
          </div>


        </div>
      </div>

      {/* Right Column - Illustration / Testimonial */}
      <div className="hidden lg:flex lg:w-1/2 p-6 h-screen relative z-10">
        <div
          className="w-full h-full rounded-[2rem] overflow-hidden relative shadow-2xl bg-cover bg-center"
          style={{ backgroundImage: 'url(/login.jpg)' }}
        >
          {/* Subtle overlay to ensure text readability */}
          <div className="absolute inset-0 bg-black/10 pointer-events-none"></div>

          <div className="absolute bottom-12 left-10 right-12 z-10 flex flex-col items-start gap-2">
            <div className="flex gap-1.5">
              <span className="bg-[#423c3b]/80 border border-white/10 backdrop-blur-md px-2 py-0.5 rounded text-[8px] font-bold tracking-widest text-white uppercase">Product Company</span>
              <span className="bg-[#423c3b]/80 border border-white/10 backdrop-blur-md px-2 py-0.5 rounded text-[8px] font-bold tracking-widest text-white uppercase">Cloud Management</span>
            </div>

            <div className="bg-[#383332]/90 backdrop-blur-md p-5 rounded-2xl w-full max-w-xs border border-white/5 shadow-2xl">
              <div className="text-white text-xs font-medium leading-relaxed mb-4">
                SATMATA has completely changed how we manage laboratory safety. What used to require constant manual supervision is now fully automated through AI detection.
              </div>

              <div className="flex flex-col">
                <span className="text-neutral-300 font-bold text-[10px] tracking-wide">Our Team</span>
                <span className="text-neutral-500 text-[9px] font-medium">SATMATA Company.</span>
              </div>
            </div>
          </div>

        </div>
      </div>

    </div>
  );
}

export default Login;
