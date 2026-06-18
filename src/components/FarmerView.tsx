import React, { useState } from 'react';
import { Sprout, Camera, ShoppingBag, Plus, Sparkles, CheckCircle2, ChevronRight, Download, Award, ArrowLeft, Heart, Eye } from 'lucide-react';
import { WasteListing, FlowerVendor } from '../types';
import { FLOWER_VENDORS } from '../data';

interface FarmerProps {
  listings: WasteListing[];
  addListing: (listing: WasteListing) => void;
  language: string;
}

export default function FarmerView({ listings, addListing, language }: FarmerProps) {
  const [activeTab, setActiveTab] = useState<'listings' | 'flower-vendors' | 'ewaste'>('listings');
  
  // Crop / standard waste states
  const [wasteType, setWasteType] = useState('Rice Straw');
  const [quantity, setQuantity] = useState('');
  const [photoState, setPhotoState] = useState<'idle' | 'capturing' | 'captured'>('idle');
  
  // Flower vendor states
  const [flowerType, setFlowerType] = useState('Marigold');
  const [flowerQty, setFlowerQty] = useState('');
  const [shopName, setShopName] = useState('');
  const [templeLocation, setTempleLocation] = useState('');

  // E-Waste states
  const [eWasteType, setEWasteType] = useState('Circuit Boards');
  const [eWasteQty, setEWasteQty] = useState('');
  const [recyclerName, setRecyclerName] = useState('');
  const [purityScanState, setPurityScanState] = useState<'idle' | 'scanning' | 'scanned'>('idle');
  
  // Simulated list of flower vendors (stateful so users can add to it)
  const [vendorsList, setVendorsList] = useState<FlowerVendor[]>(FLOWER_VENDORS);
  const [registeredAsVendor, setRegisteredAsVendor] = useState(false);

  // Success message states
  const [successMsg, setSuccessMsg] = useState('');

  const handleCreateGenericListing = (e: React.FormEvent) => {
    e.preventDefault();
    if (!quantity || isNaN(Number(quantity))) {
      alert('Please enter a valid weight in kg');
      return;
    }
    const newListing: WasteListing = {
      id: 'w-user-' + Date.now(),
      type: wasteType,
      quantity: Number(quantity),
      status: 'processing',
      date: 'Today',
    };
    addListing(newListing);
    setQuantity('');
    setPhotoState('idle');
    setSuccessMsg(`Successfully listed ${quantity}kg of ${wasteType}! Pickup track requested.`);
    setTimeout(() => setSuccessMsg(''), 5000);
  };

  const handleCreateFlowerListing = (e: React.FormEvent) => {
    e.preventDefault();
    if (!flowerQty || isNaN(Number(flowerQty)) || !shopName) {
      alert('Please fill in all flower waste details correctly');
      return;
    }
    const newListing: WasteListing = {
      id: 'w-user-f-' + Date.now(),
      type: 'Temple Floral Waste',
      quantity: Number(flowerQty),
      status: 'verified', // Flower waste verified faster!
      date: 'Today',
      isFlower: true,
      flowerType: flowerType,
      vendorName: shopName,
    };
    addListing(newListing);
    setFlowerQty('');
    setSuccessMsg(`Flower Listing added: ${flowerQty}kg of sacred ${flowerType} blossoms. Thank you!`);
    setTimeout(() => setSuccessMsg(''), 5000);
  };

  const handleRegisterAsFlowerVendor = (e: React.FormEvent) => {
    e.preventDefault();
    if (!shopName || !templeLocation) {
      alert('Please enter your shop name and closest temple area.');
      return;
    }
    const newVendor: FlowerVendor = {
      id: 'f-user-' + Date.now(),
      name: shopName,
      location: templeLocation,
      specialtyWaste: `${flowerType} & Associated Temple Garlands`,
      monthlyCapacity: 450,
      contact: '98401-XXXXX (Verified)',
      joinedDate: 'Just Now',
    };
    setVendorsList([newVendor, ...vendorsList]);
    setRegisteredAsVendor(true);
    setSuccessMsg(`Welcome, ${shopName}! You are officially registered as a Flower Vendor.`);
    setTimeout(() => setSuccessMsg(''), 5000);
  };

  const handleCreateEWasteListing = (e: React.FormEvent) => {
    e.preventDefault();
    if (!eWasteQty || isNaN(Number(eWasteQty))) {
      alert('Please enter a valid weight in kg');
      return;
    }
    const newListing: WasteListing = {
      id: 'w-user-e-' + Date.now(),
      type: eWasteType,
      quantity: Number(eWasteQty),
      status: 'verified',
      date: 'Today',
      isEWaste: true,
      eWasteType: eWasteType,
      vendorName: recyclerName || 'Citizen Recycler',
    };
    addListing(newListing);
    setEWasteQty('');
    setPurityScanState('idle');
    setSuccessMsg(`Listed ${eWasteQty}kg of E-Waste (${eWasteType}). Green metallic upcycle reward points added!`);
    setTimeout(() => setSuccessMsg(''), 5000);
  };

  const getRecentImpactStat = () => {
    const total = listings.reduce((sum, item) => sum + item.quantity, 0);
    const trees = Math.round((total * 12) / 1000); // 1.2kg waste saved = equivalent tree index
    return { total, trees };
  };

  const { total, trees } = getRecentImpactStat();

  return (
    <div className="py-8 px-4 max-w-7xl mx-auto space-y-8 animate-in fade-in duration-300">
      
      {/* Banner / Role Intro */}
      <section className="bg-emerald-50 border border-emerald-100 p-6 rounded-2xl flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h2 className="text-2xl font-extrabold text-emerald-950">
            {(() => {
              switch (language) {
                case 'हिंदी': return 'नमस्ते, रमेश!';
                case 'తెలుగు': return 'నమస్తే, రమేష్!';
                case 'தமிழ்': return 'வணக்கம், ரமேஷ்!';
                case 'ಕನ್ನಡ': return 'ನಮಸ್ತೆ, ರಮೇಶ್!';
                case 'मराठी': return 'नमस्कार, रमेश!';
                case 'বাংলা': return 'নমস্কার, রমেশ!';
                case 'മലയാളം': return 'നമസ്കാരം, രമേഷ്!';
                default: return 'Hello, Ramesh!';
              }
            })()} 👋
          </h2>
          <p className="text-emerald-700 text-sm font-medium mt-1">
            {(() => {
              switch (language) {
                case 'हिंदी': return 'आज अपने कृषि या फूलों के कचरे को मूल्यवान पन्नों में बदलने के लिए तैयार हैं?';
                case 'తెలుగు': return 'మీ వ్యవసాయ వ్యర్థాలను మరియు పువ్వులను పర్యావరణ కాగితంగా మార్చడానికి సిద్ధంగా ఉన్నారా?';
                case 'தமிழ்': return 'உங்கள் விவசாய மற்றும் பூக்கழிவுகளை மதிப்புமிக்க காகிதங்களாக மாற்றத் தயாரா?';
                case 'ಕನ್ನಡ': return 'ನಿಮ್ಮ ಕೃಷಿ ಮತ್ತು ಹೂವಿನ ತ್ಯಾಜ್ಯವನ್ನು ಪರಿಸರ ಸ್ನೇಹಿ ಕಾಗದವನ್ನಾಗಿ ಮಾಡಲು ಸಿದ್ಧರಿದ್ದೀರಾ?';
                case 'मराठी': return 'तुमचा शेतीचा कचरा आणि फुले कागदात बदलण्यासाठी तयार आहात का?';
                case 'বাংলা': return 'আজ আপনার কৃষি বর্জ্য এবং ঝরা ফুলকে পরিবেশ-বান্ধব কাগজে রূপান্তর করতে প্রস্তুত?';
                case 'മലയാളം': return 'നിങ്ങളുടെ കാർഷിക മാലിന്യങ്ങളും പൂക്കടകളിലെ അവശിഷ്ടങ്ങളും പേപ്പറുകളാക്കി മാറ്റാൻ തയ്യാറാണോ?';
                default: return 'Ready to route your agricultural residuals and sacred flora directly into certified handmade paper?';
              }
            })()}
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          <button 
            onClick={() => setActiveTab('listings')}
            className={`px-4 py-2 text-xs font-bold rounded-lg transition-all ${
              activeTab === 'listings' 
              ? 'bg-emerald-800 text-white shadow' 
              : 'bg-white text-emerald-800 border border-emerald-100 hover:bg-emerald-50'
            }`}
          >
            🌾 Feed Stubble & Crop Waste
          </button>
          <button 
            onClick={() => setActiveTab('flower-vendors')}
            className={`px-4 py-2 text-xs font-bold rounded-lg transition-all ${
              activeTab === 'flower-vendors' 
              ? 'bg-emerald-800 text-white shadow' 
              : 'bg-white text-emerald-800 border border-emerald-100 hover:bg-emerald-50'
            }`}
          >
            🌸 Flower Vendor Registry
          </button>
          <button 
            onClick={() => setActiveTab('ewaste')}
            className={`px-4 py-2 text-xs font-bold rounded-lg transition-all ${
              activeTab === 'ewaste' 
              ? 'bg-emerald-800 text-white shadow' 
              : 'bg-white text-emerald-800 border border-emerald-100 hover:bg-emerald-50'
            }`}
          >
            💻 Tech E-Waste Recycler
          </button>
        </div>
      </section>

      {/* Success Banner */}
      {successMsg && (
        <div className="bg-emerald-900 text-emerald-50 p-4 rounded-xl font-bold flex items-center gap-2 shadow-lg animate-bounce border border-emerald-700">
          <CheckCircle2 className="w-5 h-5 text-emerald-300 shrink-0" />
          <span>{successMsg}</span>
        </div>
      )}

      {/* Tab content */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Left main: Forms */}
        <div className="lg:col-span-8 space-y-6">
          {activeTab === 'listings' && (
            <div className="bg-white rounded-2xl border border-emerald-100 overflow-hidden shadow-sm">
              <div className="bg-emerald-900 px-6 py-4 text-white">
                <h3 className="text-lg font-bold flex items-center gap-2 tracking-tight">
                  <Sprout className="w-5 h-5 text-emerald-300" />
                  List Residual Agricultural / Plant Waste
                </h3>
                <p className="text-xs text-emerald-200 mt-1">
                  List your straw, bagasse, or coconut fiber waste for free on-demand logistics collections.
                </p>
              </div>

              <form onSubmit={handleCreateGenericListing} className="p-6 space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-emerald-905 block">Waste Category</label>
                    <select 
                      value={wasteType}
                      onChange={(e) => setWasteType(e.target.value)}
                      className="w-full bg-emerald-50/50 border border-emerald-200 rounded-xl p-3 focus:border-emerald-700 focus:bg-white text-emerald-950 text-sm outline-none transition-all font-semibold"
                    >
                      <option value="Rice Straw">Rice Straw (पैरा का भूसा)</option>
                      <option value="Wheat Straw">Wheat Straw (गेहूं का भूसा)</option>
                      <option value="Sugarcane Bagasse">Sugarcane Bagasse (गन्ने की खोई)</option>
                      <option value="Coconut Husk">Coconut Husk (नारियल जूट/भूसा)</option>
                      <option value="Banana Stem Fiber">Banana Stem Fiber (केले के पौधे का तना)</option>
                    </select>
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-emerald-900 block">Estimated Residual Weight (kg)</label>
                    <input 
                      type="number" 
                      value={quantity}
                      onChange={(e) => setQuantity(e.target.value)}
                      placeholder="e.g. 150 (किलोग्राम दर्ज करें)"
                      className="w-full bg-emerald-50/50 border border-emerald-200 rounded-xl p-3 focus:border-emerald-700 focus:bg-white text-emerald-950 text-sm outline-none transition-all font-semibold"
                    />
                  </div>
                </div>

                {/* Evidence Photo */}
                <div className="space-y-2">
                  <label className="text-xs font-bold text-emerald-900 block">IoT Photographic Density Evidence</label>
                  
                  {photoState === 'idle' && (
                    <button 
                      type="button"
                      onClick={() => {
                        setPhotoState('capturing');
                        setTimeout(() => setPhotoState('captured'), 1200);
                      }}
                      className="w-full h-32 flex flex-col items-center justify-center border-2 border-dashed border-emerald-200 rounded-xl bg-slate-50/50 hover:bg-emerald-50/40 hover:border-emerald-400 transition-all text-slate-500 gap-2 group cursor-pointer"
                    >
                      <Camera className="w-8 h-8 text-emerald-700 opacity-80 group-hover:scale-110 transition-transform" />
                      <span className="text-xs font-bold text-emerald-900">Activate Crop Camera Stream</span>
                      <p className="text-[10px] text-slate-400">Captures pile density to calibrate sensor volume scales</p>
                    </button>
                  )}

                  {photoState === 'capturing' && (
                    <div className="w-full h-32 flex flex-col items-center justify-center border border-emerald-200 rounded-xl bg-emerald-50 text-emerald-800 gap-2 font-semibold">
                      <Sparkles className="w-6 h-6 animate-spin text-emerald-800" />
                      <span className="text-xs">Analyzing spatial pile coordinates...</span>
                    </div>
                  )}

                  {photoState === 'captured' && (
                    <div className="w-full h-32 flex flex-col items-center justify-center border border-emerald-700 rounded-xl bg-emerald-900 text-emerald-50 gap-1.5">
                      <CheckCircle2 className="w-6 h-6 text-amber-300 animate-pulse" />
                      <span className="text-xs font-bold">Spatial Density Verified: OK</span>
                      <p className="text-[10px] text-emerald-300">File uploaded: crop_evidence_pile_density_v4.jpg</p>
                      <button 
                        type="button" 
                        onClick={() => setPhotoState('idle')} 
                        className="text-[10px] text-amber-200 underline mt-1 hover:text-white"
                      >
                        Retake Photo
                      </button>
                    </div>
                  )}
                </div>

                <button 
                  type="submit"
                  className="w-full bg-emerald-850 hover:bg-emerald-950 text-white font-bold py-3.5 rounded-xl shadow-md active:scale-[0.99] transition-all flex items-center justify-center gap-2 cursor-pointer text-sm"
                >
                  <Plus className="w-4 h-4 text-emerald-300" />
                  Request Free Waste Collection Transit
                </button>
              </form>
            </div>
          )}

          {activeTab === 'flower-vendors' && (
            // Floral waste / Flower Vendors Tab
            <div className="space-y-6">
              
              {/* Register as Flower Vendor Form */}
              {!registeredAsVendor && (
                <div className="bg-gradient-to-br from-amber-50 to-white rounded-2xl border border-amber-200 p-6 shadow-sm">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-10 h-10 bg-amber-400/20 rounded-xl flex items-center justify-center text-amber-900">
                      <Sparkles className="w-5 h-5" />
                    </div>
                    <div>
                      <h3 className="text-base font-extrabold text-amber-950">Add Flower Vendor Registry</h3>
                      <p className="text-xs text-amber-800 font-medium">Have a temple garland flower shop? Join and list sacred floral dumps!</p>
                    </div>
                  </div>

                  <form onSubmit={handleRegisterAsFlowerVendor} className="space-y-4">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="text-[11px] font-bold text-amber-900 uppercase block mb-1">Flower Shop Name</label>
                        <input 
                          type="text" 
                          value={shopName}
                          onChange={(e) => setShopName(e.target.value)}
                          placeholder="e.g. Mahadev Floriculture"
                          className="w-full bg-white border border-amber-200 rounded-xl p-2.5 text-xs outline-none focus:border-amber-500 font-medium text-slate-800"
                        />
                      </div>
                      <div>
                        <label className="text-[11px] font-bold text-amber-900 uppercase block mb-1">Garland Source (Temple Location)</label>
                        <input 
                          type="text" 
                          value={templeLocation}
                          onChange={(e) => setTempleLocation(e.target.value)}
                          placeholder="e.g. Somnath Temple Ghats"
                          className="w-full bg-white border border-amber-200 rounded-xl p-2.5 text-xs outline-none focus:border-amber-500 font-medium text-slate-800"
                        />
                      </div>
                    </div>
                    <div className="flex justify-end pt-2">
                      <button 
                        type="submit"
                        className="bg-amber-700 hover:bg-amber-900 text-white font-bold text-xs px-5 py-2.5 rounded-lg active:scale-95 transition-all shadow cursor-pointer shadow-amber-800/20"
                      >
                        Register Shop as Certified Flower Vendor
                      </button>
                    </div>
                  </form>
                </div>
              )}

              {/* List Flower waste form */}
              <div className="bg-white rounded-2xl border border-emerald-100 overflow-hidden shadow-sm">
                <div className="bg-amber-900 px-6 py-4 text-white">
                  <h3 className="text-lg font-bold flex items-center gap-2 tracking-tight">
                    <ShoppingBag className="w-5 h-5 text-amber-300" />
                    Report Sacred Temple Flower Waste Dump
                  </h3>
                  <p className="text-xs text-amber-200 mt-1">
                    List marigolds, roses, and jasmines from your licensed garlands shop for seed card pressing.
                  </p>
                </div>

                <form onSubmit={handleCreateFlowerListing} className="p-6 space-y-5">
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <div>
                      <label className="text-xs font-bold text-slate-700 block mb-1">Select Garlands Shop</label>
                      <select 
                        value={shopName}
                        onChange={(e) => setShopName(e.target.value)}
                        className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 text-slate-700 text-xs outline-none font-semibold"
                        required
                      >
                        <option value="">-- Choose shop --</option>
                        {vendorsList.map((vendor) => (
                          <option key={vendor.id} value={vendor.name}>{vendor.name}</option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label className="text-xs font-bold text-slate-700 block mb-1">Dominated Blossom</label>
                      <select 
                        value={flowerType}
                        onChange={(e) => setFlowerType(e.target.value)}
                        className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 text-slate-700 text-xs outline-none font-semibold"
                      >
                        <option value="Marigold & Rose">Orange Marigold (गेंदा)</option>
                        <option value="Rose Petals">Sacred Rose Petals (गुलाब)</option>
                        <option value="Jasmine & Lilies">Pure Jasmine (चमेली)</option>
                        <option value="Lotus stalks">Temple Lotus (कमल)</option>
                      </select>
                    </div>

                    <div>
                      <label className="text-xs font-bold text-slate-700 block mb-1">Floral Weight (kg)</label>
                      <input 
                        type="number" 
                        value={flowerQty}
                        onChange={(e) => setFlowerQty(e.target.value)}
                        placeholder="Weight e.g. 25"
                        className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 text-slate-700 text-xs outline-none font-semibold"
                        required
                      />
                    </div>
                  </div>

                  <button 
                    type="submit"
                    className="w-full bg-amber-800 hover:bg-amber-950 text-white font-bold py-3.5 rounded-xl shadow-md active:scale-[0.99] transition-all flex items-center justify-center gap-2 cursor-pointer text-sm"
                  >
                    <Plus className="w-4 h-4 text-amber-300" />
                    Submit Sacred Floral Batch for Seed-Paper Collection
                  </button>
                </form>
              </div>

              {/* Grid of registered floral vendors */}
              <div className="space-y-3">
                <h4 className="text-sm font-extrabold text-emerald-950 tracking-wider uppercase">
                  ACTIVE ON-GRID INDIAN FLOWER VENDORS
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  {vendorsList.map((vendor) => (
                    <div key={vendor.id} className="bg-amber-50/40 p-4 rounded-xl border border-amber-200/50 flex flex-col justify-between">
                      <div>
                        <div className="flex justify-between items-start">
                          <span className="bg-amber-100 text-amber-800 text-[9px] font-bold px-2 py-0.5 rounded-full">
                            Active Vendor
                          </span>
                          <span className="text-[10px] text-slate-400">{vendor.joinedDate}</span>
                        </div>
                        <h4 className="font-bold text-emerald-950 text-sm mt-2">{vendor.name}</h4>
                        <p className="text-[10px] text-emerald-800 font-semibold">{vendor.location}</p>
                        <p className="text-xs text-slate-500 mt-2 italic font-mono">{vendor.specialtyWaste}</p>
                      </div>
                      <div className="mt-4 pt-2 border-t border-amber-100 flex items-center justify-between text-[11px] text-slate-400">
                        <span>Capacity: <strong className="text-slate-700">{vendor.monthlyCapacity}kg/mo</strong></span>
                        <span className="text-emerald-800 font-bold">{vendor.contact}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

            </div>
          )}

          {activeTab === 'ewaste' && (
            <div className="space-y-6 animate-in fade-in duration-300">
              {/* Recycler registration info/header */}
              <div className="bg-gradient-to-br from-slate-900 via-indigo-950 to-slate-950 text-white rounded-2xl border border-indigo-500/20 shadow-xl overflow-hidden">
                <div className="p-6 relative">
                  <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-500/10 rounded-full blur-3xl -z-10" />
                  <h3 className="text-xl font-bold flex items-center gap-2 tracking-tight">
                    <span className="p-1.5 bg-indigo-500/20 text-indigo-400 rounded-lg">💻</span>
                    E-Waste Recycling Hub
                  </h3>
                  <p className="text-xs text-slate-300 mt-2 max-w-xl leading-relaxed">
                    Upcycle chargers, telephone lines, and silicon circuit boards. Together we extract and salvage heavy metals (copper, gold) while refining the non-toxic bio-cellulose backplanes to reinforce circular paper with beautiful, high-contrast, glittering textures.
                  </p>
                </div>
              </div>

              {/* Form & scan */}
              <div className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden animate-in zoom-in-95 duration-200">
                <div className="bg-indigo-950 px-6 py-4 text-white">
                  <h4 className="text-sm font-bold flex items-center gap-2">
                    <span>⚡</span>
                    Report Salvaged High-Tech Scrap Batch
                  </h4>
                  <p className="text-[11px] text-slate-300">
                    Estimate metal yields and earn direct eco-credit incentives.
                  </p>
                </div>

                <form onSubmit={handleCreateEWasteListing} className="p-6 space-y-5">
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <div>
                      <label className="text-[11px] font-bold text-slate-600 block mb-1">Scrap Recycler Name</label>
                      <input 
                        type="text"
                        value={recyclerName}
                        onChange={(e) => setRecyclerName(e.target.value)}
                        placeholder="e.g. Ramesh Chandra"
                        className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 text-slate-700 text-xs outline-none focus:border-indigo-500 font-semibold"
                      />
                    </div>

                    <div>
                      <label className="text-[11px] font-bold text-slate-600 block mb-1">Tech Scrap Category</label>
                      <select 
                        value={eWasteType}
                        onChange={(e) => setEWasteType(e.target.value)}
                        className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 text-slate-700 text-xs outline-none focus:border-indigo-500 font-semibold"
                      >
                        <option value="Silicon PCB Boards">Silicon Printed Circuit Boards (सर्किट बोर्ड)</option>
                        <option value="Copper Wire & Cables">Copper Wire & Charger Cables (तांबे के तार और केबल)</option>
                        <option value="Computer Frame Scrap">Chassis Frames & Adapters (कंप्यूटर चैसिस व एडॉप्टर)</option>
                      </select>
                    </div>

                    <div>
                      <label className="text-[11px] font-bold text-slate-600 block mb-1">Batch Weight (kg)</label>
                      <input 
                        type="number"
                        value={eWasteQty}
                        onChange={(e) => setEWasteQty(e.target.value)}
                        placeholder="Weight e.g. 12"
                        className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 text-slate-700 text-xs outline-none focus:border-indigo-500 font-semibold"
                        required
                      />
                    </div>
                  </div>

                  {/* Tech spectroscopic verification simulation */}
                  <div className="p-4 bg-indigo-50/40 rounded-xl border border-indigo-100 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                    <div className="space-y-1">
                      <h5 className="text-xs font-bold text-indigo-950 flex items-center gap-1">
                        <span>🔍</span> Heavy-Metal Purity Spectro-Scan
                      </h5>
                      <p className="text-[10px] text-slate-500">
                        Scan elements to calculate pure copper (Cu) and gold (Au) trace indices.
                      </p>
                    </div>

                    {purityScanState === 'idle' && (
                      <button 
                        type="button"
                        onClick={() => {
                          setPurityScanState('scanning');
                          setTimeout(() => setPurityScanState('scanned'), 1200);
                        }}
                        className="bg-indigo-600 hover:bg-indigo-800 text-white font-bold text-[10px] px-3.5 py-2 rounded-lg cursor-pointer transition-all uppercase tracking-wider outline-none"
                      >
                        Initiate Heavy-Metal Scan
                      </button>
                    )}

                    {purityScanState === 'scanning' && (
                      <div className="flex items-center gap-2 text-indigo-800 text-[10px] font-bold animate-pulse">
                        <span className="w-2.5 h-2.5 bg-indigo-600 rounded-full animate-ping" />
                        <span>Calibrating magnetic density...</span>
                      </div>
                    )}

                    {purityScanState === 'scanned' && (
                      <div className="flex flex-col items-end gap-0.5">
                        <span className="text-[10px] text-emerald-800 font-bold flex items-center gap-1">
                          ✅ High Yield Cu/Au Target Verified
                        </span>
                        <p className="text-[9px] text-slate-400 font-mono">
                          Yield: Cu: 24.5%, Au: 0.04% (No toxic lead leaching)
                        </p>
                      </div>
                    )}
                  </div>

                  {/* Calculations / rewards metrics */}
                  {Number(eWasteQty) > 0 && (
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-3 p-3 bg-slate-50/60 rounded-xl border border-slate-200/60 text-center font-mono">
                      <div className="p-2 bg-white rounded-lg shadow-sm border border-slate-100">
                        <p className="text-[9px] text-slate-400">Recoverable Copper (Cu)</p>
                        <p className="text-xs font-bold text-amber-700">~{Math.round(Number(eWasteQty) * 180)} g</p>
                      </div>
                      <div className="p-2 bg-white rounded-lg shadow-sm border border-slate-100">
                        <p className="text-[9px] text-slate-400">Precious Gold (Au)</p>
                        <p className="text-xs font-bold text-amber-500">~{(Number(eWasteQty) * 0.12).toFixed(2)} g</p>
                      </div>
                      <div className="p-2 bg-white rounded-lg shadow-sm border border-slate-100">
                        <p className="text-[9px] text-slate-400">Molded Fiber Filler</p>
                        <p className="text-xs font-bold text-slate-700">~{Math.round(Number(eWasteQty) * 0.7)} kg</p>
                      </div>
                      <div className="p-2 bg-white rounded-lg shadow-sm border border-slate-100">
                        <p className="text-[9px] text-slate-400">Rewards Awarded</p>
                        <p className="text-xs font-bold text-emerald-700">+{Math.round(Number(eWasteQty) * 12)} XP</p>
                      </div>
                    </div>
                  )}

                  <button 
                    type="submit"
                    className="w-full bg-indigo-900 hover:bg-indigo-950 text-white font-bold py-3.5 rounded-xl shadow-md active:scale-[0.99] transition-all flex items-center justify-center gap-2 cursor-pointer text-sm border-b-2 border-indigo-950"
                  >
                    <span>⚡</span> Submit Electronics Scrap for Pulper Fusion
                  </button>
                </form>
              </div>

              {/* Historical collections list */}
              <div className="bg-slate-50 p-4 rounded-xl border border-slate-200/60">
                <h5 className="text-[11px] font-extrabold text-slate-600 uppercase tracking-widest mb-3">
                  Approved High-Tech Citizen Scrap Ledger
                </h5>
                <div className="space-y-2">
                  <div className="bg-white p-3 rounded-lg border border-slate-200/60 flex items-center justify-between text-xs font-mono">
                    <div className="flex items-center gap-2">
                      <span className="p-1 bg-indigo-50 text-indigo-700 font-bold rounded">w-e1</span>
                      <strong className="text-slate-700">Circuit Boards</strong>
                    </div>
                    <span>Weight: <strong className="text-emerald-700">28kg</strong></span>
                    <span className="bg-indigo-50 text-indigo-700 text-[10px] font-bold px-2 py-0.5 rounded-full">Recycler verified</span>
                  </div>
                  <div className="bg-white p-3 rounded-lg border border-slate-200/60 flex items-center justify-between text-xs font-mono opacity-70">
                    <div className="flex items-center gap-2">
                      <span className="p-1 bg-slate-50 text-slate-500 font-bold rounded">w-e2</span>
                      <strong className="text-slate-500">Mutilated Telephone Wire</strong>
                    </div>
                    <span>Weight: <strong className="text-slate-700">45kg</strong></span>
                    <span className="bg-emerald-50 text-emerald-700 text-[10px] font-bold px-2 py-0.5 rounded-full">Collected</span>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Right side: Impacts & recent contributions */}
        <div className="lg:col-span-4 space-y-6">
          
          {/* Visual statistics card */}
          <div className="bg-gradient-to-br from-emerald-900 to-emerald-950 text-white rounded-2xl p-6 relative overflow-hidden shadow-lg border border-emerald-800">
            <h4 className="text-slate-300 font-bold tracking-widest text-[10px] uppercase">
              Ramesh's Bio-Impact Matrix
            </h4>
            
            <div className="mt-6 space-y-4">
              <div>
                <p className="text-xs text-emerald-300 font-bold uppercase tracking-wide">Total Recycled Residuals</p>
                <p className="text-4xl font-extrabold text-emerald-50 leading-tight">
                  {total.toLocaleString()} <span className="text-lg font-bold">kg</span>
                </p>
                <div className="h-1.5 w-full bg-emerald-800 rounded-full overflow-hidden mt-2">
                  <div className="h-full bg-amber-400" style={{ width: `${Math.min(total / 30, 100)}%` }}></div>
                </div>
              </div>

              <div className="flex justify-between items-center bg-emerald-950/50 p-3 rounded-xl border border-emerald-800/50">
                <div>
                  <p className="text-[10px] text-emerald-300 uppercase font-semibold">Forest Equivalent</p>
                  <p className="text-base font-bold text-amber-300">🌳 Saved ~{trees} trees</p>
                </div>
                <div className="text-right">
                  <p className="text-[10px] text-emerald-300 uppercase font-semibold">Decarbon Credit</p>
                  <p className="text-base font-bold text-emerald-300">+{Math.round(total * 0.9)} kg CO2</p>
                </div>
              </div>
            </div>

            <div className="absolute -right-12 -bottom-12 opacity-10">
              <Sprout className="w-48 h-48" />
            </div>
          </div>

          {/* Active Listings / Contributions */}
          <div className="bg-white rounded-2xl border border-emerald-100 p-5 shadow-sm space-y-4">
            <h4 className="text-xs font-bold text-slate-400 tracking-wider uppercase">
              YOUR CONTRIBUTIONS LEDGER
            </h4>

            <div className="divide-y divide-emerald-50 max-h-[300px] overflow-y-auto pr-2">
              {listings.map((item) => (
                <div key={item.id} className="py-3 flex justify-between items-start hover:bg-emerald-50/20 transition-colors rounded-lg px-2">
                  <div className="flex items-start gap-2.5">
                    <div className={`p-1.5 rounded-lg ${
                      item.isEWaste ? 'bg-indigo-100 text-indigo-800' : 
                      item.isFlower ? 'bg-amber-100 text-amber-800' : 
                      'bg-emerald-50 text-emerald-800'
                    }`}>
                      {item.isEWaste ? <span>💻</span> : <Sprout className="w-3.5 h-3.5" />}
                    </div>
                    <div>
                      <p className="font-bold text-emerald-950 text-xs sm:text-sm">
                        {item.type} 
                        {item.isFlower && <span className="text-[10px] bg-amber-100 text-amber-800 px-1 py-0.5 rounded ml-1">Sacred Flower</span>}
                        {item.isEWaste && <span className="text-[10px] bg-indigo-100 text-indigo-800 px-1 py-0.5 rounded ml-1 font-mono font-bold">⚡ E-Waste</span>}
                      </p>
                      <p className="text-[10px] text-slate-400 font-medium">
                        {item.date} {item.vendorName && `• ${item.vendorName}`}
                      </p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="font-bold text-emerald-900 text-xs leading-none">+{item.quantity} kg</p>
                    <span className={`inline-block py-0.5 px-1.5 rounded-full text-[9px] font-extrabold uppercase mt-1 tracking-wide ${
                      item.status === 'verified' ? 'bg-emerald-100 text-emerald-800' : 
                      item.status === 'collected' ? 'bg-sky-100 text-sky-800' :
                      'bg-amber-100 text-amber-800'
                    }`}>
                      {item.status}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>

      </div>

    </div>
  );
}
