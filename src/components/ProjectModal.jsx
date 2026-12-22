import React, { useState, useEffect } from 'react';
import { projectsData } from '../data/projects';
import Reveal from './Reveal';

// Menu items for POS Demo
const posMenuItems = [
  {
    id: 'parotta',
    name: 'Parotta',
    category: 'Main Dish',
    price: 7,
    img: 'https://images.pexels.com/photos/2474661/pexels-photo-2474661.jpeg?auto=compress&cs=tinysrgb&w=400',
    fallbackBg: 'from-amber-950 via-stone-900 to-black',
    fallbackCode: 'PAROTTA'
  },
  {
    id: 'chicken_fry',
    name: 'Chicken Fry',
    category: 'Chicken',
    price: 50,
    img: 'https://images.pexels.com/photos/2338407/pexels-photo-2338407.jpeg?auto=compress&cs=tinysrgb&w=400',
    fallbackBg: 'from-red-950 via-stone-900 to-black',
    fallbackCode: 'CHICKEN FRY'
  },
  {
    id: 'kal_dosa',
    name: 'Kal Dosa',
    category: 'Main Dish',
    price: 10,
    img: 'https://images.pexels.com/photos/5560763/pexels-photo-5560763.jpeg?auto=compress&cs=tinysrgb&w=400',
    fallbackBg: 'from-yellow-950 via-stone-900 to-black',
    fallbackCode: 'KAL DOSA'
  },
  {
    id: 'oil_chops',
    name: 'Chicken Oil Chops',
    category: 'Chicken',
    price: 60,
    img: 'https://images.pexels.com/photos/2673353/pexels-photo-2673353.jpeg?auto=compress&cs=tinysrgb&w=400',
    fallbackBg: 'from-orange-950 via-stone-900 to-black',
    fallbackCode: 'OIL CHOPS'
  },
  {
    id: 'beef_curry',
    name: 'Beef Curry',
    category: 'Beef',
    price: 70,
    img: 'https://images.pexels.com/photos/7625056/pexels-photo-7625056.jpeg?auto=compress&cs=tinysrgb&w=400',
    fallbackBg: 'from-rose-950 via-stone-900 to-black',
    fallbackCode: 'BEEF CURRY'
  },
  {
    id: 'egg_varuval',
    name: 'Egg Varuval',
    category: 'Egg',
    price: 30,
    img: 'https://images.pexels.com/photos/628776/pexels-photo-628776.jpeg?auto=compress&cs=tinysrgb&w=400',
    fallbackBg: 'from-amber-900 via-stone-900 to-black',
    fallbackCode: 'EGG VARUVAL'
  }
];

// Photo frames for Studio Demo
const studioPhotoFrames = [
  {
    id: 'IMG_01',
    title: 'Muhurtham Mandapam',
    tag: '4K CINEMA',
    selected: true,
    img: 'https://images.pexels.com/photos/1444442/pexels-photo-1444442.jpeg?auto=compress&cs=tinysrgb&w=500',
    fallbackBg: 'from-amber-950 via-zinc-900 to-black'
  },
  {
    id: 'IMG_02',
    title: 'Couple Golden Hour',
    tag: 'PORTRAIT',
    selected: true,
    img: 'https://images.pexels.com/photos/2959192/pexels-photo-2959192.jpeg?auto=compress&cs=tinysrgb&w=500',
    fallbackBg: 'from-orange-950 via-zinc-900 to-black'
  },
  {
    id: 'IMG_03',
    title: 'Bridal Candid Frame',
    tag: 'CANDID',
    selected: false,
    img: 'https://images.pexels.com/photos/1024993/pexels-photo-1024993.jpeg?auto=compress&cs=tinysrgb&w=500',
    fallbackBg: 'from-rose-950 via-zinc-900 to-black'
  },
  {
    id: 'IMG_04',
    title: 'Drone Aerial Venue',
    tag: 'DRONE 4K',
    selected: true,
    img: 'https://images.pexels.com/photos/169198/pexels-photo-169198.jpeg?auto=compress&cs=tinysrgb&w=500',
    fallbackBg: 'from-stone-800 via-zinc-900 to-black'
  },
  {
    id: 'IMG_05',
    title: 'Reception Spotlight',
    tag: 'EVENT',
    selected: false,
    img: 'https://images.pexels.com/photos/2253870/pexels-photo-2253870.jpeg?auto=compress&cs=tinysrgb&w=500',
    fallbackBg: 'from-red-950 via-zinc-900 to-black'
  },
  {
    id: 'IMG_06',
    title: 'Classic Couple Vows',
    tag: 'CLASSIC',
    selected: true,
    img: 'https://images.pexels.com/photos/3014856/pexels-photo-3014856.jpeg?auto=compress&cs=tinysrgb&w=500',
    fallbackBg: 'from-amber-900 via-zinc-900 to-black'
  }
];

// Reels data for Sidx Demo
const sidxReelsData = [
  {
    id: 'travel_vlog',
    cat: 'YOUTUBE',
    title: 'Cinematic Travel Vlog',
    duration: '00:32 • 4K COLOR',
    img: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=500&q=80'
  },
  {
    id: 'urban_reel',
    cat: 'REELS',
    title: 'Urban Reels Edit',
    duration: '00:18 • SPEED RAMP',
    img: 'https://images.unsplash.com/photo-1514565131-fce0801e5785?auto=format&fit=crop&w=500&q=80'
  },
  {
    id: 'wedding_film',
    cat: 'WEDDING',
    title: 'Wedding Highlight Film',
    duration: '02:45 • DAVINCI',
    img: 'https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=500&q=80'
  }
];

// Soleva Footwear products
const initialSolevaProducts = [
  {
    id: 'aeroglide',
    brand: 'SOLEVA PERFORMANCE',
    cat: 'SPORTS',
    name: 'AeroGlide Pro Runner',
    price: 3499,
    mrp: 4499,
    off: '22% OFF',
    rating: '4.9 (248)',
    color: 'Crimson Red',
    wishlisted: true,
    img: 'https://images.pexels.com/photos/2529148/pexels-photo-2529148.jpeg?auto=compress&cs=tinysrgb&w=500',
    fallbackBg: 'from-red-950 via-zinc-900 to-black'
  },
  {
    id: 'monaco',
    brand: 'SOLEVA ATELIER',
    cat: 'FORMAL',
    name: 'Monaco Penny Loafer',
    price: 4499,
    mrp: 5999,
    off: '25% OFF',
    rating: '4.8 (195)',
    color: 'Rich Cognac',
    wishlisted: true,
    img: 'https://images.pexels.com/photos/298863/pexels-photo-298863.jpeg?auto=compress&cs=tinysrgb&w=500',
    fallbackBg: 'from-amber-950 via-zinc-900 to-black'
  },
  {
    id: 'cloudwalk',
    brand: 'SOLEVA ORIGINALS',
    cat: 'CASUAL',
    name: 'CloudWalk Minimalist Low',
    price: 2499,
    mrp: 3299,
    off: '24% OFF',
    rating: '4.8 (289)',
    color: 'Oxblood Canvas',
    wishlisted: false,
    img: 'https://images.pexels.com/photos/1598505/pexels-photo-1598505.jpeg?auto=compress&cs=tinysrgb&w=500',
    fallbackBg: 'from-rose-950 via-zinc-900 to-black'
  }
];

const getNormalizedId = (p) => {
  if (!p) return '';
  const id = p.id || p.demoType || p.number || '';
  if (id === '01' || id === 'pos') return 'pos';
  if (id === '02' || id === 'studio') return 'studio';
  if (id === '03' || id === 'honey') return 'honey';
  if (id === '04' || id === 'abc') return 'abc';
  if (id === '05' || id === 'sidx') return 'sidx';
  if (id === '06' || id === 'soleva') return 'soleva';
  if (id === '08' || id === 'aquapure') return 'aquapure';
  return id;
};

const renderTitledBullet = (text) => {
  const colonIdx = text.indexOf(':');
  if (colonIdx === -1 || colonIdx > 48) {
    return <span>{text}</span>;
  }
  const lead = text.slice(0, colonIdx);
  const rest = text.slice(colonIdx + 1).trim();
  return (
    <span>
      <strong className="text-crispWhite font-semibold">{lead}:</strong> {rest}
    </span>
  );
};

export default function ProjectModal({ project, isOpen, onClose, onSelectProject, onShowToast }) {
  const normId = getNormalizedId(project);

  // Common state
  const [panelReady, setPanelReady] = useState(false);

  // POS State
  const [posState, setPosState] = useState({
    step: 1,
    autoPlay: true,
    paymentMethod: 'UPI',
    cart: [
      { id: 'parotta', name: 'Parotta', price: 7, qty: 4 },
      { id: 'chicken_fry', name: 'Chicken Fry', price: 50, qty: 1 },
      { id: 'kal_dosa', name: 'Kal Dosa', price: 10, qty: 1 },
      { id: 'oil_chops', name: 'Chicken Oil Chops', price: 60, qty: 1 }
    ]
  });

  // Studio State
  const [studioState, setStudioState] = useState({
    stage: 1,
    autoPlay: true,
    albumSpreadIdx: 0,
    clientName: 'Suthan & Kavya',
    eventType: 'Wedding Cinema + Drone',
    eventDate: '17 Sept 2026',
    phone: '+91 93849 78114',
    token: 'V2-KP26-8841X',
    totalAmount: 65000,
    advancePaid: 25000,
    photos: studioPhotoFrames.map(p => ({ ...p }))
  });

  // Honey State
  const [honeyState, setHoneyState] = useState({
    step: 1,
    autoPlay: true,
    unitPrice: 650,
    qty: 3,
    customerName: 'Suthan K',
    phone: '+91 93849 78114',
    stateName: 'Tamil Nadu',
    district: 'Chennai',
    area: 'Mogappair, Chennai',
    pincode: '629001'
  });

  // ABC Verify State
  const [abcState, setAbcState] = useState({
    step: 1,
    autoPlay: true,
    tampered: true
  });

  // Sidx State
  const [sidxState, setSidxState] = useState({
    step: 1,
    autoPlay: true,
    reelFilter: 'ALL',
    activeReelId: 'travel_vlog'
  });

  // Soleva State
  const [solevaState, setSolevaState] = useState({
    step: 1,
    autoPlay: true,
    category: 'ALL',
    selectedProductId: 'monaco',
    selectedSize: 8,
    qty: 1,
    promoApplied: true,
    loggedInUser: 'Suthan K',
    products: initialSolevaProducts.map(p => ({ ...p }))
  });

  // AquaPure 6-slide carousel exported from AquaPure_LinkedIn_Carousel.pdf
  const aquapureSlides = [
    `${import.meta.env.BASE_URL}aquapure-slides/slide-1.png`,
    `${import.meta.env.BASE_URL}aquapure-slides/slide-2.png`,
    `${import.meta.env.BASE_URL}aquapure-slides/slide-3.png`,
    `${import.meta.env.BASE_URL}aquapure-slides/slide-4.png`,
    `${import.meta.env.BASE_URL}aquapure-slides/slide-5.png`,
    `${import.meta.env.BASE_URL}aquapure-slides/slide-6.png`
  ];
  const [aquapureSlide, setAquapureSlide] = useState(0);
  const [aquapureSlideError, setAquapureSlideError] = useState(false);
  const [aquapureAutoPlay, setAquapureAutoPlay] = useState(true);

  // Reset or initialize state when project changes or view opens
  useEffect(() => {
    if (isOpen && project) {
      const frame = requestAnimationFrame(() => setPanelReady(true));

      // Reset individual demo states
      if (normId === 'pos') {
        setPosState(prev => ({ ...prev, step: 1, autoPlay: true }));
      } else if (normId === 'studio') {
        setStudioState(prev => ({ ...prev, stage: 1, autoPlay: true, albumSpreadIdx: 0 }));
      } else if (normId === 'honey') {
        setHoneyState(prev => ({ ...prev, step: 1, autoPlay: true }));
      } else if (normId === 'abc') {
        setAbcState(prev => ({ ...prev, step: 1, autoPlay: true }));
      } else if (normId === 'sidx') {
        setSidxState(prev => ({ ...prev, step: 1, autoPlay: true }));
      } else if (normId === 'soleva') {
        setSolevaState(prev => ({ ...prev, step: 1, autoPlay: true }));
      } else if (normId === 'aquapure') {
        const startIdx = project.initialStep
          ? Math.min(Math.max(project.initialStep - 1, 0), aquapureSlides.length - 1)
          : 0;
        setAquapureSlide(startIdx);
        setAquapureSlideError(false);
        setAquapureAutoPlay(true);
      }

      return () => {
        cancelAnimationFrame(frame);
      };
    } else {
      setPanelReady(false);
    }
  }, [isOpen, project]);

  // Handle ESC key + ArrowLeft / ArrowRight for AquaPure slide carousel (silent SFX)
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (!isOpen) return;
      if (e.key === 'Escape') {
        onClose();
        return;
      }
      if (normId === 'aquapure') {
        if (e.key === 'ArrowRight') {
          e.preventDefault();
          setAquapureSlideError(false);
          setAquapureSlide((prev) => (prev + 1) % aquapureSlides.length);
        } else if (e.key === 'ArrowLeft') {
          e.preventDefault();
          setAquapureSlideError(false);
          setAquapureSlide((prev) => (prev - 1 + aquapureSlides.length) % aquapureSlides.length);
        }
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose, normId]);

  const handleClose = () => {
    onClose();
  };

  const notify = (msg) => {
    if (onShowToast) onShowToast(msg);
  };

  // -------------------------------------------------------------
  // POS Auto-demo timer
  // -------------------------------------------------------------
  useEffect(() => {
    if (!isOpen || !project || normId !== 'pos' || !posState.autoPlay) return;
    const timer = setInterval(() => {
      setPosState(prev => ({
        ...prev,
        step: prev.step >= 5 ? 1 : prev.step + 1
      }));
    }, 3400);
    return () => clearInterval(timer);
  }, [isOpen, project, normId, posState.autoPlay]);

  // -------------------------------------------------------------
  // Studio Auto-demo and album flip timer
  // -------------------------------------------------------------
  useEffect(() => {
    if (!isOpen || !project || normId !== 'studio' || !studioState.autoPlay) return;
    const timer = setInterval(() => {
      setStudioState(prev => {
        const nextStage = prev.stage >= 6 ? 1 : prev.stage + 1;
        return {
          ...prev,
          stage: nextStage,
          albumSpreadIdx: nextStage === 6 ? 0 : prev.albumSpreadIdx
        };
      });
    }, 3600);
    return () => clearInterval(timer);
  }, [isOpen, project, normId, studioState.autoPlay]);

  // Studio Album Auto Flip Timer in Stage 6
  useEffect(() => {
    if (!isOpen || !project || normId !== 'studio' || studioState.stage !== 6) return;
    const spreads = getStudioAlbumSpreads();
    const timer = setInterval(() => {
      setStudioState(prev => ({
        ...prev,
        albumSpreadIdx: (prev.albumSpreadIdx + 1) % spreads.length
      }));
    }, 1700);
    return () => clearInterval(timer);
  }, [isOpen, project, normId, studioState.stage, studioState.photos]);

  // -------------------------------------------------------------
  // Honey Auto-demo timer
  // -------------------------------------------------------------
  useEffect(() => {
    if (!isOpen || !project || normId !== 'honey' || !honeyState.autoPlay) return;
    const timer = setInterval(() => {
      setHoneyState(prev => ({
        ...prev,
        step: prev.step >= 4 ? 1 : prev.step + 1
      }));
    }, 3500);
    return () => clearInterval(timer);
  }, [isOpen, project, normId, honeyState.autoPlay]);

  // -------------------------------------------------------------
  // ABC Verify Auto-demo timer
  // -------------------------------------------------------------
  useEffect(() => {
    if (!isOpen || !project || normId !== 'abc' || !abcState.autoPlay) return;
    const timer = setInterval(() => {
      setAbcState(prev => ({
        ...prev,
        step: prev.step >= 4 ? 1 : prev.step + 1
      }));
    }, 3600);
    return () => clearInterval(timer);
  }, [isOpen, project, normId, abcState.autoPlay]);

  // -------------------------------------------------------------
  // Sidx Auto-demo timer
  // -------------------------------------------------------------
  useEffect(() => {
    if (!isOpen || !project || normId !== 'sidx' || !sidxState.autoPlay) return;
    const timer = setInterval(() => {
      setSidxState(prev => ({
        ...prev,
        step: prev.step >= 4 ? 1 : prev.step + 1
      }));
    }, 3500);
    return () => clearInterval(timer);
  }, [isOpen, project, normId, sidxState.autoPlay]);

  // -------------------------------------------------------------
  // Soleva Auto-demo timer
  // -------------------------------------------------------------
  useEffect(() => {
    if (!isOpen || !project || normId !== 'soleva' || !solevaState.autoPlay) return;
    const timer = setInterval(() => {
      setSolevaState(prev => ({
        ...prev,
        step: prev.step >= 5 ? 1 : prev.step + 1
      }));
    }, 3600);
    return () => clearInterval(timer);
  }, [isOpen, project, normId, solevaState.autoPlay]);

  // AquaPure 2s auto-slide timer (resets cleanly on manual Prev/Next/Dot/Key navigation)
  useEffect(() => {
    if (!isOpen || !project || normId !== 'aquapure' || !aquapureAutoPlay) return;
    const timer = setTimeout(() => {
      setAquapureSlideError(false);
      setAquapureSlide((prev) => (prev + 1) % aquapureSlides.length);
    }, 2000);
    return () => clearTimeout(timer);
  }, [isOpen, project, normId, aquapureAutoPlay, aquapureSlide]);

  if (!isOpen || !project) return null;

  // Helpers for POS
  const addPosCartItem = (itemId) => {
    setPosState(prev => {
      const item = posMenuItems.find(m => m.id === itemId);
      if (!item) return prev;
      const existing = prev.cart.find(c => c.id === itemId);
      let newCart;
      if (existing) {
        newCart = prev.cart.map(c => c.id === itemId ? { ...c, qty: c.qty + 1 } : c);
      } else {
        newCart = [...prev.cart, { id: item.id, name: item.name, price: item.price, qty: 1 }];
      }
      return { ...prev, autoPlay: false, cart: newCart };
    });
  };

  const updatePosCartQty = (itemId, delta) => {
    setPosState(prev => {
      const existing = prev.cart.find(c => c.id === itemId);
      if (!existing) return prev;
      const newQty = existing.qty + delta;
      let newCart;
      if (newQty <= 0) {
        newCart = prev.cart.filter(c => c.id !== itemId);
      } else {
        newCart = prev.cart.map(c => c.id === itemId ? { ...c, qty: newQty } : c);
      }
      return { ...prev, autoPlay: false, cart: newCart };
    });
  };

  // Helpers for Studio
  function getStudioAlbumSpreads() {
    const chosen = studioState.photos.filter(p => p.selected);
    const pool = chosen.length > 0 ? chosen : studioState.photos.slice(0, 4);
    const spreads = [];
    for (let i = 0; i < pool.length; i += 2) {
      spreads.push({
        spreadNum: Math.floor(i / 2) + 1,
        left: pool[i],
        right: pool[i + 1] || pool[0]
      });
    }
    return spreads;
  }

  const changeAlbumSpread = (delta) => {
    const spreads = getStudioAlbumSpreads();
    const total = spreads.length;
    setStudioState(prev => ({
      ...prev,
      autoPlay: false,
      albumSpreadIdx: (prev.albumSpreadIdx + delta + total) % total
    }));
  };

  const toggleStudioPhotoSelect = (photoId) => {
    setStudioState(prev => ({
      ...prev,
      autoPlay: false,
      photos: prev.photos.map(p => p.id === photoId ? { ...p, selected: !p.selected } : p)
    }));
  };

  const recordStudioInstallment = (amount) => {
    setStudioState(prev => ({
      ...prev,
      autoPlay: false,
      advancePaid: Math.min(prev.totalAmount, prev.advancePaid + amount)
    }));
    notify(`Recorded ₹${amount.toLocaleString('en-IN')} Installment in Client Ledger!`);
  };

  // Helpers for Honey
  const updateHoneyQty = (delta) => {
    setHoneyState(prev => ({
      ...prev,
      autoPlay: false,
      qty: Math.max(1, Math.min(10, prev.qty + delta))
    }));
  };

  // Helpers for ABC
  const toggleAbcTamperMode = () => {
    setAbcState(prev => {
      const nextTampered = !prev.tampered;
      notify(nextTampered ? 'Loaded Tampered PDF (Forged Candidate Name)' : 'Loaded Original Authentic PDF');
      return { ...prev, autoPlay: false, tampered: nextTampered };
    });
  };

  // Helpers for Soleva
  const toggleSolevaWishlist = (prodId) => {
    setSolevaState(prev => {
      const updated = prev.products.map(p => {
        if (p.id === prodId) {
          const nextWish = !p.wishlisted;
          notify(nextWish ? `Added ${p.name} to Wishlist ♥` : `Removed ${p.name} from Wishlist`);
          return { ...p, wishlisted: nextWish };
        }
        return p;
      });
      return { ...prev, autoPlay: false, products: updated };
    });
  };

  const toggleSolevaPromo = () => {
    setSolevaState(prev => {
      const nextPromo = !prev.promoApplied;
      notify(nextPromo ? 'Applied Promo Code SOLEVA10 (10% OFF)' : 'Removed Promo Code');
      return { ...prev, autoPlay: false, promoApplied: nextPromo };
    });
  };

  // -------------------------------------------------------------
  // RENDER LEFT LIVE INTERACTIVE CONTAINER
  // -------------------------------------------------------------
  const renderInteractiveEngine = () => {
    if (normId === 'pos') {
      const totalAmount = posState.cart.reduce((sum, item) => sum + item.price * item.qty, 0);
      const totalUnits = posState.cart.reduce((sum, item) => sum + item.qty, 0);
      const progressPercent = Math.round((posState.step / 5) * 100);
      const stepsMeta = [
        { num: 1, label: '01 POS Billing' },
        { num: 2, label: '02 UPI Checkout' },
        { num: 3, label: '03 Receipt' },
        { num: 4, label: '04 Dashboard' },
        { num: 5, label: '05 History' }
      ];

      return (
        <div className="rounded-xl border border-borderDark bg-obsidian overflow-hidden shadow-2xl flex flex-col">
          {/* Browser Top Bar */}
          <div className="px-3.5 py-2.5 bg-[#111111] border-b border-borderDark flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <div className="flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-[#2A2A2A]"></span>
                <span className="w-2.5 h-2.5 rounded-full bg-[#2A2A2A]"></span>
                <span className="w-2.5 h-2.5 rounded-full bg-crimson"></span>
              </div>
              <span className="font-mono text-[11px] text-silver bg-obsidian border border-borderDark px-2.5 py-0.5 rounded">
                thathapattikadai.vercel.app
              </span>
            </div>

            <button
              onClick={() => {
                const nextPlay = !posState.autoPlay;
                setPosState(p => ({ ...p, autoPlay: nextPlay }));
                notify(nextPlay ? 'Thatha Patti POS Auto-Demo Resumed' : 'Auto-Demo Paused — Click menu items or step pills to interact');
              }}
              className={`font-mono text-[10px] tracking-wider uppercase px-2.5 py-1 rounded border transition-colors cursor-pointer flex items-center gap-1.5 ${posState.autoPlay
                ? 'border-crimson bg-crimson/15 text-crispWhite'
                : 'border-borderDark bg-obsidian text-silver hover:border-crispWhite'
                }`}
            >
              <span className={`w-1.5 h-1.5 rounded-full ${posState.autoPlay ? 'bg-crimson animate-ping' : 'bg-silver'}`}></span>
              <span>{posState.autoPlay ? 'AUTO-DEMO: ON • PAUSE' : 'PAUSED • RESUME DEMO'}</span>
            </button>
          </div>

          {/* Progress Bar */}
          <div className="w-full h-[2px] bg-[#161616] overflow-hidden">
            <div className="h-full bg-crimson transition-all duration-500" style={{ width: `${progressPercent}%` }}></div>
          </div>

          {/* 5-Step Switcher Bar */}
          <div className="px-3 py-2 bg-[#0C0C0C] border-b border-borderDark flex items-center gap-1.5 overflow-x-auto">
            {stepsMeta.map(s => (
              <button
                key={s.num}
                onClick={() => setPosState(p => ({ ...p, step: s.num, autoPlay: false }))}
                className={`shrink-0 px-2.5 py-1 rounded font-mono text-[10px] transition-all cursor-pointer ${posState.step === s.num
                  ? 'bg-crimson text-crispWhite font-semibold'
                  : 'bg-[#111111] text-mutedSilver hover:text-silver border border-borderDark'
                  }`}
              >
                {s.label}
              </button>
            ))}
          </div>

          {/* Active Step Viewport */}
          <div className="p-3.5 md:p-5 bg-obsidian h-[340px] md:h-auto md:min-h-[300px] overflow-y-auto md:overflow-visible flex flex-col justify-start md:justify-center">
            {posState.step === 1 && (
              <div className="animate-step grid grid-cols-1 md:grid-cols-12 gap-3">
                {/* Left Menu Grid (7 cols) */}
                <div className="md:col-span-7 space-y-2.5">
                  <div className="flex items-center justify-between font-mono text-[10px] text-mutedSilver">
                    <span>COUNTER MENU // TAP TO ADD</span>
                    <span className="text-crimson font-semibold">ALL ITEMS</span>
                  </div>
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                    {posMenuItems.map(item => {
                      const inCart = posState.cart.find(c => c.id === item.id);
                      return (
                        <button
                          key={item.id}
                          onClick={() => addPosCartItem(item.id)}
                          className={`group overflow-hidden rounded-lg border text-left transition-all cursor-pointer flex flex-col justify-between ${inCart ? 'border-crimson bg-[#161111]' : 'border-borderDark bg-[#111111] hover:border-silver/50'
                            }`}
                        >
                          <div className={`relative h-14 w-full bg-gradient-to-br ${item.fallbackBg} overflow-hidden flex items-center justify-center`}>
                            <span className="font-mono text-[9px] tracking-widest text-silver/80 font-bold">{item.fallbackCode}</span>
                            <img
                              src={item.img}
                              onError={(e) => { e.currentTarget.style.display = 'none'; }}
                              alt={item.name}
                              className="absolute inset-0 w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"></div>
                            <span className="absolute top-1 left-1.5 font-mono text-[8px] uppercase px-1.5 py-0.2 rounded bg-black/75 text-silver">{item.category}</span>
                            {inCart && <span className="absolute top-1 right-1.5 font-mono text-[9px] px-1.5 py-0.2 rounded bg-crimson text-crispWhite font-bold">{inCart.qty}</span>}
                          </div>
                          <div className="p-2 flex-1 flex flex-col justify-between">
                            <div className="font-sans font-semibold text-xs text-crispWhite leading-snug truncate">{item.name}</div>
                            <div className="mt-1.5 pt-1 border-t border-borderDark/70 flex items-center justify-between font-mono text-[11px]">
                              <span className="text-silver font-semibold">₹{item.price}</span>
                              <span className="text-crimson font-bold">+ ADD</span>
                            </div>
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Live Current Bill Sidebar (5 cols) */}
                <div className="md:col-span-5 rounded-lg border border-borderDark bg-[#111111] p-3 flex flex-col justify-between font-mono">
                  <div>
                    <div className="flex items-center justify-between pb-2 border-b border-borderDark text-[11px]">
                      <span className="text-crispWhite font-semibold">CURRENT BILL</span>
                      <span className="px-1.5 py-0.5 rounded bg-crimson/20 text-crimson text-[10px] font-bold">{totalUnits} ITEMS</span>
                    </div>
                    <div className="mt-2 space-y-1.5 max-h-[145px] overflow-y-auto pr-1">
                      {posState.cart.length === 0 ? (
                        <div className="py-6 text-center text-[11px] text-mutedSilver">Cart is empty. Tap any menu item.</div>
                      ) : (
                        posState.cart.map(c => (
                          <div key={c.id} className="flex items-center justify-between text-[11px] py-1 border-b border-borderDark/60">
                            <div className="truncate pr-2">
                              <div className="text-crispWhite truncate">{c.name}</div>
                              <div className="text-[9px] text-mutedSilver">₹{c.price} × {c.qty}</div>
                            </div>
                            <div className="flex items-center gap-1.5 shrink-0">
                              <button onClick={() => updatePosCartQty(c.id, -1)} className="w-5 h-5 rounded border border-borderDark hover:border-crimson text-silver cursor-pointer">-</button>
                              <span className="text-crispWhite w-3 text-center">{c.qty}</span>
                              <button onClick={() => updatePosCartQty(c.id, 1)} className="w-5 h-5 rounded border border-borderDark hover:border-crimson text-silver cursor-pointer">+</button>
                            </div>
                          </div>
                        ))
                      )}
                    </div>
                  </div>

                  <div className="pt-2.5 mt-2 border-t border-borderDark space-y-2">
                    <div className="flex items-center justify-between text-xs">
                      <span className="text-mutedSilver">TOTAL PAYABLE</span>
                      <span className="text-base font-bold text-crispWhite">₹{totalAmount}</span>
                    </div>
                    <button
                      onClick={() => setPosState(p => ({ ...p, step: 2, autoPlay: false }))}
                      className="w-full py-2 px-3 rounded bg-crimson hover:bg-[#b51110] text-crispWhite text-[11px] font-semibold tracking-wider uppercase cursor-pointer transition-colors"
                    >
                      Complete Bill →
                    </button>
                  </div>
                </div>
              </div>
            )}

            {posState.step === 2 && (
              <div className="animate-step font-mono max-w-md mx-auto w-full rounded-xl border border-borderDark bg-[#111111] p-4 space-y-3.5">
                <div className="flex items-center justify-between border-b border-borderDark pb-2.5">
                  <div>
                    <div className="text-[10px] text-crimson uppercase">PAYMENT &amp; CHECKOUT</div>
                    <div className="font-sans font-bold text-sm text-crispWhite">Select Settlement Mode</div>
                  </div>
                  <span className="text-[10px] text-mutedSilver">BILL #000001</span>
                </div>

                <div className="p-3 rounded-lg bg-obsidian border border-borderDark text-center">
                  <div className="text-[10px] text-mutedSilver uppercase">TOTAL AMOUNT TO PAY</div>
                  <div className="text-2xl font-bold text-crispWhite mt-0.5">₹{totalAmount || 148}</div>
                </div>

                <div className="grid grid-cols-2 gap-2.5">
                  <button
                    onClick={() => setPosState(p => ({ ...p, paymentMethod: 'CASH', autoPlay: false }))}
                    className={`py-2.5 px-3 rounded-lg border text-xs font-semibold cursor-pointer transition-all ${posState.paymentMethod === 'CASH'
                      ? 'border-crimson bg-crimson/15 text-crispWhite'
                      : 'border-borderDark bg-obsidian text-mutedSilver hover:text-silver'
                      }`}
                  >
                    💵 CASH
                  </button>
                  <button
                    onClick={() => setPosState(p => ({ ...p, paymentMethod: 'UPI', autoPlay: false }))}
                    className={`py-2.5 px-3 rounded-lg border text-xs font-semibold cursor-pointer transition-all ${posState.paymentMethod === 'UPI'
                      ? 'border-crimson bg-crimson/15 text-crispWhite'
                      : 'border-borderDark bg-obsidian text-mutedSilver hover:text-silver'
                      }`}
                  >
                    📲 UPI QR / VPA
                  </button>
                </div>

                <div className="p-2.5 rounded-lg bg-obsidian border border-borderDark flex items-center justify-between text-[11px]">
                  <span className="text-mutedSilver">{posState.paymentMethod === 'UPI' ? 'MERCHANT VPA:' : 'CASH TENDERED:'}</span>
                  <span className="text-crispWhite font-semibold">{posState.paymentMethod === 'UPI' ? 'thathapattikadai@upi' : `₹${totalAmount || 148} (EXACT)`}</span>
                </div>

                <button
                  onClick={() => {
                    setPosState(p => ({ ...p, step: 3, autoPlay: false }));
                    notify(`Bill #000001 Settled via ${posState.paymentMethod}!`);
                  }}
                  className="w-full py-2.5 px-4 rounded-lg bg-crimson hover:bg-[#b51110] text-crispWhite text-xs font-semibold tracking-wider uppercase cursor-pointer transition-colors"
                >
                  ✓ Confirm &amp; Complete Bill
                </button>
              </div>
            )}

            {posState.step === 3 && (
              <div className="animate-receipt font-mono max-w-sm mx-auto w-full space-y-3">
                <div className="px-3 py-1.5 rounded-lg bg-crimson/15 border border-crimson text-center text-[11px] text-crispWhite font-semibold">
                  ✓ Bill Completed Successfully!
                </div>

                <div className="rounded-lg border border-borderDark bg-[#111111] p-4 space-y-2.5 text-[11px]">
                  <div className="text-center border-b border-dashed border-borderDark pb-2.5">
                    <div className="font-sans font-bold text-sm text-crispWhite">தாத்தா பாட்டி கடை</div>
                    <div className="text-[10px] text-silver tracking-wider">THATHA PATTI KADAI • MADURAI</div>
                    <div className="text-[9px] text-mutedSilver mt-0.5">BILL NO: #000001 • MODE: {posState.paymentMethod}</div>
                  </div>

                  <div className="space-y-1">
                    {(posState.cart.length > 0 ? posState.cart : [
                      { name: 'Parotta', qty: 4, price: 7 },
                      { name: 'Chicken Fry', qty: 1, price: 50 },
                      { name: 'Kal Dosa', qty: 1, price: 10 },
                      { name: 'Chicken Oil Chops', qty: 1, price: 60 }
                    ]).map((i, idx) => (
                      <div key={idx} className="flex justify-between text-silver">
                        <span>{i.name} × {i.qty}</span>
                        <span className="text-crispWhite">₹{i.price * i.qty}</span>
                      </div>
                    ))}
                  </div>

                  <div className="pt-2 border-t border-dashed border-borderDark flex justify-between text-xs font-bold text-crispWhite">
                    <span>GRAND TOTAL</span>
                    <span className="text-crimson">₹{totalAmount || 148}</span>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-2">
                  <button onClick={() => notify('Thermal KOT & Receipt Sent to Printer!')} className="py-2 px-3 rounded border border-borderDark hover:border-crispWhite bg-[#111111] text-crispWhite text-[10px] font-semibold uppercase cursor-pointer">
                    🖨 Print Receipt
                  </button>
                  <button onClick={() => setPosState(p => ({ ...p, step: 4, autoPlay: false }))} className="py-2 px-3 rounded bg-crimson text-crispWhite text-[10px] font-semibold uppercase cursor-pointer">
                    View Sales Dashboard →
                  </button>
                </div>
              </div>
            )}

            {posState.step === 4 && (
              <div className="animate-step font-mono space-y-3">
                <div className="flex items-center justify-between border-b border-borderDark pb-2">
                  <div>
                    <div className="text-[10px] text-crimson uppercase">SALES OVERVIEW</div>
                    <div className="font-sans font-bold text-sm text-crispWhite">Live Counter Analytics</div>
                  </div>
                  <span className="text-[10px] px-2 py-0.5 rounded border border-borderDark bg-[#111111] text-silver">TODAY SYNCED</span>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                  <div className="p-2.5 rounded-lg border border-crimson bg-[#161111]">
                    <div className="text-[9px] text-crimson uppercase">TOTAL SALES</div>
                    <div className="text-sm font-bold text-crispWhite mt-0.5">₹{totalAmount || 148}</div>
                  </div>
                  <div className="p-2.5 rounded-lg border border-borderDark bg-[#111111]">
                    <div className="text-[9px] text-mutedSilver uppercase">BILLS / ORDERS</div>
                    <div className="text-sm font-bold text-crispWhite mt-0.5">01</div>
                  </div>
                  <div className="p-2.5 rounded-lg border border-borderDark bg-[#111111]">
                    <div className="text-[9px] text-mutedSilver uppercase">UPI SALES</div>
                    <div className="text-sm font-bold text-crispWhite mt-0.5">₹{posState.paymentMethod === 'UPI' ? (totalAmount || 148) : 0}</div>
                  </div>
                  <div className="p-2.5 rounded-lg border border-borderDark bg-[#111111]">
                    <div className="text-[9px] text-mutedSilver uppercase">CASH SALES</div>
                    <div className="text-sm font-bold text-crispWhite mt-0.5">₹{posState.paymentMethod === 'CASH' ? (totalAmount || 148) : 0}</div>
                  </div>
                </div>

                <div className="rounded-lg border border-borderDark bg-[#111111] p-3 space-y-1.5">
                  <div className="text-[10px] text-mutedSilver uppercase pb-1 border-b border-borderDark">TOP SELLING PRODUCTS</div>
                  <div className="flex justify-between text-[11px] text-silver">
                    <span>1. Parotta (4 sold)</span>
                    <span className="text-crispWhite font-semibold">₹28</span>
                  </div>
                  <div className="flex justify-between text-[11px] text-silver">
                    <span>2. Chicken Oil Chops (1 sold)</span>
                    <span className="text-crispWhite font-semibold">₹60</span>
                  </div>
                  <div className="flex justify-between text-[11px] text-silver">
                    <span>3. Chicken Fry (1 sold)</span>
                    <span className="text-crispWhite font-semibold">₹50</span>
                  </div>
                </div>
              </div>
            )}

            {posState.step === 5 && (
              <div className="animate-step font-mono space-y-3">
                <div className="flex items-center justify-between border-b border-borderDark pb-2">
                  <div>
                    <div className="text-[10px] text-crimson uppercase">BILLING HISTORY</div>
                    <div className="font-sans font-bold text-sm text-crispWhite">SQLite Transaction Audit Ledger</div>
                  </div>
                  <span className="text-[10px] text-silver">1 RECORD</span>
                </div>

                <div className="rounded-lg border border-borderDark bg-[#111111] overflow-x-auto">
                  <table className="w-full text-left text-[11px]">
                    <thead className="border-b border-borderDark text-[9px] text-mutedSilver uppercase">
                      <tr>
                        <th className="p-2.5">BILL NO</th>
                        <th className="p-2.5">ITEMS</th>
                        <th className="p-2.5">AMOUNT</th>
                        <th className="p-2.5">PAYMENT</th>
                        <th className="p-2.5">STATUS</th>
                      </tr>
                    </thead>
                    <tbody className="text-silver">
                      <tr className="border-b border-borderDark/60">
                        <td className="p-2.5 text-crispWhite font-semibold">#000001</td>
                        <td className="p-2.5">{totalUnits || 7} units</td>
                        <td className="p-2.5 text-crispWhite font-bold">₹{totalAmount || 148}</td>
                        <td className="p-2.5">{posState.paymentMethod}</td>
                        <td className="p-2.5"><span className="px-2 py-0.5 rounded bg-crimson/20 text-crimson text-[9px] font-bold">COMPLETED</span></td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <div className="flex justify-end">
                  <button onClick={() => setPosState(p => ({ ...p, step: 1, autoPlay: false }))} className="px-3 py-1.5 rounded bg-crimson text-crispWhite text-[10px] font-semibold uppercase cursor-pointer">
                    ↺ Start New Counter Order
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      );
    }

    if (normId === 'studio') {
      const balanceDue = Math.max(0, studioState.totalAmount - studioState.advancePaid);
      const paidPercent = Math.round((studioState.advancePaid / studioState.totalAmount) * 100);
      const selectedCount = studioState.photos.filter(p => p.selected).length;
      const progressPercent = Math.round((studioState.stage / 6) * 100);
      const stagePills = [
        { num: 1, label: '01 Book' },
        { num: 2, label: '02 Token+WA' },
        { num: 3, label: '03 Accounts' },
        { num: 4, label: '04 Upload' },
        { num: 5, label: '05 Select' },
        { num: 6, label: '06 Album' }
      ];

      const spreads = getStudioAlbumSpreads();
      const activeSpread = spreads[studioState.albumSpreadIdx % spreads.length];

      return (
        <div className="rounded-xl border border-borderDark bg-obsidian overflow-hidden shadow-2xl flex flex-col">
          {/* Top Bar */}
          <div className="px-3.5 py-2.5 bg-[#111111] border-b border-borderDark flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <div className="flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-[#2A2A2A]"></span>
                <span className="w-2.5 h-2.5 rounded-full bg-[#2A2A2A]"></span>
                <span className="w-2.5 h-2.5 rounded-full bg-crimson"></span>
              </div>
              <span className="font-mono text-[11px] text-silver bg-obsidian border border-borderDark px-2.5 py-0.5 rounded">
                v2cinematicstudio.in/portal
              </span>
            </div>

            <button
              onClick={() => {
                const nextPlay = !studioState.autoPlay;
                setStudioState(p => ({ ...p, autoPlay: nextPlay }));
                notify(nextPlay ? 'V2 Studio Auto-Film Resumed' : 'Studio Film Paused — Click any stage or page arrow to interact');
              }}
              className={`font-mono text-[10px] tracking-wider uppercase px-2.5 py-1 rounded border transition-colors cursor-pointer flex items-center gap-1.5 ${studioState.autoPlay
                ? 'border-crimson bg-crimson/15 text-crispWhite'
                : 'border-borderDark bg-obsidian text-silver hover:border-crispWhite'
                }`}
            >
              <span className={`w-1.5 h-1.5 rounded-full ${studioState.autoPlay ? 'bg-crimson animate-ping' : 'bg-silver'}`}></span>
              <span>{studioState.autoPlay ? 'AUTO-FILM: ON • PAUSE' : 'PAUSED • RESUME FILM'}</span>
            </button>
          </div>

          {/* Progress Bar */}
          <div className="w-full h-[2px] bg-[#161616] overflow-hidden">
            <div className="h-full bg-crimson transition-all duration-500" style={{ width: `${progressPercent}%` }}></div>
          </div>

          {/* 6-Stage Switcher Bar */}
          <div className="px-3 py-2 bg-[#0C0C0C] border-b border-borderDark flex items-center gap-1.5 overflow-x-auto">
            {stagePills.map(s => (
              <button
                key={s.num}
                onClick={() => setStudioState(p => ({
                  ...p,
                  stage: s.num,
                  autoPlay: false,
                  albumSpreadIdx: s.num === 6 ? 0 : p.albumSpreadIdx
                }))}
                className={`shrink-0 px-2.5 py-1 rounded font-mono text-[10px] transition-all cursor-pointer ${studioState.stage === s.num
                  ? 'bg-crimson text-crispWhite font-semibold'
                  : 'bg-[#111111] text-mutedSilver hover:text-silver border border-borderDark'
                  }`}
              >
                {s.label}
              </button>
            ))}
          </div>

          {/* Active Viewport */}
          <div className="p-3.5 md:p-5 bg-obsidian h-[340px] md:h-auto md:min-h-[300px] overflow-y-auto md:overflow-visible flex flex-col justify-start md:justify-center">
            {studioState.stage === 1 && (
              <div className="animate-step font-mono space-y-3">
                <div className="flex items-center justify-between border-b border-borderDark pb-2">
                  <div>
                    <div className="text-[10px] text-crimson uppercase">PUBLIC WEBSITE // BOOK SHOOT</div>
                    <div className="font-sans font-bold text-sm text-crispWhite">Client Shoot Inquiry &amp; Package Booking</div>
                  </div>
                  <span className="px-2 py-0.5 rounded bg-[#111111] border border-borderDark text-[10px] text-silver">VISITOR VIEW</span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-[11px]">
                  <div className="p-2.5 rounded-lg bg-[#111111] border border-borderDark">
                    <div className="text-[9px] text-mutedSilver">CLIENT NAME</div>
                    <div className="text-crispWhite font-semibold mt-0.5">{studioState.clientName}</div>
                  </div>
                  <div className="p-2.5 rounded-lg bg-[#111111] border border-borderDark">
                    <div className="text-[9px] text-mutedSilver">WHATSAPP NUMBER</div>
                    <div className="text-crispWhite font-semibold mt-0.5">{studioState.phone}</div>
                  </div>
                  <div className="p-2.5 rounded-lg bg-[#111111] border border-borderDark">
                    <div className="text-[9px] text-mutedSilver">SELECTED PACKAGE</div>
                    <div className="text-silver font-semibold mt-0.5">{studioState.eventType}</div>
                  </div>
                  <div className="p-2.5 rounded-lg bg-[#111111] border border-borderDark">
                    <div className="text-[9px] text-mutedSilver">EVENT DATE</div>
                    <div className="text-silver font-semibold mt-0.5">{studioState.eventDate}</div>
                  </div>
                </div>

                <div className="flex items-center justify-between pt-2">
                  <span className="text-[10px] text-mutedSilver">Routes directly to Admin Booking Requests</span>
                  <button onClick={() => setStudioState(p => ({ ...p, stage: 2, autoPlay: false }))} className="px-3.5 py-2 rounded bg-crimson hover:bg-[#b51110] text-crispWhite text-[11px] font-semibold uppercase cursor-pointer">
                    Submit Booking Request →
                  </button>
                </div>
              </div>
            )}

            {studioState.stage === 2 && (
              <div className="animate-step font-mono space-y-3">
                <div className="flex items-center justify-between border-b border-borderDark pb-2">
                  <div>
                    <div className="text-[10px] text-crimson uppercase">ADMIN DASHBOARD // APPROVAL</div>
                    <div className="font-sans font-bold text-sm text-crispWhite">Accept Booking &amp; Generate Client Token</div>
                  </div>
                  <span className="px-2 py-0.5 rounded bg-crimson/20 text-crimson text-[10px] font-bold">TOKEN ACTIVE</span>
                </div>

                <div className="p-3 rounded-lg border border-crimson/60 bg-[#161111] flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <div className="text-[9px] text-mutedSilver">AUTO-GENERATED CLIENT ACCESS TOKEN</div>
                    <div className="text-base font-bold text-crispWhite tracking-wider mt-0.5">{studioState.token}</div>
                  </div>
                  <span className="px-2.5 py-1 rounded bg-crimson text-crispWhite text-[10px] font-semibold">STATUS: BOOKED ✓</span>
                </div>

                <div className="p-3 rounded-lg border border-borderDark bg-[#111111] space-y-1 text-[11px]">
                  <div className="text-[9px] text-silver uppercase font-semibold">📲 AUTOMATED WHATSAPP DISPATCH PREVIEW</div>
                  <p className="text-mutedSilver leading-relaxed">
                    "Hi <span className="text-crispWhite">{studioState.clientName}</span>, your <span className="text-crispWhite">{studioState.eventType}</span> on {studioState.eventDate} is confirmed! Portal Token: <span className="text-crimson font-bold">{studioState.token}</span>."
                  </p>
                </div>

                <div className="flex justify-end">
                  <button onClick={() => setStudioState(p => ({ ...p, stage: 3, autoPlay: false }))} className="px-3.5 py-1.5 rounded bg-crimson text-crispWhite text-[10px] font-semibold uppercase cursor-pointer">
                    Open Client Accounts Ledger →
                  </button>
                </div>
              </div>
            )}

            {studioState.stage === 3 && (
              <div className="animate-step font-mono space-y-3">
                <div className="flex items-center justify-between border-b border-borderDark pb-2">
                  <div>
                    <div className="text-[10px] text-crimson uppercase">ACCOUNTS MANAGER // {studioState.clientName.toUpperCase()}</div>
                    <div className="font-sans font-bold text-sm text-crispWhite">Per-Client Payment &amp; Balance Ledger</div>
                  </div>
                  <span className="text-[10px] text-silver">{paidPercent}% SETTLED</span>
                </div>

                <div className="grid grid-cols-3 gap-2 sm:gap-2.5">
                  <div className="p-2 sm:p-3 rounded-lg border border-borderDark bg-[#111111]">
                    <div className="text-[8px] sm:text-[9px] text-mutedSilver uppercase">TOTAL PACKAGE</div>
                    <div className="text-xs sm:text-base font-bold text-crispWhite mt-1">₹{studioState.totalAmount.toLocaleString('en-IN')}</div>
                  </div>
                  <div className="p-2 sm:p-3 rounded-lg border border-borderDark bg-[#111111]">
                    <div className="text-[8px] sm:text-[9px] text-silver uppercase">ADVANCE PAID</div>
                    <div className="text-xs sm:text-base font-bold text-crispWhite mt-1">₹{studioState.advancePaid.toLocaleString('en-IN')}</div>
                  </div>
                  <div className="p-2 sm:p-3 rounded-lg border border-crimson bg-[#161111]">
                    <div className="text-[8px] sm:text-[9px] text-crimson uppercase">BALANCE DUE</div>
                    <div className="text-xs sm:text-base font-bold text-crispWhite mt-1">₹{balanceDue.toLocaleString('en-IN')}</div>
                  </div>
                </div>

                <div className="w-full h-2 rounded-full bg-[#181818] overflow-hidden border border-borderDark">
                  <div className="h-full bg-crimson transition-all duration-500" style={{ width: `${paidPercent}%` }}></div>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
                  <button
                    onClick={() => recordStudioInstallment(15000)}
                    className="px-3 py-1.5 rounded border border-borderDark hover:border-crimson bg-[#111111] text-crispWhite text-[10px] font-semibold uppercase cursor-pointer"
                  >
                    + Record ₹15,000 Payment
                  </button>
                  <button onClick={() => setStudioState(p => ({ ...p, stage: 4, autoPlay: false }))} className="px-3.5 py-1.5 rounded bg-crimson text-crispWhite text-[10px] font-semibold uppercase cursor-pointer">
                    Next: Upload Shoot Gallery →
                  </button>
                </div>
              </div>
            )}

            {studioState.stage === 4 && (
              <div className="animate-step font-mono space-y-3">
                <div className="flex items-center justify-between border-b border-borderDark pb-2">
                  <div>
                    <div className="text-[10px] text-crimson uppercase">GALLERY MANAGER // POST-SHOOT</div>
                    <div className="font-sans font-bold text-sm text-crispWhite">Upload Raw Proofs &amp; Trigger Client Login Link</div>
                  </div>
                  <span className="text-[10px] text-silver">6 HIGH-RES PROOFS</span>
                </div>

                <div className="p-3.5 rounded-lg border border-dashed border-crimson/70 bg-[#130E0E] flex items-center justify-between gap-3">
                  <div>
                    <div className="text-xs font-bold text-crispWhite">✓ 6 Edited Proofs Synced to Cloud Gallery</div>
                    <div className="text-[10px] text-mutedSilver mt-0.5">Linked to Token {studioState.token} + Mobile Login</div>
                  </div>
                  <span className="px-2 py-1 rounded bg-crimson text-crispWhite text-[10px] font-bold">UPLOADED</span>
                </div>

                <div className="p-3 rounded-lg border border-borderDark bg-[#111111] text-[11px] space-y-1">
                  <div className="text-[9px] text-silver uppercase font-semibold">📲 WHATSAPP GALLERY READY ALERT</div>
                  <p className="text-mutedSilver leading-relaxed">
                    "Your gallery is ready! Login with Mobile <span className="text-crispWhite">{studioState.phone}</span> &amp; Token <span className="text-crimson font-bold">{studioState.token}</span> to select photos for your album."
                  </p>
                </div>

                <div className="flex justify-end">
                  <button onClick={() => setStudioState(p => ({ ...p, stage: 5, autoPlay: false }))} className="px-3.5 py-1.5 rounded bg-crimson text-crispWhite text-[10px] font-semibold uppercase cursor-pointer">
                    Switch to Client Selection View →
                  </button>
                </div>
              </div>
            )}

            {studioState.stage === 5 && (
              <div className="animate-step font-mono space-y-3">
                <div className="flex items-center justify-between border-b border-borderDark pb-2">
                  <div>
                    <div className="text-[10px] text-crimson uppercase">CLIENT PORTAL // TOKEN: {studioState.token}</div>
                    <div className="font-sans font-bold text-sm text-crispWhite">Tap Photos to Shortlist for Final Album</div>
                  </div>
                  <span className="px-2 py-0.5 rounded bg-crimson text-crispWhite text-[10px] font-bold">{selectedCount} SELECTED</span>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                  {studioState.photos.map(photo => (
                    <button
                      key={photo.id}
                      onClick={() => toggleStudioPhotoSelect(photo.id)}
                      className={`group relative overflow-hidden rounded-lg border text-left transition-all cursor-pointer ${photo.selected ? 'border-crimson ring-1 ring-crimson' : 'border-borderDark hover:border-silver/60'
                        }`}
                    >
                      <div className={`relative h-20 w-full bg-gradient-to-br ${photo.fallbackBg} overflow-hidden flex items-center justify-center`}>
                        <span className="font-mono text-[9px] text-silver/70">{photo.id}</span>
                        <img
                          src={photo.img}
                          onError={(e) => { e.currentTarget.style.display = 'none'; }}
                          alt={photo.title}
                          className={`absolute inset-0 w-full h-full object-cover transition-transform duration-300 group-hover:scale-105 ${photo.selected ? 'brightness-100' : 'grayscale brightness-75'
                            }`}
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent"></div>
                        <div className="absolute top-1.5 left-1.5 right-1.5 flex items-center justify-between text-[8px]">
                          <span className="px-1.5 py-0.5 rounded bg-black/75 text-silver">{photo.tag}</span>
                          <span className={`px-1.5 py-0.5 rounded font-bold ${photo.selected ? 'bg-crimson text-crispWhite' : 'bg-black/75 text-mutedSilver'
                            }`}>
                            {photo.selected ? '♥ PICKED' : '+ PICK'}
                          </span>
                        </div>
                        <div className="absolute bottom-1.5 left-1.5 right-1.5 text-[9px] text-crispWhite font-sans font-semibold truncate">
                          {photo.title}
                        </div>
                      </div>
                    </button>
                  ))}
                </div>

                <div className="flex items-center justify-between pt-1">
                  <span className="text-[10px] text-mutedSilver">Selection syncs live to Admin Album Designer</span>
                  <button onClick={() => setStudioState(p => ({ ...p, stage: 6, autoPlay: false, albumSpreadIdx: 0 }))} className="px-3.5 py-1.5 rounded bg-crimson text-crispWhite text-[10px] font-semibold uppercase cursor-pointer">
                    Preview Final Album Spread →
                  </button>
                </div>
              </div>
            )}

            {studioState.stage === 6 && activeSpread && (
              <div className="animate-step font-mono space-y-3">
                <div className="flex items-center justify-between border-b border-borderDark pb-2">
                  <div>
                    <div className="text-[10px] text-crimson uppercase">FINAL DELIVERY // DIGITAL ALBUM BOOK</div>
                    <div className="font-sans font-bold text-sm text-crispWhite">{studioState.clientName} — Wedding Cinema Edition</div>
                  </div>
                  <span className="px-2 py-0.5 rounded bg-[#111111] border border-borderDark text-[10px] text-silver">
                    SPREAD 0{activeSpread.spreadNum} / 0{spreads.length}
                  </span>
                </div>

                {/* Bound Two-Page Album Spread Frame */}
                <div key={studioState.albumSpreadIdx} className="animate-album-flip relative grid grid-cols-2 rounded-xl border border-[#2C2C2C] bg-[#121212] overflow-hidden shadow-2xl">
                  {/* Center Book Spine Shadow */}
                  <div className="pointer-events-none absolute inset-y-0 left-1/2 -translate-x-1/2 w-5 z-10 bg-gradient-to-r from-transparent via-black/85 to-transparent"></div>

                  {/* Left Album Page */}
                  <div className="p-2.5 border-r border-black/80 space-y-1.5">
                    <div className={`relative h-28 rounded overflow-hidden bg-gradient-to-br ${activeSpread.left.fallbackBg} flex items-center justify-center`}>
                      <span className="font-mono text-[9px] text-silver/70">{activeSpread.left.title}</span>
                      <img
                        src={activeSpread.left.img}
                        onError={(e) => { e.currentTarget.style.display = 'none'; }}
                        alt={activeSpread.left.title}
                        className="absolute inset-0 w-full h-full object-cover"
                      />
                      <span className="absolute bottom-1.5 left-1.5 px-1.5 py-0.5 rounded bg-black/75 text-[8px] text-crispWhite">
                        {activeSpread.left.title}
                      </span>
                    </div>
                    <div className="flex justify-between text-[8px] text-mutedSilver">
                      <span>PLATE 0{activeSpread.spreadNum * 2 - 1}</span>
                      <span>V2 STUDIO</span>
                    </div>
                  </div>

                  {/* Right Album Page */}
                  <div className="p-2.5 space-y-1.5">
                    <div className={`relative h-28 rounded overflow-hidden bg-gradient-to-br ${activeSpread.right.fallbackBg} flex items-center justify-center`}>
                      <span className="font-mono text-[9px] text-silver/70">{activeSpread.right.title}</span>
                      <img
                        src={activeSpread.right.img}
                        onError={(e) => { e.currentTarget.style.display = 'none'; }}
                        alt={activeSpread.right.title}
                        className="absolute inset-0 w-full h-full object-cover"
                      />
                      <span className="absolute bottom-1.5 right-1.5 px-1.5 py-0.5 rounded bg-black/75 text-[8px] text-crispWhite">
                        {activeSpread.right.title}
                      </span>
                    </div>
                    <div className="flex justify-between text-[8px] text-mutedSilver">
                      <span>4K COLOR GRADE</span>
                      <span>PLATE 0{activeSpread.spreadNum * 2}</span>
                    </div>
                  </div>
                </div>

                <div className="flex items-center justify-between pt-0.5">
                  <div className="flex items-center gap-1.5">
                    <button onClick={() => changeAlbumSpread(-1)} className="px-2.5 py-1 rounded border border-borderDark hover:border-crispWhite bg-[#111111] text-crispWhite text-[10px] cursor-pointer">
                      ‹ PREV PAGE
                    </button>
                    <button onClick={() => changeAlbumSpread(1)} className="px-2.5 py-1 rounded border border-borderDark hover:border-crispWhite bg-[#111111] text-crispWhite text-[10px] cursor-pointer">
                      NEXT PAGE ›
                    </button>
                  </div>
                  <button onClick={() => setStudioState(p => ({ ...p, stage: 1, autoPlay: false }))} className="px-3 py-1 rounded bg-crimson text-crispWhite text-[10px] font-semibold uppercase cursor-pointer">
                    ↺ Replay Full Workflow
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      );
    }

    if (normId === 'honey') {
      const total = honeyState.unitPrice * honeyState.qty;
      const formattedTotal = total.toLocaleString('en-IN');
      const progressPercent = Math.round((honeyState.step / 4) * 100);
      const honeyStepsMeta = [
        { num: 1, label: '01 Storefront' },
        { num: 2, label: '02 750ml & Qty' },
        { num: 3, label: '03 Order Form' },
        { num: 4, label: '04 WhatsApp Order' }
      ];

      return (
        <div className="rounded-xl border border-borderDark bg-obsidian overflow-hidden shadow-2xl flex flex-col">
          {/* Top Bar */}
          <div className="px-3.5 py-2.5 bg-[#111111] border-b border-borderDark flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <div className="flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-[#2A2A2A]"></span>
                <span className="w-2.5 h-2.5 rounded-full bg-[#2A2A2A]"></span>
                <span className="w-2.5 h-2.5 rounded-full bg-crimson"></span>
              </div>
              <span className="font-mono text-[11px] text-silver bg-obsidian border border-borderDark px-2.5 py-0.5 rounded">
                madhuramhoney.in
              </span>
            </div>

            <button
              onClick={() => {
                const nextPlay = !honeyState.autoPlay;
                setHoneyState(p => ({ ...p, autoPlay: nextPlay }));
                notify(nextPlay ? 'Madhuram Honey Auto-Demo Resumed' : 'Auto-Demo Paused — Adjust bottle quantity or test checkout steps');
              }}
              className={`font-mono text-[10px] tracking-wider uppercase px-2.5 py-1 rounded border transition-colors cursor-pointer flex items-center gap-1.5 ${honeyState.autoPlay
                ? 'border-crimson bg-crimson/15 text-crispWhite'
                : 'border-borderDark bg-obsidian text-silver hover:border-crispWhite'
                }`}
            >
              <span className={`w-1.5 h-1.5 rounded-full ${honeyState.autoPlay ? 'bg-crimson animate-ping' : 'bg-silver'}`}></span>
              <span>{honeyState.autoPlay ? 'AUTO-DEMO: ON • PAUSE' : 'PAUSED • RESUME DEMO'}</span>
            </button>
          </div>

          {/* Progress Bar */}
          <div className="w-full h-[2px] bg-[#161616] overflow-hidden">
            <div className="h-full bg-crimson transition-all duration-500" style={{ width: `${progressPercent}%` }}></div>
          </div>

          {/* 4-Step Switcher Bar */}
          <div className="px-3 py-2 bg-[#0C0C0C] border-b border-borderDark flex items-center gap-1.5 overflow-x-auto">
            {honeyStepsMeta.map(s => (
              <button
                key={s.num}
                onClick={() => setHoneyState(p => ({ ...p, step: s.num, autoPlay: false }))}
                className={`shrink-0 px-2.5 py-1 rounded font-mono text-[10px] transition-all cursor-pointer ${honeyState.step === s.num
                  ? 'bg-crimson text-crispWhite font-semibold'
                  : 'bg-[#111111] text-mutedSilver hover:text-silver border border-borderDark'
                  }`}
              >
                {s.label}
              </button>
            ))}
          </div>

          {/* Active Viewport */}
          <div className="p-3.5 md:p-5 bg-obsidian h-[340px] md:h-auto md:min-h-[300px] overflow-y-auto md:overflow-visible flex flex-col justify-start md:justify-center">
            {honeyState.step === 1 && (
              <div className="animate-step font-mono space-y-3">
                <div className="flex items-center justify-between border-b border-borderDark pb-2">
                  <div>
                    <div className="text-[10px] text-crimson uppercase">D2C PRODUCT SHOWCASE // POLLACHI, TN</div>
                    <div className="font-sans font-bold text-sm text-crispWhite">Bottled With Care — Raw Multifloral Honey</div>
                  </div>
                  <span className="px-2 py-0.5 rounded bg-[#111111] border border-borderDark text-[10px] text-silver">4.9 ★ (500+)</span>
                </div>

                <div className="grid grid-cols-12 gap-3 items-center p-3 rounded-xl border border-borderDark bg-[#111111]">
                  <div className="col-span-12 sm:col-span-5 relative h-28 rounded-lg overflow-hidden border border-borderDark bg-gradient-to-br from-amber-900 via-yellow-950 to-black flex items-center justify-center">
                    <span className="font-mono text-[9px] text-amber-300 font-bold text-center px-1">750ML RAW HONEY</span>
                    <img
                      src="https://images.pexels.com/photos/33260/honey-sweet-syrup-organic.jpg?auto=compress&cs=tinysrgb&w=600"
                      onError={(e) => { e.currentTarget.style.display = 'none'; }}
                      alt="Madhuram Honey 750ml Glass Jar & Honeycomb"
                      className="absolute inset-0 w-full h-full object-cover"
                    />
                    <span className="absolute top-1.5 left-1.5 px-1.5 py-0.5 rounded bg-black/80 text-[8px] text-crispWhite font-bold">
                      100% RAW
                    </span>
                  </div>

                  <div className="col-span-12 sm:col-span-7 space-y-2">
                    <div className="font-sans font-bold text-xs text-crispWhite leading-snug">
                      Unheated, Unadulterated Forest Honey in Sterilized 750ml Glass Jars
                    </div>
                    <div className="flex flex-wrap gap-1 text-[9px] text-silver">
                      <span className="px-1.5 py-0.5 rounded bg-obsidian border border-borderDark">✓ No Added Sugar</span>
                      <span className="px-1.5 py-0.5 rounded bg-obsidian border border-borderDark">✓ Ethically Sourced</span>
                    </div>
                    <div className="pt-1 flex items-center justify-between">
                      <span className="text-xs font-bold text-crispWhite">₹650 <span className="text-[9px] text-mutedSilver font-normal">/ 750ml</span></span>
                      <button onClick={() => setHoneyState(p => ({ ...p, step: 2, autoPlay: false }))} className="px-2.5 py-1 rounded bg-crimson text-crispWhite text-[9px] font-semibold uppercase cursor-pointer">
                        Order Now →
                      </button>
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-3 sm:grid-cols-5 gap-1.5 text-center text-[9px]">
                  <div className="p-1.5 rounded bg-[#111111] border border-borderDark">
                    <div className="text-crimson font-bold">01</div>
                    <div className="text-crispWhite mt-0.5 truncate">Sourcing</div>
                  </div>
                  <div className="p-1.5 rounded bg-[#111111] border border-borderDark">
                    <div className="text-crimson font-bold">02</div>
                    <div className="text-crispWhite mt-0.5 truncate">Process</div>
                  </div>
                  <div className="p-1.5 rounded bg-[#111111] border border-borderDark">
                    <div className="text-crimson font-bold">03</div>
                    <div className="text-crispWhite mt-0.5 truncate">Quality</div>
                  </div>
                  <div className="p-1.5 rounded bg-[#111111] border border-borderDark">
                    <div className="text-crimson font-bold">04</div>
                    <div className="text-crispWhite mt-0.5 truncate">Glass Jar</div>
                  </div>
                  <div className="p-1.5 rounded bg-[#111111] border border-crimson/60">
                    <div className="text-crimson font-bold">05</div>
                    <div className="text-crispWhite mt-0.5 truncate">Doorstep</div>
                  </div>
                </div>
              </div>
            )}

            {honeyState.step === 2 && (
              <div className="animate-step font-mono space-y-3">
                <div className="flex items-center justify-between border-b border-borderDark pb-2">
                  <div>
                    <div className="text-[10px] text-crimson uppercase">OUR HONEY // 750ML GLASS CONTAINER</div>
                    <div className="font-sans font-bold text-sm text-crispWhite">Madhuram Honey — ₹650 (Inclusive of All Taxes)</div>
                  </div>
                  <span className="px-2 py-0.5 rounded bg-crimson/20 text-crimson text-[10px] font-bold">100% RAW</span>
                </div>

                <div className="p-3 rounded-xl border border-borderDark bg-[#111111] grid grid-cols-12 gap-3 items-center">
                  <div className="col-span-12 sm:col-span-4 relative h-24 rounded-lg overflow-hidden border border-borderDark bg-gradient-to-br from-amber-900 via-yellow-950 to-black flex items-center justify-center">
                    <span className="font-mono text-[9px] text-amber-300 font-bold">750ML JAR</span>
                    <img
                      src="https://images.pexels.com/photos/33260/honey-sweet-syrup-organic.jpg?auto=compress&cs=tinysrgb&w=500"
                      onError={(e) => { e.currentTarget.style.display = 'none'; }}
                      alt="Madhuram Honey 750ml Bottle"
                      className="absolute inset-0 w-full h-full object-cover"
                    />
                  </div>

                  <div className="col-span-12 sm:col-span-8 flex flex-wrap items-center justify-between gap-2">
                    <div>
                      <div className="text-[9px] text-mutedSilver">750 ML STERILIZED GLASS</div>
                      <div className="text-xs text-silver mt-0.5">₹650 × <span className="text-crispWhite font-bold">{honeyState.qty} Bottles</span></div>
                      <div className="text-lg font-bold text-crispWhite mt-1">Total: <span className="text-crimson">₹{formattedTotal}</span></div>
                    </div>

                    <div className="flex items-center gap-2 bg-obsidian p-1.5 rounded-lg border border-borderDark">
                      <button onClick={() => updateHoneyQty(-1)} className="w-7 h-7 rounded border border-borderDark hover:border-crimson text-crispWhite font-bold cursor-pointer">-</button>
                      <span className="text-sm font-bold text-crispWhite w-5 text-center">{honeyState.qty}</span>
                      <button onClick={() => updateHoneyQty(1)} className="w-7 h-7 rounded border border-borderDark hover:border-crimson text-crispWhite font-bold cursor-pointer">+</button>
                    </div>
                  </div>
                </div>

                <div className="flex items-center justify-between text-[10px]">
                  <span className="text-mutedSilver">✓ COD / UPI &nbsp;•&nbsp; ✓ Safe Glass Packing</span>
                  <button onClick={() => setHoneyState(p => ({ ...p, step: 3, autoPlay: false }))} className="px-3.5 py-2 rounded bg-crimson hover:bg-[#b51110] text-crispWhite font-semibold uppercase cursor-pointer">
                    Place Order (₹{formattedTotal}) →
                  </button>
                </div>
              </div>
            )}

            {honeyState.step === 3 && (
              <div className="animate-step font-mono space-y-3">
                <div className="flex items-center justify-between border-b border-borderDark pb-2">
                  <div>
                    <div className="text-[10px] text-crimson uppercase">ORDER YOUR HONEY // CHECKOUT MODAL</div>
                    <div className="font-sans font-bold text-sm text-crispWhite">Complete Your Delivery Details</div>
                  </div>
                  <span className="text-[10px] text-silver">750ML × {honeyState.qty}</span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-[10px]">
                  <div className="p-2 rounded bg-[#111111] border border-borderDark">
                    <span className="text-mutedSilver block text-[9px]">FULL NAME *</span>
                    <span className="text-crispWhite font-semibold">{honeyState.customerName}</span>
                  </div>
                  <div className="p-2 rounded bg-[#111111] border border-borderDark">
                    <span className="text-mutedSilver block text-[9px]">PHONE NUMBER *</span>
                    <span className="text-crispWhite font-semibold">{honeyState.phone}</span>
                  </div>
                  <div className="p-2 rounded bg-[#111111] border border-borderDark">
                    <span className="text-mutedSilver block text-[9px]">STATE &amp; DISTRICT *</span>
                    <span className="text-silver font-semibold">{honeyState.stateName} • {honeyState.district}</span>
                  </div>
                  <div className="p-2 rounded bg-[#111111] border border-borderDark">
                    <span className="text-mutedSilver block text-[9px]">LOCALITY &amp; PINCODE *</span>
                    <span className="text-silver font-semibold">{honeyState.area} ({honeyState.pincode})</span>
                  </div>
                </div>

                <div className="p-2.5 rounded-lg bg-[#161111] border border-crimson/60 flex items-center justify-between text-xs">
                  <span className="text-silver">ORDER SUMMARY ({honeyState.qty} × 750ml)</span>
                  <span className="font-bold text-crispWhite">₹{formattedTotal}</span>
                </div>

                <button onClick={() => setHoneyState(p => ({ ...p, step: 4, autoPlay: false }))} className="w-full py-2 px-4 rounded-lg bg-crimson hover:bg-[#b51110] text-crispWhite text-[11px] font-semibold uppercase tracking-wider cursor-pointer transition-colors">
                  Continue to WhatsApp Checkout →
                </button>
              </div>
            )}

            {honeyState.step === 4 && (
              <div className="animate-step font-mono space-y-3">
                <div className="flex items-center justify-between border-b border-borderDark pb-2">
                  <div>
                    <div className="text-[10px] text-emerald-400 uppercase">WHATSAPP BRIDGE // ORDER READY</div>
                    <div className="font-sans font-bold text-sm text-crispWhite">Pre-Filled Order Payload Sent to Store</div>
                  </div>
                  <span className="px-2 py-0.5 rounded bg-emerald-500/20 border border-emerald-500/40 text-emerald-300 text-[10px] font-bold">DISPATCHED ✓</span>
                </div>

                <div className="p-3 rounded-lg border border-emerald-700/50 bg-[#0D1511] text-[10px] space-y-1.5 leading-relaxed">
                  <div className="text-emerald-400 font-bold">📲 WHATSAPP CHAT: +91 93849 78114</div>
                  <div className="text-crispWhite">"Madhuram Honey — New Order! Hello Madhuram Honey! I would like to place an order."</div>
                  <div className="text-silver">• <strong>Product:</strong> Madhuram Honey (750 ml) &nbsp;|&nbsp; <strong>Qty:</strong> {honeyState.qty} &nbsp;|&nbsp; <strong>Total:</strong> ₹{formattedTotal}</div>
                  <div className="text-mutedSilver">• <strong>Customer:</strong> {honeyState.customerName} ({honeyState.phone}) — {honeyState.area}, {honeyState.district}, {honeyState.stateName} - {honeyState.pincode}</div>
                </div>

                <div className="flex items-center justify-between pt-1">
                  <span className="text-[10px] text-mutedSilver">Zero payment gateway friction for D2C orders</span>
                  <button onClick={() => setHoneyState(p => ({ ...p, step: 1, autoPlay: false }))} className="px-3 py-1.5 rounded bg-crimson text-crispWhite text-[10px] font-semibold uppercase cursor-pointer">
                    ↺ Replay Storefront Flow
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      );
    }

    if (normId === 'abc') {
      const isFake = abcState.tampered;
      const progressPercent = Math.round((abcState.step / 4) * 100);
      const abcStepsMeta = [
        { num: 1, label: '01 Scan QR' },
        { num: 2, label: '02 Blockchain Page' },
        { num: 3, label: '03 PDF & OCR' },
        { num: 4, label: '04 Tamper Heatmap' }
      ];

      return (
        <div className="rounded-xl border border-borderDark bg-obsidian overflow-hidden shadow-2xl flex flex-col">
          {/* Top Bar */}
          <div className="px-3.5 py-2.5 bg-[#111111] border-b border-borderDark flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <div className="flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-[#2A2A2A]"></span>
                <span className="w-2.5 h-2.5 rounded-full bg-[#2A2A2A]"></span>
                <span className="w-2.5 h-2.5 rounded-full bg-crimson"></span>
              </div>
              <span className="font-mono text-[11px] text-silver bg-obsidian border border-borderDark px-2.5 py-0.5 rounded">
                abc-verify.onrender.com
              </span>
            </div>

            <button
              onClick={() => {
                const nextPlay = !abcState.autoPlay;
                setAbcState(p => ({ ...p, autoPlay: nextPlay }));
                notify(nextPlay ? 'ABC Verification Auto-Demo Resumed' : 'Auto-Demo Paused — Click any step or toggle Original vs Fake PDF');
              }}
              className={`font-mono text-[10px] tracking-wider uppercase px-2.5 py-1 rounded border transition-colors cursor-pointer flex items-center gap-1.5 ${abcState.autoPlay
                ? 'border-crimson bg-crimson/15 text-crispWhite'
                : 'border-borderDark bg-obsidian text-silver hover:border-crispWhite'
                }`}
            >
              <span className={`w-1.5 h-1.5 rounded-full ${abcState.autoPlay ? 'bg-crimson animate-ping' : 'bg-silver'}`}></span>
              <span>{abcState.autoPlay ? 'AUTO-AUDIT: ON • PAUSE' : 'PAUSED • RESUME AUDIT'}</span>
            </button>
          </div>

          {/* Progress Bar */}
          <div className="w-full h-[2px] bg-[#161616] overflow-hidden">
            <div className="h-full bg-crimson transition-all duration-500" style={{ width: `${progressPercent}%` }}></div>
          </div>

          {/* 4-Step Switcher Bar */}
          <div className="px-3 py-2 bg-[#0C0C0C] border-b border-borderDark flex items-center gap-1.5 overflow-x-auto">
            {abcStepsMeta.map(s => (
              <button
                key={s.num}
                onClick={() => setAbcState(p => ({ ...p, step: s.num, autoPlay: false }))}
                className={`shrink-0 px-2.5 py-1 rounded font-mono text-[10px] transition-all cursor-pointer ${abcState.step === s.num
                  ? 'bg-crimson text-crispWhite font-semibold'
                  : 'bg-[#111111] text-mutedSilver hover:text-silver border border-borderDark'
                  }`}
              >
                {s.label}
              </button>
            ))}
          </div>

          {/* Active Viewport */}
          <div className="p-3.5 md:p-5 bg-obsidian h-[340px] md:h-auto md:min-h-[300px] overflow-y-auto md:overflow-visible flex flex-col justify-start md:justify-center">
            {abcState.step === 1 && (
              <div className="animate-step font-mono space-y-3">
                <div className="flex items-center justify-between border-b border-borderDark pb-2">
                  <div>
                    <div className="text-[10px] text-crimson uppercase">CREDENTIAL QR SCANNER // STEP 01</div>
                    <div className="font-sans font-bold text-sm text-crispWhite">Camera Focuses &amp; Zooms Into Certificate QR Code</div>
                  </div>
                  <span className="px-2 py-0.5 rounded bg-crimson/20 text-crimson text-[10px] font-bold animate-pulse">ZOOMING QR...</span>
                </div>

                <div className="relative overflow-hidden rounded-xl border border-borderDark bg-[#0D0D0D] p-3.5 h-[185px] flex items-center justify-center">
                  {/* Viewfinder Corner Reticles */}
                  <div className="pointer-events-none absolute inset-2.5 z-20 flex flex-col justify-between">
                    <div className="flex justify-between">
                      <span className="w-3.5 h-3.5 border-t-2 border-l-2 border-crimson"></span>
                      <span className="w-3.5 h-3.5 border-t-2 border-r-2 border-crimson"></span>
                    </div>
                    <div className="flex justify-between">
                      <span className="w-3.5 h-3.5 border-b-2 border-l-2 border-crimson"></span>
                      <span className="w-3.5 h-3.5 border-b-2 border-r-2 border-crimson"></span>
                    </div>
                  </div>

                  {/* Zooming Certificate Document */}
                  <div className="animate-qr-zoom w-full max-w-md rounded-lg border border-[#2C2C2C] bg-[#131313] p-3.5 shadow-2xl grid grid-cols-12 gap-3 items-end">
                    <div className="col-span-7 space-y-1 text-[10px]">
                      <div className="text-[8px] text-mutedSilver tracking-widest uppercase">OFFICIAL ACADEMIC TRANSCRIPT</div>
                      <div className="font-sans font-bold text-xs text-crispWhite">B.Tech Information Technology</div>
                      <div className="text-silver text-[9px]">Ponjesly College of Engineering</div>
                      <div className="pt-1.5 border-t border-borderDark/70 text-[9px] text-mutedSilver">
                        Awarded to <span className="text-crispWhite font-semibold">SUTHAN KISHORE</span>
                      </div>
                    </div>

                    {/* Embedded QR Code Target with Active Laser Sweep */}
                    <div className="col-span-5 relative overflow-hidden p-2.5 rounded-lg border-2 border-crimson bg-obsidian flex flex-col items-center justify-center shadow-[0_0_20px_rgba(212,21,20,0.3)]">
                      <div className="laser-sweep absolute left-0 right-0 h-[2px] bg-crimson shadow-[0_0_12px_#D41514]"></div>
                      <svg className="w-14 h-14 text-crispWhite" viewBox="0 0 36 36" fill="currentColor">
                        <path d="M2 2h10v10H2V2zm2 2v6h6V4H4zm2 2h2v2H6V6zm18-4h10v10H24V2zm2 2v6h6V4h-6zm2 2h2v2h-2V6zM2 24h10v10H2V24zm2 2v6h6v-6H4zm2 2h2v2H6v-2zm10-24h4v4h-4V4zm0 8h4v6h-4v-6zm-6 4h4v4h-4v-4zm12 0h6v4h-6v-4zm-6 6h4v6h-4v-6zm6 4h4v6h-4v-6zm6-4h4v10h-4V22zm-12 8h6v4h-6v-4z" />
                      </svg>
                      <span className="text-[7px] text-crimson font-bold mt-1 tracking-widest">QR LOCKED ✓</span>
                    </div>
                  </div>
                </div>

                <div className="flex items-center justify-between pt-1">
                  <span className="text-[10px] text-mutedSilver">Decoded QR URL → Loading Blockchain Verification Page...</span>
                  <button onClick={() => setAbcState(p => ({ ...p, step: 2, autoPlay: false }))} className="px-3.5 py-1.5 rounded bg-crimson text-crispWhite text-[10px] font-semibold uppercase cursor-pointer">
                    Open Verification Page →
                  </button>
                </div>
              </div>
            )}

            {abcState.step === 2 && (
              <div className="animate-step font-mono space-y-3">
                <div className="flex items-center justify-between border-b border-borderDark pb-2">
                  <div>
                    <div className="text-[10px] text-emerald-400 uppercase">BLOCKCHAIN LEDGER VERIFIED // STEP 02</div>
                    <div className="font-sans font-bold text-sm text-crispWhite">On-Chain Credential Record</div>
                  </div>
                  <span className="px-2 py-0.5 rounded bg-emerald-500/20 border border-emerald-500/50 text-emerald-300 text-[10px] font-bold">VERIFIED ✓</span>
                </div>

                <div className="p-3 rounded-lg border border-emerald-700/50 bg-[#0D1511] grid grid-cols-1 sm:grid-cols-2 gap-2 text-[10px]">
                  <div>
                    <span className="text-mutedSilver block text-[9px]">CANDIDATE NAME</span>
                    <span className="text-crispWhite font-bold">SUTHAN KISHORE</span>
                  </div>
                  <div>
                    <span className="text-mutedSilver block text-[9px]">ISSUED BY</span>
                    <span className="text-crispWhite font-semibold">Ponjesly College of Engg</span>
                  </div>
                  <div>
                    <span className="text-mutedSilver block text-[9px]">IPFS CID NUMBER</span>
                    <span className="text-emerald-300 truncate block">QmXoypizjW3WknFiJnKLw...6uco</span>
                  </div>
                  <div>
                    <span className="text-mutedSilver block text-[9px]">SHA-256 HASH</span>
                    <span className="text-emerald-300 truncate block">0x9F84C2B108E71B40...1288C</span>
                  </div>
                </div>

                <div className="p-3 rounded-lg border border-dashed border-crimson/70 bg-[#140E0E] flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <div className="text-[10px] text-crimson font-bold uppercase">+ ADDITIONAL AI INTEGRITY CHECK</div>
                    <div className="text-[10px] text-silver mt-0.5">Upload candidate PDF to run EasyOCR &amp; Pixel Tamper Heatmap</div>
                  </div>
                  <button onClick={() => setAbcState(p => ({ ...p, step: 3, autoPlay: false }))} className="px-3 py-1.5 rounded bg-crimson hover:bg-[#b51110] text-crispWhite text-[10px] font-semibold uppercase cursor-pointer">
                    📄 Upload PDF &amp; Run AI →
                  </button>
                </div>
              </div>
            )}

            {abcState.step === 3 && (
              <div className="animate-step font-mono space-y-3">
                <div className="flex items-center justify-between border-b border-borderDark pb-2">
                  <div>
                    <div className="text-[10px] text-crimson uppercase">AI OCR FORENSIC SCAN // STEP 03</div>
                    <div className="font-sans font-bold text-sm text-crispWhite">EasyOCR Text Extraction vs Blockchain Record</div>
                  </div>
                  <span className="px-2 py-0.5 rounded bg-[#111111] border border-borderDark text-[10px] text-silver">EASYOCR + OPENCV</span>
                </div>

                <div className="relative rounded-lg border border-crimson/70 bg-[#111111] p-3 overflow-hidden space-y-2.5 text-[10px]">
                  <div className="laser-sweep absolute left-0 right-0 h-[2px] bg-crimson shadow-[0_0_12px_#D41514]"></div>
                  <div className="flex items-center justify-between text-mutedSilver">
                    <span>UPLOADED FILE: <strong className="text-crispWhite">Uploaded_Certificate.pdf</strong></span>
                    <span className="text-crimson font-bold">COMPARING TEXT...</span>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-1.5 border-t border-borderDark">
                    <div className="p-2 rounded bg-obsidian border border-emerald-700/50">
                      <div className="text-[9px] text-emerald-400">ORIGINAL (BLOCKCHAIN)</div>
                      <div className="text-crispWhite font-semibold mt-0.5">Name: SUTHAN KISHORE</div>
                      <div className="text-silver text-[9px] mt-0.5">Reg: 961822205041 • CGPA: 8.42</div>
                    </div>
                    <div className={`p-2 rounded bg-obsidian border ${isFake ? 'border-crimson' : 'border-emerald-700/50'}`}>
                      <div className={`text-[9px] ${isFake ? 'text-crimson font-bold' : 'text-emerald-400'}`}>UPLOADED PDF (OCR READ)</div>
                      <div className="text-crispWhite font-semibold mt-0.5">
                        Name: {isFake ? <span className="text-crimson underline">ARJUN V. MENON</span> : 'SUTHAN KISHORE'}
                      </div>
                      <div className="text-silver text-[9px] mt-0.5">Reg: 961822205041 • CGPA: 8.42</div>
                    </div>
                  </div>
                </div>

                <div className="flex justify-end">
                  <button onClick={() => setAbcState(p => ({ ...p, step: 4, autoPlay: false }))} className="px-3.5 py-1.5 rounded bg-crimson text-crispWhite text-[10px] font-semibold uppercase cursor-pointer">
                    View Certificate Tamper Heatmap →
                  </button>
                </div>
              </div>
            )}

            {abcState.step === 4 && (
              <div className="animate-step font-mono space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-borderDark pb-2">
                  <div>
                    <div className="text-[10px] text-crimson uppercase">AI TAMPER HEATMAP // STEP 04</div>
                    <div className="font-sans font-bold text-sm text-crispWhite">Green Verified Certificate vs Red Forged Zone</div>
                  </div>
                  <button
                    onClick={toggleAbcTamperMode}
                    className={`px-2.5 py-1 rounded border text-[10px] font-bold uppercase cursor-pointer transition-colors ${isFake
                      ? 'border-crimson bg-crimson/20 text-crispWhite hover:bg-crimson'
                      : 'border-emerald-500 bg-emerald-500/15 text-emerald-300 hover:bg-emerald-600 hover:text-white'
                      }`}
                  >
                    {isFake ? 'Mode: FAKE NAME PDF (Test Original)' : 'Mode: ORIGINAL PDF (Test Fake Name)'}
                  </button>
                </div>

                <div className="rounded-lg border-2 border-emerald-500/70 bg-[#0C1611] p-3 space-y-2 relative">
                  <div className="p-2 rounded border border-emerald-500/50 bg-emerald-500/15 flex items-center justify-between text-[10px]">
                    <span className="text-emerald-200 font-semibold">PONJESLY COLLEGE OF ENGINEERING • B.TECH IT</span>
                    <span className="text-[8px] px-1.5 py-0.5 rounded bg-emerald-500/20 text-emerald-300 font-bold">GREEN: UNTOUCHED ✓</span>
                  </div>

                  <div className={`p-2.5 rounded border-2 transition-all ${isFake ? 'border-crimson bg-crimson/25 shadow-[0_0_16px_rgba(212,21,20,0.45)]' : 'border-emerald-500/60 bg-emerald-500/15'
                    } flex flex-wrap items-center justify-between gap-2 text-[11px]`}>
                    <div>
                      <span className="text-crispWhite">
                        CANDIDATE NAME: <strong>{isFake ? 'ARJUN V. MENON' : 'SUTHAN KISHORE'}</strong>
                      </span>
                      {isFake && <div className="text-[9px] text-crimson font-bold mt-0.5">✕ TAMPER HEATMAP ALERT: NAME ALTERED (ORIGINAL: SUTHAN KISHORE)</div>}
                    </div>
                    <span className={`px-2 py-0.5 rounded text-[9px] font-bold ${isFake ? 'bg-crimson text-crispWhite' : 'bg-emerald-500 text-obsidian'
                      }`}>
                      {isFake ? 'RED HEATMAP: FAKE ✕' : 'GREEN: VERIFIED ✓'}
                    </span>
                  </div>

                  <div className="p-2 rounded border border-emerald-500/50 bg-emerald-500/15 flex items-center justify-between text-[10px]">
                    <span className="text-emerald-200">REG: 961822205041 • CGPA: 8.42 • REGISTRAR SEAL</span>
                    <span className="text-[8px] px-1.5 py-0.5 rounded bg-emerald-500/20 text-emerald-300 font-bold">GREEN: UNTOUCHED ✓</span>
                  </div>
                </div>

                <div className="flex items-center justify-between pt-0.5">
                  <span className={`text-[10px] ${isFake ? 'text-crimson font-bold' : 'text-emerald-400 font-bold'}`}>
                    {isFake ? 'VERDICT: FAKE PDF — NAME TAMPERING ISOLATED' : 'VERDICT: 100% AUTHENTIC CREDENTIAL'}
                  </span>
                  <button onClick={() => setAbcState(p => ({ ...p, step: 1, autoPlay: false }))} className="px-3 py-1 rounded bg-crimson text-crispWhite text-[10px] font-semibold uppercase cursor-pointer">
                    ↺ Replay QR → AI Flow
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      );
    }

    if (normId === 'sidx') {
      const progressPercent = Math.round((sidxState.step / 4) * 100);
      const sidxStepsMeta = [
        { num: 1, label: '01 Hero & Stats' },
        { num: 2, label: '02 Global Clocks' },
        { num: 3, label: '03 Showreel' },
        { num: 4, label: '04 Get Quote' }
      ];
      const filteredReels = sidxState.reelFilter === 'ALL'
        ? sidxReelsData
        : sidxReelsData.filter(r => r.cat === sidxState.reelFilter);
      const activeReel = sidxReelsData.find(r => r.id === sidxState.activeReelId) || sidxReelsData[0];

      return (
        <div className="rounded-xl border border-borderDark bg-obsidian overflow-hidden shadow-2xl flex flex-col">
          {/* Top Bar */}
          <div className="px-3.5 py-2.5 bg-[#111111] border-b border-borderDark flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <div className="flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-[#2A2A2A]"></span>
                <span className="w-2.5 h-2.5 rounded-full bg-[#2A2A2A]"></span>
                <span className="w-2.5 h-2.5 rounded-full bg-crimson"></span>
              </div>
              <span className="font-mono text-[11px] text-silver bg-obsidian border border-borderDark px-2.5 py-0.5 rounded">
                sidxedithouse.vercel.app
              </span>
            </div>

            <button
              onClick={() => {
                const nextPlay = !sidxState.autoPlay;
                setSidxState(p => ({ ...p, autoPlay: nextPlay }));
                notify(nextPlay ? 'Sidx Portfolio Auto-Demo Resumed' : 'Auto-Demo Paused — Click any step or reel filter to interact');
              }}
              className={`font-mono text-[10px] tracking-wider uppercase px-2.5 py-1 rounded border transition-colors cursor-pointer flex items-center gap-1.5 ${sidxState.autoPlay
                ? 'border-crimson bg-crimson/15 text-crispWhite'
                : 'border-borderDark bg-obsidian text-silver hover:border-crispWhite'
                }`}
            >
              <span className={`w-1.5 h-1.5 rounded-full ${sidxState.autoPlay ? 'bg-crimson animate-ping' : 'bg-silver'}`}></span>
              <span>{sidxState.autoPlay ? 'AUTO-DEMO: ON • PAUSE' : 'PAUSED • RESUME DEMO'}</span>
            </button>
          </div>

          {/* Progress Bar */}
          <div className="w-full h-[2px] bg-[#161616] overflow-hidden">
            <div className="h-full bg-crimson transition-all duration-500" style={{ width: `${progressPercent}%` }}></div>
          </div>

          {/* 4-Step Switcher Bar */}
          <div className="px-3 py-2 bg-[#0C0C0C] border-b border-borderDark flex items-center gap-1.5 overflow-x-auto">
            {sidxStepsMeta.map(s => (
              <button
                key={s.num}
                onClick={() => setSidxState(p => ({ ...p, step: s.num, autoPlay: false }))}
                className={`shrink-0 px-2.5 py-1 rounded font-mono text-[10px] transition-all cursor-pointer ${sidxState.step === s.num
                  ? 'bg-crimson text-crispWhite font-semibold'
                  : 'bg-[#111111] text-mutedSilver hover:text-silver border border-borderDark'
                  }`}
              >
                {s.label}
              </button>
            ))}
          </div>

          {/* Active Viewport */}
          <div className="p-3.5 md:p-5 bg-obsidian h-[340px] md:h-auto md:min-h-[300px] overflow-y-auto md:overflow-visible flex flex-col justify-start md:justify-center">
            {sidxState.step === 1 && (
              <div className="animate-step font-mono space-y-3">
                <div className="flex items-center justify-between border-b border-borderDark pb-2">
                  <div>
                    <div className="text-[10px] text-crimson uppercase">VIDEO EDITOR • VISUAL STORYTELLER</div>
                    <div className="font-sans font-bold text-sm text-crispWhite">SITHARTH.VN — Crafting Visual Stories That Inspire</div>
                  </div>
                  <span className="px-2 py-0.5 rounded bg-[#111111] border border-borderDark text-[10px] text-silver">@sidx.edithouse</span>
                </div>

                <div className="p-3 rounded-xl border border-borderDark bg-[#111111] space-y-2">
                  <div className="font-sans text-xs text-silver leading-relaxed">
                    "I transform raw footage into powerful visual stories that <span className="text-crispWhite font-semibold">connect, engage, and leave a lasting impact</span>."
                  </div>
                  <div className="flex flex-wrap gap-1.5 text-[9px] text-mutedSilver">
                    <span className="px-2 py-0.5 rounded bg-obsidian border border-borderDark">YOUTUBE EDITING</span>
                    <span className="px-2 py-0.5 rounded bg-obsidian border border-borderDark">WEDDING FILMS</span>
                    <span className="px-2 py-0.5 rounded bg-obsidian border border-borderDark">REELS &amp; SHORTS</span>
                  </div>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-center">
                  <div className="p-2.5 rounded-lg border border-borderDark bg-[#111111]">
                    <div className="text-sm font-bold text-crispWhite">4+</div>
                    <div className="text-[8px] text-mutedSilver mt-0.5">YEARS EXP</div>
                  </div>
                  <div className="p-2.5 rounded-lg border border-borderDark bg-[#111111]">
                    <div className="text-sm font-bold text-crispWhite">25+</div>
                    <div className="text-[8px] text-mutedSilver mt-0.5">CLIENTS</div>
                  </div>
                  <div className="p-2.5 rounded-lg border border-crimson bg-[#161111]">
                    <div className="text-sm font-bold text-crimson">350+</div>
                    <div className="text-[8px] text-crispWhite mt-0.5">PROJECTS</div>
                  </div>
                  <div className="p-2.5 rounded-lg border border-borderDark bg-[#111111]">
                    <div className="text-sm font-bold text-crispWhite">100%</div>
                    <div className="text-[8px] text-mutedSilver mt-0.5">PASSION</div>
                  </div>
                </div>
              </div>
            )}

            {sidxState.step === 2 && (
              <div className="animate-step font-mono space-y-3">
                <div className="flex items-center justify-between border-b border-borderDark pb-2">
                  <div>
                    <div className="text-[10px] text-crimson uppercase">GLOBAL COLLABORATION // STEP 02</div>
                    <div className="font-sans font-bold text-sm text-crispWhite">Editing Beyond Borders — International Client Clocks</div>
                  </div>
                  <span className="text-[10px] text-silver">INDIA → GLOBAL</span>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div className="p-3 rounded-xl border border-borderDark bg-[#111111] text-center space-y-1">
                    <div className="text-xs font-bold text-crispWhite">🇺🇸 USA</div>
                    <div className="text-[9px] text-mutedSilver">ET (UTC -5:00)</div>
                    <div className="text-lg font-bold text-crispWhite tracking-wider">05:35 AM</div>
                  </div>
                  <div className="p-3 rounded-xl border border-crimson/60 bg-[#161111] text-center space-y-1">
                    <div className="text-xs font-bold text-crispWhite">🇦🇪 UAE</div>
                    <div className="text-[9px] text-silver">GST (UTC +4:00)</div>
                    <div className="text-lg font-bold text-crimson tracking-wider">02:35 PM</div>
                  </div>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-[9px] text-center">
                  <div className="p-2 rounded bg-[#111111] border border-borderDark">
                    <div className="text-crispWhite font-bold">Pr</div>
                    <div className="text-mutedSilver truncate mt-0.5">Premiere Pro</div>
                  </div>
                  <div className="p-2 rounded bg-[#111111] border border-borderDark">
                    <div className="text-crispWhite font-bold">Ae</div>
                    <div className="text-mutedSilver truncate mt-0.5">After Effects</div>
                  </div>
                  <div className="p-2 rounded bg-[#111111] border border-borderDark">
                    <div className="text-crispWhite font-bold">Dv</div>
                    <div className="text-mutedSilver truncate mt-0.5">DaVinci</div>
                  </div>
                  <div className="p-2 rounded bg-[#111111] border border-borderDark">
                    <div className="text-crispWhite font-bold">Ps</div>
                    <div className="text-mutedSilver truncate mt-0.5">Photoshop</div>
                  </div>
                </div>
              </div>
            )}

            {sidxState.step === 3 && (
              <div className="animate-step font-mono space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-borderDark pb-2">
                  <div>
                    <div className="text-[10px] text-crimson uppercase">SELECTED PROJECTS // SHOWREEL</div>
                    <div className="font-sans font-bold text-sm text-crispWhite">Filterable Video Lightbox Showcase</div>
                  </div>
                  <div className="flex items-center gap-1">
                    {['ALL', 'YOUTUBE', 'REELS', 'WEDDING'].map(cat => (
                      <button
                        key={cat}
                        onClick={() => setSidxState(p => ({ ...p, reelFilter: cat, autoPlay: false }))}
                        className={`px-2 py-0.5 rounded text-[9px] cursor-pointer ${sidxState.reelFilter === cat
                          ? 'bg-crimson text-crispWhite font-bold'
                          : 'bg-[#111111] text-mutedSilver border border-borderDark'
                          }`}
                      >
                        {cat}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                  {filteredReels.map(reel => (
                    <button
                      key={reel.id}
                      onClick={() => {
                        setSidxState(p => ({ ...p, activeReelId: reel.id, autoPlay: false }));
                        notify('Playing Showreel Preview in Lightbox Modal');
                      }}
                      className={`group relative h-24 rounded-lg overflow-hidden border text-left cursor-pointer ${reel.id === activeReel.id ? 'border-crimson ring-1 ring-crimson' : 'border-borderDark'
                        }`}
                    >
                      <img
                        src={reel.img}
                        onError={(e) => { e.currentTarget.src = `https://placehold.co/320x200/111111/CDCBCA?text=${reel.cat}`; }}
                        alt={reel.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent"></div>
                      <div className="absolute inset-0 flex items-center justify-center">
                        <span className="w-6 h-6 rounded-full bg-crimson/90 text-crispWhite flex items-center justify-center text-[10px]">▶</span>
                      </div>
                      <div className="absolute bottom-1.5 left-1.5 right-1.5">
                        <div className="text-[8px] text-crimson font-bold">{reel.cat}</div>
                        <div className="text-[9px] text-crispWhite font-sans font-semibold truncate">{reel.title}</div>
                      </div>
                    </button>
                  ))}
                </div>

                <div className="p-2 rounded-lg bg-[#111111] border border-borderDark flex items-center justify-between text-[10px]">
                  <span className="text-silver">NOW PLAYING: <strong className="text-crispWhite">{activeReel.title}</strong></span>
                  <span className="text-crimson font-semibold">{activeReel.duration}</span>
                </div>
              </div>
            )}

            {sidxState.step === 4 && (
              <div className="animate-step font-mono space-y-3">
                <div className="flex items-center justify-between border-b border-borderDark pb-2">
                  <div>
                    <div className="text-[10px] text-crimson uppercase">GET IN TOUCH // PROJECT INQUIRY</div>
                    <div className="font-sans font-bold text-sm text-crispWhite">Let's Work Together — Direct Quote &amp; WhatsApp</div>
                  </div>
                  <span className="px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-300 text-[10px] font-bold">FAST TURNAROUND</span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-[10px]">
                  <div className="p-2.5 rounded-lg bg-[#111111] border border-borderDark space-y-1">
                    <div className="text-[9px] text-mutedSilver">DIRECT CHANNELS</div>
                    <div className="text-crispWhite font-semibold">📲 WhatsApp: +91 83001 83837</div>
                    <div className="text-silver">📸 Instagram: @sidx.edithouse</div>
                    <div className="text-silver">▶ YouTube: Sitharth VN</div>
                  </div>

                  <div className="p-2.5 rounded-lg bg-[#161111] border border-crimson/60 space-y-1">
                    <div className="text-[9px] text-crimson font-bold">SAMPLE CLIENT BRIEF</div>
                    <div className="text-crispWhite font-semibold">Project: YouTube Travel Documentary</div>
                    <div className="text-silver">Grade: DaVinci Resolve + Sound Design</div>
                  </div>
                </div>

                <div className="flex items-center justify-between pt-1">
                  <span className="text-[10px] text-mutedSilver">Responsive dark UI built for creator lead conversion</span>
                  <button onClick={() => setSidxState(p => ({ ...p, step: 1, autoPlay: false }))} className="px-3 py-1.5 rounded bg-crimson text-crispWhite text-[10px] font-semibold uppercase cursor-pointer">
                    ↺ Replay Sidx Walkthrough
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      );
    }

    if (normId === 'soleva') {
      const progressPercent = Math.round((solevaState.step / 5) * 100);
      const activeProd = solevaState.products.find(p => p.id === solevaState.selectedProductId) || solevaState.products[1];
      const wishlistCount = solevaState.products.filter(p => p.wishlisted).length;
      const subtotal = activeProd.price * solevaState.qty;
      const discount = solevaState.promoApplied ? Math.round(subtotal * 0.1) : 0;
      const finalPayable = subtotal - discount;

      const solevaStepsMeta = [
        { num: 1, label: '01 Shop & Filter' },
        { num: 2, label: '02 Size & PDP' },
        { num: 3, label: '03 Login & Wishlist' },
        { num: 4, label: '04 Bag & Checkout' },
        { num: 5, label: '05 Order Tracker' }
      ];

      const visibleList = solevaState.category === 'ALL'
        ? solevaState.products
        : solevaState.products.filter(p => p.cat === solevaState.category);

      return (
        <div className="rounded-xl border border-borderDark bg-obsidian overflow-hidden shadow-2xl flex flex-col">
          {/* Top Bar */}
          <div className="px-3.5 py-2.5 bg-[#111111] border-b border-borderDark flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <div className="flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-[#2A2A2A]"></span>
                <span className="w-2.5 h-2.5 rounded-full bg-[#2A2A2A]"></span>
                <span className="w-2.5 h-2.5 rounded-full bg-crimson"></span>
              </div>
              <span className="font-mono text-[11px] text-silver bg-obsidian border border-borderDark px-2.5 py-0.5 rounded">
                soleva-listen.netlify.app
              </span>
            </div>

            <button
              onClick={() => {
                const nextPlay = !solevaState.autoPlay;
                setSolevaState(p => ({ ...p, autoPlay: nextPlay }));
                notify(nextPlay ? 'Soleva Storefront Auto-Demo Resumed' : 'Auto-Demo Paused — Click sizes, wishlist hearts, or checkout steps');
              }}
              className={`font-mono text-[10px] tracking-wider uppercase px-2.5 py-1 rounded border transition-colors cursor-pointer flex items-center gap-1.5 ${solevaState.autoPlay
                ? 'border-crimson bg-crimson/15 text-crispWhite'
                : 'border-borderDark bg-obsidian text-silver hover:border-crispWhite'
                }`}
            >
              <span className={`w-1.5 h-1.5 rounded-full ${solevaState.autoPlay ? 'bg-crimson animate-ping' : 'bg-silver'}`}></span>
              <span>{solevaState.autoPlay ? 'AUTO-DEMO: ON • PAUSE' : 'PAUSED • RESUME DEMO'}</span>
            </button>
          </div>

          {/* Progress Bar */}
          <div className="w-full h-[2px] bg-[#161616] overflow-hidden">
            <div className="h-full bg-crimson transition-all duration-500" style={{ width: `${progressPercent}%` }}></div>
          </div>

          {/* 5-Step Switcher Bar */}
          <div className="px-3 py-2 bg-[#0C0C0C] border-b border-borderDark flex items-center gap-1.5 overflow-x-auto">
            {solevaStepsMeta.map(s => (
              <button
                key={s.num}
                onClick={() => setSolevaState(p => ({ ...p, step: s.num, autoPlay: false }))}
                className={`shrink-0 px-2.5 py-1 rounded font-mono text-[10px] transition-all cursor-pointer ${solevaState.step === s.num
                  ? 'bg-crimson text-crispWhite font-semibold'
                  : 'bg-[#111111] text-mutedSilver hover:text-silver border border-borderDark'
                  }`}
              >
                {s.label}
              </button>
            ))}
          </div>

          {/* Active Viewport */}
          <div className="p-3.5 md:p-5 bg-obsidian h-[340px] md:h-auto md:min-h-[300px] overflow-y-auto md:overflow-visible flex flex-col justify-start md:justify-center">
            {solevaState.step === 1 && (
              <div className="animate-step font-mono space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-borderDark pb-2">
                  <div>
                    <div className="text-[10px] text-crimson uppercase">EXPLORE THE COLLECTION // D2C STORE</div>
                    <div className="font-sans font-bold text-sm text-crispWhite">Filter Footwear &amp; Save to Wishlist</div>
                  </div>
                  <div className="flex items-center gap-1">
                    {['ALL', 'SPORTS', 'FORMAL', 'CASUAL'].map(cat => (
                      <button
                        key={cat}
                        onClick={() => setSolevaState(p => ({ ...p, category: cat, autoPlay: false }))}
                        className={`px-2 py-0.5 rounded text-[9px] cursor-pointer ${solevaState.category === cat
                          ? 'bg-crimson text-crispWhite font-bold'
                          : 'bg-[#111111] text-mutedSilver border border-borderDark'
                          }`}
                      >
                        {cat}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                  {visibleList.map(item => (
                    <div key={item.id} className="rounded-lg border border-borderDark bg-[#111111] overflow-hidden flex flex-col justify-between">
                      <div className={`relative h-20 w-full bg-gradient-to-br ${item.fallbackBg} flex items-center justify-center`}>
                        <span className="text-[8px] text-silver/70">{item.cat}</span>
                        <img
                          src={item.img}
                          onError={(e) => { e.currentTarget.style.display = 'none'; }}
                          alt={item.name}
                          className="absolute inset-0 w-full h-full object-cover"
                        />
                        <span className="absolute top-1 left-1 px-1.5 py-0.5 rounded bg-crimson text-crispWhite text-[8px] font-bold">{item.off}</span>
                        <button
                          onClick={() => toggleSolevaWishlist(item.id)}
                          className={`absolute top-1 right-1 w-5 h-5 rounded-full bg-black/80 flex items-center justify-center text-[10px] cursor-pointer ${item.wishlisted ? 'text-crimson' : 'text-silver'
                            }`}
                          title="Toggle Wishlist"
                        >
                          ♥
                        </button>
                      </div>
                      <div className="p-2 space-y-1">
                        <div className="text-[8px] text-mutedSilver truncate">{item.brand}</div>
                        <div className="font-sans font-semibold text-[11px] text-crispWhite truncate">{item.name}</div>
                        <div className="flex items-center justify-between text-[10px]">
                          <span className="text-crispWhite font-bold">₹{item.price.toLocaleString('en-IN')}</span>
                          <span className="text-mutedSilver line-through text-[9px]">₹{item.mrp.toLocaleString('en-IN')}</span>
                        </div>
                        <button
                          onClick={() => setSolevaState(p => ({ ...p, selectedProductId: item.id, step: 2, autoPlay: false }))}
                          className="w-full mt-1 py-1 rounded bg-obsidian hover:bg-crimson border border-borderDark hover:border-crimson text-crispWhite text-[9px] font-semibold uppercase cursor-pointer transition-colors"
                        >
                          View &amp; Order
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {solevaState.step === 2 && (
              <div className="animate-step font-mono space-y-3">
                <div className="flex items-center justify-between border-b border-borderDark pb-2">
                  <div>
                    <div className="text-[10px] text-crimson uppercase">{activeProd.brand} // IN STOCK</div>
                    <div className="font-sans font-bold text-sm text-crispWhite">{activeProd.name} — ₹{activeProd.price.toLocaleString('en-IN')}</div>
                  </div>
                  <span className="text-[10px] text-silver">★ {activeProd.rating}</span>
                </div>

                <div className="grid grid-cols-12 gap-3 items-center p-3 rounded-xl border border-borderDark bg-[#111111]">
                  <div className={`col-span-12 sm:col-span-4 relative h-28 rounded-lg overflow-hidden border border-borderDark bg-gradient-to-br ${activeProd.fallbackBg} flex items-center justify-center`}>
                    <span className="text-[9px] text-silver/70">{activeProd.cat}</span>
                    <img
                      src={activeProd.img}
                      onError={(e) => { e.currentTarget.style.display = 'none'; }}
                      alt={activeProd.name}
                      className="absolute inset-0 w-full h-full object-cover"
                    />
                  </div>

                  <div className="col-span-12 sm:col-span-8 space-y-2.5 text-[10px]">
                    <div>
                      <span className="text-mutedSilver block text-[9px] mb-1">SELECT SIZE (UK / INDIA) *</span>
                      <div className="flex items-center gap-1.5">
                        {[7, 8, 9, 10, 11].map(sz => (
                          <button
                            key={sz}
                            onClick={() => setSolevaState(p => ({ ...p, selectedSize: sz, autoPlay: false }))}
                            className={`w-7 h-7 rounded border font-bold cursor-pointer ${solevaState.selectedSize === sz
                              ? 'border-crimson bg-crimson text-crispWhite'
                              : 'border-borderDark bg-obsidian text-silver hover:border-crispWhite'
                              }`}
                          >
                            {sz}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div className="flex items-center justify-between text-[9px] text-silver">
                      <span>COLOR: <strong className="text-crispWhite">{activeProd.color}</strong></span>
                      <span>✓ Free Delivery &gt; ₹3,000</span>
                    </div>

                    <button
                      onClick={() => {
                        setSolevaState(p => ({ ...p, step: 3, autoPlay: false }));
                        notify(`Added ${activeProd.name} (Size UK ${solevaState.selectedSize}) to Bag!`);
                      }}
                      className="w-full py-2 px-3 rounded bg-crimson hover:bg-[#b51110] text-crispWhite text-[10px] font-semibold uppercase tracking-wider cursor-pointer"
                    >
                      🛍 Add to Shopping Bag (UK {solevaState.selectedSize}) →
                    </button>
                  </div>
                </div>
              </div>
            )}

            {solevaState.step === 3 && (
              <div className="animate-step font-mono space-y-3">
                <div className="flex items-center justify-between border-b border-borderDark pb-2">
                  <div>
                    <div className="text-[10px] text-crimson uppercase">MEMBER ACCOUNT // LOGGED IN</div>
                    <div className="font-sans font-bold text-sm text-crispWhite">Hello, {solevaState.loggedInUser} — Profile, Wishlist &amp; Addresses</div>
                  </div>
                  <span className="px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-300 text-[10px] font-bold">AUTH ACTIVE ✓</span>
                </div>

                <div className="grid grid-cols-12 gap-2.5 text-[10px]">
                  <div className="col-span-12 sm:col-span-5 p-2.5 rounded-lg bg-[#111111] border border-borderDark space-y-1.5">
                    <div className="px-2 py-1 rounded bg-crimson text-crispWhite font-semibold">👤 Profile Info</div>
                    <div className="px-2 py-1 rounded bg-obsidian text-silver">📍 Saved Addresses</div>
                    <div className="px-2 py-1 rounded bg-obsidian text-silver flex justify-between">
                      <span>♥ My Wishlist</span>
                      <span className="text-crimson font-bold">{wishlistCount}</span>
                    </div>
                    <div className="px-2 py-1 rounded bg-obsidian text-silver">📦 My Orders (03)</div>
                  </div>

                  <div className="col-span-12 sm:col-span-7 p-3 rounded-lg bg-[#111111] border border-borderDark space-y-1.5">
                    <div className="text-[9px] text-mutedSilver">VERIFIED CUSTOMER DETAILS</div>
                    <div className="text-crispWhite font-semibold">Name: {solevaState.loggedInUser}</div>
                    <div className="text-silver">Email: suthan@soleva.com</div>
                    <div className="text-silver">Default Address: No. 42, Marina Heights, Chennai - 600028</div>
                  </div>
                </div>

                <div className="flex justify-end">
                  <button onClick={() => setSolevaState(p => ({ ...p, step: 4, autoPlay: false }))} className="px-3.5 py-1.5 rounded bg-crimson text-crispWhite text-[10px] font-semibold uppercase cursor-pointer">
                    Proceed to Shopping Bag &amp; Checkout →
                  </button>
                </div>
              </div>
            )}

            {solevaState.step === 4 && (
              <div className="animate-step font-mono space-y-3">
                <div className="flex items-center justify-between border-b border-borderDark pb-2">
                  <div>
                    <div className="text-[10px] text-crimson uppercase">EXPRESS CHECKOUT // STEP 04</div>
                    <div className="font-sans font-bold text-sm text-crispWhite">Delivery Address, Promo Code &amp; Payment Mode</div>
                  </div>
                  <button
                    onClick={toggleSolevaPromo}
                    className={`px-2 py-0.5 rounded border text-[9px] font-bold cursor-pointer ${solevaState.promoApplied
                      ? 'border-emerald-500 bg-emerald-500/15 text-emerald-300'
                      : 'border-borderDark bg-[#111111] text-silver'
                      }`}
                  >
                    {solevaState.promoApplied ? 'SOLEVA10 APPLIED (-10%)' : 'APPLY SOLEVA10'}
                  </button>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-[10px]">
                  <div className="p-2.5 rounded-lg bg-[#111111] border border-borderDark space-y-1">
                    <div className="text-[9px] text-mutedSilver">1. DELIVERY &amp; PAYMENT</div>
                    <div className="text-crispWhite font-semibold">{solevaState.loggedInUser} • +91 98765 43210</div>
                    <div className="text-silver">Chennai, Tamil Nadu - 600028</div>
                    <div className="text-crimson font-semibold pt-0.5">● Cash on Delivery / UPI QR</div>
                  </div>

                  <div className="p-2.5 rounded-lg bg-[#161111] border border-crimson/60 space-y-1">
                    <div className="text-[9px] text-silver">2. ORDER SUMMARY</div>
                    <div className="flex justify-between text-silver">
                      <span>{activeProd.name} (UK {solevaState.selectedSize})</span>
                      <span>₹{subtotal.toLocaleString('en-IN')}</span>
                    </div>
                    <div className="flex justify-between text-emerald-400">
                      <span>Promo (SOLEVA10)</span>
                      <span>-₹{discount.toLocaleString('en-IN')}</span>
                    </div>
                    <div className="flex justify-between text-xs font-bold text-crispWhite pt-1 border-t border-borderDark">
                      <span>TOTAL PAYABLE</span>
                      <span className="text-crimson">₹{finalPayable.toLocaleString('en-IN')}</span>
                    </div>
                  </div>
                </div>

                <button
                  onClick={() => {
                    setSolevaState(p => ({ ...p, step: 5, autoPlay: false }));
                    notify('Order #SOLEVA-2026-8793 Placed Successfully!');
                  }}
                  className="w-full py-2 px-4 rounded-lg bg-crimson hover:bg-[#b51110] text-crispWhite text-[11px] font-semibold uppercase tracking-wider cursor-pointer transition-colors"
                >
                  ✓ Place Order Now (₹{finalPayable.toLocaleString('en-IN')})
                </button>
              </div>
            )}

            {solevaState.step === 5 && (
              <div className="animate-step font-mono space-y-3">
                <div className="flex items-center justify-between border-b border-borderDark pb-2">
                  <div>
                    <div className="text-[10px] text-emerald-400 uppercase">ORDER CONFIRMED // #SOLEVA-2026-8793</div>
                    <div className="font-sans font-bold text-sm text-crispWhite">Order History &amp; 4-Stage Live Shipment Tracker</div>
                  </div>
                  <span className="px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-300 text-[10px] font-bold">CONFIRMED ✓</span>
                </div>

                <div className="p-3 rounded-xl border border-borderDark bg-[#111111] space-y-3">
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-1.5 text-center text-[9px]">
                    <div className="p-2 rounded bg-crimson text-crispWhite font-bold">1. Confirmed ✓</div>
                    <div className="p-2 rounded bg-obsidian border border-borderDark text-silver">2. Packed</div>
                    <div className="p-2 rounded bg-obsidian border border-borderDark text-mutedSilver">3. Shipped</div>
                    <div className="p-2 rounded bg-obsidian border border-borderDark text-mutedSilver">4. Delivered</div>
                  </div>

                  <div className="flex items-center justify-between text-[10px] pt-1 border-t border-borderDark">
                    <div>
                      <div className="text-crispWhite font-semibold">{activeProd.name} • UK {solevaState.selectedSize}</div>
                      <div className="text-mutedSilver text-[9px]">Delivered to {solevaState.loggedInUser} • Chennai 600028</div>
                    </div>
                    <div className="text-right">
                      <div className="text-crispWhite font-bold">₹{finalPayable.toLocaleString('en-IN')}</div>
                      <div className="text-[9px] text-emerald-400">FREE SHIPPING</div>
                    </div>
                  </div>
                </div>

                <div className="flex items-center justify-between pt-0.5">
                  <span className="text-[10px] text-mutedSilver">Complete Flipkart-style D2C shopping flow</span>
                  <button onClick={() => setSolevaState(p => ({ ...p, step: 1, autoPlay: false }))} className="px-3 py-1 rounded bg-crimson text-crispWhite text-[10px] font-semibold uppercase cursor-pointer">
                    ↺ Replay Soleva Storefront
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      );
    }

    if (normId === 'aquapure') {
      const goToSlide = (idx) => {
        setAquapureSlideError(false);
        setAquapureSlide(idx);
      };
      const prevSlide = () => {
        setAquapureSlideError(false);
        setAquapureSlide((prev) => (prev - 1 + aquapureSlides.length) % aquapureSlides.length);
      };
      const nextSlide = () => {
        setAquapureSlideError(false);
        setAquapureSlide((prev) => (prev + 1) % aquapureSlides.length);
      };

      return (
        <div className="rounded-xl border border-borderDark bg-obsidian overflow-hidden shadow-2xl flex flex-col">
          {/* Top Window Bar */}
          <div className="px-3.5 py-2.5 bg-[#111111] border-b border-borderDark flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <div className="flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-[#2A2A2A]"></span>
                <span className="w-2.5 h-2.5 rounded-full bg-[#2A2A2A]"></span>
                <span className="w-2.5 h-2.5 rounded-full bg-crimson"></span>
              </div>
              <span className="font-mono text-[10px] md:text-[11px] text-silver bg-obsidian border border-borderDark px-2 md:px-2.5 py-0.5 rounded truncate max-w-[175px] md:max-w-none">
                aquapure-deck // slide-{aquapureSlide + 1}.png
              </span>
            </div>

            <div className="flex items-center gap-2 md:gap-2.5 shrink-0">
              <span className="font-mono text-[11px] text-silver tracking-wider whitespace-nowrap">
                <span className="text-crimson font-bold">{aquapureSlide + 1}</span>
                {' / '}
                {aquapureSlides.length}
              </span>
              <button
                type="button"
                onClick={() => setAquapureAutoPlay((p) => !p)}
                className={`font-mono text-[10px] tracking-wider uppercase px-2 md:px-2.5 py-1 rounded border transition-colors cursor-pointer flex items-center gap-1.5 whitespace-nowrap ${aquapureAutoPlay
                  ? 'border-crimson bg-crimson/15 text-crispWhite'
                  : 'border-borderDark bg-obsidian text-silver hover:border-crispWhite'
                  }`}
              >
                <span className={`w-1.5 h-1.5 rounded-full ${aquapureAutoPlay ? 'bg-crimson animate-ping' : 'bg-silver'}`}></span>
                <span>{aquapureAutoPlay ? 'AUTO: 2S' : 'PAUSED'}</span>
              </button>
            </div>
          </div>

          {/* Subtle Auto-Slide Progress Bar */}
          <div className="w-full h-[2px] bg-[#161616] overflow-hidden">
            <div
              className="h-full bg-crimson transition-all duration-300"
              style={{ width: `${Math.round(((aquapureSlide + 1) / aquapureSlides.length) * 100)}%` }}
            />
          </div>

          {/* Slide Viewport (compact 16:9 modal size + object-contain inside dark stage) */}
          <div className="relative bg-[#07111F] aspect-[16/9] w-full flex items-center justify-center overflow-hidden">
            {!aquapureSlideError ? (
              <img
                key={aquapureSlides[aquapureSlide]}
                src={aquapureSlides[aquapureSlide]}
                alt={`AquaPure showcase slide ${aquapureSlide + 1} of ${aquapureSlides.length}`}
                onError={() => setAquapureSlideError(true)}
                className="w-full h-full object-contain select-none"
              />
            ) : (
              <div className="text-center font-mono space-y-1.5 px-4">
                <div className="text-xs text-crimson font-semibold uppercase">Slide Asset Missing Locally</div>
                <div className="text-[11px] text-silver">{aquapureSlides[aquapureSlide]}</div>
                <div className="text-[10px] text-mutedSilver">
                  Place pre-exported PNGs in public/aquapure-slides/slide-1.png .. slide-5.png
                </div>
              </div>
            )}
          </div>

          {/* Carousel Controls: Prev, 5 Dots, Counter, Next (100% silent inside #modal-live-stage) */}
          <div className="px-3.5 py-2.5 bg-[#0C0C0C] border-t border-borderDark flex items-center justify-between gap-3 font-mono">
            <button
              type="button"
              onClick={prevSlide}
              aria-label="Previous slide"
              className="px-3 py-1.5 rounded-lg bg-[#111111] hover:bg-crimson/15 border border-borderDark hover:border-crimson/60 text-[11px] text-silver hover:text-crispWhite transition-colors cursor-pointer"
            >
              ← Prev
            </button>

            <div className="flex items-center gap-2" role="tablist" aria-label="AquaPure slides">
              {aquapureSlides.map((_, idx) => {
                const isActive = idx === aquapureSlide;
                return (
                  <button
                    key={idx}
                    type="button"
                    aria-label={`Go to slide ${idx + 1}`}
                    aria-selected={isActive}
                    onClick={() => goToSlide(idx)}
                    className={`h-2 rounded-full transition-all cursor-pointer ${isActive
                      ? 'w-6 bg-crimson'
                      : 'w-2 bg-borderBright hover:bg-silver'
                      }`}
                  />
                );
              })}
            </div>

            <button
              type="button"
              onClick={nextSlide}
              aria-label="Next slide"
              className="px-3 py-1.5 rounded-lg bg-[#111111] hover:bg-crimson/15 border border-borderDark hover:border-crimson/60 text-[11px] text-silver hover:text-crispWhite transition-colors cursor-pointer"
            >
              Next →
            </button>
          </div>
        </div>
      );
    }

    return null;
  };

  const currentIdx = projectsData.findIndex((p) => getNormalizedId(p) === normId);
  const safeIdx = currentIdx >= 0 ? currentIdx : 0;
  const prevProject = projectsData[(safeIdx - 1 + projectsData.length) % projectsData.length];
  const nextProject = projectsData[(safeIdx + 1) % projectsData.length];

  return (
    <section
      id="project-modal"
      aria-labelledby="modal-title"
      className="w-full bg-obsidian"
    >
      {/* Full-Page Showcase Container */}
      <div
        className={`modal-panel w-full flex flex-col bg-obsidian transition-all duration-300 ${panelReady ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-2'
          }`}
      >
        {/* Main Single-Scroll Editorial Case Study Content */}
        <div className="w-full max-w-[1320px] mx-auto px-5 sm:px-8 lg:px-12 pb-10 md:pb-16 space-y-0">
          {/* Above-the-Fold Full-Viewport Hero Wrapper */}
          <div className="md:min-h-[calc(100vh-4rem)] flex flex-col justify-between pt-5 pb-6 md:pt-6 md:pb-8">
            {/* Clean Top Navigation Bar: Top-Left Back Pill */}
            <div className="flex items-center justify-start border-b border-borderDark/70 pb-4">
              <button
                onClick={handleClose}
                aria-label="Back to All Projects"
                className="h-9 inline-flex items-center gap-2 px-3.5 rounded-lg border border-borderSubtle hover:border-crimson bg-surface hover:bg-[#141414] font-mono text-xs font-medium text-crispWhite transition-all cursor-pointer group shadow-sm whitespace-nowrap"
              >
                <span className="text-crimson font-bold transition-transform group-hover:-translate-x-0.5">←</span>
                <span>All Projects</span>
              </button>
            </div>

            {/* SECTION 1 (ABOVE THE FOLD): LEFT TITLE/DESC/STACK | RIGHT UI */}
            <div className="flex-1 flex items-center py-6 md:py-8">
              <div className="w-full grid grid-cols-1 lg:grid-cols-12 gap-6 md:gap-8 lg:gap-10 items-center">

                {/* Left: Category + Title + Desc + Core Tech Stack + Crimson Live Demo CTA (5 cols) */}
                <div className="lg:col-span-5 space-y-5 md:space-y-6">
                  <div className="space-y-3.5">
                    <span className="inline-flex items-center gap-2 font-mono text-[10px] md:text-[11px] tracking-[0.16em] uppercase px-3 py-1 rounded-md bg-crimson/10 border border-crimson/40 text-crimson font-semibold">
                      <span className="w-1.5 h-1.5 rounded-full bg-crimson"></span>
                      <span>{project.categoryLabel || `${project.category || 'CLIENT WORK'} • FULL-STACK`}</span>
                    </span>

                    <h3 id="modal-title" className="font-sans font-bold text-2xl md:text-4xl tracking-tight text-crispWhite leading-[1.22] md:leading-tight">
                      {project.title}
                    </h3>

                    <p className="font-sans text-sm md:text-base text-silver leading-relaxed">
                      {project.shortSummary || project.description || project.tagline}
                    </p>

                    {/* Core Engineering Tech Stack Pills */}
                    <div className="flex flex-wrap gap-2 pt-1">
                      {(project.tech || project.tags || []).slice(0, 4).map((t, idx) => (
                        <span key={idx} className="font-mono text-[11px] md:text-xs text-silver px-2.5 md:px-3 py-1 rounded-md bg-surface border border-borderDark">
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Dual Action Buttons (Mobile App APK & Admin Panel for AquaPure; Live Demo & GitHub for others) */}
                  {normId === 'aquapure' ? (
                    <div className="flex flex-wrap items-center gap-2.5 md:gap-3 pt-2 md:pt-1">
                      <a
                        href={project.apkUrl || 'https://drive.google.com/file/d/1RwhusZOoefhyDS0fe_UmuSwiuMmlr2Zj/view?usp=sharing'}
                        target="_blank"
                        rel="noopener noreferrer"
                        data-sfx-button="true"
                        onClick={(e) => {
                          e.preventDefault();
                          notify('Opening AquaPure Android APK (Google Drive) ↗');
                          window.open(project.apkUrl || 'https://drive.google.com/file/d/1RwhusZOoefhyDS0fe_UmuSwiuMmlr2Zj/view?usp=sharing', '_blank');
                        }}
                        className="group flex-1 min-w-0 md:min-w-[150px] whitespace-nowrap inline-flex items-center justify-center gap-1.5 px-3 md:px-5 py-2.5 md:py-3 rounded-lg bg-crimson hover:bg-[#e01b1a] text-crispWhite font-mono text-[11px] md:text-xs font-semibold tracking-wider uppercase transition-all duration-300 shadow-[0_4px_16px_rgba(212,21,20,0.3)] hover:shadow-[0_0_22px_rgba(212,21,20,0.55)] cursor-pointer"
                      >
                        <span>Mobile App (APK)</span>
                        <span className="inline-block transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">↗</span>
                      </a>
                      <a
                        href={project.adminUrl || project.url || 'https://aquapure-amber.vercel.app/'}
                        target="_blank"
                        rel="noopener noreferrer"
                        data-sfx-button="true"
                        onClick={(e) => {
                          e.preventDefault();
                          notify('Opening AquaPure Admin Panel ↗');
                          window.open(project.adminUrl || project.url || 'https://aquapure-amber.vercel.app/', '_blank');
                        }}
                        className="group flex-1 min-w-0 md:min-w-[150px] whitespace-nowrap inline-flex items-center justify-center gap-1.5 px-3 md:px-5 py-2.5 md:py-3 rounded-lg border border-borderSubtle hover:border-silver bg-surface hover:bg-gradient-to-b hover:from-[#23272E] hover:to-[#13161A] text-silver hover:text-crispWhite font-mono text-[11px] md:text-xs font-semibold tracking-wider uppercase transition-all duration-300 hover:shadow-[0_0_20px_rgba(197,201,206,0.2)] cursor-pointer"
                      >
                        <span>Admin Panel</span>
                        <span className="inline-block text-silver group-hover:text-crispWhite transition-all duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">↗</span>
                      </a>
                    </div>
                  ) : (
                    <div className="flex flex-wrap items-center gap-2.5 md:gap-3 pt-2 md:pt-1">
                      <a
                        href={project.url?.startsWith('http') ? project.url : `https://${project.url}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        data-sfx-button="true"
                        onClick={(e) => {
                          e.preventDefault();
                          notify('Opening Live Production Deployment ↗');
                          window.open(project.url?.startsWith('http') ? project.url : `https://${project.url}`, '_blank');
                        }}
                        className="group flex-1 min-w-0 md:min-w-[150px] whitespace-nowrap inline-flex items-center justify-center gap-1.5 px-3 md:px-5 py-2.5 md:py-3 rounded-lg bg-crimson hover:bg-[#e01b1a] text-crispWhite font-mono text-[11px] md:text-xs font-semibold tracking-wider uppercase transition-all duration-300 shadow-[0_4px_16px_rgba(212,21,20,0.3)] hover:shadow-[0_0_22px_rgba(212,21,20,0.55)] cursor-pointer"
                      >
                        <span>Live Demo</span>
                        <span className="inline-block transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">↗</span>
                      </a>
                      <a
                        href={project.githubUrl || 'https://github.com/suthankishore'}
                        target="_blank"
                        rel="noopener noreferrer"
                        data-sfx-button="true"
                        onClick={(e) => {
                          e.preventDefault();
                          notify('Opening GitHub Repository ↗');
                          window.open(project.githubUrl || 'https://github.com/suthankishore', '_blank');
                        }}
                        className="group flex-1 min-w-0 md:min-w-[150px] whitespace-nowrap inline-flex items-center justify-center gap-1.5 px-3 md:px-5 py-2.5 md:py-3 rounded-lg border border-borderSubtle hover:border-silver bg-surface hover:bg-gradient-to-b hover:from-[#23272E] hover:to-[#13161A] text-silver hover:text-crispWhite font-mono text-[11px] md:text-xs font-semibold tracking-wider uppercase transition-all duration-300 hover:shadow-[0_0_20px_rgba(197,201,206,0.2)] cursor-pointer"
                      >
                        <span>GitHub Code</span>
                        <span className="inline-block text-silver group-hover:text-crispWhite transition-all duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">↗</span>
                      </a>
                    </div>
                  )}
                </div>

                {/* Right: Clean Live Interactive UI Preview Window (hidden on <768px mobile, unchanged on >=768px) */}
                <div className="hidden md:flex lg:col-span-7 justify-center lg:justify-end">
                  <div id="modal-live-stage" className="w-full max-w-[580px]">
                    {renderInteractiveEngine()}
                  </div>
                </div>

              </div>
            </div>

            <div className="hidden md:flex pt-1 md:pt-2 items-center justify-center">
              <span className="font-mono text-[10px] tracking-[0.22em] text-mutedSilver uppercase">
                Scroll for Case Study <span className="text-crimson">↓</span>
              </span>
            </div>
          </div>

          {/* SECTION 2: BALANCED CASE STUDY BREAKDOWN */}
          <div className="border-t border-borderDark pt-8 pb-6 space-y-6 md:pt-14 md:pb-10 md:space-y-10">
            {/* Row 1: Problem & Solution (Equal-height columns) */}
            <Reveal>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-6 pb-6 md:gap-y-10 md:pb-10 border-b border-borderDark/70 items-stretch">
                {/* 01. THE PROBLEM */}
                <div className="h-full space-y-2 md:space-y-3 border-l-2 border-borderDark pl-3.5 md:pl-5">
                  <div className="font-mono text-[11px] md:text-xs tracking-[0.18em] text-crimson uppercase font-semibold">
                    THE PROBLEM
                  </div>
                  {project.problemPoints ? (
                    <ul className="space-y-2 md:space-y-2.5 font-sans text-xs md:text-[15px] text-silver leading-relaxed">
                      {project.problemPoints.map((pt, pIdx) => (
                        <li key={pIdx} className="flex items-start gap-2 md:gap-2.5">
                          <span className="text-crimson font-mono font-bold mt-0.5">→</span>
                          <span>{pt}</span>
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <p className="font-sans text-xs md:text-[15px] text-silver leading-relaxed">
                      {project.problem}
                    </p>
                  )}
                </div>

                {/* 02. THE SOLUTION */}
                <div className="h-full space-y-2 md:space-y-3 border-l-2 border-borderDark pl-3.5 md:pl-5">
                  <div className="font-mono text-[11px] md:text-xs tracking-[0.18em] text-crispWhite uppercase font-semibold">
                    THE SOLUTION
                  </div>
                  {project.solutionPoints ? (
                    <ul className="space-y-2 md:space-y-2.5 font-sans text-xs md:text-[15px] text-silver leading-relaxed">
                      {project.solutionPoints.map((pt, sIdx) => (
                        <li key={sIdx} className="flex items-start gap-2 md:gap-2.5">
                          <span className="text-crimson font-mono font-bold mt-0.5">→</span>
                          <span>{pt}</span>
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <p className="font-sans text-xs md:text-[15px] text-silver leading-relaxed">
                      {project.solution}
                    </p>
                  )}
                </div>
              </div>
            </Reveal>

            {/* Row 2: Key Features & Impact & Business Value (Equal-height columns) */}
            <Reveal delay={35}>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-6 pb-6 md:gap-y-10 md:pb-10 border-b border-borderDark/70 items-stretch">
                {/* 03. KEY FEATURES */}
                <div className="h-full space-y-2 md:space-y-3 border-l-2 border-borderDark pl-3.5 md:pl-5">
                  <div className="font-mono text-[11px] md:text-xs tracking-[0.18em] text-crispWhite uppercase font-semibold">
                    KEY FEATURES
                  </div>
                  <ul className="space-y-2 md:space-y-2.5 font-sans text-xs md:text-[15px] text-silver leading-relaxed">
                    {(project.features || []).map((feature, fIdx) => (
                      <li key={fIdx} className="flex items-start gap-2 md:gap-2.5">
                        <span className="text-crimson font-mono font-bold mt-0.5">→</span>
                        {renderTitledBullet(feature)}
                      </li>
                    ))}
                  </ul>
                </div>

                {/* 04. IMPACT & BUSINESS VALUE */}
                <div className="h-full space-y-2 md:space-y-3 border-l-2 border-borderDark pl-3.5 md:pl-5">
                  <div className="font-mono text-[11px] md:text-xs tracking-[0.18em] text-crimson uppercase font-semibold">
                    IMPACT &amp; BUSINESS VALUE
                  </div>
                  <ul className="space-y-2 md:space-y-2.5 font-sans text-xs md:text-[15px] text-silver leading-relaxed">
                    {(project.businessValue || []).map((b, bIdx) => (
                      <li key={bIdx} className="flex items-start gap-2 md:gap-2.5">
                        <span className="text-crimson font-mono font-bold mt-0.5">→</span>
                        {renderTitledBullet(b)}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </Reveal>

            {/* Row 3: TECH STACK USED (Full Width) */}
            <Reveal delay={45}>
              <div className="space-y-3 md:space-y-4 border-l-2 border-borderDark pl-3.5 md:pl-5">
                <div className="font-mono text-[11px] md:text-xs tracking-[0.18em] text-crimson uppercase font-semibold">
                  TECH STACK USED
                </div>
                <div className="flex flex-wrap gap-2 md:gap-2.5">
                  {(project.fullTech || project.tech || []).map((techName, tIdx) => (
                    <span
                      key={tIdx}
                      className="px-2.5 py-1 md:px-3.5 md:py-1.5 rounded-lg bg-surface border border-borderSubtle hover:border-crimson/55 hover:bg-crimson/[0.06] hover:text-crispWhite font-mono text-[11px] md:text-xs text-silver transition-all duration-200"
                    >
                      {techName}
                    </span>
                  ))}
                </div>
              </div>
            </Reveal>

            {/* Row 4: Compact Segmented Paginator Strip */}
            {onSelectProject && (
              <div className="pt-6 md:pt-8 border-t border-borderDark flex items-center justify-center">
                <div className="inline-flex items-center rounded-xl bg-surface border border-borderSubtle divide-x divide-borderDark overflow-hidden shadow-lg font-mono text-xs uppercase tracking-wider">
                  <button
                    onClick={() => onSelectProject(prevProject)}
                    className="px-4 md:px-5 py-2.5 inline-flex items-center gap-2 text-silver hover:text-crispWhite hover:bg-crimson/10 transition-colors cursor-pointer group whitespace-nowrap"
                  >
                    <span className="text-crimson font-bold transition-transform duration-300 group-hover:-translate-x-0.5">←</span>
                    <span>Prev</span>
                  </button>

                  <span className="px-4 py-2.5 text-[11px] tracking-[0.2em] text-mutedSilver bg-obsidian/60 select-none whitespace-nowrap">
                    <span className="text-crimson font-semibold">{String(safeIdx + 1).padStart(2, '0')}</span>
                    {' / '}
                    {String(projectsData.length).padStart(2, '0')}
                  </span>

                  <button
                    onClick={() => onSelectProject(nextProject)}
                    className="px-4 md:px-5 py-2.5 inline-flex items-center gap-2 text-silver hover:text-crispWhite hover:bg-crimson/10 transition-colors cursor-pointer group whitespace-nowrap"
                  >
                    <span>Next</span>
                    <span className="text-crimson font-bold transition-transform duration-300 group-hover:translate-x-0.5">→</span>
                  </button>
                </div>
              </div>
            )}
          </div>

        </div>
      </div>
    </section>
  );
}
