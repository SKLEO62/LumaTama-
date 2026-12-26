import React, { useState, useEffect, useRef } from 'react';
import {
  PawLogoIcon,
  CoinIcon,
  GemIcon,
  HeartIcon,
  DoubleHeartIcon,
  SparkleIcon,
  StarIcon,
  MoonIcon,
  SunIcon,
  SunsetIcon,
  DrumstickIcon,
  GamepadIcon,
  BathIcon,
  GiftIcon,
  CheckBadgeIcon,
  ChatBubbleIcon,
  CutleryIcon,
  SmileIcon,
  BoltIcon,
  DropIcon,
  BrainIcon,
  UsersIcon,
  EggIcon,
  TrophyIcon,
  MedalIcon,
  LockIcon,
  CheckCircleIcon,
  EmptyCircleIcon,
  MusicNoteIcon,
  MusicOffIcon,
  GeminiSparkIcon,
  SendIcon,
  SaveIcon,
  ResetIcon,
  CloseIcon,
  ButterflyIcon,
  StrawberryIcon,
  BowIcon,
  QuestionTileIcon,
  RhythmOrbIcon,
  FishingRodIcon,
  CactusIcon,
  CatFriendIcon,
  PandaFriendIcon,
  SettingsGearIcon,
  HomeRoomIcon,
  BookIcon,
  CartIcon,
  ArcadeBanner,
  RoomPreviewSvg,
  renderGoodIcon,
  CrownIcon,
  HaloIcon,
  GlassesIcon,
  BeanieIcon,
  HeadphonesIcon,
} from './components/LumiIcons';
import { LumiSprite } from './components/LumiSprite';
import { RoomCanvas, RoomId } from './components/RoomCanvas';

interface GameState {
  coins: number;
  gems: number;
  hunger: number;
  mood: number;
  energy: number;
  clean: number;
  health: number;
  bond: number;
  intellect: number;
  social: number;
  xp: number;
  level: number;
  stage: number;
  feed: number;
  plays: number;
  washed: number;
  day: number;
  items: string[];
  last: number;
  sleeping: boolean;
  records: { [key: string]: number };
  gamesPlayed: number;
  collectibles: string[];
  claimedQuests: number[];
  skin: string;
  skins: string[];
  accessory: string;
  accessories: string[];
  room: RoomId;
  aiMode: string;
}

const defaultState: GameState = {
  coins: 240,
  gems: 12,
  hunger: 72,
  mood: 94,
  energy: 68,
  clean: 88,
  health: 100,
  bond: 42,
  intellect: 18,
  social: 12,
  xp: 20,
  level: 2,
  stage: 0,
  feed: 0,
  plays: 0,
  washed: 0,
  day: 1,
  items: [],
  last: Date.now(),
  sleeping: false,
  records: { coin: 0, jump: 0, puzzle: 0, rhythm: 0, fishing: 0 },
  gamesPlayed: 0,
  collectibles: ['Лунная звезда'],
  claimedQuests: [],
  skin: 'default',
  skins: ['default'],
  accessory: 'none',
  accessories: ['none'],
  room: 'cyber',
  aiMode: 'auto',
};

const statMeta = [
  { key: 'hunger', label: 'Голод', color: '#ffb54d', Icon: CutleryIcon },
  { key: 'mood', label: 'Настроение', color: '#ef78d8', Icon: SmileIcon },
  { key: 'energy', label: 'Энергия', color: '#50dfff', Icon: BoltIcon },
  { key: 'clean', label: 'Чистота', color: '#4acbff', Icon: DropIcon },
  { key: 'health', label: 'Здоровье', color: '#62e69b', Icon: HeartIcon },
  { key: 'bond', label: 'Привязанность', color: '#f26ce5', Icon: DoubleHeartIcon },
  { key: 'intellect', label: 'Интеллект', color: '#aa7aff', Icon: BrainIcon },
  { key: 'social', label: 'Социализация', color: '#9e83ff', Icon: UsersIcon },
] as const;

interface GoodItem {
  id: string;
  name: string;
  price: number;
  stat: 'hunger' | 'mood' | 'energy' | 'clean' | 'health' | 'bond' | 'intellect' | 'social';
  amount: number;
  category: 'food' | 'toy' | 'care' | 'decor' | 'special';
  unlockAccessory?: string;
}

const goods: GoodItem[] = [
  { id: 'dryfood', name: 'Сухой корм', price: 50, stat: 'hunger', amount: 18, category: 'food' },
  { id: 'fish', name: 'Рыбка', price: 120, stat: 'hunger', amount: 30, category: 'food' },
  { id: 'sushi', name: 'Суши', price: 180, stat: 'hunger', amount: 38, category: 'food' },
  { id: 'milk', name: 'Молоко', price: 80, stat: 'mood', amount: 14, category: 'food' },
  { id: 'berries', name: 'Ягоды', price: 100, stat: 'health', amount: 12, category: 'food' },
  { id: 'premium', name: 'Премиум-корм', price: 240, stat: 'hunger', amount: 48, category: 'food' },
  { id: 'teddy', name: 'Мягкая игрушка', price: 150, stat: 'bond', amount: 10, category: 'toy' },
  { id: 'yoyo', name: 'Неон-йо-йо', price: 220, stat: 'mood', amount: 24, category: 'toy' },
  { id: 'shampoo', name: 'Шампунь', price: 90, stat: 'clean', amount: 28, category: 'care' },
  { id: 'bed', name: 'Лунная кровать', price: 350, stat: 'energy', amount: 20, category: 'decor' },
  { id: 'bow', name: 'Бантик', price: 220, stat: 'bond', amount: 18, category: 'special', unlockAccessory: 'bow' },
  { id: 'headphones', name: 'Наушники', price: 280, stat: 'mood', amount: 18, category: 'special' },
  { id: 'collar', name: 'Ошейник', price: 260, stat: 'bond', amount: 16, category: 'special' },
  { id: 'glasses', name: 'Неон-очки', price: 300, stat: 'intellect', amount: 15, category: 'special', unlockAccessory: 'glasses' },
  { id: 'beanie', name: 'Шапочка', price: 290, stat: 'mood', amount: 16, category: 'special', unlockAccessory: 'beanie' },
  { id: 'crown', name: 'Корона', price: 450, stat: 'bond', amount: 25, category: 'special', unlockAccessory: 'crown' },
];

const lumiSkins = [
  { id: 'default', name: 'Базовый', price: 0, frame: 0 },
  { id: 'moon', name: 'Лунная Люми', price: 160, frame: 4 },
  { id: 'rose', name: 'Розовый неон', price: 180, frame: 2 },
  { id: 'ice', name: 'Ледяная звезда', price: 220, frame: 0 },
  { id: 'violet', name: 'Аметист', price: 260, frame: 15 },
  { id: 'gold', name: 'Звёздная', price: 400, frame: 9 },
  { id: 'cyber', name: 'Кибер', price: 320, frame: 12 },
  { id: 'fire', name: 'Лисий огонь', price: 340, frame: 7 },
];

const accessoryItems = [
  { id: 'none', name: 'Без', price: 0 },
  { id: 'bow', name: 'Бантик', price: 180 },
  { id: 'glasses', name: 'Очки', price: 220 },
  { id: 'beanie', name: 'Шапочка', price: 240 },
  { id: 'crown', name: 'Корона', price: 360 },
  { id: 'halo', name: 'Нимб', price: 420 },
];

const roomOptions: Array<{ id: RoomId; name: string }> = [
  { id: 'cyber', name: 'Кибер-комната' },
  { id: 'sakura', name: 'Сакура' },
  { id: 'studio', name: 'Студия' },
  { id: 'balcony', name: 'Балкон' },
];

const emotionShowcase = [
  { label: 'Радость', frame: 2 },
  { label: 'Любовь', frame: 14 },
  { label: 'Удивление', frame: 12 },
  { label: 'Грусть', frame: 3 },
  { label: 'Сон', frame: 5 },
  { label: 'Еда', frame: 6 },
  { label: 'Игра', frame: 7 },
  { label: 'Болезнь', frame: 13 },
];

type PuzzleKind = 'moon' | 'gem' | 'butterfly' | 'strawberry' | 'star' | 'bow';
const puzzleIcons: PuzzleKind[] = ['moon', 'gem', 'butterfly', 'strawberry', 'star', 'bow'];

const renderPuzzleSymbol = (kind: PuzzleKind) => {
  switch (kind) {
    case 'moon': return <MoonIcon size={28} />;
    case 'gem': return <GemIcon size={28} />;
    case 'butterfly': return <ButterflyIcon size={28} />;
    case 'strawberry': return <StrawberryIcon size={28} />;
    case 'star': return <StarIcon size={28} />;
    case 'bow': return <BowIcon size={28} />;
  }
};

type RhythmColor = 'purple' | 'blue' | 'pink' | 'green';
const rhythmColors: RhythmColor[] = ['purple', 'blue', 'pink', 'green'];

const renderAccessoryIcon = (id: string, size = 32) => {
  switch (id) {
    case 'bow': return <BowIcon size={size} />;
    case 'glasses': return <GlassesIcon size={size} />;
    case 'beanie': return <BeanieIcon size={size} />;
    case 'crown': return <CrownIcon size={size} />;
    case 'halo': return <HaloIcon size={size} />;
    default: return <HeadphonesIcon size={size} />;
  }
};

const getTimePhase = () => {
  const hour = new Date().getHours();
  const timeStr = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  if (hour >= 6 && hour < 10) return { label: `УТРО · ${timeStr}`, Icon: SunsetIcon };
  if (hour >= 10 && hour < 17) return { label: `ДЕНЬ · ${timeStr}`, Icon: SunIcon };
  if (hour >= 17 && hour < 20) return { label: `ВЕЧЕР · ${timeStr}`, Icon: SunsetIcon };
  return { label: `НОЧЬ · ${timeStr}`, Icon: MoonIcon };
};

export default function App() {
  const [s, setS] = useState<GameState>(() => {
    try {
      const saved = localStorage.getItem('lumitama-save');
      if (saved) {
        const parsed = JSON.parse(saved);
        return {
          ...defaultState,
          ...parsed,
          records: { ...defaultState.records, ...(parsed.records || {}) },
          skins: Array.isArray(parsed.skins) ? parsed.skins : ['default'],
          accessories: Array.isArray(parsed.accessories) ? parsed.accessories : ['none'],
          accessory: parsed.accessory || 'none',
          room: (['cyber', 'sakura', 'studio', 'balcony'].includes(parsed.room) ? parsed.room : 'cyber') as RoomId,
        };
      }
    } catch (e) {
      console.error(e);
    }
    return defaultState;
  });

  const [activeTab, setActiveTab] = useState<string>('home');
  const [shopFilter, setShopFilter] = useState<string>('all');
  const [toastMsg, setToastMsg] = useState<string | null>(null);
  const [toastShow, setToastShow] = useState<boolean>(false);
  const [confirmReset, setConfirmReset] = useState<boolean>(false);
  const [timeInfo, setTimeInfo] = useState(() => getTimePhase());

  // Arcade state
  const [arcadeMode, setArcadeMode] = useState<'coin' | 'jump' | 'puzzle' | 'rhythm' | 'fishing' | null>(null);
  const [arcadeScore, setArcadeScore] = useState<number>(0);
  const [arcadeTime, setArcadeTime] = useState<number>(20);
  const [arcadeDone, setArcadeDone] = useState<boolean>(false);
  const [arcadeStep, setArcadeStep] = useState<number>(0);
  const [puzzleCards, setPuzzleCards] = useState<(PuzzleKind | null)[]>([]);
  const [puzzleSelected, setPuzzleSelected] = useState<number[]>([]);
  const [seqInput, setSeqInput] = useState<RhythmColor[]>([]);
  const [sequence, setSequence] = useState<RhythmColor[]>([]);
  const [fishHint, setFishHint] = useState<string>('Закинь удочку и следи за поплавком.');
  const [fishBite, setFishBite] = useState<boolean>(false);

  // Audio
  const [musicOn, setMusicOn] = useState<boolean>(() => localStorage.getItem('lt-music') !== 'off');
  const [sfxOn, setSfxOn] = useState<boolean>(() => localStorage.getItem('lt-sfx') !== 'off');
  const [geminiKey, setGeminiKey] = useState<string>(() => localStorage.getItem('lumitama-gemini-key') || '');
  const [aiStatus, setAiStatus] = useState<string>('Офлайн-питомец');

  // Chat log
  const [chatMessages, setChatMessages] = useState<Array<{ sender: 'me' | 'lumi'; text: string }>>([
    { sender: 'lumi', text: 'Привет! Я Люми! Давай дружить? Расскажи, как прошёл твой день!' },
  ]);
  const [chatInputText, setChatInputText] = useState<string>('');
  const chatLogRef = useRef<HTMLDivElement | null>(null);

  // Shared refs for live RoomCanvas animation
  const petPoseRef = useRef<number>(0);
  const poseUntilRef = useRef<number>(0);
  const audioCtxRef = useRef<AudioContext | null>(null);
  const musicTimerRef = useRef<number | null>(null);
  const musicStepRef = useRef<number>(0);
  const toastTimerRef = useRef<number | null>(null);
  const fishTimerRef = useRef<number | null>(null);
  const puzzleTimerRef = useRef<number | null>(null);
  const arcadeScoreRef = useRef<number>(0);
  const arcadeDoneRef = useRef<boolean>(false);

  const clamp = (v: number) => Math.max(0, Math.min(100, v));

  const toast = (msg: string) => {
    setToastMsg(msg);
    setToastShow(true);
    if (toastTimerRef.current) window.clearTimeout(toastTimerRef.current);
    toastTimerRef.current = window.setTimeout(() => setToastShow(false), 1900);
  };

  const saveState = (newState: GameState) => {
    newState.last = Date.now();
    setS(newState);
    localStorage.setItem('lumitama-save', JSON.stringify(newState));
  };

  // Clock refresh
  useEffect(() => {
    const id = window.setInterval(() => setTimeInfo(getTimePhase()), 30000);
    return () => window.clearInterval(id);
  }, []);

  // Stat decay timer
  useEffect(() => {
    const timer = window.setInterval(() => {
      setS(prev => {
        const next = {
          ...prev,
          hunger: clamp(prev.hunger - 0.7),
          energy: clamp(prev.energy - (prev.sleeping ? -0.4 : 0.35)),
          clean: clamp(prev.clean - 0.18),
          mood: clamp(prev.mood - (prev.hunger < 20 ? 0.6 : 0.08)),
        };
        localStorage.setItem('lumitama-save', JSON.stringify(next));
        return next;
      });
    }, 15000);
    return () => window.clearInterval(timer);
  }, []);

  // Scroll chat on new messages
  useEffect(() => {
    if (chatLogRef.current) {
      chatLogRef.current.scrollTop = chatLogRef.current.scrollHeight;
    }
  }, [chatMessages]);

  // Audio helpers
  const ensureAudio = () => {
    if (!audioCtxRef.current) {
      const AC = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (AC) audioCtxRef.current = new AC();
    }
    if (audioCtxRef.current && audioCtxRef.current.state === 'suspended') {
      audioCtxRef.current.resume().catch(() => {});
    }
    return audioCtxRef.current;
  };

  const tone = (freq: number, duration = 0.12, wave: OscillatorType = 'sine', volume = 0.035, delay = 0) => {
    const ac = ensureAudio();
    if (!ac) return;
    try {
      const o = ac.createOscillator();
      const g = ac.createGain();
      o.type = wave;
      o.frequency.setValueAtTime(freq, ac.currentTime + delay);
      g.gain.setValueAtTime(0.0001, ac.currentTime + delay);
      g.gain.exponentialRampToValueAtTime(volume, ac.currentTime + delay + 0.015);
      g.gain.exponentialRampToValueAtTime(0.0001, ac.currentTime + delay + duration);
      o.connect(g);
      g.connect(ac.destination);
      o.start(ac.currentTime + delay);
      o.stop(ac.currentTime + delay + duration + 0.03);
    } catch {
      // ignore audio errors
    }
  };

  const playSfx = (kind = 'tap') => {
    if (!sfxOn) return;
    const sets: Record<string, [number, number, OscillatorType, number, number?][]> = {
      tap: [[660, 0.055, 'square', 0.018, 0]],
      eat: [[440, 0.08, 'sine', 0.04, 0], [660, 0.1, 'sine', 0.035, 0.09], [880, 0.12, 'sine', 0.03, 0.19]],
      happy: [[523, 0.1, 'triangle', 0.04, 0], [659, 0.1, 'triangle', 0.04, 0.1], [784, 0.16, 'triangle', 0.04, 0.2]],
      sparkle: [[880, 0.1, 'sine', 0.03, 0], [1175, 0.12, 'sine', 0.03, 0.08], [1568, 0.18, 'sine', 0.025, 0.16]],
      sleep: [[440, 0.18, 'sine', 0.025, 0], [330, 0.22, 'sine', 0.02, 0.16]],
      pet: [[660, 0.08, 'sine', 0.025, 0], [880, 0.13, 'sine', 0.025, 0.08]],
      coin: [[988, 0.07, 'square', 0.025, 0], [1318, 0.12, 'square', 0.02, 0.07]],
    };
    (sets[kind] || sets.tap).forEach(([f, dur, wv, vol, del]) => tone(f, dur, wv, vol, del || 0));
  };

  const melody = [523, 659, 784, 659, 587, 698, 880, 698, 523, 659, 784, 1046, 880, 784, 659, 587];

  const startMusic = () => {
    if (!musicOn || musicTimerRef.current) return;
    ensureAudio();
    musicTimerRef.current = window.setInterval(() => {
      tone(melody[musicStepRef.current % melody.length], 0.24, 'triangle', 0.012);
      if (musicStepRef.current % 4 === 0) tone(melody[musicStepRef.current % melody.length] / 2, 0.3, 'sine', 0.009);
      musicStepRef.current++;
    }, 340);
  };

  const stopMusic = () => {
    if (musicTimerRef.current) {
      window.clearInterval(musicTimerRef.current);
      musicTimerRef.current = null;
    }
  };

  useEffect(() => {
    const onFirstPointer = () => {
      if (musicOn) startMusic();
    };
    document.addEventListener('pointerdown', onFirstPointer, { once: true });
    return () => {
      document.removeEventListener('pointerdown', onFirstPointer);
      stopMusic();
      if (toastTimerRef.current) window.clearTimeout(toastTimerRef.current);
      if (fishTimerRef.current) window.clearTimeout(fishTimerRef.current);
      if (puzzleTimerRef.current) window.clearTimeout(puzzleTimerRef.current);
    };
  }, []);

  const toggleMusic = () => {
    const next = !musicOn;
    setMusicOn(next);
    localStorage.setItem('lt-music', next ? 'on' : 'off');
    if (next) startMusic();
    else stopMusic();
    playSfx('tap');
  };

  const toggleSfx = () => {
    const next = !sfxOn;
    setSfxOn(next);
    localStorage.setItem('lt-sfx', next ? 'on' : 'off');
    if (next) playSfx('happy');
  };

  const setPetPose = (poseIndex: number, ms = 2200) => {
    petPoseRef.current = poseIndex;
    poseUntilRef.current = Date.now() + ms;
  };

  const act = (actionType: 'feed' | 'play' | 'wash' | 'sleep' | 'pet') => {
    playSfx(
      actionType === 'feed' ? 'eat' :
      actionType === 'play' ? 'happy' :
      actionType === 'wash' ? 'sparkle' :
      actionType === 'sleep' ? 'sleep' : 'pet'
    );

    const next = { ...s };
    if (actionType === 'feed') {
      if (next.coins < 50) return toast('Нужно 50 монет на корм');
      next.sleeping = false;
      next.coins -= 50;
      next.hunger = clamp(next.hunger + 25);
      next.mood = clamp(next.mood + 4);
      next.feed++;
      next.xp += 5;
      setPetPose(6, 2600); // eating from purple paw bowl
      toast('Ням-ням! Люми довольна');
    } else if (actionType === 'play') {
      if (next.energy < 12) return toast('Люми устала. Пусть отдохнёт');
      next.sleeping = false;
      next.energy -= 12;
      next.mood = clamp(next.mood + 14);
      next.bond = clamp(next.bond + 4);
      next.intellect = clamp(next.intellect + 1);
      next.plays++;
      next.xp += 8;
      setPetPose(7, 2600); // playing with neon ball
      toast('Люми весело играет!');
    } else if (actionType === 'wash') {
      next.sleeping = false;
      next.clean = clamp(next.clean + 35);
      next.health = clamp(next.health + 5);
      next.mood = clamp(next.mood + 3);
      next.washed++;
      next.xp += 4;
      setPetPose(8, 2600); // washing with bubbles
      toast('Люми сияет чистотой');
    } else if (actionType === 'sleep') {
      next.energy = clamp(next.energy + 28);
      next.health = clamp(next.health + 4);
      next.sleeping = !next.sleeping;
      setPetPose(next.sleeping ? 5 : 15, 2200);
      toast(next.sleeping ? 'Спокойной ночи, Люми' : 'Люми проснулась!');
    } else if (actionType === 'pet') {
      next.sleeping = false;
      next.bond = clamp(next.bond + 5);
      next.mood = clamp(next.mood + 6);
      setPetPose(14, 2400); // love pose with pink hearts
      toast('Мурр... Люми любит внимание');
    }

    if (next.xp >= 100) {
      next.xp -= 100;
      next.level++;
      next.coins += 50;
      setPetPose(9, 2500);
      toast('Новый уровень! +50 монет');
    }
    saveState(next);
  };

  const cycleRoom = () => {
    const idx = roomOptions.findIndex(r => r.id === s.room);
    const nextRoom = roomOptions[(idx + 1) % roomOptions.length].id;
    const next = { ...s, room: nextRoom };
    saveState(next);
    setPetPose(12, 1200);
    playSfx('sparkle');
  };

  const buyGood = (g: GoodItem) => {
    if (s.coins < g.price) return toast('Не хватает монет');
    const next = { ...s };
    next.coins -= g.price;
    next[g.stat] = clamp(next[g.stat] + g.amount);
    next.items = [...next.items, g.name];
    if (g.category === 'food') setPetPose(6, 2200);
    if (g.category === 'toy') {
      next.plays++;
      next.mood = clamp(next.mood + 5);
      setPetPose(7, 2200);
    }
    if (g.category === 'care') setPetPose(8, 2200);
    if (g.category === 'decor') {
      next.energy = clamp(next.energy + 3);
      next.bond = clamp(next.bond + 2);
    }
    if (g.unlockAccessory) {
      const owned = new Set(next.accessories || ['none']);
      owned.add(g.unlockAccessory);
      next.accessories = Array.from(owned);
      next.accessory = g.unlockAccessory;
      setPetPose(14, 2200);
    }
    next.xp += 3;
    saveState(next);
    playSfx('coin');
    toast(`Куплено: ${g.name}`);
  };

  const claimQuest = (i: number) => {
    const keys = ['feed', 'plays', 'washed', 'gamesPlayed'] as const;
    const qdata = [40, 50, 30, 60];
    if (s[keys[i]] <= 0) return toast('Сначала выполни задание');
    if (s.claimedQuests.includes(i)) return toast('Награда уже получена');
    const next = { ...s, claimedQuests: [...s.claimedQuests, i], coins: s.coins + qdata[i] };
    saveState(next);
    playSfx('coin');
    toast(`Награда получена: +${qdata[i]} монет`);
  };

  const selectSkin = (id: string) => {
    const skinObj = lumiSkins.find(x => x.id === id);
    if (!skinObj) return;
    const next = { ...s, skins: [...(s.skins || ['default'])] };
    if (!next.skins.includes(id)) {
      if (next.coins < skinObj.price) return toast('Не хватает монет');
      next.coins -= skinObj.price;
      next.skins.push(id);
    }
    next.skin = id;
    saveState(next);
    setPetPose(15, 2000);
    playSfx('sparkle');
    toast(`Образ: ${skinObj.name}`);
  };

  const selectAccessory = (id: string) => {
    const acc = accessoryItems.find(x => x.id === id);
    if (!acc) return;
    const next = { ...s, accessories: [...(s.accessories || ['none'])] };
    if (acc.price > 0 && !next.accessories.includes(id)) {
      if (next.coins < acc.price) return toast('Не хватает монет');
      next.coins -= acc.price;
      next.accessories.push(id);
    }
    next.accessory = id;
    saveState(next);
    playSfx('sparkle');
    toast(id === 'none' ? 'Аксессуар снят' : `Надето: ${acc.name}`);
  };

  const evolve = () => {
    if (s.level < 11) return toast('Нужно достичь 11 уровня');
    if (s.stage >= 3) return toast('Максимальная форма открыта');
    const next = { ...s, stage: s.stage + 1, level: s.level + 2, gems: s.gems + 5 };
    saveState(next);
    setPetPose(9, 2800);
    playSfx('sparkle');
    toast('Эволюция! +5 кристаллов');
  };

  const performReset = () => {
    if (fishTimerRef.current) window.clearTimeout(fishTimerRef.current);
    if (puzzleTimerRef.current) window.clearTimeout(puzzleTimerRef.current);
    setArcadeMode(null);
    setArcadeDone(false);
    arcadeDoneRef.current = false;
    setArcadeScore(0);
    arcadeScoreRef.current = 0;
    localStorage.removeItem('lumitama-save');
    setS({ ...defaultState, last: Date.now() });
    setConfirmReset(false);
    toast('Новая история началась');
  };

  // Arcade logic
  const finishArcade = (mode: 'coin' | 'jump' | 'puzzle' | 'rhythm' | 'fishing', finalScore: number) => {
    if (arcadeDoneRef.current) return;
    arcadeDoneRef.current = true;
    if (fishTimerRef.current) window.clearTimeout(fishTimerRef.current);
    if (puzzleTimerRef.current) window.clearTimeout(puzzleTimerRef.current);
    setArcadeDone(true);
    const maxVals: Record<string, number> = { coin: 300, jump: 500, puzzle: 400, rhythm: 450, fishing: 350 };
    const reward = Math.max(0, Math.min(maxVals[mode] || 300, Math.round(finalScore * 1.5)));
    setS(prev => {
      const next = {
        ...prev,
        coins: prev.coins + reward,
        xp: prev.xp + Math.floor(reward / 25),
        energy: clamp(prev.energy - 5),
        plays: prev.plays + 1,
        gamesPlayed: prev.gamesPlayed + 1,
        records: {
          ...prev.records,
          [mode]: Math.max(prev.records[mode] || 0, finalScore),
        },
      };
      while (next.xp >= 100) {
        next.xp -= 100;
        next.level++;
        next.coins += 50;
      }
      localStorage.setItem('lumitama-save', JSON.stringify(next));
      return next;
    });
    playSfx('coin');
    toast(`Получено ${reward} монет`);
  };

  const launchArcade = (mode: 'coin' | 'jump' | 'puzzle' | 'rhythm' | 'fishing') => {
    if (fishTimerRef.current) window.clearTimeout(fishTimerRef.current);
    if (puzzleTimerRef.current) window.clearTimeout(puzzleTimerRef.current);
    arcadeDoneRef.current = false;
    arcadeScoreRef.current = 0;
    setArcadeMode(mode);
    setArcadeDone(false);
    setArcadeScore(0);
    setArcadeTime(mode === 'puzzle' ? 45 : mode === 'rhythm' ? 35 : 20);
    setArcadeStep(0);
    setPuzzleSelected([]);
    setSeqInput([]);
    setFishBite(false);
    setFishHint('Закинь удочку и следи за поплавком.');
    if (mode === 'puzzle') {
      setPuzzleCards([...puzzleIcons, ...puzzleIcons].sort(() => Math.random() - 0.5));
    }
    if (mode === 'rhythm') {
      setSequence(Array.from({ length: 5 }, () => rhythmColors[Math.floor(Math.random() * 4)]));
    }
  };

  useEffect(() => {
    if (!arcadeMode || arcadeDone) return;
    const t = window.setInterval(() => {
      setArcadeTime(prev => {
        if (prev <= 1) {
          window.clearInterval(t);
          finishArcade(arcadeMode, arcadeScoreRef.current);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(t);
  }, [arcadeMode, arcadeDone]);

  const addArcadePoints = (n: number) => {
    if (arcadeDoneRef.current) return;
    const nextScore = Math.max(0, arcadeScoreRef.current + n);
    arcadeScoreRef.current = nextScore;
    setArcadeScore(nextScore);
  };

  const castFishing = () => {
    if (fishBite) {
      if (fishTimerRef.current) window.clearTimeout(fishTimerRef.current);
      setFishBite(false);
      addArcadePoints(45);
      playSfx('coin');
      setFishHint('Отличный улов! +45 очков');
      return;
    }
    setFishHint('Ждём поклёвку...');
    if (fishTimerRef.current) window.clearTimeout(fishTimerRef.current);
    fishTimerRef.current = window.setTimeout(() => {
      setFishBite(true);
      setFishHint('ПОКЛЁВКА! Жми быстро!');
      fishTimerRef.current = window.setTimeout(() => {
        setFishBite(false);
        setFishHint('Рыбка уплыла. Попробуй ещё!');
      }, 1000);
    }, 800 + Math.random() * 1400);
  };

  // Chat
  const sendChat = async () => {
    const v = chatInputText.trim();
    if (!v) return;
    setChatInputText('');
    const newMsgs = [...chatMessages, { sender: 'me' as const, text: v }];
    setChatMessages(newMsgs);
    setAiStatus('Люми думает…');

    const recent = newMsgs.slice(-8).map(m => (m.sender === 'me' ? 'Пользователь: ' : 'Люми: ') + m.text).join('\n');
    const prompt = `Ты Люми, добрая любопытная белая аниме-лиса с сиреневыми ушами, фиолетовыми глазами и неоновыми наушниками. Говори по-русски коротко и естественно, помни, что ты виртуальный питомец.\nИстория разговора:\n${recent}\nОтветь на последнее сообщение пользователя.`;

    if (geminiKey) {
      try {
        const res = await fetch('https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=' + encodeURIComponent(geminiKey), {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            systemInstruction: { parts: [{ text: 'Ты Люми, добрая и любопытная белая аниме-лиса. Отвечай по-русски коротко и естественно как виртуальный питомец.' }] },
            contents: [{ role: 'user', parts: [{ text: prompt }] }],
            generationConfig: { temperature: 0.85, maxOutputTokens: 180 },
          }),
        });
        const data = await res.json();
        if (!res.ok) throw new Error(data.error?.message || `HTTP ${res.status}`);
        const answer = data.candidates?.[0]?.content?.parts?.map((p: { text?: string }) => p.text || '').join('').trim();
        if (!answer) throw new Error('Пустой ответ');
        setChatMessages(prev => [...prev, { sender: 'lumi', text: answer }]);
        setAiStatus('Gemini подключён');
        setS(prev => {
          const next = { ...prev, bond: clamp(prev.bond + 1), mood: clamp(prev.mood + 1) };
          localStorage.setItem('lumitama-save', JSON.stringify(next));
          return next;
        });
        return;
      } catch (e) {
        const msg = e instanceof Error ? e.message : 'Ошибка сети';
        setAiStatus('Gemini недоступен');
        setChatMessages(prev => [...prev, { sender: 'lumi', text: `Gemini недоступен: ${msg}` }]);
        return;
      }
    }

    const offline = [
      'Мяу! Расскажи мне ещё!',
      'Мне нравится проводить с тобой время!',
      'А давай сегодня поиграем?',
      'Спасибо, что заботишься обо мне!',
      'Давай полюбуемся ночным городом.',
    ];
    const fallbackAns = offline[Math.floor(Math.random() * offline.length)];
    window.setTimeout(() => {
      setChatMessages(prev => [...prev, { sender: 'lumi', text: fallbackAns }]);
      setAiStatus('Офлайн-питомец');
      setS(prev => {
        const next = { ...prev, bond: clamp(prev.bond + 1), mood: clamp(prev.mood + 1) };
        localStorage.setItem('lumitama-save', JSON.stringify(next));
        return next;
      });
    }, 350);
  };

  const TimeIcon = timeInfo.Icon;
  const currentRoomName = roomOptions.find(r => r.id === s.room)?.name || 'Кибер-комната';
  const stageLabel = ['Малыш', 'Подросток', 'Взрослая', 'Звёздный дух'][Math.min(3, s.stage)];

  return (
    <div id="app" className="w-full max-w-[520px] h-[100dvh] flex flex-col bg-[radial-gradient(ellipse_at_50%_20%,#29134a_0,#100a22_48%,#070511_100%)] relative overflow-hidden shadow-[0_0_40px_#8a36ff55] md:border-x md:border-[#7944b5]">
      {/* Header */}
      <header className="h-[64px] flex-shrink-0 flex items-center justify-between px-[14px] py-2 border-b border-[#6c3e9b88] bg-[#100a20dd] z-30 shadow-[0_4px_18px_#05020d99]">
        <div className="flex items-center gap-2">
          <div>
            <div className="flex items-center gap-1.5 font-black text-[23px] italic tracking-[-1px] text-[#ff8cf1] drop-shadow-[0_0_8px_#f0f]">
              <span>LumiTama</span>
              <PawLogoIcon size={22} />
            </div>
            <div className="text-[9px] text-[#cbb8eb] tracking-[2px] -mt-0.5">ANIME CYBER PET</div>
          </div>
        </div>
        <div className="flex gap-2">
          <span className="text-[12px] border border-[#9a5be9] rounded-[20px] px-[9px] py-[5px] bg-[#1a1031] shadow-[0_0_10px_#9a36ff55] flex items-center gap-1.5">
            <CoinIcon size={17} />
            <b>{Math.max(0, Math.floor(s.coins))}</b>
          </span>
          <span className="text-[12px] border border-[#9a5be9] rounded-[20px] px-[9px] py-[5px] bg-[#1a1031] shadow-[0_0_10px_#9a36ff55] flex items-center gap-1.5">
            <GemIcon size={17} />
            <b>{s.gems}</b>
          </span>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 min-h-0 overflow-y-auto relative p-[10px_12px_88px] custom-scrollbar overscroll-contain">

        {/* HOME SCREEN */}
        <section className={`screen ${activeTab === 'home' ? 'active block' : 'hidden'} min-h-full pb-2 animate-[fade_.18s_ease]`}>
          <div className="h-[min(48vh,390px)] min-h-[280px] relative border border-[#8b53e9] rounded-[18px] overflow-hidden bg-gradient-to-b from-[#0a1234] via-[#17123c] to-[#080719] shadow-[0_0_22px_#8e3cff66,inset_0_0_30px_#130a2a] isolate">
            <RoomCanvas
              sleeping={s.sleeping}
              mood={s.mood}
              health={s.health}
              skin={s.skin}
              accessory={s.accessory}
              room={s.room}
              poseRef={petPoseRef}
              poseUntilRef={poseUntilRef}
              onTap={() => act('pet')}
            />
            <div className="absolute left-[12px] top-[10px] flex items-center gap-1.5 text-[11px] text-[#e5d7ff] bg-[#100a2099] border border-[#7c3aed66] rounded-full px-2.5 py-1 drop-shadow-[0_0_8px_#a6f] z-20 pointer-events-none">
              <TimeIcon size={14} />
              <span>{timeInfo.label}</span>
            </div>
            <button
              onClick={cycleRoom}
              className="absolute right-[12px] top-[10px] flex items-center gap-1.5 text-[10px] text-[#f5d0fe] bg-[#1a1031cc] hover:bg-[#2a1550] border border-[#a855f7aa] rounded-full px-2.5 py-1 z-20 cursor-pointer transition-colors"
              title="Сменить комнату"
            >
              <HomeRoomIcon size={13} />
              <span>{currentRoomName}</span>
            </button>
            <div className="absolute left-[12px] bottom-[10px] z-20 flex items-center gap-1.5 border border-[#8050b7] rounded-[20px] px-[10px] py-[4px] text-[#e8d7ff] text-[10px] bg-[#100a20cc] pointer-events-none">
              {s.sleeping ? <MoonIcon size={13} /> : s.health < 35 ? <DropIcon size={13} /> : s.mood > 70 ? <SparkleIcon size={13} /> : <HeartIcon size={13} />}
              <span>
                {s.sleeping
                  ? 'Люми отдыхает'
                  : s.health < 35
                    ? 'Нужна забота'
                    : s.mood > 70
                      ? 'Люми счастлива'
                      : s.mood > 35
                        ? 'Хочет внимания'
                        : 'Люми грустит…'}
              </span>
            </div>
            <div className="absolute right-[14px] top-[24%] bg-white rounded-[16px_16px_4px_16px] p-2 shadow-[0_0_16px_#f472b6] z-20 pointer-events-none">
              {s.sleeping ? <MoonIcon size={20} /> : s.mood > 70 ? <HeartIcon size={20} /> : <SparkleIcon size={20} />}
            </div>
          </div>

          <div className="flex items-center justify-between my-[10px] mx-[2px] font-extrabold">
            <span className="flex items-center gap-2">
              <PawLogoIcon size={19} />
              <span>Люми</span>
              <span className="border border-[#8050b7] rounded-[20px] px-[8px] py-[3px] text-[#e8d7ff] text-[10px] font-normal">
                {stageLabel} · ур. {s.level}
              </span>
            </span>
            <span className="flex items-center gap-1 text-[11px] text-[#f5d0fe] border border-[#9b5bdb] rounded-[12px] px-[8px] py-[3px] bg-[#1a1031]">
              <HeartIcon size={14} />
              <b>{Math.round(s.bond)}</b>
            </span>
          </div>

          {/* Care Actions (5) */}
          <div className="grid grid-cols-5 gap-[7px] my-[9px]">
            <button className="border border-[#9b5be6] rounded-[13px] bg-gradient-to-b from-[#28164a] to-[#130d27] text-white p-[9px_2px_7px] flex flex-col items-center justify-center gap-1 text-[10px] shadow-[0_0_9px_#a43bff33] min-h-[68px] transition-all active:scale-95 hover:border-[#e879f9] hover:shadow-[0_0_14px_#df65ff77] cursor-pointer" onClick={() => act('feed')}>
              <DrumstickIcon size={26} />
              <span>Кормить</span>
            </button>
            <button className="border border-[#9b5be6] rounded-[13px] bg-gradient-to-b from-[#28164a] to-[#130d27] text-white p-[9px_2px_7px] flex flex-col items-center justify-center gap-1 text-[10px] shadow-[0_0_9px_#a43bff33] min-h-[68px] transition-all active:scale-95 hover:border-[#e879f9] hover:shadow-[0_0_14px_#df65ff77] cursor-pointer" onClick={() => act('play')}>
              <GamepadIcon size={26} />
              <span>Играть</span>
            </button>
            <button className="border border-[#9b5be6] rounded-[13px] bg-gradient-to-b from-[#28164a] to-[#130d27] text-white p-[9px_2px_7px] flex flex-col items-center justify-center gap-1 text-[10px] shadow-[0_0_9px_#a43bff33] min-h-[68px] transition-all active:scale-95 hover:border-[#e879f9] hover:shadow-[0_0_14px_#df65ff77] cursor-pointer" onClick={() => act('wash')}>
              <BathIcon size={26} />
              <span>Уход</span>
            </button>
            <button className="border border-[#9b5be6] rounded-[13px] bg-gradient-to-b from-[#28164a] to-[#130d27] text-white p-[9px_2px_7px] flex flex-col items-center justify-center gap-1 text-[10px] shadow-[0_0_9px_#a43bff33] min-h-[68px] transition-all active:scale-95 hover:border-[#e879f9] hover:shadow-[0_0_14px_#df65ff77] cursor-pointer" onClick={() => act('sleep')}>
              <MoonIcon size={24} />
              <span>{s.sleeping ? 'Разбудить' : 'Спать'}</span>
            </button>
            <button className="border border-[#9b5be6] rounded-[13px] bg-gradient-to-b from-[#28164a] to-[#130d27] text-white p-[9px_2px_7px] flex flex-col items-center justify-center gap-1 text-[10px] shadow-[0_0_9px_#a43bff33] min-h-[68px] transition-all active:scale-95 hover:border-[#e879f9] hover:shadow-[0_0_14px_#df65ff77] cursor-pointer" onClick={() => act('pet')}>
              <HeartIcon size={24} />
              <span>Гладить</span>
            </button>
          </div>

          {/* Stats Card */}
          <div className="bg-gradient-to-br from-[#21143b] to-[#100b21] border border-[#9e5aff] rounded-[17px] p-[12px] mb-[10px] shadow-[0_0_12px_#9b42ff44,inset_0_0_18px_#9b42ff12] backdrop-blur-[8px]">
            <h2 className="m-[0_0_10px] text-[15px] font-bold text-center text-white drop-shadow-[0_0_8px_#d45cff]">Параметры Люми</h2>
            <div className="grid grid-cols-2 gap-[9px_12px]">
              {statMeta.map(({ key, label, color, Icon }) => {
                const val = clamp(s[key]);
                return (
                  <div key={key} className="text-[11px]">
                    <div className="flex justify-between items-center mb-[4px]">
                      <span className="flex items-center gap-1.5">
                        <Icon size={14} />
                        <span>{label}</span>
                      </span>
                      <b>{Math.round(val)}%</b>
                    </div>
                    <div className="h-[8px] bg-[#080615] border border-[#7452a7] rounded-[8px] overflow-hidden">
                      <div
                        className="h-full rounded-[8px] transition-all duration-300"
                        style={{
                          width: `${val}%`,
                          background: `linear-gradient(90deg, ${color}, #c77aff)`,
                          boxShadow: '0 0 7px #8f4cff',
                        }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* XP Card */}
          <div className="bg-gradient-to-br from-[#21143b] to-[#100b21] border border-[#9e5aff] rounded-[17px] p-[12px] mb-[10px] shadow-[0_0_12px_#9b42ff44] backdrop-blur-[8px]">
            <div className="flex items-center justify-between text-sm">
              <b className="flex items-center gap-1.5">
                <SparkleIcon size={16} />
                Опыт развития
              </b>
              <span className="text-[#bca9d6] text-[12px]">{s.xp} / 100 XP</span>
            </div>
            <div className="h-[9px] bg-[#080615] border border-[#7452a7] rounded-[8px] overflow-hidden mt-[7px]">
              <div className="h-full rounded-[8px] bg-gradient-to-r from-[#8a42ff] to-[#48eaff] shadow-[0_0_7px_#8f4cff] transition-all duration-300" style={{ width: `${s.xp}%` }} />
            </div>
          </div>
        </section>

        {/* SHOP SCREEN */}
        <section className={`screen ${activeTab === 'shop' ? 'active block' : 'hidden'} min-h-full pb-2 animate-[fade_.18s_ease]`}>
          <div className="flex items-center gap-2 text-[18px] font-black m-[4px_2px_10px] text-[#f4d8ff] drop-shadow-[0_0_10px_#a4f]">
            <CartIcon size={22} />
            <span>Неоновый магазин</span>
          </div>
          <div className="flex items-center justify-between mb-[10px]">
            <span className="text-[#bca9d6] text-[12px]">Вкусности, игрушки и аксессуары для Люми</span>
            <span className="border border-[#8050b7] rounded-[20px] px-[8px] py-[3px] text-[#e8d7ff] text-[10px]">Лавка 01</span>
          </div>
          <div className="flex gap-[6px] overflow-x-auto pb-[9px] mb-2 custom-scrollbar">
            {[
              { id: 'all', label: 'Все', Icon: SparkleIcon },
              { id: 'food', label: 'Еда', Icon: DrumstickIcon },
              { id: 'toy', label: 'Игрушки', Icon: GamepadIcon },
              { id: 'care', label: 'Уход', Icon: BathIcon },
              { id: 'decor', label: 'Декор', Icon: HomeRoomIcon },
              { id: 'special', label: 'Особое', Icon: GemIcon },
            ].map(({ id, label, Icon }) => (
              <button
                key={id}
                className={`flex items-center gap-1.5 flex-shrink-0 border rounded-[10px] px-[10px] py-[6px] text-[12px] font-medium transition-all cursor-pointer ${shopFilter === id ? 'border-[#ed83ff] bg-[#291447] shadow-[0_0_10px_#d45aff55] text-white' : 'border-[#7851a8] bg-[#21143a] text-[#cbb9e7]'}`}
                onClick={() => setShopFilter(id)}
              >
                <Icon size={15} />
                <span>{label}</span>
              </button>
            ))}
          </div>
          <div className="grid grid-cols-2 gap-[9px]">
            {goods
              .filter(g => shopFilter === 'all' || g.category === shopFilter)
              .map(g => (
                <button
                  key={g.id}
                  className="text-white border border-[#7950b4] rounded-[14px] p-[12px_8px] bg-gradient-to-b from-[#1e1238] to-[#130c24] text-center min-h-[112px] transition-all hover:border-[#e28aff] hover:shadow-[0_0_12px_#a84cff55] active:scale-95 flex flex-col items-center justify-center gap-1.5 cursor-pointer"
                  onClick={() => buyGood(g)}
                >
                  {renderGoodIcon(g.id, 38)}
                  <strong className="block text-[12px] text-[#fff3ff]">{g.name}</strong>
                  <span className="flex items-center gap-1 text-[11px] text-[#fde68a]">
                    <CoinIcon size={14} />
                    {g.price}
                  </span>
                </button>
              ))}
          </div>
        </section>

        {/* GAMES SCREEN */}
        <section className={`screen ${activeTab === 'games' ? 'active block' : 'hidden'} min-h-full pb-2 animate-[fade_.18s_ease]`}>
          <div className="flex items-center gap-2 text-[18px] font-black m-[4px_2px_12px] text-[#f4d8ff] drop-shadow-[0_0_10px_#a4f]">
            <GamepadIcon size={24} />
            <span>Игровой зал</span>
          </div>

          {arcadeMode && (
            <div className="bg-gradient-to-br from-[#21143b] to-[#100b21] border border-[#9e5aff] rounded-[17px] p-[12px] mb-[12px] shadow-[0_0_14px_#9b42ff55]">
              <div className="flex items-center justify-between mb-2">
                <h2 className="text-[16px] text-white font-bold">
                  {arcadeMode === 'coin'
                    ? 'Монетный дождь'
                    : arcadeMode === 'jump'
                      ? 'Fox Jump'
                      : arcadeMode === 'puzzle'
                        ? 'Pixel Puzzle'
                        : arcadeMode === 'rhythm'
                          ? 'Neon Rhythm'
                          : 'Лунная рыбалка'}
                </h2>
                <button
                  className="flex items-center gap-1 border border-[#7851a8] bg-[#21143a] text-white rounded-[10px] px-2.5 py-1 text-xs cursor-pointer"
                  onClick={() => {
                    if (fishTimerRef.current) window.clearTimeout(fishTimerRef.current);
                    setArcadeMode(null);
                  }}
                >
                  <span>Закрыть</span>
                  <CloseIcon size={13} />
                </button>
              </div>
              <div className="flex items-center justify-between mb-3 text-sm">
                <b>Время: {arcadeTime} сек.</b>
                <b className="flex items-center gap-1">
                  <CoinIcon size={16} />
                  <span>{arcadeScore}</span>
                </b>
              </div>

              <div className="min-h-[190px] p-[12px] border border-[#8b56c7] rounded-[14px] bg-[#0b0818] flex flex-col items-center justify-center gap-3">
                {arcadeDone ? (
                  <div className="text-center flex flex-col items-center gap-1.5">
                    <TrophyIcon size={46} />
                    <h2 className="text-lg font-bold text-white">Игра окончена!</h2>
                    <p className="text-sm text-[#bca9d6]">Очки: {arcadeScore}</p>
                    <button
                      className="border border-[#f47bff] bg-gradient-to-r from-[#7c32c8] to-[#b42caa] text-white rounded-[12px] px-4 py-2 font-bold mt-2 cursor-pointer"
                      onClick={() => launchArcade(arcadeMode)}
                    >
                      Играть ещё
                    </button>
                  </div>
                ) : arcadeMode === 'coin' ? (
                  <>
                    <button
                      className="border border-[#fde047] bg-gradient-to-b from-[#4c1d95] to-[#2e1065] rounded-[20px] p-5 shadow-[0_0_20px_#fbbf2466] active:scale-90 transition-transform cursor-pointer"
                      onClick={() => {
                        addArcadePoints(10);
                        playSfx('coin');
                      }}
                    >
                      <CoinIcon size={58} />
                    </button>
                    <p className="text-xs text-[#bca9d6]">Нажимай на монету как можно быстрее!</p>
                  </>
                ) : arcadeMode === 'jump' ? (
                  <>
                    <div className="flex items-end gap-5">
                      <LumiSprite frame={9} size={74} skin={s.skin} />
                      <CactusIcon size={40} />
                      <SparkleIcon size={24} />
                    </div>
                    <button
                      className="border border-[#f47bff] bg-gradient-to-r from-[#7c32c8] to-[#b42caa] text-white rounded-[12px] px-5 py-2.5 font-bold cursor-pointer active:scale-95"
                      onClick={() => {
                        addArcadePoints(15);
                        playSfx('happy');
                      }}
                    >
                      Прыжок
                    </button>
                  </>
                ) : arcadeMode === 'puzzle' ? (
                  <div className="grid grid-cols-4 gap-2 w-full">
                    {puzzleCards.map((v, i) => (
                      <button
                        key={i}
                        className="border border-[#7851a8] bg-[#21143a] text-white min-h-[52px] rounded-[10px] flex items-center justify-center cursor-pointer hover:border-[#e879f9]"
                        onClick={() => {
                          if (puzzleSelected.includes(i) || puzzleCards[i] === null || puzzleSelected.length >= 2) return;
                          const nextSel = [...puzzleSelected, i];
                          setPuzzleSelected(nextSel);
                          if (nextSel.length === 2) {
                            const [a, b] = nextSel;
                            if (puzzleCards[a] === puzzleCards[b] && puzzleCards[a] !== null) {
                              addArcadePoints(40);
                              playSfx('sparkle');
                              const newCards = [...puzzleCards];
                              newCards[a] = null;
                              newCards[b] = null;
                              setPuzzleCards(newCards);
                              if (newCards.every(c => c === null)) {
                                finishArcade('puzzle', arcadeScoreRef.current);
                              }
                            }
                            if (puzzleTimerRef.current) window.clearTimeout(puzzleTimerRef.current);
                            puzzleTimerRef.current = window.setTimeout(() => setPuzzleSelected([]), 400);
                          }
                        }}
                      >
                        {(puzzleSelected.includes(i) || puzzleCards[i] === null) && v ? renderPuzzleSymbol(v) : <QuestionTileIcon size={24} />}
                      </button>
                    ))}
                  </div>
                ) : arcadeMode === 'rhythm' ? (
                  <div className="flex flex-col items-center gap-3 w-full">
                    {arcadeStep === 0 ? (
                      <>
                        <div className="flex items-center gap-2">
                          {sequence.map((col, idx) => (
                            <RhythmOrbIcon key={idx} color={col} size={34} />
                          ))}
                        </div>
                        <p className="text-xs text-[#bca9d6]">Запомни порядок, затем повтори.</p>
                        <button
                          className="border border-[#f47bff] bg-gradient-to-r from-[#7c32c8] to-[#b42caa] text-white rounded-[12px] px-4 py-2 font-bold cursor-pointer"
                          onClick={() => setArcadeStep(1)}
                        >
                          Я запомнил
                        </button>
                      </>
                    ) : (
                      <>
                        <div className="grid grid-cols-2 gap-3 w-full">
                          {rhythmColors.map(col => (
                            <button
                              key={col}
                              className="border border-[#7950b4] bg-[#170f2b] p-4 rounded-[12px] flex items-center justify-center cursor-pointer active:scale-95 hover:border-[#e879f9]"
                              onClick={() => {
                                if (col === sequence[seqInput.length]) {
                                  const next = [...seqInput, col];
                                  setSeqInput(next);
                                  addArcadePoints(20);
                                  playSfx('happy');
                                  if (next.length === sequence.length) finishArcade('rhythm', arcadeScoreRef.current);
                                } else {
                                  setSeqInput([]);
                                  toast('Сбилась последовательность! Попробуй снова.');
                                }
                              }}
                            >
                              <RhythmOrbIcon color={col} size={36} />
                            </button>
                          ))}
                        </div>
                        <p className="text-xs text-[#bca9d6]">Шаг {seqInput.length} / {sequence.length}</p>
                      </>
                    )}
                  </div>
                ) : (
                  <>
                    <div className="flex items-center gap-4">
                      <DropIcon size={34} />
                      <FishingRodIcon size={40} />
                      <MoonIcon size={34} />
                    </div>
                    <p className={`text-xs ${fishBite ? 'text-[#fde047] font-bold' : 'text-[#bca9d6]'}`}>{fishHint}</p>
                    <button
                      className={`border rounded-[12px] px-5 py-2.5 font-bold cursor-pointer active:scale-95 ${fishBite ? 'border-[#fde047] bg-gradient-to-r from-[#f59e0b] to-[#ec4899] text-white' : 'border-[#f47bff] bg-gradient-to-r from-[#7c32c8] to-[#b42caa] text-white'}`}
                      onClick={castFishing}
                    >
                      {fishBite ? 'Подсечь!' : 'Забросить'}
                    </button>
                  </>
                )}
              </div>
              <p className="text-xs text-[#bca9d6] mt-3">Рекорд: {s.records[arcadeMode] || 0}</p>
            </div>
          )}

          <div className="bg-gradient-to-br from-[#21143b] to-[#100b21] border border-[#9e5aff] rounded-[17px] p-[12px] mb-[10px] shadow-[0_0_12px_#9b42ff44]">
            <h2 className="text-[15px] text-white mb-2 font-bold">Мини-игры Люми</h2>
            <p className="text-xs text-[#bca9d6] mb-3">Выбери игру и получай монеты и опыт.</p>
            <div className="grid grid-cols-2 gap-2.5">
              {[
                { mode: 'coin' as const, title: 'Монетный дождь', desc: 'До 300 монет' },
                { mode: 'jump' as const, title: 'Fox Jump', desc: 'Прыжки и очки' },
                { mode: 'puzzle' as const, title: 'Pixel Puzzle', desc: 'Найди пары' },
                { mode: 'rhythm' as const, title: 'Neon Rhythm', desc: 'Повтори ритм' },
                { mode: 'fishing' as const, title: 'Лунная рыбалка', desc: 'Лови редкие трофеи' },
              ].map(g => (
                <button
                  key={g.mode}
                  className="border border-[#7950b4] rounded-[13px] p-2.5 bg-[#170f2b] text-center text-white cursor-pointer hover:border-[#e28aff] hover:shadow-[0_0_12px_#a84cff55] transition-all flex flex-col items-center"
                  onClick={() => launchArcade(g.mode)}
                >
                  <ArcadeBanner mode={g.mode} />
                  <strong className="block text-xs">{g.title}</strong>
                  <small className="text-[#d8c8ed] text-[10px]">{g.desc}</small>
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* QUESTS & COLLECTION SCREEN */}
        <section className={`screen ${activeTab === 'quests' ? 'active block' : 'hidden'} min-h-full pb-2 animate-[fade_.18s_ease]`}>
          <div className="flex items-center gap-2 text-[18px] font-black m-[4px_2px_12px] text-[#f4d8ff] drop-shadow-[0_0_10px_#a4f]">
            <CheckBadgeIcon size={22} />
            <span>Задания и альбом</span>
          </div>

          <div className="bg-gradient-to-br from-[#21143b] to-[#100b21] border border-[#9e5aff] rounded-[17px] p-[12px] mb-[10px] shadow-[0_0_12px_#9b42ff44]">
            <h2 className="text-[15px] text-white mb-3 font-bold">Задания дня</h2>
            {[
              { title: 'Покорми Люми', done: s.feed > 0, reward: 40 },
              { title: 'Поиграй с Люми', done: s.plays > 0, reward: 50 },
              { title: 'Наведи порядок', done: s.washed > 0, reward: 30 },
              { title: 'Сыграй в аркаду', done: s.gamesPlayed > 0, reward: 60 },
            ].map((q, i) => {
              const claimed = s.claimedQuests.includes(i);
              return (
                <div key={q.title} className="flex items-center justify-between py-2.5 border-b border-[#573b78] last:border-b-0 text-sm">
                  <span className="flex items-center gap-2">
                    {q.done ? <CheckCircleIcon size={18} /> : <EmptyCircleIcon size={18} />}
                    <span>{q.title}</span>
                  </span>
                  <button
                    className="flex items-center gap-1 border border-[#7851a8] bg-[#21143a] text-white rounded-[10px] px-3 py-1 text-xs disabled:opacity-50 cursor-pointer"
                    disabled={!q.done || claimed}
                    onClick={() => claimQuest(i)}
                  >
                    <span>{claimed ? 'Получено' : q.done ? `Забрать ${q.reward}` : `${q.reward}`}</span>
                    {!claimed && <CoinIcon size={13} />}
                  </button>
                </div>
              );
            })}
          </div>

          <div className="bg-gradient-to-br from-[#21143b] to-[#100b21] border border-[#9e5aff] rounded-[17px] p-[12px] mb-[10px] shadow-[0_0_12px_#9b42ff44]">
            <h2 className="text-[15px] text-white mb-3 font-bold">Достижения</h2>
            <div className="space-y-2.5 text-sm">
              <div className="flex justify-between items-center">
                <span className="flex items-center gap-2"><MedalIcon size={19} /> Первое знакомство</span>
                <span className="text-[10px] text-[#6ee7b7]">Получено</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="flex items-center gap-2"><HeartIcon size={18} /> Лучший друг</span>
                <span className="text-[10px] text-[#bca9d6]">{s.bond >= 80 ? 'Получено' : `${Math.round(s.bond)} / 80`}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="flex items-center gap-2"><StarIcon size={18} /> Маленькая звезда</span>
                <span className="text-[10px] text-[#bca9d6]">{s.level >= 10 ? 'Получено' : `ур. ${s.level} / 10`}</span>
              </div>
            </div>
          </div>

          <div className="bg-gradient-to-br from-[#21143b] to-[#100b21] border border-[#9e5aff] rounded-[17px] p-[12px] mb-[10px] shadow-[0_0_12px_#9b42ff44]">
            <h2 className="flex items-center gap-1.5 text-[15px] text-white mb-2 font-bold">
              <BookIcon size={18} />
              Альбом воспоминаний
            </h2>
            <p className="text-xs text-[#bca9d6] mb-3">
              День {s.day}. Люми провела с тобой время. Уровень дружбы: {Math.round(s.bond)}. Предметов куплено: {s.items.length}.
            </p>
            <div className="grid grid-cols-2 gap-2">
              {s.collectibles.map(col => (
                <div key={col} className="border border-[#7950b4] rounded-[12px] p-2.5 bg-[#170f2b] flex flex-col items-center gap-1">
                  <MoonIcon size={24} />
                  <strong className="text-[11px]">{col}</strong>
                  <span className="text-[10px] text-[#bca9d6]">Найдено</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CHAT SCREEN (Gemini style mockup) */}
        <section className={`screen ${activeTab === 'chat' ? 'active block' : 'hidden'} min-h-full pb-2 animate-[fade_.18s_ease]`}>
          <div className="flex items-center justify-between m-[4px_2px_12px]">
            <div className="flex items-center gap-2 text-[18px] font-black text-[#f4d8ff] drop-shadow-[0_0_10px_#a4f]">
              <ChatBubbleIcon size={22} />
              <span>Разговор с Люми</span>
            </div>
            <div className="flex items-center gap-1 text-[11px] text-[#9bf6ff]">
              <GeminiSparkIcon size={16} />
              <span>{aiStatus}</span>
            </div>
          </div>

          <div className="bg-gradient-to-br from-[#21143b] to-[#100b21] border border-[#9e5aff] rounded-[17px] p-[12px] mb-[10px] shadow-[0_0_12px_#9b42ff44]">
            <div className="flex items-center gap-2.5 pb-2.5 mb-2 border-b border-[#573b78]">
              <div className="rounded-[12px] border border-[#a855f7] bg-[#140b2a] p-0.5 shadow-[0_0_10px_#a855f766]">
                <LumiSprite frame={s.sleeping ? 5 : 2} size={38} skin={s.skin} glow={false} />
              </div>
              <div>
                <div className="font-bold text-sm text-white">Люми</div>
                <div className="text-[10px] text-[#bca9d6]">Кибер-лиса · {stageLabel}</div>
              </div>
            </div>

            <div ref={chatLogRef} className="h-[40vh] overflow-y-auto flex flex-col gap-2.5 p-2 bg-[#0d091a] border border-[#8154b3] rounded-[12px] mb-3 custom-scrollbar">
              {chatMessages.map((m, idx) => (
                <div key={idx} className={`flex items-end gap-2 ${m.sender === 'me' ? 'justify-end' : 'justify-start'}`}>
                  {m.sender === 'lumi' && (
                    <LumiSprite frame={0} size={28} skin={s.skin} glow={false} className="flex-shrink-0 rounded-full border border-[#7c3aed] bg-[#170f2b]" />
                  )}
                  <div className={`p-[9px_12px] rounded-[14px] max-w-[82%] text-[13px] leading-snug ${m.sender === 'me' ? 'bg-gradient-to-r from-[#5b21b6] to-[#86198f] border border-[#e879f9]' : 'bg-[#261744] border border-[#8b56bd]'}`}>
                    {m.text}
                  </div>
                </div>
              ))}
            </div>

            <div className="flex gap-2">
              <input
                value={chatInputText}
                onChange={e => setChatInputText(e.target.value)}
                onKeyDown={e => e.key === 'Enter' && sendChat()}
                placeholder="Напиши Люми..."
                maxLength={500}
                className="min-w-0 flex-1 bg-[#0d091a] text-white border border-[#8154b3] rounded-[12px] px-3 py-2.5 text-sm outline-none focus:border-[#4cecff]"
              />
              <button
                className="border border-[#f47bff] bg-gradient-to-r from-[#7c32c8] to-[#b42caa] text-white rounded-[12px] px-4 flex items-center justify-center cursor-pointer active:scale-95"
                onClick={sendChat}
                aria-label="Отправить"
              >
                <SendIcon size={18} />
              </button>
            </div>
          </div>

          <div className="bg-gradient-to-br from-[#21143b] to-[#100b21] border border-[#9e5aff] rounded-[17px] p-[12px] mb-[10px] shadow-[0_0_12px_#9b42ff44]">
            <div className="flex items-center justify-between mb-2">
              <h2 className="flex items-center gap-1.5 text-[15px] text-white font-bold m-0">
                <GeminiSparkIcon size={18} />
                ИИ-компаньон Gemini
              </h2>
            </div>
            <p className="text-xs text-[#bca9d6] mb-3">Для живых ответов Люми через Gemini укажи свой API-ключ.</p>
            <input
              type="password"
              value={geminiKey}
              onChange={e => setGeminiKey(e.target.value)}
              placeholder="Gemini API key"
              autoComplete="off"
              className="w-full mb-3 bg-[#0d091a] text-white border border-[#8154b3] rounded-[10px] p-[10px] text-sm outline-none"
            />
            <div className="flex gap-2">
              <button
                className="border border-[#7851a8] bg-[#21143a] text-white rounded-[10px] px-3 py-2 text-xs cursor-pointer"
                onClick={() => {
                  localStorage.setItem('lumitama-gemini-key', geminiKey);
                  setAiStatus('Ключ сохранён');
                  toast('Ключ Gemini сохранён');
                }}
              >
                Сохранить ключ
              </button>
              <button
                className="border border-[#7851a8] bg-[#21143a] text-white rounded-[10px] px-3 py-2 text-xs cursor-pointer"
                onClick={() => {
                  setGeminiKey('');
                  localStorage.removeItem('lumitama-gemini-key');
                  setAiStatus('Офлайн-питомец');
                  toast('Ключ удалён');
                }}
              >
                Удалить ключ
              </button>
            </div>
          </div>
        </section>

        {/* MORE SCREEN (Mockup showcase: Rooms, Evolution, Skins, Accessories, Emotions, Records, Audio, Social) */}
        <section className={`screen ${activeTab === 'more' ? 'active block' : 'hidden'} min-h-full pb-2 animate-[fade_.18s_ease]`}>
          <div className="flex items-center gap-2 text-[18px] font-black m-[4px_2px_12px] text-[#f4d8ff] drop-shadow-[0_0_10px_#a4f]">
            <SettingsGearIcon size={22} />
            <span>Мир Люми</span>
          </div>

          {/* Room Locations */}
          <div className="bg-gradient-to-br from-[#21143b] to-[#100b21] border border-[#9e5aff] rounded-[17px] p-[12px] mb-[10px] shadow-[0_0_12px_#9b42ff44]">
            <h2 className="flex items-center gap-1.5 text-[15px] text-white mb-2 font-bold">
              <HomeRoomIcon size={17} />
              Локации и фоны
            </h2>
            <div className="grid grid-cols-2 gap-2">
              {roomOptions.map(rm => {
                const active = s.room === rm.id;
                return (
                  <button
                    key={rm.id}
                    onClick={() => {
                      saveState({ ...s, room: rm.id });
                      playSfx('sparkle');
                      toast(`Комната: ${rm.name}`);
                    }}
                    className={`rounded-[12px] p-1.5 border text-center transition-all cursor-pointer ${active ? 'border-[#67e8f9] bg-[#291447] shadow-[0_0_10px_#22d3ee55]' : 'border-[#7950b4] bg-[#170f2b]'}`}
                  >
                    <RoomPreviewSvg room={rm.id} />
                    <div className="text-[11px] mt-1 font-medium">{rm.name}</div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Evolution Timeline */}
          <div className="bg-gradient-to-br from-[#21143b] to-[#100b21] border border-[#9e5aff] rounded-[17px] p-[12px] mb-[10px] shadow-[0_0_12px_#9b42ff44]">
            <h2 className="flex items-center gap-1.5 text-[15px] text-white mb-2 font-bold">
              <SparkleIcon size={17} />
              Эволюция и рост
            </h2>
            <p className="text-xs text-[#bca9d6] mb-3">
              {s.level >= 11 ? 'Люми готова раскрыть следующую форму!' : `До следующей большой стадии: ${Math.max(0, 11 - s.level)} уровней.`}
            </p>
            <div className="grid grid-cols-4 gap-1.5 mb-3">
              {[
                { label: 'Яйцо', sub: '0 ч', unlocked: true, content: <EggIcon size={42} /> },
                { label: 'Малыш', sub: '0-3 ур.', unlocked: s.stage >= 0, content: <LumiSprite frame={0} size={42} skin={s.skin} /> },
                { label: 'Подросток', sub: '4-10 ур.', unlocked: s.level >= 4 || s.stage >= 2, content: <LumiSprite frame={2} size={48} skin={s.skin} /> },
                { label: 'Взрослая', sub: '11+ ур.', unlocked: s.level >= 11 || s.stage >= 3, content: <LumiSprite frame={15} size={52} skin={s.skin} /> },
              ].map((st, idx) => (
                <div
                  key={st.label}
                  className={`border rounded-[12px] p-1.5 flex flex-col items-center justify-end min-h-[92px] ${st.unlocked ? 'border-[#a855f7] bg-[#1a1033]' : 'border-[#4c1d95] bg-[#110a21] opacity-60'}`}
                >
                  <div className="flex items-center justify-center flex-1">{st.unlocked ? st.content : <LockIcon size={24} />}</div>
                  <div className="text-[10px] font-bold leading-tight">{st.label}</div>
                  <div className="text-[9px] text-[#bca9d6]">{idx === s.stage + 1 ? 'Текущая' : st.sub}</div>
                </div>
              ))}
            </div>
            <button
              className="border border-[#f47bff] bg-gradient-to-r from-[#7c32c8] to-[#b42caa] text-white rounded-[12px] px-4 py-2 font-bold w-full cursor-pointer"
              onClick={evolve}
            >
              Проверить эволюцию
            </button>
          </div>

          {/* Skins Wardrobe (8 mockup skins with real tinted Lumi sprites) */}
          <div className="bg-gradient-to-br from-[#21143b] to-[#100b21] border border-[#9e5aff] rounded-[17px] p-[12px] mb-[10px] shadow-[0_0_12px_#9b42ff44]">
            <h2 className="flex items-center gap-1.5 text-[15px] text-white mb-2 font-bold">
              <StarIcon size={17} />
              Скины и окрасы
            </h2>
            <div className="grid grid-cols-2 gap-2">
              {lumiSkins.map(sk => {
                const own = sk.price === 0 || s.skins.includes(sk.id);
                const active = s.skin === sk.id;
                return (
                  <button
                    key={sk.id}
                    onClick={() => selectSkin(sk.id)}
                    className={`border rounded-[13px] p-2.5 bg-[#170f2b] flex flex-col items-center gap-1 text-white cursor-pointer transition-all ${active ? 'border-[#67e8f9] shadow-[0_0_12px_#22d3ee55]' : 'border-[#7950b4] hover:border-[#e28aff]'}`}
                  >
                    <LumiSprite frame={sk.frame} size={62} skin={sk.id} />
                    <strong className="text-xs">{sk.name}</strong>
                    <span className="flex items-center gap-1 text-[10px] text-[#d8c8ed]">
                      {active ? (
                        <><CheckCircleIcon size={12} /> Надето</>
                      ) : own ? (
                        'Выбрать'
                      ) : (
                        <><CoinIcon size={12} /> {sk.price}</>
                      )}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Accessories */}
          <div className="bg-gradient-to-br from-[#21143b] to-[#100b21] border border-[#9e5aff] rounded-[17px] p-[12px] mb-[10px] shadow-[0_0_12px_#9b42ff44]">
            <h2 className="flex items-center gap-1.5 text-[15px] text-white mb-2 font-bold">
              <CrownIcon size={18} />
              Аксессуары
            </h2>
            <div className="grid grid-cols-3 gap-2">
              {accessoryItems.map(acc => {
                const own = acc.price === 0 || s.accessories.includes(acc.id);
                const active = s.accessory === acc.id;
                return (
                  <button
                    key={acc.id}
                    onClick={() => selectAccessory(acc.id)}
                    className={`border rounded-[12px] p-2 bg-[#170f2b] flex flex-col items-center gap-1 cursor-pointer transition-all ${active ? 'border-[#f472b6] bg-[#2a154d]' : 'border-[#7950b4]'}`}
                  >
                    {renderAccessoryIcon(acc.id, 30)}
                    <span className="text-[11px] font-medium">{acc.name}</span>
                    <span className="flex items-center gap-0.5 text-[10px] text-[#fde68a]">
                      {active ? 'Надето' : own ? 'Выбрать' : <><CoinIcon size={11} /> {acc.price}</>}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Emotions Preview Gallery (from 16-frame sprite sheet) */}
          <div className="bg-gradient-to-br from-[#21143b] to-[#100b21] border border-[#9e5aff] rounded-[17px] p-[12px] mb-[10px] shadow-[0_0_12px_#9b42ff44]">
            <h2 className="flex items-center gap-1.5 text-[15px] text-white mb-2 font-bold">
              <SmileIcon size={17} />
              Эмоции и позы
            </h2>
            <p className="text-[11px] text-[#bca9d6] mb-2">Нажми на позу, чтобы увидеть её в комнате.</p>
            <div className="grid grid-cols-4 gap-1.5">
              {emotionShowcase.map(em => (
                <button
                  key={em.label}
                  onClick={() => {
                    setPetPose(em.frame, 4000);
                    setActiveTab('home');
                    playSfx('happy');
                  }}
                  className="border border-[#6b46a8] rounded-[10px] p-1 bg-[#170f2b] flex flex-col items-center cursor-pointer hover:border-[#f472b6]"
                >
                  <LumiSprite frame={em.frame} size={46} skin={s.skin} glow={false} />
                  <span className="text-[9px] text-[#e5d7ff]">{em.label}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Sound Controls */}
          <div className="bg-gradient-to-br from-[#21143b] to-[#100b21] border border-[#9e5aff] rounded-[17px] p-[12px] mb-[10px] shadow-[0_0_12px_#9b42ff44]">
            <h2 className="flex items-center gap-1.5 text-[15px] text-white mb-2 font-bold">
              <MusicNoteIcon size={18} />
              Звуковой мир Люми
            </h2>
            <div className="flex gap-2">
              <button
                className="flex items-center justify-center gap-1.5 border border-[#7851a8] bg-[#21143a] text-white rounded-[10px] p-2.5 text-xs flex-1 cursor-pointer"
                onClick={toggleMusic}
              >
                {musicOn ? <MusicNoteIcon size={16} /> : <MusicOffIcon size={16} />}
                <span>{musicOn ? 'Музыка: ВКЛ' : 'Музыка: ВЫКЛ'}</span>
              </button>
              <button
                className="flex items-center justify-center gap-1.5 border border-[#7851a8] bg-[#21143a] text-white rounded-[10px] p-2.5 text-xs flex-1 cursor-pointer"
                onClick={toggleSfx}
              >
                <SparkleIcon size={15} />
                <span>{sfxOn ? 'Эффекты: ВКЛ' : 'Эффекты: ВЫКЛ'}</span>
              </button>
            </div>
          </div>

          {/* Records & Neighbors */}
          <div className="bg-gradient-to-br from-[#21143b] to-[#100b21] border border-[#9e5aff] rounded-[17px] p-[12px] mb-[10px] shadow-[0_0_12px_#9b42ff44]">
            <h2 className="flex items-center gap-1.5 text-[15px] text-white mb-2 font-bold">
              <TrophyIcon size={18} />
              Рекорды
            </h2>
            <div className="space-y-1.5 text-xs">
              {Object.entries({
                coin: 'Монетный дождь',
                jump: 'Fox Jump',
                puzzle: 'Pixel Puzzle',
                rhythm: 'Neon Rhythm',
                fishing: 'Лунная рыбалка',
              }).map(([k, name]) => (
                <div key={k} className="flex justify-between py-0.5">
                  <span className="text-[#d8c8ed]">{name}</span>
                  <b>{s.records[k] || 0}</b>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-gradient-to-br from-[#21143b] to-[#100b21] border border-[#9e5aff] rounded-[17px] p-[12px] mb-[10px] shadow-[0_0_12px_#9b42ff44]">
            <h2 className="flex items-center gap-1.5 text-[15px] text-white mb-2 font-bold">
              <UsersIcon size={17} />
              Социальный уголок
            </h2>
            <div className="space-y-2 text-xs">
              <div className="flex items-center justify-between">
                <span className="flex items-center gap-2"><CatFriendIcon size={24} /> Мико · соседка</span>
                <span className="text-[#f9a8d4]">Друг</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="flex items-center gap-2"><PandaFriendIcon size={24} /> Пон · коллекционер</span>
                <span className="text-[#93c5fd]">Знакомый</span>
              </div>
            </div>
          </div>

          {/* Save & Reset */}
          <div className="bg-gradient-to-br from-[#21143b] to-[#100b21] border border-[#9e5aff] rounded-[17px] p-[12px] mb-[10px] shadow-[0_0_12px_#9b42ff44]">
            <h2 className="text-[15px] text-white mb-2 font-bold">Сохранение</h2>
            <p className="text-xs text-[#bca9d6] mb-3">Прогресс автоматически сохраняется на устройстве.</p>
            {confirmReset ? (
              <div className="flex gap-2">
                <button className="border border-[#f43f5e] bg-[#4c0519] text-white rounded-[10px] px-3 py-2 text-xs flex-1 cursor-pointer" onClick={performReset}>
                  Да, сбросить
                </button>
                <button className="border border-[#7851a8] bg-[#21143a] text-white rounded-[10px] px-3 py-2 text-xs flex-1 cursor-pointer" onClick={() => setConfirmReset(false)}>
                  Отмена
                </button>
              </div>
            ) : (
              <div className="flex gap-2">
                <button
                  className="flex items-center justify-center gap-1.5 border border-[#7851a8] bg-[#21143a] text-white rounded-[10px] px-3 py-2 text-xs flex-1 cursor-pointer"
                  onClick={() => {
                    localStorage.setItem('lumitama-save', JSON.stringify(s));
                    toast('Игра сохранена');
                  }}
                >
                  <SaveIcon size={15} />
                  <span>Сохранить</span>
                </button>
                <button
                  className="flex items-center justify-center gap-1.5 border border-[#7851a8] bg-[#21143a] text-white rounded-[10px] px-3 py-2 text-xs flex-1 cursor-pointer"
                  onClick={() => setConfirmReset(true)}
                >
                  <ResetIcon size={15} />
                  <span>Сбросить</span>
                </button>
              </div>
            )}
          </div>
        </section>
      </main>

      {/* Bottom Navigation with custom neon SVG icons */}
      <nav className="absolute bottom-0 left-0 right-0 h-[76px] p-[7px_7px_max(7px,env(safe-area-inset-bottom))] grid grid-cols-6 gap-[3px] bg-[#10091fee] border-t border-[#9a54e8] z-40 backdrop-blur-[12px] shadow-[0_-8px_25px_#05020d99]">
        {[
          { id: 'home', Icon: PawLogoIcon, label: 'Питомец' },
          { id: 'games', Icon: GamepadIcon, label: 'Игры' },
          { id: 'shop', Icon: GiftIcon, label: 'Магазин' },
          { id: 'quests', Icon: CheckBadgeIcon, label: 'Задания' },
          { id: 'chat', Icon: ChatBubbleIcon, label: 'Чат' },
          { id: 'more', Icon: SparkleIcon, label: 'Ещё' },
        ].map(({ id, Icon, label }) => {
          const isActive = activeTab === id;
          return (
            <button
              key={id}
              className={`border bg-transparent text-[10px] rounded-[12px] flex flex-col items-center justify-center gap-[3px] cursor-pointer transition-all ${
                isActive
                  ? 'text-[#ff9bf3] bg-[#49206b66] border-[#c46aff66] shadow-[inset_0_0_14px_#b64cff33] drop-shadow-[0_0_9px_#f0f]'
                  : 'text-[#cbb9e7] border-transparent hover:bg-[#21143a44]'
              }`}
              onClick={() => {
                setActiveTab(id);
                playSfx('tap');
              }}
            >
              <Icon size={23} />
              <span>{label}</span>
            </button>
          );
        })}
      </nav>

      {/* Toast Notification */}
      <div
        className={`absolute top-[72px] left-1/2 -translate-x-1/2 z-50 bg-[#291447] border border-[#ed81ff] rounded-[18px] p-[9px_14px] text-[12px] shadow-[0_0_18px_#e0f] pointer-events-none transition-all duration-200 whitespace-nowrap ${
          toastShow ? 'opacity-100' : 'opacity-0'
        }`}
      >
        {toastMsg}
      </div>
    </div>
  );
}
