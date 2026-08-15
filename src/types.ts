export type Year = 2024 | 2025 | 2026;

export type MemoryCategory = 
  | 'college'
  | 'trip'
  | 'birthday'
  | 'food'
  | 'festival'
  | 'exam'
  | 'canteen'
  | 'chaos'
  | 'random'
  | 'graduation';

export interface Friend {
  id: string;
  name: string;
  nickname: string;
  avatarUrl: string;
  funnyTitle: string;
  quote: string;
  description: string;
  traits: string[];
  signatureEmoji: string;
  stats: {
    label: string;
    value: string;
  };
  accentColor: string;
}

export interface Memory {
  id: string;
  title: string;
  caption: string;
  handwrittenNote?: string;
  date: string; // YYYY-MM-DD
  year: Year;
  location: string;
  locationId?: string;
  category: MemoryCategory;
  mediaType: 'photo' | 'video';
  mediaUrl: string;
  aspectRatio?: 'square' | 'portrait' | 'landscape' | 'wide';
  friendsInvolved: string[]; // friend IDs
  tags: string[];
  isPrivate?: boolean;
  likes?: number;
  featuredInReel?: boolean;
  videoDuration?: string;
}

export interface GroupMessage {
  id: string;
  senderId: string;
  senderName: string;
  avatarUrl?: string;
  timestamp: string; // e.g. "02:41 AM"
  date: string;
  year: Year;
  text: string;
  mediaUrl?: string;
  mediaType?: 'photo' | 'sticker' | 'audio';
  reaction?: string;
  replyTo?: string;
  isStarred?: boolean;
}

export interface MemoryLetter {
  id: string;
  authorId: string;
  authorName: string;
  category: 'never_forget' | 'funniest' | 'relive' | 'will_miss' | 'message_to_five';
  title: string;
  content: string;
  date: string;
  highlightPhrase?: string;
}

export interface LocationSpot {
  id: string;
  name: string;
  area: string;
  description: string;
  category: string;
  coords: { x: number; y: number }; // percentage based 0-100 on map
  memoryCount: number;
  thumbnail: string;
}
