import React from 'react';
import { motion } from 'framer-motion';
import { ArrowDownToLine, ShieldCheck, HeartPulse, UserCheck } from 'lucide-react';

export default function Hero() {
  const isFirstLoad = !sessionStorage.getItem('gycss_preloader_shown_hero');
  if (isFirstLoad) {
    sessionStorage.setItem('gycss_preloader_shown_hero', 'true');
  }

  // Stagger text animation
  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.1, delayChildren: isFirstLoad ? 2.5 : 0.2 } 
    }
  };

  const item = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" }}
  };

  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-[#003366] via-[#004d66] to-[#008080] text-white min-h-[95vh] flex items-center pt-16">
      <div className="absolute top-8 left-6 lg:left-12 z-50 flex items-center gap-3">
        <img src="/images/gycss_logo.png" alt="GYCSS Logo" className="w-12 h-12 md:w-16 md:h-16 object-contain drop-shadow-md" />
        <span className="text-2xl md:text-3xl font-bold text-white tracking-widest drop-shadow-md">GYCSS</span>
      </div>
      
      {/* Animated Floating Background Elements */}
      <motion.div 
        className="absolute top-1/4 left-1/4 w-96 h-96 bg-[#008080]/30 rounded-full blur-3xl"
        animate={{ x: [0, 50, 0], y: [0, -50, 0], scale: [1, 1.2, 1] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div 
        className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-[#003366]/40 rounded-full blur-3xl"
        animate={{ x: [0, -50, 0], y: [0, 50, 0], scale: [1, 1.1, 1] }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut", delay: 1 }}
      />

      <div className="container mx-auto px-6 lg:px-12 flex flex-col lg:flex-row items-center gap-16 relative z-10">
        
        {/* Left Content */}
        <motion.div 
          className="lg:w-1/2 flex flex-col items-start space-y-8"
          variants={container}
          initial="hidden"
          animate="show"
        >
          <motion.div variants={item} className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-md px-4 py-2 rounded-full border border-white/20">
            <HeartPulse className="w-5 h-5 text-red-400" />
            <span className="text-sm font-semibold tracking-wide text-gray-100 uppercase">Built for senior safety</span>
          </motion.div>

          <motion.h1 variants={item} className="text-5xl lg:text-7xl font-bold leading-tight tracking-tight text-white drop-shadow-lg">
            Empowering Seniors, <br/><span className="text-transparent bg-clip-text bg-gradient-to-r from-teal-300 to-white">Connecting Communities.</span>
          </motion.h1>
          
          <motion.p variants={item} className="text-xl text-gray-200 max-w-lg leading-relaxed">
            A trusted platform ensuring safety and rapid community help for seniors living alone. Instant access to emergency support and nearby volunteers.
          </motion.p>
          
          <motion.div variants={item} className="flex flex-col sm:flex-row gap-4 pt-4 w-full">
            <motion.a 
              href="#download"
              className="flex items-center justify-center gap-2 bg-[#008080] hover:bg-teal-500 text-white px-8 py-4 rounded-full text-lg font-semibold shadow-[0_0_20px_rgba(0,128,128,0.5)] hover:shadow-[0_0_30px_rgba(0,128,128,0.7)] transition-all"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <ArrowDownToLine className="w-6 h-6" />
              Download APK
            </motion.a>
          </motion.div>

          <motion.div variants={item} className="flex items-center gap-6 mt-8 pt-6 border-t border-white/20 w-full">
            <div className="flex items-center gap-2 cursor-default group">
              <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center group-hover:bg-white/20 transition-colors">
                <ShieldCheck className="w-5 h-5 text-teal-300" />
              </div>
              <div className="flex flex-col">
                <span className="text-xl font-bold text-white">100%</span>
                <span className="text-xs text-gray-300">Secure</span>
              </div>
            </div>
            <div className="flex items-center gap-2 cursor-default group">
              <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center group-hover:bg-white/20 transition-colors">
                <UserCheck className="w-5 h-5 text-teal-300" />
              </div>
              <div className="flex flex-col">
                <span className="text-xl font-bold text-white">1,000+</span>
                <span className="text-xs text-gray-300">Volunteers Ready</span>
              </div>
            </div>
          </motion.div>
        </motion.div>

        {/* Right Phone Mockup Setup */}
        <motion.div 
          className="lg:w-1/2 flex justify-center w-full"
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1, ease: "easeOut", delay: 2.6 }}
        >
          <div className="relative w-[300px] h-[640px] bg-white rounded-[3rem] shadow-2xl border-[12px] border-[#222222] overflow-hidden flex items-center justify-center group">
            
            {/* Phone Notch */}
            <div className="absolute top-0 inset-x-0 h-7 bg-[#222222] rounded-b-3xl w-36 mx-auto z-20" />
            
            <div className="w-full h-full bg-gradient-to-b from-gray-50 to-white flex flex-col items-center pt-24 px-6 relative z-10 overflow-hidden">
              {/* App UI Visuals */}
              <div className="w-32 h-32 flex items-center justify-center mb-4">
                <img src="/images/gycss_logo.png" alt="App Logo" className="w-full h-full object-contain drop-shadow-lg" />
              </div>

              <div className="w-full space-y-4">
                <motion.div 
                  className="w-full h-16 bg-white rounded-2xl shadow-sm border border-gray-100 flex items-center px-4 gap-3 animate-pulse"
                >
                  <div className="w-10 h-10 rounded-full bg-gray-200"></div>
                  <div className="space-y-2 flex-1">
                    <div className="h-2 bg-gray-200 rounded w-1/2"></div>
                    <div className="h-2 bg-gray-100 rounded w-3/4"></div>
                  </div>
                </motion.div>

                <motion.div 
                  className="w-full h-32 bg-gradient-to-br from-red-50 to-red-100 rounded-2xl border border-red-200 shadow-sm flex flex-col items-center justify-center gap-2 group-hover:bg-red-100 transition-colors cursor-pointer"
                  whileHover={{ scale: 1.02 }}
                >
                  <div className="w-12 h-12 rounded-full bg-red-500/20 flex items-center justify-center">
                    <div className="w-8 h-8 rounded-full bg-red-500 flex items-center justify-center">
                      <HeartPulse className="w-4 h-4 text-white" />
                    </div>
                  </div>
                  <span className="font-bold text-red-600 text-sm">EMERGENCY SOS</span>
                </motion.div>

                <div className="w-full h-16 bg-gray-100 rounded-2xl"></div>
              </div>

              <div className="w-full h-16 bg-[#003366] rounded-2xl mt-auto mb-6 shadow-xl flex items-center justify-around px-4">
                 <div className="w-6 h-6 rounded-md bg-white/30"></div>
                 <div className="w-12 h-12 rounded-full bg-[#008080] shadow-md -mt-6 border-4 border-white"></div>
                 <div className="w-6 h-6 rounded-md bg-white/30"></div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
