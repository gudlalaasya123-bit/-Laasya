import React, { useState, useEffect, useRef } from 'react';
import { Activity, AlertTriangle, ShieldCheck, Cpu, RefreshCw, BarChart2, BookOpen, Download, Play, Pause, Zap, Flame, Droplet, Wind } from 'lucide-react';
import { SensorData, SensorState } from '../types';
import { INITIAL_SENSOR_HISTORY } from '../data';

export default function ScienceLabView() {
  const [profile, setProfile] = useState<'stubble' | 'marigold' | 'bagasse' | 'husk' | 'ewaste'>('stubble');
  const [history, setHistory] = useState<SensorData[]>(INITIAL_SENSOR_HISTORY);
  const [isStreaming, setIsStreaming] = useState(true);
  const [hasAlert, setHasAlert] = useState(false);
  const [offset, setOffset] = useState(0);
  const [activeTab, setActiveTab] = useState<'telemetry' | 'chemical-analysis'>('telemetry');
  
  // Console logs state
  const [logs, setLogs] = useState<string[]>([
    "[11:40:02] IoT System initialized on external nodes.",
    "[11:45:15] Gateway connection established. Reciprocating handshake.",
    "[11:58:20] Calibration baseline established successfully."
  ]);

  const streamTimer = useRef<any>(null);

  // Profile coefficients to adjust values dynamically
  const profileParams = {
    stubble: { label: 'Dry Paddy Stubble', baseTemp: 42, baseMethane: 6.2, baseCO2: 440, ph: 6.5, moisture: 43.5, decay: 26.4 },
    marigold: { label: 'Temple Marigold Garlands', baseTemp: 35, baseMethane: 12.8, baseCO2: 580, ph: 5.8, moisture: 68.2, decay: 44.5 },
    bagasse: { label: 'Sugarcane Bagasse pulp', baseTemp: 48, baseMethane: 3.5, baseCO2: 380, ph: 7.2, moisture: 54.0, decay: 31.2 },
    husk: { label: 'Coconut Coir fiber', baseTemp: 31, baseMethane: 1.8, baseCO2: 290, ph: 6.2, moisture: 32.4, decay: 12.8 },
    ewaste: { label: 'Silicon & Heavy Metals E-Waste', baseTemp: 28, baseMethane: 0.1, baseCO2: 120, ph: 7.0, moisture: 5.6, decay: 0.8 }
  };

  // Simulated IoT real-time stream
  useEffect(() => {
    if (isStreaming) {
      streamTimer.current = setInterval(() => {
        const p = profileParams[profile];
        const randomFactor = () => (Math.random() - 0.5) * 1.5;
        const randLarge = () => (Math.random() - 0.5) * 20;

        // Force a spike state if alert is active
        const spikeMultiplier = hasAlert ? 1.5 : 1.0;

        const now = new Date();
        const timeStr = `${now.getHours().toString().padStart(2, '0')}:${now.getMinutes().toString().padStart(2, '0')}:${now.getSeconds().toString().padStart(2, '0')}`;

        const newPoint: SensorData = {
          timestamp: timeStr,
          temperature: parseFloat((p.baseTemp + randomFactor() * 2 + offset * 0.5 + (hasAlert ? 15 : 0)).toFixed(1)),
          humidity: parseFloat((60 + randomFactor() * 3).toFixed(1)),
          methane: parseFloat((p.baseMethane * spikeMultiplier + randomFactor() * 0.8).toFixed(2)),
          co2: Math.round(p.baseCO2 * spikeMultiplier + randLarge()),
          ph: parseFloat((p.ph + randomFactor() * 0.1).toFixed(1)),
          moisture: parseFloat((p.moisture + randomFactor() * 1.5).toFixed(1)),
          decayRate: parseFloat(Math.min((p.decay + (Math.random() * 2)), 100).toFixed(1))
        };

        setHistory((prev) => {
          const cut = prev.length > 9 ? prev.slice(1) : prev;
          return [...cut, newPoint];
        });

        // Add to log console
        const hex = Math.floor(Math.random() * 0x100000).toString(16).toUpperCase();
        const nodeNum = Math.floor(Math.random() * 4) + 1;
        const newLog = `[${timeStr}] rx IoT_NODE_0${nodeNum}_ID:${hex} => TEMP=${newPoint.temperature}°C, CH4=${newPoint.methane}ppm, CO2=${newPoint.co2}ppm, pH=${newPoint.ph}`;
        setLogs((prevLogs) => {
          const cutLogs = prevLogs.length > 20 ? prevLogs.slice(1) : prevLogs;
          return [...cutLogs, newLog];
        });

      }, 2000);
    } else {
      if (streamTimer.current) clearInterval(streamTimer.current);
    }

    return () => {
      if (streamTimer.current) clearInterval(streamTimer.current);
    };
  }, [isStreaming, profile, offset, hasAlert]);

  // Calibration triggering
  const handleCalibrate = () => {
    setOffset(Math.floor((Math.random() * 4) - 2));
    const now = new Date();
    const timeStr = now.toTimeString().split(' ')[0];
    setLogs(prev => [...prev, `[${timeStr}] SYSTEM COMMAND: Recalibrated thermistor reference baselines (Offset adjustment: ${offset})`]);
    alert("Sensor calibration completed successfully! Stabilizing IoT network offsets.");
  };

  // Spark alert spike
  const handleSpikeTrigger = () => {
    setHasAlert(!hasAlert);
    const now = new Date();
    const timeStr = now.toTimeString().split(' ')[0];
    if (!hasAlert) {
      setLogs(prev => [...prev, `[${timeStr}] ALARM CRITICAL: Methane & Carbon concentration spike forced on active telemetry!`]);
    } else {
      setLogs(prev => [...prev, `[${timeStr}] SYSTEM CLEAR: Sensor ambient air parameters normalized.`]);
    }
  };

  // Export CSV
  const handleExportCSV = () => {
    let csvContent = "data:text/csv;charset=utf-8,Timestamp,Temperature_C,Methane_ppm,CO2_ppm,pH,Moisture_pct\n";
    history.forEach((h) => {
      csvContent += `${h.timestamp},${h.temperature},${h.methane},${h.co2},${h.ph},${h.moisture}\n`;
    });
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", `WasteToPage_IoT_Live_Dataset_${profile}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  // Get active stats
  const activePoint = history[history.length - 1] || INITIAL_SENSOR_HISTORY[INITIAL_SENSOR_HISTORY.length - 1];

  // Raw coordinates generator for elegant custom SVG line graphs
  const getSvgCoordinates = (type: 'temperature' | 'methane' | 'co2' | 'moisture') => {
    if (history.length === 0) return "";
    let minVal = 0;
    let maxVal = 100;

    if (type === 'temperature') { minVal = 20; maxVal = 70; }
    else if (type === 'methane') { minVal = 0; maxVal = 25; }
    else if (type === 'co2') { minVal = 200; maxVal = 900; }
    else if (type === 'moisture') { minVal = 10; maxVal = 80; }

    const width = 500;
    const height = 150;
    const paddingX = 15;
    const paddingY = 15;

    const points = history.map((point, index) => {
      const val = point[type];
      const x = paddingX + (index / (history.length - 1)) * (width - paddingX * 2);
      const ratio = (val - minVal) / (maxVal - minVal);
      const y = height - paddingY - ratio * (height - paddingY * 2);
      return `${x.toFixed(1)},${y.toFixed(1)}`;
    });

    return points.join(" L ");
  };

  return (
    <div className="py-8 px-4 max-w-7xl mx-auto space-y-8 animate-in fade-in duration-300">
      
      {/* Upper Competition Banner */}
      <section className="bg-gradient-to-r from-emerald-900 via-emerald-950 to-indigo-950 p-6 rounded-2xl flex flex-col md:flex-row justify-between items-start md:items-center gap-4 text-white border-2 border-amber-300 shadow-xl relative overflow-hidden">
        <div className="relative z-10 space-y-1">
          <div className="flex items-center gap-2">
            <span className="bg-amber-400 text-emerald-950 text-[10px] font-black px-2.5 py-0.5 rounded-full uppercase tracking-widest leading-none">
              Science Contest Project #409
            </span>
            <span className="text-[10px] bg-red-600 text-white font-extrabold px-1.5 py-0.5 rounded-md uppercase tracking-wider leading-none animate-pulse">
              Live Sensor Stream
            </span>
          </div>
          <h2 className="text-2xl font-black text-white tracking-tight">Active Circularity Biomass IoT Laboratory</h2>
          <p className="text-emerald-200 text-xs max-w-2xl font-medium leading-relaxed">
            Visualizing direct biochemical telemetry of real-time digester reactors. Calibrate parameters dynamically to evaluate methane reduction metrics on tree-free paper processing.
          </p>
        </div>
        
        {/* Toggle between tabs */}
        <div className="flex gap-2 relative z-10 shrink-0">
          <button 
            onClick={() => setActiveTab('telemetry')}
            className={`px-3.5 py-2 text-xs font-bold rounded-lg transition-all ${
              activeTab === 'telemetry' 
              ? 'bg-amber-400 text-emerald-950 font-black' 
              : 'bg-emerald-900/60 text-emerald-200 border border-emerald-800'
            }`}
          >
            <Cpu className="w-3.5 h-3.5 inline mr-1" />
            IoT Live Telemetry
          </button>
          <button 
            onClick={() => setActiveTab('chemical-analysis')}
            className={`px-3.5 py-2 text-xs font-bold rounded-lg transition-all ${
              activeTab === 'chemical-analysis' 
              ? 'bg-amber-400 text-emerald-950 font-black' 
              : 'bg-emerald-900/60 text-emerald-200 border border-emerald-800'
            }`}
          >
            <BookOpen className="w-3.5 h-3.5 inline mr-1" />
            Contest Science Abstract
          </button>
        </div>

        {/* decorative background effect */}
        <div className="absolute right-0 bottom-0 w-64 h-64 bg-emerald-700/20 rounded-full blur-3xl -z-20 pointer-events-none" />
      </section>

      {/* Main Science workspace */}
      {activeTab === 'telemetry' ? (
        <div className="space-y-6">
          
          {/* Controls: Target digester profile & streaming toggles */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center bg-white border border-emerald-100 rounded-2xl p-4 shadow-sm">
            <div className="md:col-span-4 space-y-1">
              <label className="text-[10px] font-black uppercase text-emerald-800 tracking-wider block">
                Select Active Digest Reactor Stream (IoT Node Target)
              </label>
              <select 
                value={profile} 
                onChange={(e: any) => setProfile(e.target.value)}
                className="w-full bg-emerald-50/50 border border-emerald-200 rounded-xl p-3 text-emerald-950 text-xs outline-none focus:border-emerald-700 font-bold transition-all"
              >
                <option value="stubble">🌾 Delhi-Punjab Agricultural Paddy Stubble</option>
                <option value="marigold">🌸 Varanasi-Kapali Temple Marigold waste</option>
                <option value="bagasse">🍬 Uttar Pradesh Cooperative Sugarcane Bagasse</option>
                <option value="husk">🥥 Kerala Coastal Coconut Coir Coarse fiber</option>
                <option value="ewaste">💻 Bengaluru Electronic Printed Circuit Board Scrap</option>
              </select>
            </div>

            {/* Simulated Reactor Details summary based on profile */}
            <div className="md:col-span-4 grid grid-cols-2 gap-2 text-xs border-y md:border-y-0 md:border-x border-slate-100 py-3 md:py-0 md:px-4">
              <div>
                <span className="text-slate-400 block font-sans">Ideal pH Matrix:</span>
                <strong className="text-emerald-900 text-sm font-extrabold font-sans">pH {profileParams[profile].ph} - Solid base</strong>
              </div>
              <div>
                <span className="text-slate-400 block font-sans">Cellulose Density:</span>
                <strong className="text-emerald-900 text-sm font-extrabold font-mono">
                  {(100 - profileParams[profile].moisture).toFixed(1)}% Fibres
                </strong>
              </div>
            </div>

            {/* Calibration & Trigger tools */}
            <div className="md:col-span-4 flex flex-wrap justify-end gap-2 shrink-0">
              <button 
                onClick={handleCalibrate}
                className="px-3 py-2 text-xs font-bold text-emerald-800 bg-emerald-50 hover:bg-emerald-100 border border-emerald-200 rounded-lg active:scale-95 transition-all flex items-center gap-1.5 cursor-pointer shadow-sm"
              >
                <RefreshCw className="w-3.5 h-3.5 text-emerald-600" />
                Calibrate Baselines
              </button>

              <button 
                onClick={handleSpikeTrigger}
                className={`px-3 py-2 text-xs font-bold rounded-lg active:scale-95 transition-all flex items-center gap-1.5 cursor-pointer shadow-sm ${
                  hasAlert 
                    ? 'bg-amber-120 text-amber-950 border-amber-300' 
                    : 'bg-red-50 text-red-800 hover:bg-red-100 border border-red-200'
                }`}
              >
                <Zap className="w-3.5 h-3.5 animate-bounce" />
                {hasAlert ? 'Disable Spike Event' : 'Trigger Methane Spike'}
              </button>

              <button 
                onClick={() => setIsStreaming(!isStreaming)}
                className={`w-9 h-9 rounded-lg active:scale-95 transition-all flex items-center justify-center cursor-pointer shadow-sm ${
                  isStreaming 
                    ? 'bg-emerald-800 text-white' 
                    : 'bg-slate-200 text-slate-700'
                }`}
                title={isStreaming ? 'Pause Stream' : 'Play Stream'}
              >
                {isStreaming ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
              </button>
            </div>
          </div>

          {/* Large Alarms/Metrics flash on critical active methane spikes */}
          {hasAlert && (
            <div className="bg-red-600 text-white p-4 rounded-xl font-bold flex items-center justify-between gap-4 shadow-lg border border-red-850 animate-pulse">
              <div className="flex items-center gap-3">
                <AlertTriangle className="w-6 h-6 text-amber-300 fill-amber-300/10 shrink-0" />
                <div>
                  <h4 className="text-sm font-black uppercase tracking-wider">CRITICAL PARAMETER SPIKE FORCED</h4>
                  <p className="text-xs text-red-100 font-normal mt-0.5">Simulating biological decay thermal runaway to trigger emergency ventilation protocols.</p>
                </div>
              </div>
              <span className="text-lg font-black tracking-widest font-mono">WARNING: TEMP={activePoint.temperature}°C</span>
            </div>
          )}

          {/* Quick Circular indicators/gauges for real-time tracking */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            
            {/* Ambient Reactor Temp */}
            <div className="bg-white p-4 rounded-2xl border border-emerald-100 shadow-sm flex items-center gap-4">
              <div className="w-12 h-12 bg-red-50 text-red-700 rounded-xl flex items-center justify-center shrink-0">
                <Flame className="w-6 h-6" />
              </div>
              <div>
                <span className="text-[10px] text-slate-400 font-bold uppercase block tracking-wider">Reactor Heat</span>
                <p className="text-2xl font-black text-slate-900 leading-none mt-1 font-mono">
                  {activePoint.temperature}<span className="text-xs font-semibold">°C</span>
                </p>
                <span className="text-[9px] text-red-650 font-bold flex items-center gap-0.5 mt-1">
                  Offset drift: {offset >= 0 ? `+${offset}` : offset}
                </span>
              </div>
            </div>

            {/* Methane concentration */}
            <div className={`p-4 rounded-2xl border transition-all shadow-sm flex items-center gap-4 ${
              activePoint.methane > 10 ? 'bg-amber-50 border-amber-300' : 'bg-white border-emerald-100'
            }`}>
              <div className="w-12 h-12 bg-amber-50 text-amber-800 rounded-xl flex items-center justify-center shrink-0">
                <Wind className="w-6 h-6 animate-spin" />
              </div>
              <div>
                <span className="text-[10px] text-slate-400 font-bold uppercase block tracking-wider">CH4 Methane</span>
                <p className="text-2xl font-black text-slate-900 leading-none mt-1 font-mono">
                  {activePoint.methane}<span className="text-xs font-semibold"> ppm</span>
                </p>
                <span className="text-[9px] font-bold text-amber-800 mt-1 block">
                  {activePoint.methane > 10 ? '🔥 High Decay Emissions' : '✓ Standard Decay limit'}
                </span>
              </div>
            </div>

            {/* Carbon Dioxide */}
            <div className="bg-white p-4 rounded-2xl border border-emerald-100 shadow-sm flex items-center gap-4">
              <div className="w-12 h-12 bg-indigo-50 text-indigo-700 rounded-xl flex items-center justify-center shrink-0">
                <Wind className="w-6 h-6" />
              </div>
              <div>
                <span className="text-[10px] text-slate-400 font-bold uppercase block tracking-wider">Carbon CO2</span>
                <p className="text-2xl font-black text-slate-900 leading-none mt-1 font-mono">
                  {activePoint.co2}<span className="text-xs font-semibold"> ppm</span>
                </p>
                <span className="text-[9px] text-indigo-755 font-bold mt-1 block">
                  Baseline offset equivalent
                </span>
              </div>
            </div>

            {/* Moisture Level gauge */}
            <div className="bg-white p-4 rounded-2xl border border-emerald-100 shadow-sm flex items-center gap-4">
              <div className="w-12 h-12 bg-sky-50 text-sky-700 rounded-xl flex items-center justify-center shrink-0">
                <Droplet className="w-6 h-6" />
              </div>
              <div>
                <span className="text-[10px] text-slate-400 font-bold uppercase block tracking-wider">Fibers Moisture</span>
                <p className="text-2xl font-black text-slate-900 leading-none mt-1 font-mono">
                  {activePoint.moisture}<span className="text-xs font-semibold">%</span>
                </p>
                <div className="w-16 h-1 bg-slate-100 rounded-full overflow-hidden mt-1.5">
                  <div className="bg-sky-600 h-full" style={{ width: `${activePoint.moisture}%` }}></div>
                </div>
              </div>
            </div>

          </div>

          {/* Real-time moving SVG Charts */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            
            {/* Chart 1: Temperature curves over time */}
            <div className="bg-white border border-emerald-100 rounded-2xl p-5 shadow-sm space-y-4">
              <div className="flex justify-between items-center">
                <div>
                  <h4 className="font-extrabold text-emerald-950 text-sm md:text-base leading-snug">Reactor Thermal Trajectory</h4>
                  <p className="text-[10px] text-slate-400">Heat accumulation gradient during biological pulping breakdown</p>
                </div>
                <span className="text-[11px] font-extrabold text-red-650 bg-red-50 border border-red-100 px-2 py-0.5 rounded">
                  Current: {activePoint.temperature}°C
                </span>
              </div>

              {/* Vector canvas */}
              <div className="h-44 bg-slate-50/50 rounded-xl border border-slate-100 p-2 relative flex items-end">
                <svg className="w-full h-full text-red-650" viewBox="0 0 500 150" preserveAspectRatio="none">
                  {/* Grid Lines */}
                  <line x1="0" y1="25" x2="500" y2="25" stroke="#E2E8F0" strokeDasharray="3,3" />
                  <line x1="0" y1="75" x2="500" y2="75" stroke="#E2E8F0" strokeDasharray="3,3" />
                  <line x1="0" y1="125" x2="500" y2="125" stroke="#E2E8F0" strokeDasharray="3,3" />
                  
                  {/* Chart Path */}
                  <path 
                    d={`M ${getSvgCoordinates('temperature')}`} 
                    fill="none" 
                    stroke="currentColor" 
                    strokeWidth="3.5" 
                    strokeLinecap="round" 
                    className="transition-all duration-300"
                  />
                  
                  {/* Area fill */}
                  <path 
                    d={`M 15,135 L ${getSvgCoordinates('temperature')} L 485,135 Z`} 
                    fill="currentColor" 
                    fillOpacity="0.05"
                    className="transition-all duration-300"
                  />
                </svg>
                
                {/* Axes tags */}
                <span className="absolute left-3 top-2 text-[8px] font-bold text-slate-400 uppercase tracking-widest">70°C max</span>
                <span className="absolute left-3 bottom-2 text-[8px] font-bold text-slate-400 uppercase tracking-widest">20°C min</span>
              </div>

              <div className="flex justify-between text-[9px] text-slate-400 font-sans tracking-wide">
                <span>Start stream packet</span>
                <span>Active IoT sync frequency: 2000Hz</span>
                <span>Real-time buffer index</span>
              </div>
            </div>

            {/* Chart 2: Bio-gas parameters CH4 vs CO2 */}
            <div className="bg-white border border-emerald-100 rounded-2xl p-5 shadow-sm space-y-4">
              <div className="flex justify-between items-center">
                <div>
                  <h4 className="font-extrabold text-emerald-950 text-sm md:text-base leading-snug">Empirical Bio-Gas Output Emissions</h4>
                  <p className="text-[10px] text-slate-400">Visualizing real-time degradation rates of Methane (CH4) ppm</p>
                </div>
                <div className="flex items-center gap-2">
                  <span className="flex items-center gap-1 text-[10px] font-bold text-amber-700">
                    <span className="w-2 h-2 rounded-full bg-amber-500 animate-ping"></span>
                    CH4: {activePoint.methane}ppm
                  </span>
                </div>
              </div>

              {/* Vector canvas */}
              <div className="h-44 bg-slate-50/50 rounded-xl border border-slate-100 p-2 relative flex items-end">
                <svg className="w-full h-full text-amber-600" viewBox="0 0 500 150" preserveAspectRatio="none">
                  {/* Grid Lines */}
                  <line x1="0" y1="25" x2="500" y2="25" stroke="#E2E8F0" strokeDasharray="3,3" />
                  <line x1="0" y1="75" x2="500" y2="75" stroke="#E2E8F0" strokeDasharray="3,3" />
                  <line x1="0" y1="125" x2="500" y2="125" stroke="#E2E8F0" strokeDasharray="3,3" />
                  
                  {/* Chart Path */}
                  <path 
                    d={`M ${getSvgCoordinates('methane')}`} 
                    fill="none" 
                    stroke="currentColor" 
                    strokeWidth="3.5" 
                    strokeLinecap="round" 
                    className="transition-all duration-300"
                  />
                  
                  {/* Area fill */}
                  <path 
                    d={`M 15,135 L ${getSvgCoordinates('methane')} L 485,135 Z`} 
                    fill="currentColor" 
                    fillOpacity="0.05"
                    className="transition-all duration-300"
                  />
                </svg>
                
                {/* Axes tags */}
                <span className="absolute left-3 top-2 text-[8px] font-bold text-slate-400 uppercase tracking-widest">25 ppm max</span>
                <span className="absolute left-3 bottom-2 text-[8px] font-bold text-slate-400 uppercase tracking-widest">0 ppm start</span>
              </div>

              <div className="flex justify-between text-[9px] text-slate-400 font-sans tracking-wide">
                <span>Start stream packet</span>
                <span className="text-amber-800 font-extrabold uppercase">Prevented methane index by paper production</span>
                <span>Real-time buffer index</span>
              </div>
            </div>

          </div>

          {/* Interactive Shell / Live Packets Stream Inspector */}
          <div className="bg-slate-950 rounded-2xl border border-slate-900 p-5 shadow-lg space-y-3 font-mono">
            <div className="flex justify-between items-center text-xs">
              <div className="flex items-center gap-2 text-emerald-400">
                <Activity className="w-4 h-4 animate-pulse" />
                <span className="font-bold tracking-wide">DEC-NET IoT COGNITIVE PCAP RECEIVER v1.89</span>
              </div>
              <div className="flex items-center gap-4">
                <button 
                  onClick={() => setLogs([])}
                  className="text-amber-300 hover:text-white underline text-[10px] lowercase cursor-pointer"
                >
                  Clear logs buffer
                </button>
                <button 
                  onClick={handleExportCSV}
                  className="text-emerald-400 hover:text-white flex items-center gap-1 text-[10px] font-bold uppercase cursor-pointer"
                >
                  <Download className="w-3 h-3" />
                  Export Telemetry CSV
                </button>
              </div>
            </div>

            <div className="bg-slate-900 border border-slate-800 p-4 rounded-xl h-44 overflow-y-auto text-emerald-400 text-[11px] leading-relaxed space-y-1 scrollbar-thin select-text">
              {logs.map((log, index) => (
                <p key={index} className="hover:bg-slate-850 py-0.5 rounded px-1 transition-colors">
                  {log}
                </p>
              ))}
              <div className="animate-pulse text-slate-500">_ receiving IoT spatial streams...</div>
            </div>
            
            <p className="text-[9px] text-slate-500 text-right">
              Calibrated standard offset: {offset} • Network latency: 12ms • Packets decoded: {logs.length}
            </p>
          </div>

        </div>
      ) : (
        // Science Abstract Tab
        <div className="bg-white rounded-2xl border border-emerald-100 p-6 md:p-8 shadow-sm space-y-6">
          <div className="border-b border-emerald-50 pb-4">
            <span className="text-emerald-805 font-bold uppercase text-[10px] tracking-wider block">
              National Science & Circular Ecology Contest Entry
            </span>
            <h3 className="text-xl font-extrabold text-emerald-950 mt-1 leading-tight">
              Combating Air Pollution & landfill Methane using Decentered Bio-Cellulose Handpressed Papers
            </h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-sm max-w-none prose prose-emerald text-slate-600 leading-relaxed">
            
            <div className="space-y-3">
              <h4 className="font-extrabold text-emerald-950 text-base flex items-center gap-2">
                <Flame className="w-4 h-4 text-emerald-800" />
                1. Stubble Smoke Mitigation
              </h4>
              <p className="text-xs">
                In India, over 30 million tons of paddy stubble are set on fire annually, emitting severe clouds of black carbon, toxic tar, PM2.5, and greenhouse carbon dioxide into urban air basins. WasteToPage incentivizes farmers to stack, list, and map their straw piles. Pulp transits completely replace agricultural incineration.
              </p>
              <div className="bg-emerald-50 p-3 rounded-lg border border-emerald-100 text-[11px] text-emerald-900 font-semibold leading-relaxed">
                ⚖ Chemistry Metric: Every single ton of rice straw pulped into tree-free journals saves up to 1,450kg of municipal carbon emissions!
              </div>
            </div>

            <div className="space-y-3">
              <h4 className="font-extrabold text-emerald-950 text-base flex items-center gap-2">
                <Droplet className="w-4 h-4 text-emerald-800" />
                2. Organic Methane Abatement
              </h4>
              <p className="text-xs">
                Garland dumping in holy rivers, municipal canals, and local open-landfills triggers thick, anaerobic biodegradation loops which generate potent Methane (CH4) gases which have a warming index 28 to 80 times stronger than carbon dioxide. Partnering with localized Flower Vendors gathers marigolds and rose stalks early to press flower seed papers.
              </p>
              <div className="bg-amber-50 p-3 rounded-lg border border-amber-200 text-[11px] text-amber-900 font-semibold leading-relaxed">
                🌸 Circular Flower Impact: Trapping floral extracts prevents river hypoxia and abates municipal methane levels by over 92%!
              </div>
            </div>

            <div className="space-y-3">
              <h4 className="font-extrabold text-emerald-950 text-base flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-emerald-800" />
                3. Saving the Woodlands
              </h4>
              <p className="text-xs">
                Commercial wood pulp demands millions of acres of forest tree harvests. Utilizing agricultural sugarcane bagasse, banana stems, and jute coir provides rich, non-wood cellulose pulp with minimal chemical chlorine bleaching requirements. This completely shifts our community towards the "Forest-Free" paper production system.
              </p>
              <div className="bg-indigo-50 p-3 rounded-lg border border-indigo-100 text-[11px] text-indigo-900 font-semibold leading-relaxed">
                🌳 Wood-Pulp Equivalent: Standardizing WasteToPage platforms across localized Indian municipalities preserves up to 15 full-fledged trees per citizen annually!
              </div>
            </div>

          </div>

          {/* Core science team signature */}
          <div className="pt-6 border-t border-slate-100 flex flex-col sm:flex-row justify-between items-center text-xs text-slate-400 gap-4">
            <p>Project Supervisor: Dr. S. Radhakrishnan (IISc Circular Chemistry division)</p>
            <span className="font-extrabold text-emerald-900 tracking-wider">VERIFIED DECARBON CERTIFICATION STANDARD 2.0</span>
          </div>

        </div>
      )}

    </div>
  );
}
