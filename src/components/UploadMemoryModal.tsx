import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Plus, Image as ImageIcon, Video, X, Sparkles, MapPin, Calendar, Tag, Users } from 'lucide-react';
import { soundEngine } from '../utils/audio';
import { Memory, Friend, Year, MemoryCategory } from '../types';

interface UploadMemoryModalProps {
  isOpen: boolean;
  onClose: () => void;
  onAddMemory: (memory: Omit<Memory, 'id'>) => void;
  friends: Friend[];
  activeUser: Friend | null;
}

export const UploadMemoryModal: React.FC<UploadMemoryModalProps> = ({
  isOpen,
  onClose,
  onAddMemory,
  friends,
  activeUser,
}) => {
  const [title, setTitle] = useState('');
  const [caption, setCaption] = useState('');
  const [handwrittenNote, setHandwrittenNote] = useState('');
  const [date, setDate] = useState(new Date().toISOString().split('T')[0]);
  const [year, setYear] = useState<Year>(2026);
  const [location, setLocation] = useState('College Campus');
  const [category, setCategory] = useState<MemoryCategory>('college');
  const [mediaType, setMediaType] = useState<'photo' | 'video'>('photo');
  const [mediaUrl, setMediaUrl] = useState('');
  const [selectedFriends, setSelectedFriends] = useState<string[]>(
    activeUser ? [activeUser.id] : ['friend_1', 'friend_2']
  );
  const [tagInput, setTagInput] = useState('');
  const [tags, setTags] = useState<string[]>(['Core Memory', 'College Life']);
  const [isPrivate, setIsPrivate] = useState(false);

  // Preset sample photo memories for quick testing
  const presetPhotos = [
    'https://images.unsplash.com/photo-1529156069898-49953e39b3ac?q=80&w=800',
    'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?q=80&w=800',
    'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?q=80&w=800',
    'https://images.unsplash.com/photo-1525921429624-479b6a26d84d?q=80&w=800',
    'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=800',
    'https://images.unsplash.com/photo-1514565131-fce0801e5785?q=80&w=800',
  ];

  if (!isOpen) return null;

  const toggleFriend = (id: string) => {
    if (selectedFriends.includes(id)) {
      setSelectedFriends(selectedFriends.filter((fId) => fId !== id));
    } else {
      setSelectedFriends([...selectedFriends, id]);
    }
  };

  const handleAddTag = () => {
    if (tagInput.trim() && !tags.includes(tagInput.trim())) {
      setTags([...tags, tagInput.trim()]);
      setTagInput('');
    }
  };

  const handleRemoveTag = (tagToRemove: string) => {
    setTags(tags.filter((t) => t !== tagToRemove));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;

    const finalUrl = mediaUrl.trim() || presetPhotos[Math.floor(Math.random() * presetPhotos.length)];

    onAddMemory({
      title: title.trim(),
      caption: caption.trim() || 'A day with the six that we will never forget.',
      handwrittenNote: handwrittenNote.trim() || undefined,
      date,
      year: parseInt(date.split('-')[0]) as Year || year,
      location: location.trim() || 'Campus',
      category,
      mediaType,
      mediaUrl: finalUrl,
      friendsInvolved: selectedFriends.length > 0 ? selectedFriends : ['friend_1'],
      tags,
      isPrivate,
      likes: 1,
    });

    soundEngine.playGentleChime();
    onClose();
    // Reset fields
    setTitle('');
    setCaption('');
    setHandwrittenNote('');
    setMediaUrl('');
  };

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-[180] flex items-center justify-center bg-[#0B0B0D]/95 backdrop-blur-2xl p-4 sm:p-6 overflow-y-auto select-none"
      >
        <motion.div
          initial={{ scale: 0.95, y: 20 }}
          animate={{ scale: 1, y: 0 }}
          exit={{ scale: 0.95 }}
          className="w-full max-w-2xl bg-[#141416] border border-[#D6B56D]/40 rounded-3xl p-6 sm:p-8 shadow-2xl space-y-6 my-auto"
        >
          {/* Header */}
          <div className="flex items-center justify-between border-b border-[#25252B] pb-4">
            <div>
              <div className="flex items-center gap-2 text-xs font-sans tracking-widest text-[#D6B56D] uppercase">
                <Sparkles className="w-3.5 h-3.5" />
                <span>MEMBER UPLOAD PORTAL</span>
              </div>
              <h3 className="font-serif text-2xl sm:text-3xl text-[#F5F0E8] mt-1">
                Add a College Memory
              </h3>
            </div>
            <button
              onClick={onClose}
              className="p-2 rounded-full bg-[#1B1B1F] text-[#B8B1A5] hover:text-[#F5F0E8] cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Form Body */}
          <form onSubmit={handleSubmit} className="space-y-4 text-xs font-sans">
            {/* Title & Date Row */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-[#B8B1A5] uppercase tracking-wider mb-1">
                  Memory Title *
                </label>
                <input
                  type="text"
                  required
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="e.g. 2 AM Maggi Jam in Room 404"
                  className="w-full bg-[#1B1B1F] border border-[#25252B] focus:border-[#D6B56D] rounded-xl px-3.5 py-2.5 text-[#F5F0E8] focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-[#B8B1A5] uppercase tracking-wider mb-1">
                  Date
                </label>
                <input
                  type="date"
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                  className="w-full bg-[#1B1B1F] border border-[#25252B] focus:border-[#D6B56D] rounded-xl px-3.5 py-2.5 text-[#F5F0E8] focus:outline-none"
                />
              </div>
            </div>

            {/* Location & Category Row */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-[#B8B1A5] uppercase tracking-wider mb-1">
                  Location Spot
                </label>
                <input
                  type="text"
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  placeholder="e.g. Ramesh Anna Canteen, Library Terrace"
                  className="w-full bg-[#1B1B1F] border border-[#25252B] focus:border-[#D6B56D] rounded-xl px-3.5 py-2.5 text-[#F5F0E8] focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-[#B8B1A5] uppercase tracking-wider mb-1">
                  Category
                </label>
                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value as MemoryCategory)}
                  className="w-full bg-[#1B1B1F] border border-[#25252B] focus:border-[#D6B56D] rounded-xl px-3.5 py-2.5 text-[#F5F0E8] focus:outline-none"
                >
                  <option value="college">College Campus</option>
                  <option value="trip">Trip & Travel</option>
                  <option value="canteen">Canteen & Chai</option>
                  <option value="chaos">Chaos & Pranks</option>
                  <option value="festival">College Fest</option>
                  <option value="birthday">Birthday Celebrations</option>
                  <option value="exam">Exam Panic & Nightouts</option>
                  <option value="food">Food Feasts</option>
                  <option value="graduation">Graduation & Farewell</option>
                  <option value="random">Random Inside Joke</option>
                </select>
              </div>
            </div>

            {/* Media URL / Preset Selector */}
            <div>
              <div className="flex items-center justify-between mb-1">
                <label className="text-[#B8B1A5] uppercase tracking-wider">
                  Photo / Video URL
                </label>
                <div className="flex gap-2 text-[10px]">
                  <button
                    type="button"
                    onClick={() => setMediaType('photo')}
                    className={`px-2 py-0.5 rounded ${
                      mediaType === 'photo' ? 'bg-[#D6B56D] text-[#0B0B0D]' : 'bg-[#1B1B1F] text-[#B8B1A5]'
                    }`}
                  >
                    Photo
                  </button>
                  <button
                    type="button"
                    onClick={() => setMediaType('video')}
                    className={`px-2 py-0.5 rounded ${
                      mediaType === 'video' ? 'bg-[#D6B56D] text-[#0B0B0D]' : 'bg-[#1B1B1F] text-[#B8B1A5]'
                    }`}
                  >
                    Video
                  </button>
                </div>
              </div>
              <input
                type="url"
                value={mediaUrl}
                onChange={(e) => setMediaUrl(e.target.value)}
                placeholder="Paste image or video link (or leave blank to use a cinematic film preset)"
                className="w-full bg-[#1B1B1F] border border-[#25252B] focus:border-[#D6B56D] rounded-xl px-3.5 py-2.5 text-[#F5F0E8] focus:outline-none"
              />

              {/* Presets preview pills */}
              <div className="flex items-center gap-2 mt-2">
                <span className="text-[10px] text-[#B8B1A5]/60">Presets:</span>
                {presetPhotos.slice(0, 4).map((url, i) => (
                  <button
                    key={i}
                    type="button"
                    onClick={() => setMediaUrl(url)}
                    className="w-7 h-7 rounded overflow-hidden border border-[#25252B] hover:border-[#D6B56D] transition-colors"
                  >
                    <img src={url} alt={`Preset ${i}`} className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            </div>

            {/* Story Caption */}
            <div>
              <label className="block text-[#B8B1A5] uppercase tracking-wider mb-1">
                Story Caption
              </label>
              <textarea
                rows={2}
                value={caption}
                onChange={(e) => setCaption(e.target.value)}
                placeholder="What happened on this day? Who was doing what?"
                className="w-full bg-[#1B1B1F] border border-[#25252B] focus:border-[#D6B56D] rounded-xl px-3.5 py-2 text-[#F5F0E8] focus:outline-none"
              />
            </div>

            {/* Handwritten Sticky Note */}
            <div>
              <label className="block text-[#B8B1A5] uppercase tracking-wider mb-1">
                Handwritten Scrapbook Note (Optional)
              </label>
              <input
                type="text"
                value={handwrittenNote}
                onChange={(e) => setHandwrittenNote(e.target.value)}
                placeholder='e.g. "We almost got caught by the warden 💀"'
                className="w-full bg-[#1B1B1F] border border-[#25252B] focus:border-[#D6B56D] rounded-xl px-3.5 py-2.5 text-[#F0D9A6] font-handwriting text-base focus:outline-none"
              />
            </div>

            {/* Tag Friends in Memory */}
            <div>
              <label className="block text-[#B8B1A5] uppercase tracking-wider mb-1.5">
                Tag Friends Involved
              </label>
              <div className="flex flex-wrap gap-2">
                {friends.map((f) => {
                  const isSelected = selectedFriends.includes(f.id);
                  return (
                    <button
                      key={f.id}
                      type="button"
                      onClick={() => toggleFriend(f.id)}
                      className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full border transition-all ${
                        isSelected
                          ? 'bg-[#D6B56D]/20 border-[#D6B56D] text-[#D6B56D]'
                          : 'bg-[#1B1B1F] border-[#25252B] text-[#B8B1A5]'
                      }`}
                    >
                      <img src={f.avatarUrl} alt={f.name} className="w-4 h-4 rounded-full object-cover" />
                      <span>{f.name.split(' ')[0]}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Submit Action Buttons */}
            <div className="flex justify-end gap-3 pt-3 border-t border-[#25252B]">
              <button
                type="button"
                onClick={onClose}
                className="px-5 py-2.5 bg-[#1B1B1F] hover:bg-[#25252B] text-[#B8B1A5] rounded-full uppercase tracking-wider"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-6 py-2.5 bg-[#D6B56D] hover:bg-[#e0c384] text-[#0B0B0D] font-semibold rounded-full uppercase tracking-wider shadow-lg"
              >
                Save Memory to 2024–2026 Archive ✨
              </button>
            </div>
          </form>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
};
