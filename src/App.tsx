/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from "motion/react";
import { ArrowRight, Ruler, Dumbbell, Zap, Users, Target, ClipboardList, ShieldCheck } from "lucide-react";
import { DoodleLine } from "./components/DoodleLine";

export default function App() {
  return (
    <div className="min-h-screen bg-black text-white font-sans overflow-x-hidden selection:bg-white/10">
      {/* --- HERO SECTION --- */}
      <section className="relative pt-16 pb-12 md:pt-24 md:pb-20 px-6 max-w-7xl mx-auto flex flex-col items-center text-center">
        {/* Label style subheader */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="bg-black border border-card-border px-4 py-1.5 rounded-full mb-6 md:mb-8"
        >
          <span className="text-[9px] md:text-xs font-bold tracking-[0.2em] text-muted-gray uppercase">
            FROM DAILY ROUTINE & SCIENCE-BASED METHODS
          </span>
        </motion.div>

        {/* Main Headline */}
        <div className="relative mb-6">
          <motion.h1
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="text-5xl sm:text-7xl md:text-9xl font-black leading-[0.9] tracking-tighter uppercase flex flex-col items-center"
          >
            <motion.span 
              whileHover={{ scale: 1.02 }}
              className="hover:text-white transition-colors duration-300"
            >
              GROW.
            </motion.span>
            <span>STRETCH.</span>
            <span className="text-gradient-green glow-green relative">
              GAIN.
              <DoodleLine className="absolute -bottom-2 -right-4 md:-bottom-4 md:-right-12 rotate-[-5deg] w-16 sm:w-24 md:w-32 opacity-80" />
            </span>
          </motion.h1>
        </div>

        {/* Handwritten Tagline */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.4, duration: 0.6 }}
          className="absolute top-1/2 left-[10%] md:left-[15%] transform translate-y-32 md:-translate-y-12 rotate-[-12deg] hidden lg:block"
        >
          <p className="font-hand text-2xl md:text-3xl text-white leading-tight">
            Natural height boost.<br />See real growth.
          </p>
        </motion.div>

        {/* Mobile Tagline */}
        <p className="font-hand text-2xl text-white mt-4 block lg:hidden">
          Natural height boost. See real growth.
        </p>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6, duration: 0.8 }}
          className="mt-8 md:mt-12 text-muted-gray text-base md:text-xl font-medium tracking-tight max-w-2xl px-4"
        >
          More confidence. More presence. Stand taller every day.
        </motion.p>

        <motion.a
          href="https://t.me/height360"
          target="_blank"
          rel="noopener noreferrer"
          whileHover={{ scale: 1.05, boxShadow: "0 0 30px rgba(255, 255, 255, 0.2)" }}
          whileTap={{ scale: 0.95 }}
          className="mt-8 md:mt-10 bg-white text-black px-8 md:px-10 py-4 md:py-5 rounded-[30px] font-black text-base md:text-xl tracking-tight shadow-[0_20px_40px_rgba(255,255,255,0.1)] flex items-center gap-3 transition-all duration-300"
        >
          JOIN NOW & GROW <ArrowRight className="w-5 h-5" />
        </motion.a>
      </section>

      {/* --- 3-STEP FLOW --- */}
      <section className="py-16 md:py-20 px-6 max-w-6xl mx-auto border-t border-card-border/50">
        <h2 className="text-center text-[10px] md:text-xs font-bold tracking-[0.3em] text-white uppercase mb-12 md:mb-16">
          YOUR 3-STEP JOURNEY
        </h2>
        
        <div className="flex flex-col md:flex-row items-center justify-between gap-10 md:gap-4 relative text-center">
          {/* Connector line for desktop */}
          <div className="absolute top-1/3 left-0 w-full h-[2px] bg-card-border hidden md:block -z-10" />

          {/* Step 1 */}
          <div className="flex-1 flex flex-col items-center">
            <div className="w-20 h-20 bg-dark-gray border border-card-border rounded-full flex items-center justify-center mb-6 glow-green-strong">
              <Ruler className="w-8 h-8 text-white" />
            </div>
            <h3 className="font-black text-2xl mb-2 tracking-tight uppercase">GROW</h3>
            <p className="text-muted-gray text-sm max-w-[200px]">
              Follow proven stretching & posture routines
            </p>
          </div>

          <ArrowRight className="hidden md:block w-8 h-8 text-card-border" />

          {/* Step 2 */}
          <div className="flex-1 flex flex-col items-center">
            <div className="w-20 h-20 bg-dark-gray border border-card-border rounded-full flex items-center justify-center mb-6">
              <Dumbbell className="w-8 h-8 text-white" />
            </div>
            <h3 className="font-black text-2xl mb-2 tracking-tight uppercase">APPLY</h3>
            <p className="text-muted-gray text-sm max-w-[200px]">
              Daily habits + nutrition support
            </p>
          </div>

          <ArrowRight className="hidden md:block w-8 h-8 text-card-border" />

          {/* Step 3 */}
          <div className="flex-1 flex flex-col items-center">
            <div className="w-20 h-20 bg-dark-gray border border-card-border rounded-full flex items-center justify-center mb-6 glow-green-strong">
              <Zap className="w-8 h-8 text-white" />
            </div>
            <h3 className="font-black text-2xl mb-2 tracking-tight uppercase">GAIN</h3>
            <p className="text-muted-gray text-sm max-w-[200px]">
              See up to <span className="text-white font-bold">4+ inches</span> improvement
            </p>
          </div>
        </div>
      </section>

      {/* --- STATS SECTION --- */}
      <section className="py-24 px-6 bg-[#050505]">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="font-black text-4xl md:text-5xl uppercase tracking-tighter mb-4">
              START YOUR HEIGHT JOURNEY!
            </h2>
            <p className="text-muted-gray">Real results from our global community.</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { label: "4K+ USERS", sub: "Already improving posture", icon: Users },
              { label: "4+ INCHES", sub: "Potential growth results", icon: Target },
              { label: "100+ METHODS", sub: "Stretching & routines", icon: ClipboardList },
              { label: "100% NATURAL", sub: "Safe & beginner friendly", icon: ShieldCheck },
            ].map((stat, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                viewport={{ once: true }}
                className="bg-dark-gray border border-card-border p-8 rounded-2xl flex flex-col items-center text-center hover:border-white/50 transition-colors group"
              >
                <stat.icon className="w-8 h-8 text-white mb-6 group-hover:scale-110 transition-transform" />
                <h4 className="font-black text-3xl tracking-tighter mb-2">{stat.label}</h4>
                <p className="text-muted-gray text-sm">{stat.sub}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* --- FOOTER --- */}
      <footer className="py-12 px-6 border-t border-card-border text-center">
        <p className="text-[10px] uppercase tracking-widest text-muted-gray italic">
          *Results vary based on age, consistency & body type
        </p>
        <div className="mt-8 flex justify-center gap-6 text-muted-gray">
          <span className="text-xs font-bold hover:text-white cursor-pointer">PRIVACY</span>
          <span className="text-xs font-bold hover:text-white cursor-pointer">TERMS</span>
          <span className="text-xs font-bold hover:text-white cursor-pointer">SUPPORT</span>
        </div>
        <p className="mt-8 text-[10px] text-muted-gray/50 font-bold">
          © 2026 LEVEL UP HEIGHT PROGRAM. ALL RIGHTS RESERVED.
        </p>
      </footer>
    </div>
  );
}
