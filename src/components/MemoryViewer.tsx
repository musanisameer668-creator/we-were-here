import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, ChevronLeft, ChevronRight, Calendar, MapPin, Heart, Tag, Users, Film, MessageCircle } from 'lucide-react';
import { soundEngine } from '../utils/audio';
import { Memory, Friend } from '../types';

interface MemoryViewerProps {
  memory: Memory | null;
  allMemories?: Memory[];
  friends?: Friend[];
  onClose: () => void;
  onSelectMemory?: (mem: Memory) => void;
  onLikeMemory?: (id: string) => void;
  onLike?: (id: string) => void;
  onAddComment?: (comment: string) => void;
  activeUserName?: string;
}

export const MemoryViewer: React.FC<MemoryViewerProps> = ({
  memory,
  allMemories = [],
  friends = [],
  onClose,
  onSelectMemory,
  onLikeMemory,
  onLike,
  onAddComment,
  activeUserName = 'You',
}) => {
  const [isLiked, setIsLiked] = useState(false);
  const [commentInput, setCommentInput] = useState('');
  const [comments, setComments] = useState<{ author: string; text: string; time: string }[]>([
    { author: 'Kabir', text: 'Bro this was literally the funniest day of 2025 😭', time: '1 yr ago' },
    { author: 'Ananya', text: 'I still have that handwritten ticket stub in my journal ❤️', time: '1 yr ago' },
  ]);

  const memoryList = allMemories.length > 0 ? allMemories : memory ? [memory] : [];

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!memory) return;
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') handleNext();
      if (e.key === 'ArrowLeft') handlePrev();
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [memory, memoryList]);

  if (!memory) return null;

  const currentIndex = memoryList.findIndex((m) => m.id === memory.id);
  const prevMemory =
    memoryList.length > 0
      ? currentIndex > 0
        ? memoryList[currentIndex - 1]
        : memoryList[memoryList.length - 1]
      : null;
  const nextMemory =
    memoryList.length > 0
      ? currentIndex < memoryList.length - 1 && currentIndex >= 0
        ? memoryList[currentIndex + 1]
        : memoryList[0]
      : null;

  const handleNext = () => {
    soundEngine.playMemoryClick();
    if (nextMemory && onSelectMemory) onSelectMemory(nextMemory);
  };

  const handlePrev = () => {
    soundEngine.playMemoryClick();
    if (prevMemory && onSelectMemory) onSelectMemory(prevMemory);
  };

  const handleLike = () => {
    soundEngine.playGentleChime();
    setIsLiked(!isLiked);
    if (onLike) onLike(memory.id);
    if (onLikeMemory) onLikeMemory(memory.id);
  };

  const handleAddComment = (e: React.FormEvent) => {
    e.preventDefault();
    if (!commentInput.trim()) return;
    const newComment = { author: activeUserName || 'You', text: commentInput.trim(), time: 'Just now' };
    setComments((prev) => [...prev, newComment]);
    if (onAddComment) onAddComment(commentInput.trim());
    setCommentInput('');
    soundEngine.playGentleChime();
  };

  const involvedFriends = (friends || []).filter((f) => (memory.friendsInvolved || []).includes(f.id));

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-[150] flex items-center justify-center bg-[#0B0B0D]/95 backdrop-blur-2xl p-3 sm:p-6 lg:p-10 select-none overflow-y-auto"
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          className="fixed top-6 right-6 z-50 p-3 rounded-full bg-[#1B1B1F]/80 hover:bg-[#25252B] border border-[#1F1F24] text-[#F5F0E8] hover:text-[#D6B56D] transition-all cursor-pointer shadow-xl"
          title="Close Viewer (Esc)"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Previous Navigation */}
        <button
          onClick={handlePrev}
          className="hidden md:flex fixed left-6 top-1/2 -translate-y-1/2 z-50 p-3.5 rounded-full bg-[#141416]/80 hover:bg-[#1B1B1F] border border-[#1F1F24] text-[#F5F0E8] hover:text-[#D6B56D] transition-all cursor-pointer shadow-2xl"
          title="Previous Memory (Left Arrow)"
        >
          <ChevronLeft className="w-6 h-6" />
        </button>

        {/* Next Navigation */}
        <button
          onClick={handleNext}
          className="hidden md:flex fixed right-6 top-1/2 -translate-y-1/2 z-50 p-3.5 rounded-full bg-[#141416]/80 hover:bg-[#1B1B1F] border border-[#1F1F24] text-[#F5F0E8] hover:text-[#D6B56D] transition-all cursor-pointer shadow-2xl"
          title="Next Memory (Right Arrow)"
        >
          <ChevronRight className="w-6 h-6" />
        </button>

        {/* Main Lightbox Content Container */}
        <motion.div
          key={memory.id}
          initial={{ scale: 0.96, opacity: 0, y: 15 }}
          animate={{ scale: 1, opacity: 1, y: 0 }}
          exit={{ scale: 0.96, opacity: 0 }}
          transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
          className="w-full max-w-6xl bg-[#141416] border border-[#1F1F24] rounded-2xl overflow-hidden shadow-2xl flex flex-col lg:flex-row max-h-[92vh] my-auto"
        >
          {/* Left / Top: Photographic or Video Media Frame */}
          <div className="lg:w-7/12 bg-[#0B0B0D] flex items-center justify-center relative min-h-[300px] lg:min-h-[550px] max-h-[60vh] lg:max-h-[85vh] overflow-hidden p-2 sm:p-4">
            {memory.mediaType === 'video' ? (
              <div className="w-full h-full flex flex-col items-center justify-center">
                <video
                  src={memory.mediaUrl}
                  controls
                  autoPlay
                  className="max-h-[500px] w-auto max-w-full rounded-lg shadow-2xl"
                />
              </div>
            ) : (
              <img
                src={memory.mediaUrl}
                alt={memory.title}
                className="max-h-[500px] w-auto max-w-full object-contain rounded-lg shadow-2xl"
              />
            )}

            {/* Subtle year stamp in corner */}
            <div className="absolute bottom-4 left-4 px-3 py-1 bg-[#0B0B0D]/80 backdrop-blur-md rounded-full text-xs font-sans tracking-widest text-[#D6B56D] border border-[#D6B56D]/30">
              {memory.year} · {memory.category.toUpperCase()}
            </div>
          </div>

          {/* Right / Bottom: Story Details, Friends & Scrapbook Notes */}
          <div className="lg:w-5/12 p-6 sm:p-8 flex flex-col justify-between overflow-y-auto bg-[#141416]">
            <div className="space-y-5">
              {/* Header meta */}
              <div className="flex items-center justify-between">
                <span className="text-xs font-sans tracking-[0.2em] text-[#D6B56D] uppercase font-medium">
                  {memory.year} Archive Entry
                </span>
                <span className="text-xs text-[#B8B1A5]/60 font-sans">
                  {currentIndex + 1} of {allMemories.length}
                </span>
              </div>

              {/* Title & Date */}
              <div>
                <h3 className="font-serif text-2xl sm:text-3xl text-[#F5F0E8] leading-tight">
                  {memory.title}
                </h3>
                <div className="flex flex-wrap items-center gap-3 text-xs text-[#B8B1A5] font-sans mt-2">
                  <span className="flex items-center gap-1">
                    <Calendar className="w-3.5 h-3.5 text-[#D6B56D]" />
                    {memory.date}
                  </span>
                  <span>•</span>
                  <span className="flex items-center gap-1">
                    <MapPin className="w-3.5 h-3.5 text-[#D98F8F]" />
                    {memory.location}
                  </span>
                </div>
              </div>

              {/* Story Caption */}
              <p className="font-sans text-sm text-[#F5F0E8]/90 leading-relaxed">
                {memory.caption}
              </p>

              {/* Handwritten Scrapbook Note */}
              {memory.handwrittenNote && (
                <div className="p-3.5 bg-[#1B1B1F] border border-[#D6B56D]/30 rounded-xl relative overflow-hidden">
                  <div className="absolute top-0 left-0 w-1.5 h-full bg-[#D6B56D]" />
                  <p className="font-handwriting text-lg text-[#F0D9A6] leading-snug pl-1">
                    "{memory.handwrittenNote}"
                  </p>
                </div>
              )}

              {/* Friends Involved */}
              {involvedFriends.length > 0 && (
                <div>
                  <span className="text-[11px] font-sans tracking-widest uppercase text-[#B8B1A5]/70 block mb-2">
                    Friends In This Memory
                  </span>
                  <div className="flex flex-wrap gap-2">
                    {involvedFriends.map((f) => (
                      <div
                        key={f.id}
                        className="flex items-center gap-1.5 px-2.5 py-1 bg-[#1B1B1F] border border-[#1F1F24] rounded-full text-xs text-[#F5F0E8]"
                      >
                        <img src={f.avatarUrl} alt={f.name} className="w-4 h-4 rounded-full object-cover" />
                        <span>{f.name.split(' ')[0]}</span>
                        <span className="text-[10px]">{f.signatureEmoji}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Tags */}
              {memory.tags && memory.tags.length > 0 && (
                <div className="flex flex-wrap gap-1.5 pt-1">
                  {memory.tags.map((t, idx) => (
                    <span
                      key={idx}
                      className="text-[11px] font-sans px-2.5 py-0.5 bg-[#1B1B1F]/60 text-[#B8B1A5] rounded-md border border-[#1F1F24]"
                    >
                      #{t}
                    </span>
                  ))}
                </div>
              )}
            </div>

            {/* Bottom Actions & Mini Group Comments */}
            <div className="mt-8 pt-5 border-t border-[#1F1F24] space-y-4">
              <div className="flex items-center justify-between">
                <button
                  onClick={handleLike}
                  className={`flex items-center gap-2 px-4 py-2 rounded-full text-xs font-sans transition-all cursor-pointer ${
                    isLiked
                      ? 'bg-[#D98F8F]/20 text-[#D98F8F] border border-[#D98F8F]'
                      : 'bg-[#1B1B1F] text-[#F5F0E8] border border-[#1F1F24] hover:border-[#D98F8F]/40'
                  }`}
                >
                  <Heart className={`w-4 h-4 ${isLiked ? 'fill-current' : ''}`} />
                  <span>{(memory.likes || 0) + (isLiked ? 1 : 0)} Loves</span>
                </button>

                <div className="flex items-center gap-2 md:hidden">
                  <button onClick={handlePrev} className="p-2 rounded-full bg-[#1B1B1F] text-xs">
                    ← Prev
                  </button>
                  <button onClick={handleNext} className="p-2 rounded-full bg-[#1B1B1F] text-xs">
                    Next →
                  </button>
                </div>
              </div>

              {/* Group Memory Chat Snippet */}
              <div className="space-y-2">
                <div className="text-[11px] text-[#B8B1A5]/60 flex items-center gap-1 font-sans">
                  <MessageCircle className="w-3 h-3" />
                  <span>Group Reactions</span>
                </div>
                <div className="space-y-1.5 max-h-24 overflow-y-auto pr-1 text-xs">
                  {comments.map((c, i) => (
                    <div key={i} className="bg-[#1B1B1F]/80 p-2 rounded-lg text-xs">
                      <span className="font-semibold text-[#D6B56D] mr-1.5">{c.author}:</span>
                      <span className="text-[#F5F0E8]/90">{c.text}</span>
                    </div>
                  ))}
                </div>
                <form onSubmit={handleAddComment} className="flex gap-2 mt-2">
                  <input
                    type="text"
                    value={commentInput}
                    onChange={(e) => setCommentInput(e.target.value)}
                    placeholder="Add a group memory note..."
                    className="flex-1 bg-[#1B1B1F] border border-[#1F1F24] rounded-lg px-3 py-1.5 text-xs text-[#F5F0E8] focus:outline-none focus:border-[#D6B56D]"
                  />
                  <button
                    type="submit"
                    className="px-3 py-1.5 bg-[#D6B56D] hover:bg-[#e0c384] text-[#0B0B0D] rounded-lg text-xs font-semibold"
                  >
                    Post
                  </button>
                </form>
              </div>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
};
