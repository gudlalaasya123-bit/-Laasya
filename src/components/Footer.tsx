import React from 'react';
import { Phone, Award, ShieldCheck, Heart } from 'lucide-react';

interface FooterProps {
  language: string;
}

export default function Footer({ language }: FooterProps) {
  const getBannerText = () => {
    switch (language) {
      case 'हिंदी': return 'टोल-फ्री पर्यावरण हेल्पलाइन:';
      case 'తెలుగు': return 'టోల్-फ्री पర్యావరణ హెల్ప్‌లైన్:';
      case 'தமிழ்': return 'கட்டணமில்லா சுற்றுச்சூழல் உதவி எண்:';
      case 'ಕನ್ನಡ': return 'ಪರಿಸರ ಸಹಾಯವಾಣಿ:';
      case 'मराठी': return 'पर्यावरण हेल्पलाईन:';
      case 'বাংলা': return 'পরিবেশ হেল্পলাইন:';
      case 'മലയാളം': return 'സൗജന്യ ഹെൽപ്പ്‌ലൈൻ:';
      default: return 'Toll-Free Helpline:';
    }
  };

  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-emerald-950 text-emerald-100/90 pt-12 pb-8 border-t border-emerald-900 mt-auto">
      <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-3 gap-8">
        
        {/* Info Col */}
        <div className="space-y-3">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-emerald-850 rounded-lg flex items-center justify-center text-white font-bold">
              S
            </div>
            <span className="font-bold text-white text-lg tracking-tight">ScrapToPage.com</span>
          </div>
          <p className="text-xs text-emerald-300 leading-relaxed max-w-sm">
            Empowering Indian farmers, florists, and citizen recyclers by converting crop stubble, sugarcane bagasse, sacred temple flowers, and discarded e-waste into circular artisan paper and molded accessories. Safely sealing municipal and high-tech wastes from our air, soil, and water.
          </p>
        </div>

        {/* Toll-Free Direct Callout */}
        <div className="bg-emerald-900/50 p-6 rounded-xl border border-emerald-800/60 flex flex-col justify-center space-y-3 text-center md:text-left">
          <div className="flex items-center justify-center md:justify-start gap-2 text-white">
            <Phone className="w-4 h-4 text-emerald-400 fill-emerald-400/20" />
            <span className="text-sm font-bold tracking-wider uppercase">{getBannerText()}</span>
          </div>
          <p className="text-2xl font-black text-amber-300 tracking-tight">1800-309-PAGE</p>
          <p className="text-[10px] text-emerald-300">
            Available 24/7. Connect directly with agricultural waste pickup teams or request seed paper distributions.
          </p>
        </div>

        {/* Quality Assurances */}
        <div className="space-y-4">
          <h4 className="text-sm font-bold text-white">Certifications & Standards</h4>
          <div className="space-y-2.5">
            <div className="flex items-center gap-2.5 text-xs">
              <div className="p-1 bg-emerald-900 rounded">
                <Award className="w-3.5 h-3.5 text-amber-300" />
              </div>
              <span>National Science Congress Circularity Excellence Award</span>
            </div>
            <div className="flex items-center gap-2.5 text-xs">
              <div className="p-1 bg-emerald-900 rounded">
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
              </div>
              <span>100% Tree-Free, Chlorine-Free Sustainable Production</span>
            </div>
            <div className="flex items-center gap-2.5 text-xs text-emerald-400 italic">
              <span>★ Partnering with 4,200+ rural farmers & floral vendors</span>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 mt-12 pt-6 border-t border-emerald-900/80 text-center text-xs text-emerald-400 flex flex-col sm:flex-row items-center justify-between gap-4">
        <p>© {currentYear} ScrapToPage.com. Inspired by grassroots eco-innovators.</p>
        <p className="flex items-center gap-1">
          Made for the national <strong className="text-white font-semibold">Science & Ecology Competition</strong> with <Heart className="w-3 h-3 text-red-500 fill-red-500" /> IoT Telemetry.
        </p>
      </div>
    </footer>
  );
}
