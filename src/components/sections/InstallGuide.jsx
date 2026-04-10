import React from 'react';
import { motion } from 'framer-motion';
import { Download, ShieldCheck, Smartphone, CheckCircle2 } from 'lucide-react';

const steps = [
  {
    id: 1,
    title: 'Download the APK',
    desc: 'Click the download button below to save the latest GYCSS application file to your device.',
    icon: Download
  },
  {
    id: 2,
    title: 'Allow Installation',
    desc: 'Go to your phone settings and enable "Install from Unknown Sources" if prompted.',
    icon: ShieldCheck
  },
  {
    id: 3,
    title: 'Open & Choose Role',
    desc: 'Launch the app and select whether you are signing up as a Senior or a Volunteer.',
    icon: Smartphone
  }
];

export default function InstallGuide() {
  return (
    <section className="py-24 bg-gradient-to-br from-[#003366] to-[#001f3f] text-white overflow-hidden relative" id="download">
      <div className="container mx-auto px-6 lg:px-12 relative z-10">
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Left: Download CTA */}
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl lg:text-5xl font-bold mb-6">Get Started Today</h2>
            <p className="text-xl text-gray-300 mb-10 leading-relaxed">
              Join the GYCSS community and ensure peace of mind for yourself or your loved ones. Available entirely free for Android.
            </p>

            <motion.a 
              href="#"
              className="inline-flex items-center gap-3 bg-[#008080] hover:bg-[#009999] text-white px-10 py-5 rounded-full text-xl font-bold shadow-[0_0_20px_rgba(0,128,128,0.4)] hover:shadow-[0_0_30px_rgba(0,128,128,0.6)] transition-all"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Download className="w-7 h-7" />
              Download Latest APK
            </motion.a>
            <p className="mt-4 text-sm text-gray-400 flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-[#008080]" />
              Version 1.0.0 | Size: 24 MB
            </p>
          </motion.div>

          {/* Right: Installation Steps */}
          <div className="bg-white/10 backdrop-blur-lg rounded-3xl p-8 lg:p-12 border border-white/20">
            <h3 className="text-2xl font-bold mb-8">Installation Guide</h3>
            <div className="space-y-8">
              {steps.map((step, index) => {
                const Icon = step.icon;
                return (
                  <motion.div 
                    key={step.id}
                    className="flex gap-6 group"
                    initial={{ opacity: 0, x: 30 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.15 }}
                  >
                    <div className="w-16 h-16 rounded-2xl bg-[#008080]/20 border border-[#008080]/30 shrink-0 flex items-center justify-center group-hover:bg-[#008080] transition-colors duration-300">
                      <Icon className="w-8 h-8 text-[#008080] group-hover:text-white transition-colors" />
                    </div>
                    <div>
                      <h4 className="text-xl font-bold mb-2 flex items-center gap-2">
                        <span className="text-[#008080]">Step {step.id}:</span> {step.title}
                      </h4>
                      <p className="text-gray-300 leading-relaxed text-lg">
                        {step.desc}
                      </p>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </div>

      </div>

      {/* Decorative Blur */}
      <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-[#008080]/20 blur-[120px] rounded-full pointer-events-none -translate-y-1/2 translate-x-1/3"></div>
    </section>
  );
}
