import React, { useState, useEffect } from 'react';
import { initialFriends, initialMemories, initialMessages, initialLetters, campusLocations } from './data/initialData';
import { Friend, Memory, GroupMessage, MemoryLetter, Year } from './types';
import { soundEngine } from './utils/audio';

// Components
import { CustomCursor } from './components/CustomCursor';
import { IntroAnimation } from './components/IntroAnimation';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { TheSixConstellation } from './components/TheSixConstellation';
import { TimelineSection } from './components/TimelineSection';
import { MemoryGallery } from './components/MemoryGallery';
import { VideoSection } from './components/VideoSection';
import { GroupChatView } from './components/GroupChatView';
import { MemoryMapView } from './components/MemoryMapView';
import { MemoryLettersView } from './components/MemoryLettersView';
import { GraduationFinale } from './components/GraduationFinale';

// Modals & Overlays
import { MemoryViewer } from './components/MemoryViewer';
import { ChaosMode } from './components/ChaosMode';
import { MemoryReelModal } from './components/MemoryReelModal';
import { UploadMemoryModal } from './components/UploadMemoryModal';
import { AuthModal } from './components/AuthModal';
import { RememberThisToast } from './components/RememberThisToast';

export function App() {
  // Intro State
  const [showIntro, setShowIntro] = useState<boolean>(() => {
    // Only show intro once per browser session unless rewound
    return sessionStorage.getItem('wewerehere_intro_seen') !== 'true';
  });

  // Main Data States with LocalStorage Persistence
  const [friends] = useState<Friend[]>(initialFriends);

  const [memories, setMemories] = useState<Memory[]>(() => {
    const saved = localStorage.getItem('wewerehere_memories');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        console.error('Error loading saved memories', e);
      }
    }
    return initialMemories;
  });

  const [messages, setMessages] = useState<GroupMessage[]>(() => {
    const saved = localStorage.getItem('wewerehere_messages');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        console.error('Error loading saved messages', e);
      }
    }
    return initialMessages;
  });

  const [letters, setLetters] = useState<MemoryLetter[]>(() => {
    const saved = localStorage.getItem('wewerehere_letters');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        console.error('Error loading saved letters', e);
      }
    }
    return initialLetters;
  });

  // User Authentication / Active Identity Profile
  const [activeUser, setActiveUser] = useState<Friend | null>(() => {
    const saved = localStorage.getItem('wewerehere_active_user');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        console.error(e);
      }
    }
    return initialFriends && initialFriends.length > 0 ? initialFriends[0] : null; // Default as Aarav
  });

  // Navigation & Filtering
  const [activeSection, setActiveSection] = useState<string>('hero');
  const [selectedYear, setSelectedYear] = useState<Year>(2024);
  const [selectedFriendFilter, setSelectedFriendFilter] = useState<string | null>(null);

  // Modals
  const [selectedMemory, setSelectedMemory] = useState<Memory | null>(null);
  const [isChaosOpen, setIsChaosOpen] = useState(false);
  const [isReelOpen, setIsReelOpen] = useState(false);
  const [isUploadOpen, setIsUploadOpen] = useState(false);
  const [isAuthOpen, setIsAuthOpen] = useState(false);

  // Sync to local storage
  useEffect(() => {
    localStorage.setItem('wewerehere_memories', JSON.stringify(memories));
  }, [memories]);

  useEffect(() => {
    localStorage.setItem('wewerehere_messages', JSON.stringify(messages));
  }, [messages]);

  useEffect(() => {
    localStorage.setItem('wewerehere_letters', JSON.stringify(letters));
  }, [letters]);

  useEffect(() => {
    if (activeUser) {
      localStorage.setItem('wewerehere_active_user', JSON.stringify(activeUser));
    }
  }, [activeUser]);

  // Handle Intro Complete
  const handleIntroComplete = () => {
    setShowIntro(false);
    sessionStorage.setItem('wewerehere_intro_seen', 'true');
  };

  // Rewind Experience
  const handleRewindEverything = () => {
    setShowIntro(true);
    window.scrollTo({ top: 0, behavior: 'smooth' });
    soundEngine.playGentleChime();
  };

  // Memory operations
  const handleAddMemory = (newMemData: Omit<Memory, 'id'>) => {
    const newMem: Memory = {
      ...newMemData,
      id: `mem_user_${Date.now()}`,
    };
    setMemories((prev) => [newMem, ...prev]);
  };

  const handleToggleLike = (memoryId: string) => {
    setMemories((prev) =>
      prev.map((m) => {
        if (m.id === memoryId) {
          const currentLikes = m.likes || 0;
          return { ...m, likes: currentLikes + 1 };
        }
        return m;
      })
    );
  };

  const handleAddComment = (memoryId: string, authorName: string, text: string) => {
    setMemories((prev) =>
      prev.map((m) => {
        if (m.id === memoryId) {
          const existingComments = m.comments || [];
          return {
            ...m,
            comments: [
              ...existingComments,
              {
                id: `comm_${Date.now()}`,
                authorName,
                text,
                date: 'Just now',
              },
            ],
          };
        }
        return m;
      })
    );
  };

  // Message operations
  const handleAddMessage = (newMsgData: Omit<GroupMessage, 'id'>) => {
    const newMsg: GroupMessage = {
      ...newMsgData,
      id: `msg_user_${Date.now()}`,
    };
    setMessages((prev) => [...prev, newMsg]);
  };

  // Letter operations
  const handleAddLetter = (newLetterData: Omit<MemoryLetter, 'id'>) => {
    const newLetter: MemoryLetter = {
      ...newLetterData,
      id: `let_user_${Date.now()}`,
    };
    setLetters((prev) => [newLetter, ...prev]);
  };

  // Filter Memories for Gallery
  const handleFilterByFriend = (friendId: string) => {
    setSelectedFriendFilter(friendId);
    const galleryElem = document.getElementById('gallery');
    if (galleryElem) {
      galleryElem.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-[#0B0B0D] text-[#F5F0E8] relative overflow-x-hidden selection:bg-[#D6B56D]/30 selection:text-[#F5F0E8]">
      {/* Interactive Custom Cursor */}
      <CustomCursor />

      {/* Cinematic 8-Stage Intro Animation */}
      {showIntro && <IntroAnimation onComplete={handleIntroComplete} />}

      {/* Floating Glass Navigation */}
      <Navbar
        activeSection={activeSection}
        onNavigate={(section) => {
          setActiveSection(section);
          const el = document.getElementById(section);
          if (el) el.scrollIntoView({ behavior: 'smooth' });
        }}
        onOpenChaos={() => setIsChaosOpen(true)}
        onOpenUpload={() => setIsUploadOpen(true)}
        onOpenAuth={() => setIsAuthOpen(true)}
        activeUser={activeUser}
      />

      {/* Main Content Sections */}
      <main className="relative">
        {/* 1. Hero Section */}
        <Hero
          memories={memories}
          onExplore={() => {
            const el = document.getElementById('the-six');
            if (el) el.scrollIntoView({ behavior: 'smooth' });
          }}
          onRelive={() => setIsReelOpen(true)}
          onChaos={() => setIsChaosOpen(true)}
          onSelectMemory={(mem) => setSelectedMemory(mem)}
        />

        {/* 2. The Six Constellation Section */}
        <TheSixConstellation
          friends={friends}
          memories={memories}
          onSelectFriend={(friend) => handleFilterByFriend(friend.id)}
          onFilterByFriend={handleFilterByFriend}
          activeUser={activeUser}
          onSetActiveUser={(friend) => setActiveUser(friend)}
        />

        {/* 3. Three-Year Timeline Arc Section */}
        <TimelineSection
          memories={memories}
          friends={friends}
          selectedYear={selectedYear}
          onSelectYear={(yr) => setSelectedYear(yr)}
          onFilterByYear={(yr) => setSelectedYear(yr)}
          onSelectMemory={(mem) => setSelectedMemory(mem)}
        />

        {/* 4. Multi-View Interactive Memory Gallery */}
        <MemoryGallery
          memories={memories}
          friends={friends}
          onSelectMemory={(mem) => setSelectedMemory(mem)}
          friendFilter={selectedFriendFilter}
          onClearFriendFilter={() => setSelectedFriendFilter(null)}
        />

        {/* 5. Video Footage & Film Gallery */}
        <VideoSection
          videos={memories}
          friends={friends}
          onStartReel={() => setIsReelOpen(true)}
          onSelectVideo={(vid) => setSelectedMemory(vid)}
        />

        {/* 6. The Group Chat Archive */}
        <GroupChatView
          messages={messages}
          friends={friends}
          onAddMessage={handleAddMessage}
          activeUser={activeUser}
        />

        {/* 7. Memory Map Geography */}
        <MemoryMapView
          locations={campusLocations}
          memories={memories}
          onSelectMemory={(mem) => setSelectedMemory(mem)}
        />

        {/* 8. The Things We Never Said (Digital Letters) */}
        <MemoryLettersView
          letters={letters}
          friends={friends}
          onAddLetter={handleAddLetter}
          activeUser={activeUser}
        />

        {/* 9. Emotional Graduation Finale & Rewind */}
        <GraduationFinale onRewind={handleRewindEverything} />
      </main>

      {/* Lightbox Memory Fullscreen Viewer */}
      <MemoryViewer
        memory={selectedMemory}
        allMemories={memories}
        friends={friends}
        onClose={() => setSelectedMemory(null)}
        onSelectMemory={(mem) => setSelectedMemory(mem)}
        onLikeMemory={handleToggleLike}
        onLike={handleToggleLike}
        onAddComment={handleAddComment}
        activeUserName={activeUser ? activeUser.name.split(' ')[0] : 'Guest Friend'}
      />

      {/* Chaos Mode Vault Roulette Modal */}
      <ChaosMode
        isOpen={isChaosOpen}
        onClose={() => setIsChaosOpen(false)}
        memories={memories}
        messages={messages}
        friends={friends}
        onSelectMemory={(mem) => setSelectedMemory(mem)}
      />

      {/* Fullscreen Cinematic Memory Reel Slideshow */}
      <MemoryReelModal
        isOpen={isReelOpen}
        onClose={() => setIsReelOpen(false)}
        memories={memories}
        friends={friends}
      />

      {/* Upload Memory Modal */}
      <UploadMemoryModal
        isOpen={isUploadOpen}
        onClose={() => setIsUploadOpen(false)}
        onAddMemory={handleAddMemory}
        friends={friends}
        activeUser={activeUser}
      />

      {/* Auth & Identity Switcher Modal */}
      <AuthModal
        isOpen={isAuthOpen}
        onClose={() => setIsAuthOpen(false)}
        friends={friends}
        activeUser={activeUser}
        onSelectUser={(user) => setActiveUser(user)}
      />

      {/* Nostalgic 'Remember This?' Toast Notification */}
      <RememberThisToast
        memories={memories}
        onSelectMemory={(mem) => setSelectedMemory(mem)}
      />
    </div>
  );
}

export default App;
