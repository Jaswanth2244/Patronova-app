/* eslint-disable react-native/no-unused-styles, react-hooks/exhaustive-deps */
import { useState, useEffect, useRef, useCallback } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  StatusBar,
  TextInput,
  ActivityIndicator,
  Linking,
  Image,
  RefreshControl,
  Alert,
  Animated,
  Easing,
  Modal,
  KeyboardAvoidingView,
  Platform,
  BackHandler,
} from 'react-native';
import { createClient } from '@supabase/supabase-js';
import * as ImagePicker from 'expo-image-picker';
import * as Location from 'expo-location';
import AsyncStorage from '@react-native-async-storage/async-storage';

const SUPABASE_URL = 'https://rhjmzoxddeucpyhypvoy.supabase.co';
const SUPABASE_KEY = 'sb_publishable_5aiFdXLKwxZ4MYJJ89GZLg_ZSXwVvZ0';
const supabase = createClient(SUPABASE_URL, SUPABASE_KEY, {
  auth: {
    storage: AsyncStorage,
    autoRefreshToken: true,
    persistSession: true,
    detectSessionInUrl: Platform.OS === 'web',
  },
});
const ALLOWED = [
  'image/jpeg',
  'image/jpg',
  'image/png',
  'image/webp',
  'image/heic',
  'image/heif',
];
const CATEGORIES = [
  'restaurant',
  'recharge',
  'electricity',
  'medical',
  'education',
  'other',
];
const CAT_ICON = {
  all: '◎',
  restaurant: '♨',
  recharge: '▣',
  electricity: 'ϟ',
  medical: '✚',
  education: '🎓',
  other: '✦',
};
const EMOJIS = [
  '😊',
  '😂',
  '❤️',
  '👑',
  '🔥',
  '👍',
  '🙏',
  '😍',
  '🎉',
  '💯',
  '😎',
  '🤝',
];
const PROFESSIONS = [
  'Student',
  'Teacher',
  'Doctor',
  'Engineer',
  'Developer',
  'Business',
  'Farmer',
  'Driver',
  'Designer',
  'Govt Employee',
  'Homemaker',
  'Other',
];
const CATEGORY_KEYS = {
  restaurant: [
    'restaurant',
    'food',
    'hotel',
    'cafe',
    'dinner',
    'lunch',
    'pizza',
    'biryani',
  ],
  recharge: ['recharge', 'mobile', 'jio', 'airtel', 'data pack'],
  electricity: ['electricity', 'electric', 'power bill', 'current bill'],
  medical: ['medical', 'hospital', 'medicine', 'doctor', 'pharmacy'],
  education: ['education', 'school', 'college', 'fees', 'tuition', 'book'],
};
const UPI_APPS = [
  {
    id: 'gpay',
    label: 'Google Pay',
    short: 'G Pay',
    bg: '#FFFFFF',
    fg: '#4285F4',
  },
  {
    id: 'phonepe',
    label: 'PhonePe',
    short: 'Pe',
    bg: '#5F259F',
    fg: '#FFFFFF',
  },
  { id: 'paytm', label: 'Paytm', short: 'paytm', bg: '#00B9F1', fg: '#FFFFFF' },
  {
    id: 'other',
    label: 'BHIM / Other',
    short: 'UPI',
    bg: '#0B7A3E',
    fg: '#FFFFFF',
  },
];
const base = (
  bg,
  card,
  text,
  sub,
  border,
  gold,
  btn,
  btnText,
  dark = true
) => ({
  bg,
  card,
  hero: card,
  text,
  sub,
  border,
  gold,
  btn,
  btnText,
  dark,
  banner: dark ? '#241E12' : '#FFF3D6',
  bannerText: dark ? '#E8C87A' : '#7A5A12',
  error: dark ? '#E5534B' : '#C0392B',
  success: dark ? '#4C9A52' : '#2E7D32',
  skeleton: dark ? '#23232B' : '#E8E0CE',
  skeletonHi: dark ? '#34343F' : '#F5EEDC',
});
const THEMES = [
  {
    name: 'Royal Dark',
    ...base(
      '#0E0E11',
      '#15151A',
      '#F5F1E8',
      '#8E8E93',
      '#2A2A31',
      '#C6A15B',
      '#F5F1E8',
      '#111114'
    ),
  },
  {
    name: 'Ivory Light',
    ...base(
      '#F7F3EA',
      '#FFFFFF',
      '#17171C',
      '#6B6B70',
      '#E3DCCB',
      '#A9823F',
      '#17171C',
      '#F5F1E8',
      false
    ),
  },
  {
    name: 'Emerald',
    ...base(
      '#071410',
      '#0E211A',
      '#EAF7F0',
      '#8FB3A4',
      '#1E3D31',
      '#2ECC8F',
      '#2ECC8F',
      '#06251A'
    ),
  },
  {
    name: 'Sapphire',
    ...base(
      '#070D1C',
      '#101A33',
      '#EAF0FF',
      '#93A5CC',
      '#22345E',
      '#5B8CFF',
      '#5B8CFF',
      '#FFFFFF'
    ),
  },
  {
    name: 'Ruby',
    ...base(
      '#180709',
      '#2A0E13',
      '#FFEDEF',
      '#C4939B',
      '#4A1C24',
      '#E5536B',
      '#E5536B',
      '#FFFFFF'
    ),
  },
  {
    name: 'Amethyst',
    ...base(
      '#12081F',
      '#1E1233',
      '#F2EAFF',
      '#AC97CC',
      '#352257',
      '#A678FF',
      '#A678FF',
      '#FFFFFF'
    ),
  },
  {
    name: 'Rose Gold',
    ...base(
      '#FFF5F2',
      '#FFFFFF',
      '#2B1A17',
      '#8A6A63',
      '#F0D8D0',
      '#D98A7A',
      '#2B1A17',
      '#FFF5F2',
      false
    ),
  },
  {
    name: 'Ocean',
    ...base(
      '#04161D',
      '#0A2733',
      '#E6F7FF',
      '#8AB6C4',
      '#17404F',
      '#22B8D8',
      '#22B8D8',
      '#04222B'
    ),
  },
  {
    name: 'Sunset',
    ...base(
      '#1C0E08',
      '#2E1A10',
      '#FFF1E6',
      '#C9A189',
      '#4F2E1B',
      '#FF8A3D',
      '#FF8A3D',
      '#2B1400'
    ),
  },
  {
    name: 'Forest',
    ...base(
      '#0A1408',
      '#15240F',
      '#EFF7E8',
      '#9DB38F',
      '#2A421E',
      '#8BC34A',
      '#8BC34A',
      '#14260A'
    ),
  },
  {
    name: 'Midnight',
    ...base(
      '#0A0A18',
      '#15152B',
      '#ECECFF',
      '#9898C4',
      '#2A2A52',
      '#7C7CFF',
      '#7C7CFF',
      '#FFFFFF'
    ),
  },
  {
    name: 'Sand',
    ...base(
      '#F3EAD8',
      '#FFFAF0',
      '#2A2114',
      '#7D6F57',
      '#E0D2B4',
      '#B08A3E',
      '#2A2114',
      '#F3EAD8',
      false
    ),
  },
  {
    name: 'Peacock',
    ...base(
      '#04181A',
      '#0A2A2E',
      '#E6FFFB',
      '#8AC4BC',
      '#17474D',
      '#14C8B8',
      '#14C8B8',
      '#042B28'
    ),
  },
  {
    name: 'Coral',
    ...base(
      '#FFF1EC',
      '#FFFFFF',
      '#2B1712',
      '#8A665C',
      '#F2D5CB',
      '#FF6B4A',
      '#2B1712',
      '#FFF1EC',
      false
    ),
  },
  {
    name: 'Indigo',
    ...base(
      '#0D0B26',
      '#1A1742',
      '#EEECFF',
      '#A49ED6',
      '#2E2A6B',
      '#6C63FF',
      '#6C63FF',
      '#FFFFFF'
    ),
  },
  {
    name: 'Mint',
    ...base(
      '#EDFAF3',
      '#FFFFFF',
      '#12261C',
      '#5F7D6E',
      '#CFE8DA',
      '#1FA97A',
      '#12261C',
      '#EDFAF3',
      false
    ),
  },
  {
    name: 'Bronze',
    ...base(
      '#171006',
      '#2A1D0E',
      '#FFF3E0',
      '#C4A582',
      '#4D3719',
      '#CD7F32',
      '#CD7F32',
      '#241300'
    ),
  },
  {
    name: 'Lavender',
    ...base(
      '#F4F0FF',
      '#FFFFFF',
      '#211A33',
      '#776D94',
      '#DDD3F5',
      '#8B6FE8',
      '#211A33',
      '#F4F0FF',
      false
    ),
  },
  {
    name: 'Carbon Red',
    ...base(
      '#111111',
      '#1C1C1C',
      '#F5F5F5',
      '#9A9A9A',
      '#333333',
      '#E53935',
      '#E53935',
      '#FFFFFF'
    ),
  },
];
const PAGE_GLOW = {
  home: '#2A2110',
  ranks: '#211A38',
  post: '#123026',
  activity: '#132A3D',
  notifications: '#331627',
  profile: '#2A2110',
  friends: '#123026',
  chat: '#132A3D',
};
const MONTHS = [
  'Jan',
  'Feb',
  'Mar',
  'Apr',
  'May',
  'Jun',
  'Jul',
  'Aug',
  'Sep',
  'Oct',
  'Nov',
  'Dec',
];
const isGmail = (v) =>
  /^[a-zA-Z0-9._%+-]+@gmail\.com$/.test(v.trim().toLowerCase());
const isUpi = (v) =>
  /^[a-zA-Z0-9][a-zA-Z0-9.\-_]{1,}@[a-zA-Z][a-zA-Z0-9.\-]{1,}$/.test(v.trim());
const strongPassword = (v) =>
  v.length >= 8 &&
  /[A-Z]/.test(v) &&
  /[a-z]/.test(v) &&
  /\d/.test(v) &&
  /[^A-Za-z0-9]/.test(v);
const validUsername = (v) => /^[a-z][a-z0-9_]{4,19}$/.test(v) && /\d/.test(v);
const detectCategory = (title) => {
  const t = ' ' + title.toLowerCase() + ' ';
  for (const [cat, keys] of Object.entries(CATEGORY_KEYS)) {
    if (keys.some((k) => t.includes(k))) return cat;
  }
  return 'other';
};
const calcAge = (dob) => {
  const d = new Date(dob),
    now = new Date();
  if (isNaN(d)) return null;
  let age = now.getFullYear() - d.getFullYear();
  if (
    now.getMonth() < d.getMonth() ||
    (now.getMonth() === d.getMonth() && now.getDate() < d.getDate())
  )
    age--;
  return age;
};
const timeAgo = (d) => {
  if (!d) return '';
  const sec = Math.max(
    1,
    Math.floor((Date.now() - new Date(d).getTime()) / 1000)
  );
  if (sec < 60) return sec + 's ago';
  const min = Math.floor(sec / 60);
  if (min < 60) return min + ' min ago';
  const hr = Math.floor(min / 60);
  if (hr < 24) return hr + 'h ago';
  const day = Math.floor(hr / 24);
  if (day < 7) return day + 'd ago';
  return new Date(d).toLocaleDateString('en-IN', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });
};
const shuffleScore = (seed, id) => {
  const str = String(seed) + id;
  let h = 2166136261;
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
};
const base64ToBytes = (b64) => {
  const chars =
    'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/';
  const clean = b64.replace(/[^A-Za-z0-9+/]/g, '');
  const bytes = [];
  for (let i = 0; i < clean.length; i += 4) {
    const a = chars.indexOf(clean[i]),
      b = chars.indexOf(clean[i + 1]),
      c = chars.indexOf(clean[i + 2]),
      d = chars.indexOf(clean[i + 3]);
    bytes.push((a << 2) | (b >> 4));
    if (clean[i + 2] && clean[i + 2] !== '=')
      bytes.push(((b & 15) << 4) | (c >> 2));
    if (clean[i + 3] && clean[i + 3] !== '=') bytes.push(((c & 3) << 6) | d);
  }
  return new Uint8Array(bytes);
};
const payNoteOf = (p) =>
  String(p?.note || p?.payment_note || p?.description || '').trim();

function PrivateImage({ uri, style, resizeMode }) {
  const [signed, setSigned] = useState(null);
  useEffect(() => {
    let alive = true;
    (async () => {
      try {
        const marker = '/storage/v1/object/public/';
        const idx = String(uri || '').indexOf(marker);
        if (idx < 0) return;
        const rest = String(uri)
          .slice(idx + marker.length)
          .split('?')[0];
        const slash = rest.indexOf('/');
        const bucket = rest.slice(0, slash);
        const path = decodeURIComponent(rest.slice(slash + 1));
        const { data } = await supabase.storage
          .from(bucket)
          .createSignedUrl(path, 3600);
        if (alive && data?.signedUrl) setSigned(data.signedUrl);
      } catch (e) {}
    })();
    return () => {
      alive = false;
    };
  }, [uri]);
  return (
    <Image
      source={{ uri: signed || uri }}
      style={style}
      resizeMode={resizeMode || 'cover'}
    />
  );
}
export default function App() {
  const [themeIndex, setThemeIndex] = useState(0);
  const [appearanceMode, setAppearanceMode] = useState('default');
  const c = THEMES[themeIndex];
  const dark = c.dark;
  const s = makeStyles(c);
  const profileLoadedFor = useRef(null);
  const originalUsername = useRef('');
  const msgTimer = useRef(null);
  const toastTimer = useRef(null);
  const typingChannel = useRef(null);
  const typingTimer = useRef(null);
  const lastTypingSent = useRef(0);
  const screenRef = useRef('home');
  const chatWithRef = useRef(null);
  const mutedRef = useRef([]);
  const notifRef = useRef(true);
  const blockedRef = useRef([]);
  const loadDataRef = useRef(null);
  const lastTapRef = useRef({ id: null, time: 0 });
  const sessionRef = useRef(null);
  const orb = useRef(new Animated.Value(0)).current;
  const shimmer = useRef(new Animated.Value(0)).current;
  const bounce = useRef(new Animated.Value(1)).current;
  const heartAnim = useRef(new Animated.Value(1)).current;
  const bigHeartAnim = useRef(new Animated.Value(0)).current;
  const [, setTick] = useState(0);
  const [nowTick, setNowTick] = useState(Date.now());
  const [selectedAt, setSelectedAt] = useState(null);
  const [doubleTapId, setDoubleTapId] = useState(null);
  const [typingFrom, setTypingFrom] = useState(null);
  const [history, setHistory] = useState([]);
  const [chatSearch, setChatSearch] = useState('');
  const [chatMenuUser, setChatMenuUser] = useState(null);
  const [msgMenu, setMsgMenu] = useState(null);
  const [postMenu, setPostMenu] = useState(null);
  const [editDesc, setEditDesc] = useState('');
  const [mutedIds, setMutedIds] = useState([]);
  const [blockedIds, setBlockedIds] = useState([]);
  const [hiddenMsgIds, setHiddenMsgIds] = useState([]);
  const [notifEnabled, setNotifEnabled] = useState(true);
  const [profileTab, setProfileTab] = useState('posts');
  const [feedBack, setFeedBack] = useState('profile');
  const [feedSeed, setFeedSeed] = useState(() => Date.now() + Math.random());
  const [proofImage, setProofImage] = useState(null);
  const [proofBase64, setProofBase64] = useState(null);
  const [proofUploading, setProofUploading] = useState(false);
  const [showSplash, setShowSplash] = useState(true);
  const splashAnim = useRef(new Animated.Value(0)).current;
  const pageAnim = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    Animated.timing(splashAnim, {
      toValue: 1,
      duration: 1800,
      easing: Easing.out(Easing.cubic),
      useNativeDriver: true,
    }).start();
    const timer = setTimeout(() => setShowSplash(false), 2300);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    Animated.loop(
      Animated.sequence([
        Animated.timing(orb, {
          toValue: 1,
          duration: 4200,
          easing: Easing.inOut(Easing.ease),
          useNativeDriver: true,
        }),
        Animated.timing(orb, {
          toValue: 0,
          duration: 4200,
          easing: Easing.inOut(Easing.ease),
          useNativeDriver: true,
        }),
      ])
    ).start();
    Animated.loop(
      Animated.sequence([
        Animated.timing(shimmer, {
          toValue: 1,
          duration: 900,
          useNativeDriver: true,
        }),
        Animated.timing(shimmer, {
          toValue: 0,
          duration: 900,
          useNativeDriver: true,
        }),
      ])
    ).start();
    const timer = setInterval(() => setTick((t) => t + 1), 60000);
    return () => clearInterval(timer);
  }, []);

  const [user, setUser] = useState(null);
  const [authMode, setAuthMode] = useState('login');
  const [recovery, setRecovery] = useState(Platform.OS === 'web' && window.location.hash.includes('type=recovery'));
  const [newPass, setNewPass] = useState('');
  const [confirmPass, setConfirmPass] = useState('');
  const [currentPass, setCurrentPass] = useState('');
  const [legalPage, setLegalPage] = useState(null);
  const [adminReports, setAdminReports] = useState([]);
  const [adminStats, setAdminStats] = useState({
    users: 0,
    bills: 0,
    payments: 0,
  });
  const [showPass, setShowPass] = useState(false);
  const [termsAccepted, setTermsAccepted] = useState(false);
  const [form, setForm] = useState({
    name: '',
    username: '',
    email: '',
    password: '',
    title: '',
    description: '',
    amount: '',
    upi: '',
    payNote: '',
  });
  const [errors, setErrors] = useState({});
  const setF = (k, v) => {
    setForm((prev) => ({
      ...prev,
      [k]: k === 'username' ? v.toLowerCase().replace(/[^a-z0-9_]/g, '') : v,
    }));
    setErrors((prev) => ({ ...prev, [k]: '' }));
    if (k === 'title') setCategory(detectCategory(v));
  };
  const [loading, setLoading] = useState(false);
  const [msg, setMsg] = useState('');
  const [msgType, setMsgType] = useState('info');
  const [toast, setToast] = useState('');
  const [toastType, setToastType] = useState('success');
  const [refreshing, setRefreshing] = useState(false);
  const [dataLoading, setDataLoading] = useState(true);
  const [bills, setBills] = useState([]);
  const [ranksW, setRanksW] = useState([]);
  const [ranksM, setRanksM] = useState([]);
  const [rankAvatars, setRankAvatars] = useState({});
  const [myBills, setMyBills] = useState([]);
  const [myPayments, setMyPayments] = useState([]);
  const [receivedPayments, setReceivedPayments] = useState([]);
  const [directory, setDirectory] = useState([]);
  const [follows, setFollows] = useState([]);
  const [messages, setMessages] = useState([]);
  const [likes, setLikes] = useState([]);
  const [likedAnimId, setLikedAnimId] = useState(null);
  const [viewUser, setViewUser] = useState(null);
  const [viewBills, setViewBills] = useState([]);
  const [feedBills, setFeedBills] = useState([]);
  const [feedOwner, setFeedOwner] = useState(null);
  const [feedCanDelete, setFeedCanDelete] = useState(false);
  const [billPage, setBillPage] = useState(1);
  const [friendSearch, setFriendSearch] = useState('');
  const [chatWith, setChatWith] = useState(null);
  const [chatText, setChatText] = useState('');
  const [emojiOpen, setEmojiOpen] = useState(false);
  const [followListType, setFollowListType] = useState(null);
  const [seenIds, setSeenIds] = useState([]);
  const [openNotif, setOpenNotif] = useState(null);
  const [screen, setScreen] = useState('home');
  const [selected, setSelected] = useState(null);
  const [category, setCategory] = useState('other');
  const [filter, setFilter] = useState('all');
  const [rankTab, setRankTab] = useState('weekly');
  const [upiRevealed, setUpiRevealed] = useState(false);
  const [upiClicked, setUpiClicked] = useState(false);
  const [billImage, setBillImage] = useState(null);
  const [billBase64, setBillBase64] = useState(null);
  const [uploading, setUploading] = useState(false);
  const [calendarOpen, setCalendarOpen] = useState(false);
  const [deleteOpen, setDeleteOpen] = useState(false);
  const [calYear, setCalYear] = useState(2005);
  const [calMonth, setCalMonth] = useState(0);
  const [locating, setLocating] = useState(false);
  const [profile, setProfile] = useState({
    username: '',
    display_name: '',
    age: '',
    location: '',
    bio: '',
    is_private: false,
    date_of_birth: '',
    avatar_url: '',
    profession: 'Other',
    username_changed_at: null,
    seen_notif_ids: '',
  });
  const setP = (k, v) => {
    setProfile((prev) => ({
      ...prev,
      [k]: k === 'username' ? v.toLowerCase().replace(/[^a-z0-9_]/g, '') : v,
    }));
    setErrors((prev) => ({ ...prev, [k]: '' }));
  };

  useEffect(() => {
    pageAnim.setValue(0);
    Animated.timing(pageAnim, {
      toValue: 1,
      duration: 380,
      easing: Easing.out(Easing.cubic),
      useNativeDriver: true,
    }).start();
  }, [screen, selected, authMode]);

  const liveRanksW = ranksW.filter((r) => rankAvatars[r.username]);
  const liveRanksM = ranksM.filter((r) => rankAvatars[r.username]);
  const ranks = rankTab === 'weekly' ? liveRanksW : liveRanksM;
  const paidBillIds = [
    ...myPayments.filter((p) => p.status !== 'rejected').map((p) => p.bill_id),
    ...receivedPayments
      .filter((p) => p.status !== 'rejected')
      .map((p) => p.bill_id),
  ];
  const shownBills = (
    filter === 'all' ? bills : bills.filter((b) => b.category === filter)
  )
    .filter(
      (b) => !paidBillIds.includes(b.id) && !blockedIds.includes(b.requester_id)
    )
    .sort((a, b) => {
      const freshA =
        Date.now() - new Date(a.created_at).getTime() < 3600000 ? 0 : 1;
      const freshB =
        Date.now() - new Date(b.created_at).getTime() < 3600000 ? 0 : 1;
      if (freshA !== freshB) return freshA - freshB;
      return (
        shuffleScore((user?.id || '') + feedSeed, a.id) -
        shuffleScore((user?.id || '') + feedSeed, b.id)
      );
    });
  const totalPaid = myPayments
    .filter((p) => p.status === 'confirmed')
    .reduce((sum, p) => sum + Number(p.amount || 0), 0);
  const pendingPaid = myPayments
    .filter((p) => p.status === 'pending')
    .reduce((sum, p) => sum + Number(p.amount || 0), 0);
  const pendingApprovals = receivedPayments.filter(
    (p) => p.status === 'pending'
  ).length;
  const paidPosts = myPayments
    .filter((p) => p.status !== 'rejected' && p.bills)
    .map((p) => ({
      ...p.bills,
      payment_status: p.status,
      paid_at: p.created_at,
    }));
  const myRank = liveRanksW.findIndex((r) => r.username === profile.username);
  const fmtDate = (d) =>
    d
      ? new Date(d).toLocaleDateString('en-IN', {
          day: 'numeric',
          month: 'short',
          year: 'numeric',
        })
      : '';
  const fmtTime = (d) =>
    d
      ? new Date(d).toLocaleTimeString('en-IN', {
          hour: 'numeric',
          minute: '2-digit',
        })
      : '';
  const maskUpi = (upi) => {
    const [id, bank] = String(upi || '').split('@');
    return id.slice(0, 4) + '••••@' + (bank || '');
  };
  const notify = (text, type = 'info', autoHide = false) => {
    setMsg(text);
    setMsgType(type);
    if (msgTimer.current) clearTimeout(msgTimer.current);
    if (autoHide) msgTimer.current = setTimeout(() => setMsg(''), 2000);
  };
  const showToast = (text, type = 'success') => {
    setToast(text);
    setToastType(type);
    if (toastTimer.current) clearTimeout(toastTimer.current);
    toastTimer.current = setTimeout(() => setToast(''), 2000);
  };
  const remainingSec = selectedAt
    ? Math.max(0, 600 - Math.floor((nowTick - selectedAt) / 1000))
    : 600;
  const remainingText =
    Math.floor(remainingSec / 60) +
    ':' +
    String(remainingSec % 60).padStart(2, '0');

  const acceptedFollows = follows.filter(
    (f) => !f.status || f.status === 'accepted'
  );
  const followingIds = acceptedFollows
    .filter((f) => f.follower_id === user?.id)
    .map((f) => f.following_id);
  const followerIds = acceptedFollows
    .filter((f) => f.following_id === user?.id)
    .map((f) => f.follower_id);
  const requestedIds = follows
    .filter((f) => f.follower_id === user?.id && f.status === 'pending')
    .map((f) => f.following_id);
  const incomingRequests = follows.filter(
    (f) =>
      f.following_id === user?.id &&
      f.status === 'pending' &&
      !blockedIds.includes(f.follower_id)
  );
  const followerCount = followerIds.length;
  const isConnected = (personId) =>
    !blockedIds.includes(personId) &&
    (followingIds.includes(personId) || followerIds.includes(personId));
  const personById = (id) => directory.find((p) => p.id === id);
  const myBillIds = myBills.map((b) => b.id);

  const notifications = [
    ...incomingRequests.map((f) => {
      const p = personById(f.follower_id);
      return {
        id: 'req' + f.id,
        icon: '👥',
        type: 'request',
        followId: f.id,
        title: '@' + (p?.username || 'A Patron') + ' requested to follow you',
        sub: (p?.display_name || '') + ' · ' + timeAgo(f.created_at),
        date: f.created_at,
      };
    }),
    ...acceptedFollows
      .filter(
        (f) =>
          f.following_id === user?.id && !blockedIds.includes(f.follower_id)
      )
      .map((f) => {
        const p = personById(f.follower_id);
        return {
          id: 'f' + f.id,
          icon: '👥',
          title:
            '@' +
            (p?.username || 'A Patron') +
            (followingIds.includes(f.follower_id)
              ? ' followed you back'
              : ' is following you'),
          sub:
            'Tap Follow back in Friends · ' +
            timeAgo(f.accepted_at || f.created_at),
          date: f.accepted_at || f.created_at,
        };
      }),
    ...acceptedFollows
      .filter((f) => f.follower_id === user?.id)
      .map((f) => {
        const p = personById(f.following_id);
        return {
          id: 'acc' + f.id,
          icon: '✅',
          title:
            '@' + (p?.username || 'A Patron') + ' accepted your follow request',
          sub:
            'You can message now · ' + timeAgo(f.accepted_at || f.created_at),
          date: f.accepted_at || f.created_at,
        };
      }),
    ...likes
      .filter(
        (l) =>
          myBillIds.includes(l.bill_id) &&
          l.user_id !== user?.id &&
          !blockedIds.includes(l.user_id)
      )
      .map((l) => {
        const p = personById(l.user_id);
        const bill = myBills.find((b) => b.id === l.bill_id);
        return {
          id: 'like' + l.id,
          icon: '❤️',
          title: '@' + (p?.username || 'A Patron') + ' liked your post',
          sub: (bill?.title || 'Bill') + ' · ' + timeAgo(l.created_at),
          date: l.created_at,
        };
      }),
    ...receivedPayments
      .filter((p) => p.status !== 'rejected')
      .map((p) => ({
        id: 'r' + p.id + p.status,
        icon: '👑',
        title:
          p.status === 'confirmed'
            ? (p.profiles?.display_name || 'A Patron') + ' paid your bill'
            : (p.profiles?.display_name || 'A Patron') +
              ' paid, approve in Activity',
        sub:
          (p.bills?.title || 'Bill') +
          ' · ₹' +
          p.amount +
          (payNoteOf(p) ? ' · “' + payNoteOf(p) + '”' : '') +
          ' · ' +
          timeAgo(p.created_at),
        date: p.created_at,
      })),
    ...myPayments.map((p) => {
      const owner = p.bills?.profiles;
      const ownerName = owner?.username
        ? '@' + owner.username
        : owner?.display_name || 'the user';
      return {
        id: 'p' + p.id + p.status,
        icon: p.status === 'rejected' ? '✕' : '✅',
        title:
          p.status === 'confirmed'
            ? 'You paid ' + (owner?.display_name || 'a user') + "'s bill"
            : p.status === 'rejected'
            ? 'Bill was rejected by ' + ownerName
            : 'Payment pending approval',
        sub:
          (p.bills?.title || 'Bill') +
          ' · ₹' +
          p.amount +
          (payNoteOf(p) ? ' · “' + payNoteOf(p) + '”' : '') +
          (p.status === 'rejected' ? ' · Bill is open again in feed' : '') +
          ' · ' +
          timeAgo(p.created_at),
        date: p.created_at,
      };
    }),
    ...myBills
      .filter((b) => b.status === 'open')
      .map((b) => ({
        id: 'o' + b.id,
        icon: '⏳',
        title: 'Your bill is live',
        sub: b.title + ' · ₹' + b.amount + ' · ' + timeAgo(b.created_at),
        date: b.created_at,
      })),
  ].sort((a, b) => new Date(b.date) - new Date(a.date));
  const unseenCount = notifEnabled
    ? notifications.filter((n) => !seenIds.includes(n.id)).length
    : 0;
  const unreadChats =
    user && notifEnabled
      ? new Set(
          messages
            .filter(
              (m) =>
                m.receiver_id === user.id &&
                !m.is_read &&
                !mutedIds.includes(m.sender_id) &&
                isConnected(m.sender_id)
            )
            .map((m) => m.sender_id)
        ).size
      : 0;

  const applyProfile = (p) => {
    profileLoadedFor.current = p.id;
    originalUsername.current = p.username || '';
    if (p.avatar_url) Image.prefetch(p.avatar_url);
    setSeenIds(
      p.seen_notif_ids ? p.seen_notif_ids.split(',').filter(Boolean) : []
    );
    setNotifEnabled(p.notif_enabled !== false);
    notifRef.current = p.notif_enabled !== false;
    const muted = p.muted_ids ? p.muted_ids.split(',').filter(Boolean) : [];
    setMutedIds(muted);
    mutedRef.current = muted;
    const blocked = p.blocked_ids
      ? p.blocked_ids.split(',').filter(Boolean)
      : [];
    setBlockedIds(blocked);
    blockedRef.current = blocked;
    setHiddenMsgIds(
      p.hidden_msg_ids ? p.hidden_msg_ids.split(',').filter(Boolean) : []
    );
    setProfile({
      ...p,
      age: p.age ? String(p.age) : '',
      date_of_birth: p.date_of_birth || '',
      avatar_url: p.avatar_url || '',
      bio: p.bio || '',
      is_private: !!p.is_private,
      profession: p.profession || 'Other',
      seen_notif_ids: p.seen_notif_ids || '',
    });
  };

  const loadData = useCallback(async () => {
    if (!user) return;
    try {
      if (sessionRef.current) {
        const { data: sessionRow } = await supabase
          .from('profiles')
          .select('active_session_id')
          .eq('id', user.id)
          .maybeSingle();
        if (
          sessionRow?.active_session_id &&
          sessionRow.active_session_id !== sessionRef.current
        ) {
          sessionRef.current = null;
          await supabase.auth.signOut();
          setUser(null);
          screenRef.current = 'home';
          setScreen('home');
          setHistory([]);
          showToast('Logged out, account opened in another device', 'error');
          return;
        }
      }
      const dirRes = await supabase
        .from('public_profiles')
        .select(
          'id,username,display_name,avatar_url,age,location,profession,bio,is_private,followers_count,following_count'
        )
        .order('display_name')
        .limit(200);
      const people = dirRes.data || [];
      setDirectory(people);
      const byId = {};
      const byUsername = {};
      people.forEach((p) => {
        byId[p.id] = p;
        byUsername[p.username] = p;
        if (p.avatar_url) Image.prefetch(p.avatar_url);
      });
      setRankAvatars(byUsername);
      const [b, rw, rm, mb, mpRaw, fol, msgs] = await Promise.all([
        supabase
          .from('bills')
          .select('*')
          .eq('status', 'open')
          .order('created_at', { ascending: false })
          .limit(billPage * 15),
        supabase.from('leaderboard_weekly').select('*').limit(20),
        supabase.from('leaderboard_monthly').select('*').limit(20),
        supabase
          .from('bills')
          .select('*')
          .eq('requester_id', user.id)
          .order('created_at', { ascending: false })
          .limit(60),
        supabase
          .from('payments')
          .select('*')
          .order('created_at', { ascending: false })
          .limit(200),
        supabase
          .from('follows')
          .select('*')
          .or('follower_id.eq.' + user.id + ',following_id.eq.' + user.id),
        supabase
          .from('messages')
          .select('*')
          .or('sender_id.eq.' + user.id + ',receiver_id.eq.' + user.id)
          .order('created_at', { ascending: false })
          .limit(100),
      ]);
      let feedData = [];
      if (b.error) notify('Feed error: ' + b.error.message, 'error');
      else {
        feedData = (b.data || []).map((bill) => ({
          ...bill,
          profiles: byId[bill.requester_id] || {
            username: 'patron',
            display_name: 'Patronova User',
            avatar_url: '',
            profession: 'Other',
            location: '',
            bio: '',
            is_private: false,
          },
        }));
        setBills(feedData);
        feedData.forEach((bill) => {
          if (bill.image_url && !bill.image_url.includes('placeholder'))
            Image.prefetch(bill.image_url);
        });
      }
      if (!rw.error) setRanksW(rw.data || []);
      if (!rm.error) setRanksM(rm.data || []);
      const myData = !mb.error ? mb.data || [] : [];
      if (!mb.error) setMyBills(myData);
      const allPayments = !mpRaw.error ? mpRaw.data || [] : [];
      const paymentBillIds = [
        ...new Set(allPayments.map((p) => p.bill_id).filter(Boolean)),
      ];
      let paymentBills = [];
      if (paymentBillIds.length) {
        const pb = await supabase
          .from('bills')
          .select('*')
          .in('id', paymentBillIds)
          .limit(200);
        if (!pb.error) paymentBills = pb.data || [];
      }
      const billById = {};
      paymentBills.forEach((bill) => {
        billById[bill.id] = {
          ...bill,
          profiles: byId[bill.requester_id] || null,
        };
      });
      myData.forEach((bill) => {
        billById[bill.id] = { ...bill, profiles: byId[user.id] || null };
      });
      const enriched = allPayments.map((p) => ({
        ...p,
        note: payNoteOf(p),
        bills: billById[p.bill_id] || null,
        profiles: byId[p.payer_id] || null,
      }));
      setMyPayments(enriched.filter((p) => p.payer_id === user.id));
      setReceivedPayments(
        enriched.filter(
          (p) => p.payer_id !== user.id && p.bills?.requester_id === user.id
        )
      );
      if (!fol.error) setFollows(fol.data || []);
      if (!msgs.error) setMessages([...(msgs.data || [])].reverse());
      const likeIds = [
        ...new Set([...feedData.map((x) => x.id), ...myData.map((x) => x.id)]),
      ];
      if (likeIds.length) {
        const lk = await supabase
          .from('likes')
          .select('*')
          .in('bill_id', likeIds)
          .limit(500);
        if (!lk.error) setLikes(lk.data || []);
      } else setLikes([]);
      if (profileLoadedFor.current !== user.id) {
        const p = await supabase
          .from('profiles')
          .select('*')
          .eq('id', user.id)
          .single();
        if (p.data) applyProfile(p.data);
      }
    } catch (e) {
      notify('Loading error: ' + e.message, 'error');
    }
    setDataLoading(false);
  }, [user, billPage]);
  loadDataRef.current = loadData;

  useEffect(() => {
    loadData();
  }, [loadData, screen]);
  useEffect(() => {
      const { data: listener } = supabase.auth.onAuthStateChange((event) => {
      if (event === 'PASSWORD_RECOVERY') setRecovery(true);
    });
    (async () => {
      const { data } = await supabase.auth.getSession();
      const u = data?.session?.user;
      if (!u) return;
      const { data: prof } = await supabase
        .from('profiles')
        .select('*')
        .eq('id', u.id)
        .maybeSingle();
      if (!prof) {
        await supabase.auth.signOut();
        return;
      }
      sessionRef.current = prof.active_session_id || null;
      applyProfile(prof);
      setDataLoading(true);
      setUser(u);
    })();
  }, []);
  useEffect(() => {
    if (!user) return;
    const timer = setInterval(() => {
      if (loadDataRef.current) loadDataRef.current();
    }, 8000);
    return () => clearInterval(timer);
  }, [user]);
  useEffect(() => {
    if (!selected) return;
    setNowTick(Date.now());
    const timer = setInterval(() => setNowTick(Date.now()), 1000);
    return () => clearInterval(timer);
  }, [selected]);
  useEffect(() => {
    if (selected && selectedAt && remainingSec <= 0) {
      showToast('Reservation expired', 'error');
      closeBill();
    }
  }, [remainingSec, selected]);
  async function markChatRead(personId) {
    setMessages((prev) =>
      prev.map((m) => {
        if (m.sender_id === personId && m.receiver_id === user.id)
          return { ...m, is_read: true };
        return m;
      })
    );
    await supabase
      .from('messages')
      .update({ is_read: true })
      .eq('sender_id', personId)
      .eq('receiver_id', user.id)
      .eq('is_read', false);
  }
  useEffect(() => {
    if (!user || screen !== 'chatDetail' || !chatWith) return;
    const fetchChat = async () => {
      const { data } = await supabase
        .from('messages')
        .select('*')
        .or(
          'and(sender_id.eq.' +
            user.id +
            ',receiver_id.eq.' +
            chatWith.id +
            '),and(sender_id.eq.' +
            chatWith.id +
            ',receiver_id.eq.' +
            user.id +
            ')'
        )
        .order('created_at', { ascending: true })
        .limit(200);
      if (data) {
        const readData = data.map((m) =>
          m.sender_id === chatWith.id && m.receiver_id === user.id
            ? { ...m, is_read: true }
            : m
        );
        setMessages((prev) => {
          const others = prev.filter(
            (m) =>
              !(
                (m.sender_id === user.id && m.receiver_id === chatWith.id) ||
                (m.sender_id === chatWith.id && m.receiver_id === user.id)
              )
          );
          return [...others, ...readData].sort(
            (a, b) => new Date(a.created_at) - new Date(b.created_at)
          );
        });
        if (data.some((m) => m.sender_id === chatWith.id && !m.is_read))
          markChatRead(chatWith.id);
      }
    };
    fetchChat();
    const timer = setInterval(fetchChat, 2000);
    return () => clearInterval(timer);
  }, [user, screen, chatWith]);

  useEffect(() => {
    if (!user) return;
    const channel = supabase
      .channel('patronova-live-' + user.id)
      .on(
        'postgres_changes',
        { event: 'INSERT', schema: 'public', table: 'messages' },
        (payload) => {
          const m = payload.new;
          if (m.sender_id === user.id || m.receiver_id === user.id) {
            if (blockedRef.current.includes(m.sender_id)) return;
            const inChat =
              screenRef.current === 'chatDetail' &&
              chatWithRef.current?.id === m.sender_id;
            const shown =
              m.receiver_id === user.id && inChat ? { ...m, is_read: true } : m;
            setMessages((prev) => {
              if (prev.some((x) => x.id === m.id)) return prev;
              return [...prev, shown];
            });
            if (m.receiver_id === user.id) {
              setTypingFrom(null);
              if (inChat) markChatRead(m.sender_id);
              else if (
                notifRef.current &&
                !mutedRef.current.includes(m.sender_id)
              )
                showToast('New message received 💬');
            }
          }
        }
      )
      .on('broadcast', { event: 'typing' }, ({ payload }) => {
        if (
          payload.to === user.id &&
          !blockedRef.current.includes(payload.from)
        ) {
          setTypingFrom(payload.from);
          if (typingTimer.current) clearTimeout(typingTimer.current);
          typingTimer.current = setTimeout(() => setTypingFrom(null), 2500);
        }
      })
      .on(
        'postgres_changes',
        { event: 'INSERT', schema: 'public', table: 'payments' },
        (payload) => {
          if (payload.new.payer_id !== user.id && notifRef.current)
            showToast('Payment approval needed 👑');
          if (loadDataRef.current) loadDataRef.current();
        }
      )
      .on(
        'postgres_changes',
        { event: 'UPDATE', schema: 'public', table: 'payments' },
        (payload) => {
          if (
            payload.new.payer_id === user.id &&
            payload.new.status === 'rejected' &&
            notifRef.current
          )
            showToast('Bill was rejected by the user', 'error');
          if (
            payload.new.payer_id === user.id &&
            payload.new.status === 'confirmed' &&
            notifRef.current
          )
            showToast('Payment confirmed ♛');
          if (loadDataRef.current) loadDataRef.current();
        }
      )
      .on(
        'postgres_changes',
        { event: '*', schema: 'public', table: 'payments' },
        () => {
          if (loadDataRef.current) loadDataRef.current();
        }
      )
      .on(
        'postgres_changes',
        { event: '*', schema: 'public', table: 'likes' },
        () => {
          if (loadDataRef.current) loadDataRef.current();
        }
      )
      .on(
        'postgres_changes',
        { event: '*', schema: 'public', table: 'follows' },
        () => {
          if (loadDataRef.current) loadDataRef.current();
        }
      )
      .on(
        'postgres_changes',
        { event: '*', schema: 'public', table: 'bills' },
        () => {
          if (loadDataRef.current) loadDataRef.current();
        }
      )
      .subscribe();
    typingChannel.current = channel;
    return () => {
      supabase.removeChannel(channel);
    };
  }, [user]);

  const onRefresh = async () => {
    setRefreshing(true);
    setFeedSeed(Date.now() + Math.random());
    setDataLoading(true);
    await loadData();
    setRefreshing(false);
  };
  const go = (scr) => {
    setHistory((prev) =>
      screenRef.current === scr ? prev : [...prev, screenRef.current]
    );
    screenRef.current = scr;
    setScreen(scr);
    setMsg('');
    setErrors({});
    if (scr === 'home') setFeedSeed(Date.now() + Math.random());
    if (scr === 'profile' || scr === 'settings' || scr === 'profileSettings') {
      profileLoadedFor.current = null;
      setDataLoading(false);
    }
    bounce.setValue(0.7);
    Animated.spring(bounce, {
      toValue: 1,
      friction: 4,
      tension: 120,
      useNativeDriver: true,
    }).start();
  };
  useEffect(() => {
    const sub = BackHandler.addEventListener('hardwareBackPress', () => {
      if (selected) {
        closeBill();
        return true;
      }
      if (screenRef.current === 'postFeed') {
        go(feedBack);
        return true;
      }
      if (history.length) {
        const prev = history[history.length - 1];
        setHistory((h) => h.slice(0, -1));
        screenRef.current = prev;
        setScreen(prev);
        return true;
      }
      return false;
    });
    return () => sub.remove();
  }, [history, selected, feedBack]);

  async function reportTarget(reportedUserId, billId, reason) {
    const { error } = await supabase.from('reports').insert({
      reporter_id: user.id,
      reported_user_id: reportedUserId || null,
      bill_id: billId || null,
      reason,
    });
    showToast(
      error ? 'Report failed, try again' : 'Report sent, thank you',
      error ? 'error' : 'success'
    );
  }
  function openReport(person, bill) {
    if (Platform.OS === 'web') {
      const fake = window.confirm(
        'Why are you reporting?\n\nOK = Fake bill / scam\nCancel = Spam / abuse'
      );
      return reportTarget(
        person?.id,
        bill?.id,
        fake ? 'Fake bill / scam' : 'Spam / abuse'
      );
    }
    Alert.alert('Report', 'Why are you reporting?', [
      {
        text: 'Fake bill / scam',
        onPress: () => reportTarget(person?.id, bill?.id, 'Fake bill / scam'),
      },
      {
        text: 'Spam / abuse',
        onPress: () => reportTarget(person?.id, bill?.id, 'Spam / abuse'),
      },
      { text: 'Cancel', style: 'cancel' },
    ]);
  }
  async function toggleBlock(person) {
    if (!person || person.id === user.id) return;
    const isBlocked = blockedIds.includes(person.id);
    const next = isBlocked
      ? blockedIds.filter((id) => id !== person.id)
      : [...blockedIds, person.id];
    setBlockedIds(next);
    blockedRef.current = next;
    showToast(
      isBlocked
        ? 'Unblocked @' + person.username
        : 'Blocked @' + person.username
    );
    await supabase
      .from('profiles')
      .update({ blocked_ids: next.join(',') })
      .eq('id', user.id);
    if (!isBlocked) {
      const rows = follows.filter(
        (f) =>
          (f.follower_id === user.id && f.following_id === person.id) ||
          (f.follower_id === person.id && f.following_id === user.id)
      );
      setFollows((prev) =>
        prev.filter((f) => !rows.some((r) => r.id === f.id))
      );
      for (const row of rows)
        await supabase.from('follows').delete().eq('id', row.id);
      if (
        screenRef.current === 'userProfile' ||
        screenRef.current === 'chatDetail'
      )
        go('home');
    }
    loadData();
  }
  function confirmBlock(person) {
    if (blockedIds.includes(person.id)) return toggleBlock(person);
    askConfirm(
      'Block @' + person.username + '?',
      'Their posts, messages and follow will be removed for you.',
      'Block',
      () => toggleBlock(person)
    );
  }

  async function openUserProfile(person) {
    if (!person) return;
    if (person.id === user.id) return go('profile');
    if (blockedIds.includes(person.id))
      return showToast('This user is blocked', 'error');
    const fresh = directory.find((p) => p.id === person.id) || person;
    setViewUser(fresh);
    setViewBills([]);
    go('userProfile');
    if (fresh.is_private && !followingIds.includes(fresh.id)) return;
    const { data } = await supabase
      .from('bills')
      .select('*')
      .eq('requester_id', fresh.id)
      .order('created_at', { ascending: false })
      .limit(60);
    setViewBills(data || []);
  }
  function openPostFeed(owner, posts, canDelete, clickedId) {
    const ordered = clickedId
      ? [
          ...posts.filter((p) => p.id === clickedId),
          ...posts.filter((p) => p.id !== clickedId),
        ]
      : posts;
    setFeedBack(
      screenRef.current === 'postFeed' ? 'profile' : screenRef.current
    );
    setFeedOwner(owner);
    setFeedBills(ordered);
    setFeedCanDelete(canDelete);
    go('postFeed');
  }
  async function deletePost(bill) {
    askConfirm(
      'Delete Post?',
      'Are you sure you want to delete this post?',
      'Delete',
      async () => {
        setFeedBills((prev) => prev.filter((b) => b.id !== bill.id));
        setMyBills((prev) => prev.filter((b) => b.id !== bill.id));
        setBills((prev) => prev.filter((b) => b.id !== bill.id));
        showToast('Post deleted successfully');
        const { error } = await supabase
          .from('bills')
          .delete()
          .eq('id', bill.id)
          .eq('requester_id', user.id);
        if (error) showToast(error.message, 'error');
        loadData();
      }
    );
  }
  async function markNotifSeen(n) {
    if (seenIds.includes(n.id)) return;
    const next = [...seenIds, n.id];
    setSeenIds(next);
    supabase
      .from('profiles')
      .update({ seen_notif_ids: next.join(',') })
      .eq('id', user.id)
      .then(() => {});
  }
  async function markAllRead() {
    const next = notifications.map((n) => n.id);
    setSeenIds(next);
    showToast('All notifications read');
    await supabase
      .from('profiles')
      .update({ seen_notif_ids: next.join(',') })
      .eq('id', user.id);
  }

  async function toggleLike(bill) {
    const mine = likes.find(
      (l) => l.bill_id === bill.id && l.user_id === user.id
    );
    setLikedAnimId(bill.id);
    heartAnim.setValue(0.5);
    Animated.spring(heartAnim, {
      toValue: 1,
      friction: 3,
      tension: 160,
      useNativeDriver: true,
    }).start();
    if (mine) {
      setLikes((prev) => prev.filter((l) => l.id !== mine.id));
      setBills((prev) =>
        prev.map((b) => {
          if (b.id === bill.id)
            return { ...b, likes_count: Math.max((b.likes_count || 1) - 1, 0) };
          return b;
        })
      );
      await supabase.from('likes').delete().eq('id', mine.id);
    } else {
      const temp = {
        id: 'temp' + Date.now(),
        bill_id: bill.id,
        user_id: user.id,
        created_at: new Date().toISOString(),
      };
      setLikes((prev) => [...prev, temp]);
      setBills((prev) =>
        prev.map((b) => {
          if (b.id === bill.id)
            return { ...b, likes_count: (b.likes_count || 0) + 1 };
          return b;
        })
      );
      const { data, error } = await supabase
        .from('likes')
        .insert({ bill_id: bill.id, user_id: user.id })
        .select()
        .single();
      if (error) setLikes((prev) => prev.filter((l) => l.id !== temp.id));
      else
        setLikes((prev) =>
          prev.map((l) => {
            if (l.id === temp.id) return data;
            return l;
          })
        );
    }
  }
  function handleDoubleTap(bill) {
    const now = Date.now();
    if (
      lastTapRef.current.id === bill.id &&
      now - lastTapRef.current.time < 320
    ) {
      lastTapRef.current = { id: null, time: 0 };
      setDoubleTapId(bill.id);
      bigHeartAnim.setValue(0);
      Animated.sequence([
        Animated.spring(bigHeartAnim, {
          toValue: 1,
          friction: 4,
          tension: 140,
          useNativeDriver: true,
        }),
        Animated.timing(bigHeartAnim, {
          toValue: 0,
          duration: 450,
          delay: 250,
          useNativeDriver: true,
        }),
      ]).start(() => setDoubleTapId(null));
      const liked = likes.some(
        (l) => l.bill_id === bill.id && l.user_id === user.id
      );
      if (!liked) toggleLike(bill);
    } else {
      lastTapRef.current = { id: bill.id, time: now };
    }
  }

  const orbStyle = {
    transform: [
      {
        translateY: orb.interpolate({
          inputRange: [0, 1],
          outputRange: [0, -26],
        }),
      },
      {
        translateX: orb.interpolate({
          inputRange: [0, 1],
          outputRange: [0, 18],
        }),
      },
      {
        scale: orb.interpolate({ inputRange: [0, 1], outputRange: [1, 1.12] }),
      },
    ],
    opacity: orb.interpolate({ inputRange: [0, 1], outputRange: [0.5, 0.85] }),
  };
  const pageStyle = {
    flex: 1,
    opacity: pageAnim,
    transform: [
      {
        translateY: pageAnim.interpolate({
          inputRange: [0, 1],
          outputRange: [26, 0],
        }),
      },
      {
        scale: pageAnim.interpolate({
          inputRange: [0, 1],
          outputRange: [0.985, 1],
        }),
      },
    ],
  };
  const Background = ({ page }) => (
    <View
      pointerEvents="none"
      style={[StyleSheet.absoluteFill, { zIndex: -1 }]}>
      <Animated.View
        style={[
          s.orbBig,
          { backgroundColor: dark ? PAGE_GLOW[page] || c.gold : c.banner },
          orbStyle,
        ]}
      />
      <Animated.View
        style={[
          s.orbSmall,
          { backgroundColor: dark ? '#1C1C26' : '#FFFFFF' },
          orbStyle,
        ]}
      />
      <View style={[s.orbRing, { borderColor: c.gold }]} />
    </View>
  );
  const Toast = () =>
    toast ? (
      <View
        pointerEvents="none"
        style={[s.toast, toastType === 'error' && { borderColor: c.error }]}>
        <Text
          style={[s.toastText, toastType === 'error' && { color: c.error }]}>
          {toast}
        </Text>
      </View>
    ) : null;
  const shimmerOpacity = shimmer.interpolate({
    inputRange: [0, 1],
    outputRange: [0.45, 1],
  });
  const Skel = ({ style }) => (
    <Animated.View style={[style, { opacity: shimmerOpacity }]} />
  );
  const SkeletonPage = ({ page }) => {
    const line = (w, h = 14, mt = 0) => (
      <Skel style={[s.skelLine, { width: w, height: h, marginTop: mt }]} />
    );
    const rowCard = (key) => (
      <View key={key} style={s.card}>
        <View style={{ flexDirection: 'row', alignItems: 'center' }}>
          <Skel style={s.skelAvatar} />
          <View style={{ flex: 1 }}>
            {line('55%')}
            {line('38%', 12, 8)}
          </View>
          <Skel
            style={[s.skelLine, { width: 54, height: 28, borderRadius: 14 }]}
          />
        </View>
      </View>
    );
    if (page === 'ranks')
      return (
        <View>
          {line('55%', 26, 0)}
          <View style={[s.hero, { marginTop: 18 }]}>
            {line('45%', 12, 0)}
            <View
              style={{
                flexDirection: 'row',
                alignItems: 'center',
                marginTop: 16,
              }}>
              <Skel
                style={[
                  s.skelAvatar,
                  { width: 54, height: 54, borderRadius: 27 },
                ]}
              />
              <View style={{ flex: 1 }}>
                {line('60%', 20, 0)}
                {line('45%', 13, 8)}
              </View>
            </View>
          </View>
          {[1, 2, 3, 4].map(rowCard)}
        </View>
      );
    if (page === 'friends' || page === 'chat')
      return (
        <View>
          {line('45%', 26, 0)}
          <Skel
            style={[
              s.skelLine,
              {
                width: '100%',
                height: 52,
                borderRadius: 12,
                marginVertical: 18,
              },
            ]}
          />
          {line('50%', 17, 0)}
          <View style={{ height: 14 }} />
          {[1, 2, 3, 4, 5].map(rowCard)}
        </View>
      );
    if (page === 'chatDetail')
      return (
        <View>
          <View
            style={{
              flexDirection: 'row',
              alignItems: 'center',
              marginBottom: 22,
            }}>
            <Skel style={s.skelAvatar} />
            <View style={{ flex: 1 }}>
              {line('45%')}
              {line('30%', 12, 8)}
            </View>
          </View>
          {[1, 2, 3, 4].map((i) => (
            <Skel
              key={i}
              style={[
                s.skelLine,
                {
                  width: i % 2 ? '58%' : '68%',
                  height: 46,
                  borderRadius: 18,
                  alignSelf: i % 2 ? 'flex-end' : 'flex-start',
                  marginBottom: 14,
                },
              ]}
            />
          ))}
        </View>
      );
    if (page === 'notifications')
      return (
        <View>
          {line('60%', 26, 0)}
          <View style={{ height: 18 }} />
          {[1, 2, 3, 4, 5].map(rowCard)}
        </View>
      );
    if (page === 'activity')
      return (
        <View>
          {line('55%', 26, 0)}
          <View style={[s.statsRow, { marginTop: 18 }]}>
            {[1, 2, 3].map((i) => (
              <Skel
                key={i}
                style={[
                  s.skelLine,
                  {
                    flex: 1,
                    height: 76,
                    borderRadius: 16,
                    marginHorizontal: 4,
                  },
                ]}
              />
            ))}
          </View>
          {line('45%', 17, 0)}
          <View style={{ height: 14 }} />
          {[1, 2, 3].map(rowCard)}
        </View>
      );
    if (page === 'profile' || page === 'userProfile')
      return (
        <View>
          {line('50%', 24, 0)}
          <View
            style={{
              flexDirection: 'row',
              alignItems: 'center',
              marginTop: 20,
            }}>
            <Skel
              style={[
                s.skelAvatar,
                { width: 84, height: 84, borderRadius: 42 },
              ]}
            />
            <View
              style={{
                flex: 1,
                flexDirection: 'row',
                justifyContent: 'space-around',
              }}>
              {[1, 2, 3].map((i) => (
                <View key={i} style={{ alignItems: 'center' }}>
                  {line(34, 18, 0)}
                  {line(52, 11, 7)}
                </View>
              ))}
            </View>
          </View>
          {line('45%', 18, 18)}
          {line('65%', 13, 9)}
          <Skel
            style={[
              s.skelLine,
              {
                width: '100%',
                height: 92,
                borderRadius: 16,
                marginVertical: 18,
              },
            ]}
          />
          <View style={s.grid}>
            {[1, 2, 3, 4, 5, 6].map((i) => (
              <Skel key={i} style={[s.gridItem, { height: 112 }]} />
            ))}
          </View>
        </View>
      );
    if (page === 'postFeed')
      return (
        <View>
          {line('35%', 24, 0)}
          <View style={{ height: 18 }} />
          {[1, 2].map((i) => (
            <View key={i} style={s.postCard}>
              <Skel
                style={[
                  s.skelPhoto,
                  { height: 330, borderRadius: 0, marginBottom: 0 },
                ]}
              />
              <View
                style={{
                  flexDirection: 'row',
                  alignItems: 'center',
                  padding: 12,
                }}>
                <Skel
                  style={[
                    s.skelAvatar,
                    { width: 30, height: 30, borderRadius: 15 },
                  ]}
                />
                <View style={{ flex: 1 }}>
                  {line('45%', 11, 0)}
                  {line('65%', 13, 7)}
                </View>
              </View>
            </View>
          ))}
        </View>
      );
    return (
      <View>
        {line('70%', 22, 0)}
        {line('85%', 13, 9)}
        <View style={[s.heroCompact, { marginTop: 16 }]}>
          {line('50%', 11, 0)}
          {[1, 2, 3].map((i) => (
            <View
              key={i}
              style={{
                flexDirection: 'row',
                alignItems: 'center',
                marginTop: 12,
              }}>
              <Skel
                style={[
                  s.skelAvatar,
                  { width: 28, height: 28, borderRadius: 14 },
                ]}
              />
              <View style={{ flex: 1 }}>{line('45%', 13, 0)}</View>
              {line(48, 14, 0)}
            </View>
          ))}
        </View>
        {line('40%', 20, 0)}
        <View style={{ flexDirection: 'row', marginVertical: 16 }}>
          {[1, 2, 3, 4].map((i) => (
            <Skel
              key={i}
              style={[
                s.skelLine,
                { width: 82, height: 36, borderRadius: 16, marginRight: 8 },
              ]}
            />
          ))}
        </View>
        {[1, 2].map((i) => (
          <View key={i} style={s.postCard}>
            <Skel
              style={[
                s.skelPhoto,
                { height: 330, borderRadius: 0, marginBottom: 0 },
              ]}
            />
            <View
              style={{
                flexDirection: 'row',
                alignItems: 'center',
                padding: 12,
              }}>
              <Skel
                style={[
                  s.skelAvatar,
                  { width: 30, height: 30, borderRadius: 15 },
                ]}
              />
              <View style={{ flex: 1 }}>
                {line('45%', 11, 0)}
                {line('65%', 13, 7)}
              </View>
              <Skel
                style={[
                  s.skelLine,
                  { width: 78, height: 34, borderRadius: 10 },
                ]}
              />
            </View>
          </View>
        ))}
      </View>
    );
  };

  async function uploadBase64(b64, bucket) {
    const path = user.id + '/' + Date.now() + '.jpg';
    const { error } = await supabase.storage
      .from(bucket)
      .upload(path, base64ToBytes(b64), {
        contentType: 'image/jpeg',
        upsert: true,
      });
    if (error) throw error;
    return supabase.storage.from(bucket).getPublicUrl(path).data.publicUrl;
  }
  async function pickImage(type) {
    setMsg('');
    const perm = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (!perm.granted) return notify('Photo permission denied', 'error');
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ['images'],
      quality: 0.25,
      allowsEditing: true,
      base64: true,
      aspect: type === 'avatar' ? [1, 1] : [4, 3],
    });
    if (result.canceled) return;
    const asset = result.assets[0];
    if (asset.mimeType && !ALLOWED.includes(asset.mimeType.toLowerCase()))
      return notify('Only JPEG, JPG, PNG, WEBP images allowed', 'error');
    if (!asset.base64) return notify('Could not read this image', 'error');
    if (type === 'bill') {
      setBillImage(asset.uri);
      setBillBase64(asset.base64);
      setErrors((prev) => ({ ...prev, photo: '' }));
      return showToast('Bill photo selected, verification ready ✓');
    }
    if (type === 'proof') {
      setProofImage(asset.uri);
      setProofBase64(asset.base64);
      return showToast('Payment screenshot selected ✓');
    }
    if (type === 'chat') {
      showToast('Sending photo...');
      uploadBase64(asset.base64, 'chat-images')
        .then((url) => sendRawMessage('[image]' + url))
        .catch((e) => showToast('Photo send error: ' + e.message, 'error'));
      return;
    }
    setP('avatar_url', asset.uri);
    showToast('Profile pic updating...');
    uploadBase64(asset.base64, 'avatars')
      .then(async (url) => {
        const freshUrl = url + '?t=' + Date.now();
        const { error } = await supabase
          .from('profiles')
          .update({ avatar_url: freshUrl })
          .eq('id', user.id);
        if (error) throw error;
        setP('avatar_url', freshUrl);
        showToast('Profile pic saved');
      })
      .catch((e) => showToast('Pic upload error: ' + e.message, 'error'));
  }
  async function useCurrentLocation() {
    try {
      setLocating(true);
      showToast('Finding location...');
      const services = await Location.hasServicesEnabledAsync();
      if (!services) {
        setLocating(false);
        askConfirm(
          'Location is OFF',
          'Turn on GPS in phone settings, then try again.',
          'Open Settings',
          () => Linking.openSettings()
        );
        return;
      }
      let perm = await Location.getForegroundPermissionsAsync();
      if (perm.status !== 'granted')
        perm = await Location.requestForegroundPermissionsAsync();
      if (perm.status !== 'granted') {
        setLocating(false);
        askConfirm(
          'Location Permission Denied',
          'Allow location for Expo Go / Patronova in Settings > Apps > Permissions > Location.',
          'Open Settings',
          () => Linking.openSettings()
        );
        return;
      }
      let pos = null;
      try {
        pos = await Location.getCurrentPositionAsync({
          accuracy: Location.Accuracy.Balanced,
        });
      } catch (e) {}
      if (!pos) {
        try {
          pos = await Location.getLastKnownPositionAsync();
        } catch (e) {}
      }
      if (!pos) {
        try {
          pos = await Location.getCurrentPositionAsync({
            accuracy: Location.Accuracy.Lowest,
          });
        } catch (e) {}
      }
      if (!pos) {
        setLocating(false);
        return showToast('Location not found, type manually', 'error');
      }
      let p = {};
      try {
        const places = await Location.reverseGeocodeAsync(pos.coords);
        p = places[0] || {};
      } catch (e) {}
      const parts = [
        p.name,
        p.street,
        p.district,
        p.city || p.subregion,
        p.region,
        p.postalCode,
        p.country,
      ]
        .filter(Boolean)
        .filter((v, i, a) => a.indexOf(v) === i);
      const text = parts.length
        ? parts.join(', ')
        : 'Near ' +
          pos.coords.latitude.toFixed(4) +
          ', ' +
          pos.coords.longitude.toFixed(4);
      setP('location', text);
      showToast('Current address added');
    } catch (e) {
      showToast('Location error, type manually', 'error');
    }
    setLocating(false);
  }
  async function usernameTaken(username, excludeId) {
    const { data } = await supabase
      .from('public_profiles')
      .select('id')
      .eq('username', username)
      .maybeSingle();
    return !!data && data.id !== excludeId;
  }
  async function toggleFollow(person) {
    if (blockedIds.includes(person.id))
      return showToast('Unblock this user first', 'error');
    const existing = follows.find(
      (f) => f.follower_id === user.id && f.following_id === person.id
    );
    if (existing) {
      setFollows((prev) => prev.filter((f) => f.id !== existing.id));
      showToast(
        existing.status === 'pending'
          ? 'Request cancelled'
          : 'Unfollowed @' + person.username
      );
      await supabase.from('follows').delete().eq('id', existing.id);
      loadData();
      return;
    }
    const { data: freshPerson } = await supabase
      .from('public_profiles')
      .select('id,username,is_private')
      .eq('id', person.id)
      .maybeSingle();
    const target = freshPerson || person;
    const isFollowBack = followerIds.includes(person.id);
    const status = target.is_private && !isFollowBack ? 'pending' : 'accepted';
    let payload = { follower_id: user.id, following_id: person.id, status };
    if (status === 'accepted') payload.accepted_at = new Date().toISOString();
    let { data, error } = await supabase
      .from('follows')
      .insert(payload)
      .select()
      .single();
    if (error) {
      payload = { follower_id: user.id, following_id: person.id, status };
      const retry = await supabase
        .from('follows')
        .insert(payload)
        .select()
        .single();
      data = retry.data;
      error = retry.error;
    }
    if (error) {
      await loadData();
      return showToast('Follow failed, pull refresh and try again', 'error');
    }
    setFollows((prev) => [...prev, data]);
    showToast(
      status === 'pending'
        ? 'Follow request sent'
        : 'Following @' + person.username
    );
    loadData();
  }
  async function respondRequest(followId, accept) {
    if (accept) {
      const now = new Date().toISOString();
      setFollows((prev) =>
        prev.map((f) => {
          if (f.id === followId)
            return { ...f, status: 'accepted', accepted_at: now };
          return f;
        })
      );
      showToast('Request accepted');
      await supabase
        .from('follows')
        .update({ status: 'accepted', accepted_at: now })
        .eq('id', followId);
    } else {
      setFollows((prev) => prev.filter((f) => f.id !== followId));
      showToast('Request rejected');
      await supabase.from('follows').delete().eq('id', followId);
    }
    loadData();
  }
  const followLabel = (personId) => {
    if (blockedIds.includes(personId)) return 'Blocked';
    if (followingIds.includes(personId)) return 'Following';
    if (requestedIds.includes(personId)) return 'Requested';
    if (followerIds.includes(personId)) return 'Follow back';
    return 'Follow';
  };
  async function openChat(person) {
    if (blockedIds.includes(person.id))
      return showToast('This user is blocked', 'error');
    if (!isConnected(person.id))
      return showToast('Follow or accept request to message', 'error');
    setChatWith(person);
    chatWithRef.current = person;
    setEmojiOpen(false);
    go('chatDetail');
    markChatRead(person.id);
  }
  async function sendRawMessage(text) {
    if (!chatWith || blockedIds.includes(chatWith.id))
      return showToast('This user is blocked', 'error');
    const temp = {
      id: 'temp' + Date.now(),
      sender_id: user.id,
      receiver_id: chatWith.id,
      message: text,
      created_at: new Date().toISOString(),
      is_read: false,
    };
    setMessages((prev) => [...prev, temp]);
    const { data, error } = await supabase
      .from('messages')
      .insert({ sender_id: user.id, receiver_id: chatWith.id, message: text })
      .select()
      .single();
    if (error) {
      setMessages((prev) => prev.filter((m) => m.id !== temp.id));
      return showToast(error.message, 'error');
    }
    setMessages((prev) =>
      prev.map((m) => {
        if (m.id === temp.id) return data;
        return m;
      })
    );
  }
  async function sendMessage() {
    const text = chatText.trim();
    if (!text) return;
    setChatText('');
    setEmojiOpen(false);
    await sendRawMessage(text);
  }
  function handleChatTyping(text) {
    setChatText(text);
    const now = Date.now();
    if (
      chatWith &&
      typingChannel.current &&
      now - lastTypingSent.current > 1200
    ) {
      lastTypingSent.current = now;
      typingChannel.current.send({
        type: 'broadcast',
        event: 'typing',
        payload: { from: user.id, to: chatWith.id },
      });
    }
  }
  async function toggleMute(person) {
    const next = mutedIds.includes(person.id)
      ? mutedIds.filter((id) => id !== person.id)
      : [...mutedIds, person.id];
    setMutedIds(next);
    mutedRef.current = next;
    showToast(next.includes(person.id) ? 'Messages muted' : 'Messages unmuted');
    await supabase
      .from('profiles')
      .update({ muted_ids: next.join(',') })
      .eq('id', user.id);
  }
  async function deleteChat(person) {
    setMessages((prev) =>
      prev.filter(
        (m) => m.sender_id !== person.id && m.receiver_id !== person.id
      )
    );
    showToast('Chat deleted');
    await supabase
      .from('messages')
      .delete()
      .or(
        'and(sender_id.eq.' +
          user.id +
          ',receiver_id.eq.' +
          person.id +
          '),and(sender_id.eq.' +
          person.id +
          ',receiver_id.eq.' +
          user.id +
          ')'
      );
  }
  async function deleteMessageForMe(m) {
    const next = [...hiddenMsgIds, m.id];
    setHiddenMsgIds(next);
    showToast('Deleted for you');
    await supabase
      .from('profiles')
      .update({ hidden_msg_ids: next.join(',') })
      .eq('id', user.id);
  }
  async function deleteMessageForEveryone(m) {
    setMessages((prev) => prev.filter((x) => x.id !== m.id));
    showToast('Deleted for everyone');
    await supabase
      .from('messages')
      .delete()
      .eq('id', m.id)
      .eq('sender_id', user.id);
  }
  async function saveEditedPost() {
    if (!postMenu) return;
    const desc = editDesc.trim();
    setFeedBills((prev) =>
      prev.map((b) => {
        if (b.id === postMenu.id) return { ...b, description: desc };
        return b;
      })
    );
    setMyBills((prev) =>
      prev.map((b) => {
        if (b.id === postMenu.id) return { ...b, description: desc };
        return b;
      })
    );
    setBills((prev) =>
      prev.map((b) => {
        if (b.id === postMenu.id) return { ...b, description: desc };
        return b;
      })
    );
    setPostMenu(null);
    showToast('Post edited successfully');
    await supabase
      .from('bills')
      .update({ description: desc })
      .eq('id', postMenu.id)
      .eq('requester_id', user.id);
    loadData();
  }
  async function forgotPassword() {
    if (!isGmail(form.email)) {
      setErrors((prev) => ({
        ...prev,
        email: 'Enter your registered @gmail.com email first',
      }));
      return showToast('Mundu nee Gmail enter chey', 'error');
    }
    setLoading(true);
    const { error } = await supabase.auth.resetPasswordForEmail(
      form.email.trim().toLowerCase()
    );
    setLoading(false);
    if (error) return showToast(error.message, 'error');
    showToast('If an account exists, a reset link has been sent to your Gmail');
  }
  async function changePassword() {
    if (!strongPassword(newPass))
      return showToast('Password: 8+ chars, uppercase, lowercase, number, symbol', 'error');
    if (newPass !== confirmPass)
      return showToast('Passwords do not match', 'error');
    setLoading(true);
    const { error } = await supabase.auth.updateUser({ password: newPass });
    setLoading(false);
    if (error) return showToast(error.message, 'error');
    await supabase.auth.signOut();
    setRecovery(false);
    setNewPass('');
    setConfirmPass('');
    setUser(null);
    setAuthMode('login');
    if (Platform.OS === 'web') window.history.replaceState(null, '', window.location.pathname);
    showToast('Password changed, login with new password');
  }
  async function updatePasswordSettings() {
    if (!currentPass) return showToast('Enter your current password', 'error');
    if (!strongPassword(newPass))
      return showToast('Password: 8+ chars, uppercase, lowercase, number, symbol', 'error');
    if (newPass !== confirmPass)
      return showToast('Passwords do not match', 'error');
    setLoading(true);
    const { error: e1 } = await supabase.auth.signInWithPassword({
      email: user.email,
      password: currentPass,
    });
    if (e1) {
      setLoading(false);
      return showToast('Current password is wrong', 'error');
    }
    const { error } = await supabase.auth.updateUser({ password: newPass });
    setLoading(false);
    if (error) return showToast(error.message, 'error');
    setCurrentPass('');
    setNewPass('');
    setConfirmPass('');
    go('settings');
    showToast('Password changed successfully');
  }
  async function loadAdmin() {
    const [r, u, b, p] = await Promise.all([
      supabase
        .from('reports')
        .select('*')
        .order('created_at', { ascending: false })
        .limit(100),
      supabase
        .from('public_profiles')
        .select('id', { count: 'exact', head: true }),
      supabase.from('bills').select('id', { count: 'exact', head: true }),
      supabase.from('payments').select('id', { count: 'exact', head: true }),
    ]);

    let reports = r.data || [];

    if (reports.length) {
      const billIds = [
        ...new Set(reports.map((x) => x.bill_id).filter(Boolean)),
      ];
      const userIds = [
        ...new Set(
          reports
            .flatMap((x) => [x.reported_user_id, x.reporter_id])
            .filter(Boolean)
        ),
      ];

      const [billRes, userRes] = await Promise.all([
        billIds.length
          ? supabase.from('bills').select('id,title,amount').in('id', billIds)
          : Promise.resolve({ data: [] }),
        userIds.length
          ? supabase
              .from('public_profiles')
              .select('id,username,display_name')
              .in('id', userIds)
          : Promise.resolve({ data: [] }),
      ]);

      const billById = {};
      (billRes.data || []).forEach((bill) => {
        billById[bill.id] = bill;
      });

      const userById = {};
      (userRes.data || []).forEach((person) => {
        userById[person.id] = person;
      });

      reports = reports.map((report) => ({
        ...report,
        bill: billById[report.bill_id] || null,
        reportedUser: userById[report.reported_user_id] || null,
        reporterUser: userById[report.reporter_id] || null,
      }));
    }

    if (!r.error) setAdminReports(reports);
    setAdminStats({
      users: u.count || 0,
      bills: b.count || 0,
      payments: p.count || 0,
    });
  }
  async function adminDeleteBill(report) {
    if (!report.bill_id) return adminIgnoreReport(report);

    const { error } = await supabase
      .from('bills')
      .delete()
      .eq('id', report.bill_id);

    if (error) {
      showToast('Delete failed: ' + error.message, 'error');
      return;
    }

    await supabase.from('reports').delete().eq('id', report.id);

    setAdminReports((prev) => prev.filter((x) => x.id !== report.id));
    setBills((prev) => prev.filter((b) => b.id !== report.bill_id));
    setMyBills((prev) => prev.filter((b) => b.id !== report.bill_id));
    setFeedBills((prev) => prev.filter((b) => b.id !== report.bill_id));
    setViewBills((prev) => prev.filter((b) => b.id !== report.bill_id));

    showToast('Bill deleted from feed ♛');
    loadData();
  }
  async function adminIgnoreReport(report) {
    await supabase.from('reports').delete().eq('id', report.id);
    setAdminReports((prev) => prev.filter((x) => x.id !== report.id));
    showToast('Report ignored');
  }
  function validateAuth() {
    const e = {};
    if (authMode === 'signup') {
      if (form.name.trim().length < 3)
        e.name = 'Enter your full name, minimum 3 letters';
      if (!validUsername(form.username))
        e.username =
          '5-20 chars, start with letter, letters/numbers/_ only, must include a number';
      if (!strongPassword(form.password))
        e.password =
          'Use 8+ characters with uppercase, lowercase, number and symbol';
      if (!termsAccepted) e.terms = 'Please accept the Terms to create account';
    }
    if (!isGmail(form.email)) {
      e.email = 'Only @gmail.com email allowed';
      showToast('Invalid email, try later', 'error');
    }
    if (authMode === 'login' && !form.password)
      e.password = 'Enter your password';
    setErrors(e);
    return Object.keys(e).length === 0;
  }
  async function handleAuth() {
    if (!validateAuth()) return;
    const isSignup = authMode === 'signup';
    const email = form.email.trim().toLowerCase();
    const password = form.password;
    setLoading(true);
    setMsg('');
    if (isSignup && (await usernameTaken(form.username, null))) {
      setLoading(false);
      setErrors((prev) => ({
        ...prev,
        username: 'This username is already taken',
      }));
      return;
    }
    const { data, error } = isSignup
      ? await supabase.auth.signUp({ email, password })
      : await supabase.auth.signInWithPassword({ email, password });
    if (error) {
      setLoading(false);
      notify(
        isSignup
          ? 'Account creation failed, email may already exist'
          : 'Login failed, invalid email or password',
        'error'
      );
      return;
    }
    if (!data.user) {
      setLoading(false);
      setAuthMode('login');
      showToast('Account created successfully');
      return;
    }
    if (isSignup) {
      const { error: e2 } = await supabase.from('profiles').insert({
        id: data.user.id,
        username: form.username,
        display_name: form.name.trim(),
        username_changed_at: new Date().toISOString(),
      });
      if (e2) {
        setLoading(false);
        await supabase.auth.signOut();
        return notify(
          e2.message.includes('duplicate')
            ? 'Username already taken'
            : 'Error: ' + e2.message,
          'error'
        );
      }
      await supabase.auth.signOut();
      setLoading(false);
      setAuthMode('login');
      setForm((prev) => ({
        ...prev,
        name: '',
        username: '',
        email: '',
        password: '',
      }));
      showToast('Account created successfully');
      return;
    }
    const { data: prof } = await supabase
      .from('profiles')
      .select('*')
      .eq('id', data.user.id)
      .maybeSingle();
    if (!prof) {
      await supabase.auth.signOut();
      setLoading(false);
      notify('This account was deleted, please create a new account', 'error');
      setAuthMode('signup');
      return;
    }
    const newSession =
      Date.now() +
      '-' +
      Math.random().toString(36).slice(2) +
      '-' +
      Math.random().toString(36).slice(2);
    sessionRef.current = newSession;
    await supabase
      .from('profiles')
      .update({ active_session_id: newSession })
      .eq('id', data.user.id);
    applyProfile(prof);
    setLoading(false);
    setDataLoading(true);
    setUser(data.user);
    setForm((prev) => ({ ...prev, email: '', password: '' }));
    setFeedSeed(Date.now() + Math.random());
    screenRef.current = 'home';
    setScreen('home');
    setHistory([]);
    showToast('Login successful ♛');
  }
  function selectCategory(cat) {
    setCategory(cat);
    const label = cat[0].toUpperCase() + cat.slice(1);
    const current = form.title.trim();
    const categoryNames = CATEGORIES.map(
      (x) => x[0].toUpperCase() + x.slice(1)
    );
    if (!current || categoryNames.includes(current)) {
      setForm((prev) => ({ ...prev, title: label }));
      setErrors((prev) => ({ ...prev, title: '' }));
    }
  }
  async function postBill() {
    const e = {};
    if (form.title.trim().length < 3)
      e.title = 'Enter bill title, minimum 3 letters';
    const amt = parseFloat(form.amount);
    if (!amt || amt < 10 || amt > 100000)
      e.amount = 'Enter amount between ₹10 and ₹1,00,000';
    if (!isUpi(form.upi))
      e.upi = 'Enter valid UPI ID like 9876543210@ybl or name@okhdfc';
    if (!billImage || !billBase64)
      e.photo = 'Upload bill photo, verification needed';
    if (form.description.trim().length < 3)
      e.description = 'Write small description for bill verification';
    setErrors(e);
    if (Object.keys(e).length)
      return showToast('Bill verification incomplete', 'error');
    const since = new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString();
    const { count, error: countError } = await supabase
      .from('bills')
      .select('id', { count: 'exact', head: true })
      .eq('requester_id', user.id)
      .gte('created_at', since);
    if (countError)
      return showToast('Post error: ' + countError.message, 'error');
    if ((count || 0) >= 3)
      return showToast(
        'Daily limit reached. Come again after 24 hours.',
        'error'
      );
    const payload = {
      title: form.title.trim(),
      description: form.description.trim(),
      category,
      amount: amt,
      upi: form.upi.trim(),
      base64: billBase64,
    };
    setForm((prev) => ({
      ...prev,
      title: '',
      description: '',
      amount: '',
      upi: '',
    }));
    setBillImage(null);
    setBillBase64(null);
    setCategory('other');
    go('home');
    showToast('Verifying and posting bill...');
    try {
      const imageUrl = await uploadBase64(payload.base64, 'bill-images');
      const { data, error } = await supabase
        .from('bills')
        .insert({
          requester_id: user.id,
          title: payload.title,
          description: payload.description,
          category: payload.category,
          amount: payload.amount,
          upi_id: payload.upi,
          image_url: imageUrl,
          status: 'open',
        })
        .select('*')
        .single();
      if (error) throw error;
      const optimistic = {
        ...data,
        profiles: {
          username: profile.username,
          display_name: profile.display_name,
          avatar_url: profile.avatar_url,
          age: profile.age,
          location: profile.location,
          profession: profile.profession,
          bio: profile.bio,
          is_private: profile.is_private,
        },
      };
      setBills((prev) => [optimistic, ...prev.filter((b) => b.id !== data.id)]);
      setMyBills((prev) => [data, ...prev.filter((b) => b.id !== data.id)]);
      showToast('Verified bill posted ♛');
      loadData();
    } catch (err) {
      showToast('Post error: ' + err.message, 'error');
    }
  }
  async function saveProfile() {
    const e = {};
    if (profile.display_name.trim().length < 3)
      e.display_name = 'Enter your full name';
    if (!validUsername(profile.username))
      e.username = '5-20 chars, start with letter, must include a number';
    const usernameChanged = profile.username !== originalUsername.current;
    if (usernameChanged && profile.username_changed_at) {
      const days =
        (Date.now() - new Date(profile.username_changed_at).getTime()) /
        86400000;
      if (days < 30)
        e.username =
          'Username can be changed after ' + Math.ceil(30 - days) + ' days';
    }
    let age = parseInt(profile.age);
    if (profile.date_of_birth) {
      if (calcAge(profile.date_of_birth) === null)
        e.date_of_birth = 'Select date of birth';
      else age = calcAge(profile.date_of_birth);
    }
    if (!age) e.age = 'Enter your age, 10 or above';
    else if (age < 10) e.age = 'Patronova is for age 10 and above';
    else if (age > 100) e.age = 'Enter valid age between 10 and 100';
    setErrors(e);
    if (Object.keys(e).length)
      return showToast('Please fix profile errors', 'error');
    showToast('Profile saved');
    if (usernameChanged && (await usernameTaken(profile.username, user.id))) {
      setErrors((prev) => ({
        ...prev,
        username: 'This username is already taken',
      }));
      return showToast('Username already taken', 'error');
    }
    const updates = {
      username: profile.username,
      display_name: profile.display_name.trim(),
      age,
      location: profile.location.trim(),
      bio: profile.bio.trim(),
      is_private: !!profile.is_private,
      profession: profile.profession || 'Other',
      date_of_birth: profile.date_of_birth || null,
    };
    if (usernameChanged) updates.username_changed_at = new Date().toISOString();
    const { error } = await supabase
      .from('profiles')
      .update(updates)
      .eq('id', user.id);
    if (error) return showToast('Save error: ' + error.message, 'error');
    if (usernameChanged) {
      originalUsername.current = profile.username;
      setProfile((prev) => ({
        ...prev,
        username_changed_at: updates.username_changed_at,
      }));
    }
    setP('age', String(age));
  }
  async function setPrivacy(isPrivate) {
    setP('is_private', isPrivate);
    showToast(isPrivate ? 'Account is now private' : 'Account is now public');
    const { error } = await supabase
      .from('profiles')
      .update({ is_private: isPrivate })
      .eq('id', user.id);
    if (error) showToast(error.message, 'error');
    loadData();
  }
  async function deleteAccount() {
    try {
      setUploading(true);
      await supabase
        .from('messages')
        .delete()
        .or('sender_id.eq.' + user.id + ',receiver_id.eq.' + user.id);
      await supabase
        .from('follows')
        .delete()
        .or('follower_id.eq.' + user.id + ',following_id.eq.' + user.id);
      await supabase.from('payments').delete().eq('payer_id', user.id);
      await supabase.from('bills').delete().eq('requester_id', user.id);
      const { error } = await supabase
        .from('profiles')
        .delete()
        .eq('id', user.id);
      if (error) throw error;
      await supabase.rpc('delete_my_account');
      await supabase.auth.signOut();
      profileLoadedFor.current = null;
      sessionRef.current = null;
      setUploading(false);
      setDeleteOpen(false);
      setForm({
        name: '',
        username: '',
        email: '',
        password: '',
        title: '',
        description: '',
        amount: '',
        upi: '',
        payNote: '',
      });
      setProfile({
        username: '',
        display_name: '',
        age: '',
        location: '',
        bio: '',
        is_private: false,
        date_of_birth: '',
        avatar_url: '',
        profession: 'Other',
        username_changed_at: null,
        seen_notif_ids: '',
      });
      setBills([]);
      setDirectory([]);
      setMessages([]);
      setFollows([]);
      setUser(null);
      screenRef.current = 'home';
      setScreen('home');
      setHistory([]);
      setAuthMode('login');
      showToast('Account deleted');
    } catch (e) {
      setUploading(false);
      showToast('Delete error: ' + e.message, 'error');
    }
  }
  async function openBill(bill) {
    if (bill.requester_id === user.id)
      return showToast('This is your own bill', 'error');
    if (blockedIds.includes(bill.requester_id))
      return showToast('This user is blocked', 'error');
    setForm((prev) => ({ ...prev, payNote: '' }));
    setProofImage(null);
    setProofBase64(null);
    showToast('Checking bill...');
    const { data, error } = await supabase.rpc('claim_bill', {
      p_bill_id: bill.id,
    });
    if (error) return showToast(error.message, 'error');
    if (!data) {
      showToast('Someone is paying, retry later', 'error');
      setBills((prev) => prev.filter((b) => b.id !== bill.id));
      loadData();
      return;
    }
    setBills((prev) => prev.filter((b) => b.id !== bill.id));
    setSelected(bill);
    setSelectedAt(Date.now());
    setNowTick(Date.now());
    setUpiRevealed(false);
    setUpiClicked(false);
    setForm((prev) => ({ ...prev, payNote: '' }));
    setProofImage(null);
    setProofBase64(null);
  }
  async function closeBill() {
    const bill = selected;
    setSelected(null);
    setSelectedAt(null);
    setUpiRevealed(false);
    setUpiClicked(false);
    setMsg('');
    setForm((prev) => ({ ...prev, payNote: '' }));
    setProofImage(null);
    setProofBase64(null);
    if (bill) {
      setBills((prev) =>
        prev.some((b) => b.id === bill.id)
          ? prev
          : [{ ...bill, status: 'open' }, ...prev]
      );
      const { error } = await supabase.rpc('release_bill', {
        p_bill_id: bill.id,
      });
      if (error) showToast(error.message, 'error');
      setTimeout(() => loadData(), 600);
    }
  }
  async function openUpiApp(app) {
    if (Platform.OS === 'web') {
      try {
        await navigator.clipboard.writeText(selected.upi_id);
      } catch (e) {}
      setUpiClicked(true);
      return showToast('UPI ID copied, pay from your phone UPI app');
    }
    const params =
      'pa=' +
      encodeURIComponent(selected.upi_id) +
      '&pn=Patronova&am=' +
      selected.amount +
      '&cu=INR&tn=PatronovaBill';
    const urls = {
      gpay: 'tez://upi/pay?' + params,
      phonepe: 'phonepe://pay?' + params,
      paytm: 'paytmmp://pay?' + params,
      other: 'upi://pay?' + params,
    };
    try {
      await Linking.openURL(urls[app]);
      setUpiClicked(true);
      showToast('Complete payment, take screenshot, then return');
    } catch (e) {
      try {
        await Linking.openURL(urls.other);
        setUpiClicked(true);
        showToast('Complete payment, take screenshot, then return');
      } catch (e2) {
        showToast('No UPI app found', 'error');
      }
    }
  }
  async function confirmPaid() {
    if (!upiClicked)
      return showToast('Open a UPI app and complete payment first', 'error');
    if (!proofBase64)
      return showToast('Upload payment screenshot proof', 'error');
    const note = form.payNote.trim();
    setProofUploading(true);
    showToast('Uploading payment proof...');
    let proofUrl = '';
    try {
      proofUrl = await uploadBase64(proofBase64, 'payment-proofs');
    } catch (e) {
      setProofUploading(false);
      return showToast(
        'Proof upload failed, create payment-proofs bucket',
        'error'
      );
    }
    await supabase
      .from('payments')
      .delete()
      .eq('bill_id', selected.id)
      .eq('payer_id', user.id)
      .eq('status', 'rejected');
    const { data, error } = await supabase
      .from('payments')
      .insert({
        bill_id: selected.id,
        payer_id: user.id,
        amount: selected.amount,
        note,
        proof_image_url: proofUrl,
        status: 'pending',
      })
      .select('*')
      .single();
    setProofUploading(false);
    if (error)
      return showToast('Payment already claimed, retry later', 'error');
    setMyPayments((prev) => [
      {
        ...data,
        note: payNoteOf(data) || note,
        bills: selected,
        profiles: personById(user.id),
      },
      ...prev.filter(
        (p) => !(p.bill_id === selected.id && p.status === 'rejected')
      ),
    ]);
    showToast('Payment sent for approval ♛');
    setSelected(null);
    setSelectedAt(null);
    setUpiRevealed(false);
    setUpiClicked(false);
    setProofImage(null);
    setProofBase64(null);
    setForm((prev) => ({ ...prev, payNote: '' }));
    go('home');
    loadData();
  }
  async function respondPayment(p, paid) {
    const { data, error } = await supabase.rpc(
      paid ? 'confirm_payment' : 'reject_payment',
      { p_payment_id: p.id }
    );
    if (error || !data) return showToast('Already handled by owner', 'error');
    showToast(
      paid
        ? 'Payment confirmed ♛'
        : 'Bill rejected, post is open in everyone feed'
    );
    await loadData();
  }

  const banner = msg ? (
    <View
      style={[
        s.banner,
        msgType === 'error' && { borderColor: c.error },
        msgType === 'success' && { borderColor: c.success },
      ]}>
      <Text
        style={[
          s.bannerText,
          msgType === 'error' && { color: c.error },
          msgType === 'success' && { color: c.success },
        ]}>
        {msg}
      </Text>
    </View>
  ) : null;
  const field = (ph, k, opts = {}) => (
    <View key={k} style={{ width: '100%' }}>
      <View style={[s.inputWrap, errors[k] && { borderColor: c.error }]}>
        <TextInput
          style={s.inputInner}
          placeholder={ph}
          placeholderTextColor={c.sub}
          secureTextEntry={!!opts.secure && !showPass}
          keyboardType={opts.num ? 'numeric' : 'default'}
          autoCapitalize={opts.cap || 'none'}
          value={form[k]}
          onChangeText={(v) => setF(k, v)}
        />
        {opts.wm && <Text style={s.watermark}>{opts.wm}</Text>}
        {opts.secure && (
          <TouchableOpacity
            onPress={() => setShowPass(!showPass)}
            style={s.eyeBtn}>
            <Text style={s.eyeText}>{showPass ? 'Hide' : 'Show'}</Text>
          </TouchableOpacity>
        )}
      </View>
      {errors[k] ? <Text style={s.errorText}>{errors[k]}</Text> : null}
    </View>
  );
  const pField = (ph, k, opts = {}) => (
    <View key={k} style={{ width: '100%' }}>
      <View style={[s.inputWrap, errors[k] && { borderColor: c.error }]}>
        <TextInput
          style={s.inputInner}
          placeholder={ph}
          placeholderTextColor={c.sub}
          keyboardType={opts.num ? 'numeric' : 'default'}
          value={profile[k]}
          onChangeText={(v) => setP(k, opts.num ? v.replace(/[^0-9]/g, '') : v)}
        />
        {opts.wm && <Text style={s.watermark}>{opts.wm}</Text>}
      </View>
      {errors[k] ? <Text style={s.errorText}>{errors[k]}</Text> : null}
    </View>
  );
  const icon3d = (glyph, active = false, small = false) => (
    <View style={small ? s.catBadge : s.icon3d}>
      <View style={small ? s.catBadgeShadow : s.icon3dShadow} />
      <View
        style={[
          small ? s.catBadgeFace : s.icon3dFace,
          active && { backgroundColor: c.gold, borderColor: c.gold },
        ]}>
        <Text
          style={[
            small ? s.catBadgeIcon : s.iconGlyph,
            { color: active ? '#111' : c.gold },
          ]}>
          {glyph}
        </Text>
      </View>
      <View style={small ? s.catBadgeShine : s.icon3dShine} />
    </View>
  );
  const catBadge = (cat) => icon3d(CAT_ICON[cat] || '✦', false, true);
  const chips = (items, value, onPick) => (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      style={{ marginBottom: 16 }}
      keyboardShouldPersistTaps="handled">
      {items.map((item) => (
        <TouchableOpacity
          key={item}
          style={[s.chip, value === item && s.chipActive]}
          onPress={() => onPick(item)}>
          {icon3d(CAT_ICON[item] || '✦', value === item, true)}
          <Text style={[s.chipText, value === item && s.chipTextActive]}>
            {item[0].toUpperCase() + item.slice(1)}
          </Text>
        </TouchableOpacity>
      ))}
    </ScrollView>
  );
  const pill = (options, value, onPick) => (
    <View style={s.pill}>
      {options.map((o) => (
        <TouchableOpacity
          key={String(o.value)}
          style={[s.pillSeg, value === o.value && s.pillSegActive]}
          onPress={() => onPick(o.value)}>
          <Text style={[s.pillText, value === o.value && s.pillTextActive]}>
            {o.label}
          </Text>
        </TouchableOpacity>
      ))}
    </View>
  );
  const avatar = (url, name, size = 42) =>
    url ? (
      <Image
        key={url}
        source={{ uri: url }}
        style={{
          width: size,
          height: size,
          borderRadius: size / 2,
          borderWidth: 1,
          borderColor: c.gold,
          marginRight: 12,
          backgroundColor: c.hero,
        }}
        resizeMode="cover"
      />
    ) : (
      <View
        style={{
          width: size,
          height: size,
          borderRadius: size / 2,
          backgroundColor: c.hero,
          borderWidth: 1,
          borderColor: c.gold,
          alignItems: 'center',
          justifyContent: 'center',
          marginRight: 12,
        }}>
        <Text
          style={{ color: c.text, fontSize: size * 0.42, fontWeight: '700' }}>
          {(name || 'P')[0].toUpperCase()}
        </Text>
      </View>
    );
  const rankAvatar = (username, size = 38) => {
    const p = rankAvatars[username];
    return avatar(p?.avatar_url, p?.display_name || username, size);
  };
  const doLogout = async () => {
    sessionRef.current = null;
    try {
      await Promise.race([
        supabase.auth.signOut({ scope: 'local' }),
        new Promise((r) => setTimeout(r, 3000)),
      ]);
    } catch (e) {}
    profileLoadedFor.current = null;
    setForm({
      name: '',
      username: '',
      email: '',
      password: '',
      title: '',
      description: '',
      amount: '',
      upi: '',
      payNote: '',
    });
    setShowPass(false);
    setMsg('');
    setErrors({});
    setUser(null);
    screenRef.current = 'home';
    setScreen('home');
    setHistory([]);
    setAuthMode('login');
  };
  const askConfirm = (title, message, actionLabel, onYes) => {
    if (Platform.OS === 'web') {
      if (window.confirm(message)) onYes();
      return;
    }
    Alert.alert(title, message, [
      { text: 'Cancel', style: 'cancel' },
      { text: actionLabel, style: 'destructive', onPress: onYes },
    ]);
  };
  const confirmLogout = () =>
    askConfirm(
      'Logout',
      'Are you sure you want to logout?',
      'Logout',
      doLogout
    );
  const confirmAddProfile = () =>
    askConfirm(
      'Add Profile',
      'Are you sure you want to logout from this account?',
      'Logout',
      doLogout
    );
  const switchAuth = (mode) => {
    setAuthMode(mode);
    setMsg('');
    setErrors({});
    setForm({
      name: '',
      username: '',
      email: '',
      password: '',
      title: '',
      description: '',
      amount: '',
      upi: '',
      payNote: '',
    });
  };
  const MenuRow = ({ label, onPress, danger }) => (
    <TouchableOpacity style={s.menuRow} onPress={onPress}>
      <Text style={[s.menuRowText, danger && { color: c.error }]}>{label}</Text>
    </TouchableOpacity>
  );

  const FriendsIcon = ({ active }) => (
    <Animated.View
      style={[
        s.icon3d,
        active && { transform: [{ scale: bounce }, { translateY: -3 }] },
      ]}>
      <View style={[s.icon3dShadow, active && { backgroundColor: c.gold }]} />
      <View
        style={[
          s.icon3dFace,
          active && { backgroundColor: c.gold, borderColor: c.gold },
        ]}>
        <View style={{ flexDirection: 'row', alignItems: 'flex-end' }}>
          <View style={{ alignItems: 'center', marginRight: -4, zIndex: 2 }}>
            <View
              style={[
                s.personHead,
                { backgroundColor: active ? '#111' : c.gold },
              ]}
            />
            <View
              style={[
                s.personBody,
                { backgroundColor: active ? '#111' : c.gold },
              ]}
            />
          </View>
          <View style={{ alignItems: 'center', opacity: 0.55 }}>
            <View
              style={[
                s.personHeadSmall,
                { backgroundColor: active ? '#111' : c.text },
              ]}
            />
            <View
              style={[
                s.personBodySmall,
                { backgroundColor: active ? '#111' : c.text },
              ]}
            />
          </View>
        </View>
      </View>
      <View style={s.icon3dShine} />
    </Animated.View>
  );
  const MessageIcon = ({ active }) => (
    <Animated.View
      style={[
        s.icon3d,
        active && { transform: [{ scale: bounce }, { translateY: -3 }] },
      ]}>
      <View style={[s.icon3dShadow, active && { backgroundColor: c.gold }]} />
      <View
        style={[
          s.icon3dFace,
          active && { backgroundColor: c.gold, borderColor: c.gold },
        ]}>
        <View
          style={[
            s.bubbleShape,
            { backgroundColor: active ? '#111' : c.gold },
          ]}>
          <View style={{ flexDirection: 'row' }}>
            {[1, 2, 3].map((i) => (
              <View
                key={i}
                style={[
                  s.bubbleDot,
                  { backgroundColor: active ? c.gold : '#111' },
                ]}
              />
            ))}
          </View>
        </View>
        <View
          style={[s.bubbleTail, { borderTopColor: active ? '#111' : c.gold }]}
        />
      </View>
      <View style={s.icon3dShine} />
    </Animated.View>
  );
  const NavIcon = ({ type, active }) => {
    if (type === 'friends') return <FriendsIcon active={active} />;
    if (type === 'chat') return <MessageIcon active={active} />;
    const glyph = { home: '⌂', ranks: '♛', activity: '◷', notifications: '🔔' }[
      type
    ];
    if (type === 'notifications')
      return (
        <Animated.View
          style={[
            s.icon3d,
            active && { transform: [{ scale: bounce }, { translateY: -3 }] },
          ]}>
          <View
            style={[s.icon3dShadow, active && { backgroundColor: c.gold }]}
          />
          <View
            style={[
              s.icon3dFace,
              active && { backgroundColor: c.gold, borderColor: c.gold },
            ]}>
            <Text style={s.iconEmoji}>{glyph}</Text>
          </View>
          <View style={s.icon3dShine} />
        </Animated.View>
      );
    return (
      <Animated.View
        style={
          active ? { transform: [{ scale: bounce }, { translateY: -3 }] } : null
        }>
        {icon3d(glyph, active)}
      </Animated.View>
    );
  };
  const HeaderIcon = ({ type, scr, badge, big = false }) => (
    <TouchableOpacity
      onPress={() => go(scr)}
      style={{
        marginRight: 6,
        marginTop: big ? -10 : 0,
        transform: big ? [{ scale: 1.18 }] : [],
      }}>
      <NavIcon type={type} active={screen === scr} />
      {badge > 0 && (
        <View style={s.chatDot}>
          <Text style={s.notifDotText}>{badge}</Text>
        </View>
      )}
    </TouchableOpacity>
  );

  const daysInMonth = new Date(calYear, calMonth + 1, 0).getDate();
  const CalendarModal = () => (
    <Modal
      visible={calendarOpen}
      transparent
      animationType="fade"
      onRequestClose={() => setCalendarOpen(false)}>
      <View style={s.modalOverlay}>
        <View style={s.modalCard}>
          <Text style={s.subHeading}>Select Date of Birth</Text>
          <View style={s.calHeader}>
            <TouchableOpacity
              style={s.calNav}
              onPress={() => setCalYear(calYear - 1)}>
              <Text style={s.calNavText}>‹‹</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={s.calNav}
              onPress={() => {
                if (calMonth === 0) {
                  setCalMonth(11);
                  setCalYear(calYear - 1);
                } else setCalMonth(calMonth - 1);
              }}>
              <Text style={s.calNavText}>‹</Text>
            </TouchableOpacity>
            <Text style={s.calTitle}>
              {MONTHS[calMonth]} {calYear}
            </Text>
            <TouchableOpacity
              style={s.calNav}
              onPress={() => {
                if (calMonth === 11) {
                  setCalMonth(0);
                  setCalYear(calYear + 1);
                } else setCalMonth(calMonth + 1);
              }}>
              <Text style={s.calNavText}>›</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={s.calNav}
              onPress={() => setCalYear(calYear + 1)}>
              <Text style={s.calNavText}>››</Text>
            </TouchableOpacity>
          </View>
          <View style={s.calGrid}>
            {Array.from({ length: daysInMonth }, (_, i) => i + 1).map((day) => {
              const iso =
                calYear +
                '-' +
                String(calMonth + 1).padStart(2, '0') +
                '-' +
                String(day).padStart(2, '0');
              const active = profile.date_of_birth === iso;
              return (
                <TouchableOpacity
                  key={day}
                  style={[s.calDay, active && { backgroundColor: c.gold }]}
                  onPress={() => {
                    const age = calcAge(iso);
                    setProfile((prev) => ({
                      ...prev,
                      date_of_birth: iso,
                      age: String(age),
                    }));
                    setErrors((prev) => ({
                      ...prev,
                      date_of_birth: '',
                      age: age < 10 ? 'Patronova is for age 10 and above' : '',
                    }));
                    setCalendarOpen(false);
                  }}>
                  <Text style={[s.calDayText, active && { color: '#111' }]}>
                    {day}
                  </Text>
                </TouchableOpacity>
              );
            })}
          </View>
          <TouchableOpacity
            style={s.secondaryBtn}
            onPress={() => setCalendarOpen(false)}>
            <Text style={s.secondaryText}>Cancel</Text>
          </TouchableOpacity>
        </View>
      </View>
    </Modal>
  );
  const DeleteModal = () => (
    <Modal
      visible={deleteOpen}
      transparent
      animationType="fade"
      onRequestClose={() => setDeleteOpen(false)}>
      <View style={s.modalOverlay}>
        <View style={s.modalCard}>
          <Text style={s.subHeading}>Delete Account Permanently?</Text>
          <Text style={s.empty}>
            Are you sure? Your profile, bills, payments, friends and chats will
            be deleted permanently.
          </Text>
          {uploading ? (
            <ActivityIndicator color={c.error} style={{ marginTop: 20 }} />
          ) : (
            <>
              <TouchableOpacity
                style={s.deleteConfirmBtn}
                onPress={deleteAccount}>
                <Text style={s.deleteConfirmText}>Delete Permanently</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={s.secondaryBtn}
                onPress={() => setDeleteOpen(false)}>
                <Text style={s.secondaryText}>Cancel</Text>
              </TouchableOpacity>
            </>
          )}
        </View>
      </View>
    </Modal>
  );
  const NotifModal = () => (
    <Modal
      visible={!!openNotif}
      transparent
      animationType="fade"
      onRequestClose={() => setOpenNotif(null)}>
      <View style={s.modalOverlay}>
        <View style={s.modalCard}>
          <TouchableOpacity
            style={s.modalClose}
            onPress={() => setOpenNotif(null)}>
            <Text style={s.modalCloseText}>✕</Text>
          </TouchableOpacity>
          <Text style={{ fontSize: 34, textAlign: 'center', marginBottom: 12 }}>
            {openNotif?.icon}
          </Text>
          <Text style={[s.subHeading, { textAlign: 'center' }]}>
            {openNotif?.title}
          </Text>
          <Text style={[s.empty, { textAlign: 'center' }]}>
            {openNotif?.sub}
          </Text>
          <Text style={[s.empty, { textAlign: 'center' }]}>
            {openNotif
              ? fmtDate(openNotif.date) + ' · ' + fmtTime(openNotif.date)
              : ''}
          </Text>
        </View>
      </View>
    </Modal>
  );
  const followListPeople =
    followListType === 'followers'
      ? directory.filter(
          (p) => followerIds.includes(p.id) && !blockedIds.includes(p.id)
        )
      : directory.filter(
          (p) => followingIds.includes(p.id) && !blockedIds.includes(p.id)
        );
  const FollowListModal = () => (
    <Modal
      visible={!!followListType}
      transparent
      animationType="fade"
      onRequestClose={() => setFollowListType(null)}>
      <View style={s.modalOverlay}>
        <View style={[s.menuCard, { maxHeight: '80%' }]}>
          <Text style={s.menuTitle}>
            {followListType === 'followers' ? 'Followers' : 'Following'}
          </Text>
          <ScrollView showsVerticalScrollIndicator={false}>
            {followListPeople.length === 0 ? (
              <Text style={s.empty}>No users yet</Text>
            ) : (
              followListPeople.map((person) => (
                <View key={person.id} style={s.listRow}>
                  <TouchableOpacity
                    style={{
                      flexDirection: 'row',
                      alignItems: 'center',
                      flex: 1,
                    }}
                    onPress={() => {
                      setFollowListType(null);
                      openUserProfile(person);
                    }}>
                    {avatar(person.avatar_url, person.display_name, 40)}
                    <View style={{ flex: 1 }}>
                      <Text style={s.listName}>@{person.username}</Text>
                      <Text style={s.listSub}>{person.display_name}</Text>
                    </View>
                  </TouchableOpacity>
                  {followListType === 'followers' ? (
                    <TouchableOpacity
                      style={s.smallBtn}
                      onPress={async () => {
                        const row = follows.find(
                          (f) =>
                            f.follower_id === person.id &&
                            f.following_id === user.id
                        );
                        if (row) {
                          setFollows((prev) =>
                            prev.filter((f) => f.id !== row.id)
                          );
                          showToast('Removed follower');
                          await supabase
                            .from('follows')
                            .delete()
                            .eq('id', row.id);
                        }
                      }}>
                      <Text style={[s.smallBtnText, { color: c.error }]}>
                        Remove
                      </Text>
                    </TouchableOpacity>
                  ) : (
                    <TouchableOpacity
                      style={s.smallBtn}
                      onPress={() => toggleFollow(person)}>
                      <Text style={[s.smallBtnText, { color: c.error }]}>
                        Unfollow
                      </Text>
                    </TouchableOpacity>
                  )}
                </View>
              ))
            )}
          </ScrollView>
          <MenuRow label="Close" onPress={() => setFollowListType(null)} />
        </View>
      </View>
    </Modal>
  );
  const MenuModals = () => (
    <>
      <Modal
        visible={!!chatMenuUser}
        transparent
        animationType="fade"
        onRequestClose={() => setChatMenuUser(null)}>
        <View style={s.modalOverlay}>
          <View style={s.menuCard}>
            <Text style={s.menuTitle}>@{chatMenuUser?.username}</Text>
            <MenuRow
              label={
                mutedIds.includes(chatMenuUser?.id)
                  ? 'Unmute messages'
                  : 'Mute messages'
              }
              onPress={() => {
                toggleMute(chatMenuUser);
                setChatMenuUser(null);
              }}
            />
            <MenuRow
              label="Report user"
              onPress={() => {
                const p = chatMenuUser;
                setChatMenuUser(null);
                openReport(p, null);
              }}
            />
            <MenuRow
              label={
                blockedIds.includes(chatMenuUser?.id)
                  ? 'Unblock user'
                  : 'Block user'
              }
              danger
              onPress={() => {
                const p = chatMenuUser;
                setChatMenuUser(null);
                confirmBlock(p);
              }}
            />
            <MenuRow
              label="Unfollow"
              onPress={() => {
                toggleFollow(chatMenuUser);
                setChatMenuUser(null);
              }}
            />
            <MenuRow
              label="Delete chat"
              danger
              onPress={() => {
                deleteChat(chatMenuUser);
                setChatMenuUser(null);
              }}
            />
            <MenuRow label="Cancel" onPress={() => setChatMenuUser(null)} />
          </View>
        </View>
      </Modal>
      <Modal
        visible={!!msgMenu}
        transparent
        animationType="fade"
        onRequestClose={() => setMsgMenu(null)}>
        <View style={s.modalOverlay}>
          <View style={s.menuCard}>
            <Text style={s.menuTitle}>Delete message?</Text>
            <MenuRow
              label="Delete for me"
              onPress={() => {
                deleteMessageForMe(msgMenu);
                setMsgMenu(null);
              }}
            />
            {msgMenu?.sender_id === user.id && (
              <MenuRow
                label="Delete for everyone"
                danger
                onPress={() => {
                  deleteMessageForEveryone(msgMenu);
                  setMsgMenu(null);
                }}
              />
            )}
            <MenuRow label="Cancel" onPress={() => setMsgMenu(null)} />
          </View>
        </View>
      </Modal>
      <Modal
        visible={!!postMenu}
        transparent
        animationType="fade"
        onRequestClose={() => setPostMenu(null)}>
        <View style={s.modalOverlay}>
          <View style={s.postMenuCard}>
            <View style={s.postMenuHandle} />
            <Text style={s.postMenuTitle}>Post options</Text>
            <View style={[s.inputWrap, { marginBottom: 14 }]}>
              <TextInput
                style={s.inputInner}
                placeholder="Edit description"
                placeholderTextColor={c.sub}
                value={editDesc}
                onChangeText={setEditDesc}
              />
            </View>
            <View style={s.postMenuRow}>
              <TouchableOpacity
                style={[s.postMenuBtn, { backgroundColor: c.gold }]}
                onPress={saveEditedPost}>
                <Text style={[s.postMenuBtnText, { color: '#111' }]}>
                  ✎ Save edit
                </Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={[
                  s.postMenuBtn,
                  { borderWidth: 1, borderColor: c.error },
                ]}
                onPress={() => {
                  const bill = postMenu;
                  setPostMenu(null);
                  deletePost(bill);
                }}>
                <Text style={[s.postMenuBtnText, { color: c.error }]}>
                  🗑 Delete
                </Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={[
                  s.postMenuBtn,
                  { borderWidth: 1, borderColor: c.border },
                ]}
                onPress={() => setPostMenu(null)}>
                <Text style={[s.postMenuBtnText, { color: c.sub }]}>
                  ✕ Cancel
                </Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
    </>
  );

  if (showSplash) {
    const logoScale = splashAnim.interpolate({
      inputRange: [0, 0.55, 1],
      outputRange: [0.55, 1.12, 1],
    });
    const ringScale = splashAnim.interpolate({
      inputRange: [0, 1],
      outputRange: [0.7, 1.55],
    });
    const ringOpacity = splashAnim.interpolate({
      inputRange: [0, 0.7, 1],
      outputRange: [0.75, 0.28, 0],
    });
    const textY = splashAnim.interpolate({
      inputRange: [0, 1],
      outputRange: [28, 0],
    });
    return (
      <View style={s.splashScreen}>
        <StatusBar
          barStyle={dark ? 'light-content' : 'dark-content'}
          backgroundColor={c.bg}
        />
        {Background({ page: 'home' })}
        <Animated.View
          style={[
            s.splashRing,
            { opacity: ringOpacity, transform: [{ scale: ringScale }] },
          ]}
        />
        <Animated.View
          style={{
            opacity: splashAnim,
            transform: [{ scale: logoScale }],
            alignItems: 'center',
          }}>
          <Image
            source={require('./assets/logo.png')}
            style={s.logoImg}
            resizeMode="cover"
          />
        </Animated.View>
        <Animated.View
          style={{
            opacity: splashAnim,
            transform: [{ translateY: textY }],
            alignItems: 'center',
          }}>
          <Text style={s.logoBig}>PATRONOVA</Text>
          <View style={s.quoteRow}>
            <View style={s.quoteLine} />
            <Text style={s.quoteDiamond}>◆</Text>
            <View style={s.quoteLine} />
          </View>
          <Text style={s.quoteSub}>WHERE GENEROSITY EARNS ITS CROWN</Text>
        </Animated.View>
        <View style={s.splashBarBg}>
          <Animated.View
            style={[
              s.splashBar,
              {
                transform: [
                  {
                    scaleX: splashAnim.interpolate({
                      inputRange: [0, 1],
                      outputRange: [0.05, 1],
                    }),
                  },
                ],
              },
            ]}
          />
        </View>
      </View>
    );
  }
  if (legalPage)
    return (
      <View style={s.screen}>
        {Background({ page: 'home' })}
        {Toast()}
        <ScrollView
          contentContainerStyle={s.content}
          showsVerticalScrollIndicator={false}>
          <View style={s.profileHeader}>
            <Text style={[s.heading, { marginBottom: 0 }]}>
              {legalPage === 'terms' ? 'Terms of Service' : 'Privacy Policy'}
            </Text>
            <TouchableOpacity
              style={s.settingsBtn}
              onPress={() => setLegalPage(null)}>
              <Text style={s.settingsBtnText}>‹ Back</Text>
            </TouchableOpacity>
          </View>
          <Text
            style={[s.empty, { fontSize: 15, lineHeight: 25, color: c.text }]}>
            {legalPage === 'terms'
              ? 'Welcome to Patronova.\n\n1. Post only genuine bills with clear photo, correct amount and your own correct UPI ID. Fake bills, scams, spam and abuse are not allowed.\n\n2. Payments happen directly between users through UPI apps. Patronova does not hold or transfer your money.\n\n3. Check bill, amount and UPI ID before paying. Completed UPI payments cannot be reversed by Patronova.\n\n4. After paying, upload correct payment screenshot. Bill owner may approve or reject after checking proof.\n\n5. Ranks are based on confirmed payments. Misuse may lead to rank correction, bill removal or account removal.'
              : 'Patronova Privacy Policy.\n\n1. We collect name, username, Gmail, profile photo, age, date of birth, profession, bio and location for your profile.\n\n2. Bills you post, including photo, amount and UPI ID, are shown to other users so a Patron can pay. UPI ID is partly hidden until a user chooses to pay.\n\n3. Payment screenshots and messages are shown to the bill owner for approval.\n\n4. We do not collect UPI PIN, card number, CVV or bank password.\n\n5. Data is stored using Supabase. We do not sell personal data. You can delete your account from Profile Settings.'}
          </Text>
          <TouchableOpacity
            style={s.secondaryBtn}
            onPress={() => setLegalPage(null)}>
            <Text style={s.secondaryText}>Back to Login</Text>
          </TouchableOpacity>
          <View style={{ height: 50 }} />
        </ScrollView>
      </View>
    );
  if (recovery)
    return (
      <View style={[s.screen, { justifyContent: 'center', paddingHorizontal: 24, alignItems: 'center' }]}>
        {Toast()}
        <Image source={require('./assets/logo.png')} style={s.logoImg} resizeMode="cover" />
        <Text style={s.logoBig}>PATRONOVA</Text>
        <Text style={[s.quoteSub, { marginBottom: 24 }]}>SET NEW PASSWORD</Text>
        <View style={[s.inputWrap, { width: '100%' }]}>          
        <TextInput style={s.inputInner} placeholder="New password" placeholderTextColor={c.sub} secureTextEntry value={newPass} onChangeText={setNewPass} />
        </View>
        <View style={[s.inputWrap, { width: '100%' }]}>
          <TextInput style={s.inputInner} placeholder="Confirm new password" placeholderTextColor={c.sub} secureTextEntry value={confirmPass} onChangeText={setConfirmPass} />
        </View>
        {loading ? (
          <ActivityIndicator color={c.gold} style={{ marginTop: 20 }} />
        ) : (
          <TouchableOpacity style={s.primaryBtn} onPress={changePassword}>
          <Text style={s.primaryText}>Change Password</Text>
          </TouchableOpacity>
        )}
      </View>
    );
  if (!user)
    return (
      <KeyboardAvoidingView
        style={s.screen}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}>
        <Animated.View style={pageStyle}>
          <ScrollView
            contentContainerStyle={[s.loginScreen, { flexGrow: 1 }]}
            keyboardShouldPersistTaps="handled">
            <StatusBar
              barStyle={dark ? 'light-content' : 'dark-content'}
              backgroundColor={c.bg}
            />
            {Background({ page: 'home' })}
            {Toast()}
            <Image
              source={require('./assets/logo.png')}
              style={s.logoImg}
              resizeMode="cover"
            />
            <Text style={s.logoBig}>PATRONOVA</Text>
            <View style={s.quoteRow}>
              <View style={s.quoteLine} />
              <Text style={s.quoteDiamond}>◆</Text>
              <View style={s.quoteLine} />
            </View>
            <Text style={s.quote}>Where Generosity{'\n'}Earns Its Crown</Text>
            <Text style={s.quoteSub}>PAY A BILL · EARN THE TITLE</Text>
            {banner}
            {authMode === 'signup' &&
              field('Full name', 'name', { cap: 'words', wm: 'Name' })}
            {authMode === 'signup' &&
              field('Username e.g. harry_123', 'username', { wm: 'Username' })}
            {field('Email', 'email')}
            {field('Password', 'password', { secure: true })}
            {authMode === 'signup' && (
              <Text style={s.hintText}>
                Username: 5-20 chars with a number · Password: 8+ chars,
                uppercase, lowercase, number, symbol
              </Text>
            )}
            {authMode === 'signup' && (
              <>
                <TouchableOpacity
                  style={{
                    flexDirection: 'row',
                    alignItems: 'flex-start',
                    marginTop: 14,
                    paddingHorizontal: 4,
                  }}
                  onPress={() => setTermsAccepted((v) => !v)}>
                  <Text style={{ fontSize: 20, color: c.gold, marginRight: 8 }}>
                    {termsAccepted ? '☑' : '☐'}
                  </Text>
                  <Text style={[s.hintText, { flex: 1, marginTop: 2 }]}>
                    I agree to the Terms of Use and Privacy Policy. I understand
                    payments on Patronova are voluntary gifts with no repayment,
                    and fake bills or fraud will lead to account removal.
                  </Text>
                </TouchableOpacity>
                {errors.terms ? (
                  <Text style={s.errorText}>{errors.terms}</Text>
                ) : null}
              </>
            )}
            {loading ? (
              <ActivityIndicator color={c.gold} style={{ marginTop: 20 }} />
            ) : (
              <>
                <TouchableOpacity
                  style={authMode === 'signup' ? s.goldBtn : s.primaryBtn}
                  onPress={handleAuth}>
                  <Text
                    style={
                      authMode === 'signup' ? s.goldBtnText : s.primaryText
                    }>
                    {authMode === 'signup' ? 'Create Account' : 'Login'}
                  </Text>
                </TouchableOpacity>
                {authMode === 'login' && (
                  <TouchableOpacity
                    onPress={forgotPassword}
                    style={{ marginTop: 18 }}>
                    <Text
                      style={{
                        color: c.gold,
                        fontSize: 14,
                        fontWeight: '700',
                      }}>
                      Forgot Password?
                    </Text>
                  </TouchableOpacity>
                )}
                <Text
                  style={{
                    color: c.sub,
                    fontSize: 12,
                    textAlign: 'center',
                    marginTop: 24,
                    lineHeight: 19,
                    paddingHorizontal: 10,
                  }}>
                  By continuing, you agree to our{' '}
                  <Text
                    onPress={() => setLegalPage('terms')}
                    style={{
                      color: c.gold,
                      fontWeight: '700',
                      textDecorationLine: 'underline',
                    }}>
                    Terms of Service
                  </Text>{' '}
                  and{' '}
                  <Text
                    onPress={() => setLegalPage('privacy')}
                    style={{
                      color: c.gold,
                      fontWeight: '700',
                      textDecorationLine: 'underline',
                    }}>
                    Privacy Policy
                  </Text>
                </Text>
                <TouchableOpacity
                  style={s.secondaryBtn}
                  onPress={() =>
                    switchAuth(authMode === 'signup' ? 'login' : 'signup')
                  }>
                  <Text style={s.secondaryText}>
                    {authMode === 'signup'
                      ? 'Already a user? Login'
                      : 'New User? Create account'}
                  </Text>
                </TouchableOpacity>
              </>
            )}
          </ScrollView>
        </Animated.View>
      </KeyboardAvoidingView>
    );

  if (selected)
    return (
      <KeyboardAvoidingView
        style={s.screen}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}>
        {Background({ page: 'home' })}
        {Toast()}
        <Animated.View style={pageStyle}>
          <ScrollView
            contentContainerStyle={s.content}
            keyboardShouldPersistTaps="handled">
            {banner}
            <View style={{ flexDirection: 'row', alignItems: 'center' }}>
              {catBadge(selected.category)}
              <Text style={s.category}>
                {selected.category.toUpperCase()} · VERIFIED BILL ✓
              </Text>
              <Text style={[s.empty, { marginLeft: 10, marginTop: 0 }]}>
                · {timeAgo(selected.created_at)}
              </Text>
            </View>
            <Text
              style={[
                s.logoBig,
                { fontSize: 24, letterSpacing: 1, marginTop: 10 },
              ]}>
              {selected.title}
            </Text>
            {selected.description ? (
              <Text style={[s.empty, { fontSize: 15, marginTop: 8 }]}>
                {selected.description}
              </Text>
            ) : null}
            <View style={s.timerBox}>
              <Text style={s.timerText}>⏳ Reserved for {remainingText}</Text>
            </View>
            {selected.image_url &&
            !selected.image_url.includes('placeholder') ? (
              <Image
                key={selected.image_url}
                source={{ uri: selected.image_url }}
                style={s.billPhoto}
                resizeMode="cover"
              />
            ) : (
              <View
                style={[
                  s.billPhoto,
                  { alignItems: 'center', justifyContent: 'center' },
                ]}>
                <Text style={s.empty}>No bill photo</Text>
              </View>
            )}
            <TouchableOpacity
              style={s.card}
              onPress={() =>
                openUserProfile(personById(selected.requester_id))
              }>
              <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                {avatar(
                  selected.profiles?.avatar_url,
                  selected.profiles?.display_name
                )}
                <View style={{ flex: 1 }}>
                  <Text style={s.billTitle}>
                    {selected.profiles?.display_name || 'Patronova User'} @
                    {selected.profiles?.username || ''}
                  </Text>
                  <Text style={s.empty}>
                    {selected.profiles?.profession || 'Other'} ·{' '}
                    {selected.profiles?.location || 'Location not added'}
                  </Text>
                  {selected.profiles?.bio ? (
                    <Text style={s.empty}>{selected.profiles.bio}</Text>
                  ) : null}
                </View>
              </View>
            </TouchableOpacity>
            <View style={{ flexDirection: 'row' }}>
              <TouchableOpacity
                style={[
                  s.msgBtn,
                  {
                    flex: 1,
                    alignItems: 'center',
                    marginLeft: 0,
                    marginRight: 8,
                  },
                ]}
                onPress={() =>
                  openReport(personById(selected.requester_id), selected)
                }>
                <Text style={[s.followText, { color: c.error }]}>
                  ⚠ Report Bill
                </Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={[
                  s.msgBtn,
                  { flex: 1, alignItems: 'center', marginLeft: 0 },
                ]}
                onPress={() => confirmBlock(personById(selected.requester_id))}>
                <Text style={[s.followText, { color: c.error }]}>
                  🚫 Block User
                </Text>
              </TouchableOpacity>
            </View>
            <Text style={s.bigAmount}>₹{selected.amount}</Text>
            <Text style={s.empty}>
              UPI ID {upiRevealed ? '' : '· hidden for privacy'}
            </Text>
            <Text style={s.upiText}>
              {upiRevealed ? selected.upi_id : maskUpi(selected.upi_id)}
            </Text>
            {field('Message for bill owner (optional)', 'payNote', {
              cap: 'sentences',
              wm: 'Message',
            })}
            {!upiRevealed ? (
              <TouchableOpacity
                style={s.goldBtn}
                onPress={() =>
                  askConfirm(
                    '⚠ Check Before You Pay',
                    'This is a voluntary gift. There is no repayment.\n\n' +
                      '• Check the bill photo, amount and date carefully\n' +
                      '• In your UPI app, verify the receiver name before paying\n' +
                      '• Patronova does not hold your money and cannot refund payments\n' +
                      '• If this bill looks fake, cancel and report it',
                    'I Understand, Continue',
                    () => setUpiRevealed(true)
                  )
                }>
                <Text style={s.goldBtnText}>Reveal UPI & Pay</Text>
              </TouchableOpacity>
            ) : (
              <>
                <Text style={s.subHeading}>Pay using</Text>
                <View style={s.upiRow}>
                  {UPI_APPS.map((app) => (
                    <TouchableOpacity
                      key={app.id}
                      style={s.upiBtn}
                      onPress={() => openUpiApp(app.id)}>
                      <View
                        style={[
                          s.upiLogo,
                          {
                            backgroundColor: app.bg,
                            borderColor: app.id === 'gpay' ? '#DADCE0' : app.bg,
                          },
                        ]}>
                        <Text style={[s.upiLogoText, { color: app.fg }]}>
                          {app.short}
                        </Text>
                      </View>
                      <Text style={s.upiBtnText}>{app.label}</Text>
                    </TouchableOpacity>
                  ))}
                </View>
                <TouchableOpacity
                  style={[s.photoBox, { height: 150 }]}
                  onPress={() => pickImage('proof')}>
                  {proofImage ? (
                    <Image
                      key={proofImage}
                      source={{ uri: proofImage }}
                      style={s.photoPreview}
                      resizeMode="cover"
                    />
                  ) : (
                    <>
                      <View style={s.plusCircle}>
                        <Text style={s.plusText}>+</Text>
                      </View>
                      <Text style={s.photoBoxText}>
                        Upload payment screenshot proof
                      </Text>
                      <Text style={s.empty}>Required for owner approval</Text>
                    </>
                  )}
                </TouchableOpacity>
                {proofUploading ? (
                  <ActivityIndicator color={c.gold} style={{ marginTop: 16 }} />
                ) : (
                  <TouchableOpacity
                    style={[
                      s.goldBtn,
                      (!upiClicked || !proofBase64) && s.disabledBtn,
                    ]}
                    disabled={!upiClicked || !proofBase64}
                    onPress={confirmPaid}>
                    <Text style={s.goldBtnText}>
                      {!upiClicked
                        ? 'Open UPI App First'
                        : !proofBase64
                        ? 'Upload Screenshot First'
                        : 'I Have Paid'}
                    </Text>
                  </TouchableOpacity>
                )}
                {!upiClicked && (
                  <Text style={s.hintText}>
                    After payment, take screenshot, press Back, upload proof,
                    then tap I Have Paid
                  </Text>
                )}
              </>
            )}
            <TouchableOpacity style={s.secondaryBtn} onPress={closeBill}>
              <Text style={s.secondaryText}>Cancel Payment</Text>
            </TouchableOpacity>
            <View style={{ height: 120 }} />
          </ScrollView>
        </Animated.View>
      </KeyboardAvoidingView>
    );

  const chatPeople = directory.filter(
    (p) =>
      p.id !== user.id &&
      isConnected(p.id) &&
      (!chatSearch.trim() ||
        p.username.toLowerCase().includes(chatSearch.trim().toLowerCase()) ||
        (p.display_name || '')
          .toLowerCase()
          .includes(chatSearch.trim().toLowerCase()))
  );
  const friendResults = directory.filter((p) => {
    if (p.id === user.id || blockedIds.includes(p.id)) return false;
    const q = friendSearch.trim().toLowerCase();
    return (
      !q ||
      p.username.toLowerCase().includes(q) ||
      (p.display_name || '').toLowerCase().includes(q)
    );
  });
  const chatMessages = chatWith
    ? messages.filter(
        (m) =>
          !hiddenMsgIds.includes(m.id) &&
          ((m.sender_id === user.id && m.receiver_id === chatWith.id) ||
            (m.sender_id === chatWith.id && m.receiver_id === user.id))
      )
    : [];

  return (
    <KeyboardAvoidingView
      style={s.screen}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}>
      <StatusBar
        barStyle={dark ? 'light-content' : 'dark-content'}
        backgroundColor={c.bg}
      />
      {Background({ page: screen })}
      {CalendarModal()}
      {DeleteModal()}
      {NotifModal()}
      {FollowListModal()}
      {MenuModals()}
      {Toast()}
      <Animated.View style={pageStyle}>
        <ScrollView
          style={{ flex: 1 }}
          contentContainerStyle={s.content}
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
          refreshControl={
            <RefreshControl
              refreshing={refreshing}
              onRefresh={onRefresh}
              tintColor={c.gold}
              colors={[c.gold]}
            />
          }>
          {screen === 'home' && (
            <View style={s.header}>
              <View style={s.brandRow}>
                <View
                  style={{
                    width: 48,
                    height: 48,
                    borderRadius: 12,
                    borderWidth: 1,
                    borderColor: c.gold,
                    marginRight: 12,
                    overflow: 'hidden',
                    backgroundColor: '#000',
                  }}>
                  <Image
                    source={require('./assets/logo.png')}
                    style={{
                      width: 80,
                      height: 80,
                      marginLeft: -16,
                      marginTop: -16,
                    }}
                    resizeMode="cover"
                  />
                </View>
                <View>
                  <Text style={s.logo}>PATRONOVA</Text>
                  <Text style={s.tagline}>PAY A BILL · EARN THE TITLE</Text>
                </View>
              </View>
              <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                <HeaderIcon
                  type="activity"
                  scr="activity"
                  badge={pendingApprovals}
                />
                <HeaderIcon
                  type="notifications"
                  scr="notifications"
                  badge={unseenCount}
                />
                <HeaderIcon type="chat" scr="chat" badge={unreadChats} big />
              </View>
            </View>
          )}
          {banner}
          {dataLoading &&
          ![
            'settings',
            'profileSettings',
            'appearance',
            'privacy',
            'notifSettings',
            'post',
          ].includes(screen) ? (
            <SkeletonPage page={screen} />
          ) : (
            <>
              {screen === 'postFeed' && (
                <>
                  <View style={s.profileHeader}>
                    <TouchableOpacity
                      onPress={() => go(feedBack)}
                      style={s.calNav}>
                      <Text style={s.calNavText}>‹</Text>
                    </TouchableOpacity>
                    <Text
                      style={[
                        s.heading,
                        { marginBottom: 0, flex: 1, marginLeft: 14 },
                      ]}>
                      Posts
                    </Text>
                  </View>
                  {feedBills.length === 0 ? (
                    <Text style={s.empty}>No posts</Text>
                  ) : (
                    feedBills.map((bill) => (
                      <View key={bill.id} style={s.postCard}>
                        {bill.image_url &&
                        !bill.image_url.includes('placeholder') ? (
                          <Image
                            source={{ uri: bill.image_url }}
                            style={s.postPhoto}
                            resizeMode="cover"
                          />
                        ) : (
                          <View
                            style={[
                              s.postPhoto,
                              {
                                alignItems: 'center',
                                justifyContent: 'center',
                              },
                            ]}>
                            <Text style={{ color: c.gold, fontSize: 34 }}>
                              ♛
                            </Text>
                          </View>
                        )}
                        <View style={s.postBottom}>
                          {avatar(
                            feedOwner?.avatar_url,
                            feedOwner?.display_name,
                            30
                          )}
                          <View style={{ flex: 1 }}>
                            <Text style={s.postUser}>
                              @{feedOwner?.username || profile.username} ·{' '}
                              {timeAgo(bill.created_at)} · Verified ✓
                            </Text>
                            <Text style={s.postTitle}>
                              {bill.title} · ₹{bill.amount} ·{' '}
                              {bill.payment_status
                                ? bill.payment_status.toUpperCase()
                                : bill.status === 'paid'
                                ? 'Paid ✓'
                                : 'Open'}
                            </Text>
                            {bill.description ? (
                              <Text style={s.postDesc}>{bill.description}</Text>
                            ) : null}
                          </View>
                          {feedCanDelete ? (
                            <TouchableOpacity
                              style={s.dotsBtn}
                              onPress={() => {
                                setPostMenu(bill);
                                setEditDesc(bill.description || '');
                              }}>
                              <Text style={s.dotsText}>⋮</Text>
                            </TouchableOpacity>
                          ) : (
                            <TouchableOpacity
                              style={s.dotsBtn}
                              onPress={() => openReport(feedOwner, bill)}>
                              <Text style={s.dotsText}>⚠</Text>
                            </TouchableOpacity>
                          )}
                        </View>
                      </View>
                    ))
                  )}
                </>
              )}

              {screen === 'userProfile' && viewUser && (
                <>
                  <View style={s.profileHeader}>
                    <TouchableOpacity
                      onPress={() => go('home')}
                      style={s.calNav}>
                      <Text style={s.calNavText}>‹</Text>
                    </TouchableOpacity>
                    <Text
                      style={[
                        s.heading,
                        { marginBottom: 0, flex: 1, marginLeft: 14 },
                      ]}>
                      @{viewUser.username}
                    </Text>
                    <TouchableOpacity
                      style={[
                        s.followBtn,
                        followingIds.includes(viewUser.id) && s.followingBtn,
                      ]}
                      onPress={() => toggleFollow(viewUser)}>
                      <Text
                        style={[
                          s.followText,
                          followingIds.includes(viewUser.id) && {
                            color: c.gold,
                          },
                        ]}>
                        {followLabel(viewUser.id)}
                      </Text>
                    </TouchableOpacity>
                  </View>
                  <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                    <View style={s.profilePicSmall}>
                      {viewUser.avatar_url ? (
                        <Image
                          source={{ uri: viewUser.avatar_url }}
                          style={s.profilePicSmallImg}
                          resizeMode="cover"
                        />
                      ) : (
                        <Text style={s.logoPBig}>
                          {(viewUser.display_name || 'P')[0].toUpperCase()}
                        </Text>
                      )}
                    </View>
                    <View
                      style={{
                        flex: 1,
                        flexDirection: 'row',
                        justifyContent: 'space-around',
                      }}>
                      <View style={s.profileStat}>
                        <Text style={s.profileStatNum}>{viewBills.length}</Text>
                        <Text style={s.profileStatLabel}>Posts</Text>
                      </View>
                      <View style={s.profileStat}>
                        <Text style={s.profileStatNum}>
                          {viewUser.followers_count ?? 0}
                        </Text>
                        <Text style={s.profileStatLabel}>Followers</Text>
                      </View>
                      <View style={s.profileStat}>
                        <Text style={s.profileStatNum}>
                          {viewUser.following_count ?? 0}
                        </Text>
                        <Text style={s.profileStatLabel}>Following</Text>
                      </View>
                    </View>
                  </View>
                  <Text style={[s.profileName, { marginTop: 14 }]}>
                    {viewUser.display_name}
                  </Text>
                  <Text style={s.empty}>
                    {viewUser.profession || 'Other'}
                    {viewUser.location ? ' · ' + viewUser.location : ''}
                  </Text>
                  {viewUser.bio ? (
                    <Text style={[s.empty, { color: c.text, marginTop: 6 }]}>
                      {viewUser.bio}
                    </Text>
                  ) : null}
                  <View style={{ flexDirection: 'row', marginTop: 14 }}>
                    <TouchableOpacity
                      style={[
                        s.msgBtn,
                        {
                          flex: 1,
                          alignItems: 'center',
                          marginLeft: 0,
                          marginRight: 8,
                        },
                      ]}
                      onPress={() => openReport(viewUser, null)}>
                      <Text style={[s.followText, { color: c.error }]}>
                        ⚠ Report
                      </Text>
                    </TouchableOpacity>
                    <TouchableOpacity
                      style={[
                        s.msgBtn,
                        { flex: 1, alignItems: 'center', marginLeft: 0 },
                      ]}
                      onPress={() => confirmBlock(viewUser)}>
                      <Text style={[s.followText, { color: c.error }]}>
                        {blockedIds.includes(viewUser.id)
                          ? 'Unblock'
                          : '🚫 Block'}
                      </Text>
                    </TouchableOpacity>
                  </View>
                  <Text style={[s.subHeading, { marginTop: 22 }]}>Posts</Text>
                  {viewUser.is_private &&
                  !followingIds.includes(viewUser.id) ? (
                    <View style={s.privateBox}>
                      <Text style={{ fontSize: 34 }}>🔒</Text>
                      <Text style={s.subHeading}>This account is private</Text>
                      <Text style={s.empty}>
                        Follow this user and wait for acceptance to see posts
                      </Text>
                    </View>
                  ) : viewBills.length === 0 ? (
                    <Text style={s.empty}>No posts yet</Text>
                  ) : (
                    <View style={s.grid}>
                      {viewBills.map((b) => (
                        <TouchableOpacity
                          key={b.id}
                          style={s.gridItem}
                          onPress={() =>
                            openPostFeed(viewUser, viewBills, false, b.id)
                          }>
                          {b.image_url &&
                          !b.image_url.includes('placeholder') ? (
                            <Image
                              source={{ uri: b.image_url }}
                              style={s.gridImg}
                              resizeMode="cover"
                            />
                          ) : (
                            <View
                              style={[
                                s.gridImg,
                                {
                                  alignItems: 'center',
                                  justifyContent: 'center',
                                },
                              ]}>
                              <Text style={{ color: c.gold, fontSize: 22 }}>
                                ♛
                              </Text>
                            </View>
                          )}
                          <View style={s.gridOverlay}>
                            <Text style={s.gridText}>
                              ₹{b.amount} ·{' '}
                              {b.status === 'paid' ? 'Paid ✓' : 'Open'}
                            </Text>
                            <Text style={s.gridTextSmall}>
                              {timeAgo(b.created_at)}
                            </Text>
                          </View>
                        </TouchableOpacity>
                      ))}
                    </View>
                  )}
                </>
              )}

              {screen === 'friends' && (
                <>
                  <Text style={s.heading}>Friends</Text>
                  {incomingRequests.length > 0 && (
                    <>
                      <Text style={s.subHeading}>Follow Requests</Text>
                      {incomingRequests.map((f) => {
                        const person = personById(f.follower_id);
                        if (!person) return null;
                        return (
                          <View key={f.id} style={s.card}>
                            <View
                              style={{
                                flexDirection: 'row',
                                alignItems: 'center',
                              }}>
                              <TouchableOpacity
                                style={{
                                  flexDirection: 'row',
                                  alignItems: 'center',
                                  flex: 1,
                                }}
                                onPress={() => openUserProfile(person)}>
                                {avatar(
                                  person.avatar_url,
                                  person.display_name,
                                  46
                                )}
                                <View style={{ flex: 1 }}>
                                  <Text style={s.billTitle}>
                                    @{person.username}
                                  </Text>
                                  <Text style={s.empty}>
                                    {person.display_name} ·{' '}
                                    {timeAgo(f.created_at)}
                                  </Text>
                                </View>
                              </TouchableOpacity>
                              <TouchableOpacity
                                style={s.followBtn}
                                onPress={() => respondRequest(f.id, true)}>
                                <Text style={s.followText}>Accept</Text>
                              </TouchableOpacity>
                              <TouchableOpacity
                                style={s.msgBtn}
                                onPress={() => respondRequest(f.id, false)}>
                                <Text
                                  style={[s.followText, { color: c.error }]}>
                                  Reject
                                </Text>
                              </TouchableOpacity>
                            </View>
                          </View>
                        );
                      })}
                    </>
                  )}
                  <View style={s.inputWrap}>
                    <TextInput
                      style={s.inputInner}
                      placeholder="Search username or name"
                      placeholderTextColor={c.sub}
                      value={friendSearch}
                      onChangeText={setFriendSearch}
                    />
                    <Text style={s.watermark}>Search</Text>
                  </View>
                  <Text style={s.subHeading}>Suggested Patrons</Text>
                  {friendResults.length === 0 ? (
                    <Text style={s.empty}>No users found</Text>
                  ) : (
                    friendResults.map((person) => {
                      const following = followingIds.includes(person.id);
                      return (
                        <View key={person.id} style={s.card}>
                          <View
                            style={{
                              flexDirection: 'row',
                              alignItems: 'center',
                            }}>
                            <TouchableOpacity
                              style={{
                                flexDirection: 'row',
                                alignItems: 'center',
                                flex: 1,
                              }}
                              onPress={() => openUserProfile(person)}>
                              {avatar(
                                person.avatar_url,
                                person.display_name,
                                48
                              )}
                              <View style={{ flex: 1 }}>
                                <Text style={s.billTitle}>
                                  @{person.username}
                                  {person.is_private ? ' 🔒' : ''}
                                </Text>
                                <Text style={s.empty}>
                                  {person.display_name} ·{' '}
                                  {person.profession || 'Other'}
                                  {followerIds.includes(person.id) && !following
                                    ? ' · Followed you'
                                    : ''}
                                </Text>
                              </View>
                            </TouchableOpacity>
                            <TouchableOpacity
                              style={[s.followBtn, following && s.followingBtn]}
                              onPress={() => toggleFollow(person)}>
                              <Text
                                style={[
                                  s.followText,
                                  following && { color: c.gold },
                                ]}>
                                {followLabel(person.id)}
                              </Text>
                            </TouchableOpacity>
                            <TouchableOpacity
                              style={s.dotsBtn}
                              onPress={() => setChatMenuUser(person)}>
                              <Text style={s.dotsText}>⋮</Text>
                            </TouchableOpacity>
                          </View>
                        </View>
                      );
                    })
                  )}
                  {blockedIds.length > 0 && (
                    <>
                      <Text style={[s.subHeading, { marginTop: 10 }]}>
                        Blocked Users
                      </Text>
                      {directory
                        .filter((p) => blockedIds.includes(p.id))
                        .map((person) => (
                          <View key={person.id} style={s.card}>
                            <View
                              style={{
                                flexDirection: 'row',
                                alignItems: 'center',
                              }}>
                              {avatar(
                                person.avatar_url,
                                person.display_name,
                                44
                              )}
                              <View style={{ flex: 1 }}>
                                <Text style={s.billTitle}>
                                  @{person.username}
                                </Text>
                                <Text style={s.empty}>Blocked</Text>
                              </View>
                              <TouchableOpacity
                                style={s.smallBtn}
                                onPress={() => toggleBlock(person)}>
                                <Text style={s.smallBtnText}>Unblock</Text>
                              </TouchableOpacity>
                            </View>
                          </View>
                        ))}
                    </>
                  )}
                </>
              )}

              {screen === 'chat' && (
                <>
                  <Text style={s.heading}>Messages</Text>
                  <View style={s.inputWrap}>
                    <TextInput
                      style={s.inputInner}
                      placeholder="Search username"
                      placeholderTextColor={c.sub}
                      value={chatSearch}
                      onChangeText={setChatSearch}
                    />
                    <Text style={s.watermark}>Search</Text>
                  </View>
                  {chatPeople.length === 0 ? (
                    <Text style={s.empty}>
                      Messaging opens after follow request is accepted ♛
                    </Text>
                  ) : (
                    chatPeople.map((person) => {
                      const last = [...messages]
                        .reverse()
                        .find(
                          (m) =>
                            m.sender_id === person.id ||
                            m.receiver_id === person.id
                        );
                      const unread = mutedIds.includes(person.id)
                        ? 0
                        : messages.filter(
                            (m) =>
                              m.sender_id === person.id &&
                              m.receiver_id === user.id &&
                              !m.is_read
                          ).length;
                      return (
                        <TouchableOpacity
                          key={person.id}
                          style={s.card}
                          onPress={() => openChat(person)}>
                          <View
                            style={{
                              flexDirection: 'row',
                              alignItems: 'center',
                            }}>
                            {avatar(person.avatar_url, person.display_name, 48)}
                            <View style={{ flex: 1 }}>
                              <Text style={s.billTitle}>
                                @{person.username}
                                {mutedIds.includes(person.id) ? ' 🔕' : ''}
                              </Text>
                              <Text
                                style={[
                                  s.empty,
                                  typingFrom === person.id && {
                                    color: c.success,
                                    fontWeight: '700',
                                  },
                                ]}
                                numberOfLines={1}>
                                {typingFrom === person.id
                                  ? 'typing...'
                                  : last
                                  ? last.message.startsWith('[image]')
                                    ? '📷 Photo'
                                    : last.message
                                  : 'Start a conversation'}
                                {typingFrom !== person.id && last
                                  ? ' · ' + timeAgo(last.created_at)
                                  : ''}
                              </Text>
                            </View>
                            {unread > 0 && (
                              <View style={s.unreadBadge}>
                                <Text style={s.notifDotText}>{unread}</Text>
                              </View>
                            )}
                            <TouchableOpacity
                              style={s.dotsBtn}
                              onPress={() => setChatMenuUser(person)}>
                              <Text style={s.dotsText}>⋮</Text>
                            </TouchableOpacity>
                          </View>
                        </TouchableOpacity>
                      );
                    })
                  )}
                </>
              )}

              {screen === 'chatDetail' && chatWith && (
                <>
                  <View
                    style={{
                      flexDirection: 'row',
                      alignItems: 'center',
                      marginBottom: 16,
                    }}>
                    <TouchableOpacity
                      onPress={() => go('chat')}
                      style={s.calNav}>
                      <Text style={s.calNavText}>‹</Text>
                    </TouchableOpacity>
                    <View style={{ width: 12 }} />
                    <TouchableOpacity
                      style={{
                        flexDirection: 'row',
                        alignItems: 'center',
                        flex: 1,
                      }}
                      onPress={() => openUserProfile(chatWith)}>
                      {avatar(chatWith.avatar_url, chatWith.display_name, 44)}
                      <View style={{ flex: 1 }}>
                        <Text style={s.billTitle}>@{chatWith.username}</Text>
                        <Text
                          style={[
                            s.empty,
                            typingFrom === chatWith.id && {
                              color: c.success,
                              fontWeight: '700',
                            },
                          ]}>
                          {typingFrom === chatWith.id
                            ? 'typing...'
                            : chatWith.display_name + ' · Connected ♛'}
                        </Text>
                      </View>
                    </TouchableOpacity>
                    <TouchableOpacity
                      style={s.dotsBtn}
                      onPress={() => setChatMenuUser(chatWith)}>
                      <Text style={s.dotsText}>⋮</Text>
                    </TouchableOpacity>
                  </View>
                  {chatMessages.length === 0 ? (
                    <Text style={s.empty}>No messages yet, say hello ♛</Text>
                  ) : (
                    chatMessages.map((m) => {
                      const mine = m.sender_id === user.id;
                      const isImage = m.message.startsWith('[image]');
                      return (
                        <TouchableOpacity
                          key={m.id}
                          delayLongPress={500}
                          onLongPress={() => setMsgMenu(m)}
                          style={[
                            s.chatBubble,
                            mine ? s.chatMine : s.chatTheirs,
                          ]}>
                          {isImage ? (
                            <PrivateImage
                              uri={m.message.replace('[image]', '')}
                              style={s.chatImage}
                              resizeMode="cover"
                            />
                          ) : (
                            <Text
                              style={[s.chatText, mine && { color: '#111' }]}>
                              {m.message}
                            </Text>
                          )}
                          <Text style={[s.chatTime, mine && { color: '#444' }]}>
                            {timeAgo(m.created_at)}
                            {mine ? ' ✓✓' : ''}
                          </Text>
                        </TouchableOpacity>
                      );
                    })
                  )}
                  <View style={{ height: 110 }} />
                </>
              )}

              {screen === 'notifications' && (
                <>
                  <View style={s.profileHeader}>
                    <Text style={[s.heading, { marginBottom: 0 }]}>
                      Notifications
                    </Text>
                    {unseenCount > 0 && (
                      <TouchableOpacity
                        style={s.markAllBtn}
                        onPress={markAllRead}>
                        <Text style={s.markAllText}>Mark all read</Text>
                      </TouchableOpacity>
                    )}
                  </View>
                  {notifications.length === 0 ? (
                    <Text style={s.empty}>No notifications yet</Text>
                  ) : (
                    notifications.map((n) => {
                      const read = seenIds.includes(n.id);
                      return (
                        <TouchableOpacity
                          key={n.id}
                          style={[s.card, read && { opacity: 0.55 }]}
                          onPress={() => {
                            markNotifSeen(n);
                            setOpenNotif(n);
                          }}>
                          <View
                            style={{
                              flexDirection: 'row',
                              alignItems: 'center',
                            }}>
                            <View style={s.notifIcon}>
                              <Text style={s.notifIconText}>{n.icon}</Text>
                            </View>
                            <View style={{ flex: 1 }}>
                              <Text style={s.billTitle}>{n.title}</Text>
                              <Text style={s.empty}>{n.sub}</Text>
                              <Text style={read ? s.readBadge : s.unreadText}>
                                {read ? 'READ ✓' : 'NEW'}
                              </Text>
                            </View>
                            {!read && <View style={s.unreadDot} />}
                            <Text style={{ color: c.gold, fontSize: 18 }}>
                              ›
                            </Text>
                          </View>
                          {n.type === 'request' && (
                            <View
                              style={{ flexDirection: 'row', marginTop: 12 }}>
                              <TouchableOpacity
                                style={[s.payBtn, { flex: 1, marginRight: 8 }]}
                                onPress={() =>
                                  respondRequest(n.followId, true)
                                }>
                                <Text style={s.payText}>Accept</Text>
                              </TouchableOpacity>
                              <TouchableOpacity
                                style={[
                                  s.msgBtn,
                                  {
                                    flex: 1,
                                    alignItems: 'center',
                                    marginLeft: 0,
                                  },
                                ]}
                                onPress={() =>
                                  respondRequest(n.followId, false)
                                }>
                                <Text
                                  style={[s.followText, { color: c.error }]}>
                                  Reject
                                </Text>
                              </TouchableOpacity>
                            </View>
                          )}
                        </TouchableOpacity>
                      );
                    })
                  )}
                </>
              )}

              {screen === 'activity' && (
                <>
                  <Text style={s.heading}>Your Activity</Text>
                  <View style={s.statsRow}>
                    {[
                      ['₹' + totalPaid, 'Total Paid'],
                      [
                        myPayments.filter((p) => p.status === 'confirmed')
                          .length,
                        'Bills Paid',
                      ],
                      [myRank >= 0 ? '#' + (myRank + 1) : '-', 'Weekly Rank'],
                    ].map(([v, l]) => (
                      <View key={l} style={s.statBox}>
                        <Text style={s.statValue}>{v}</Text>
                        <Text style={s.statLabel}>{l}</Text>
                      </View>
                    ))}
                  </View>
                  <Text style={s.subHeading}>Bills you paid</Text>
                  {myPayments.length === 0 ? (
                    <Text style={s.empty}>You have not paid any bill yet</Text>
                  ) : (
                    myPayments.map((p) => (
                      <View key={p.id} style={s.card}>
                        <View style={s.cardMiddle}>
                          {avatar(
                            p.bills?.profiles?.avatar_url,
                            p.bills?.profiles?.display_name,
                            40
                          )}
                          <View style={{ flex: 1 }}>
                            <Text style={s.billTitle}>
                              {p.bills?.title || 'Bill'}
                            </Text>
                            <Text style={s.empty}>
                              For {p.bills?.profiles?.display_name || 'user'} ·{' '}
                              {timeAgo(p.created_at)}
                            </Text>
                            {payNoteOf(p) ? (
                              <Text style={[s.empty, { color: c.text }]}>
                                💬 “{payNoteOf(p)}”
                              </Text>
                            ) : null}
                          </View>
                          {catBadge(p.bills?.category || 'other')}
                          <Text style={s.amount}>₹{p.amount}</Text>
                        </View>
                        {p.proof_image_url &&
                          !p.proof_image_url.includes('placeholder') && (
                            <>
                              <Text style={s.empty}>Payment proof ✓</Text>
                              <PrivateImage
                                uri={p.proof_image_url}
                                style={[
                                  s.billPhoto,
                                  { height: 180, marginVertical: 10 },
                                ]}
                                resizeMode="cover"
                              />
                            </>
                          )}
                        <Text
                          style={
                            p.status === 'confirmed'
                              ? s.paidBadge
                              : p.status === 'rejected'
                              ? s.rejectedBadge
                              : s.openBadge
                          }>
                          {p.status === 'confirmed'
                            ? 'PAID & CONFIRMED ♛'
                            : p.status === 'rejected'
                            ? 'REJECTED BY @' +
                              (p.bills?.profiles?.username || 'USER') +
                              ' · BILL OPEN AGAIN'
                            : 'PENDING APPROVAL ⏳'}
                        </Text>
                      </View>
                    ))
                  )}
                  <Text style={[s.subHeading, { marginTop: 22 }]}>
                    Bills you posted
                  </Text>
                  {myBills.length === 0 ? (
                    <Text style={s.empty}>
                      No bills posted yet, tap + to post
                    </Text>
                  ) : (
                    myBills.map((b) => (
                      <View key={b.id} style={s.card}>
                        <View
                          style={{
                            flexDirection: 'row',
                            alignItems: 'center',
                          }}>
                          {catBadge(b.category)}
                          <Text style={s.category}>
                            {b.category.toUpperCase()} · VERIFIED ✓
                          </Text>
                          <Text
                            style={[s.empty, { marginLeft: 8, marginTop: 0 }]}>
                            · {timeAgo(b.created_at)}
                          </Text>
                        </View>
                        <View style={s.cardMiddle}>
                          {avatar(profile.avatar_url, profile.display_name, 40)}
                          <View style={{ flex: 1 }}>
                            <Text style={s.billTitle}>{b.title}</Text>
                            <Text style={s.empty}>{profile.display_name}</Text>
                            {b.description ? (
                              <Text style={s.empty}>{b.description}</Text>
                            ) : null}
                          </View>
                          <Text style={s.amount}>₹{b.amount}</Text>
                        </View>
                        <View
                          style={{
                            flexDirection: 'row',
                            justifyContent: 'space-between',
                            alignItems: 'center',
                          }}>
                          <Text
                            style={
                              b.status === 'paid' ? s.paidBadge : s.openBadge
                            }>
                            {b.status === 'paid'
                              ? 'PAID ✓'
                              : b.status === 'reserved'
                              ? 'RESERVED · Payment in progress'
                              : 'OPEN · Waiting for Patron'}
                          </Text>
                          <TouchableOpacity
                            style={s.dotsBtn}
                            onPress={() => {
                              setPostMenu(b);
                              setEditDesc(b.description || '');
                            }}>
                            <Text style={s.dotsText}>⋮</Text>
                          </TouchableOpacity>
                        </View>
                      </View>
                    ))
                  )}
                  {receivedPayments.filter((p) => p.status !== 'rejected')
                    .length > 0 && (
                    <>
                      <Text style={[s.subHeading, { marginTop: 22 }]}>
                        Paid to you · Approve
                      </Text>
                      {receivedPayments
                        .filter((p) => p.status !== 'rejected')
                        .map((p) => (
                          <View key={p.id} style={s.card}>
                            <View style={s.cardMiddle}>
                              {avatar(
                                p.profiles?.avatar_url,
                                p.profiles?.display_name,
                                40
                              )}
                              <View style={{ flex: 1 }}>
                                <Text style={s.billTitle}>
                                  {p.bills?.title || 'Bill'}
                                </Text>
                                <Text style={s.empty}>
                                  Paid by {p.profiles?.display_name || 'Patron'}{' '}
                                  @{p.profiles?.username || ''} ·{' '}
                                  {timeAgo(p.created_at)}
                                </Text>
                                {payNoteOf(p) ? (
                                  <Text
                                    style={[
                                      s.empty,
                                      { color: c.text, fontSize: 14 },
                                    ]}>
                                    💬 “{payNoteOf(p)}”
                                  </Text>
                                ) : null}
                              </View>
                              <Text style={s.amount}>₹{p.amount}</Text>
                            </View>
                            {p.proof_image_url &&
                            !p.proof_image_url.includes('placeholder') ? (
                              <>
                                <Text style={s.empty}>
                                  Payment screenshot proof, check amount and UPI
                                  before approve
                                </Text>
                                <PrivateImage
                                  uri={p.proof_image_url}
                                  style={[
                                    s.billPhoto,
                                    { height: 220, marginVertical: 10 },
                                  ]}
                                  resizeMode="cover"
                                />
                              </>
                            ) : (
                              <Text style={[s.empty, { color: c.error }]}>
                                No screenshot proof
                              </Text>
                            )}
                            {p.status === 'confirmed' ? (
                              <Text style={s.paidBadge}>
                                RECEIVED & CONFIRMED ♛
                              </Text>
                            ) : (
                              <View style={{ flexDirection: 'row' }}>
                                <TouchableOpacity
                                  style={[
                                    s.payBtn,
                                    { flex: 1, marginRight: 8 },
                                  ]}
                                  onPress={() => respondPayment(p, true)}>
                                  <Text style={s.payText}>Approve Paid ✓</Text>
                                </TouchableOpacity>
                                <TouchableOpacity
                                  style={[
                                    s.msgBtn,
                                    {
                                      flex: 1,
                                      alignItems: 'center',
                                      marginLeft: 0,
                                      paddingVertical: 13,
                                    },
                                  ]}
                                  onPress={() => respondPayment(p, false)}>
                                  <Text
                                    style={[s.followText, { color: c.error }]}>
                                    Not Paid ✕
                                  </Text>
                                </TouchableOpacity>
                              </View>
                            )}
                          </View>
                        ))}
                    </>
                  )}
                </>
              )}

              {screen === 'post' && (
                <>
                  <Text style={s.heading}>Post Bill</Text>
                  <Text style={s.empty}>
                    Bill verification: clear bill photo, correct amount, correct
                    UPI and description compulsory
                  </Text>
                  <View style={{ height: 12 }} />
                  <TouchableOpacity
                    style={[
                      s.photoBox,
                      errors.photo && { borderColor: c.error },
                    ]}
                    onPress={() => pickImage('bill')}>
                    {billImage ? (
                      <Image
                        key={billImage}
                        source={{ uri: billImage }}
                        style={s.photoPreview}
                        resizeMode="cover"
                      />
                    ) : (
                      <>
                        <View style={s.plusCircle}>
                          <Text style={s.plusText}>+</Text>
                        </View>
                        <Text style={s.photoBoxText}>
                          Add bill photo for verification
                        </Text>
                        <Text style={s.empty}>JPEG, PNG, WEBP only</Text>
                      </>
                    )}
                  </TouchableOpacity>
                  {errors.photo ? (
                    <Text style={s.errorText}>{errors.photo}</Text>
                  ) : null}
                  <Text style={s.subHeading}>
                    Category · tap to auto-fill title
                  </Text>
                  {chips(CATEGORIES, category, selectCategory)}
                  {field('Bill title e.g. Restaurant', 'title', {
                    cap: 'sentences',
                    wm: 'Title',
                  })}
                  {field(
                    'Description e.g. Family dinner, need help',
                    'description',
                    { cap: 'sentences', wm: 'Caption' }
                  )}
                  {field('Amount in rupees', 'amount', {
                    num: true,
                    wm: 'Amount',
                  })}
                  {field('Your UPI ID e.g. 9876543210@ybl', 'upi', {
                    wm: 'UPI ID',
                  })}
                  <Text style={s.hintText}>
                    Valid UPI: 9876543210@ybl · name@okhdfc · name@okicici ·
                    name@paytm · Fake bills can be reported
                  </Text>
                  <TouchableOpacity style={s.primaryBtn} onPress={postBill}>
                    <Text style={s.primaryText}>Verify & Post Bill</Text>
                  </TouchableOpacity>
                  <View style={{ height: 180 }} />
                </>
              )}

              {screen === 'profile' && (
                <>
                  <View style={s.profileHeader}>
                    <Text style={[s.heading, { marginBottom: 0 }]}>
                      @{profile.username || 'username'}
                      {profile.is_private ? ' 🔒' : ''}
                    </Text>
                    <TouchableOpacity
                      style={s.settingsBtn}
                      onPress={() => go('settings')}>
                      <Text style={s.settingsBtnText}>⚙ Settings</Text>
                    </TouchableOpacity>
                  </View>
                  <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                    <TouchableOpacity
                      style={s.profilePicSmall}
                      onPress={() => pickImage('avatar')}>
                      {profile.avatar_url ? (
                        <Image
                          key={profile.avatar_url}
                          source={{ uri: profile.avatar_url }}
                          style={s.profilePicSmallImg}
                          resizeMode="cover"
                        />
                      ) : (
                        <Text style={s.logoPBig}>
                          {(profile.display_name || 'P')[0].toUpperCase()}
                        </Text>
                      )}
                      <View style={s.addBadge}>
                        <Text style={s.addBadgeText}>+</Text>
                      </View>
                    </TouchableOpacity>
                    <View
                      style={{
                        flex: 1,
                        flexDirection: 'row',
                        justifyContent: 'space-around',
                      }}>
                      <View style={s.profileStat}>
                        <Text style={s.profileStatNum}>{myBills.length}</Text>
                        <Text style={s.profileStatLabel}>Posts</Text>
                      </View>
                      <TouchableOpacity
                        style={s.profileStat}
                        onPress={() => setFollowListType('followers')}>
                        <Text style={s.profileStatNum}>{followerCount}</Text>
                        <Text style={s.profileStatLabel}>Followers</Text>
                      </TouchableOpacity>
                      <TouchableOpacity
                        style={s.profileStat}
                        onPress={() => setFollowListType('following')}>
                        <Text style={s.profileStatNum}>
                          {followingIds.length}
                        </Text>
                        <Text style={s.profileStatLabel}>Following</Text>
                      </TouchableOpacity>
                    </View>
                  </View>
                  <Text style={[s.profileName, { marginTop: 14 }]}>
                    {profile.display_name || 'Patron'}
                  </Text>
                  <Text style={s.empty}>
                    {profile.profession || 'Other'}
                    {profile.location ? ' · ' + profile.location : ''}
                  </Text>
                  {profile.bio ? (
                    <Text style={[s.empty, { color: c.text, marginTop: 6 }]}>
                      {profile.bio}
                    </Text>
                  ) : null}
                  <View style={s.moneyBox}>
                    <Text style={s.moneyLabel}>♛ MONEY PAID</Text>
                    <Text style={s.moneyValue}>₹{totalPaid}</Text>
                    <Text style={s.empty}>
                      {
                        myPayments.filter((p) => p.status === 'confirmed')
                          .length
                      }{' '}
                      bills confirmed · Weekly rank{' '}
                      {myRank >= 0 ? '#' + (myRank + 1) : '-'}
                      {pendingPaid > 0
                        ? ' · ₹' + pendingPaid + ' pending approval'
                        : ''}
                    </Text>
                  </View>
                  <View style={s.profileTabs}>
                    <TouchableOpacity
                      style={[
                        s.profileTab,
                        profileTab === 'posts' && s.profileTabActive,
                      ]}
                      onPress={() => setProfileTab('posts')}>
                      <Text
                        style={[
                          s.profileTabText,
                          profileTab === 'posts' && { color: c.gold },
                        ]}>
                        ▦ Your Posts
                      </Text>
                    </TouchableOpacity>
                    <TouchableOpacity
                      style={[
                        s.profileTab,
                        profileTab === 'paid' && s.profileTabActive,
                      ]}
                      onPress={() => setProfileTab('paid')}>
                      <Text
                        style={[
                          s.profileTabText,
                          profileTab === 'paid' && { color: c.gold },
                        ]}>
                        ♛ Paid Posts
                      </Text>
                    </TouchableOpacity>
                  </View>
                  {profileTab === 'posts' ? (
                    myBills.length === 0 ? (
                      <Text style={s.empty}>
                        No posts yet, tap + to post your first bill
                      </Text>
                    ) : (
                      <View style={s.grid}>
                        {myBills.map((b) => (
                          <TouchableOpacity
                            key={b.id}
                            style={s.gridItem}
                            onPress={() =>
                              openPostFeed(
                                {
                                  username: profile.username,
                                  display_name: profile.display_name,
                                  avatar_url: profile.avatar_url,
                                },
                                myBills,
                                true,
                                b.id
                              )
                            }>
                            {b.image_url &&
                            !b.image_url.includes('placeholder') ? (
                              <Image
                                source={{ uri: b.image_url }}
                                style={s.gridImg}
                                resizeMode="cover"
                              />
                            ) : (
                              <View
                                style={[
                                  s.gridImg,
                                  {
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                  },
                                ]}>
                                <Text style={{ color: c.gold, fontSize: 22 }}>
                                  ♛
                                </Text>
                              </View>
                            )}
                            <View style={s.gridOverlay}>
                              <Text style={s.gridText}>
                                ₹{b.amount} ·{' '}
                                {b.status === 'paid'
                                  ? 'Paid ✓'
                                  : b.status === 'reserved'
                                  ? 'Reserved'
                                  : 'Open'}
                              </Text>
                              <Text style={s.gridTextSmall}>
                                {timeAgo(b.created_at)}
                              </Text>
                            </View>
                          </TouchableOpacity>
                        ))}
                      </View>
                    )
                  ) : paidPosts.length === 0 ? (
                    <Text style={s.empty}>
                      No paid posts yet, pay a bill and it will appear here ♛
                    </Text>
                  ) : (
                    <View style={s.grid}>
                      {paidPosts.map((b) => (
                        <TouchableOpacity
                          key={b.id + b.paid_at}
                          style={s.gridItem}
                          onPress={() =>
                            openPostFeed(
                              b.profiles || {
                                username: 'patron',
                                display_name: 'Patronova User',
                                avatar_url: '',
                              },
                              paidPosts,
                              false,
                              b.id
                            )
                          }>
                          {b.image_url &&
                          !b.image_url.includes('placeholder') ? (
                            <Image
                              source={{ uri: b.image_url }}
                              style={s.gridImg}
                              resizeMode="cover"
                            />
                          ) : (
                            <View
                              style={[
                                s.gridImg,
                                {
                                  alignItems: 'center',
                                  justifyContent: 'center',
                                },
                              ]}>
                              <Text style={{ color: c.gold, fontSize: 22 }}>
                                ♛
                              </Text>
                            </View>
                          )}
                          <View style={s.gridOverlay}>
                            <Text style={s.gridText}>
                              ₹{b.amount} ·{' '}
                              {b.payment_status === 'confirmed'
                                ? 'Paid ✓'
                                : 'Pending'}
                            </Text>
                            <Text style={s.gridTextSmall}>
                              @{b.profiles?.username || ''} ·{' '}
                              {timeAgo(b.paid_at)}
                            </Text>
                          </View>
                        </TouchableOpacity>
                      ))}
                    </View>
                  )}
                </>
              )}
              {screen === 'admin' &&
                profile.username === 'sriharijaswanth2244' && (
                  <>
                    <View style={s.profileHeader}>
                      <Text style={[s.heading, { marginBottom: 0 }]}>
                        ♛ Admin Panel
                      </Text>
                      <TouchableOpacity
                        style={s.settingsBtn}
                        onPress={() => go('settings')}>
                        <Text style={s.settingsBtnText}>‹ Back</Text>
                      </TouchableOpacity>
                    </View>
                    <View style={s.statsRow}>
                      {[
                        ['Users', adminStats.users],
                        ['Bills', adminStats.bills],
                        ['Payments', adminStats.payments],
                      ].map(([label, value]) => (
                        <View key={label} style={s.statBox}>
                          <Text style={s.statValue}>{value}</Text>
                          <Text style={s.statLabel}>{label}</Text>
                        </View>
                      ))}
                    </View>
                    <TouchableOpacity
                      style={s.secondaryBtn}
                      onPress={loadAdmin}>
                      <Text style={s.secondaryText}>Refresh Admin Data</Text>
                    </TouchableOpacity>
                    <Text style={[s.subHeading, { marginTop: 22 }]}>
                      Reports ({adminReports.length})
                    </Text>
                    {adminReports.length === 0 ? (
                      <Text style={s.empty}>
                        No reports yet. App is clean ♛
                      </Text>
                    ) : (
                      adminReports.map((r) => (
                        <View key={r.id} style={s.card}>
                          <Text style={s.billTitle}>
                            ⚠ {r.reason || 'Report'}
                          </Text>
                          <Text style={s.empty}>
                            Bill:{' '}
                            {r.bill
                              ? r.bill.title + ' · ₹' + r.bill.amount
                              : 'No bill / Deleted'}
                          </Text>
                          <Text style={s.empty}>
                            Reported:{' '}
                            {r.reportedUser
                              ? '@' + r.reportedUser.username
                              : 'Unknown'}
                          </Text>
                          <Text style={s.empty}>
                            Reported by:{' '}
                            {r.reporterUser
                              ? '@' + r.reporterUser.username
                              : 'Unknown'}
                          </Text>
                          <Text style={s.empty}>{timeAgo(r.created_at)}</Text>
                          <View style={{ flexDirection: 'row', marginTop: 12 }}>
                            <TouchableOpacity
                              style={[s.payBtn, { flex: 1, marginRight: 8 }]}
                              onPress={() => adminIgnoreReport(r)}>
                              <Text style={s.payText}>Ignore</Text>
                            </TouchableOpacity>
                            <TouchableOpacity
                              style={[
                                s.msgBtn,
                                {
                                  flex: 1,
                                  alignItems: 'center',
                                  marginLeft: 0,
                                  paddingVertical: 13,
                                },
                              ]}
                              onPress={() => adminDeleteBill(r)}>
                              <Text style={[s.followText, { color: c.error }]}>
                                Delete Bill
                              </Text>
                            </TouchableOpacity>
                          </View>
                        </View>
                      ))
                    )}
                  </>
                )}
              {screen === 'settings' && (
                <>
                  <View style={s.profileHeader}>
                    <Text style={[s.heading, { marginBottom: 0 }]}>
                      Settings
                    </Text>
                    <TouchableOpacity
                      style={s.settingsBtn}
                      onPress={() => go('profile')}>
                      <Text style={s.settingsBtnText}>‹ Back</Text>
                    </TouchableOpacity>
                  </View>
                  {[
                    [
                      '👤',
                      'Profile Settings',
                      'Name, username, bio, profession',
                      'profileSettings',
                    ],
                    [
                      '🔔',
                      'Notifications',
                      !notifEnabled
                        ? 'Notifications OFF'
                        : unseenCount
                        ? unseenCount + ' unread notifications'
                        : 'All caught up',
                      'notifSettings',
                    ],
                    ['🎨', 'Appearance', 'Theme · ' + c.name, 'appearance'],
                    [
                      '🔒',
                      'Profile Privacy',
                      profile.is_private ? 'Private account' : 'Public account',
                      'privacy',
                    ],
                          [
                      '🔑',
                      'Change Password',
                      'Update your account password',
                      'changePassword',
                    ],
                  ].map(([icon, title, sub, scr]) => (
                    <TouchableOpacity
                      key={scr}
                      style={s.card}
                      onPress={() => go(scr)}>
                      <View
                        style={{ flexDirection: 'row', alignItems: 'center' }}>
                        <View style={s.notifIcon}>
                          <Text style={s.notifIconText}>{icon}</Text>
                        </View>
                        <View style={{ flex: 1 }}>
                          <Text style={s.billTitle}>{title}</Text>
                          <Text style={s.empty}>{sub}</Text>
                        </View>
                        <Text style={{ color: c.gold, fontSize: 20 }}>›</Text>
                      </View>
                    </TouchableOpacity>
                  ))}
                  {profile.username === 'sriharijaswanth2244' && (
                    <TouchableOpacity
                      style={[s.card, { borderColor: c.gold }]}
                      onPress={() => {
                        loadAdmin();
                        go('admin');
                      }}>
                      <View
                        style={{
                          flexDirection: 'row',
                          alignItems: 'center',
                        }}>
                        <View style={s.notifIcon}>
                          <Text style={s.notifIconText}>♛</Text>
                        </View>
                        <View style={{ flex: 1 }}>
                          <Text style={s.billTitle}>Admin Panel</Text>
                          <Text style={s.empty}>
                            Reports, users, bills and payments
                          </Text>
                        </View>
                        <Text style={{ color: c.gold, fontSize: 20 }}>›</Text>
                      </View>
                    </TouchableOpacity>
                  )}
                  <TouchableOpacity
                    style={s.logoutBtn}
                    onPress={confirmAddProfile}>
                    <Text style={s.logoutText}>＋ Add Profile</Text>
                  </TouchableOpacity>
                  <TouchableOpacity style={s.deleteBtn} onPress={confirmLogout}>
                    <Text style={s.deleteText}>Logout</Text>
                  </TouchableOpacity>
                </>
              )}

              {screen === 'notifSettings' && (
                <>
                  <View style={s.profileHeader}>
                    <Text style={[s.heading, { marginBottom: 0 }]}>
                      Notifications
                    </Text>
                    <TouchableOpacity
                      style={s.settingsBtn}
                      onPress={() => go('settings')}>
                      <Text style={s.settingsBtnText}>‹ Back</Text>
                    </TouchableOpacity>
                  </View>
                  <TouchableOpacity
                    style={[s.card, notifEnabled && { borderColor: c.gold }]}
                    onPress={async () => {
                      const next = !notifEnabled;
                      setNotifEnabled(next);
                      notifRef.current = next;
                      showToast(
                        next
                          ? 'Notifications ON'
                          : 'Notifications OFF, counters hidden'
                      );
                      await supabase
                        .from('profiles')
                        .update({ notif_enabled: next })
                        .eq('id', user.id);
                    }}>
                    <Text style={s.billTitle}>
                      Notifications {notifEnabled ? 'ON ✓' : 'OFF'}
                    </Text>
                    <Text style={s.empty}>
                      When OFF, notification and message counters will not show
                    </Text>
                  </TouchableOpacity>
                  <View style={s.card}>
                    <Text style={s.billTitle}>
                      {notifEnabled
                        ? unseenCount + ' unread notifications'
                        : 'Counters are OFF'}
                    </Text>
                    <Text style={s.empty}>
                      Likes, follow requests, payments and bill updates
                    </Text>
                  </View>
                  <TouchableOpacity
                    style={s.primaryBtn}
                    onPress={() => go('notifications')}>
                    <Text style={s.primaryText}>Open Notifications</Text>
                  </TouchableOpacity>
                  {unseenCount > 0 && (
                    <TouchableOpacity
                      style={s.secondaryBtn}
                      onPress={markAllRead}>
                      <Text style={s.secondaryText}>Mark All Read</Text>
                    </TouchableOpacity>
                  )}
                </>
              )}

              {screen === 'appearance' && (
                <>
                  <View style={s.profileHeader}>
                    <Text style={[s.heading, { marginBottom: 0 }]}>
                      Appearance
                    </Text>
                    <TouchableOpacity
                      style={s.settingsBtn}
                      onPress={() => go('settings')}>
                      <Text style={s.settingsBtnText}>‹ Back</Text>
                    </TouchableOpacity>
                  </View>
                  <Text style={s.subHeading}>Mode</Text>
                  {[
                    ['default', '♛ Default', 'Patronova royal theme', 0],
                    [
                      'dark',
                      '🌙 Dark Mode',
                      'Dark background, easy on eyes',
                      0,
                    ],
                    [
                      'light',
                      '☀️ Light Mode',
                      'Light background, bright look',
                      1,
                    ],
                  ].map(([mode, label, sub, index]) => (
                    <TouchableOpacity
                      key={mode}
                      style={[
                        s.card,
                        appearanceMode === mode && { borderColor: c.gold },
                      ]}
                      onPress={() => {
                        setAppearanceMode(mode);
                        setThemeIndex(index);
                        showToast(label);
                      }}>
                      <Text style={s.billTitle}>
                        {label} {appearanceMode === mode ? '✓' : ''}
                      </Text>
                      <Text style={s.empty}>{sub}</Text>
                    </TouchableOpacity>
                  ))}
                  <Text style={[s.subHeading, { marginTop: 10 }]}>
                    Themes · {c.name}
                  </Text>
                  <View style={{ flexDirection: 'row', flexWrap: 'wrap' }}>
                    {THEMES.map((t, i) => (
                      <TouchableOpacity
                        key={t.name}
                        style={[s.themeItem, { marginBottom: 18 }]}
                        onPress={() => {
                          setThemeIndex(i);
                          setAppearanceMode(t.dark ? 'dark' : 'light');
                          showToast(t.name + ' theme');
                        }}>
                        <View
                          style={[
                            s.themeSwatch,
                            {
                              backgroundColor: t.bg,
                              borderColor: i === themeIndex ? c.gold : t.border,
                              borderWidth: i === themeIndex ? 3 : 1,
                            },
                          ]}>
                          <View
                            style={[s.themeDot, { backgroundColor: t.gold }]}
                          />
                          <View
                            style={[s.themeBar, { backgroundColor: t.card }]}
                          />
                        </View>
                        <Text
                          style={[
                            s.themeName,
                            i === themeIndex && { color: c.gold },
                          ]}>
                          {t.name}
                        </Text>
                      </TouchableOpacity>
                    ))}
                  </View>
                </>
              )}

              {screen === 'privacy' && (
                <>
                  <View style={s.profileHeader}>
                    <Text style={[s.heading, { marginBottom: 0 }]}>
                      Profile Privacy
                    </Text>
                    <TouchableOpacity
                      style={s.settingsBtn}
                      onPress={() => go('settings')}>
                      <Text style={s.settingsBtnText}>‹ Back</Text>
                    </TouchableOpacity>
                  </View>
                  <TouchableOpacity
                    style={[
                      s.card,
                      !profile.is_private && { borderColor: c.gold },
                    ]}
                    onPress={() => setPrivacy(false)}>
                    <Text style={s.billTitle}>
                      🌍 Public Account {!profile.is_private ? '✓' : ''}
                    </Text>
                    <Text style={s.empty}>
                      Everyone can follow you instantly and see your posts
                    </Text>
                  </TouchableOpacity>
                  <TouchableOpacity
                    style={[
                      s.card,
                      profile.is_private && { borderColor: c.gold },
                    ]}
                    onPress={() => setPrivacy(true)}>
                    <Text style={s.billTitle}>
                      🔒 Private Account {profile.is_private ? '✓' : ''}
                    </Text>
                    <Text style={s.empty}>
                      Only accepted followers can see your posts
                    </Text>
                  </TouchableOpacity>
                </>
              )}
              {screen === 'changePassword' && (
                <>
                  <View style={s.profileHeader}>
                    <Text style={[s.heading, { marginBottom: 0 }]}>
                      Change Password
                    </Text>
                    <TouchableOpacity
                      style={s.settingsBtn}
                      onPress={() => go('settings')}>
                      <Text style={s.settingsBtnText}>‹ Back</Text>
                    </TouchableOpacity>
                  </View>
                  <View style={s.inputWrap}>
                    <TextInput style={s.inputInner} placeholder="Current password" placeholderTextColor={c.sub} secureTextEntry value={currentPass} onChangeText={setCurrentPass} />
                  </View>
                  <View style={s.inputWrap}>
                    <TextInput style={s.inputInner} placeholder="New password" placeholderTextColor={c.sub} secureTextEntry value={newPass} onChangeText={setNewPass} />
                  </View>
                  <View style={s.inputWrap}>
                    <TextInput style={s.inputInner} placeholder="Confirm new password" placeholderTextColor={c.sub} secureTextEntry value={confirmPass} onChangeText={setConfirmPass} />
                  </View>
                  {loading ? (
                    <ActivityIndicator color={c.gold} style={{ marginTop: 20 }} />
                  ) : (
                    <TouchableOpacity style={s.primaryBtn} onPress={updatePasswordSettings}>
                      <Text style={s.primaryText}>Change Password</Text>
                    </TouchableOpacity>
                  )}
                </>
              )}

              {screen === 'profileSettings' && (
                <>
                  <View style={s.profileHeader}>
                    <Text style={[s.heading, { marginBottom: 0 }]}>
                      Profile Settings
                    </Text>
                    <TouchableOpacity
                      style={s.settingsBtn}
                      onPress={() => go('settings')}>
                      <Text style={s.settingsBtnText}>‹ Back</Text>
                    </TouchableOpacity>
                  </View>
                  {pField('Full name', 'display_name', { wm: 'Name' })}
                  {pField('Username e.g. harry_123', 'username', {
                    wm: 'Username',
                  })}
                  {pField(
                    'Bio e.g. Helping others, earning my crown ♛',
                    'bio',
                    { wm: 'Bio' }
                  )}
                  {pField('Age (10+)', 'age', { num: true, wm: 'Age' })}
                  <Text style={s.subHeading}>Profession</Text>
                  <ScrollView
                    horizontal
                    showsHorizontalScrollIndicator={false}
                    style={{ marginBottom: 16 }}>
                    {PROFESSIONS.map((p) => (
                      <TouchableOpacity
                        key={p}
                        style={[
                          s.chip,
                          profile.profession === p && s.chipActive,
                        ]}
                        onPress={() => setP('profession', p)}>
                        <Text
                          style={[
                            s.chipText,
                            profile.profession === p && s.chipTextActive,
                          ]}>
                          {p}
                        </Text>
                      </TouchableOpacity>
                    ))}
                  </ScrollView>
                  <TouchableOpacity
                    style={[
                      s.inputWrap,
                      errors.date_of_birth && { borderColor: c.error },
                    ]}
                    onPress={() => {
                      if (profile.date_of_birth) {
                        const d = new Date(profile.date_of_birth);
                        if (!isNaN(d)) {
                          setCalYear(d.getFullYear());
                          setCalMonth(d.getMonth());
                        }
                      }
                      setCalendarOpen(true);
                    }}>
                    <Text
                      style={[
                        s.inputInner,
                        !profile.date_of_birth && { color: c.sub },
                      ]}>
                      {profile.date_of_birth
                        ? '📅  ' + fmtDate(profile.date_of_birth)
                        : '📅  Select date of birth'}
                    </Text>
                    <Text style={s.watermark}>DOB</Text>
                  </TouchableOpacity>
                  {errors.date_of_birth ? (
                    <Text style={s.errorText}>{errors.date_of_birth}</Text>
                  ) : null}
                  <View style={{ width: '100%' }}>
                    <View
                      style={[
                        s.inputWrap,
                        errors.location && { borderColor: c.error },
                      ]}>
                      <TextInput
                        style={s.inputInner}
                        placeholder="Location e.g. Warangal, Telangana"
                        placeholderTextColor={c.sub}
                        value={profile.location}
                        onChangeText={(v) => setP('location', v)}
                      />
                      <Text style={s.watermark}>Location</Text>
                      <TouchableOpacity onPress={useCurrentLocation}>
                        <Animated.View
                          style={
                            locating ? { transform: [{ scale: bounce }] } : null
                          }>
                          {icon3d(locating ? '…' : '⌖', locating, true)}
                        </Animated.View>
                      </TouchableOpacity>
                    </View>
                  </View>
                  {uploading ? (
                    <ActivityIndicator color={c.gold} />
                  ) : (
                    <TouchableOpacity
                      style={s.primaryBtn}
                      onPress={saveProfile}>
                      <Text style={s.primaryText}>Save Profile</Text>
                    </TouchableOpacity>
                  )}
                  <TouchableOpacity
                    style={s.deleteBtn}
                    onPress={() => setDeleteOpen(true)}>
                    <Text style={s.deleteText}>
                      Delete My Account Permanently
                    </Text>
                  </TouchableOpacity>
                  <View style={{ height: 160 }} />
                </>
              )}

              {screen === 'ranks' && (
                <>
                  <View style={s.profileHeader}>
                    <Text style={[s.heading, { marginBottom: 0 }]}>
                      Patronova Ranks
                    </Text>
                    {pill(
                      [
                        { value: 'weekly', label: 'Weekly' },
                        { value: 'monthly', label: 'Monthly' },
                      ],
                      rankTab,
                      setRankTab
                    )}
                  </View>
                  <View style={s.hero}>
                    <Text style={s.heroLabel}>
                      {rankTab.toUpperCase()} PATRONOVA
                    </Text>
                    {ranks[0] ? (
                      <TouchableOpacity
                        style={{
                          flexDirection: 'row',
                          alignItems: 'center',
                          marginTop: 8,
                        }}
                        onPress={() =>
                          openUserProfile(rankAvatars[ranks[0].username])
                        }>
                        {rankAvatar(ranks[0].username, 54)}
                        <View style={{ flex: 1 }}>
                          <Text style={s.heroTitle}>
                            ♛ @{ranks[0].username}
                          </Text>
                          <Text style={s.heroSub}>
                            ₹{ranks[0].total_paid} paid this{' '}
                            {rankTab === 'weekly' ? 'week' : 'month'}
                          </Text>
                        </View>
                      </TouchableOpacity>
                    ) : (
                      <>
                        <Text style={s.heroTitle}>The throne is empty</Text>
                        <Text style={s.heroSub}>
                          Pay a bill and take the title
                        </Text>
                      </>
                    )}
                  </View>
                  {ranks.length === 0 ? (
                    <Text style={s.empty}>No payments yet</Text>
                  ) : (
                    ranks.map((r, i) => (
                      <TouchableOpacity
                        key={r.id}
                        style={s.card}
                        onPress={() =>
                          openUserProfile(rankAvatars[r.username])
                        }>
                        <View style={s.cardMiddle}>
                          <Text
                            style={[s.topRank, i === 0 && { color: c.gold }]}>
                            {i === 0 ? '♛' : '#' + (i + 1)}
                          </Text>
                          {rankAvatar(r.username, 40)}
                          <View style={{ flex: 1 }}>
                            <Text style={s.billTitle}>@{r.username}</Text>
                            <Text style={s.empty}>
                              {rankAvatars[r.username]?.display_name || ''} ·{' '}
                              {r.bills_paid} bills paid
                            </Text>
                          </View>
                          <Text style={s.amount}>₹{r.total_paid}</Text>
                        </View>
                      </TouchableOpacity>
                    ))
                  )}
                </>
              )}

              {screen === 'home' && (
                <>
                  <Text style={s.welcome}>
                    ♛ The Court Awaits, @{profile.username || 'patron'}
                  </Text>
                  <Text style={s.empty}>
                    Pay a bill today and claim your place among the Patrons
                  </Text>
                  <View style={s.heroCompact}>
                    <Text style={s.heroLabelSmall}>TOP 3 WEEKLY PATRONOVA</Text>
                    {liveRanksW.slice(0, 3).length === 0 ? (
                      <Text style={s.heroSub}>
                        The throne is empty, pay a bill and take the title
                      </Text>
                    ) : (
                      liveRanksW.slice(0, 3).map((r, i) => (
                        <TouchableOpacity
                          key={r.id}
                          style={s.topRowCompact}
                          onPress={() =>
                            openUserProfile(rankAvatars[r.username])
                          }>
                          <Text
                            style={[
                              s.topRankSmall,
                              i === 0 && { color: c.gold },
                            ]}>
                            {i === 0 ? '♛' : '#' + (i + 1)}
                          </Text>
                          {rankAvatar(r.username, 28)}
                          <Text style={s.topNameSmall}>@{r.username}</Text>
                          <Text style={s.topAmountSmall}>₹{r.total_paid}</Text>
                        </TouchableOpacity>
                      ))
                    )}
                  </View>
                  <Text style={s.heading}>Open bills</Text>
                  {chips(['all', ...CATEGORIES], filter, setFilter)}
                  {shownBills.length === 0 ? (
                    <Text style={s.empty}>No open bills in this category</Text>
                  ) : (
                    shownBills.map((bill) => {
                      const liked = likes.some(
                        (l) => l.bill_id === bill.id && l.user_id === user.id
                      );
                      const likeCount =
                        bill.likes_count ??
                        likes.filter((l) => l.bill_id === bill.id).length;
                      const owner = personById(bill.requester_id);
                      return (
                        <View key={bill.id} style={s.postCard}>
                          <TouchableOpacity
                            activeOpacity={1}
                            onPress={() => handleDoubleTap(bill)}>
                            {bill.image_url &&
                            !bill.image_url.includes('placeholder') ? (
                              <Image
                                key={bill.image_url}
                                source={{ uri: bill.image_url }}
                                style={s.postPhoto}
                                resizeMode="cover"
                              />
                            ) : (
                              <View
                                style={[
                                  s.postPhoto,
                                  {
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                  },
                                ]}>
                                <Text style={{ color: c.gold, fontSize: 34 }}>
                                  ♛
                                </Text>
                              </View>
                            )}
                            {doubleTapId === bill.id && (
                              <Animated.View
                                pointerEvents="none"
                                style={[
                                  s.bigHeartWrap,
                                  {
                                    opacity: bigHeartAnim,
                                    transform: [
                                      {
                                        scale: bigHeartAnim.interpolate({
                                          inputRange: [0, 1],
                                          outputRange: [0.4, 1.25],
                                        }),
                                      },
                                    ],
                                  },
                                ]}>
                                <Text style={s.bigHeart}>♥</Text>
                              </Animated.View>
                            )}
                          </TouchableOpacity>
                          <View style={s.postBottom}>
                            <TouchableOpacity
                              style={{
                                flexDirection: 'row',
                                alignItems: 'center',
                                flex: 1,
                              }}
                              onPress={() => openUserProfile(owner)}>
                              {avatar(
                                bill.profiles?.avatar_url,
                                bill.profiles?.display_name,
                                30
                              )}
                              <View style={{ flex: 1 }}>
                                <Text style={s.postUser}>
                                  @{bill.profiles?.username || ''} ·{' '}
                                  {timeAgo(bill.created_at)} · Verified ✓
                                </Text>
                                <Text style={s.postTitle} numberOfLines={1}>
                                  {bill.title} · ₹{bill.amount}
                                </Text>
                                {bill.description ? (
                                  <Text style={s.postDesc} numberOfLines={2}>
                                    {bill.description}
                                  </Text>
                                ) : null}
                              </View>
                            </TouchableOpacity>
                            <TouchableOpacity
                              style={s.likeBtn}
                              onPress={() => toggleLike(bill)}>
                              <Animated.Text
                                style={[
                                  s.likeHeart,
                                  { color: liked ? '#E0245E' : c.sub },
                                  likedAnimId === bill.id && {
                                    transform: [{ scale: heartAnim }],
                                  },
                                ]}>
                                {liked ? '♥' : '♡'}
                              </Animated.Text>
                              <Text
                                style={[
                                  s.likeCount,
                                  liked && { color: '#E0245E' },
                                ]}>
                                {likeCount}
                              </Text>
                            </TouchableOpacity>
                            <TouchableOpacity
                              style={s.dotsBtn}
                              onPress={() => openReport(owner, bill)}>
                              <Text style={s.dotsText}>⚠</Text>
                            </TouchableOpacity>
                            <TouchableOpacity
                              style={s.payBtnSmall}
                              onPress={() => openBill(bill)}>
                              <Text style={s.payTextSmall}>View & Pay</Text>
                            </TouchableOpacity>
                          </View>
                        </View>
                      );
                    })
                  )}
                  {bills.length >= billPage * 15 && (
                    <TouchableOpacity
                      style={s.secondaryBtn}
                      onPress={() => setBillPage(billPage + 1)}>
                      <Text style={s.secondaryText}>Load More Posts</Text>
                    </TouchableOpacity>
                  )}
                </>
              )}
            </>
          )}
          <View style={{ height: 96 }} />
        </ScrollView>
      </Animated.View>

      {screen === 'chatDetail' ? (
        <View style={s.chatInputWrap}>
          {emojiOpen && (
            <View style={s.emojiRow}>
              {EMOJIS.map((e) => (
                <TouchableOpacity
                  key={e}
                  style={s.emojiBtn}
                  onPress={() => handleChatTyping(chatText + e)}>
                  <Text style={{ fontSize: 24 }}>{e}</Text>
                </TouchableOpacity>
              ))}
            </View>
          )}
          <View style={s.chatInputBar}>
            <TouchableOpacity
              style={s.chatToolBtn}
              onPress={() => setEmojiOpen(!emojiOpen)}>
              <Text style={s.chatToolText}>☺</Text>
            </TouchableOpacity>
            <View style={[s.inputWrap, { flex: 1, marginBottom: 0 }]}>
              <TextInput
                style={s.inputInner}
                placeholder="Message..."
                placeholderTextColor={c.sub}
                value={chatText}
                onChangeText={handleChatTyping}
              />
              <TouchableOpacity
                style={s.chatToolBtn}
                onPress={() => pickImage('chat')}>
                <Text style={s.chatToolText}>📎</Text>
              </TouchableOpacity>
            </View>
            <TouchableOpacity style={s.sendBtn} onPress={sendMessage}>
              <Text style={s.sendText}>➤</Text>
              <View style={s.sendShine} />
            </TouchableOpacity>
          </View>
        </View>
      ) : (
        <View style={s.bottomBar}>
          {[
            ['home', 'Home'],
            ['ranks', 'Ranks'],
          ].map(([scr, label]) => (
            <TouchableOpacity
              key={scr}
              style={s.navBtn}
              onPress={() => go(scr)}>
              <NavIcon type={scr} active={screen === scr} />
              <Text style={[s.navItem, screen === scr && s.navActive]}>
                {label}
              </Text>
            </TouchableOpacity>
          ))}
          <TouchableOpacity style={s.addBtn} onPress={() => go('post')}>
            <Text style={s.addText}>+</Text>
          </TouchableOpacity>
          <TouchableOpacity style={s.navBtn} onPress={() => go('friends')}>
            <NavIcon type="friends" active={screen === 'friends'} />
            <Text style={[s.navItem, screen === 'friends' && s.navActive]}>
              Friends
            </Text>
            {incomingRequests.length > 0 && (
              <View style={s.notifDot}>
                <Text style={s.notifDotText}>{incomingRequests.length}</Text>
              </View>
            )}
          </TouchableOpacity>
          <TouchableOpacity style={s.navBtn} onPress={() => go('profile')}>
            {profile.avatar_url ? (
              <Image
                key={profile.avatar_url}
                source={{ uri: profile.avatar_url }}
                style={s.bottomAvatar}
                resizeMode="cover"
              />
            ) : (
              <View
                style={[
                  s.bottomAvatar,
                  { alignItems: 'center', justifyContent: 'center' },
                ]}>
                <Text
                  style={{ color: c.text, fontWeight: '700', fontSize: 17 }}>
                  {(profile.display_name || 'P')[0].toUpperCase()}
                </Text>
              </View>
            )}
            <Text
              style={[
                s.navItem,
                [
                  'profile',
                  'settings',
                  'profileSettings',
                  'appearance',
                  'privacy',
                  'notifSettings',
                ].includes(screen) && s.navActive,
              ]}>
              Profile
            </Text>
          </TouchableOpacity>
        </View>
      )}
    </KeyboardAvoidingView>
  );
}

function makeStyles(c) {
  return StyleSheet.create({
    splashScreen: {
      flex: 1,
      backgroundColor: c.bg,
      alignItems: 'center',
      justifyContent: 'center',
      paddingHorizontal: 24,
    },
    splashRing: {
      position: 'absolute',
      width: 190,
      height: 190,
      borderRadius: 95,
      borderWidth: 1.5,
      borderColor: c.gold,
    },
    splashBarBg: {
      width: 150,
      height: 4,
      borderRadius: 2,
      backgroundColor: c.border,
      overflow: 'hidden',
      marginTop: 34,
    },
    splashBar: {
      width: '100%',
      height: '100%',
      borderRadius: 2,
      backgroundColor: c.gold,
    },
screen: { flex: 1, backgroundColor: c.bg, width: '100%', maxWidth: 480, alignSelf: 'center', height: Platform.OS === 'web' ? '100dvh' : undefined, overflow: 'hidden' }, 
    content: { paddingHorizontal: 20, paddingTop: Platform.OS =='web' ? 16 : 52, width: '100%', maxWidth: 480, alignSelf: 'center' },
    loginScreen: {
      backgroundColor: c.bg,
      paddingHorizontal: 24,
      justifyContent: 'center',
      alignItems: 'center',
      paddingVertical: 40,
    },
    orbBig: {
      position: 'absolute',
      zIndex: -1,
      top: -120,
      right: -90,
      width: 300,
      height: 300,
      borderRadius: 150,
      opacity: 0.65,
    },
    orbSmall: {
      position: 'absolute',
      zIndex: -1,
      top: 150,
      left: -110,
      width: 220,
      height: 220,
      borderRadius: 110,
      opacity: 0.35,
    },
    orbRing: {
      position: 'absolute',
      zIndex: -1,
      top: 70,
      right: 26,
      width: 92,
      height: 92,
      borderRadius: 46,
      borderWidth: 1,
      opacity: 0.28,
    },
    toast: {
      position: 'absolute',
      top: '50%',
      marginTop: -22,
      alignSelf: 'center',
      zIndex: 999,
      backgroundColor: c.card,
      borderWidth: 1,
      borderColor: c.gold,
      borderRadius: 20,
      paddingVertical: 9,
      paddingHorizontal: 16,
      elevation: 12,
      maxWidth: '88%',
    },
    toastText: {
      color: c.text,
      fontSize: 12.5,
      fontWeight: '600',
      textAlign: 'center',
    },
    watermark: {
      color: c.gold,
      opacity: 0.55,
      fontSize: 12,
      fontFamily: 'serif',
      fontStyle: 'italic',
      marginRight: 10,
    },
    timerBox: {
      alignSelf: 'flex-start',
      backgroundColor: c.banner,
      borderWidth: 1,
      borderColor: c.gold,
      borderRadius: 999,
      paddingHorizontal: 12,
      paddingVertical: 6,
      marginTop: 12,
    },
    timerText: { color: c.bannerText, fontSize: 13, fontWeight: '800' },
    bigHeartWrap: {
      position: 'absolute',
      top: 0,
      left: 0,
      right: 0,
      bottom: 0,
      alignItems: 'center',
      justifyContent: 'center',
    },
    bigHeart: {
      color: '#FFFFFF',
      fontSize: 92,
      fontWeight: '800',
      textShadowColor: 'rgba(0,0,0,0.45)',
      textShadowOffset: { width: 0, height: 3 },
      textShadowRadius: 10,
    },
    chatDot: {
      position: 'absolute',
      top: -3,
      right: 2,
      minWidth: 18,
      height: 18,
      borderRadius: 9,
      backgroundColor: c.error,
      alignItems: 'center',
      justifyContent: 'center',
      paddingHorizontal: 4,
      zIndex: 2,
    },
    notifDot: {
      position: 'absolute',
      top: -2,
      right: 6,
      minWidth: 19,
      height: 19,
      borderRadius: 10,
      backgroundColor: c.error,
      alignItems: 'center',
      justifyContent: 'center',
      paddingHorizontal: 4,
      zIndex: 2,
    },
    followBtn: {
      backgroundColor: c.gold,
      borderRadius: 10,
      paddingHorizontal: 14,
      paddingVertical: 9,
      marginLeft: 8,
    },
    followingBtn: {
      backgroundColor: c.hero,
      borderWidth: 1,
      borderColor: c.gold,
    },
    msgBtn: {
      backgroundColor: c.hero,
      borderWidth: 1,
      borderColor: c.border,
      borderRadius: 10,
      paddingHorizontal: 12,
      paddingVertical: 9,
      marginLeft: 8,
    },
    followText: { color: '#111', fontSize: 13, fontWeight: '700' },
    smallBtn: {
      borderWidth: 1,
      borderColor: c.border,
      borderRadius: 8,
      paddingHorizontal: 10,
      paddingVertical: 6,
      backgroundColor: c.hero,
    },
    smallBtnText: { fontSize: 12, fontWeight: '600', color: c.text },
    listRow: {
      flexDirection: 'row',
      alignItems: 'center',
      paddingVertical: 8,
      borderBottomWidth: 0.5,
      borderBottomColor: c.border,
    },
    listName: { color: c.text, fontSize: 14, fontWeight: '600' },
    listSub: { color: c.sub, fontSize: 12, marginTop: 1 },
    menuCard: {
      width: '88%',
      backgroundColor: c.card,
      borderWidth: 1,
      borderColor: c.border,
      borderRadius: 16,
      paddingHorizontal: 18,
      paddingVertical: 8,
    },
    menuTitle: {
      color: c.text,
      fontSize: 15,
      fontWeight: '700',
      paddingVertical: 12,
      borderBottomWidth: 0.5,
      borderBottomColor: c.border,
    },
    menuRow: {
      paddingVertical: 13,
      borderBottomWidth: 0.5,
      borderBottomColor: c.border,
    },
    menuRowText: { color: c.text, fontSize: 14.5, fontWeight: '500' },
    postMenuCard: {
      width: '92%',
      backgroundColor: c.card,
      borderWidth: 1,
      borderColor: c.border,
      borderRadius: 22,
      padding: 18,
    },
    postMenuHandle: {
      width: 42,
      height: 4,
      borderRadius: 2,
      backgroundColor: c.border,
      alignSelf: 'center',
      marginBottom: 14,
    },
    postMenuTitle: {
      color: c.text,
      fontSize: 15,
      fontWeight: '700',
      marginBottom: 14,
    },
    postMenuRow: { flexDirection: 'row', justifyContent: 'space-between' },
    postMenuBtn: {
      flex: 1,
      borderRadius: 999,
      paddingVertical: 8,
      paddingHorizontal: 6,
      alignItems: 'center',
      marginHorizontal: 4,
    },
    postMenuBtnText: { fontSize: 12, fontWeight: '700' },
    settingsBtn: {
      borderWidth: 1,
      borderColor: c.gold,
      borderRadius: 12,
      paddingHorizontal: 12,
      paddingVertical: 8,
      backgroundColor: c.card,
    },
    settingsBtnText: { color: c.gold, fontSize: 12.5, fontWeight: '700' },
    markAllBtn: {
      borderWidth: 1,
      borderColor: c.gold,
      borderRadius: 12,
      paddingHorizontal: 12,
      paddingVertical: 8,
      backgroundColor: c.card,
    },
    markAllText: { color: c.gold, fontSize: 12.5, fontWeight: '700' },
    modalClose: {
      position: 'absolute',
      top: 12,
      right: 14,
      zIndex: 2,
      width: 32,
      height: 32,
      alignItems: 'center',
      justifyContent: 'center',
    },
    modalCloseText: { color: c.sub, fontSize: 17, fontWeight: '700' },
    profilePicSmall: {
      width: 84,
      height: 84,
      borderRadius: 42,
      borderWidth: 1.5,
      borderColor: c.gold,
      alignItems: 'center',
      justifyContent: 'center',
      backgroundColor: c.hero,
      overflow: 'hidden',
    },
    profilePicSmallImg: { width: 84, height: 84, borderRadius: 42 },
    profileStat: { alignItems: 'center', paddingHorizontal: 8 },
    profileStatNum: { color: c.text, fontSize: 18, fontWeight: '800' },
    profileStatLabel: { color: c.sub, fontSize: 12, marginTop: 2 },
    moneyBox: {
      backgroundColor: c.hero,
      borderWidth: 1,
      borderColor: c.gold,
      borderRadius: 16,
      padding: 16,
      marginVertical: 18,
    },
    moneyLabel: {
      color: c.gold,
      fontSize: 10.5,
      fontWeight: '800',
      letterSpacing: 2,
    },
    moneyValue: {
      color: c.text,
      fontSize: 30,
      fontWeight: '800',
      marginTop: 6,
    },
    profileTabs: {
      flexDirection: 'row',
      borderTopWidth: 1,
      borderTopColor: c.border,
      borderBottomWidth: 1,
      borderBottomColor: c.border,
      marginBottom: 14,
    },
    profileTab: { flex: 1, alignItems: 'center', paddingVertical: 12 },
    profileTabActive: { borderBottomWidth: 2, borderBottomColor: c.gold },
    profileTabText: { color: c.sub, fontSize: 13.5, fontWeight: '700' },
    privateBox: {
      alignItems: 'center',
      backgroundColor: c.card,
      borderWidth: 1,
      borderColor: c.border,
      borderRadius: 18,
      padding: 28,
    },
    dotsBtn: {
      width: 32,
      height: 32,
      alignItems: 'center',
      justifyContent: 'center',
    },
    dotsText: { color: c.text, fontSize: 20, fontWeight: '700' },
    grid: {
      flexDirection: 'row',
      flexWrap: 'wrap',
      justifyContent: 'flex-start',
    },
    gridItem: {
      width: '32%',
      marginRight: '1.3%',
      marginBottom: 6,
      borderRadius: 10,
      overflow: 'hidden',
      backgroundColor: c.skeleton,
    },
    gridImg: { width: '100%', height: 112, backgroundColor: c.hero },
    gridOverlay: {
      position: 'absolute',
      left: 0,
      right: 0,
      bottom: 0,
      backgroundColor: 'rgba(0,0,0,0.55)',
      paddingHorizontal: 7,
      paddingVertical: 5,
    },
    gridText: { color: '#FFFFFF', fontSize: 11, fontWeight: '700' },
    gridTextSmall: { color: '#DDDDDD', fontSize: 9.5, marginTop: 1 },
    heroCompact: {
      backgroundColor: c.hero,
      borderWidth: 1,
      borderColor: c.border,
      borderRadius: 16,
      paddingHorizontal: 16,
      paddingVertical: 12,
      marginTop: 14,
      marginBottom: 18,
    },
    heroLabelSmall: {
      color: c.gold,
      fontSize: 10,
      fontWeight: '700',
      letterSpacing: 2.2,
      marginBottom: 6,
    },
    topRowCompact: {
      flexDirection: 'row',
      alignItems: 'center',
      paddingVertical: 4,
    },
    topRankSmall: { width: 30, fontSize: 15, fontWeight: '800', color: c.text },
    topNameSmall: { flex: 1, color: c.text, fontSize: 14, fontWeight: '600' },
    topAmountSmall: { color: c.gold, fontSize: 14.5, fontWeight: '800' },
    postCard: {
      backgroundColor: c.card,
      borderWidth: 1,
      borderColor: c.border,
      borderRadius: 18,
      overflow: 'hidden',
      marginBottom: 16,
    },
    postPhoto: { width: '100%', height: 330, backgroundColor: c.hero },
    postBottom: {
      flexDirection: 'row',
      alignItems: 'center',
      paddingHorizontal: 12,
      paddingVertical: 10,
    },
    postUser: { color: c.sub, fontSize: 11.5, fontWeight: '600' },
    postTitle: {
      color: c.text,
      fontSize: 13.5,
      fontWeight: '700',
      marginTop: 1,
    },
    postDesc: { color: c.sub, fontSize: 12, marginTop: 1 },
    likeBtn: {
      flexDirection: 'row',
      alignItems: 'center',
      paddingHorizontal: 8,
      paddingVertical: 6,
    },
    likeHeart: { fontSize: 23, lineHeight: 25 },
    likeCount: {
      fontSize: 12.5,
      fontWeight: '700',
      color: c.sub,
      marginLeft: 4,
    },
    payBtnSmall: {
      backgroundColor: c.btn,
      borderRadius: 10,
      paddingHorizontal: 12,
      paddingVertical: 9,
      alignItems: 'center',
    },
    payTextSmall: { color: c.btnText, fontSize: 12, fontWeight: '700' },
    personHead: { width: 11, height: 11, borderRadius: 6 },
    personBody: {
      width: 17,
      height: 10,
      borderTopLeftRadius: 8,
      borderTopRightRadius: 8,
      marginTop: 2,
    },
    personHeadSmall: { width: 9, height: 9, borderRadius: 5 },
    personBodySmall: {
      width: 14,
      height: 8,
      borderTopLeftRadius: 7,
      borderTopRightRadius: 7,
      marginTop: 2,
    },
    bubbleShape: {
      width: 25,
      height: 18,
      borderRadius: 9,
      alignItems: 'center',
      justifyContent: 'center',
    },
    bubbleDot: { width: 4, height: 4, borderRadius: 2, marginHorizontal: 1.5 },
    bubbleTail: {
      width: 0,
      height: 0,
      borderLeftWidth: 5,
      borderRightWidth: 1,
      borderTopWidth: 7,
      borderLeftColor: 'transparent',
      borderRightColor: 'transparent',
      marginLeft: -12,
      marginTop: -2,
    },
    unreadBadge: {
      minWidth: 22,
      height: 22,
      borderRadius: 11,
      backgroundColor: c.error,
      alignItems: 'center',
      justifyContent: 'center',
      paddingHorizontal: 5,
    },
    unreadDot: {
      width: 10,
      height: 10,
      borderRadius: 5,
      backgroundColor: c.error,
      marginRight: 8,
    },
    readBadge: {
      color: c.sub,
      fontSize: 10,
      fontWeight: '700',
      letterSpacing: 1.5,
      marginTop: 6,
    },
    unreadText: {
      color: c.error,
      fontSize: 10,
      fontWeight: '800',
      letterSpacing: 1.5,
      marginTop: 6,
    },
    chatBubble: {
      maxWidth: '78%',
      borderRadius: 18,
      paddingHorizontal: 14,
      paddingVertical: 10,
      marginBottom: 10,
    },
    chatMine: {
      alignSelf: 'flex-end',
      backgroundColor: c.gold,
      borderBottomRightRadius: 5,
    },
    chatTheirs: {
      alignSelf: 'flex-start',
      backgroundColor: c.card,
      borderWidth: 1,
      borderColor: c.border,
      borderBottomLeftRadius: 5,
    },
    chatText: { color: c.text, fontSize: 15, lineHeight: 20 },
    chatTime: { color: c.sub, fontSize: 10, marginTop: 4, textAlign: 'right' },
    chatImage: { width: 210, height: 210, borderRadius: 14 },
    chatInputWrap: {
      position: 'absolute',
      left: 0,
      right: 0,
      bottom: 0,
      backgroundColor: c.card,
      borderTopWidth: 1,
      borderTopColor: c.border,
    },
    emojiRow: {
      flexDirection: 'row',
      flexWrap: 'wrap',
      paddingHorizontal: 14,
      paddingTop: 12,
    },
    emojiBtn: {
      width: 44,
      height: 44,
      alignItems: 'center',
      justifyContent: 'center',
    },
    chatInputBar: {
      flexDirection: 'row',
      alignItems: 'center',
      padding: 12,
      paddingBottom: 20,
    },
    chatToolBtn: {
      width: 40,
      height: 44,
      alignItems: 'center',
      justifyContent: 'center',
    },
    chatToolText: { color: c.gold, fontSize: 21, fontWeight: '700' },
    sendBtn: {
      width: 50,
      height: 50,
      borderRadius: 25,
      backgroundColor: c.gold,
      alignItems: 'center',
      justifyContent: 'center',
      marginLeft: 10,
      elevation: 7,
    },
    sendText: { color: '#111', fontSize: 20, fontWeight: '800' },
    sendShine: {
      position: 'absolute',
      top: 7,
      left: 12,
      width: 16,
      height: 7,
      borderRadius: 4,
      backgroundColor: '#FFFFFF',
      opacity: 0.35,
    },
    bottomAvatar: {
      width: 38,
      height: 38,
      borderRadius: 19,
      borderWidth: 1.5,
      borderColor: c.gold,
      backgroundColor: c.hero,
      marginBottom: 3,
    },
    skelPhoto: {
      width: '100%',
      height: 150,
      borderRadius: 12,
      backgroundColor: c.skeleton,
      marginBottom: 14,
    },
    skelLine: { height: 15, borderRadius: 8, backgroundColor: c.skeletonHi },
    skelAvatar: {
      width: 42,
      height: 42,
      borderRadius: 21,
      backgroundColor: c.skeletonHi,
      marginRight: 12,
    },
    banner: {
      width: '100%',
      backgroundColor: c.banner,
      borderWidth: 1,
      borderColor: c.gold,
      borderRadius: 12,
      padding: 12,
      marginBottom: 16,
    },
    bannerText: {
      color: c.bannerText,
      fontSize: 14,
      textAlign: 'center',
      fontWeight: '600',
    },
    errorText: {
      color: c.error,
      fontSize: 12,
      marginTop: -8,
      marginBottom: 12,
      fontWeight: '600',
    },
    hintText: {
      color: c.sub,
      fontSize: 12,
      textAlign: 'center',
      marginTop: 6,
      marginBottom: 12,
      lineHeight: 17,
    },
    profileHeader: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      marginBottom: 20,
    },
    pill: {
      flexDirection: 'row',
      backgroundColor: c.card,
      borderWidth: 1,
      borderColor: c.border,
      borderRadius: 18,
      padding: 3,
    },
    pillSeg: {
      minWidth: 34,
      height: 26,
      borderRadius: 14,
      alignItems: 'center',
      justifyContent: 'center',
      paddingHorizontal: 10,
    },
    pillSegActive: { backgroundColor: c.gold },
    pillText: { color: c.sub, fontSize: 13, fontWeight: '700' },
    pillTextActive: { color: '#111' },
    chip: {
      flexDirection: 'row',
      alignItems: 'center',
      borderWidth: 1,
      borderColor: c.border,
      backgroundColor: c.card,
      borderRadius: 16,
      paddingHorizontal: 10,
      paddingVertical: 5,
      marginRight: 8,
    },
    chipActive: { backgroundColor: c.gold, borderColor: c.gold },
    chipText: { color: c.sub, fontSize: 12, fontWeight: '700', marginLeft: 2 },
    chipTextActive: { color: '#111' },
    catBadge: {
      width: 32,
      height: 29,
      alignItems: 'center',
      justifyContent: 'center',
      marginRight: 7,
    },
    catBadgeShadow: {
      position: 'absolute',
      top: 5,
      left: 3,
      width: 27,
      height: 24,
      borderRadius: 9,
      backgroundColor: '#000',
      opacity: 0.45,
    },
    catBadgeFace: {
      width: 29,
      height: 26,
      borderRadius: 9,
      backgroundColor: c.hero,
      borderWidth: 1,
      borderColor: c.border,
      alignItems: 'center',
      justifyContent: 'center',
      elevation: 5,
    },
    catBadgeShine: {
      position: 'absolute',
      top: 3,
      left: 6,
      width: 12,
      height: 5,
      borderRadius: 3,
      backgroundColor: '#FFFFFF',
      opacity: 0.25,
    },
    catBadgeIcon: { fontSize: 15, fontWeight: '800', lineHeight: 18 },
    themeItem: { alignItems: 'center', marginRight: 14, width: 72 },
    themeSwatch: {
      width: 58,
      height: 58,
      borderRadius: 18,
      alignItems: 'center',
      justifyContent: 'center',
      overflow: 'hidden',
    },
    themeDot: { width: 18, height: 18, borderRadius: 9, marginBottom: 6 },
    themeBar: { width: 36, height: 8, borderRadius: 4 },
    themeName: {
      color: c.sub,
      fontSize: 11,
      fontWeight: '700',
      marginTop: 7,
      textAlign: 'center',
    },
    modalOverlay: {
      flex: 1,
      backgroundColor: 'rgba(0,0,0,0.65)',
      alignItems: 'center',
      justifyContent: 'center',
      padding: 22,
    },
    modalCard: {
      width: '100%',
      backgroundColor: c.card,
      borderWidth: 1,
      borderColor: c.border,
      borderRadius: 20,
      padding: 20,
    },
    calHeader: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      marginBottom: 16,
    },
    calNav: {
      width: 38,
      height: 38,
      borderRadius: 19,
      borderWidth: 1,
      borderColor: c.border,
      alignItems: 'center',
      justifyContent: 'center',
    },
    calNavText: { color: c.gold, fontSize: 17, fontWeight: '800' },
    calTitle: { color: c.text, fontSize: 17, fontWeight: '800' },
    calGrid: { flexDirection: 'row', flexWrap: 'wrap' },
    calDay: {
      width: '14.28%',
      height: 42,
      alignItems: 'center',
      justifyContent: 'center',
      borderRadius: 12,
    },
    calDayText: { color: c.text, fontSize: 15, fontWeight: '600' },
    upiRow: {
      flexDirection: 'row',
      flexWrap: 'wrap',
      justifyContent: 'space-between',
      marginBottom: 6,
    },
    upiBtn: {
      width: '48%',
      backgroundColor: c.card,
      borderWidth: 1,
      borderColor: c.border,
      borderRadius: 14,
      paddingVertical: 14,
      alignItems: 'center',
      marginBottom: 10,
    },
    upiLogo: {
      width: 56,
      height: 48,
      borderRadius: 14,
      borderWidth: 1,
      alignItems: 'center',
      justifyContent: 'center',
      marginBottom: 8,
      overflow: 'hidden',
      paddingHorizontal: 4,
    },
    upiLogoText: { fontSize: 15, fontWeight: '900', letterSpacing: 0.3 },
    upiBtnText: { color: c.text, fontSize: 14, fontWeight: '700' },
    disabledBtn: { opacity: 0.35 },
    notifIcon: {
      width: 46,
      height: 46,
      borderRadius: 23,
      backgroundColor: c.hero,
      borderWidth: 1,
      borderColor: c.gold,
      alignItems: 'center',
      justifyContent: 'center',
      marginRight: 12,
    },
    notifIconText: { fontSize: 21 },
    quoteRow: {
      flexDirection: 'row',
      alignItems: 'center',
      marginVertical: 14,
    },
    quoteLine: { width: 52, height: 1, backgroundColor: c.gold, opacity: 0.7 },
    quoteDiamond: { color: c.gold, fontSize: 10, marginHorizontal: 10 },
    quote: {
      color: c.gold,
      fontFamily: 'serif',
      fontStyle: 'italic',
      fontSize: 28,
      lineHeight: 35,
      textAlign: 'center',
      letterSpacing: 1.5,
    },
    quoteSub: {
      color: c.sub,
      fontSize: 10,
      fontWeight: '700',
      letterSpacing: 3,
      marginTop: 12,
      marginBottom: 22,
    },
    welcome: {
      color: c.text,
      fontSize: 21,
      fontWeight: '700',
      marginBottom: 4,
      fontFamily: 'serif',
    },
    profileName: {
      color: c.text,
      fontSize: 20,
      fontWeight: '700',
      marginTop: 6,
    },
    statsRow: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      marginBottom: 24,
    },
    statBox: {
      flex: 1,
      backgroundColor: c.hero,
      borderWidth: 1,
      borderColor: c.border,
      borderRadius: 16,
      paddingVertical: 16,
      alignItems: 'center',
      marginHorizontal: 4,
    },
    statValue: { color: c.gold, fontSize: 20, fontWeight: '700' },
    statLabel: { color: c.sub, fontSize: 11, marginTop: 5, fontWeight: '600' },
    subHeading: {
      color: c.text,
      fontSize: 16,
      fontWeight: '700',
      marginBottom: 12,
    },
    paidBadge: {
      color: c.success,
      fontSize: 11,
      fontWeight: '700',
      letterSpacing: 1.5,
    },
    openBadge: {
      color: c.gold,
      fontSize: 11,
      fontWeight: '700',
      letterSpacing: 1.5,
    },
    rejectedBadge: {
      color: c.error,
      fontSize: 11,
      fontWeight: '700',
      letterSpacing: 1.5,
    },
    logoMarkBig: {
      width: 84,
      height: 84,
      borderRadius: 42,
      borderWidth: 1.5,
      borderColor: c.gold,
      alignItems: 'center',
      justifyContent: 'center',
      backgroundColor: c.card,
      marginBottom: 16,
    },
    logoImg: {
      width: 150,
      height: 150,
      borderRadius: 32,
      borderWidth: 1.5,
      borderColor: c.gold,
      marginBottom: 18,
    },
    logoPBig: {
      color: c.text,
      fontSize: 48,
      fontFamily: 'serif',
      fontWeight: '700',
    },
    crown: { position: 'absolute', top: -14 },
    crownText: { color: c.gold, fontSize: 22 },
    logoDiamondBig: {
      position: 'absolute',
      top: 14,
      right: 16,
      width: 10,
      height: 10,
      backgroundColor: c.gold,
      transform: [{ rotate: '45deg' }],
    },
    logoBig: {
      color: c.text,
      fontSize: 28,
      fontFamily: 'serif',
      fontWeight: '700',
      letterSpacing: 5,
    },
    inputWrap: {
      width: '100%',
      flexDirection: 'row',
      alignItems: 'center',
      backgroundColor: c.card,
      borderWidth: 1,
      borderColor: c.border,
      borderRadius: 12,
      marginBottom: 14,
      paddingRight: 6,
    },
    inputInner: { flex: 1, padding: 16, color: c.text, fontSize: 16 },
    eyeBtn: { paddingHorizontal: 12, paddingVertical: 8 },
    eyeText: { color: c.gold, fontSize: 13, fontWeight: '700' },
    primaryBtn: {
      width: '100%',
      backgroundColor: c.btn,
      borderRadius: 12,
      padding: 16,
      alignItems: 'center',
      marginTop: 10,
    },
    goldBtn: {
      width: '100%',
      backgroundColor: c.gold,
      borderRadius: 12,
      padding: 16,
      alignItems: 'center',
      marginTop: 10,
    },
    primaryText: { color: c.btnText, fontWeight: '700', fontSize: 16 },
    goldBtnText: { color: '#111', fontWeight: '700', fontSize: 16 },
    secondaryBtn: {
      width: '100%',
      borderWidth: 1,
      borderColor: c.gold,
      borderRadius: 12,
      padding: 16,
      alignItems: 'center',
      marginTop: 12,
    },
    secondaryText: { color: c.gold, fontWeight: '700', fontSize: 15 },
    logoutBtn: {
      width: '100%',
      borderWidth: 1,
      borderColor: c.border,
      borderRadius: 12,
      padding: 16,
      alignItems: 'center',
      marginTop: 26,
      backgroundColor: c.card,
    },
    logoutText: { color: c.text, fontWeight: '700', fontSize: 16 },
    deleteBtn: {
      width: '100%',
      borderWidth: 1,
      borderColor: c.error,
      borderRadius: 12,
      padding: 16,
      alignItems: 'center',
      marginTop: 14,
    },
    deleteText: { color: c.error, fontWeight: '700', fontSize: 15 },
    deleteConfirmBtn: {
      width: '100%',
      backgroundColor: c.error,
      borderRadius: 12,
      padding: 16,
      alignItems: 'center',
      marginTop: 20,
    },
    deleteConfirmText: { color: '#FFFFFF', fontWeight: '700', fontSize: 16 },
    bigAmount: {
      color: c.gold,
      fontSize: 44,
      fontWeight: '700',
      marginVertical: 18,
    },
    upiText: {
      color: c.text,
      fontSize: 18,
      fontWeight: '600',
      marginTop: 8,
      marginBottom: 20,
    },
    billPhoto: {
      width: '100%',
      height: 260,
      borderRadius: 16,
      marginVertical: 18,
      backgroundColor: c.card,
    },
    photoBox: {
      height: 190,
      borderWidth: 1,
      borderColor: c.border,
      borderStyle: 'dashed',
      borderRadius: 16,
      alignItems: 'center',
      justifyContent: 'center',
      marginBottom: 16,
      overflow: 'hidden',
      backgroundColor: c.card,
    },
    photoPreview: { width: '100%', height: '100%' },
    plusCircle: {
      width: 52,
      height: 52,
      borderRadius: 26,
      backgroundColor: c.gold,
      alignItems: 'center',
      justifyContent: 'center',
      marginBottom: 10,
    },
    plusText: {
      color: '#111',
      fontSize: 32,
      fontWeight: '700',
      lineHeight: 34,
    },
    photoBoxText: { color: c.text, fontSize: 16, fontWeight: '700' },
    addBadge: {
      position: 'absolute',
      bottom: 2,
      right: 2,
      width: 28,
      height: 28,
      borderRadius: 14,
      backgroundColor: c.gold,
      borderWidth: 2,
      borderColor: c.bg,
      alignItems: 'center',
      justifyContent: 'center',
    },
    addBadgeText: {
      color: '#111',
      fontSize: 19,
      fontWeight: '700',
      lineHeight: 21,
    },
    header: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      marginBottom: 26,
    },
    brandRow: { flexDirection: 'row', alignItems: 'center' },
    logoMark: {
      width: 46,
      height: 46,
      borderRadius: 12,
      borderWidth: 1.5,
      borderColor: c.gold,
      alignItems: 'center',
      justifyContent: 'center',
      marginRight: 12,
      backgroundColor: c.card,
    },
    logoP: {
      color: c.text,
      fontSize: 26,
      fontFamily: 'serif',
      fontWeight: '700',
    },
    logoDiamond: {
      position: 'absolute',
      top: 5,
      right: 6,
      width: 7,
      height: 7,
      backgroundColor: c.gold,
      transform: [{ rotate: '45deg' }],
    },
    logo: {
      color: c.text,
      fontSize: 19,
      fontFamily: 'serif',
      fontWeight: '700',
      letterSpacing: 3.5,
    },
    tagline: {
      color: c.sub,
      fontSize: 8.5,
      marginTop: 4,
      letterSpacing: 1.8,
      fontWeight: '600',
    },
    hero: {
      backgroundColor: c.hero,
      borderWidth: 1,
      borderColor: c.border,
      borderRadius: 20,
      padding: 20,
      marginBottom: 24,
    },
    heroLabel: {
      color: c.gold,
      fontSize: 11,
      fontWeight: '700',
      letterSpacing: 2.5,
      marginBottom: 8,
    },
    heroTitle: { color: c.text, fontSize: 24, fontWeight: '700' },
    heroSub: { color: c.sub, fontSize: 14, marginTop: 6 },
    topRank: { width: 40, fontSize: 18, fontWeight: '800', color: c.text },
    heading: {
      color: c.text,
      fontSize: 20,
      fontWeight: '700',
      marginBottom: 16,
    },
    empty: { color: c.sub, fontSize: 14, lineHeight: 20, marginTop: 4 },
    card: {
      backgroundColor: c.card,
      borderWidth: 1,
      borderColor: c.border,
      borderRadius: 18,
      padding: 18,
      marginBottom: 14,
    },
    category: {
      color: c.gold,
      fontSize: 10,
      fontWeight: '700',
      letterSpacing: 2,
    },
    cardMiddle: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      marginVertical: 12,
    },
    billTitle: { color: c.text, fontSize: 17, fontWeight: '600', flex: 1 },
    amount: { color: c.text, fontSize: 22, fontWeight: '700' },
    payBtn: {
      backgroundColor: c.btn,
      borderRadius: 12,
      paddingVertical: 13,
      alignItems: 'center',
    },
    payText: { color: c.btnText, fontSize: 15, fontWeight: '700' },
    bottomBar: {
      position: 'absolute',
      left: 0,
      right: 0,
      bottom: 0,
      height: 88,
      backgroundColor: c.card,
      borderTopWidth: 1,
      borderTopColor: c.border,
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-around',
      paddingBottom: 12,
    },
    navBtn: { width: 56, alignItems: 'center', justifyContent: 'center' },
    icon3d: {
      width: 44,
      height: 40,
      alignItems: 'center',
      justifyContent: 'center',
      marginBottom: 3,
    },
    icon3dShadow: {
      position: 'absolute',
      top: 7,
      left: 5,
      width: 36,
      height: 32,
      borderRadius: 11,
      backgroundColor: '#000',
      opacity: 0.45,
    },
    icon3dFace: {
      width: 38,
      height: 34,
      borderRadius: 11,
      backgroundColor: c.hero,
      borderWidth: 1,
      borderColor: c.border,
      alignItems: 'center',
      justifyContent: 'center',
      elevation: 6,
    },
    icon3dShine: {
      position: 'absolute',
      top: 4,
      left: 8,
      width: 16,
      height: 7,
      borderRadius: 4,
      backgroundColor: '#FFFFFF',
      opacity: 0.22,
    },
    iconGlyph: { fontSize: 21, fontWeight: '800', lineHeight: 24 },
    iconEmoji: { fontSize: 19, lineHeight: 22 },
    navItem: {
      color: c.sub,
      fontSize: 11,
      fontWeight: '600',
      textAlign: 'center',
    },
    navActive: { color: c.gold },
    notifDotText: { color: '#fff', fontSize: 10, fontWeight: '800' },
    addBtn: {
      width: 56,
      height: 56,
      borderRadius: 28,
      backgroundColor: c.gold,
      alignItems: 'center',
      justifyContent: 'center',
      marginBottom: 24,
      elevation: 8,
    },
    addText: { color: '#111', fontSize: 32, lineHeight: 34 },
  });
}
