import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { MapPin, Navigation, Compass, Sparkles, ArrowRight, X } from 'lucide-react';
import { soundEngine } from '../utils/audio';
import { LocationSpot, Memory } from '../types';

interface MemoryMapViewProps {
  locations: LocationSpot[];
  memories: Memory[];
  onSelectMemory: (mem: Memory) => void;
}

export const MemoryMapView: React.FC<MemoryMapViewProps> = ({
  locations,
  memories,
  onSelectMemory,
}) => {
  const [selectedSpot, setSelectedSpot] = useState<LocationSpot | null>(null);

  const getSpotMemories = (spotId: string) => {
    return memories.filter((m) => m.locationId === spotId || m.location.toLowerCase().includes(spotId.replace('loc_', '')));
  };

  const handlePinClick = (spot: LocationSpot) => {
    soundEngine.playMemoryClick();
    setSelectedSpot(spot);
  };

  return (
    <section id="map" className="relative py-24 px-4 sm:px-8 max-w-7xl mx-auto select-none">
      {/* Section Header */}
      <div className="flex flex-col items-center text-center mb-12">
        <span className="text-xs font-sans tracking-[0.3em] text-[#D6B56D] uppercase mb-1">
          Campus & Roadtrip Geography
        </span>
        <h2 className="font-serif text-4xl sm:text-6xl text-[#F5F0E8] font-light tracking-tight">
          WHERE IT HAPPENED.
        </h2>
        <p className="font-handwriting text-xl sm:text-2xl text-[#B8B1A5] mt-1">
          "Every corner of this campus has a story we can never tell our parents."
        </p>
      </div>

      {/* Interactive Stylized Map Canvas Frame */}
      <div className="relative w-full aspect-[16/10] sm:aspect-[2.1/1] bg-[#141416] border border-[#1F1F24] rounded-3xl overflow-hidden shadow-2xl p-6 sm:p-10 flex flex-col justify-between film-grain">
        {/* Abstract Stylized Map Grid Lines */}
        <div className="absolute inset-0 opacity-15 pointer-events-none">
          <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <pattern id="grid" width="60" height="60" patternUnits="userSpaceOnUse">
                <path d="M 60 0 L 0 0 0 60" fill="none" stroke="#D6B56D" strokeWidth="0.8" />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#grid)" />
            {/* Compass rose circle lines */}
            <circle cx="50%" cy="50%" r="180" fill="none" stroke="#D6B56D" strokeWidth="0.5" strokeDasharray="4 6" />
            <circle cx="50%" cy="50%" r="300" fill="none" stroke="#D6B56D" strokeWidth="0.5" strokeDasharray="2 8" />
          </svg>
        </div>

        {/* Map Top Bar */}
        <div className="relative z-10 flex items-center justify-between">
          <div className="flex items-center gap-2 px-3 py-1 bg-[#1B1B1F]/90 border border-[#D6B56D]/30 rounded-full text-xs text-[#D6B56D] font-sans">
            <Compass className="w-3.5 h-3.5" />
            <span>CAMPUS MEMORY COORDINATES · 2024–2026</span>
          </div>

          <div className="text-xs text-[#B8B1A5]/70 font-sans hidden sm:block">
            Click any pin to reveal moments
          </div>
        </div>

        {/* Interactive Location Pins on Canvas */}
        <div className="relative z-20 w-full h-full min-h-[220px]">
          {locations.map((loc) => {
            const isSelected = selectedSpot?.id === loc.id;
            return (
              <motion.div
                key={loc.id}
                style={{
                  left: `${loc.coords.x}%`,
                  top: `${loc.coords.y}%`,
                }}
                whileHover={{ scale: 1.15 }}
                onClick={() => handlePinClick(loc)}
                className="absolute -translate-x-1/2 -translate-y-1/2 cursor-pointer group"
              >
                <div className="relative flex flex-col items-center">
                  {/* Glowing Radar Pulse */}
                  <div className="absolute w-8 h-8 rounded-full bg-[#D6B56D]/20 animate-ping" />

                  {/* Pin Dot Icon */}
                  <div
                    className={`w-7 h-7 rounded-full flex items-center justify-center border transition-all shadow-lg ${
                      isSelected
                        ? 'bg-[#D6B56D] text-[#0B0B0D] border-[#F5F0E8] scale-125'
                        : 'bg-[#1B1B1F] text-[#D6B56D] border-[#D6B56D]/60 group-hover:bg-[#D6B56D] group-hover:text-[#0B0B0D]'
                    }`}
                  >
                    <MapPin className="w-4 h-4 fill-current" />
                  </div>

                  {/* Pin Tooltip Card */}
                  <div className="mt-1.5 px-2.5 py-1 bg-[#1B1B1F]/95 backdrop-blur-md border border-[#1F1F24] group-hover:border-[#D6B56D] rounded-md text-center shadow-xl whitespace-nowrap">
                    <span className="font-serif text-xs text-[#F5F0E8] font-medium block">
                      {loc.name.split('—')[0].split('&')[0]}
                    </span>
                    <span className="text-[9px] font-sans text-[#D6B56D] block">
                      {loc.area}
                    </span>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Map Bottom Legend */}
        <div className="relative z-10 flex items-center justify-between text-xs text-[#B8B1A5] font-sans">
          <span>🤲🏻🫶🏻🙏🏻 Sanctuary Grounds</span>
          <span className="font-handwriting text-base text-[#F0D9A6]">
            "We walked these paths every single day"
          </span>
        </div>
      </div>

      {/* Selected Location Memory Drawer / Modal */}
      <AnimatePresence>
        {selectedSpot && (
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 30 }}
            className="mt-8 bg-[#141416] border border-[#D6B56D]/40 rounded-2xl p-6 sm:p-8 shadow-2xl"
          >
            <div className="flex items-start justify-between mb-4">
              <div>
                <span className="text-[10px] font-sans tracking-widest text-[#D6B56D] uppercase">
                  {selectedSpot.category} · {selectedSpot.area}
                </span>
                <h3 className="font-serif text-2xl sm:text-3xl text-[#F5F0E8]">
                  {selectedSpot.name}
                </h3>
                <p className="font-sans text-xs sm:text-sm text-[#B8B1A5] mt-1">
                  {selectedSpot.description}
                </p>
              </div>
              <button
                onClick={() => setSelectedSpot(null)}
                className="p-2 rounded-full bg-[#1B1B1F] text-[#B8B1A5] hover:text-[#F5F0E8]"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Memories linked to this location */}
            <div className="mt-6">
              <span className="text-xs font-sans text-[#B8B1A5]/70 uppercase tracking-wider block mb-3">
                Memories Recorded at this Spot
              </span>

              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
                {getSpotMemories(selectedSpot.id).map((mem) => (
                  <div
                    key={mem.id}
                    onClick={() => {
                      soundEngine.playMemoryClick();
                      onSelectMemory(mem);
                    }}
                    className="bg-[#1B1B1F] border border-[#25252B] hover:border-[#D6B56D]/50 rounded-xl p-3 cursor-pointer group transition-all"
                  >
                    <div className="aspect-[16/10] rounded-lg overflow-hidden bg-[#0B0B0D] mb-2">
                      <img
                        src={mem.mediaUrl}
                        alt={mem.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform"
                      />
                    </div>
                    <h4 className="font-serif text-sm text-[#F5F0E8] group-hover:text-[#D6B56D] truncate">
                      {mem.title}
                    </h4>
                    <p className="font-handwriting text-xs text-[#F0D9A6] truncate mt-0.5">
                      "{mem.handwrittenNote || mem.caption}"
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
