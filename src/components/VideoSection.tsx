import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Play, Sparkles, Film, Clock, Users, Calendar, X } from 'lucide-react';
import { soundEngine } from '../utils/audio';
import { Memory, Friend } from '../types';

interface VideoSectionProps {
  videos: Memory[];
  friends: Friend[];
  onStartReel: () => void;
  onSelectVideo: (mem: Memory) => void;
}

export const VideoSection: React.FC<VideoSectionProps> = ({
  videos,
  friends,
  onStartReel,
  onSelectVideo,
}) => {
  const [activeVideoModal, setActiveVideoModal] = useState<Memory | null>(null);

  const getFriendNames = (ids: string[]) => {
    return ids
      .map((id) => friends.find((f) => f.id === id)?.name.split(' ')[0])
      .filter(Boolean)
      .join(', ');
  };

  const videoMemories = videos.filter((m) => m.mediaType === 'video' || m.videoDuration);

  return (
    <section id="videos" className="relative py-24 px-4 sm:px-8 max-w-7xl mx-auto select-none">
      {/* Section Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
        <div>
          <span className="text-xs font-sans tracking-[0.3em] text-[#D6B56D] uppercase mb-1 block">
            Motion Memories & Footage
          </span>
          <h2 className="font-serif text-4xl sm:text-6xl text-[#F5F0E8] font-light tracking-tight">
            PRESS PLAY.
          </h2>
          <p className="font-handwriting text-xl sm:text-2xl text-[#B8B1A5] mt-1">
            "The moments too alive to remain frozen in still pictures."
          </p>
        </div>

        {/* Cinematic Reel Trigger */}
        <button
          onClick={() => {
            soundEngine.playGentleChime();
            onStartReel();
          }}
          className="inline-flex items-center gap-2.5 px-6 py-3 bg-[#D6B56D] hover:bg-[#e0c384] text-[#0B0B0D] rounded-full text-xs sm:text-sm font-sans font-semibold uppercase tracking-wider shadow-lg hover:shadow-[0_0_30px_rgba(214,181,109,0.35)] transition-all cursor-pointer self-start md:self-auto"
        >
          <Play className="w-4 h-4 fill-current" />
          <span>Relive 3-Year Reel (Movie Mode)</span>
        </button>
      </div>

      {/* Film Strip Display */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {videoMemories.map((vid, idx) => (
          <motion.div
            key={vid.id}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: idx * 0.1 }}
            whileHover={{ y: -6 }}
            onClick={() => {
              soundEngine.playMemoryClick();
              setActiveVideoModal(vid);
            }}
            className="group relative bg-[#141416] border border-[#1F1F24] hover:border-[#D6B56D]/60 rounded-2xl overflow-hidden shadow-xl cursor-pointer transition-all duration-300 flex flex-col"
          >
            {/* Film sprocket decoration on top */}
            <div className="h-4 bg-[#0B0B0D] flex items-center justify-around px-2 border-b border-[#1F1F24]">
              {[...Array(8)].map((_, i) => (
                <div key={i} className="w-2.5 h-1.5 bg-[#1B1B1F] rounded-xs" />
              ))}
            </div>

            {/* Video Frame Preview */}
            <div className="relative aspect-[16/9] bg-[#000] overflow-hidden">
              <video
                src={vid.mediaUrl}
                muted
                loop
                playsInline
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 opacity-80 group-hover:opacity-100"
              />

              <div className="absolute inset-0 bg-[#000]/30 group-hover:bg-transparent transition-colors flex items-center justify-center">
                <div className="w-12 h-12 rounded-full bg-[#D6B56D]/90 text-[#0B0B0D] flex items-center justify-center shadow-2xl group-hover:scale-110 transition-transform">
                  <Play className="w-5 h-5 fill-current ml-0.5" />
                </div>
              </div>

              {/* Duration badge */}
              <div className="absolute bottom-3 right-3 px-2 py-0.5 bg-[#0B0B0D]/80 backdrop-blur-md rounded text-[11px] font-sans text-[#F5F0E8] flex items-center gap-1">
                <Clock className="w-3 h-3 text-[#D6B56D]" />
                <span>{vid.videoDuration || '0:45'}</span>
              </div>

              {/* Year badge */}
              <div className="absolute top-3 left-3 px-2.5 py-0.5 bg-[#0B0B0D]/80 rounded-full text-[10px] uppercase font-sans text-[#D6B56D]">
                {vid.year}
              </div>
            </div>

            {/* Film sprocket decoration on bottom of media */}
            <div className="h-3 bg-[#0B0B0D] flex items-center justify-around px-2 border-t border-[#1F1F24]">
              {[...Array(8)].map((_, i) => (
                <div key={i} className="w-2.5 h-1 bg-[#1B1B1F] rounded-xs" />
              ))}
            </div>

            {/* Content Details */}
            <div className="p-5 flex-1 flex flex-col justify-between space-y-3">
              <div>
                <h4 className="font-serif text-xl text-[#F5F0E8] group-hover:text-[#D6B56D] transition-colors leading-snug">
                  {vid.title}
                </h4>
                <p className="font-sans text-xs text-[#B8B1A5] line-clamp-2 mt-1">
                  {vid.caption}
                </p>
                {vid.handwrittenNote && (
                  <p className="font-handwriting text-sm text-[#F0D9A6] mt-2">
                    "{vid.handwrittenNote}"
                  </p>
                )}
              </div>

              <div className="pt-2 border-t border-[#1F1F24] flex items-center justify-between text-[11px] text-[#B8B1A5]/70 font-sans">
                <span>{vid.location}</span>
                <span>With {getFriendNames(vid.friendsInvolved)}</span>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Video Lightbox Player Modal */}
      <AnimatePresence>
        {activeVideoModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[170] flex items-center justify-center bg-[#0B0B0D]/95 backdrop-blur-2xl p-4 sm:p-8"
          >
            <button
              onClick={() => setActiveVideoModal(null)}
              className="fixed top-6 right-6 p-3 rounded-full bg-[#1B1B1F] text-[#F5F0E8] hover:text-[#D6B56D] cursor-pointer z-50"
            >
              <X className="w-5 h-5" />
            </button>

            <motion.div
              initial={{ scale: 0.95 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.95 }}
              className="w-full max-w-4xl bg-[#141416] border border-[#1F1F24] rounded-2xl overflow-hidden shadow-2xl"
            >
              <div className="bg-[#000] aspect-[16/9] flex items-center justify-center">
                <video
                  src={activeVideoModal.mediaUrl}
                  controls
                  autoPlay
                  className="w-full h-full object-contain"
                />
              </div>

              <div className="p-6 sm:p-8 space-y-3 bg-[#141416]">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-sans tracking-widest text-[#D6B56D] uppercase">
                    {activeVideoModal.year} · {activeVideoModal.category}
                  </span>
                  <span className="text-xs text-[#B8B1A5] font-sans">
                    {activeVideoModal.date}
                  </span>
                </div>

                <h3 className="font-serif text-2xl sm:text-3xl text-[#F5F0E8]">
                  {activeVideoModal.title}
                </h3>
                <p className="font-sans text-sm text-[#B8B1A5] leading-relaxed">
                  {activeVideoModal.caption}
                </p>
                {activeVideoModal.handwrittenNote && (
                  <p className="font-handwriting text-lg text-[#F0D9A6]">
                    "{activeVideoModal.handwrittenNote}"
                  </p>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
