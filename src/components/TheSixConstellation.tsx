import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Sparkles, Heart, Film, ArrowRight, UserCheck } from 'lucide-react';
import { soundEngine } from '../utils/audio';
import { EmojiIdentity } from './EmojiIdentity';
import { Friend, Memory } from '../types';

interface TheSixConstellationProps {
  friends: Friend[];
  memories: Memory[];
  onSelectFriend: (friend: Friend) => void;
  onFilterByFriend: (friendId: string) => void;
  activeUser: Friend | null;
  onSetActiveUser: (friend: Friend) => void;
}

export const TheSixConstellation: React.FC<TheSixConstellationProps> = ({
  friends,
  memories,
  onSelectFriend,
  onFilterByFriend,
  activeUser,
  onSetActiveUser,
}) => {
  const [hoveredFriendId, setHoveredFriendId] = useState<string | null>(null);
  const [selectedFriendDetail, setSelectedFriendDetail] = useState<Friend | null>(null);

  const getFriendMemoryCount = (friendId: string) => {
    return memories.filter((m) => m.friendsInvolved.includes(friendId)).length;
  };

  const handleFriendClick = (friend: Friend) => {
    soundEngine.playGentleChime();
    setSelectedFriendDetail(friend);
  };

  return (
    <section id="the-six" className="relative py-24 px-4 sm:px-8 max-w-7xl mx-auto select-none">
      {/* Section Header */}
      <div className="flex flex-col items-center text-center mb-16">
        <span className="text-xs font-sans tracking-[0.3em] text-[#D6B56D] uppercase mb-2">
          The Unbreakable Bond
        </span>
        <h2 className="font-serif text-4xl sm:text-6xl text-[#F5F0E8] font-light tracking-tight">
          THE SIX.
        </h2>
        <p className="font-handwriting text-xl sm:text-2xl text-[#B8B1A5] mt-2">
          "Six people turned three years into a lifetime."
        </p>
      </div>

      {/* Central Emojis + Constellation Layout */}
      <div className="relative mb-20 flex flex-col items-center justify-center">
        {/* Center Golden Core */}
        <div className="relative z-10 flex flex-col items-center justify-center p-6 sm:p-10 bg-radial from-[#1B1B1F] via-[#141416] to-[#0B0B0D] border border-[#D6B56D]/30 rounded-full shadow-[0_0_50px_rgba(214,181,109,0.15)] mb-12">
          <EmojiIdentity size="lg" showLabels={true} interactive={true} />
          <p className="font-sans text-[11px] text-[#D6B56D] tracking-[0.25em] uppercase mt-3">
            THE ANCHOR OF OUR WORLD
          </p>
        </div>

        {/* Six Friends Cards Grid / Orbital View */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 w-full">
          {friends.map((friend, index) => {
            const memoryCount = getFriendMemoryCount(friend.id);
            const isHovered = hoveredFriendId === friend.id;
            const isCurrentUser = activeUser?.id === friend.id;

            return (
              <motion.div
                key={friend.id}
                onMouseEnter={() => setHoveredFriendId(friend.id)}
                onMouseLeave={() => setHoveredFriendId(null)}
                whileHover={{ y: -8 }}
                onClick={() => handleFriendClick(friend)}
                className={`relative bg-[#141416] border rounded-2xl p-6 transition-all duration-300 cursor-pointer shadow-xl overflow-hidden flex flex-col justify-between ${
                  isCurrentUser
                    ? 'border-[#D6B56D] bg-radial from-[#1B1B1F] to-[#141416] shadow-[0_0_30px_rgba(214,181,109,0.2)]'
                    : isHovered
                    ? 'border-[#D6B56D]/60 shadow-[0_15px_35px_rgba(0,0,0,0.8)]'
                    : 'border-[#1F1F24]'
                }`}
              >
                {/* Top Profile Header */}
                <div>
                  <div className="flex items-start justify-between mb-4">
                    <div className="relative">
                      <img
                        src={friend.avatarUrl}
                        alt={friend.name}
                        className="w-16 h-16 sm:w-20 sm:h-20 rounded-full object-cover border-2 border-[#D6B56D]/60 shadow-md"
                      />
                      <span className="absolute -bottom-1 -right-1 text-2xl filter drop-shadow-md">
                        {friend.signatureEmoji}
                      </span>
                    </div>

                    <div className="text-right">
                      <span className="text-[10px] font-sans tracking-widest uppercase text-[#D6B56D] block">
                        Friend 0{index + 1}
                      </span>
                      <span className="text-xs text-[#B8B1A5] font-sans">
                        {memoryCount} Memories
                      </span>
                      {isCurrentUser && (
                        <span className="inline-flex items-center gap-1 mt-1 px-2 py-0.5 bg-[#D6B56D]/20 border border-[#D6B56D]/40 rounded-full text-[10px] text-[#D6B56D] font-sans uppercase">
                          <UserCheck className="w-3 h-3" /> You
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Name & Funny Title */}
                  <h3 className="font-serif text-2xl text-[#F5F0E8] font-medium leading-tight">
                    {friend.name}
                  </h3>
                  <p className="font-handwriting text-base text-[#D98F8F] mt-0.5">
                    "{friend.funnyTitle}"
                  </p>
                  <p className="font-sans text-xs text-[#B8B1A5]/80 mt-2 leading-relaxed">
                    {friend.description}
                  </p>

                  {/* Quote */}
                  <div className="mt-4 p-2.5 bg-[#1B1B1F] border-l-2 border-[#D6B56D] rounded-r-md">
                    <p className="font-handwriting text-sm text-[#F0D9A6]">
                      {friend.quote}
                    </p>
                  </div>
                </div>

                {/* Traits & Stat Pill */}
                <div className="mt-6 pt-4 border-t border-[#1F1F24] space-y-3">
                  <div className="flex flex-wrap gap-1.5">
                    {friend.traits.map((t, idx) => (
                      <span
                        key={idx}
                        className="text-[10px] font-sans px-2 py-0.5 bg-[#1B1B1F] text-[#B8B1A5] rounded-md border border-[#1F1F24]"
                      >
                        {t}
                      </span>
                    ))}
                  </div>

                  <div className="flex items-center justify-between pt-1">
                    <span className="text-[11px] text-[#B8B1A5] font-sans">
                      {friend.stats.label}: <strong className="text-[#F5F0E8]">{friend.stats.value}</strong>
                    </span>
                    <span className="text-xs text-[#D6B56D] flex items-center gap-1 font-sans">
                      Explore →
                    </span>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* Individual Friend Showcase Modal */}
      <AnimatePresence>
        {selectedFriendDetail && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[160] flex items-center justify-center bg-[#0B0B0D]/90 backdrop-blur-2xl p-4 sm:p-6 select-none"
          >
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="w-full max-w-2xl bg-[#141416] border border-[#D6B56D]/40 rounded-2xl p-6 sm:p-8 shadow-2xl space-y-6"
            >
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-4">
                  <img
                    src={selectedFriendDetail.avatarUrl}
                    alt={selectedFriendDetail.name}
                    className="w-20 h-20 rounded-full object-cover border-2 border-[#D6B56D]"
                  />
                  <div>
                    <div className="flex items-center gap-2">
                      <h3 className="font-serif text-3xl text-[#F5F0E8]">
                        {selectedFriendDetail.name}
                      </h3>
                      <span className="text-2xl">{selectedFriendDetail.signatureEmoji}</span>
                    </div>
                    <p className="font-handwriting text-lg text-[#D6B56D]">
                      "{selectedFriendDetail.funnyTitle}"
                    </p>
                    <p className="text-xs text-[#B8B1A5] font-sans">
                      Known as: {selectedFriendDetail.nickname}
                    </p>
                  </div>
                </div>
                <button
                  onClick={() => setSelectedFriendDetail(null)}
                  className="text-xs text-[#B8B1A5] hover:text-[#F5F0E8] p-2 bg-[#1B1B1F] rounded-full"
                >
                  ✕
                </button>
              </div>

              <div className="p-4 bg-[#1B1B1F] rounded-xl border border-[#1F1F24]">
                <p className="font-sans text-sm text-[#F5F0E8]/90 leading-relaxed">
                  {selectedFriendDetail.description}
                </p>
                <p className="font-handwriting text-base text-[#F0D9A6] mt-3">
                  Signature Quote: {selectedFriendDetail.quote}
                </p>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
                <button
                  onClick={() => {
                    onSetActiveUser(selectedFriendDetail);
                    setSelectedFriendDetail(null);
                    soundEngine.playGentleChime();
                  }}
                  className="px-4 py-2 bg-[#1B1B1F] hover:bg-[#25252B] border border-[#1F1F24] text-xs font-sans text-[#F5F0E8] rounded-full"
                >
                  Set as my profile 👤
                </button>

                <button
                  onClick={() => {
                    onFilterByFriend(selectedFriendDetail.id);
                    setSelectedFriendDetail(null);
                  }}
                  className="px-5 py-2 bg-[#D6B56D] hover:bg-[#e0c384] text-[#0B0B0D] font-sans font-semibold text-xs rounded-full uppercase tracking-wider flex items-center gap-2"
                >
                  <span>Filter All Memories to {selectedFriendDetail.name.split(' ')[0]}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
