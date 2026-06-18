import React, { useState } from 'react';
import { Leaf, Phone, Bell, Globe, ArrowLeft, BarChart2 } from 'lucide-react';
import { Role } from '../types';

interface HeaderProps {
  currentRole: Role;
  setCurrentRole: (role: Role) => void;
  language: string;
  setLanguage: (lang: string) => void;
  cartCount: number;
}

export default function Header({
  currentRole,
  setCurrentRole,
  language,
  setLanguage,
  cartCount,
}: HeaderProps) {
  const [langOpen, setLangOpen] = useState(false);

  const getRoleName = () => {
    switch (currentRole) {
      case 'farmer': return 'Farmer & Vendor Hub';
      case 'collector': return 'Logistics Collector Panel';
      case 'buyer': return 'Eco-Marketplace';
      case 'science': return 'IoT Science Laboratory';
      default: return 'Onboarding Portal';
    }
  };

  const getHelpSubtitle = () => {
    switch (language) {
      case 'हिंदी': return 'फ्री हेल्पलाइन';
      case 'తెలుగు': return 'ఉచిత హెల్ప్‌లైన్';
      case 'தமிழ்': return 'இலவச உதவி எண்';
      case 'ಕನ್ನಡ': return 'ಉಚಿತ ಸಹಾಯವಾಣಿ';
      case 'मराठी': return 'मोफत हेल्पलाईन';
      case 'বাংলা': return 'টোল-फ्री हेल्पलाइन';
      case 'മലയാളം': return 'സൗജന്യ ഹെൽപ്പ്‌ലൈൻ';
      default: return '24/7 Helpline';
    }
  };

  const getHelplinePrefix = () => {
    switch (language) {
      case 'हिंदी': return 'राष्ट्रीय टोल-फ्री पर्यावरण हेल्पलाइन: ';
      case 'తెలుగు': return 'జాతీయ టోల్-ఫ్రీ పర్యావరణ హెల్ప్‌లైన్: ';
      case 'தமிழ்': return 'தேசிய கட்டணமில்லா சுற்றுச்சூழல் உதவி எண்: ';
      case 'ಕನ್ನಡ': return 'ರಾಷ್ಟ್ರೀಯ ಉಚಿತ ಪರಿಸರ ಸಹಾಯವಾಣಿ: ';
      case 'मराठी': return 'राष्ट्रीय मोफत पर्यावरण हेल्पलाईन: ';
      case 'বাংলা': return 'জাতীয় টোল-ফ্রি পরিবেশ হেল্পলাইন: ';
      case 'മലയാളം': return 'ദേശീയ സൗജന്യ പരിസ്ഥിതി ഹെൽപ്പ്‌ലൈൻ: ';
      default: return 'National Toll-Free Eco-Helpline: ';
    }
  };

  const getBannerSub = () => {
    switch (language) {
      case 'हिंदी': return 'कचरे को कागज में बदलें';
      case 'తెలుగు': return 'వ్యర్థాలను కాగಿತంగా మార్చడం';
      case 'தமிழ்': return 'கழிவுகளை காகிதமாக மாற்றுங்கள்';
      case 'ಕನ್ನಡ': return 'ತ್ಯಾಜ್ಯವನ್ನು ಅಕ್ಷರಗಳಾಗಿ ಪರಿವರ್ತಿಸುವುದು';
      case 'मराठी': return 'कचऱ्याचे कागदात रूपांतर करणे';
      case 'বাংলা': return 'বর্জ্যকে কাগজে রূপান্তর করা';
      case 'മലയാളം': return 'മാലിന്യങ്ങളെ കടലാസാക്കി മാറ്റുന്നു';
      default: return 'Turning Crop scrap & E-Waste into premium Paper';
    }
  };

  return (
    <header className="bg-white/95 backdrop-blur-md sticky top-0 z-50 shadow-sm border-b border-emerald-100">
      {/* Top Prominent Toll-Free Band */}
      <div className="bg-emerald-850 text-emerald-50 px-4 py-1 flex flex-wrap justify-between items-center text-xs sm:text-sm font-medium tracking-wide">
        <div className="flex items-center gap-2">
          <Phone className="w-3.5 h-3.5 animate-bounce text-emerald-300" />
          <span>
            {getHelplinePrefix()}
            <strong className="text-white hover:underline cursor-pointer font-bold">1800-309-PAGE (7243)</strong>
          </span>
          <span className="hidden md:inline text-[11px] text-emerald-200">({getHelpSubtitle()})</span>
        </div>
        <div className="hidden sm:flex items-center gap-4">
          <span className="text-[11px] text-emerald-200 font-normal">
            {getBannerSub()}
          </span>
          <div className="h-3 w-[1px] bg-emerald-700" />
          <button 
            onClick={() => setCurrentRole('science')} 
            className="text-emerald-300 hover:text-white flex items-center gap-1 text-[11px] font-bold uppercase tracking-wider transition-all"
          >
            <BarChart2 className="w-3 h-3 text-emerald-400 font-bold" />
            <span>Science Live Lab</span>
          </button>
        </div>
      </div>

      {/* Main Bar */}
      <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
        {/* Logo and Brand */}
        <div className="flex items-center gap-2 cursor-pointer" onClick={() => setCurrentRole('onboarding')}>
          <div className="w-10 h-10 bg-emerald-800 rounded-xl flex items-center justify-center shadow-md shadow-emerald-900/10 hover:scale-105 transition-transform duration-200">
            <Leaf className="w-5 h-5 text-white fill-emerald-100/20" />
          </div>
          <div>
            <div className="flex items-center gap-1.5">
              <span className="font-bold text-emerald-900 tracking-tight text-base sm:text-lg">
                ScrapToPage.com
              </span>
            </div>
            <p className="text-[10px] text-emerald-600 font-medium -mt-1 hidden sm:block">
              {(() => {
                switch (language) {
                  case 'हिंदी': return 'कचरा से कागज क्रांति';
                  case 'తెలుగు': return 'వ్యర్థాల నుండి కాగితపు విప్లవం';
                  case 'தமிழ்': return 'சுழற்சி முறையில் காகித உற்பத்தி';
                  case 'ಕನ್ನಡ': return 'ಭಾರತದ ವೃತ್ತಾಕಾರದ ಕಾಗದದ ಜಾಲ';
                  case 'मराठी': return 'भारताचे चक्राकार कागद नेटवर्क';
                  case 'বাংলা': return 'ভারতের বৃত্তাকার কাগজ উৎপাদন নেটওয়ার্ক';
                  case 'മലയാളം': return 'ഭാരതത്തിന്റെ അവശിഷ്ട നിർമാർജന കടലാസ് നെറ്റ്വർക്ക്';
                  default: return "India's Bio & E-Scrap Circular Network";
                }
              })()}
            </p>
          </div>
        </div>

        {/* Dynamic Breadcrumb / Nav States */}
        {currentRole !== 'onboarding' && (
          <div className="hidden lg:flex items-center gap-2">
            <span className="h-4 w-[1px] bg-emerald-100" />
            <span className="text-xs bg-emerald-50 text-emerald-800 font-bold px-2.5 py-1 rounded-full border border-emerald-100/60 uppercase tracking-wider">
              {getRoleName()}
            </span>
          </div>
        )}

        {/* Right Side Controls */}
        <div className="flex items-center gap-2 sm:gap-4">
          
          {/* Back button option on every page */}
          {currentRole !== 'onboarding' && (
            <button
              onClick={() => setCurrentRole('onboarding')}
              className="flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-semibold text-emerald-800 bg-emerald-50 border border-emerald-200 rounded-lg hover:bg-emerald-100 active:scale-95 transition-all"
              id="back-to-home-nav"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Back to Selection</span>
            </button>
          )}

          {/* Science Lab Quick Link */}
          {currentRole !== 'science' && currentRole !== 'onboarding' && (
            <button
              onClick={() => setCurrentRole('science')}
              className="flex items-center gap-1 px-2.5 py-1.5 text-xs font-semibold text-amber-800 bg-amber-50 border border-amber-200 rounded-lg hover:bg-amber-100 active:scale-95 transition-all"
              id="science-lab-panel"
            >
              <BarChart2 className="w-3.5 h-3.5" />
              <span className="hidden md:inline">Science Lab IoT</span>
            </button>
          )}

          {/* Language Selector */}
          <div className="relative">
            <button
              onClick={() => setLangOpen(!langOpen)}
              className="flex items-center gap-1 text-xs font-bold text-emerald-900 bg-white border border-emerald-200/60 hover:bg-emerald-50 px-2.5 py-1.5 rounded-lg active:scale-95 transition-all shadow-sm"
              id="language-selector"
            >
              <Globe className="w-3.5 h-3.5 text-emerald-600" />
              <span>{language}</span>
            </button>
            
            {langOpen && (
              <div className="absolute right-0 mt-1.5 w-36 bg-white rounded-xl shadow-xl border border-emerald-50 ring-1 ring-emerald-900/5 py-1 z-50 overflow-hidden animate-in fade-in slide-in-from-top-2 duration-150">
                {['English', 'हिंदी', 'తెలుగు', 'தமிழ்', 'ಕನ್ನಡ', 'मराठी', 'বাংলা', 'മലയാളം'].map((lang) => (
                  <button
                    key={lang}
                    onClick={() => {
                      setLanguage(lang);
                      setLangOpen(false);
                    }}
                    className={`w-full text-left px-3 py-1.5 text-xs transition-colors hover:bg-emerald-50 hover:text-emerald-950 ${
                      language === lang ? 'bg-emerald-50 text-emerald-950 font-bold' : 'text-slate-600'
                    }`}
                  >
                    {lang}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Cart Icon (Buyer Mode) */}
          {currentRole === 'buyer' && (
            <button className="relative w-9 h-9 flex items-center justify-center bg-emerald-50 border border-emerald-100 rounded-lg hover:bg-emerald-100 transition-colors">
              <Bell className="w-4 h-4 text-emerald-800" />
              {cartCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-red-600 text-white text-[9px] font-bold w-4 h-4 flex items-center justify-center rounded-full border border-white">
                  {cartCount}
                </span>
              )}
            </button>
          )}

          {/* Profile Av */}
          <div className="w-8 h-8 rounded-full overflow-hidden border border-emerald-200 bg-emerald-50 shrink-0">
            <img
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuAjdyWlShNN7umey6BGYPYrJ1KxMUz4nNgQ1YZakLfmHe2iHqICACV7zi4LrshgcJdzMPYcBy4E4A-FM17oFPoZ9Sr2c-WZfQJKoSYWDfJgHbU1zKTGFP9hftn3tVUYz_FbYgTlLpHEkt_EZKBkofUeEy-EVi5KMwvGol2OivKrf7MKI1FG91qWSwmT9-Bd5XkRox6IxjPF9MzrD3kAIGZbxI-fMgiBlSwaj_pFdxB-IvUso4NX83cE4KmHr3puf0Igz61ZcYSOMcaR"
              alt="Ramesh Profile"
              className="w-full h-full object-cover"
              onError={(e) => {
                e.currentTarget.src = "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=150";
              }}
            />
          </div>
        </div>
      </div>
    </header>
  );
}
