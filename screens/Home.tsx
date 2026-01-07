
import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { SKILLS } from '@/constants';
import { Skill } from '@/types/types';
import * as Icons from 'lucide-react';

const Hero: React.FC = () => {
  return (
    <section className="relative flex flex-col lg:flex-row items-start lg:items-center gap-12 lg:gap-20 py-10 lg:py-20">
      {/* メインコピーエリア */}
      <div className="w-full lg:w-3/5 space-y-10 z-20">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.25 }}
        >
          <div className="inline-flex items-center gap-4 mb-8">
            <span className="w-8 h-px bg-slate-900" />
            <span className="text-[10px] font-black uppercase tracking-[0.4em] text-slate-400">Next Gen UI/UX</span>
          </div>
          <h1 className="text-[14vw] lg:text-[10vw] font-extrabold leading-[0.85] tracking-tighter text-slate-900 break-words">
            ANTI<br />
            <span className="text-rose-400">GRAVITY</span><br />
            <span className="italic font-light text-slate-300">STUDIO.</span>
          </h1>
        </motion.div>

        <div className="flex flex-col md:flex-row items-start gap-10">
          <motion.p
            className="text-lg md:text-xl text-slate-500 font-medium leading-relaxed max-w-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.1 }}
          >
            グリッドを壊し、ルールを忘れ、<br />
            デジタルの海を軽やかに泳ぐ。<br />
            心に響く「揺らぎ」を。
          </motion.p>
          <div className="flex items-center gap-4">
            <Link to="/contact" className="w-20 h-20 md:w-28 md:h-28 rounded-full bg-slate-900 text-white flex items-center justify-center text-xs font-black tracking-widest hover:scale-105 transition-all active:scale-95 shadow-2xl">
              START
            </Link>
          </div>
        </div>
      </div>

      {/* ビジュアルエリア：あえて配置を崩す */}
      <div className="w-full lg:w-2/5 relative">
        <div className="absolute -top-10 -right-4 lg:-right-20 hidden md:block">
          <div className="vertical-text text-4xl font-black text-rose-100 select-none tracking-[1em]">
            EXPERIMENT
          </div>
        </div>

        <motion.div
          className="relative aspect-[3/4] w-full max-w-[400px] bg-slate-200 rounded-[3rem] overflow-hidden rotate-2 shadow-2xl z-10 mx-auto lg:ml-auto"
          initial={{ scale: 0.9, opacity: 0, rotate: 10 }}
          animate={{ scale: 1, opacity: 1, rotate: 2 }}
          transition={{ duration: 0.3 }}
        >
          <img
            src="https://images.unsplash.com/photo-1550684848-fac1c5b4e853?q=80&w=1000&auto=format&fit=crop"
            alt="Main Visual"
            className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-300"
          />
          <div className="absolute inset-0 border-[1.5rem] border-white/20 pointer-events-none" />
        </motion.div>

        {/* 浮遊するサブ要素 */}
        <motion.div
          className="absolute -bottom-10 -left-6 md:-left-16 bg-white glass p-6 rounded-[2.5rem] shadow-xl max-w-[200px] -rotate-6 hidden sm:block z-20"
          animate={{ y: [0, -10, 0] }}
          transition={{ duration: 3, repeat: Infinity }}
        >
          <div className="flex gap-2 mb-2 text-rose-400">
            <Icons.Zap size={14} fill="currentColor" />
            <Icons.Zap size={14} fill="currentColor" />
          </div>
          <p className="text-[10px] font-bold text-slate-800 leading-relaxed uppercase">
            Rules are meant to be drifted.
          </p>
        </motion.div>
      </div>
    </section>
  );
};

const SkillIcon: React.FC<{ iconName: string }> = ({ iconName }) => {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const IconComponent = (Icons as any)[iconName] as React.FC<any>;
  return IconComponent ? <IconComponent size={28} /> : <Icons.Circle size={28} />;
};

const Skills: React.FC = () => {
  return (
    <section className="py-20">
      <div className="flex flex-col md:flex-row items-end gap-6 mb-16">
        <h2 className="text-6xl md:text-8xl font-black text-slate-900 tracking-tighter leading-none">TECH<br />DRIVE.</h2>
        <span className="vertical-text text-[10px] font-black tracking-widest text-slate-300 uppercase hidden md:block">Choosing my pieces</span>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4 md:gap-8">
        {SKILLS.map((skill: Skill, i: number) => (
          <motion.div
            key={skill.name}
            className={`${skill.color} p - 8 rounded - [2.5rem] border border - white / 50 flex flex - col items - center gap - 5 transition - all hover: scale - 105 cursor -default shadow - lg shadow - slate - 200 / 50`}
            style={{
              rotate: i % 2 === 0 ? '1.5deg' : '-1.5deg',
              marginTop: (i % 3) * 10 + 'px'
            }}
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.05, duration: 0.2 }}
          >
            <div className="text-slate-700">
              <SkillIcon iconName={skill.icon} />
            </div>
            <span className="text-[10px] font-black text-slate-800 uppercase tracking-widest">{skill.name}</span>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

const About: React.FC = () => {
  return (
    <section className="py-20 lg:py-40 relative">
      <div className="flex flex-col lg:flex-row items-start gap-16">
        <div className="w-full lg:w-1/2 space-y-12">
          <h2 className="text-4xl md:text-6xl font-extrabold tracking-tighter text-slate-900 leading-[1.2]">
            完璧さよりも、<br />
            <span className="text-rose-400">感情を揺さぶる</span><br />
            ノイズを愛する。
          </h2>
          <p className="text-lg md:text-xl text-slate-500 font-medium leading-relaxed max-w-lg">
            定規で引いたような直線ではなく、手描きの曲線のような温かさをデジタルの世界に。
            すべてのプロジェクトは、新しい実験です。
          </p>
          <div className="flex gap-12">
            <div>
              <div className="text-3xl font-black text-slate-900 tracking-tighter italic underline decoration-rose-400 underline-offset-4">06+</div>
              <div className="text-[10px] font-black uppercase text-slate-400 tracking-widest mt-2">Design Exp</div>
            </div>
            <div>
              <div className="text-3xl font-black text-slate-900 tracking-tighter italic underline decoration-rose-400 underline-offset-4">Zero</div>
              <div className="text-[10px] font-black uppercase text-slate-400 tracking-widest mt-2">Gravity Mode</div>
            </div>
          </div>
        </div>

        <div className="w-full lg:w-1/2 relative flex justify-center">
          <div className="w-full max-w-sm aspect-square bg-white glass rounded-[4rem] flex items-center justify-center -rotate-3 hover:rotate-0 transition-transform duration-300 shadow-2xl relative overflow-hidden group">
            <Icons.Cpu size={120} className="text-slate-100 group-hover:scale-110 transition-transform duration-500" />
            <div className="absolute inset-0 flex items-center justify-center">
              <span className="vertical-text text-slate-800 font-black tracking-[0.5em] text-sm">CONCEPT ART</span>
            </div>
          </div>
          <motion.div
            className="absolute -top-6 -right-6 w-24 h-24 bg-rose-400 rounded-3xl flex items-center justify-center text-white shadow-xl rotate-12"
            animate={{ rotate: [12, -12, 12] }}
            transition={{ duration: 4, repeat: Infinity }}
          >
            <Icons.Wind size={40} />
          </motion.div>
        </div>
      </div>
    </section>
  );
};

const Home: React.FC = () => {
  return (
    <div className="space-y-10 md:space-y-32">
      <Hero />
      <About />
      <Skills />
    </div>
  );
};

export default Home;
