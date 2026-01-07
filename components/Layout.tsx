
import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { NAV_ITEMS } from '../constants';
import { FloatingBlobs } from './FloatingBlobs';
import { Orbit, Menu, X, ArrowRight } from 'lucide-react';

const MobileMenu: React.FC<{ isOpen: boolean; onClose: () => void }> = ({ isOpen, onClose }) => {
  const { pathname } = useLocation();

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0, x: '100%' }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: '100%' }}
          transition={{ duration: 0.25, ease: "circOut" }}
          className="fixed inset-0 z-[60] glass flex flex-col p-8 md:hidden"
        >
          <div className="flex justify-between items-center mb-16">
            <span className="text-xs font-black tracking-[0.5em] text-rose-400 uppercase">Navigation</span>
            <button onClick={onClose} className="p-3 bg-slate-900 text-white rounded-2xl shadow-xl">
              <X size={24} />
            </button>
          </div>

          <div className="flex-grow flex flex-col gap-8">
            {NAV_ITEMS.map((item, i) => (
              <motion.div
                key={item.path}
                initial={{ opacity: 0, y: 20, rotate: 5 }}
                animate={{ opacity: 1, y: 0, rotate: pathname === item.path ? -2 : 0 }}
                transition={{ delay: i * 0.05, duration: 0.2 }}
              >
                <Link
                  to={item.path}
                  onClick={onClose}
                  className={`text-5xl font-black tracking-tighter block ${
                    pathname === item.path ? 'text-rose-500' : 'text-slate-800'
                  }`}
                >
                  {item.label}
                  {pathname === item.path && <span className="text-rose-400 ml-2">.</span>}
                </Link>
              </motion.div>
            ))}
          </div>

          <div className="mt-auto relative">
             <div className="vertical-text absolute bottom-0 right-0 text-slate-100 text-7xl font-black -z-10 select-none">
               MENU
             </div>
             <div className="space-y-4">
               <p className="text-xs font-bold text-slate-400 tracking-widest uppercase">Connect</p>
               <div className="flex gap-6 text-slate-900 font-black italic underline decoration-rose-300">
                 <span>Twitter</span>
                 <span>GitHub</span>
               </div>
             </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

const Header: React.FC = () => {
  const { pathname } = useLocation();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <>
      <header className="fixed top-4 md:top-8 left-0 right-0 z-50 px-4 md:px-8">
        <nav className="max-w-5xl mx-auto glass rounded-[2rem] md:rounded-full py-4 px-6 md:px-10 flex items-center justify-between shadow-xl shadow-rose-200/10">
          <Link to="/" className="text-xl font-extrabold tracking-tighter text-slate-900 flex items-center gap-3">
            <motion.div 
              className="w-10 h-10 bg-slate-900 rounded-2xl flex items-center justify-center text-white"
              whileHover={{ rotate: 180, scale: 0.9 }}
              transition={{ duration: 0.2 }}
            >
              <Orbit size={20} />
            </motion.div>
            <span className="hidden xs:inline tracking-[0.2em]">ANTIGRAVITY</span>
          </Link>

          {/* デスクトップメニュー */}
          <div className="hidden md:flex gap-8">
            {NAV_ITEMS.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                className={`text-sm font-black transition-all relative py-1 ${
                  pathname === item.path ? 'text-rose-500' : 'text-slate-400 hover:text-rose-400'
                }`}
              >
                {item.label}
                {pathname === item.path && (
                  <motion.div
                    layoutId="nav-dot"
                    className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-1 h-1 bg-rose-500 rounded-full"
                  />
                )}
              </Link>
            ))}
          </div>

          {/* モバイルハンバーガーボタン */}
          <button 
            className="md:hidden p-2 text-slate-900 transition-transform active:scale-90"
            onClick={() => setIsMenuOpen(true)}
          >
            <Menu size={28} className="rotate-3" />
          </button>
        </nav>
      </header>

      <MobileMenu isOpen={isMenuOpen} onClose={() => setIsMenuOpen(false)} />
    </>
  );
};

const Layout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const location = useLocation();

  return (
    <div className="min-h-screen flex flex-col relative overflow-x-hidden">
      <Header />
      <FloatingBlobs />
      
      {/* 垂直装飾テキスト（デスクトップのみ） */}
      <div className="fixed -right-4 top-1/2 -translate-y-1/2 hidden lg:block pointer-events-none z-0">
        <div className="vertical-text text-[12vh] font-black text-slate-100/40 select-none tracking-tighter">
          浮かぶ、重力。
        </div>
      </div>

      <main className="flex-grow pt-28 md:pt-40 pb-20 px-4 md:px-8 w-full max-w-7xl mx-auto relative z-10">
        <AnimatePresence mode="wait">
          <motion.div
            key={location.pathname}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2, ease: "circOut" }}
          >
            {children}
          </motion.div>
        </AnimatePresence>
      </main>
      
      <footer className="py-12 border-t border-slate-100 bg-white/30 text-center">
        <p className="text-[10px] font-black uppercase tracking-[0.5em] text-slate-300">
          Built for the Weightless World &copy; 2025
        </p>
      </footer>
    </div>
  );
};

export default Layout;
