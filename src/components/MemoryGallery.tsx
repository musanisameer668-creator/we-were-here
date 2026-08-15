import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Search, Filter, LayoutGrid, Image as ImageIcon, Sparkles, Film, SlidersHorizontal, Calendar, MapPin, Play, X, User } from 'lucide-react';
import { soundEngine } from '../utils/audio';
import { Memory, Friend, Year, MemoryCategory } from '../types';

type GalleryMode = 'wall' | 'polaroid' | 'editorial' | 'collage' | 'cinematic';

interface MemoryGalleryProps {
  memories: Memory[];
  friends: Friend[];
  onSelectMemory: (mem: Memory) => void;
  selectedYearFilter?: Year | 'ALL';
  selectedFriendFilter?: string | null;
  friendFilter?: string | null;
  onClearFilters?: () => void;
  onClearFriendFilter?: () => void;
}

export const MemoryGallery: React.FC<MemoryGalleryProps> = ({
  memories = [],
  friends = [],
  onSelectMemory,
  selectedYearFilter = 'ALL',
  selectedFriendFilter = null,
  friendFilter: propFriendFilter,
  onClearFilters,
  onClearFriendFilter,
}) => {
  const initialFriend = propFriendFilter !== undefined ? propFriendFilter : selectedFriendFilter;
  const [mode, setMode] = useState<GalleryMode>('wall');
  const [searchQuery, setSearchQuery] = useState('');
  const [yearFilter, setYearFilter] = useState<Year | 'ALL'>(selectedYearFilter);
  const [categoryFilter, setCategoryFilter] = useState<string>('ALL');
  const [friendFilter, setFriendFilter] = useState<string | null>(initialFriend);
  const [mediaFilter, setMediaFilter] = useState<'ALL' | 'photo' | 'video'>('ALL');
  const [showFiltersDrawer, setShowFiltersDrawer] = useState(false);

  // Sync with prop changes
  React.useEffect(() => {
    const updatedFriend = propFriendFilter !== undefined ? propFriendFilter : selectedFriendFilter;
    setFriendFilter(updatedFriend);
  }, [propFriendFilter, selectedFriendFilter]);

  const categories: { id: string; label: string }[] = [
    { id: 'ALL', label: 'All' },
    { id: 'college', label: 'College' },
    { id: 'trip', label: 'Trips' },
    { id: 'canteen', label: 'Canteen' },
    { id: 'chaos', label: 'Chaos' },
    { id: 'festival', label: 'Festivals' },
    { id: 'birthday', label: 'Birthdays' },
    { id: 'exam', label: 'Exams' },
    { id: 'food', label: 'Food' },
    { id: 'graduation', label: 'Graduation' },
  ];

  // Filtered Memories computation
  const filteredMemories = useMemo(() => {
    return memories.filter((m) => {
      // Year filter
      if (yearFilter !== 'ALL' && m.year !== yearFilter) return false;

      // Category filter
      if (categoryFilter !== 'ALL' && m.category !== categoryFilter) return false;

      // Friend filter
      if (friendFilter && !m.friendsInvolved.includes(friendFilter)) return false;

      // Media filter
      if (mediaFilter !== 'ALL' && m.mediaType !== mediaFilter) return false;

      // Search query
      if (searchQuery.trim()) {
        const query = searchQuery.toLowerCase();
        const matchesTitle = m.title.toLowerCase().includes(query);
        const matchesCaption = m.caption.toLowerCase().includes(query);
        const matchesLocation = m.location.toLowerCase().includes(query);
        const matchesTags = m.tags.some((t) => t.toLowerCase().includes(query));
        const matchesNote = m.handwrittenNote?.toLowerCase().includes(query);
        const matchesFriend = m.friendsInvolved.some((fid) => {
          const friend = friends.find((f) => f.id === fid);
          return friend && friend.name.toLowerCase().includes(query);
        });

        if (!matchesTitle && !matchesCaption && !matchesLocation && !matchesTags && !matchesNote && !matchesFriend) {
          return false;
        }
      }

      return true;
    });
  }, [memories, yearFilter, categoryFilter, friendFilter, mediaFilter, searchQuery, friends]);

  const activeFriend = friends.find((f) => f.id === friendFilter);

  const handleModeChange = (newMode: GalleryMode) => {
    soundEngine.playMemoryClick();
    setMode(newMode);
  };

  const getFriendNames = (ids: string[]) => {
    return ids
      .map((id) => friends.find((f) => f.id === id)?.name.split(' ')[0])
      .filter(Boolean)
      .join(', ');
  };

  return (
    <section id="memories" className="relative py-20 px-4 sm:px-8 max-w-7xl mx-auto select-none">
      {/* Section Title */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
        <div>
          <span className="text-xs font-sans tracking-[0.3em] text-[#D6B56D] uppercase mb-1 block">
            The Visual Time Capsule
          </span>
          <h2 className="font-serif text-4xl sm:text-6xl text-[#F5F0E8] font-light tracking-tight">
            MEMORY ARCHIVE.
          </h2>
          <p className="font-handwriting text-xl sm:text-2xl text-[#B8B1A5] mt-1">
            "Proof that we were actually there."
          </p>
        </div>

        {/* Gallery Display Modes (5 Modes) */}
        <div className="flex items-center gap-1.5 bg-[#141416] p-1 rounded-full border border-[#1F1F24] self-start md:self-auto overflow-x-auto max-w-full">
          {[
            { id: 'wall', label: 'Memory Wall' },
            { id: 'polaroid', label: 'Polaroids' },
            { id: 'editorial', label: 'Editorial' },
            { id: 'collage', label: 'Collage' },
            { id: 'cinematic', label: 'Cinematic' },
          ].map((m) => (
            <button
              key={m.id}
              onClick={() => handleModeChange(m.id as GalleryMode)}
              className={`px-3 sm:px-4 py-1.5 rounded-full text-xs font-sans tracking-wider transition-all duration-200 cursor-pointer whitespace-nowrap ${
                mode === m.id
                  ? 'bg-[#1B1B1F] text-[#D6B56D] border border-[#D6B56D]/40 font-medium'
                  : 'text-[#B8B1A5] hover:text-[#F5F0E8]'
              }`}
            >
              {m.label}
            </button>
          ))}
        </div>
      </div>

      {/* Filter Controls Bar */}
      <div className="space-y-4 mb-10">
        <div className="flex flex-col lg:flex-row gap-3 items-stretch lg:items-center justify-between">
          {/* Search Bar */}
          <div className="relative flex-1 max-w-md">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-[#B8B1A5]" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search memories, locations, quotes, people..."
              className="w-full bg-[#141416] border border-[#1F1F24] focus:border-[#D6B56D] rounded-full pl-10 pr-4 py-2.5 text-xs sm:text-sm text-[#F5F0E8] placeholder:text-[#B8B1A5]/50 focus:outline-none transition-colors"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-[#B8B1A5] hover:text-[#F5F0E8]"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>

          {/* Year Tabs */}
          <div className="flex items-center gap-1 overflow-x-auto pb-1 lg:pb-0">
            {(['ALL', 2024, 2025, 2026] as const).map((y) => (
              <button
                key={y}
                onClick={() => {
                  soundEngine.playMemoryClick();
                  setYearFilter(y);
                }}
                className={`px-3.5 py-1.5 rounded-full text-xs font-sans tracking-widest uppercase transition-all cursor-pointer whitespace-nowrap ${
                  yearFilter === y
                    ? 'bg-[#D6B56D]/15 text-[#D6B56D] border border-[#D6B56D]/50 font-semibold'
                    : 'bg-[#141416] text-[#B8B1A5] border border-[#1F1F24] hover:text-[#F5F0E8]'
                }`}
              >
                {y === 'ALL' ? 'All Years' : y}
              </button>
            ))}

            {/* Media Type Filter */}
            <button
              onClick={() => {
                soundEngine.playMemoryClick();
                setMediaFilter(mediaFilter === 'ALL' ? 'video' : mediaFilter === 'video' ? 'photo' : 'ALL');
              }}
              className={`ml-2 px-3 py-1.5 rounded-full text-xs font-sans tracking-wider border flex items-center gap-1.5 transition-all cursor-pointer whitespace-nowrap ${
                mediaFilter !== 'ALL'
                  ? 'bg-[#E6B7A5]/20 border-[#E6B7A5] text-[#E6B7A5]'
                  : 'bg-[#141416] border-[#1F1F24] text-[#B8B1A5]'
              }`}
            >
              <Film className="w-3.5 h-3.5" />
              <span>{mediaFilter === 'ALL' ? 'All Media' : mediaFilter === 'video' ? 'Videos Only' : 'Photos Only'}</span>
            </button>
          </div>
        </div>

        {/* Categories Row */}
        <div className="flex items-center gap-1.5 overflow-x-auto pb-2 scrollbar-none">
          {categories.map((c) => (
            <button
              key={c.id}
              onClick={() => {
                soundEngine.playMemoryClick();
                setCategoryFilter(c.id);
              }}
              className={`px-3 py-1 rounded-full text-[11px] font-sans tracking-wider whitespace-nowrap transition-all cursor-pointer ${
                categoryFilter === c.id
                  ? 'bg-[#1B1B1F] text-[#F5F0E8] border border-[#B8B1A5]/40 font-medium'
                  : 'text-[#B8B1A5]/70 hover:text-[#F5F0E8] hover:bg-[#141416]'
              }`}
            >
              {c.label}
            </button>
          ))}
        </div>

        {/* Active Friend Banner (if filtered by a specific friend) */}
        {activeFriend && (
          <div className="flex items-center justify-between p-3 bg-[#1B1B1F]/70 border border-[#D6B56D]/30 rounded-xl">
            <div className="flex items-center gap-3">
              <img src={activeFriend.avatarUrl} alt={activeFriend.name} className="w-8 h-8 rounded-full object-cover border border-[#D6B56D]" />
              <div>
                <span className="text-xs font-sans text-[#F5F0E8] font-medium block">
                  Filtered to memories with: {activeFriend.name} ({activeFriend.nickname})
                </span>
                <span className="text-[11px] text-[#D6B56D] font-handwriting">
                  "{activeFriend.funnyTitle}"
                </span>
              </div>
            </div>
            <button
              onClick={() => setFriendFilter(null)}
              className="text-xs text-[#B8B1A5] hover:text-[#F5F0E8] px-2 py-1 bg-[#141416] rounded-md"
            >
              Clear Filter ✕
            </button>
          </div>
        )}
      </div>

      {/* Gallery Renderings according to selected mode */}
      {filteredMemories.length === 0 ? (
        <div className="text-center py-24 bg-[#141416]/50 rounded-2xl border border-[#1F1F24]">
          <p className="font-serif text-2xl text-[#B8B1A5]">No memories found for these filters.</p>
          <p className="font-sans text-xs text-[#B8B1A5]/60 mt-2">Try clearing search or picking a different year.</p>
          <button
            onClick={() => {
              setSearchQuery('');
              setYearFilter('ALL');
              setCategoryFilter('ALL');
              setFriendFilter(null);
              setMediaFilter('ALL');
            }}
            className="mt-4 px-4 py-2 bg-[#1B1B1F] text-[#D6B56D] rounded-full text-xs font-sans uppercase tracking-widest border border-[#D6B56D]/30"
          >
            Reset All Filters
          </button>
        </div>
      ) : (
        <div className="min-h-[400px]">
          {/* MODE A: MEMORY WALL (Asymmetric scrapbooking layout) */}
          {mode === 'wall' && (
            <div className="columns-1 sm:columns-2 lg:columns-3 gap-6 space-y-6">
              {filteredMemories.map((mem, index) => {
                const tilts = [-1.5, 1, -2, 2, -1, 1.5];
                const tilt = tilts[index % tilts.length];
                return (
                  <motion.div
                    key={mem.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: (index % 6) * 0.08, duration: 0.4 }}
                    whileHover={{ scale: 1.02, rotate: 0 }}
                    onClick={() => {
                      soundEngine.playMemoryClick();
                      onSelectMemory(mem);
                    }}
                    style={{ rotate: `${tilt}deg` }}
                    className="break-inside-avoid bg-[#141416] border border-[#1F1F24] hover:border-[#D6B56D]/40 rounded-xl p-3.5 shadow-xl hover:shadow-[0_20px_40px_rgba(0,0,0,0.8)] transition-all duration-300 cursor-pointer group mb-6"
                  >
                    <div className="relative rounded-lg overflow-hidden bg-[#0B0B0D] mb-3">
                      <img
                        src={mem.mediaUrl}
                        alt={mem.title}
                        className="w-full h-auto object-cover group-hover:scale-105 transition-transform duration-500 filter brightness-95 group-hover:brightness-105"
                        loading="lazy"
                      />
                      {mem.mediaType === 'video' && (
                        <div className="absolute top-2 right-2 p-1.5 bg-[#0B0B0D]/80 rounded-full text-white">
                          <Play className="w-3 h-3 fill-current" />
                        </div>
                      )}
                      <div className="absolute bottom-2 left-2 px-2 py-0.5 bg-[#0B0B0D]/80 rounded-full text-[10px] text-[#D6B56D] font-sans">
                        {mem.year}
                      </div>
                    </div>

                    <h4 className="font-serif text-base text-[#F5F0E8] group-hover:text-[#D6B56D] transition-colors leading-snug">
                      {mem.title}
                    </h4>

                    {mem.handwrittenNote && (
                      <p className="font-handwriting text-sm text-[#F0D9A6] mt-2 leading-tight">
                        "{mem.handwrittenNote}"
                      </p>
                    )}

                    <div className="flex items-center justify-between text-[10px] text-[#B8B1A5]/60 mt-3 pt-2 border-t border-[#1F1F24]">
                      <span>{mem.date}</span>
                      <span className="truncate max-w-[140px]">{mem.location}</span>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          )}

          {/* MODE B: POLAROID (Real vintage polaroids with tape & handwritten labels) */}
          {mode === 'polaroid' && (
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
              {filteredMemories.map((mem, index) => {
                const tilts = [-3, 2, -4, 3, -2, 4];
                const tilt = tilts[index % tilts.length];
                return (
                  <motion.div
                    key={mem.id}
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: (index % 8) * 0.06 }}
                    whileHover={{ scale: 1.06, rotate: 0, zIndex: 20 }}
                    onClick={() => {
                      soundEngine.playMemoryClick();
                      onSelectMemory(mem);
                    }}
                    style={{ rotate: `${tilt}deg` }}
                    className="relative bg-[#1A1A1E] p-3.5 pb-8 rounded-sm border border-[#2B2B30] shadow-2xl polaroid-shadow cursor-pointer transition-all duration-300 group"
                  >
                    {/* Tape visual effect */}
                    <div className="absolute -top-3 left-1/2 -translate-x-1/2 w-16 h-5 bg-[#D6B56D]/20 border border-[#D6B56D]/30 backdrop-blur-xs rotate-1" />

                    <div className="aspect-[4/3] bg-[#0B0B0D] overflow-hidden mb-3">
                      <img
                        src={mem.mediaUrl}
                        alt={mem.title}
                        className="w-full h-full object-cover filter contrast-105 group-hover:scale-105 transition-transform duration-500"
                        loading="lazy"
                      />
                    </div>

                    <div className="px-1 text-center">
                      <p className="font-handwriting text-base text-[#F0D9A6] leading-snug line-clamp-2">
                        {mem.handwrittenNote || mem.title}
                      </p>
                      <span className="font-sans text-[10px] text-[#B8B1A5]/60 mt-1 block uppercase tracking-widest">
                        {mem.location} · {mem.date}
                      </span>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          )}

          {/* MODE C: EDITORIAL (Giant focal feature with typographic sidebar) */}
          {mode === 'editorial' && (
            <div className="space-y-16">
              {filteredMemories.map((mem, index) => (
                <motion.div
                  key={mem.id}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6 }}
                  onClick={() => {
                    soundEngine.playMemoryClick();
                    onSelectMemory(mem);
                  }}
                  className={`flex flex-col ${
                    index % 2 === 1 ? 'lg:flex-row-reverse' : 'lg:flex-row'
                  } gap-8 lg:gap-12 items-center bg-[#141416] border border-[#1F1F24] rounded-2xl p-6 sm:p-8 hover:border-[#D6B56D]/40 transition-colors cursor-pointer group`}
                >
                  <div className="w-full lg:w-3/5 aspect-[16/10] overflow-hidden rounded-xl bg-[#0B0B0D]">
                    <img
                      src={mem.mediaUrl}
                      alt={mem.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                      loading="lazy"
                    />
                  </div>

                  <div className="w-full lg:w-2/5 space-y-4">
                    <span className="text-xs font-sans tracking-[0.25em] text-[#D6B56D] uppercase font-semibold">
                      {mem.year} · {mem.category}
                    </span>
                    <h3 className="font-serif text-3xl sm:text-4xl text-[#F5F0E8] group-hover:text-[#D6B56D] transition-colors leading-tight">
                      {mem.title}
                    </h3>
                    <p className="font-sans text-sm text-[#B8B1A5] leading-relaxed">
                      {mem.caption}
                    </p>
                    {mem.handwrittenNote && (
                      <div className="p-3 bg-[#1B1B1F] border-l-2 border-[#D6B56D] rounded-r-lg">
                        <p className="font-handwriting text-lg text-[#F0D9A6]">
                          "{mem.handwrittenNote}"
                        </p>
                      </div>
                    )}
                    <div className="text-xs text-[#B8B1A5]/70 flex items-center gap-2 pt-2">
                      <MapPin className="w-3.5 h-3.5 text-[#D98F8F]" />
                      <span>{mem.location}</span>
                      <span>•</span>
                      <span>With {getFriendNames(mem.friendsInvolved)}</span>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          )}

          {/* MODE D: COLLAGE (Scrapbook puzzle composition) */}
          {mode === 'collage' && (
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 auto-rows-[220px]">
              {filteredMemories.map((mem, index) => {
                const isLarge = index % 5 === 0;
                return (
                  <motion.div
                    key={mem.id}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    whileHover={{ scale: 1.02 }}
                    onClick={() => {
                      soundEngine.playMemoryClick();
                      onSelectMemory(mem);
                    }}
                    className={`relative overflow-hidden rounded-xl border border-[#1F1F24] bg-[#141416] cursor-pointer group ${
                      isLarge ? 'col-span-2 row-span-2' : 'col-span-1 row-span-1'
                    }`}
                  >
                    <img
                      src={mem.mediaUrl}
                      alt={mem.title}
                      className="w-full h-full object-cover filter brightness-90 group-hover:brightness-105 group-hover:scale-105 transition-all duration-500"
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0B0B0D]/90 via-[#0B0B0D]/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 p-4 flex flex-col justify-end">
                      <span className="text-[10px] text-[#D6B56D] tracking-widest uppercase font-sans">
                        {mem.year}
                      </span>
                      <h4 className="font-serif text-sm sm:text-base text-[#F5F0E8] font-medium leading-snug">
                        {mem.title}
                      </h4>
                      <p className="font-handwriting text-xs text-[#F0D9A6] truncate mt-1">
                        {mem.handwrittenNote}
                      </p>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          )}

          {/* MODE E: CINEMATIC (Widescreen 2.39:1 letterbox aesthetic) */}
          {mode === 'cinematic' && (
            <div className="space-y-10">
              {filteredMemories.map((mem) => (
                <motion.div
                  key={mem.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  onClick={() => {
                    soundEngine.playMemoryClick();
                    onSelectMemory(mem);
                  }}
                  className="relative aspect-[21/9] sm:aspect-[2.39/1] overflow-hidden rounded-2xl border border-[#1F1F24] bg-[#000] cursor-pointer group shadow-2xl"
                >
                  <img
                    src={mem.mediaUrl}
                    alt={mem.title}
                    className="w-full h-full object-cover filter brightness-85 group-hover:brightness-100 group-hover:scale-105 transition-all duration-700"
                    loading="lazy"
                  />
                  {/* Cinematic black bars / vignette */}
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0B0B0D]/95 via-transparent to-[#0B0B0D]/40 p-6 sm:p-10 flex flex-col justify-between pointer-events-none">
                    <div className="flex justify-between items-start">
                      <span className="font-sans text-xs tracking-[0.3em] uppercase text-[#D6B56D]">
                        FRAME · {mem.year}
                      </span>
                      <span className="font-sans text-xs text-[#B8B1A5]/80">
                        {mem.location}
                      </span>
                    </div>

                    <div className="max-w-2xl space-y-1">
                      <h3 className="font-serif text-2xl sm:text-4xl text-[#F5F0E8]">
                        {mem.title}
                      </h3>
                      <p className="font-handwriting text-base sm:text-xl text-[#F0D9A6]">
                        "{mem.handwrittenNote || mem.caption}"
                      </p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          )}
        </div>
      )}
    </section>
  );
};
