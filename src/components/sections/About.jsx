import React from 'react';
import { motion } from 'framer-motion';

const creators = [
  { name: 'Rajasvi', role: 'Developer', initials: 'R' },
  { name: 'Shivani', role: 'Developer', initials: 'S' },
  { name: 'Atharva', role: 'Developer', initials: 'A' },
  { name: 'Srushti', role: 'Designer', initials: 'S' },
];

export default function About() {
  return (
    <section className="py-24 bg-[#F5F5F5] overflow-hidden" id="about">
      <div className="container mx-auto px-6 lg:px-12">
        <motion.div 
          className="text-center max-w-3xl mx-auto mb-24"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-4xl lg:text-5xl font-bold text-[#222222] mb-8">Why GYCSS Exists</h2>
          <p className="text-[#666666] text-xl leading-relaxed">
            Seniors living alone often struggle to get immediate help during emergencies. 
            GYCSS was built to solve this by creating a reliable bridge between seniors and nearby volunteers, ensuring that help is always just one tap away.
          </p>
        </motion.div>

        <div>
          <motion.h3 
            className="text-3xl font-bold text-center text-[#003366] mb-12"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            Meet the Creators
          </motion.h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {creators.map((creator, index) => (
              <motion.div 
                key={creator.name}
                className="bg-white rounded-3xl p-8 shadow-sm hover:shadow-2xl transition-all duration-300 border border-gray-100 flex flex-col items-center group text-center"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                whileHover={{ y: -10 }}
              >
                <div className="w-24 h-24 rounded-full bg-gradient-to-br from-[#008080] to-[#003366] flex items-center justify-center text-white text-4xl font-bold mb-6 group-hover:scale-110 transition-transform shadow-lg">
                  {creator.initials}
                </div>
                <h4 className="text-2xl font-bold text-[#222222] mb-2">{creator.name}</h4>
                <p className="text-[#008080] font-semibold text-lg mb-4">{creator.role}</p>
                <div className="w-12 h-1 bg-gray-200 mb-6 rounded-full group-hover:w-24 group-hover:bg-[#008080] transition-all duration-300"></div>
                <p className="text-sm text-[#666666] leading-relaxed">
                  Final Year Project at<br/>Dr. D. Y. Patil Polytechnic
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
