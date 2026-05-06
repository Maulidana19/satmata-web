import { useState, useEffect } from 'react';
import { Outlet, Link, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import { onAuthStateChanged } from 'firebase/auth';
import { auth } from '../firebase';

function Layout() {
  const location = useLocation();
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      setIsLoggedIn(!!user);
    });
    return () => unsubscribe();
  }, []);

  return (
    <>
      <nav className="navbar" style={{ display: 'grid', gridTemplateColumns: '1fr auto 1fr', alignItems: 'center' }}>
        {/* Left: Brand */}
        <div className="nav-brand text-2xl font-black tracking-tighter" style={{ justifySelf: 'start' }}>
          Satmata
        </div>

        {/* Center: Links */}
        <div className="hidden md:flex items-center gap-1">
          {[
            { path: '/', label: 'Product' },
            { path: '/basic', label: 'Basic' },
            { path: '/plus', label: 'Plus' },
            { path: '/ultra', label: 'Ultra' }
          ].map((item) => {
            const isActive = location.pathname === item.path;
            return (
              <Link
                key={item.path}
                to={item.path}
                className={`relative px-4 py-2 rounded-full text-sm font-bold tracking-wide transition-colors z-10 ${isActive ? 'text-white' : 'text-neutral-400 hover:text-white'}`}
              >
                {isActive && (
                  <motion.div
                    layoutId="navbar-active-pill"
                    className="absolute inset-0 bg-[#2b2b2b] rounded-full -z-10"
                    transition={{ type: "spring", stiffness: 450, damping: 35 }}
                  />
                )}
                <span className="relative z-20">{item.label}</span>
              </Link>
            );
          })}
        </div>

        {/* Right: Auth Button */}
        <div style={{ justifySelf: 'end' }}>
          {isLoggedIn ? (
            <Link to="/profile" className="flex items-center justify-center bg-white text-black w-10 h-10 rounded-full text-sm transition-transform hover:scale-105" title="Profile">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path>
                <circle cx="12" cy="7" r="4"></circle>
              </svg>
            </Link>
          ) : (
            <Link 
              to="/login"
              className="bg-white text-black px-6 py-2.5 rounded-full text-sm font-bold transition-transform hover:scale-105 border-none cursor-pointer hidden md:block text-center flex items-center"
            >
              Log in
            </Link>
          )}
        </div>
      </nav>
      <main>
        <Outlet />
      </main>
    </>
  );
}

export default Layout;
