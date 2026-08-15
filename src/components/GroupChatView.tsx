import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { MessageSquare, Sparkles, Send, Search, Star, Shuffle, Image as ImageIcon } from 'lucide-react';
import { soundEngine } from '../utils/audio';
import { GroupMessage, Friend, Year } from '../types';

interface GroupChatViewProps {
  messages: GroupMessage[];
  friends: Friend[];
  onAddMessage: (msg: Omit<GroupMessage, 'id'>) => void;
  activeUser: Friend | null;
}

export const GroupChatView: React.FC<GroupChatViewProps> = ({
  messages,
  friends,
  onAddMessage,
  activeUser,
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedFriendFilter, setSelectedFriendFilter] = useState<string>('ALL');
  const [selectedYearFilter, setSelectedYearFilter] = useState<Year | 'ALL'>('ALL');
  const [newMessageText, setNewMessageText] = useState('');
  const [randomHighlightId, setRandomHighlightId] = useState<string | null>(null);

  const filteredMessages = messages.filter((m) => {
    if (selectedFriendFilter !== 'ALL' && m.senderId !== selectedFriendFilter) return false;
    if (selectedYearFilter !== 'ALL' && m.year !== selectedYearFilter) return false;
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      return m.text.toLowerCase().includes(q) || m.senderName.toLowerCase().includes(q);
    }
    return true;
  });

  const handleRandomMessage = () => {
    soundEngine.playGentleChime();
    if (messages.length === 0) return;
    const rand = messages[Math.floor(Math.random() * messages.length)];
    setRandomHighlightId(rand.id);

    // Scroll to the message smoothly
    const elem = document.getElementById(`msg-${rand.id}`);
    if (elem) {
      elem.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  };

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newMessageText.trim()) return;

    const fallbackFriend = (friends && friends.length > 0) ? friends[0] : { id: 'friend_1', name: 'Friend', avatarUrl: '' };
    const sender = activeUser || fallbackFriend;
    const now = new Date();
    const timeStr = now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    const dateStr = now.toISOString().split('T')[0];

    onAddMessage({
      senderId: sender.id,
      senderName: sender.name ? sender.name.split(' ')[0] : 'Friend',
      avatarUrl: sender.avatarUrl || '',
      timestamp: timeStr,
      date: dateStr,
      year: 2026,
      text: newMessageText.trim(),
      reaction: '❤️ 1',
    });

    setNewMessageText('');
    soundEngine.playMemoryClick();
  };

  return (
    <section id="chat" className="relative py-20 px-4 sm:px-8 max-w-5xl mx-auto select-none">
      {/* Section Header */}
      <div className="flex flex-col items-center text-center mb-12">
        <span className="text-xs font-sans tracking-[0.3em] text-[#D6B56D] uppercase mb-1">
          One Year of Unhinged Conversations
        </span>
        <h2 className="font-serif text-4xl sm:text-6xl text-[#F5F0E8] font-light tracking-tight">
          THE GROUP CHAT.
        </h2>
        <p className="font-handwriting text-xl sm:text-2xl text-[#B8B1A5] mt-1">
          "The group chat that survived 3 years of late excuses and 2 AM panics."
        </p>

        {/* Controls & Search */}
        <div className="mt-8 flex flex-wrap items-center justify-center gap-3 w-full max-w-2xl">
          <div className="relative flex-1 min-w-[240px]">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-[#B8B1A5]" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search chat inside jokes..."
              className="w-full bg-[#141416] border border-[#1F1F24] rounded-full pl-10 pr-4 py-2 text-xs text-[#F5F0E8] focus:outline-none focus:border-[#D6B56D]"
            />
          </div>

          <button
            onClick={handleRandomMessage}
            className="flex items-center gap-1.5 px-4 py-2 bg-[#D6B56D]/15 hover:bg-[#D6B56D]/25 border border-[#D6B56D]/40 text-[#D6B56D] rounded-full text-xs font-sans font-medium transition-colors cursor-pointer"
          >
            <Shuffle className="w-3.5 h-3.5" />
            <span>Random Message 🎲</span>
          </button>
        </div>
      </div>

      {/* Main Chat Container */}
      <div className="bg-[#141416] border border-[#1F1F24] rounded-3xl overflow-hidden shadow-2xl flex flex-col h-[650px]">
        {/* Chat Top Banner */}
        <div className="p-4 bg-[#1B1B1F] border-b border-[#25252B] flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="text-2xl">🤲🏻🫶🏻🙏🏻</div>
            <div>
              <h4 className="font-serif text-lg text-[#F5F0E8] leading-tight">
                The 6 Originals (2024–2026)
              </h4>
              <p className="text-[11px] text-[#B8B1A5]/70 font-sans">
                Aarav, Kabir, Rohan, Ananya, Tara, Maya
              </p>
            </div>
          </div>

          <div className="text-xs text-[#D6B56D] font-sans">
            {filteredMessages.length} Messages Recorded
          </div>
        </div>

        {/* Message Stream */}
        <div className="flex-1 p-4 sm:p-6 overflow-y-auto space-y-4 film-grain">
          {filteredMessages.map((msg) => {
            const sender = friends.find((f) => f.id === msg.senderId);
            const isHighlight = randomHighlightId === msg.id;
            const isMe = activeUser?.id === msg.senderId;

            return (
              <motion.div
                key={msg.id}
                id={`msg-${msg.id}`}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className={`flex gap-3 max-w-xl ${isMe ? 'ml-auto flex-row-reverse' : ''}`}
              >
                {/* Avatar */}
                <img
                  src={sender?.avatarUrl || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=200'}
                  alt={msg.senderName}
                  className="w-8 h-8 sm:w-9 sm:h-9 rounded-full object-cover border border-[#D6B56D]/40 shrink-0 mt-1"
                />

                {/* Message Bubble */}
                <div
                  className={`p-3.5 rounded-2xl border transition-all ${
                    isHighlight
                      ? 'bg-[#D6B56D]/20 border-[#D6B56D] shadow-[0_0_20px_rgba(214,181,109,0.3)]'
                      : isMe
                      ? 'bg-[#1F1F26] border-[#2B2B38] text-[#F5F0E8]'
                      : 'bg-[#18181C] border-[#1F1F24] text-[#F5F0E8]'
                  }`}
                >
                  <div className="flex items-center justify-between gap-4 mb-1">
                    <span className="font-serif text-sm text-[#D6B56D] font-semibold">
                      {msg.senderName}
                    </span>
                    <span className="text-[10px] text-[#B8B1A5]/60 font-sans">
                      {msg.date} · {msg.timestamp}
                    </span>
                  </div>

                  {msg.replyTo && (
                    <div className="p-2 bg-[#0B0B0D]/50 border-l-2 border-[#D6B56D] rounded-r-md text-[11px] text-[#B8B1A5] mb-2">
                      {msg.replyTo}
                    </div>
                  )}

                  <p className="font-sans text-sm leading-relaxed whitespace-pre-wrap">
                    {msg.text}
                  </p>

                  {/* Reaction Pill */}
                  {msg.reaction && (
                    <div className="mt-2 flex items-center justify-between pt-1 border-t border-[#25252B]/60">
                      <span className="text-xs bg-[#0B0B0D]/60 px-2 py-0.5 rounded-full text-[#F0D9A6]">
                        {msg.reaction}
                      </span>
                    </div>
                  )}
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Input Bar */}
        <form onSubmit={handleSendMessage} className="p-3 sm:p-4 bg-[#1B1B1F] border-t border-[#25252B] flex gap-2 sm:gap-3">
          <input
            type="text"
            value={newMessageText}
            onChange={(e) => setNewMessageText(e.target.value)}
            placeholder={activeUser ? `Write as ${activeUser.name.split(' ')[0]}...` : "Write a group message note..."}
            className="flex-1 bg-[#141416] border border-[#25252B] focus:border-[#D6B56D] rounded-xl px-4 py-2.5 text-xs sm:text-sm text-[#F5F0E8] focus:outline-none"
          />
          <button
            type="submit"
            className="px-5 py-2.5 bg-[#D6B56D] hover:bg-[#e0c384] text-[#0B0B0D] font-sans font-semibold text-xs sm:text-sm rounded-xl flex items-center gap-1.5 transition-colors cursor-pointer"
          >
            <Send className="w-4 h-4" />
            <span className="hidden sm:inline">Send</span>
          </button>
        </form>
      </div>
    </section>
  );
};
