'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useAccount, useConnect, useReadContract, useDisconnect } from 'wagmi';
import { formatUnits } from 'viem';
import { 
  Wallet, Activity, Layers, Settings, Sparkles, 
  ArrowRightLeft, ShieldCheck, BarChart3, ChevronRight,
  ArrowDownToLine, Cpu, CheckCircle2, AlertCircle, X,
  LogOut, Fingerprint, Bell
} from 'lucide-react';

const USDC_ADDRESS = "0x036CbD53842c5426634e7929541eC2318f3dCF7e";
const VAULT_ADDRESS = "0x41539C551D7F08977d25ec93d5D8297b6ab2F199";

const ERC20_ABI = [{ "inputs": [{ "internalType": "address", "name": "account", "type": "address" }], "name": "balanceOf", "outputs": [{ "internalType": "uint256", "name": "", "type": "uint256" }], "stateMutability": "view", "type": "function" }] as const;

// --- CUSTOM APPLE-STYLE NOTIFICATION SYSTEM ---
type Toast = { id: number; message: string; type: 'success' | 'alert' | 'info' };

export default function AuddFlowDashboard() {
  const { address, isConnected } = useAccount();
  const { connectors, connect } = useConnect();
  const { disconnect } = useDisconnect();

  const [activeTab, setActiveTab] = useState('Home');
  const [vaultMode, setVaultMode] = useState('Deposit');
  const [inputValue, setInputValue] = useState('');
  
  const [isTxModalOpen, setIsTxModalOpen] = useState(false);
  const [isSettingsModalOpen, setIsSettingsModalOpen] = useState(false);
  
  // Toast State
  const [toasts, setToasts] = useState<Toast[]>([]);

  const showToast = (message: string, type: 'success' | 'alert' | 'info' = 'info') => {
    const id = Date.now();
    setToasts(prev => [...prev, { id, message, type }]);
    setTimeout(() => { setToasts(prev => prev.filter(t => t.id !== id)); }, 3000);
  };

  const { data: rawBalance } = useReadContract({
    address: USDC_ADDRESS, abi: ERC20_ABI, functionName: 'balanceOf', args: [VAULT_ADDRESS], query: { refetchInterval: 3000 }
  });

  const [balance, setBalance] = useState({ main: "0", frac: "00" });

  useEffect(() => {
    if (rawBalance) {
      const formatted = formatUnits(BigInt(rawBalance.toString()), 6);
      const parts = Number(formatted).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 }).split('.');
      setBalance({ main: parts[0], frac: parts[1] });
    }
  }, [rawBalance]);

  // Handle Wallet Connect with Toast
  const handleConnect = () => {
    if (!isConnected && connectors.length > 0) {
      connect({ connector: connectors[0] });
      setTimeout(() => showToast("Smart Wallet Connected", "success"), 1000);
    } else if (isConnected) {
      showToast(`Connected as ${address?.slice(0, 4)}...${address?.slice(-4)}`, "info");
    }
  };

  return (
    <div className="relative flex justify-center min-h-screen bg-black text-white font-sans overflow-hidden selection:bg-white/20">
      
      {/* GLOBAL TOAST NOTIFICATIONS (Apple Style Dropdown) */}
      <div className="absolute top-12 left-0 right-0 z-[100] flex flex-col items-center gap-2 pointer-events-none">
        <AnimatePresence>
          {toasts.map((toast) => (
            <motion.div 
              key={toast.id} initial={{ opacity: 0, y: -20, scale: 0.9 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: -20, scale: 0.9 }}
              className="px-5 py-3 rounded-full bg-white/[0.1] backdrop-blur-3xl border border-white/[0.08] shadow-2xl flex items-center gap-3 pointer-events-auto"
            >
              {toast.type === 'success' && <CheckCircle2 className="w-4 h-4 text-emerald-400" />}
              {toast.type === 'alert' && <AlertCircle className="w-4 h-4 text-red-400" />}
              {toast.type === 'info' && <Bell className="w-4 h-4 text-blue-400" />}
              <span className="text-sm font-medium text-white shadow-sm">{toast.message}</span>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      {/* ULTRA-PREMIUM BLURS */}
      <div className="absolute top-[-10%] left-[-20%] w-[600px] h-[600px] bg-indigo-600/15 rounded-full blur-[150px] pointer-events-none mix-blend-screen" />
      <div className="absolute bottom-[0%] right-[-20%] w-[500px] h-[500px] bg-blue-600/15 rounded-full blur-[150px] pointer-events-none mix-blend-screen" />

      <div className="w-full max-w-md relative flex flex-col h-[100dvh] bg-black shadow-2xl">
        
        {/* HEADER */}
        <header className="flex items-center justify-between px-6 pt-16 pb-2 z-20">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-full bg-gradient-to-b from-white to-white/70 flex items-center justify-center shadow-[0_0_20px_rgba(255,255,255,0.2)]">
              <Sparkles className="w-4 h-4 text-black" />
            </div>
            <span className="font-semibold tracking-tight text-xl">Audd Flow</span>
          </div>
          
          <button 
            onClick={handleConnect}
            className="flex items-center gap-2 px-4 py-2 rounded-full bg-white/[0.05] border border-white/[0.08] backdrop-blur-xl transition-all active:scale-95 hover:bg-white/[0.1]"
          >
            {isConnected ? (
              <>
                <div className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse shadow-[0_0_8px_rgba(52,211,153,0.8)]" />
                <span className="text-sm font-medium text-white font-mono tracking-tighter">
                  {`${address?.slice(0, 4)}...${address?.slice(-4)}`}
                </span>
              </>
            ) : (
              <>
                <Wallet className="w-4 h-4 text-white/80" />
                <span className="text-sm font-medium text-white/90">Connect</span>
              </>
            )}
          </button>
        </header>

        {/* MAIN CONTENT */}
        <main className="flex-1 overflow-y-auto px-5 pb-32 pt-6 z-10 no-scrollbar">
          <AnimatePresence mode="wait">
            
            {/* ߏ HOME TAB */}
            {activeTab === 'Home' && (
              <motion.div key="home" initial={{ opacity: 0, filter: "blur(8px)" }} animate={{ opacity: 1, filter: "blur(0px)" }} exit={{ opacity: 0 }} className="space-y-4">
                
                <div className="relative p-7 rounded-[32px] bg-white/[0.02] border border-white/[0.05] backdrop-blur-3xl overflow-hidden shadow-2xl">
                  <div className="flex items-center gap-2 mb-2">
                    <ShieldCheck className="w-4 h-4 text-white/30" />
                    <span className="text-xs font-semibold text-white/30 uppercase tracking-widest">Total Liquidity</span>
                  </div>
                  <div className="flex items-baseline gap-1 mt-2">
                    <span className="text-7xl font-light tracking-tighter">${balance.main}</span>
                    <span className="text-3xl font-light text-white/30">.{balance.frac}</span>
                  </div>
                  <div className="mt-6 flex items-center gap-2 text-xs font-medium">
                    <span className="px-3 py-1.5 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">Live Network</span>
                    <span className="text-white/30">Auto-sync</span>
                  </div>
                </div>

                <div className="p-4 rounded-[28px] bg-white/[0.02] border border-white/[0.04] backdrop-blur-xl flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 rounded-full bg-blue-500/10 flex items-center justify-center relative">
                      <div className="absolute w-full h-full bg-blue-500/20 rounded-full animate-ping" />
                      <div className="w-3 h-3 rounded-full bg-blue-400 shadow-[0_0_10px_rgba(96,165,250,0.8)]" />
                    </div>
                    <div className="flex flex-col">
                      <span className="text-[10px] font-bold text-white/30 uppercase tracking-widest">Agent Logic</span>
                      <span className="text-sm font-medium text-white/90">Yield Secured</span>
                    </div>
                  </div>
                </div>

                <div className="p-6 rounded-[32px] bg-white/[0.02] border border-white/[0.04] backdrop-blur-2xl">
                  <div className="flex items-center gap-2 mb-4">
                    <BarChart3 className="w-4 h-4 text-white/30" />
                    <span className="text-xs font-semibold text-white/30 uppercase tracking-widest">Protocol Volume</span>
                  </div>
                  <div className="flex flex-col">
                    <span className="text-4xl font-medium tracking-tight">$12,450,890</span>
                    <span className="text-xs text-emerald-400 font-medium mt-1">+2.4% processed</span>
                  </div>
                </div>
              </motion.div>
            )}

            {/* ߏ VAULT TAB */}
            {activeTab === 'Vault' && (
              <motion.div key="vault" initial={{ opacity: 0, filter: "blur(8px)" }} animate={{ opacity: 1, filter: "blur(0px)" }} exit={{ opacity: 0 }} className="space-y-6">
                <div className="p-6 rounded-[36px] bg-white/[0.02] border border-white/[0.05] backdrop-blur-3xl">
                  
                  {/* Apple Segmented Control */}
                  <div className="relative flex p-1 bg-black/50 rounded-2xl mb-8 border border-white/[0.05]">
                    <motion.div 
                      className="absolute top-1 bottom-1 w-[calc(50%-4px)] bg-white/10 rounded-xl shadow-sm border border-white/[0.05]"
                      animate={{ left: vaultMode === 'Deposit' ? '4px' : 'calc(50%)' }}
                      transition={{ type: "spring", stiffness: 400, damping: 30 }}
                    />
                    <button onClick={() => setVaultMode('Deposit')} className={`relative z-10 flex-1 py-3 text-sm font-medium transition-colors ${vaultMode === 'Deposit' ? 'text-white' : 'text-white/40'}`}>Mint aUSD</button>
                    <button onClick={() => setVaultMode('Withdraw')} className={`relative z-10 flex-1 py-3 text-sm font-medium transition-colors ${vaultMode === 'Withdraw' ? 'text-white' : 'text-white/40'}`}>Burn aUSD</button>
                  </div>

                  <div className="flex flex-col items-center justify-center py-8 mb-4">
                    <div className="flex items-center gap-1 border-b border-white/[0.05] pb-2 focus-within:border-white/30 transition-colors">
                      <span className="text-5xl font-light text-white/30">$</span>
                      <input 
                        type="number" placeholder="0" value={inputValue} onChange={(e) => setInputValue(e.target.value)}
                        className="bg-transparent text-6xl font-light outline-none w-[160px] text-center placeholder:text-white/10"
                      />
                    </div>
                    <div className="mt-6 px-4 py-2 rounded-full bg-white/[0.03] border border-white/[0.05] text-xs font-medium text-white/60">
                      Balance: {balance.main}.{balance.frac} USDC
                    </div>
                  </div>

                  <button 
                    onClick={() => {
                      if(!inputValue) return showToast("Enter an amount first", "alert");
                      setIsTxModalOpen(true);
                    }}
                    className="w-full py-4 rounded-2xl bg-white text-black font-semibold text-base active:scale-[0.98] transition-transform flex items-center justify-center gap-2"
                  >
                    <Fingerprint className="w-5 h-5" /> Authenticate
                  </button>
                </div>
              </motion.div>
            )}

            {/* ߓ ACTIVITY TAB */}
            {activeTab === 'Activity' && (
              <motion.div key="activity" initial={{ opacity: 0, filter: "blur(8px)" }} animate={{ opacity: 1, filter: "blur(0px)" }} exit={{ opacity: 0 }} className="space-y-4">
                <h2 className="text-xl font-semibold tracking-tight px-2 mb-4">History</h2>
                
                <div className="p-2 rounded-[32px] bg-white/[0.02] border border-white/[0.04]">
                  <div className="p-4 flex items-center justify-between group active:scale-[0.99] transition-transform">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 rounded-full bg-purple-500/10 flex items-center justify-center text-purple-400"><Cpu className="w-5 h-5" /></div>
                      <div>
                        <h3 className="text-sm font-medium text-white">Agent Trade</h3>
                        <p className="text-xs text-emerald-400 mt-0.5">Block 41939484</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-sm font-semibold text-white">Tracked</p>
                      <span className="text-[11px] text-white/30">Success</span>
                    </div>
                  </div>
                  <div className="h-[1px] w-[85%] mx-auto bg-white/[0.05]" />
                  <div className="p-4 flex items-center justify-between group active:scale-[0.99] transition-transform">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 rounded-full bg-blue-500/10 flex items-center justify-center text-blue-400"><ArrowDownToLine className="w-5 h-5" /></div>
                      <div>
                        <h3 className="text-sm font-medium text-white">Deposit</h3>
                        <p className="text-xs text-white/40 mt-0.5">May 25, 2026</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-sm font-semibold text-emerald-400">+$20.00</p>
                      <span className="text-[11px] text-white/30">Minted aUSD</span>
                    </div>
                  </div>
                </div>
              </motion.div>
            )}

            {/* ⚙️ SETTINGS TAB */}
            {activeTab === 'Settings' && (
              <motion.div key="settings" initial={{ opacity: 0, filter: "blur(8px)" }} animate={{ opacity: 1, filter: "blur(0px)" }} exit={{ opacity: 0 }} className="space-y-6">
                <h2 className="text-xl font-semibold tracking-tight px-2 mb-4">Settings</h2>
                
                <div className="rounded-[32px] bg-white/[0.02] border border-white/[0.04] overflow-hidden">
                  <div className="p-5 flex items-center justify-between">
                    <span className="text-sm font-medium text-white">Smart Wallet Gasless</span>
                    <div className="w-12 h-7 rounded-full bg-emerald-500/20 border border-emerald-500/30 flex items-center p-1 justify-end">
                      <div className="w-5 h-5 rounded-full bg-emerald-400 shadow-sm" />
                    </div>
                  </div>
                  <div className="h-[1px] w-[90%] mx-auto bg-white/[0.05]" />
                  <div className="p-5 flex items-center justify-between">
                    <span className="text-sm font-medium text-white">RPC Network</span>
                    <span className="text-xs font-mono text-white/40">Base Sepolia</span>
                  </div>
                </div>

                <button 
                  onClick={() => setIsSettingsModalOpen(true)}
                  className="w-full p-5 rounded-[28px] bg-red-500/10 border border-red-500/20 text-red-400 font-semibold text-sm active:scale-[0.98] transition-all flex items-center justify-center gap-2"
                >
                  <LogOut className="w-4 h-4" /> Disconnect Session
                </button>
              </motion.div>
            )}

          </AnimatePresence>
        </main>

        {/* ߓ FLOATING ISLAND NAVIGATION (The Fixed Dead Space) */}
        <div className="absolute bottom-6 w-full flex justify-center z-30">
          <div className="flex items-center gap-2 px-3 py-2.5 bg-[#111]/80 backdrop-blur-3xl border border-white/[0.08] rounded-full shadow-[0_20px_40px_rgba(0,0,0,0.8)]">
            <NavIcon icon={<Layers />} label="Home" isActive={activeTab === 'Home'} onClick={() => setActiveTab('Home')} />
            <NavIcon icon={<ArrowRightLeft />} label="Vault" isActive={activeTab === 'Vault'} onClick={() => setActiveTab('Vault')} />
            <NavIcon icon={<Activity />} label="Activity" isActive={activeTab === 'Activity'} onClick={() => setActiveTab('Activity')} />
            <NavIcon icon={<Settings />} label="Settings" isActive={activeTab === 'Settings'} onClick={() => setActiveTab('Settings')} />
          </div>
        </div>

        {/* --- PREMIUM iOS MODALS --- */}
        <AnimatePresence>
          {isTxModalOpen && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="absolute inset-0 z-50 flex items-end justify-center bg-black/40 backdrop-blur-md pb-6 px-4">
              <motion.div initial={{ y: "100%" }} animate={{ y: 0 }} exit={{ y: "100%" }} transition={{ type: "spring", damping: 25, stiffness: 300 }} className="w-full bg-[#1A1A1A] border border-white/[0.05] rounded-[36px] p-6 shadow-2xl relative">
                <button onClick={() => setIsTxModalOpen(false)} className="absolute top-4 right-4 w-8 h-8 bg-white/[0.05] rounded-full flex items-center justify-center"><X className="w-4 h-4 text-white/50" /></button>
                <div className="w-12 h-12 rounded-full bg-white text-black flex items-center justify-center mb-4"><Fingerprint className="w-6 h-6" /></div>
                <h3 className="text-xl font-semibold mb-1">Confirm {vaultMode}</h3>
                <p className="text-sm text-white/40 mb-6">Authorize {vaultMode.toLowerCase()} of {inputValue} USDC via Smart Wallet.</p>
                <button 
                  onClick={() => { setIsTxModalOpen(false); showToast("Transaction Signed & Submitted", "success"); setInputValue(''); }} 
                  className="w-full py-4 rounded-2xl bg-white text-black font-semibold text-sm active:scale-[0.98] transition-transform"
                >
                  Confirm with Passkey
                </button>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

        <AnimatePresence>
          {isSettingsModalOpen && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="absolute inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-lg px-6">
              <motion.div initial={{ scale: 0.95, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.95, opacity: 0 }} className="w-full max-w-[300px] p-6 rounded-[36px] bg-[#1A1A1A] border border-white/[0.05] shadow-2xl text-center">
                <AlertCircle className="w-10 h-10 text-red-400 mx-auto mb-4" />
                <h3 className="text-lg font-semibold text-white mb-2">Disconnect Wallet?</h3>
                <p className="text-sm text-white/40 mb-6">You will need to reconnect to view your balances.</p>
                <div className="space-y-2">
                  <button onClick={() => { disconnect(); setIsSettingsModalOpen(false); showToast("Wallet Disconnected", "info"); }} className="w-full py-3.5 rounded-2xl bg-red-500/20 text-red-400 font-semibold text-sm active:scale-95 transition-transform">Log Out</button>
                  <button onClick={() => setIsSettingsModalOpen(false)} className="w-full py-3.5 rounded-2xl bg-white/[0.05] text-white font-semibold text-sm active:scale-95 transition-transform">Cancel</button>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

      </div>
    </div>
  );
}

function NavIcon({ icon, label, isActive = false, onClick }: { icon: React.ReactNode, label: string, isActive?: boolean, onClick?: () => void }) {
  return (
    <button onClick={onClick} className="relative flex flex-col items-center justify-center w-[72px] h-14 group rounded-full active:scale-95 transition-transform">
      <div className={`transition-colors duration-300 flex flex-col items-center ${isActive ? 'text-white' : 'text-white/30 hover:text-white/60'}`}>
        <div className="mb-1">{icon}</div>
        <span className={`text-[10px] font-medium tracking-wide transition-opacity ${isActive ? 'opacity-100' : 'opacity-0 absolute bottom-1'}`}>
          {label}
        </span>
      </div>
      {isActive && <motion.div layoutId="navIndicator" className="absolute -bottom-1 w-1.5 h-1.5 rounded-full bg-white shadow-[0_0_10px_rgba(255,255,255,1)]" />}
    </button>
  );
}