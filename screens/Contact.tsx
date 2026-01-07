
import React from 'react';
import { motion } from 'framer-motion';
import { Mail, Github, Twitter, Instagram, Send, Compass } from 'lucide-react';

const Contact: React.FC = () => {
  return (
    <div className="max-w-6xl mx-auto py-10 relative">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-start">
        {/* 左側：メッセージ */}
        <div className="lg:col-span-5 space-y-12 order-2 lg:order-1">
          <div className="relative">
            <div className="absolute -top-10 -left-10 hidden lg:block opacity-10">
               <Compass size={200} className="text-slate-900" />
            </div>
            <h1 className="text-[12vw] lg:text-[8vw] font-black text-slate-900 leading-[0.8] tracking-tighter relative">
              CONTACT<br />
              <span className="text-rose-400 italic">BASE.</span>
            </h1>
          </div>

          <p className="text-xl font-medium text-slate-500 max-w-sm">
            新しい冒険のパートナーを探しています。気軽なアイデアから具体的な開発まで。
          </p>

          <div className="space-y-10 pt-4">
            <motion.div 
              className="flex items-start gap-6 group"
              whileHover={{ x: 5 }}
            >
              <div className="w-12 h-12 rounded-xl bg-slate-900 flex items-center justify-center text-white">
                <Mail size={20} />
              </div>
              <div>
                <span className="text-[9px] font-black uppercase text-slate-300 tracking-widest">Direct Frequency</span>
                <p className="text-lg font-bold text-slate-800">hello@antigravity.space</p>
              </div>
            </motion.div>

            <div className="flex gap-4">
              {[Twitter, Github, Instagram].map((Icon, i) => (
                <motion.div
                  key={i}
                  className="w-14 h-14 rounded-[1.5rem] border-2 border-slate-50 flex items-center justify-center text-slate-400 hover:text-rose-400 hover:border-rose-400 hover:rotate-6 transition-all cursor-pointer bg-white"
                >
                  <Icon size={22} />
                </motion.div>
              ))}
            </div>
          </div>
        </div>

        {/* 右側：フォーム（崩した配置） */}
        <motion.div
          className="lg:col-span-7 bg-white p-8 md:p-14 rounded-[3rem] shadow-2xl relative border-l-[1rem] md:border-l-[2rem] border-rose-400 rotate-1 lg:rotate-2 hover:rotate-0 transition-transform duration-300 order-1 lg:order-2"
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
        >
          <div className="space-y-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Identity</label>
                <input
                  type="text"
                  placeholder="お名前"
                  className="w-full px-6 py-4 rounded-2xl bg-slate-50 border-none focus:ring-4 ring-rose-100 outline-none transition-all font-bold text-slate-800"
                />
              </div>
              <div className="space-y-2">
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Signal Path</label>
                <input
                  type="email"
                  placeholder="メールアドレス"
                  className="w-full px-6 py-4 rounded-2xl bg-slate-50 border-none focus:ring-4 ring-rose-100 outline-none transition-all font-bold text-slate-800"
                />
              </div>
            </div>
            <div className="space-y-2">
              <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">The Message</label>
              <textarea
                rows={4}
                placeholder="何か面白いことを一緒に始めませんか？"
                className="w-full px-6 py-4 rounded-2xl bg-slate-50 border-none focus:ring-4 ring-rose-100 outline-none transition-all font-bold text-slate-800 resize-none"
              ></textarea>
            </div>
            <button className="w-full py-5 bg-slate-900 text-white rounded-2xl font-black text-lg shadow-xl hover:bg-slate-800 active:scale-95 transition-all flex items-center justify-center gap-3 uppercase tracking-widest">
              Beam Out <Send size={18} />
            </button>
          </div>
          
          <div className="absolute -top-10 -right-6 hidden md:block">
            <div className="vertical-text text-slate-100 font-black tracking-[0.8em] text-xs">COMMUNICATION BRIDGE</div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default Contact;
