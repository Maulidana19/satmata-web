import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { auth } from '../firebase';
import { onAuthStateChanged, signOut } from 'firebase/auth';
import { motion, AnimatePresence } from 'framer-motion';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { collection, query, getDocs, limit, doc, getDoc, where } from 'firebase/firestore';
import { db } from '../firebase';

function Profile() {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  // New states for Tier Chart
  const [activeTab, setActiveTab] = useState('basic');
  const [unlockedTiers, setUnlockedTiers] = useState({ plus: false, ultra: false });
  const [tierCodeInput, setTierCodeInput] = useState('');
  const [unlockModalTier, setUnlockModalTier] = useState(null);
  
  const [recentLogs, setRecentLogs] = useState([]);
  const [allLogs, setAllLogs] = useState([]);
  const [chartData, setChartData] = useState({ basic: [], plus: [], ultra: [] });
  const [subscriptionEndDate, setSubscriptionEndDate] = useState(null);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (currentUser) => {
      setUser(currentUser);
      
      if (currentUser) {
        try {
          const userDocRef = doc(db, 'users', currentUser.uid);
          const userDocSnap = await getDoc(userDocRef);
          
          let hasActiveSubscription = false;
          let endDateStr = null;

          if (userDocSnap.exists()) {
            const data = userDocSnap.data();
            if (data.tier === 'plus' && data.subscriptionEnd) {
              const endDate = data.subscriptionEnd.toDate ? data.subscriptionEnd.toDate() : new Date(data.subscriptionEnd);
              if (endDate > new Date()) {
                hasActiveSubscription = true;
                endDateStr = endDate.toLocaleString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
              }
            }
          }

          if (!hasActiveSubscription) {
             const localSub = JSON.parse(localStorage.getItem(`satmata_sub_${currentUser.uid}`) || 'null');
             if (localSub && localSub.tier === 'plus') {
               const endDate = new Date(localSub.subscriptionEnd);
               if (endDate > new Date()) {
                 hasActiveSubscription = true;
                 endDateStr = endDate.toLocaleString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
               }
             }
          }

          if (hasActiveSubscription) {
            setUnlockedTiers(prev => ({ ...prev, plus: true }));
            setActiveTab('plus');
            setSubscriptionEndDate(endDateStr);
          }
        } catch (error) {
          console.error("Error fetching subscription:", error);
        }
      } else {
        navigate('/login');
      }
      setLoading(false);
    });

    return () => unsubscribe();
  }, [navigate]);

  const fetchLogs = async (currentUser) => {
    if (!currentUser) return;

    try {
      let rawLogs = [];
      
      try {
        // Query tanpa orderBy agar tidak butuh composite index di Firebase
        const q = query(
          collection(db, "logs"),
          where("userId", "==", currentUser.uid),
          limit(100)
        );
        const querySnapshot = await getDocs(q);
        querySnapshot.forEach((docSnap) => {
          const data = docSnap.data();
          // Convert Firestore timestamp to ISO string for unified processing
          if (data.timestamp && typeof data.timestamp.toDate === 'function') {
             data.timestamp = data.timestamp.toDate().toISOString();
          }
          data.id = docSnap.id;
          rawLogs.push(data);
        });
      } catch (firebaseErr) {
        console.error("Firebase read failed (Likely Rules error). Using local storage.", firebaseErr);
      }

      // Merge with local storage fallback (per-user key)
      const localKey = `satmata_logs_${currentUser.uid}`;
      const localLogs = JSON.parse(localStorage.getItem(localKey) || '[]');
      
      // Deduplicate: skip local logs whose ID already exists in firebase logs
      const firebaseIds = new Set(rawLogs.map(l => l.id));
      const uniqueLocalLogs = localLogs.filter(l => !firebaseIds.has(l.id));
      rawLogs = [...rawLogs, ...uniqueLocalLogs];

      // Sort descending by timestamp (client-side)
      rawLogs.sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime());

      const fetchedLogs = [];
      
      rawLogs.forEach((data) => {
        if (data.timestamp) {
          const dateObj = new Date(data.timestamp);
          fetchedLogs.push({
            id: data.id || Math.random().toString(),
            name: data.name || "Unknown",
            date: dateObj.toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' }),
            time: dateObj.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' }),
            status: data.status,
            isAlert: data.status === "Access Denied",
            tier: data.tier || 'basic'
          });
        }
      });
      
      setAllLogs(fetchedLogs);
      setRecentLogs(fetchedLogs.slice(0, 10));

      const aggregated = { basic: {}, plus: {}, ultra: {} };
      
      rawLogs.forEach(log => {
        if (log.timestamp) {
          const dateStr = new Date(log.timestamp).toLocaleDateString('en-GB', { day: 'numeric', month: 'short' });
          const t = log.tier || 'basic';
          if (aggregated[t]) {
             if (!aggregated[t][dateStr]) aggregated[t][dateStr] = 0;
             aggregated[t][dateStr]++;
          }
        }
      });

      const formattedChartData = { basic: [], plus: [], ultra: [] };
      ['basic', 'plus', 'ultra'].forEach(t => {
        Object.keys(aggregated[t]).forEach(date => {
          formattedChartData[t].push({ date, entries: aggregated[t][date] });
        });
        formattedChartData[t].reverse();
      });
      
      if (formattedChartData.basic.length === 0) formattedChartData.basic = [{ date: 'Today', entries: 0 }];
      if (formattedChartData.plus.length === 0) formattedChartData.plus = [{ date: 'Today', entries: 0 }];
      if (formattedChartData.ultra.length === 0) formattedChartData.ultra = [{ date: 'Today', entries: 0 }];
      
      setChartData(formattedChartData);
    } catch (error) {
      console.error("Critical error processing logs: ", error);
    }
  };

  useEffect(() => {
    if (user) {
      fetchLogs(user);
    }
  }, [user]);

  const handleLogout = async () => {
    await signOut(auth);
    navigate('/');
  };

  const handleUnlockSubmit = (e) => {
    e.preventDefault();
    if (unlockModalTier === 'plus' && tierCodeInput === 'plus_satmata') {
      setUnlockedTiers(prev => ({ ...prev, plus: true }));
      setActiveTab('plus');
      setUnlockModalTier(null);
      setTierCodeInput('');
    } else if (unlockModalTier === 'ultra' && tierCodeInput === 'ultra_satmata') {
      setUnlockedTiers(prev => ({ ...prev, ultra: true }));
      setActiveTab('ultra');
      setUnlockModalTier(null);
      setTierCodeInput('');
    } else {
      alert("Invalid code!");
    }
  };

  const handleTabClick = (tier) => {
    if (tier === 'basic') {
      setActiveTab('basic');
    } else if (unlockedTiers[tier]) {
      setActiveTab(tier);
    } else {
      setUnlockModalTier(tier);
    }
  };

  const downloadCSV = () => {
    const logsToExport = allLogs.filter(log => log.tier === activeTab);
    
    let csvContent = "data:text/csv;charset=utf-8,Date,Time,Name,Status\n";
    logsToExport.forEach(row => {
      // Escape commas in names just in case
      const safeName = `"${row.name.replace(/"/g, '""')}"`;
      csvContent += `${row.date},${row.time},${safeName},${row.status}\n`;
    });
    
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", `satmata_logs_${activeTab}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };



  if (loading) {
    return (
      <div className="min-h-screen bg-[#0a0a0a] text-white flex items-center justify-center">
        <div className="animate-pulse flex flex-col items-center gap-4">
          <div className="w-12 h-12 border-4 border-neutral-700 border-t-white rounded-full animate-spin"></div>
          <p className="text-neutral-400 font-medium">Loading Profile...</p>
        </div>
      </div>
    );
  }

  if (!user) return null;

  const CustomTooltip = ({ active, payload, label }) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-[#1c1c1c] border border-white/10 p-3 rounded-lg shadow-xl">
          <p className="text-white text-sm font-medium">{`${label}`}</p>
          <p className="text-indigo-400 text-xs mt-1">{`Entries: ${payload[0].value}`}</p>
        </div>
      );
    }
    return null;
  };

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-white pt-24 pb-20 px-4 md:px-8 lg:px-12 font-sans relative">
      <div className="w-full max-w-[85rem] mx-auto space-y-6">
        
        {/* Box 1: Identity Section */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="bg-[#161616] border border-white/5 rounded-3xl p-6 md:p-8 flex flex-col md:flex-row items-center gap-6 shadow-2xl relative overflow-hidden group hover:-translate-y-1 hover:shadow-[0_8px_40px_rgba(255,255,255,0.3)] transition-all duration-500"
        >
          <div className="absolute -top-24 -left-24 w-48 h-48 bg-white/5 rounded-full blur-3xl pointer-events-none group-hover:bg-white/10 transition-colors duration-500"></div>

          <div className="relative">
            <img 
              src={user.photoURL || `https://ui-avatars.com/api/?name=${user.email}&background=random`} 
              alt="Profile" 
              className="w-24 h-24 rounded-full border-4 border-[#2b2b2b] shadow-xl object-cover"
              referrerPolicy="no-referrer"
            />
            <div className="absolute bottom-0 right-0 w-5 h-5 bg-emerald-500 border-4 border-[#161616] rounded-full"></div>
          </div>
          
          <div className="flex-1 text-center md:text-left z-10">
            <h1 className="text-2xl font-bold tracking-tight mb-1">{user.displayName || 'User'}</h1>
            <p className="text-neutral-400 text-sm mb-3">{user.email}</p>
            <div className="flex items-center justify-center md:justify-start gap-2">
              <span className="bg-white/10 text-white text-xs px-3 py-1 rounded-full font-medium">Google Account</span>
            </div>
          </div>

          <button 
            onClick={handleLogout} 
            className="bg-red-500/10 hover:bg-red-500/20 text-red-500 px-6 py-2.5 rounded-full text-sm font-semibold transition-colors border border-red-500/20 z-10 w-full md:w-auto"
          >
            Log Out
          </button>
        </motion.div>

        {/* Box 2: Subscription Status (Full Width) */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="bg-gradient-to-br from-[#161616] to-[#0f0f0f] border border-white/5 rounded-3xl relative overflow-hidden group hover:-translate-y-1 hover:shadow-[0_8px_40px_rgba(255,255,255,0.3)] transition-all duration-500 flex flex-col md:flex-row"
        >
          {/* Left Side: Content */}
          <div className="p-6 md:p-8 flex-1 relative z-10">
            <div className="absolute -right-8 -top-8 w-40 h-40 bg-blue-500/10 rounded-full blur-3xl group-hover:bg-blue-500/20 transition-colors duration-500"></div>
            
            <h3 className="text-xl font-extrabold tracking-tight mb-2 flex items-center gap-2">
              <svg className="w-4 h-4 text-neutral-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" />
              </svg>
              Subscription Status
            </h3>
            
            <div className="my-5">
              <div className={`text-3xl font-black bg-gradient-to-r bg-clip-text text-transparent mb-1 ${unlockedTiers.ultra ? 'from-purple-400 to-pink-400' : unlockedTiers.plus ? 'from-orange-400 to-red-400' : 'from-blue-400 to-indigo-400'}`}>
                {unlockedTiers.ultra ? 'Ultra Tier' : unlockedTiers.plus ? 'Plus Tier' : 'Basic Tier'}
              </div>
              <p className="text-neutral-400 text-xs md:text-sm">
                {unlockedTiers.ultra || unlockedTiers.plus 
                  ? `Active Subscription • Renews ${subscriptionEndDate || 'Soon'}` 
                  : 'Free Tier • Lifetime Access'}
              </p>
            </div>
            
            <div className="flex gap-3 flex-wrap mt-8">
              <button className="bg-white/10 text-white border border-white/20 px-5 py-2 rounded-xl text-sm font-bold hover:bg-white/20 transition-colors">
                Manage Tier
              </button>
            </div>
          </div>
          
          {/* Right Side: Image */}
          <div className="w-full md:w-5/12 min-h-[200px] md:min-h-[auto] relative shrink-0 border-t md:border-t-0 md:border-l border-white/5">
            <img 
              src={unlockedTiers.ultra ? '/ultra.jpg' : unlockedTiers.plus ? '/plus.jpg' : '/basic.jpg'}
              alt="Subscription Tier" 
              className="absolute inset-0 w-full h-full object-cover" 
            />
            <div className="absolute inset-0 bg-gradient-to-t md:bg-gradient-to-r from-[#161616] to-transparent pointer-events-none"></div>
          </div>
        </motion.div>

        {/* Box 3: Data Graph & Recent Logs Combined */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="bg-[#161616] border border-white/5 rounded-3xl p-6 md:p-8 group hover:-translate-y-1 hover:shadow-[0_8px_40px_rgba(255,255,255,0.3)] transition-all duration-500"
        >
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 lg:gap-12">
            
            {/* Left Column: Data Graph (Takes up 3/5) */}
            <div className="lg:col-span-3 flex flex-col">
              <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-6 gap-4">
                <div>
                  <h3 className="text-xl font-extrabold tracking-tight mb-1 whitespace-nowrap">Incoming Data Analytics</h3>
                  <p className="text-xs text-neutral-400">Total detected entries per day.</p>
                </div>
                <button 
                  onClick={downloadCSV}
                  className="bg-white/10 hover:bg-white/20 text-white border border-white/10 px-4 py-2 rounded-lg text-xs font-semibold transition-colors flex items-center gap-2 shrink-0"
                >
                  <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4"></path></svg>
                  Download CSV
                </button>
              </div>

              {/* Tier Tabs */}
              <div className="flex bg-[#0a0a0a] p-1 rounded-xl w-max mb-6 border border-white/5">
                <button 
                  onClick={() => handleTabClick('basic')}
                  className={`px-5 py-1.5 rounded-lg text-xs font-medium transition-all ${activeTab === 'basic' ? 'bg-[#1c1c1c] text-white shadow' : 'text-neutral-500 hover:text-neutral-300'}`}
                >
                  Basic
                </button>
                <button 
                  onClick={() => handleTabClick('plus')}
                  className={`px-5 py-1.5 rounded-lg text-xs font-medium transition-all flex items-center gap-2 ${activeTab === 'plus' ? 'bg-gradient-to-r from-blue-500/20 to-indigo-500/20 text-blue-400 shadow border border-blue-500/20' : 'text-neutral-500 hover:text-neutral-300'}`}
                >
                  Plus
                  {!unlockedTiers.plus && <svg className="w-3 h-3 opacity-50" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"></path></svg>}
                </button>
                <button 
                  onClick={() => handleTabClick('ultra')}
                  className={`px-5 py-1.5 rounded-lg text-xs font-medium transition-all flex items-center gap-2 ${activeTab === 'ultra' ? 'bg-gradient-to-r from-purple-500/20 to-pink-500/20 text-purple-400 shadow border border-purple-500/20' : 'text-neutral-500 hover:text-neutral-300'}`}
                >
                  Ultra
                  {!unlockedTiers.ultra && <svg className="w-3 h-3 opacity-50" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"></path></svg>}
                </button>
              </div>

              {/* Chart */}
              <div className="h-64 w-full mt-auto">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={chartData[activeTab]} margin={{ top: 10, right: 0, left: -20, bottom: 0 }}>
                    <defs>
                      <linearGradient id="colorEntries" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor={activeTab === 'ultra' ? '#c084fc' : activeTab === 'plus' ? '#60a5fa' : '#a3a3a3'} stopOpacity={0.3}/>
                        <stop offset="95%" stopColor={activeTab === 'ultra' ? '#c084fc' : activeTab === 'plus' ? '#60a5fa' : '#a3a3a3'} stopOpacity={0}/>
                      </linearGradient>
                    </defs>
                    <XAxis dataKey="date" stroke="#525252" fontSize={11} tickLine={false} axisLine={false} />
                    <YAxis stroke="#525252" fontSize={11} tickLine={false} axisLine={false} />
                    <CartesianGrid strokeDasharray="3 3" stroke="#262626" vertical={false} />
                    <Tooltip content={<CustomTooltip />} />
                    <Area 
                      type="monotone" 
                      dataKey="entries" 
                      stroke={activeTab === 'ultra' ? '#c084fc' : activeTab === 'plus' ? '#60a5fa' : '#a3a3a3'} 
                      strokeWidth={3} 
                      fillOpacity={1} 
                      fill="url(#colorEntries)" 
                    />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* Right Column: Recent Logs (Takes up 2/5) */}
            <div className="lg:col-span-2 flex flex-col border-t lg:border-t-0 lg:border-l border-white/5 pt-8 lg:pt-0 lg:pl-8">
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h3 className="text-xl font-extrabold tracking-tight mb-1 whitespace-nowrap">Recent Entries</h3>
                  <p className="text-xs text-neutral-400">Latest recorded access logs.</p>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  <button
                    onClick={() => fetchLogs(user)}
                    title="Refresh logs"
                    className="w-8 h-8 flex items-center justify-center rounded-full bg-white/5 hover:bg-white/10 text-neutral-400 hover:text-white transition-colors"
                  >
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                    </svg>
                  </button>
                  <span className="bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 px-2.5 py-1 rounded-full text-[10px] font-semibold flex items-center gap-1.5">
                    <span className="relative flex h-1.5 w-1.5">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                      <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-emerald-500"></span>
                    </span>
                    Active
                  </span>
                </div>
              </div>

              <div className="space-y-2.5 flex-1 overflow-y-auto pr-1 custom-scrollbar">
                {recentLogs.map((log) => (
                  <div key={log.id} className="flex flex-col p-3 rounded-xl bg-[#0a0a0a] border border-white/5 hover:border-white/10 transition-colors">
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center gap-2.5">
                        <div className={`w-7 h-7 rounded-full flex items-center justify-center shrink-0 ${log.isAlert ? 'bg-red-500/20 text-red-500' : 'bg-emerald-500/20 text-emerald-500'}`}>
                          <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                          </svg>
                        </div>
                        <span className="font-semibold text-sm text-white truncate max-w-[120px]">{log.name}</span>
                      </div>
                      <div className="flex items-center gap-1.5">
                        <div className={`w-1.5 h-1.5 rounded-full ${log.isAlert ? 'bg-red-500' : 'bg-emerald-500'}`}></div>
                        <span className={`text-[11px] font-medium ${log.isAlert ? 'text-red-400' : 'text-emerald-400'}`}>
                          {log.status === "Access Granted" ? "Granted" : "Denied"}
                        </span>
                      </div>
                    </div>
                    
                    <div className="flex items-center justify-between text-[11px] text-neutral-500 pl-9">
                      <span>{log.date}</span>
                      <span className="font-mono">{log.time}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

          </div>
        </motion.div>

        {/* Unlock Modal Overlay */}
        <AnimatePresence>
          {unlockModalTier && (
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm"
            >
              <motion.div 
                initial={{ scale: 0.95, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.95, opacity: 0 }}
                className="bg-[#161616] border border-white/10 rounded-2xl p-6 max-w-sm w-full shadow-2xl"
              >
                <h3 className="text-base font-bold mb-2">Unlock {unlockModalTier === 'plus' ? 'Plus' : 'Ultra'} Tier</h3>
                <p className="text-neutral-400 text-xs mb-5">Enter your access code to view {unlockModalTier} analytics data.</p>
                
                <form onSubmit={handleUnlockSubmit} className="space-y-4">
                  <input 
                    type="password" 
                    value={tierCodeInput}
                    onChange={(e) => setTierCodeInput(e.target.value)}
                    placeholder="Enter code..." 
                    className="w-full bg-[#0a0a0a] border border-white/10 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-white/30 transition-colors"
                    autoFocus
                  />
                  <div className="flex gap-3">
                    <button 
                      type="button"
                      onClick={() => { setUnlockModalTier(null); setTierCodeInput(''); }}
                      className="flex-1 bg-white/5 hover:bg-white/10 text-white py-2.5 rounded-xl text-sm font-semibold transition-colors"
                    >
                      Cancel
                    </button>
                    <button 
                      type="submit"
                      className="flex-1 bg-white text-black py-2.5 rounded-xl text-sm font-bold shadow-lg hover:scale-105 transition-transform"
                    >
                      Unlock
                    </button>
                  </div>
                </form>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

      </div>
    </div>
  );
}

export default Profile;
