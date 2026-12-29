/**
 * ============================================================================
 *  EASY EDIT ZONE — PHOTOS, MUSIC, NAMES & MESSAGE
 *  Change any filename below to swap photos or add your own birthday song!
 * ============================================================================
 *
 *  MUSIC FILE:
 *  Put your own MP3 inside `public/assets/music/` (for example:
 *  `public/assets/music/birthday-song.mp3`) and set MUSIC_FILE below to
 *  `"./assets/music/birthday-song.mp3"`.
 *  While MUSIC_FILE is empty (""), the website plays a gentle built-in
 *  "Happy Birthday" music-box melody automatically!
 *
 *  PHOTO FILES (all saved in `public/assets/aistudio/`):
 *    1. ./assets/aistudio/Snapchat-1560963461_b44cb4d2.jpg
 *    2. ./assets/aistudio/IMG-20260418-WA0015_2_dfa48210.jpg
 *    3. ./assets/aistudio/Snapchat-3996119_37f8319f.jpg
 *    4. ./assets/aistudio/Snapchat-1378996177_4b0d571b.jpg
 *    5. ./assets/aistudio/Snapchat-1757046277_4965ab54.jpg
 *    6. ./assets/aistudio/IMG_20261229_160341_d462115b.jpg
 *    7. ./assets/aistudio/1771854762011_968bdf74.png
 *    8. ./assets/aistudio/IMG20260330094348_4d41148a.jpg
 */

export const RECIPIENT_NAME = 'Anushka';
export const SENDER_NAME = 'Devid';

// Optional custom MP3 path, e.g. "./assets/music/birthday-song.mp3"
// Leave as "" to use the built-in soft music-box "Happy Birthday" melody.
export const MUSIC_FILE = '';

export interface MemoryPhoto {
  id: string;
  src: string;
  alt: string;
  caption: string;
  dateNote: string;
  tilt: number;
  objectPosition?: string;
  zoom?: number;
}

export const MEMORY_PHOTOS: MemoryPhoto[] = [
  {
    id: 'mem-1',
    src: './assets/aistudio/Snapchat-1560963461_b44cb4d2.jpg',
    alt: 'Anushka and Devid sharing ice cream cones indoors',
    caption: 'Ice cream dates & the happiest smiles',
    dateNote: 'Sweetest moment',
    tilt: -2.2,
    objectPosition: 'center 25%',
  },
  {
    id: 'mem-2',
    src: './assets/aistudio/IMG-20260418-WA0015_2_dfa48210.jpg',
    alt: 'A white and yellow plumeria flower held in hand',
    caption: 'Soft as a little flower, bright as sunshine',
    dateNote: 'For my Queen',
    tilt: 1.8,
    objectPosition: 'center center',
  },
  {
    id: 'mem-3',
    src: './assets/aistudio/Snapchat-3996119_37f8319f.jpg',
    alt: 'Black and white selfie of Anushka and Devid with tiny pink hearts',
    caption: 'Black & white photo, colourful memories',
    dateNote: 'Always my favourite',
    tilt: -1.4,
    objectPosition: 'center 22%',
  },
  {
    id: 'mem-4',
    src: './assets/aistudio/Snapchat-1378996177_4b0d571b.jpg',
    alt: 'Outdoor selfie of Anushka and Devid in uniform with sunglasses and ice cream',
    caption: 'College days, shades & tiny ice cream cones',
    dateNote: 'Zero boring days',
    tilt: 2.3,
    objectPosition: 'center 20%',
  },
  {
    id: 'mem-5',
    src: './assets/aistudio/Snapchat-1757046277_4965ab54.jpg',
    alt: 'Sunny roadside selfie in blue outfits holding two small cones',
    caption: 'Two cones, one big laugh on the roadside',
    dateNote: 'Matching blues',
    tilt: -2.0,
    objectPosition: 'center 20%',
  },
  {
    id: 'mem-6',
    src: './assets/aistudio/IMG_20261229_160341_d462115b.jpg',
    alt: 'Festive portrait of Devid in plaid shirt and Anushka in bright green ethnic dress',
    caption: 'Festive vibes & that glowing smile',
    dateNote: 'Traditional day',
    tilt: 1.6,
    objectPosition: 'center 24%',
    zoom: 1.24,
  },
  {
    id: 'mem-7',
    src: './assets/aistudio/1771854762011_968bdf74.png',
    alt: 'Dreamy portrait of Devid in black and Anushka in burgundy dress before curtains',
    caption: 'Straight out of a dream together',
    dateNote: 'All dressed up',
    tilt: -1.7,
    objectPosition: 'center 22%',
  },
  {
    id: 'mem-8',
    src: './assets/aistudio/IMG20260330094348_4d41148a.jpg',
    alt: 'Vibrant pink rose blooming in a sunlit garden',
    caption: 'Just a little rose for my forever rose',
    dateNote: 'Keep blooming',
    tilt: 2.1,
    objectPosition: 'center center',
  },
];

export interface NicknameCard {
  id: string;
  title: string;
  subtitle: string;
  backText: string;
  emoji: string;
  tone: 'pink' | 'lavender' | 'gold';
  icon: 'heart' | 'sparkle' | 'cloud' | 'star' | 'flower' | 'crown';
}

export const NICKNAME_CARDS: NicknameCard[] = [
  {
    id: 'best-friend',
    title: 'Best friend',
    subtitle: 'Mera sabse pakka dost',
    backText: 'my forever person',
    emoji: '🫂',
    tone: 'lavender',
    icon: 'heart',
  },
  {
    id: 'cutie',
    title: 'Cutie',
    subtitle: 'Smile overload',
    backText: 'my soft spot',
    emoji: '🥰',
    tone: 'pink',
    icon: 'sparkle',
  },
  {
    id: 'bachha',
    title: 'Bachha',
    subtitle: 'Forever sweet',
    backText: 'my little chaos',
    emoji: '🥺',
    tone: 'gold',
    icon: 'cloud',
  },
  {
    id: 'babu',
    title: 'Babu',
    subtitle: 'My safe place',
    backText: 'my comfort zone',
    emoji: '❤️',
    tone: 'pink',
    icon: 'star',
  },
  {
    id: 'gudda',
    title: 'Gudda',
    subtitle: 'Softest heart',
    backText: 'my favourite human',
    emoji: '🧸',
    tone: 'lavender',
    icon: 'flower',
  },
  {
    id: 'chhota-don',
    title: 'Chhota Don',
    subtitle: 'Full boss energy',
    backText: 'tinny boss energy',
    emoji: '😎',
    tone: 'gold',
    icon: 'crown',
  },
];

// Exact message from Devid — kept verbatim character-for-character.
export const BIRTHDAY_MESSAGE = `Har baar ki trh mera birthday wish thoda different rhta hai. Is baar socha emotional nahi karunga. Pichhli baar yaad hai na, meri aankhon se literally aansu nikale the. But don't worry, is baar aisa kuch nahi hone wala. 😂❤️

Hame saath me zyada time spend karna possible nahi ho pata, but jab bhi time milta hai, hum bahut enjoy karte hain,, pata hi nahi chalta kab waqt nikal jaata hai. Kabhi-kabhi lagta hai thoda aur time mil jaata to or bhi memories bana lete. But jo bhi moments hmne saath spend kiye hain, they're truly special to me, and I hope tumhare liye bhi utne hi special hain. ❤️🥰

I hope aage bhi hum aise hi countless memories banaye. Life mein chahe kitne bhi ups and downs aayein, bas itna yaad rakhna ki we'll always stand by each other. Achhe waqt mein saath celebrate karne ke liye aur bure waqt me ek dusre ka support banne ke liye. 🤞❣️

And Happy Birthday, Queen! 👑

You're my everything, like my best friend, cutie, bachha, babu, gudda, chhota don aur pata nahi kya-kya! 😂🥰😘

And once again, Happy Birthday! Keep growing, keep shining and keep achieving everything you dream of. I genuinely wish ki tum life mein bahut successful bano aur tumhari har wish poori ho.

Bas ese hi hasti rhna, khush rhna or apni life mein shine karte rhna. ❤️🫂
Lots of love from Devid....😎`;
