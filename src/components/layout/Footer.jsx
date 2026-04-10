import React from 'react';
import { Heart } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-[#222222] text-white py-12">
      <div className="container mx-auto px-6 lg:px-12">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 border-b border-gray-700 pb-8 mb-8">
          <div className="flex items-center gap-4">
            <img src="/images/gycss_logo.png" alt="GYCSS Logo" className="w-12 h-12 object-contain" />
            <div>
              <h2 className="text-2xl font-bold bg-gradient-to-r from-[#008080] to-white bg-clip-text text-transparent">
                GYCSS
              </h2>
              <p className="text-gray-400 mt-1">Golden Years Community Support System</p>
            </div>
          </div>
          <div className="flex gap-6">
            <a href="#about" className="text-gray-400 hover:text-white transition-colors">About</a>
            <a href="#features" className="text-gray-400 hover:text-white transition-colors">Features</a>
            <a href="#download" className="text-gray-400 hover:text-white transition-colors">Download</a>
          </div>
        </div>
        <div className="flex flex-col md:flex-row items-center justify-between text-gray-500 text-sm">
          <p>&copy; {new Date().getFullYear()} GYCSS. All rights reserved.</p>
          <p className="flex items-center gap-2 mt-4 md:mt-0">
            Made with <Heart className="w-4 h-4 text-[#008080]" /> for senior safety.
          </p>
        </div>
      </div>
    </footer>
  );
}
