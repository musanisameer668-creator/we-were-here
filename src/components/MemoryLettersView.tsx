import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Feather, Heart, Plus, Sparkles, X, Send } from 'lucide-react';
import { soundEngine } from '../utils/audio';
import { MemoryLetter, Friend } from '../types';

interface MemoryLettersViewProps {
  letters: MemoryLetter[];
  friends: Friend[];
  onAddLetter: (letter: Omit<MemoryLetter, 'id'>) => void;
  activeUser: Friend | null;
}

export const MemoryLettersView: React.FC<MemoryLettersViewProps> = ({
  letters,
  friends,
  onAddLetter,
  activeUser,
}) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('ALL');
  const [selectedLetter, setSelectedLetter] = useState<MemoryLetter | null>(null);
  const [isWritingModalOpen, setIsWritingModalOpen] = useState(false);

  // Form state
  const [newTitle, setNewTitle] = useState('');
  const [newCategory, setNewCategory] = useState<MemoryLetter['category']>('never_forget');
  const [newHighlight, setNewHighlight] = useState('');
  const [newContent, setNewContent] = useState('');

  const categories = [
    { id: 'ALL', label: 'All Letters' },
    { id: 'never_forget', label: 'The Memory I’ll Never Forget' },
    { id: 'funniest', label: 'The Funniest Moment' },
    { id: 'relive', label: 'The Day I’d Relive' },
    { id: 'will_miss', label: 'The Thing I’ll Miss' },
    { id: 'message_to_five', label: 'One Message to the Other 5' },
  ];

  const filteredLetters = letters.filter((l) => {
    if (selectedCategory !== 'ALL' && l.category !== selectedCategory) return false;
    return true;
  });

  const handleCreateLetter = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle.trim() || !newContent.trim()) return;

    const fallbackAuthor = (friends && friends.length > 0) ? friends[0] : { id: 'friend_1', name: 'A Friend' };
    const author = activeUser || fallbackAuthor;
    const now = new Date().toISOString().split('T')[0];

    onAddLetter({
      authorId: author.id,
      authorName: author.name || 'A Friend',
      category: newCategory,
      title: newTitle.trim(),
      highlightPhrase: newHighlight.trim() || 'A letter to my five best friends.',
      content: newContent.trim(),
      date: now,
    });

    soundEngine.playGentleChime();
    setIsWritingModalOpen(false);
    setNewTitle('');
    setNewHighlight('');
    setNewContent('');
  };

  return (
    <section id="letters" className="relative py-24 px-4 sm:px-8 max-w-6xl mx-auto select-none">
      {/* Section Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
        <div>
          <span className="text-xs font-sans tracking-[0.3em] text-[#D6B56D] uppercase mb-1 block">
            Digital Letters & Honest Words
          </span>
          <h2 className="font-serif text-4xl sm:text-6xl text-[#F5F0E8] font-light tracking-tight">
            THE THINGS WE NEVER SAID.
          </h2>
          <p className="font-handwriting text-xl sm:text-2xl text-[#B8B1A5] mt-1">
            "Because some words are too meaningful to be said out loud in the canteen."
          </p>
        </div>

        <button
          onClick={() => {
            soundEngine.playMemoryClick();
            setIsWritingModalOpen(true);
          }}
          className="inline-flex items-center gap-2 px-6 py-3 bg-[#1B1B1F] hover:bg-[#25252B] border border-[#D6B56D]/50 hover:border-[#D6B56D] text-[#D6B56D] rounded-full text-xs sm:text-sm font-sans font-medium uppercase tracking-wider transition-all cursor-pointer self-start md:self-auto"
        >
          <Feather className="w-4 h-4" />
          <span>Write a Letter</span>
        </button>
      </div>

      {/* Category Tabs */}
      <div className="flex items-center gap-2 overflow-x-auto pb-4 mb-8">
        {categories.map((cat) => (
          <button
            key={cat.id}
            onClick={() => {
              soundEngine.playMemoryClick();
              setSelectedCategory(cat.id);
            }}
            className={`px-4 py-2 rounded-full text-xs font-sans tracking-wide whitespace-nowrap transition-all cursor-pointer ${
              selectedCategory === cat.id
                ? 'bg-[#D6B56D]/15 text-[#D6B56D] border border-[#D6B56D]/50 font-medium'
                : 'bg-[#141416] text-[#B8B1A5] border border-[#1F1F24] hover:text-[#F5F0E8]'
            }`}
          >
            {cat.label}
          </button>
        ))}
      </div>

      {/* Letters Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {filteredLetters.map((letter) => {
          const author = friends.find((f) => f.id === letter.authorId);
          return (
            <motion.div
              key={letter.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              whileHover={{ y: -6 }}
              onClick={() => {
                soundEngine.playMemoryClick();
                setSelectedLetter(letter);
              }}
              className="bg-[#141416] border border-[#26262E] hover:border-[#D6B56D]/50 rounded-2xl p-6 sm:p-8 shadow-xl cursor-pointer transition-all duration-300 flex flex-col justify-between relative overflow-hidden group"
            >
              {/* Paper corner fold decoration */}
              <div className="absolute top-0 right-0 w-8 h-8 bg-[#1F1F26] border-b border-l border-[#2B2B38] rounded-bl-lg" />

              <div className="space-y-4">
                {/* Author Badge */}
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <img
                      src={author?.avatarUrl || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=200'}
                      alt={letter.authorName}
                      className="w-10 h-10 rounded-full object-cover border border-[#D6B56D]/60"
                    />
                    <div>
                      <h4 className="font-serif text-base text-[#F5F0E8] font-medium">
                        {letter.authorName}
                      </h4>
                      <span className="text-[10px] text-[#D6B56D] font-sans tracking-wider uppercase">
                        {author?.funnyTitle || 'The 6'}
                      </span>
                    </div>
                  </div>
                  <span className="text-xs text-[#B8B1A5]/60 font-sans">{letter.date}</span>
                </div>

                <h3 className="font-serif text-2xl text-[#F5F0E8] group-hover:text-[#D6B56D] transition-colors leading-snug">
                  "{letter.title}"
                </h3>

                {letter.highlightPhrase && (
                  <p className="font-handwriting text-lg text-[#F0D9A6] border-l-2 border-[#D6B56D] pl-3">
                    "{letter.highlightPhrase}"
                  </p>
                )}

                <p className="font-sans text-xs text-[#B8B1A5] line-clamp-3 leading-relaxed">
                  {letter.content}
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-[#1F1F24] flex items-center justify-between text-xs text-[#D6B56D] font-sans">
                <span className="uppercase tracking-widest text-[10px]">Read Letter</span>
                <span>🤲🏻 🫶🏻 🙏🏻</span>
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Full Letter Modal */}
      <AnimatePresence>
        {selectedLetter && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[170] flex items-center justify-center bg-[#0B0B0D]/95 backdrop-blur-2xl p-4 sm:p-6 overflow-y-auto select-none"
          >
            <motion.div
              initial={{ scale: 0.95, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.95 }}
              className="w-full max-w-2xl bg-[#16161A] border border-[#D6B56D]/40 rounded-3xl p-6 sm:p-10 shadow-2xl space-y-6 relative my-auto"
            >
              <button
                onClick={() => setSelectedLetter(null)}
                className="absolute top-6 right-6 p-2 rounded-full bg-[#1B1B1F] text-[#B8B1A5] hover:text-[#F5F0E8]"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="flex items-center gap-3 pb-4 border-b border-[#25252B]">
                <div className="text-2xl">🤲🏻🫶🏻🙏🏻</div>
                <div>
                  <h4 className="font-serif text-lg text-[#F5F0E8]">{selectedLetter.authorName}</h4>
                  <span className="text-xs text-[#D6B56D] font-sans tracking-widest uppercase">
                    Written on {selectedLetter.date}
                  </span>
                </div>
              </div>

              <h3 className="font-serif text-3xl sm:text-4xl text-[#F5F0E8] leading-tight">
                {selectedLetter.title}
              </h3>

              {selectedLetter.highlightPhrase && (
                <div className="p-4 bg-[#1B1B1F] border-l-3 border-[#D6B56D] rounded-r-xl">
                  <p className="font-handwriting text-xl text-[#F0D9A6]">
                    "{selectedLetter.highlightPhrase}"
                  </p>
                </div>
              )}

              <div className="font-sans text-sm text-[#F5F0E8]/90 leading-relaxed whitespace-pre-wrap space-y-4">
                {selectedLetter.content}
              </div>

              <div className="pt-6 border-t border-[#25252B] flex items-center justify-between text-xs text-[#B8B1A5] font-sans">
                <span>The 6 Originals · 2024–2026</span>
                <span className="text-[#D6B56D] font-handwriting text-base">Forever family 🫶🏻</span>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Write Letter Modal */}
      <AnimatePresence>
        {isWritingModalOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[170] flex items-center justify-center bg-[#0B0B0D]/95 backdrop-blur-2xl p-4 sm:p-6 overflow-y-auto"
          >
            <motion.div
              initial={{ scale: 0.95 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.95 }}
              className="w-full max-w-xl bg-[#141416] border border-[#D6B56D]/50 rounded-3xl p-6 sm:p-8 shadow-2xl space-y-5 my-auto"
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Feather className="w-5 h-5 text-[#D6B56D]" />
                  <h3 className="font-serif text-2xl text-[#F5F0E8]">Write a Digital Letter</h3>
                </div>
                <button
                  onClick={() => setIsWritingModalOpen(false)}
                  className="text-xs text-[#B8B1A5] hover:text-[#F5F0E8] p-2 bg-[#1B1B1F] rounded-full"
                >
                  ✕
                </button>
              </div>

              <form onSubmit={handleCreateLetter} className="space-y-4">
                <div>
                  <label className="block text-xs font-sans text-[#B8B1A5] mb-1 uppercase tracking-wider">
                    Category
                  </label>
                  <select
                    value={newCategory}
                    onChange={(e) => setNewCategory(e.target.value as MemoryLetter['category'])}
                    className="w-full bg-[#1B1B1F] border border-[#25252B] rounded-xl px-4 py-2.5 text-xs text-[#F5F0E8] focus:outline-none focus:border-[#D6B56D]"
                  >
                    <option value="never_forget">The Memory I’ll Never Forget</option>
                    <option value="funniest">The Funniest Moment</option>
                    <option value="relive">The Day I’d Relive</option>
                    <option value="will_miss">The Thing I’ll Miss</option>
                    <option value="message_to_five">One Message to the Other 5</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-sans text-[#B8B1A5] mb-1 uppercase tracking-wider">
                    Title
                  </label>
                  <input
                    type="text"
                    required
                    value={newTitle}
                    onChange={(e) => setNewTitle(e.target.value)}
                    placeholder="e.g. The rainy night we stayed on the terrace"
                    className="w-full bg-[#1B1B1F] border border-[#25252B] rounded-xl px-4 py-2.5 text-xs text-[#F5F0E8] focus:outline-none focus:border-[#D6B56D]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-sans text-[#B8B1A5] mb-1 uppercase tracking-wider">
                    Highlight Quote
                  </label>
                  <input
                    type="text"
                    value={newHighlight}
                    onChange={(e) => setNewHighlight(e.target.value)}
                    placeholder="A memorable single line from your heart..."
                    className="w-full bg-[#1B1B1F] border border-[#25252B] rounded-xl px-4 py-2.5 text-xs text-[#F5F0E8] focus:outline-none focus:border-[#D6B56D]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-sans text-[#B8B1A5] mb-1 uppercase tracking-wider">
                    Letter Content
                  </label>
                  <textarea
                    required
                    rows={6}
                    value={newContent}
                    onChange={(e) => setNewContent(e.target.value)}
                    placeholder="Write what you never got around to saying..."
                    className="w-full bg-[#1B1B1F] border border-[#25252B] rounded-xl px-4 py-2.5 text-xs text-[#F5F0E8] focus:outline-none focus:border-[#D6B56D]"
                  />
                </div>

                <div className="flex justify-end gap-3 pt-2">
                  <button
                    type="button"
                    onClick={() => setIsWritingModalOpen(false)}
                    className="px-5 py-2.5 bg-[#1B1B1F] text-[#B8B1A5] rounded-full text-xs font-sans uppercase"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-6 py-2.5 bg-[#D6B56D] hover:bg-[#e0c384] text-[#0B0B0D] font-sans font-semibold text-xs rounded-full uppercase tracking-wider"
                  >
                    Save Letter to Archive ✍🏻
                  </button>
                </div>
              </form>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
