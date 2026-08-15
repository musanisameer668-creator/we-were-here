import { Friend, Memory, GroupMessage, MemoryLetter, LocationSpot } from '../types';

export const INITIAL_FRIENDS: Friend[] = [
  {
    id: 'friend_1',
    name: 'Aarav Mehta',
    nickname: 'Aaru / Sleeping Beauty',
    avatarUrl: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?q=80&w=800&auto=format&fit=crop',
    funnyTitle: 'Professional Latecomer',
    quote: '"Bro I swear I’m 5 mins away" (Still in bed)',
    description: 'The designated navigator who always gets lost, masters the 10-minute sprint before 9 AM attendance lock, and somehow tops the exams anyway.',
    traits: ['Always 20 mins late', 'Secretly a genius', 'Addicted to iced cold coffee', 'Aux cord tyrant'],
    signatureEmoji: '😴',
    stats: {
      label: 'Missed 8:30 AM Lectures',
      value: '47'
    },
    accentColor: '#D6B56D'
  },
  {
    id: 'friend_2',
    name: 'Kabir Sharma',
    nickname: 'Kabu / The Instigator',
    avatarUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=800&auto=format&fit=crop',
    funnyTitle: 'CEO of Bad Decisions',
    quote: '"Trust me guys, I know a shortcut through the back gate."',
    description: 'If there was a chaotic plan hatched at 1:30 AM on a Tuesday before midterms, Kabir was 100% the architect behind it.',
    traits: ['Midnight trek planner', 'Zero fear of security guards', 'Broke 3 phone screens', 'Brought a guitar to every picnic'],
    signatureEmoji: '🚀',
    stats: {
      label: 'Unplanned 2 AM Roadtrips',
      value: '19'
    },
    accentColor: '#D98F8F'
  },
  {
    id: 'friend_3',
    name: 'Rohan Varma',
    nickname: 'Rohi / Proxy King',
    avatarUrl: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=800&auto=format&fit=crop',
    funnyTitle: 'Attendance Survivor',
    quote: '"Sir he just went to washroom! Present sir!"',
    description: 'The guy who maintained exactly 75.01% attendance across all six semesters. High priest of tactical proxies and last-minute assignment submissions.',
    traits: ['Master of voice modulation', 'Always has 2 extra pens', 'Spends 4 hours in library reading manga', 'Can sleep anywhere'],
    signatureEmoji: '📈',
    stats: {
      label: 'Clutch Proxies Executed',
      value: '134'
    },
    accentColor: '#E6B7A5'
  },
  {
    id: 'friend_4',
    name: 'Ananya Roy',
    nickname: 'Anu / Mom of the Group',
    avatarUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=800&auto=format&fit=crop',
    funnyTitle: 'Group Therapist & Logistics God',
    quote: '"If you guys don’t board this train right now I am leaving you behind."',
    description: 'Kept all six of us alive for three straight years. Packed first-aid kits, printed everyone’s admit cards, and conducted 3 AM emotional debriefs.',
    traits: ['Never forgets a birthday', 'Has a spreadsheet for everything', 'Makes best masala chai', 'Will murder anyone who hurts the group'],
    signatureEmoji: '☕',
    stats: {
      label: 'Admit Cards Printed for Boys',
      value: '72'
    },
    accentColor: '#F0D9A6'
  },
  {
    id: 'friend_5',
    name: 'Tara Sen',
    nickname: 'Taroo / Official Paparazzo',
    avatarUrl: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?q=80&w=800&auto=format&fit=crop',
    funnyTitle: 'Camera Victim & Memory Archivist',
    quote: '"Guys stop moving, the golden hour light is literally perfect!"',
    description: 'Possesses 14,000 candid photos, including every single awkward nap, spilled coffee, and ugly laugh. The sole reason this archive exists.',
    traits: ['Always holds a film/digital cam', 'Film preset master', 'Takes 40 shots of one candid', 'Emotional playlist curator'],
    signatureEmoji: '📸',
    stats: {
      label: 'Gigabytes of Raw Footage',
      value: '286 GB'
    },
    accentColor: '#D6B56D'
  },
  {
    id: 'friend_6',
    name: 'Maya Joshi',
    nickname: 'Mayu / Samosa Queen',
    avatarUrl: 'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?q=80&w=800&auto=format&fit=crop',
    funnyTitle: 'Food Department & Canteen Warden',
    quote: '"I’m not paying 80 bucks for cold coffee, let’s go to Ramesh Anna."',
    description: 'Broke all canteen credit limits, knows the exact discount coupons for midnight food apps, and gave the best hugs when exams went terribly.',
    traits: ['Always knows what’s for lunch', 'Shared 1 plate Maggi 6 ways', 'Bargained with college fest vendors', 'Best laugh in campus'],
    signatureEmoji: '🍕',
    stats: {
      label: 'Canteen Kadak Chai Consumed',
      value: '840 Cups'
    },
    accentColor: '#D98F8F'
  }
];

export const INITIAL_MEMORIES: Memory[] = [
  // 2024 - WE MET
  {
    id: 'mem_2024_01',
    title: 'Orientation Day & The Awkward First Chai',
    caption: 'Day 1 in college. Six complete strangers who happened to sit in the same corner row because we were all terrified. Ananya offered Parle-G biscuits, and the universe did the rest.',
    handwrittenNote: 'None of us knew we’d be family 3 years later 😭',
    date: '2024-08-12',
    year: 2024,
    location: 'Campus Lawn & Old Canteen',
    locationId: 'loc_canteen',
    category: 'college',
    mediaType: 'photo',
    mediaUrl: 'https://images.unsplash.com/photo-1529156069898-49953e39b3ac?q=80&w=1200&auto=format&fit=crop',
    aspectRatio: 'landscape',
    friendsInvolved: ['friend_1', 'friend_2', 'friend_3', 'friend_4', 'friend_5', 'friend_6'],
    tags: ['Day One', 'Orientation', 'First Chai', 'Awkward Phase'],
    featuredInReel: true,
    likes: 38
  },
  {
    id: 'mem_2024_02',
    title: 'Room 404 — The Midnight Bunk Jam',
    caption: 'When Kabir brought a guitar with 5 strings, Aarav used a stainless steel bucket as a bongo, and we sang old Bollywood songs until the warden knocked with a torch at 3 AM.',
    handwrittenNote: 'Warden uncle almost seized the guitar 💀',
    date: '2024-09-28',
    year: 2024,
    location: 'Hostel Block B, Room 404',
    locationId: 'loc_hostel',
    category: 'chaos',
    mediaType: 'photo',
    mediaUrl: 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?q=80&w=1200&auto=format&fit=crop',
    aspectRatio: 'portrait',
    friendsInvolved: ['friend_1', 'friend_2', 'friend_3'],
    tags: ['Hostel Life', 'Jam Session', 'Warden Raid', '2024'],
    featuredInReel: true,
    likes: 45
  },
  {
    id: 'mem_2024_03',
    title: 'First Semester Midterm Survival Panic',
    caption: 'One night before Data Structures exam. Zero syllabus covered. Maya ordered 6 plates of cold Maggi at 2:30 AM while Rohan was memorizing binary trees backwards.',
    handwrittenNote: 'All 6 of us passed by 2 marks exact 😂',
    date: '2024-11-15',
    year: 2024,
    location: 'Central Library Stairs',
    locationId: 'loc_library',
    category: 'exam',
    mediaType: 'photo',
    mediaUrl: 'https://images.unsplash.com/photo-1434030216411-0b793f4b4173?q=80&w=1200&auto=format&fit=crop',
    aspectRatio: 'square',
    friendsInvolved: ['friend_1', 'friend_2', 'friend_3', 'friend_4', 'friend_5', 'friend_6'],
    tags: ['All Nighter', 'Exams', 'Survival Mode', 'Panic'],
    featuredInReel: false,
    likes: 29
  },
  {
    id: 'mem_2024_04',
    title: 'That Rainy Day Football in Mud',
    caption: 'Sudden cloudburst during break. Instead of sheltering in class, someone kicked an empty bottle, which turned into an intense 6-a-side muddy soccer match in fresh formals.',
    handwrittenNote: 'Clothes were permanently brown after this',
    date: '2024-07-24',
    year: 2024,
    location: 'Main Sports Ground',
    locationId: 'loc_ground',
    category: 'chaos',
    mediaType: 'photo',
    mediaUrl: 'https://images.unsplash.com/photo-1517649763962-0c623266ddc0?q=80&w=1200&auto=format&fit=crop',
    aspectRatio: 'landscape',
    friendsInvolved: ['friend_1', 'friend_2', 'friend_3', 'friend_6'],
    tags: ['Monsoon', 'Rain Match', 'Muddy Formals', 'Core Memory'],
    featuredInReel: true,
    likes: 52
  },
  {
    id: 'mem_2024_05',
    title: 'Maya’s 20th Birthday Surprise in Canteen Backdoor',
    caption: 'We hid a chocolate pastry under a cardboard box behind the chemistry lab because candles were banned on campus. We sang in whispers.',
    handwrittenNote: 'Best 100-rupee cake ever eaten ❤️',
    date: '2024-10-04',
    year: 2024,
    location: 'Chemistry Lab Backyard',
    locationId: 'loc_canteen',
    category: 'birthday',
    mediaType: 'photo',
    mediaUrl: 'https://images.unsplash.com/photo-1464349095431-e9a21285b5f3?q=80&w=1200&auto=format&fit=crop',
    aspectRatio: 'landscape',
    friendsInvolved: ['friend_4', 'friend_5', 'friend_6'],
    tags: ['Birthday', 'Surprise', 'Canteen', 'Cake Smear'],
    featuredInReel: false,
    likes: 41
  },

  // 2025 - WE BECAME FRIENDS
  {
    id: 'mem_2025_01',
    title: 'The Unplanned Sunrise Hill Roadtrip',
    caption: 'Started as a 12:30 AM chai run, ended up 120 km away on top of Whispering Ridge at 5:45 AM shivering in hoodies, watching the fog roll over the valley.',
    handwrittenNote: 'Peak college memory. Nobody had sleep.',
    date: '2025-02-18',
    year: 2025,
    location: 'Whispering Ridge Peak',
    locationId: 'loc_ridge',
    category: 'trip',
    mediaType: 'photo',
    mediaUrl: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?q=80&w=1200&auto=format&fit=crop',
    aspectRatio: 'wide',
    friendsInvolved: ['friend_1', 'friend_2', 'friend_3', 'friend_4', 'friend_5', 'friend_6'],
    tags: ['Roadtrip', 'Sunrise', 'Fog', 'Core Group'],
    featuredInReel: true,
    likes: 67
  },
  {
    id: 'mem_2025_02',
    title: 'College Fest Flashmob & Backstage Chaos',
    caption: 'Tara dragged all of us into the annual fest dance crew. Aarav had two left feet, Kabir forgot his shoes, but we somehow won 2nd place and celebrated with 24 ice lollies.',
    handwrittenNote: 'Aarav’s hook-step will haunt us forever 🕺',
    date: '2025-03-22',
    year: 2025,
    location: 'Open Air Amphitheatre',
    locationId: 'loc_oat',
    category: 'festival',
    mediaType: 'video',
    mediaUrl: 'https://assets.mixkit.co/videos/preview/mixkit-young-friends-dancing-at-a-party-40455-large.mp4',
    videoDuration: '0:42',
    aspectRatio: 'landscape',
    friendsInvolved: ['friend_1', 'friend_2', 'friend_3', 'friend_4', 'friend_5', 'friend_6'],
    tags: ['Fest', 'Dance', 'Backstage', 'Trophy'],
    featuredInReel: true,
    likes: 89
  },
  {
    id: 'mem_2025_03',
    title: 'The Great Ramesh Anna Dosa Marathon',
    caption: 'Set a new gang record of eating 18 butter roast dosas in one sitting after submitting the 4th semester mini-project. Ramesh Anna gave us free filter coffee in shock.',
    handwrittenNote: 'Food coma lasted until next semester 🥞',
    date: '2025-04-19',
    year: 2025,
    location: 'Ramesh Anna Tiffin Stall',
    locationId: 'loc_canteen',
    category: 'food',
    mediaType: 'photo',
    mediaUrl: 'https://images.unsplash.com/photo-1589301760014-d929f3979dbc?q=80&w=1200&auto=format&fit=crop',
    aspectRatio: 'square',
    friendsInvolved: ['friend_1', 'friend_2', 'friend_6'],
    tags: ['Dosa', 'Food Feast', 'Mini Project', 'Legendary'],
    featuredInReel: false,
    likes: 33
  },
  {
    id: 'mem_2025_04',
    title: 'Diwali Hostel Lights & Rooftop Sparklers',
    caption: 'Could not go home for Diwali because of lab externals. We bought 500 sparklers, lit diyas on the hostel terrace parapet, and made homemade kheer on an electric kettle.',
    handwrittenNote: 'Felt like home away from home 🪔',
    date: '2025-10-31',
    year: 2025,
    location: 'Hostel Rooftop Terrace',
    locationId: 'loc_hostel',
    category: 'festival',
    mediaType: 'photo',
    mediaUrl: 'https://images.unsplash.com/photo-1514565131-fce0801e5785?q=80&w=1200&auto=format&fit=crop',
    aspectRatio: 'portrait',
    friendsInvolved: ['friend_1', 'friend_2', 'friend_3', 'friend_4', 'friend_5', 'friend_6'],
    tags: ['Diwali', 'Sparklers', 'Rooftop', 'Family'],
    featuredInReel: true,
    likes: 74
  },
  {
    id: 'mem_2025_05',
    title: 'Kabir’s 21st Birthday Pond Jump',
    caption: 'Traditional 12:00 AM birthday bumps at the botanical garden pond. Kabir tried to run but Rohan and Aarav tackled him straight into the fountain lilies.',
    handwrittenNote: 'Legend has it Kabir’s phone still has algae in it',
    date: '2025-08-09',
    year: 2025,
    location: 'Botanical Garden Pond',
    locationId: 'loc_garden',
    category: 'birthday',
    mediaType: 'video',
    mediaUrl: 'https://assets.mixkit.co/videos/preview/mixkit-friends-celebrating-with-confetti-and-sparklers-41712-large.mp4',
    videoDuration: '0:35',
    aspectRatio: 'landscape',
    friendsInvolved: ['friend_1', 'friend_2', 'friend_3', 'friend_5'],
    tags: ['Birthday Bumps', 'Fountain Jump', 'Kabir 21', 'Chaos'],
    featuredInReel: true,
    likes: 95
  },
  {
    id: 'mem_2025_06',
    title: 'Secret Late-Night Library Terrace Talks',
    caption: 'Sneaked onto the locked 4th floor terrace during study break. Talked about life, who we want to be, career anxieties, and promised we’d always stay in touch no matter where we end up.',
    handwrittenNote: 'The exact night our bond became unbreakable 🫶🏻',
    date: '2025-11-20',
    year: 2025,
    location: 'Central Library Terrace',
    locationId: 'loc_library',
    category: 'college',
    mediaType: 'photo',
    mediaUrl: 'https://images.unsplash.com/photo-1519741497674-611481863552?q=80&w=1200&auto=format&fit=crop',
    aspectRatio: 'landscape',
    friendsInvolved: ['friend_1', 'friend_4', 'friend_5'],
    tags: ['Deep Talks', 'Library Terrace', 'Future Dreams', '2025'],
    featuredInReel: false,
    likes: 58
  },

  // 2026 - WE BECAME US
  {
    id: 'mem_2026_01',
    title: 'The Goa Graduation Trip — Sunset on the Rocks',
    caption: 'Our final semester ritual trip. 5 days of zero alarms, rented scooters with squeaky brakes, sea breeze in our hair, and sitting silently watching the Arabian sun melt into orange waves.',
    handwrittenNote: 'We wished time would literally stop here 🌅',
    date: '2026-03-14',
    year: 2026,
    location: 'Vagator Cliff Edge, Goa',
    locationId: 'loc_trip',
    category: 'trip',
    mediaType: 'photo',
    mediaUrl: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=1200&auto=format&fit=crop',
    aspectRatio: 'wide',
    friendsInvolved: ['friend_1', 'friend_2', 'friend_3', 'friend_4', 'friend_5', 'friend_6'],
    tags: ['Goa', 'Grad Trip', 'Sunset', 'Brothers & Sisters'],
    featuredInReel: true,
    likes: 112
  },
  {
    id: 'mem_2026_02',
    title: 'Placement Day Tears & Group Hug in Corridor',
    caption: '4:15 PM when the last of the six (Rohan!) got his offer letter. All six of us collapsed into a crying, screaming pile right outside the placement cell. Even the Dean smiled.',
    handwrittenNote: 'We did it together. Every single one of us.',
    date: '2026-02-04',
    year: 2026,
    location: 'Placement Cell Corridor',
    locationId: 'loc_oat',
    category: 'college',
    mediaType: 'photo',
    mediaUrl: 'https://images.unsplash.com/photo-1523240795612-9a054b0db644?q=80&w=1200&auto=format&fit=crop',
    aspectRatio: 'landscape',
    friendsInvolved: ['friend_1', 'friend_2', 'friend_3', 'friend_4', 'friend_5', 'friend_6'],
    tags: ['Placed', 'Dream Jobs', 'Tears', 'Group Hug'],
    featuredInReel: true,
    likes: 130
  },
  {
    id: 'mem_2026_03',
    title: 'Signing Black Markers on Convocation Robes',
    caption: 'The final afternoon. Black graduation robes covered in handwritten messages, nicknames, inside jokes, and telephone numbers we already know by heart.',
    handwrittenNote: '"Don’t forget me when you become rich" — Kabir',
    date: '2026-05-18',
    year: 2026,
    location: 'Main Auditorium Quadrangle',
    locationId: 'loc_oat',
    category: 'graduation',
    mediaType: 'photo',
    mediaUrl: 'https://images.unsplash.com/photo-1525921429624-479b6a26d84d?q=80&w=1200&auto=format&fit=crop',
    aspectRatio: 'portrait',
    friendsInvolved: ['friend_1', 'friend_2', 'friend_3', 'friend_4', 'friend_5', 'friend_6'],
    tags: ['Graduation', 'Convocation', 'Robe Signatures', 'The End'],
    featuredInReel: true,
    likes: 148
  },
  {
    id: 'mem_2026_04',
    title: 'The Final Walk Down College Boulevard at 4 AM',
    caption: 'Empty campus. Streetlights casting long yellow shadows. Bags packed in our rooms. Six of us walking in silence, holding hands, listening to the crickets.',
    handwrittenNote: 'We were here. We really were here. 🤲🏻🫶🏻🙏🏻',
    date: '2026-05-20',
    year: 2026,
    location: 'Main Campus Gate Boulevard',
    locationId: 'loc_oat',
    category: 'graduation',
    mediaType: 'video',
    mediaUrl: 'https://assets.mixkit.co/videos/preview/mixkit-group-of-friends-walking-on-the-beach-at-sunset-40348-large.mp4',
    videoDuration: '0:58',
    aspectRatio: 'wide',
    friendsInvolved: ['friend_1', 'friend_2', 'friend_3', 'friend_4', 'friend_5', 'friend_6'],
    tags: ['Final Night', 'Farewell', 'Forever', 'We Were Here'],
    featuredInReel: true,
    likes: 165
  },
  {
    id: 'mem_2026_05',
    title: 'The Last Canteen Bill & Chai Toast',
    caption: 'Clinking cracked ceramic glasses filled with piping ginger chai one last time. Ramesh Anna refused to take our money for the first time in 3 years.',
    handwrittenNote: 'Ramesh Anna actually had tears in his eyes ☕',
    date: '2026-05-19',
    year: 2026,
    location: 'Ramesh Anna Canteen',
    locationId: 'loc_canteen',
    category: 'food',
    mediaType: 'photo',
    mediaUrl: 'https://images.unsplash.com/photo-1577968897966-3d4325b36b61?q=80&w=1200&auto=format&fit=crop',
    aspectRatio: 'landscape',
    friendsInvolved: ['friend_1', 'friend_2', 'friend_3', 'friend_4', 'friend_5', 'friend_6'],
    tags: ['Last Chai', 'Canteen', 'Goodbye', 'Ramesh Anna'],
    featuredInReel: false,
    likes: 88
  }
];

export const INITIAL_MESSAGES: GroupMessage[] = [
  {
    id: 'msg_1',
    senderId: 'friend_1',
    senderName: 'Aarav',
    timestamp: '08:42 AM',
    date: '2024-09-14',
    year: 2024,
    text: 'Guys I am 5 mins away please tell Sharma sir my laptop caught fire or something 😭',
    reaction: '💀 5'
  },
  {
    id: 'msg_2',
    senderId: 'friend_3',
    senderName: 'Rohan',
    timestamp: '08:43 AM',
    date: '2024-09-14',
    year: 2024,
    text: 'Sir already took attendance bro. You’re on 68%. Say bye bye to internals 🤡',
    reaction: '😂 4',
    replyTo: 'Guys I am 5 mins away...'
  },
  {
    id: 'msg_3',
    senderId: 'friend_4',
    senderName: 'Ananya',
    timestamp: '08:45 AM',
    date: '2024-09-14',
    year: 2024,
    text: 'I answered your roll call in a deep male voice. You owe me lunch at Canteen.',
    reaction: '❤️ 6'
  },
  {
    id: 'msg_4',
    senderId: 'friend_2',
    senderName: 'Kabir',
    timestamp: '01:14 AM',
    date: '2025-01-20',
    year: 2025,
    text: 'Nobody sleep. I have two bikes with full petrol and zero common sense. Who is coming to the ridge?',
    reaction: '🚀 5'
  },
  {
    id: 'msg_5',
    senderId: 'friend_6',
    senderName: 'Maya',
    timestamp: '01:16 AM',
    date: '2025-01-20',
    year: 2025,
    text: 'Only if we stop at the midnight paratha dhaba on the highway first.',
    reaction: '🍕 4'
  },
  {
    id: 'msg_6',
    senderId: 'friend_5',
    senderName: 'Tara',
    timestamp: '01:18 AM',
    date: '2025-01-20',
    year: 2025,
    text: 'Charging my camera batteries right now. Wait for me at gate 3!',
    reaction: '📸 5'
  },
  {
    id: 'msg_7',
    senderId: 'friend_4',
    senderName: 'Ananya',
    timestamp: '11:45 PM',
    date: '2025-11-12',
    year: 2025,
    text: 'Guys just checked. 182 days left until graduation. Why does my chest hurt.',
    reaction: '🥺 6',
    isStarred: true
  },
  {
    id: 'msg_8',
    senderId: 'friend_2',
    senderName: 'Kabir',
    timestamp: '11:47 PM',
    date: '2025-11-12',
    year: 2025,
    text: 'Don’t make me cry Anu I’m literally eating cereal.',
    reaction: '😭 5'
  },
  {
    id: 'msg_9',
    senderId: 'friend_1',
    senderName: 'Aarav',
    timestamp: '05:30 PM',
    date: '2026-05-20',
    year: 2026,
    text: 'Best three years of my life. I love you guys more than words can ever say. 🤲🏻 🫶🏻 🙏🏻',
    reaction: '❤️ 6',
    isStarred: true
  }
];

export const INITIAL_LETTERS: MemoryLetter[] = [
  {
    id: 'letter_1',
    authorId: 'friend_4',
    authorName: 'Ananya Roy',
    category: 'never_forget',
    title: 'The night we fixed the broken world with cheap chai',
    date: '2026-05-15',
    highlightPhrase: 'We were just kids pretending to be adults, but we built a home.',
    content: `To my five favorite humans:

When I arrived at college 3 years ago, I was terrified of being invisible. I didn't know anyone in this city, and everything felt too big and too fast.

Then came the four of you arguing over a 10-rupee coin at the canteen counter, and Tara snapping a photo of my panicked face. In that instant, you pulled me into your circle, and you never let go.

I will never forget our 3 AM terrace debriefs during exam weeks, the way Kabir always made us laugh even when we were failing, and the quiet comfort of just sitting together without saying a single word. You didn't just give me college memories; you gave me a version of myself that is brave, loved, and whole.

Wherever we go next, remember that we survived every storm together. 🤲🏻🫶🏻🙏🏻`
  },
  {
    id: 'letter_2',
    authorId: 'friend_2',
    authorName: 'Kabir Sharma',
    category: 'funniest',
    title: 'A formal apology for all the near-arrest situations',
    date: '2026-05-16',
    highlightPhrase: 'If being chaotic with you five is a crime, give me a life sentence.',
    content: `Brothers and sisters:

I want to officially apologize on paper for:
1. Convincing you that the warden's guard dog was vegetarian.
2. Sneaking us into the VIP lounge at fest using laminated bus passes.
3. The botanical garden fountain incident (though the lilies smelled nice).

In all seriousness, thank you for never saying "no" to my dumbest ideas. Thank you for packing extra blankets when I forgot mine on the ridge trek, and thank you for being the only five people on earth who understand my brain.

Promise me we will still do unplanned 2 AM road trips when we are 45 with mortgages and back pain.`
  },
  {
    id: 'letter_3',
    authorId: 'friend_5',
    authorName: 'Tara Sen',
    category: 'will_miss',
    title: 'Looking through the viewfinder at our youth',
    date: '2026-05-17',
    highlightPhrase: 'Every photo in this archive is proof that pure happiness existed.',
    content: `You used to get so annoyed when I'd hold up my lens while you were half-asleep or covered in birthday cake. But now, as I scroll through these thousands of frames, I see our entire youth frozen in gold light.

I will miss the sound of Aarav running up the hostel stairs 2 minutes before lecture. I will miss Maya sharing her lunchbox before anyone even asked. I will miss Rohan's calm voice when we thought our projects were doomed.

We grew up together in these halls. We were here. And this website will hold our laughter long after our hair turns gray.`
  },
  {
    id: 'letter_4',
    authorId: 'friend_1',
    authorName: 'Aarav Mehta',
    category: 'message_to_five',
    title: 'To the only family that chose me back',
    date: '2026-05-18',
    highlightPhrase: 'Distance is just geography; 🤲🏻🫶🏻🙏🏻 is forever.',
    content: `I’m not good with emotional speeches, so I'll keep it short:

Before meeting you guys, I was always rushing somewhere. With you, I learned how to sit still and savor the moment. 

Thank you for waking me up for every exam. Thank you for buying me chai when I was broke. Thank you for never judging me when I messed up.

In 5, 10, or 20 years, when one of you sends 🤲🏻🫶🏻🙏🏻 in the group, I will drop whatever I am doing and be there. Forever your late friend.`
  }
];

export const INITIAL_LOCATIONS: LocationSpot[] = [
  {
    id: 'loc_canteen',
    name: 'Old College Canteen & Ramesh Anna Stall',
    area: 'Campus Central Quad',
    description: 'The sacred ground where 90% of our life decisions, relationship crises, and samosa debts were born.',
    category: 'Food & Hangout',
    coords: { x: 38, y: 52 },
    memoryCount: 14,
    thumbnail: 'https://images.unsplash.com/photo-1589301760014-d929f3979dbc?q=80&w=600&auto=format&fit=crop'
  },
  {
    id: 'loc_hostel',
    name: 'Hostel Block B — Room 404 & Rooftop',
    area: 'Residential Zone',
    description: 'The unofficial command center. 3 AM jam sessions, electric kettle cooking, and terrace sparklers under the stars.',
    category: 'Living & Midnight Jam',
    coords: { x: 22, y: 28 },
    memoryCount: 22,
    thumbnail: 'https://images.unsplash.com/photo-1514565131-fce0801e5785?q=80&w=600&auto=format&fit=crop'
  },
  {
    id: 'loc_library',
    name: 'Central Library Stairs & 4th Floor Terrace',
    area: 'Academic North',
    description: 'Supposedly for studying; actually where we had our deepest 2 AM life conversations and panic revisions.',
    category: 'Academics & Deep Talks',
    coords: { x: 65, y: 35 },
    memoryCount: 11,
    thumbnail: 'https://images.unsplash.com/photo-1519741497674-611481863552?q=80&w=600&auto=format&fit=crop'
  },
  {
    id: 'loc_oat',
    name: 'Open Air Amphitheatre & Convocation Lawn',
    area: 'Cultural Arena',
    description: 'Where we danced in the annual fest, celebrated placement results, and wore our black graduation gowns with signatures.',
    category: 'Festivals & Graduation',
    coords: { x: 74, y: 68 },
    memoryCount: 18,
    thumbnail: 'https://images.unsplash.com/photo-1525921429624-479b6a26d84d?q=80&w=600&auto=format&fit=crop'
  },
  {
    id: 'loc_ridge',
    name: 'Whispering Ridge Valley Viewpoint',
    area: '120 km Highway Escape',
    description: 'The destination of our chaotic 1 AM roadtrips. Cold morning fog, hot highway chai, and pure freedom.',
    category: 'Trips & Escapes',
    coords: { x: 88, y: 18 },
    memoryCount: 9,
    thumbnail: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?q=80&w=600&auto=format&fit=crop'
  },
  {
    id: 'loc_garden',
    name: 'Botanical Garden Pond & Pine Woods',
    area: 'South Campus Green',
    description: 'The venue for ritual midnight birthday splashes, quiet reading, and Tara’s endless golden hour photo shoots.',
    category: 'Nature & Birthdays',
    coords: { x: 45, y: 82 },
    memoryCount: 8,
    thumbnail: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?q=80&w=600&auto=format&fit=crop'
  }
];

export const initialFriends = INITIAL_FRIENDS;
export const initialMemories = INITIAL_MEMORIES;
export const initialMessages = INITIAL_MESSAGES;
export const initialLetters = INITIAL_LETTERS;
export const campusLocations = INITIAL_LOCATIONS;

