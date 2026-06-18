import React, { useState, useEffect } from 'react';
import { MapPin, Navigation, ArrowRight, CheckCircle2, RotateCcw, ZoomIn, ZoomOut, Compass, Search, Leaf } from 'lucide-react';
import { PickupRoute } from '../types';
import { INITIAL_PICKUPS } from '../data';

interface CollectorProps {
  language: string;
}

export default function CollectorView({ language }: CollectorProps) {
  const [routes, setRoutes] = useState<PickupRoute[]>(INITIAL_PICKUPS);
  const [selectedRoute, setSelectedRoute] = useState<PickupRoute | null>(INITIAL_PICKUPS[0]);
  const [routeActive, setRouteActive] = useState(false);
  const [timeLeft, setTimeLeft] = useState(30); // 30 seconds for simulated route transit
  const [zoomScale, setZoomScale] = useState(1);
  const [mapOffsetX, setMapOffsetX] = useState(0);
  const [mapOffsetY, setMapOffsetY] = useState(0);

  useEffect(() => {
    let timerInterval: any;
    if (routeActive && timeLeft > 0) {
      timerInterval = setInterval(() => {
        setTimeLeft((prev) => prev - 1);
      }, 1000);
    } else if (timeLeft === 0 && routeActive) {
      setRouteActive(false);
      alert(`Transit Completed! Collected waste delivered to pulper. ₹${selectedRoute?.incentive} has been added to your collector wallet.`);
      
      // Update route in local ledger
      if (selectedRoute) {
        setRoutes(prev => prev.map(r => r.id === selectedRoute.id ? { ...r, status: 'completed' } : r));
        setSelectedRoute(prev => prev ? { ...prev, status: 'completed' } : null);
      }
      setTimeLeft(30);
    }
    return () => clearInterval(timerInterval);
  }, [routeActive, timeLeft, selectedRoute]);

  const handleStartRoute = () => {
    if (routeActive) {
      // Cancel logic
      setRouteActive(false);
      setTimeLeft(30);
    } else {
      setRouteActive(true);
      setTimeLeft(30);
    }
  };

  const handleZoom = (factor: number) => {
    setZoomScale(prev => Math.min(Math.max(prev * factor, 0.8), 2.5));
  };

  const handleRecenter = () => {
    setZoomScale(1);
    setMapOffsetX(0);
    setMapOffsetY(0);
  };

  const formattedTime = () => {
    const mins = Math.floor(timeLeft / 60);
    const secs = timeLeft % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <div className="relative h-[calc(100vh-140px)] w-full overflow-hidden flex flex-col md:flex-row antialiased animate-in fade-in duration-300">
      
      {/* Sidebar: Lists of upcoming pickups */}
      <div className="w-full md:w-80 bg-white border-r border-emerald-100 flex flex-col shrink-0 overflow-y-auto h-2/5 md:h-full shadow-md z-10 relative">
        <div className="p-4 bg-emerald-900 text-white sticky top-0 z-20 shadow">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-extrabold uppercase tracking-wide">Decentralized Transit</h3>
            <span className="text-[10px] bg-emerald-800 text-emerald-300 px-2 py-0.5 rounded-full font-bold">
              {routes.filter(r => r.status !== 'completed').length} Pending
            </span>
          </div>
          <p className="text-[11px] text-emerald-300 mt-1">Route your utility truck to verified waste piles.</p>
        </div>

        <div className="p-2 space-y-2 flex-grow">
          {routes.map((route) => (
            <button
              key={route.id}
              onClick={() => {
                if (!routeActive) {
                  setSelectedRoute(route);
                } else {
                  alert('Finish or cancel current transit before switching routing paths.');
                }
              }}
              className={`w-full text-left p-3 rounded-xl border transition-all ${
                selectedRoute?.id === route.id
                  ? 'bg-emerald-50/80 border-emerald-300 shadow-sm ring-1 ring-emerald-300/40'
                  : 'bg-white border-slate-100 hover:bg-slate-50'
              } flex items-start gap-2.5 outline-none`}
            >
              <div className={`p-1.5 rounded-lg shrink-0 ${
                route.isEWaste ? 'bg-indigo-150 text-indigo-700' :
                route.isFlower ? 'bg-amber-100 text-amber-800' : 
                'bg-emerald-100 text-emerald-800'
              }`}>
                {route.isEWaste ? '💻' : route.isFlower ? '🌸' : <Leaf className="w-3.5 h-3.5 text-emerald-800" />}
              </div>
              <div className="flex-grow min-w-0">
                <div className="flex justify-between items-start gap-1">
                  <h4 className="font-bold text-emerald-950 text-xs sm:text-sm truncate">
                    {route.title}
                  </h4>
                  <span className={`text-[8px] font-extrabold uppercase px-1.5 py-0.5 rounded-full whitespace-nowrap shrink-0 ${
                    route.status === 'completed' ? 'bg-emerald-200 text-emerald-900' : 'bg-amber-100 text-amber-800'
                  }`}>
                    {route.status}
                  </span>
                </div>
                <p className="text-[10px] text-slate-500 mt-0.5 truncate">{route.subtitle}</p>
                <div className="flex items-center justify-between mt-2 pt-2 border-t border-slate-50 text-[10px]">
                  <span className="text-emerald-850 font-bold">Incentive: ₹{route.incentive}</span>
                  <span className="text-slate-400 font-medium">Dist: {route.distance}</span>
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Main Map Canvas Area */}
      <div className="flex-grow relative h-3/5 md:h-full bg-slate-100 overflow-hidden">
        
        {/* Mock Map Background with CSS Transform Zoom/Offset */}
        <div 
          className="absolute inset-0 transition-transform duration-300 origin-center select-none"
          style={{
            transform: `scale(${zoomScale}) translate(${mapOffsetX}px, ${mapOffsetY}px)`,
          }}
        >
          <img 
            src="https://images.unsplash.com/photo-1524661135-423995f22d0b?q=80&w=2000&auto=format&fit=crop" 
            alt="Vibrant Satellite Map Grid" 
            className="w-[120%] h-[120%] object-cover opacity-50 grayscale contrast-[110%] select-none scale-110 -left-10 -top-10 absolute pointer-events-none"
          />
          
          {/* Aesthetic Street lines to mock Delhi GIS Map */}
          <div className="absolute inset-0 border-y-[6px] border-emerald-700/15 rotate-12 pointer-events-none"></div>
          <div className="absolute inset-0 border-x-[4px] border-emerald-900/10 -rotate-45 pointer-events-none"></div>
          
          {/* Map pins corresponding to active routes */}
          {routes.map((pin) => {
            // Static simulated placement coordinates on satellite map
            let pinStyle = "top-[12%] left-[24%]";
            if (pin.id === 'p-2') pinStyle = "top-[38%] left-[58%]";
            if (pin.id === 'p-3') pinStyle = "top-[54%] left-[18%]";
            if (pin.id === 'p-4') pinStyle = "top-[72%] left-[46%]";
            if (pin.id === 'p-5') pinStyle = "top-[22%] left-[78%]";

            const isSelected = selectedRoute?.id === pin.id;

            return (
              <div 
                key={pin.id} 
                onClick={() => {
                  if (!routeActive) setSelectedRoute(pin);
                }}
                className={`absolute ${pinStyle} -translate-x-1/2 -translate-y-1/2 flex flex-col items-center cursor-pointer group z-20`}
              >
                <div className={`p-2.5 rounded-full shadow-lg border-2 transition-all ${
                  isSelected ? 'bg-amber-400 text-emerald-950 border-white scale-125 pulse-active' :
                  pin.status === 'completed' ? 'bg-emerald-600 text-white border-white opacity-80' :
                  pin.isEWaste ? 'bg-indigo-600 text-white border-white scale-110' :
                  pin.isFlower ? 'bg-rose-500 text-white border-white scale-110' :
                  'bg-emerald-800 text-emerald-100 border-white'
                }`}>
                  {pin.isEWaste ? '💻' : pin.isFlower ? '🌸' : <Navigation className="w-4 h-4 shrink-0" />}
                </div>
                <div className={`mt-1 bg-white px-2 py-0.5 rounded border text-[9px] font-bold shadow-sm ${
                  isSelected ? 'border-amber-400 text-amber-950 scale-105' : 'border-slate-100 text-slate-700'
                }`}>
                  {pin.title.split("'")[0]}
                </div>
              </div>
            );
          })}

          {/* User Location Indicator Dot */}
          <div className="absolute top-[45%] left-[35%] -translate-x-1/2 -translate-y-1/2 z-30">
            <div className="relative">
              <div className="absolute inset-0 bg-blue-600/30 rounded-full animate-ping w-8 h-8 -left-2 -top-2"></div>
              <div className="w-4 h-4 bg-blue-600 border-2 border-white rounded-full shadow-md z-10 pulse-active"></div>
            </div>
          </div>
        </div>

        {/* Floating Utilities (Zoom, Compass, Search) */}
        <div className="absolute right-4 top-4 flex flex-col gap-2 z-40">
          <button 
            onClick={() => handleZoom(1.2)}
            className="w-10 h-10 bg-white rounded-lg shadow-md border border-slate-100 hover:bg-slate-50 flex items-center justify-center text-slate-700 hover:text-emerald-900 active:scale-95 transition-all"
          >
            <ZoomIn className="w-4 h-4" />
          </button>
          
          <button 
            onClick={() => handleZoom(0.8)}
            className="w-10 h-10 bg-white rounded-lg shadow-md border border-slate-100 hover:bg-slate-50 flex items-center justify-center text-slate-700 hover:text-emerald-900 active:scale-95 transition-all"
          >
            <ZoomOut className="w-4 h-4" />
          </button>

          <button 
            onClick={handleRecenter}
            className="w-10 h-10 bg-white rounded-lg shadow-md border border-emerald-100 hover:bg-slate-50 flex items-center justify-center text-emerald-800 active:scale-95 transition-all mt-4"
          >
            <Compass className="w-4 h-4" />
          </button>
        </div>

        {/* Selected Route Info Drawer / Sliding Panel */}
        {selectedRoute && (
          <div className="absolute bottom-4 left-4 right-4 bg-white/95 backdrop-blur-md rounded-2xl shadow-xl shadow-slate-900/10 border border-emerald-100/60 p-4 md:p-5 z-40 animate-in slide-in-from-bottom-6 duration-300">
            <div className="flex justify-between items-start mb-4">
              <div className="flex items-center gap-3">
                <div className={`w-12 h-12 rounded-xl flex items-center justify-center shrink-0 ${
                  selectedRoute.isFlower ? 'bg-amber-100 text-amber-900' : 'bg-emerald-50 text-emerald-800'
                }`}>
                  {selectedRoute.isFlower ? '🌸' : '🌾'}
                </div>
                <div>
                  <h3 className="font-extrabold text-emerald-950 text-sm md:text-base">
                    {selectedRoute.title}
                  </h3>
                  <p className="text-xs text-slate-500 font-medium">
                    {selectedRoute.subtitle}
                  </p>
                </div>
              </div>

              <div className="text-right flex flex-col items-end">
                <span className={`text-[10px] font-extrabold px-2.5 py-0.5 rounded-full uppercase tracking-wider ${
                  selectedRoute.status === 'completed' ? 'bg-emerald-100 text-emerald-800' :
                  routeActive ? 'bg-blue-105 text-blue-800 animate-pulse' :
                  'bg-amber-100 text-amber-800'
                }`}>
                  {routeActive ? 'Collecting...' : selectedRoute.status}
                </span>
                <p className="text-[10px] text-slate-400 mt-1 font-sans">Collected en-route directly</p>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4 mb-4">
              <div className="bg-slate-50/60 p-3 rounded-xl border border-slate-100 flex flex-col justify-between">
                <span className="text-[10px] uppercase font-bold text-slate-400">Pulp Type</span>
                <span className="text-xs font-bold text-slate-800">
                  {selectedRoute.isFlower ? 'Marigold seed paper extract' : 'Cellulose Fiber'}
                </span>
              </div>
              <div className="bg-slate-50/60 p-3 rounded-xl border border-slate-100 flex flex-col justify-between animate-pulse">
                <span className="text-[10px] uppercase font-bold text-slate-400">Guaranteed Incentive</span>
                <span className="text-xs font-black text-emerald-900">₹{selectedRoute.incentive} / trip</span>
              </div>
            </div>

            {/* Simulated Live GPS Routing bar */}
            {routeActive && (
              <div className="mb-4 bg-emerald-50/50 p-3 rounded-xl border border-emerald-100 text-xs text-emerald-900">
                <div className="flex justify-between items-center mb-1 font-bold">
                  <span>GPS Tracking Truck #MH-04-A-102</span>
                  <span className="text-amber-700">{formattedTime()} mins remaining</span>
                </div>
                <div className="relative h-1.5 w-full bg-slate-200 rounded-full overflow-hidden">
                  <div 
                    className="h-full bg-emerald-700 transition-all duration-1000 ease-linear rounded-full" 
                    style={{ width: `${((30 - timeLeft) / 30) * 100}%` }}
                  />
                </div>
              </div>
            )}

            {/* Action buttons */}
            {selectedRoute.status === 'completed' ? (
              <div className="flex items-center gap-2 justify-center bg-emerald-50 text-emerald-850 py-3 rounded-xl font-bold text-xs">
                <CheckCircle2 className="w-4 h-4 text-emerald-700" />
                <span>Collection Finished Successfully & Delivered to Recycler</span>
              </div>
            ) : (
              <div className="flex gap-2">
                <button
                  onClick={handleStartRoute}
                  className={`flex-grow py-3 rounded-xl font-bold text-xs sm:text-sm text-center flex items-center justify-center gap-2 cursor-pointer transition-all active:scale-[0.98] ${
                    routeActive 
                      ? 'bg-red-650 hover:bg-red-800 text-white shadow shadow-red-200' 
                      : 'bg-emerald-850 hover:bg-emerald-950 text-white shadow shadow-emerald-900/25'
                  }`}
                >
                  <Navigation className={`w-4 h-4 ${routeActive ? 'animate-spin' : ''}`} />
                  <span>{routeActive ? 'Cancel Transit Route' : 'Establish Collector Compass Route'}</span>
                </button>
              </div>
            )}
          </div>
        )}
      </div>

    </div>
  );
}
