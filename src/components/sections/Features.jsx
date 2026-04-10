import React from 'react';
import { motion } from 'framer-motion';
import { ShieldAlert, Mic, MapPin, Code2, Database, Map } from 'lucide-react';

const features = [
  {
    title: 'Emergency SOS',
    description: 'One-tap emergency request system to instantly alert nearby volunteers and contacts.',
    icon: ShieldAlert,
    color: 'text-red-500',
    bg: 'bg-red-50'
  },
  {
    title: 'Voice Commands',
    description: 'Trigger help hands-free using voice commands like "Call an ambulance" or "I need help".',
    icon: Mic,
    color: 'text-blue-500',
    bg: 'bg-blue-50'
  },
  {
    title: 'Real-Time Tracking',
    description: 'Live location tracking using Google Maps for faster, more accurate volunteer response.',
    icon: MapPin,
    color: 'text-green-500',
    bg: 'bg-green-50'
  }
];

const techStack = [
  { name: 'Kotlin', icon: Code2 },
  { name: 'Firebase', desc: 'Auth, Firestore, FCM', icon: Database },
  { name: 'Google Maps API', icon: Map }
];

export default function Features() {
  return (
    <section className="py-24 bg-white" id="features">
      <div className="container mx-auto px-6 lg:px-12">
        <motion.div 
          className="text-center max-w-3xl mx-auto mb-20"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h2 className="text-4xl font-bold text-[#222222] mb-6">Built for Safety and Simplicity</h2>
          <p className="text-[#666666] text-lg">
            Our core features are designed with senior accessibility in mind, 
            focusing on speed, reliability, and ease of use.
          </p>
        </motion.div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-24">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <motion.div 
                key={feature.title}
                className="rounded-3xl p-8 border border-gray-100 shadow-lg hover:shadow-2xl transition-all duration-300 group"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -5 }}
              >
                <div className={`w-16 h-16 rounded-2xl ${feature.bg} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}>
                  <Icon className={`w-8 h-8 ${feature.color}`} />
                </div>
                <h3 className="text-2xl font-bold text-[#222222] mb-4">{feature.title}</h3>
                <p className="text-[#666666] leading-relaxed">{feature.description}</p>
              </motion.div>
            );
          })}
        </div>

        {/* Tech Stack Sub-section */}
        <div className="bg-[#F5F5F5] rounded-3xl p-10 lg:p-14 text-center border-t-4 border-[#008080]">
          <h3 className="text-2xl font-bold text-[#003366] mb-8">Powered by Modern Technology</h3>
          <div className="flex flex-wrap justify-center gap-6">
            {techStack.map((tech, index) => {
              const TechIcon = tech.icon;
              return (
                <motion.div 
                  key={tech.name}
                  className="bg-white rounded-2xl px-6 py-4 shadow-sm flex items-center gap-4 hover:shadow-md transition-shadow"
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.15 }}
                >
                  <div className="p-2 bg-[#003366]/10 rounded-xl">
                    <TechIcon className="w-6 h-6 text-[#003366]" />
                  </div>
                  <div className="text-left">
                    <p className="font-bold text-[#222222]">{tech.name}</p>
                    {tech.desc && <p className="text-xs text-[#666666]">{tech.desc}</p>}
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
