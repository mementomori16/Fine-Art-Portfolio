'use client';

import React, { useEffect, useMemo, useRef, useState } from 'react';
import './helloHero.scss';

const HERO_IMAGES = [
  
  'https://res.cloudinary.com/dpayqcrg5/image/upload/v1779613680/IMG_4838ph2026-2-500kb_qsqudt.jpg',
  'https://res.cloudinary.com/dpayqcrg5/image/upload/v1791641325/IMG_4285-2ph2026-2-500kb_i00dnd.jpg',
  'https://res.cloudinary.com/dpayqcrg5/image/upload/v1779781882/detail2021-ph2026_l7zv21.jpg',
  'https://res.cloudinary.com/dpayqcrg5/image/upload/v1796596816/IMG_8469ph2026-500kblkn_bfvihv.jpg',
  'https://res.cloudinary.com/dpayqcrg5/image/upload/v1796507367/varnished-and-photoshoped-small-2-16-9-2_dyap8a.jpg',

];

// Кадры для телефона. Показываются как есть, без автоматической вырезки.
const MOBILE_IMAGES: string[] = [
  
  'https://res.cloudinary.com/dpayqcrg5/image/upload/v1796504375/IMG_4838ph2026-2-9-16_xuorde.jpg',
  'https://res.cloudinary.com/dpayqcrg5/image/upload/v1796504373/IMG_8469ph2026-500kb-9-16_jw9bej.jpg',
  'https://res.cloudinary.com/dpayqcrg5/image/upload/v1796596431/IMG_4285-2ph20269-16-2_lgnvzo.jpg',
  'https://res.cloudinary.com/dpayqcrg5/image/upload/v1796505997/detail2021-ph2026-9-16_fuizfj.jpg',
  'https://res.cloudinary.com/dpayqcrg5/image/upload/v1796596422/Untitled_Panorama-21-2-ph2026-2585858_l7dt6y.jpg',
  'https://res.cloudinary.com/dpayqcrg5/image/upload/v1796506556/varnished-and-photoshoped-small-2-9-16_zvnpro.jpg',

];

// Высота слоя относительно секции: должна совпадать с height: 112% в helloHero.scss
const LAYER_SCALE = 1.12;
const LOAD_TIMEOUT = 15000;

type Env = { mobile: boolean; width: number };

const buildSrc = (url: string, env: Env, dedicatedMobile: boolean): string => {
  if (!url.includes('res.cloudinary.com') || !url.includes('/upload/')) return url;
  const after = url.split('/upload/')[1] ?? '';
  if (!/^v\d+\//.test(after)) return url;

  if (env.mobile && !dedicatedMobile) {
    return url.replace('/upload/', `/upload/ar_9:16,c_lfill,g_auto,w_${env.width},f_auto,q_auto:good/`);
  }
  return url.replace('/upload/', `/upload/f_auto,q_auto:good,w_${env.width},c_limit/`);
};

interface HelloHeroProps {
  images?: string[];
  mobileImages?: string[];
  slideDuration?: number;
  fadeDuration?: number;
  navbarHeight?: string;
  start?: boolean;
  revealDelay?: number;
  /** Подпись под именем. Пусто = подписи и линии нет */
  subtitle?: string;
  logoSrc?: string;
  shade?: number;
  motion?: boolean;
  optimizeCloudinary?: boolean;
  maxWidth?: number;
}

export default function HelloHero({
  images = HERO_IMAGES,
  mobileImages = MOBILE_IMAGES,
  slideDuration = 3000,
  fadeDuration = 350,
  navbarHeight = '0px',
  start = true,
  revealDelay = 900,
  subtitle = '',
  logoSrc = '/ilya-medvedev.svg',
  shade = 0.6,
  motion = true,
  optimizeCloudinary = true,
  maxWidth = 2200,
}: HelloHeroProps) {
  const sectionRef = useRef<HTMLElement>(null);

  const [currentIndex, setCurrentIndex] = useState(0);
  const [prevIndex, setPrevIndex] = useState<number | null>(null);
  const [ratios, setRatios] = useState<Record<string, number>>({});
  const [box, setBox] = useState<{ w: number; h: number } | null>(null);
  const [lowEnd, setLowEnd] = useState(false);
  const [env, setEnv] = useState<Env | null>(null);

  const currentRef = useRef(0);
  const readyRef = useRef<Set<string>>(new Set());
  const keepAliveRef = useRef<HTMLImageElement[]>([]);

  useEffect(() => {
    const mq = window.matchMedia('(max-width: 820px), (max-aspect-ratio: 1/1)');

    const update = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2.5);
      if (mq.matches) {
        setEnv({ mobile: true, width: Math.min(1440, Math.round(window.innerWidth * dpr)) });
      } else {
        const vw = window.innerWidth;
        setEnv({ mobile: false, width: vw <= 1500 ? Math.min(maxWidth, 1600) : maxWidth });
      }
    };

    update();
    mq.addEventListener('change', update);
    return () => mq.removeEventListener('change', update);
  }, [maxWidth]);

  const dedicatedMobile = !!env?.mobile && mobileImages.length > 0;
  const list = dedicatedMobile ? mobileImages : images;

  const srcs = useMemo(
    () => list.map((u) => (optimizeCloudinary && env ? buildSrc(u, env, dedicatedMobile) : u)),
    [list, optimizeCloudinary, env, dedicatedMobile]
  );

  useEffect(() => {
    setCurrentIndex(0);
    setPrevIndex(null);
    currentRef.current = 0;
  }, [list]);

  useEffect(() => {
    const mem = (navigator as Navigator & { deviceMemory?: number }).deviceMemory;
    if (typeof mem === 'number' && mem <= 2) setLowEnd(true);
  }, []);

  useEffect(() => {
    if (!env) return;
    let cancelled = false;

    const load = async (i: number) => {
      const key = srcs[i];
      const img = new Image();
      img.decoding = 'async';
      img.src = key;
      keepAliveRef.current.push(img);

      const decoded =
        typeof img.decode === 'function'
          ? img.decode()
          : new Promise<void>((resolve, reject) => {
              img.onload = () => resolve();
              img.onerror = () => reject(new Error('load failed'));
            });

      const timeout = new Promise<never>((_, reject) =>
        setTimeout(() => reject(new Error('timeout')), LOAD_TIMEOUT)
      );

      try {
        await Promise.race([decoded, timeout]);
      } catch {
        return;
      }

      if (cancelled || !img.naturalWidth || !img.naturalHeight) return;
      readyRef.current.add(key);
      const ratio = img.naturalWidth / img.naturalHeight;
      setRatios((prev) => (prev[key] ? prev : { ...prev, [key]: ratio }));
    };

    const run = async () => {
      for (let i = 0; i < list.length; i++) {
        if (cancelled) return;
        await load(i);
        await new Promise((r) => setTimeout(r, i === 0 ? 600 : 250));
      }
    };

    run();

    return () => {
      cancelled = true;
      keepAliveRef.current = [];
    };
  }, [list, srcs, env]);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const update = () => {
      const w = el.clientWidth;
      const h = Math.round(el.clientHeight * LAYER_SCALE);
      setBox((prev) => (prev && prev.w === w && prev.h === h ? prev : { w, h }));
    };

    update();
    const ro = new ResizeObserver(update);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  useEffect(() => {
    if (!start || list.length <= 1) return;

    let timer: ReturnType<typeof setTimeout> | undefined;
    let fallback: ReturnType<typeof setTimeout> | undefined;

    const pickNext = (): number | null => {
      for (let step = 1; step < list.length; step++) {
        const idx = (currentRef.current + step) % list.length;
        if (readyRef.current.has(srcs[idx])) return idx;
      }
      return null;
    };

    const tick = () => {
      const next = document.hidden ? null : pickNext();
      if (next === null) {
        timer = setTimeout(tick, 300);
        return;
      }

      const from = currentRef.current;
      currentRef.current = next;
      setPrevIndex(from);
      setCurrentIndex(next);

      clearTimeout(fallback);
      fallback = setTimeout(() => setPrevIndex(null), fadeDuration + 400);

      timer = setTimeout(tick, slideDuration);
    };

    timer = setTimeout(tick, slideDuration);

    return () => {
      clearTimeout(timer);
      clearTimeout(fallback);
    };
  }, [start, list, srcs, slideDuration, fadeDuration]);

  let nextIndex: number | null = null;
  for (let step = 1; step < list.length; step++) {
    const idx = (currentIndex + step) % list.length;
    if (ratios[srcs[idx]]) {
      nextIndex = idx;
      break;
    }
  }

  const scanDuration = `${(slideDuration + fadeDuration + 50) / 1000}s`;
  const motionOn = motion && !lowEnd;
  const mobile = !!env?.mobile;

  const z0 = mobile ? 1.14 : 1.08;
  const z1 = mobile ? 1.02 : 1.02;
  const drift = mobile ? 0.035 : 0.02;

  return (
    <section
      ref={sectionRef}
      className="helloHeroSection"
      data-motion={motionOn ? 'on' : 'off'}
      data-ready={start}
      style={
        {
          '--nav-height': navbarHeight,
          '--fade-duration': `${fadeDuration}ms`,
          '--scan-duration': scanDuration,
          '--reveal-delay': `${revealDelay}ms`,
          '--shade': shade,
          '--z0': z0,
          '--z1': z1,
        } as React.CSSProperties
      }
    >
      {list.map((url, idx) => {
        const ratio = ratios[srcs[idx]];
        const isActive = idx === currentIndex;
        const isLeaving = idx === prevIndex && !isActive;
        const isNext = idx === nextIndex;

        if (!box || !ratio || !(isActive || isLeaving || isNext)) return null;

        const dh = Math.ceil(Math.max(box.h, box.w / ratio));
        const dw = Math.ceil(dh * ratio);
        const pan = Math.max(0, dh - box.h);

        const ty0 = -drift * box.h;
        const ty1 = drift * box.h - pan;

        const state = isActive ? 'active' : isLeaving ? 'leaving' : '';

        return (
          <div
            key={url}
            className={`verticalScanLayer ${state}`}
            onTransitionEnd={(e) => {
              if (isActive && e.propertyName === 'opacity') setPrevIndex(null);
            }}
          >
            <img
              className="verticalScanImage"
              src={srcs[idx]}
              alt=""
              draggable={false}
              decoding="async"
              style={
                {
                  width: dw,
                  height: dh,
                  marginLeft: -dw / 2,
                  '--ty0': `${ty0}px`,
                  '--ty1': `${ty1}px`,
                  '--pan': `${-pan}px`,
                } as React.CSSProperties
              }
            />
          </div>
        );
      })}

      <div className="heroOverlay">
        <h1 className="heroTitle">
          <span className="heroLogoMask">
            <img className="heroLogo" src={logoSrc} alt="Ilya Medvedev" draggable={false} />
          </span>
        </h1>
        {subtitle && <p className="heroSubtitle">{subtitle}</p>}
      </div>
    </section>
  );
}