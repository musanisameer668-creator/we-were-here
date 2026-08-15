import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Sparkles, Calendar, MapPin, Play, Heart, ArrowRight } from 'lucide-react';
import { soundEngine } from '../utils/audio';
import { EmojiIdentity } from './EmojiIdentity';
import { Memory, Friend, Year } from '../types';

interface TimelineSectionProps {
  memories: Memory[];
  friends?: Friend[];
  selectedYear?: Year;
  onSelectYear?: (year: Year) => void;
  onFilterByYear?: (year: Year) => void;
  onSelectMemory: (mem: Memory) => void;
}

export const TimelineSection: React.FC<TimelineSectionProps> = ({
  memories = [],
  friends = [],
  selectedYear: initialYear = 2024,
  onSelectYear,
  onFilterByYear,
  onSelectMemory,
}) => {
  const [selectedYear, setSelectedYear] = useState<Year>(initialYear);

  const chapters: {
    year: Year;
    subtitle: string;
    description: string;
    mood: string;
    annotation: string;
    quote: string;
  }[] = [
    {
      year: 2024,
      subtitle: 'WE MET.',
      description: 'Six complete strangers thrown into the same awkward lecture hall. We shared a table, split a plate of Parle-G biscuits, and before the semester ended, we were inseparable.',
      mood: 'The Beginning · First Chai · Awkward Strangers',
      annotation: 'We had no idea what was about to hit us 🥺',
      quote: '"None of us sat in the front row. That’s how we found each other."'
    },
    {
      year: 2025,
      subtitle: 'WE BECAME FRIENDS.',
      description: 'The year of pure, unfiltered chaos. Unplanned 2 AM motorcycle runs into mountain fog, sneaking onto the library roof, building fest stage props, and talking until sunrise.',
      mood: 'The Golden Year · Roadtrips · Midnight Jamming',
      annotation: 'Peak college existence. Zero sleep.',
      quote: '"If Kabir had a plan at 1 AM, we always said yes."'
    },
    {
      year: 2026,
      subtitle: 'WE BECAME US.',
      description: 'The bittersweet finish line. Goa sunsets, placement tears outside the interview rooms, signing permanent markers on black convocation gowns, and holding on to every last second.',
      mood: 'The Final Chapter · Placement Hugs · Convocation',
      annotation: 'Somehow, three years disappeared.',
      quote: '"Proof that six people can turn a college into a family."'
    },
  ];

  const currentChapter = chapters.find((c) => c.year === selectedYear) || chapters[0];
  const yearMemories = (memories || []).filter((m) => m.year === selectedYear);

  const handleYearChange = (year: Year) => {
    soundEngine.playMemoryClick();
    setSelectedYear(year);
    if (onSelectYear) onSelectYear(year);
    if (onFilterByYear) onFilterByYear(year);
  };

  const getFriendNames = (ids: string[]) => {
    if (!ids || !friends) return '';
    return ids
      .map((id) => friends.find((f) => f.id === id)?.name?.split(' ')[0])
      .filter(Boolean)
      .join(', ');
  };

  return (
    <section id="years" className="relative py-24 px-4 sm:px-8 max-w-7xl mx-auto select-none">
      {/* Section Header */}
      <div className="flex flex-col items-center text-center mb-16">
        <span className="text-xs font-sans tracking-[0.3em] text-[#D6B56D] uppercase mb-2">
          3-Year Interactive Timeline
        </span>
        <h2 className="font-serif text-4xl sm:text-6xl text-[#F5F0E8] font-light tracking-tight">
          OUR YEARS.
        </h2>
        <p className="font-handwriting text-xl sm:text-2xl text-[#B8B1A5] mt-2">
          "Three years disappeared way too fast."
        </p>

        {/* Year Selector Tabs */}
        <div className="mt-8 flex items-center gap-2 sm:gap-4 bg-[#141416] p-1.5 rounded-full border border-[#1F1F24] shadow-xl">
          {chapters.map((ch) => {
            const isActive = selectedYear === ch.year;
            return (
              <button
                key={ch.year}
                onClick={() => handleYearChange(ch.year)}
                className={`relative px-5 sm:px-8 py-2.5 rounded-full text-xs sm:text-sm font-sans tracking-widest uppercase transition-all duration-300 cursor-pointer ${
                  isActive ? 'text-[#F5F0E8] font-semibold' : 'text-[#B8B1A5] hover:text-[#F5F0E8]'
                }`}
              >
                {isActive && (
                  <motion.div
                    layoutId="timeline-year-pill"
                    className="absolute inset-0 bg-[#1B1B1F] border border-[#D6B56D]/50 rounded-full -z-10 shadow-[0_0_20px_rgba(214,181,109,0.15)]"
                    transition={{ type: 'spring', damping: 25, stiffness: 350 }}
                  />
                )}
                <span>{ch.year}</span>
                <span className="hidden md:inline ml-2 text-[11px] opacity-70">
                  {ch.year === 2024 ? '· We Met' : ch.year === 2025 ? '· Friends' : '· Us'}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Active Chapter Showcase */}
      <AnimatePresence mode="wait">
        <motion.div
          key={selectedYear}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          transition={{ duration: 0.5 }}
          className="space-y-12"
        >
          {/* Chapter Narrative Banner */}
          <div className="relative bg-[#141416]/90 border border-[#1F1F24] rounded-2xl p-6 sm:p-10 overflow-hidden shadow-2xl">
            {/* Background watermark year */}
            <div className="absolute right-4 -bottom-8 font-serif text-8xl sm:text-[180px] font-bold text-[#1B1B1F]/60 select-none pointer-events-none -z-0">
              {selectedYear}
            </div>

            <div className="relative z-10 max-w-3xl space-y-4">
              <div className="inline-flex items-center gap-2 px-3 py-1 bg-[#1B1B1F] border border-[#D6B56D]/30 rounded-full text-xs text-[#D6B56D] font-sans tracking-widest uppercase">
                <Sparkles className="w-3.5 h-3.5" />
                <span>Chapter {selectedYear === 2024 ? 'I' : selectedYear === 2025 ? 'II' : 'III'}</span>
              </div>

              <h3 className="font-serif text-3xl sm:text-5xl text-[#F5F0E8] font-light">
                {currentChapter.year} — {currentChapter.subtitle}
              </h3>

              <p className="font-sans text-sm sm:text-base text-[#B8B1A5] leading-relaxed">
                {currentChapter.description}
              </p>

              <div className="flex flex-wrap items-center gap-4 pt-2">
                <span className="font-handwriting text-lg sm:text-xl text-[#F0D9A6]">
                  "{currentChapter.quote}"
                </span>
                <span className="text-xs text-[#B8B1A5]/60 font-sans uppercase tracking-wider">
                  — {currentChapter.mood}
                </span>
              </div>
            </div>
          </div>

          {/* Chapter Memories Grid / Scrapbook View */}
          <div>
            <div className="flex items-center justify-between mb-6 px-1">
              <span className="font-serif text-xl text-[#F5F0E8]">
                Memories from {selectedYear} ({yearMemories.length})
              </span>
              <button
                onClick={() => onFilterByYear(selectedYear)}
                className="inline-flex items-center gap-1.5 text-xs text-[#D6B56D] hover:underline font-sans uppercase tracking-widest cursor-pointer"
              >
                <span>View all in gallery</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {yearMemories.map((memory, index) => (
                <motion.div
                  key={memory.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1, duration: 0.4 }}
                  whileHover={{ y: -6 }}
                  onClick={() => {
                    soundEngine.playMemoryClick();
                    onSelectMemory(memory);
                  }}
                  className="group relative bg-[#141416] border border-[#1F1F24] hover:border-[#D6B56D]/40 rounded-xl overflow-hidden shadow-xl hover:shadow-[0_15px_30px_rgba(0,0,0,0.8)] transition-all duration-300 cursor-pointer flex flex-col"
                >
                  {/* Media Frame */}
                  <div className="relative aspect-[16/10] overflow-hidden bg-[#0B0B0D]">
                    <img
                      src={memory.mediaUrl}
                      alt={memory.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 filter brightness-95 group-hover:brightness-105"
                      loading="lazy"
                    />

                    {/* Media Type Badge */}
                    {memory.mediaType === 'video' && (
                      <div className="absolute top-3 right-3 p-2 bg-[#0B0B0D]/80 backdrop-blur-md rounded-full text-[#F5F0E8] border border-white/20">
                        <Play className="w-3.5 h-3.5 fill-current" />
                      </div>
                    )}

                    {/* Category Pill */}
                    <div className="absolute top-3 left-3 px-2.5 py-0.5 bg-[#0B0B0D]/80 backdrop-blur-md rounded-full text-[10px] uppercase font-sans tracking-widest text-[#D6B56D] border border-[#D6B56D]/30">
                      {memory.category}
                    </div>
                  </div>

                  {/* Body Content */}
                  <div className="p-5 flex-1 flex flex-col justify-between space-y-3">
                    <div>
                      <div className="flex items-center gap-3 text-[11px] text-[#B8B1A5] font-sans mb-1.5">
                        <span className="flex items-center gap-1">
                          <Calendar className="w-3 h-3 text-[#D6B56D]" />
                          {memory.date}
                        </span>
                        <span>•</span>
                        <span className="flex items-center gap-1 truncate">
                          <MapPin className="w-3 h-3 text-[#D98F8F]" />
                          {memory.location}
                        </span>
                      </div>

                      <h4 className="font-serif text-lg text-[#F5F0E8] group-hover:text-[#D6B56D] transition-colors leading-snug line-clamp-1">
                        {memory.title}
                      </h4>

                      <p className="font-sans text-xs text-[#B8B1A5] line-clamp-2 mt-1 leading-relaxed">
                        {memory.caption}
                      </p>
                    </div>

                    {/* Handwritten annotation on card */}
                    {memory.handwrittenNote && (
                      <div className="p-2.5 bg-[#1B1B1F]/70 border-l-2 border-[#D6B56D] rounded-r-md">
                        <p className="font-handwriting text-sm text-[#F0D9A6]">
                          "{memory.handwrittenNote}"
                        </p>
                      </div>
                    )}

                    {/* Footer people tag */}
                    <div className="pt-2 border-t border-[#1F1F24] flex items-center justify-between text-[11px] text-[#B8B1A5]/70">
                      <span className="truncate">With: {getFriendNames(memory.friendsInvolved)}</span>
                      <span className="flex items-center gap-1 text-[#D98F8F]">
                        <Heart className="w-3 h-3 fill-current" />
                        {memory.likes || 0}
                      </span>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>
      </AnimatePresence>

      {/* Milestone Conclusion with Emojis */}
      <div className="mt-20 flex flex-col items-center text-center p-8 sm:p-12 bg-radial from-[#1B1B1F] to-[#0B0B0D] rounded-2xl border border-[#1F1F24]">
        <EmojiIdentity size="lg" showLabels={true} interactive={true} />
        <p className="font-serif text-2xl sm:text-3xl text-[#F5F0E8] mt-6">
          Somehow, three years disappeared.
        </p>
        <p className="font-sans text-xs sm:text-sm text-[#B8B1A5] max-w-md mt-2 tracking-wide">
          From 2024 to 2026, every laugh, exam failure, midnight tea, and tear was carved into our history.
        </p>
      </div>
    </section>
  );
};
