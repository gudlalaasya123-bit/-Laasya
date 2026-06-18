import React, { useState } from 'react';
import { 
  ShoppingCart, 
  CheckCircle2, 
  Leaf, 
  Award, 
  Heart, 
  Sparkles, 
  Search, 
  SlidersHorizontal, 
  ArrowUpDown, 
  RotateCcw,
  Tag,
  Cpu
} from 'lucide-react';
import { Product } from '../types';
import { PRODUCTS } from '../data';

interface MarketProps {
  onAddToCart: () => void;
  language: string;
}

export default function MarketView({ onAddToCart, language }: MarketProps) {
  // Filter States
  const [activeCategory, setActiveCategory] = useState<string>('all');
  const [activeMaterial, setActiveMaterial] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [maxPrice, setMaxPrice] = useState<number>(5000);
  const [sortBy, setSortBy] = useState<string>('default');
  const [cartState, setCartState] = useState<{ [key: string]: boolean }>({});

  const handleBuy = (id: string) => {
    setCartState(prev => ({ ...prev, [id]: true }));
    onAddToCart();
    setTimeout(() => {
      setCartState(prev => ({ ...prev, [id]: false }));
    }, 1500);
  };

  const handleResetFilters = () => {
    setActiveCategory('all');
    setActiveMaterial('all');
    setSearchQuery('');
    setMaxPrice(5000);
    setSortBy('default');
  };

  // Human category titles and translations
  const categories = [
    { key: 'all', label: 'All Circular Products', hindi: 'सभी चक्राकार उत्पाद', icon: '🛍️' },
    { key: 'jewelry', label: 'E-Waste Recycled Jewelry', hindi: 'ई-कचरा निर्मित आभूषण', icon: '✨' },
    { key: 'clothes', label: 'Sustainable Eco-Clothes', hindi: 'अपसाइकल वस्त्र', icon: '👕' },
  ];

  const materialFilters = [
    { key: 'all', label: 'All Raw Materials', count: PRODUCTS.length },
    { key: 'crop', label: '🌾 Ag-Waste & Crop Residue', count: PRODUCTS.filter(p => {
      const m = p.material.toLowerCase();
      return m.includes('bagasse') || m.includes('straw') || m.includes('banana') || m.includes('pulp') || m.includes('hemp') || m.includes('coir') || m.includes('stalks') || m.includes('coconut') || m.includes('wool');
    }).length },
    { key: 'flower', label: '🌸 Temple Floral Extract', count: PRODUCTS.filter(p => {
      const m = p.material.toLowerCase();
      const d = p.description.toLowerCase();
      return m.includes('flower') || m.includes('rose') || m.includes('marigold') || d.includes('flower') || d.includes('rose') || d.includes('marigold');
    }).length },
    { key: 'ewaste', label: '⚡ Salvaged E-Waste Metals', count: PRODUCTS.filter(p => {
      const m = p.material.toLowerCase();
      return m.includes('copper') || m.includes('gold') || m.includes('solder') || m.includes('mesh') || m.includes('silicon') || m.includes('resistor') || m.includes('cable') || m.includes('electronic') || m.includes('component') || m.includes('wafer') || m.includes('aluminum');
    }).length },
  ];

  // Filtering implementation
  const filteredProducts = PRODUCTS.filter(product => {
    // 1. Category Filter
    if (activeCategory !== 'all' && product.type !== activeCategory) {
      return false;
    }

    // 2. Material Waste Stream Filter
    if (activeMaterial !== 'all') {
      const materialLower = product.material.toLowerCase();
      const descLower = product.description.toLowerCase();
      if (activeMaterial === 'crop') {
        const isCrop = materialLower.includes('bagasse') || materialLower.includes('straw') || materialLower.includes('banana') || materialLower.includes('pulp') || materialLower.includes('hemp') || materialLower.includes('coir') || materialLower.includes('stalks') || materialLower.includes('coconut') || materialLower.includes('wool');
        if (!isCrop) return false;
      } else if (activeMaterial === 'flower') {
        const isFlower = materialLower.includes('flower') || materialLower.includes('rose') || materialLower.includes('marigold') || descLower.includes('flower') || descLower.includes('rose') || descLower.includes('marigold');
        if (!isFlower) return false;
      } else if (activeMaterial === 'ewaste') {
        const isEWaste = materialLower.includes('copper') || materialLower.includes('gold') || materialLower.includes('solder') || materialLower.includes('mesh') || materialLower.includes('silicon') || materialLower.includes('resistor') || materialLower.includes('cable') || materialLower.includes('electronic') || materialLower.includes('component') || materialLower.includes('wafer') || materialLower.includes('aluminum');
        if (!isEWaste) return false;
      }
    }

    // 3. Max Price Filter
    if (product.price > maxPrice) {
      return false;
    }

    // 4. Search Query Filter
    if (searchQuery.trim() !== '') {
      const q = searchQuery.toLowerCase();
      const matchesSearch = 
        product.title.toLowerCase().includes(q) || 
        product.description.toLowerCase().includes(q) || 
        product.material.toLowerCase().includes(q);
      if (!matchesSearch) return false;
    }

    return true;
  });

  // Sorting Implementation
  const sortedAndFilteredProducts = [...filteredProducts].sort((a, b) => {
    if (sortBy === 'price-asc') {
      return a.price - b.price;
    }
    if (sortBy === 'price-desc') {
      return b.price - a.price;
    }
    if (sortBy === 'name-asc') {
      return a.title.localeCompare(b.title);
    }
    return 0; // Default ordering
  });

  // Count matches helper
  const getCategoryCountInCurrentView = (catKey: string) => {
    if (catKey === 'all') return PRODUCTS.length;
    return PRODUCTS.filter(p => p.type === catKey).length;
  };

  const isFilterActive = activeCategory !== 'all' || activeMaterial !== 'all' || searchQuery !== '' || maxPrice < 5000 || sortBy !== 'default';

  return (
    <div className="py-8 px-4 max-w-7xl mx-auto space-y-8 animate-in fade-in duration-300">
      
      {/* Intro Banner */}
      <section className="bg-gradient-to-r from-emerald-950 via-emerald-900 to-emerald-950 rounded-3xl p-6 md:p-8 text-white relative overflow-hidden shadow-lg border border-emerald-800">
        <div className="relative z-10 max-w-3xl space-y-3">
          <span className="bg-emerald-500/25 border border-emerald-400/30 text-emerald-300 font-bold uppercase text-[10px] tracking-wider px-3 py-1 rounded-full inline-flex items-center gap-1">
            <Sparkles className="w-3 h-3 text-amber-300 animate-pulse" />
            {language === 'हिंदी' ? '100% संवहनीय ई-बाज़ार' : 'Decentralized Wearable Circular Marketplace'}
          </span>
          <h1 className="text-2xl md:text-4xl font-black text-white tracking-tight leading-none">
            {language === 'हिंदी' ? 'कचरे से कनक: अपसाइकल वस्त्र व आभूषण' : 'Upcycled Eco-Clothes & Tech-Waste Jewelry'}
          </h1>
          <p className="text-emerald-250 text-xs md:text-sm max-w-2xl leading-relaxed">
            {language === 'हिंदी' ? 'स्मार्टफोन सर्किट बोर्ड और तांबे के तारों से निर्मित आधुनिक आभूषण, सुखद मंदिर मालाओं व धान की पुआल से बने जैविक परिधान। प्रत्येक खरीद से कारीगरों का समर्थन करें।' : 'Purchase exquisite jewelry hand-forged from recycled smartphone circuit boards, resistors, and coaxial copper wires, paired with high-fashion apparel spun from agricultural rice straws and temple-flower bio-dyes.'}
          </p>
        </div>
        
        {/* Abstract decor */}
        <div className="absolute top-0 right-0 w-64 h-64 bg-emerald-500/10 rounded-full blur-3xl -z-10" />
      </section>

      {/* Main Interactive Marketplace Area */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        
        {/* Left Side: Specialized Category Control panel */}
        <aside className="lg:col-span-1 space-y-6">
          <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-5 space-y-6 sticky top-4">
            
            {/* Header */}
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <h3 className="font-extrabold text-slate-800 text-sm flex items-center gap-2">
                <SlidersHorizontal className="w-4 h-4 text-emerald-700" />
                <span>{language === 'हिंदी' ? 'विभाजन व फ़िल्टर' : 'Filter Collections'}</span>
              </h3>
              {isFilterActive && (
                <button 
                  onClick={handleResetFilters}
                  className="text-[10px] text-emerald-700 hover:text-emerald-900 font-extrabold flex items-center gap-1 bg-emerald-50 px-2 py-1 rounded-lg transition-all outline-none"
                >
                  <RotateCcw className="w-3 h-3" />
                  <span>Reset</span>
                </button>
              )}
            </div>

            {/* Category selection */}
            <div className="space-y-2.5">
              <h4 className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                {language === 'हिंदी' ? 'श्रेणियां' : 'Product Categories'}
              </h4>
              <div className="space-y-1">
                {categories.map((cat) => {
                  const isActive = activeCategory === cat.key;
                  return (
                    <button
                      key={cat.key}
                      onClick={() => setActiveCategory(cat.key)}
                      className={`w-full flex items-center justify-between p-2.5 rounded-xl text-left text-xs transition-all outline-none ${
                        isActive 
                        ? 'bg-emerald-900 text-white font-bold shadow-md shadow-emerald-950/15' 
                        : 'text-slate-600 hover:bg-slate-50 hover:text-emerald-900 font-semibold'
                      }`}
                    >
                      <span className="flex items-center gap-2">
                        <span>{cat.icon}</span>
                        <span>{language === 'हिंदी' ? cat.hindi : cat.label}</span>
                      </span>
                      <span className={`text-[10px] px-2 py-0.5 rounded-full font-mono font-bold ${
                        isActive ? 'bg-emerald-850 text-emerald-200' : 'bg-slate-50 text-slate-400'
                      }`}>
                        {getCategoryCountInCurrentView(cat.key)}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Material Source Selection */}
            <div className="space-y-2.5 pt-2">
              <h4 className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                {language === 'हिंदी' ? 'कच्चा माल' : 'Waste Stream Base'}
              </h4>
              <div className="space-y-1">
                {materialFilters.map((mat) => {
                  const isActive = activeMaterial === mat.key;
                  return (
                    <button
                      key={mat.key}
                      onClick={() => setActiveMaterial(mat.key)}
                      className={`w-full flex items-center justify-between p-2.5 rounded-xl text-left text-xs transition-all outline-none ${
                        isActive 
                        ? 'bg-indigo-900 text-white font-bold shadow' 
                        : 'text-slate-600 hover:bg-slate-50 hover:text-indigo-900 font-semibold'
                      }`}
                    >
                      <span>{mat.label}</span>
                      <span className={`text-[10px] font-mono font-bold ${
                        isActive ? 'text-indigo-200' : 'text-slate-400'
                      }`}>
                        ({mat.count})
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Price Cap selector */}
            <div className="space-y-2.5 pt-2">
              <div className="flex justify-between items-center text-xs">
                <h4 className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                  {language === 'हिंदी' ? 'अधिकतम मूल्य' : 'Max Price'}
                </h4>
                <strong className="text-emerald-900 font-mono text-xs">₹{maxPrice}</strong>
              </div>
              <input 
                type="range"
                min="100"
                max="5000"
                step="100"
                value={maxPrice}
                onChange={(e) => setMaxPrice(Number(e.target.value))}
                className="w-full h-1.5 bg-slate-100 rounded-lg appearance-none cursor-pointer accent-emerald-800"
              />
              <div className="flex justify-between text-[9px] text-slate-400 font-mono">
                <span>₹100</span>
                <span>₹2500</span>
                <span>₹5000</span>
              </div>
            </div>

          </div>
        </aside>

        {/* Right Side: Products Grid and Search utilities */}
        <main className="lg:col-span-3 space-y-6">
          
          {/* Top Control Bar: Search Input and Order Sorting */}
          <div className="bg-white p-4 rounded-2xl border border-slate-150 flex flex-col sm:flex-row items-center justify-between gap-4 shadow-sm">
            
            {/* Search */}
            <div className="relative w-full sm:max-w-md">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
              <input 
                type="text"
                placeholder={language === 'हिंदी' ? 'आभूषण, वस्त्र, झुमके, जैकेट खोजें...' : 'Search jewelry, clothing, earrings, jacket...'}
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-slate-50 border border-slate-200 rounded-xl py-2.5 pl-9 pr-4 text-xs outline-none focus:bg-white focus:border-emerald-700 font-semibold text-slate-700 placeholder:text-slate-400"
              />
              {searchQuery && (
                <button 
                  onClick={() => setSearchQuery('')}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 font-bold text-xs"
                >
                  ✕
                </button>
              )}
            </div>

            {/* Sorting and result metrics */}
            <div className="flex items-center gap-3 w-full sm:w-auto justify-between sm:justify-end shrink-0">
              <span className="text-xs text-slate-400 font-semibold">
                {sortedAndFilteredProducts.length} {sortedAndFilteredProducts.length === 1 ? 'item' : 'items'} found
              </span>
              <div className="relative flex items-center gap-1.5 bg-slate-50 border border-slate-200 rounded-xl px-2.5 py-1.5 text-xs text-slate-600 font-bold">
                <ArrowUpDown className="w-3.5 h-3.5 text-slate-400" />
                <select 
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="bg-transparent text-slate-700 outline-none pr-1 select-none font-semibold cursor-pointer"
                >
                  <option value="default">{language === 'हिंदी' ? 'क्रम: लोकप्रिय' : 'Sort: Featured'}</option>
                  <option value="price-asc">{language === 'हिंदी' ? 'मूल्य: कम से अधिक' : 'Price: Low to High'}</option>
                  <option value="price-desc">{language === 'हिंदी' ? 'मूल्य: अधिक से कम' : 'Price: High to Low'}</option>
                  <option value="name-asc">{language === 'हिंदी' ? 'नाम: A से Z' : 'Name: A to Z'}</option>
                </select>
              </div>
            </div>

          </div>

          {/* Catalog grid */}
          {sortedAndFilteredProducts.length === 0 ? (
            <div className="bg-slate-50/50 rounded-2xl border border-dashed border-slate-300 p-12 text-center space-y-4 animate-in zoom-in-95 duration-200">
              <div className="w-16 h-16 bg-slate-100 rounded-full flex items-center justify-center text-slate-400 text-2xl mx-auto">
                🔍
              </div>
              <div className="space-y-1 max-w-md mx-auto">
                <h4 className="font-bold text-slate-800 text-base">No Matching Circular Products</h4>
                <p className="text-xs text-slate-400 leading-relaxed">
                  We currently do not have items matching your exact specifications. Try relaxing your filters or search keywords.
                </p>
              </div>
              <button 
                onClick={handleResetFilters}
                className="bg-emerald-900 hover:bg-emerald-950 text-white font-bold text-xs px-4 py-2 rounded-xl transition-all"
              >
                Clear All Search Filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {sortedAndFilteredProducts.map((product) => {
                const isTech = product.type === 'jewelry' || product.type === 'tech-upcycled';
                return (
                  <div 
                    key={product.id}
                    className={`bg-white rounded-2xl overflow-hidden border transition-all duration-300 flex flex-col group relative ${
                      isTech 
                      ? 'border-indigo-100 hover:border-indigo-400 shadow-sm hover:shadow-indigo-950/10' 
                      : 'border-slate-100 hover:border-emerald-300 shadow-sm hover:shadow-emerald-950/5'
                    }`}
                  >
                    
                    {/* Badge and Image section */}
                    <div className="h-56 relative overflow-hidden bg-slate-50 select-none">
                      <img 
                        src={product.image} 
                        alt={product.title} 
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105 pointer-events-none"
                        referrerPolicy="no-referrer"
                      />
                      
                      {/* Left side tag */}
                      <span className={`absolute top-3 left-3 text-[9px] font-extrabold uppercase tracking-widest px-2.5 py-1 rounded-full shadow-sm ${
                        product.type === 'jewelry'
                        ? 'bg-indigo-900 text-white'
                        : product.type === 'clothes'
                        ? 'bg-amber-800 text-white'
                        : 'bg-emerald-900 text-white'
                      }`}>
                        {product.type === 'jewelry' ? '💍 Recycled Jewelry' : product.type === 'clothes' ? '👕 Upcycled wear' : product.badge || 'Popular'}
                      </span>

                      {/* Top right icon */}
                      <div className="absolute top-3 right-3 p-1.5 rounded-full bg-white/70 backdrop-blur-sm shadow border border-white/50 text-slate-700">
                        {product.type === 'jewelry' ? <Cpu className="w-3.5 h-3.5 text-indigo-600" /> : <Leaf className="w-3.5 h-3.5 text-emerald-700" />}
                      </div>
                    </div>

                    {/* Meta info and content section */}
                    <div className="p-4 flex-grow flex flex-col justify-between space-y-4">
                      
                      <div className="space-y-1.5">
                        <div className="flex items-center gap-1.5 text-[10px] font-bold text-slate-500">
                          <Tag className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                          <span className="truncate max-w-full text-slate-700 font-mono bg-slate-100 px-2 py-0.5 rounded-md">
                            {product.material}
                          </span>
                        </div>
                        
                        <h4 className="font-extrabold text-slate-900 text-sm sm:text-base leading-tight group-hover:text-emerald-900 transition-colors">
                          {product.title}
                        </h4>
                        
                        <p className="text-[11px] text-slate-400 line-clamp-3 leading-relaxed">
                          {product.description}
                        </p>
                      </div>

                      <div className="pt-3 border-t border-slate-50 flex items-center justify-between">
                        <div>
                          <p className="text-[9px] uppercase font-bold text-slate-400 tracking-wider">price (inclusive)</p>
                          <span className="font-black text-slate-900 text-lg">₹{product.price}.00</span>
                        </div>

                        <button
                          onClick={() => handleBuy(product.id)}
                          className={`px-4 py-2.5 rounded-xl font-bold text-xs transition-all flex items-center gap-1.5 cursor-pointer shadow-sm ${
                            cartState[product.id]
                              ? 'bg-emerald-600 text-white'
                              : isTech 
                                ? 'bg-indigo-900 hover:bg-zinc-900 text-white border-b-2 border-indigo-950' 
                                : 'bg-emerald-850 hover:bg-emerald-950 text-white border-b-2 border-emerald-950'
                          }`}
                        >
                          {cartState[product.id] ? (
                            <>
                              <CheckCircle2 className="w-3.5 h-3.5 text-amber-300" />
                              <span>Added!</span>
                            </>
                          ) : (
                            <>
                              <ShoppingCart className="w-3.5 h-3.5" />
                              <span>Buy Now</span>
                            </>
                          )}
                        </button>
                      </div>

                    </div>
                  </div>
                );
              })}
            </div>
          )}

          {/* Dynamic Science Link Section */}
          <div className="bg-gradient-to-br from-indigo-950 via-slate-900 to-indigo-950 text-indigo-100 rounded-3xl p-6 border border-indigo-500/10 flex flex-col md:flex-row justify-between items-center gap-6 relative overflow-hidden">
            <div className="space-y-1 md:max-w-md relative z-10 text-center md:text-left">
              <span className="text-[9px] font-extrabold uppercase tracking-widest text-indigo-300 bg-indigo-500/10 px-2 py-0.5 rounded-full inline-block">
                Carbon Credits & metallurgical telemetry
              </span>
              <h4 className="text-white font-bold text-base md:text-lg">Science Telemetry Verified</h4>
              <p className="text-[11px] text-slate-300 leading-relaxed">
                Click on the 🔬 <strong>Science & IoT Lab</strong> tab in onboarding to inspect metallurgical density, gas values, and micro-decomposition rates of these exact product batches!
              </p>
            </div>
            <div className="p-4 bg-white/5 border border-white/10 rounded-2xl text-center backdrop-blur-md shrink-0">
              <span className="text-[10px] text-indigo-400 font-bold block uppercase tracking-wider">Trace Metallurgical purity</span>
              <strong className="text-white font-mono text-base">99.8% Recycled Cu/Au</strong>
            </div>

            {/* BG Circles */}
            <div className="absolute -top-16 -left-16 w-36 h-36 bg-blue-500/10 rounded-full blur-2xl" />
          </div>

        </main>
      </div>

    </div>
  );
}
