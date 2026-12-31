import { useEffect, useRef, useState } from 'react';
import { ThinkingOrb } from 'thinking-orbs';
import { useLanguage } from '../../i18n/LanguageContext.jsx';

const CHAT_EN = {
  m1: "need a site for my iced coffee brand, vela. blue sky vibe with cold drinks",
  r1: "Got it. Putting the first draft together.",
  m2: "nice. can u add our story part under the drinks?",
  r2: "Added your story section below.",
  m3: "also we sell in dubai, can u make it arabic?",
  r3: "Done. Switched to Arabic, full RTL.",
  m4: "looks good, let's launch it",
  r4: "Live now at vela.teqrix.app",
  today: "TODAY",
  online: "online",
  typing: "typing...",
  placeholder: "Message Teqrix...",
  readyBadge: "Ready for your message",
  buildingBadge: "Building vela...",
  upd2: "Adding story section...",
  upd3: "Switching to Arabic...",
  upd4: "Publishing live...",
  updDefault: "Updating site...",
  linkTitle: "vela — Cold Brew & Iced Lattes",
  linkSub: "vela.teqrix.app · Live",
  t1: "10:41 AM",
  t2: "10:42 AM",
  t3: "10:43 AM",
  langActive: "RTL · العربية Active",
};

const CHAT_AR = {
  m1: "السلام عليكم، أحتاج موقع لبراند قهوة باردة اسمه فيلا، ألوان سماوية وقائمة مشروبات",
  r1: "أبشر، جالسين نجهز لك النسخة الأولى.",
  m2: "جميل، تقدر تضيف قسم قصتنا تحت المشروبات؟",
  r2: "تم، أضفنا قسم قصتنا تحت.",
  m3: "عندنا عملاء أجانب بعد، تقدر تخليه إنجليزي؟",
  r3: "أكيد، جهزنا النسخة الإنجليزية بالكامل.",
  m4: "ممتاز، يلا انشره",
  r4: "صار مباشر الآن على vela.teqrix.app",
  today: "اليوم",
  online: "متصل الآن",
  typing: "يكتب الآن...",
  placeholder: "اكتب رسالتك لتكريكس...",
  readyBadge: "جاهز لاستقبال رسالتك",
  buildingBadge: "جاري بناء موقع فيلا...",
  upd2: "جاري إضافة قسم قصتنا...",
  upd3: "جاري التبديل للإنجليزية...",
  upd4: "جاري النشر...",
  updDefault: "جاري تحديث الموقع...",
  linkTitle: "فيلا — قهوة باردة ولاتيه مثلج",
  linkSub: "vela.teqrix.app · مباشر",
  t1: "10:41 ص",
  t2: "10:42 ص",
  t3: "10:43 ص",
  langActive: "EN · English Active",
};

// Total natural conversation loop: 29.5s
const LOOP_MS = 29500;

const COPY = {
  en: {
    brand: 'vela',
    nav: ['Products', 'Our story', 'Fair trade', 'Careers'],
    findStore: 'Find a store',
    watermark: 'STEEPED FOR HOURS',
    heroTitle1: 'Bold coffee.',
    heroTitle2: 'Better moments.',
    heroSub: 'Small-batch coffee, steeped slow and poured over ice. Smooth, bold and made to brighten your day.',
    heroCta: 'Explore the menu',
    favTitle1: 'The fan favorites,',
    favTitle2: 'best served cold',
    seeAll: 'See all products',
    cards: [
      {
        title: 'Iced Spanish latte',
        desc: 'Espresso and sweet condensed milk, poured over ice. Rich, silky and dangerously smooth.',
        cta: 'Find a store',
        img: '/demo/vela-spanish.jpg',
        tone: 'peach',
      },
      {
        title: 'Iced matcha latte',
        desc: 'Stone-ground matcha swirled into cold, creamy milk. Clean energy in every sip.',
        cta: 'Find a store',
        img: '/demo/vela-matcha.jpg',
        tone: 'sage',
      },
    ],
    storyEyebrow: 'OUR STORY',
    storyTitle1: 'Brewed slow,',
    storyTitle2: 'made for sunny days',
    storyText: 'vela started with a simple idea: coffee this good shouldn’t need a café. We steep our beans cold for hours so every sip is smooth, bold and naturally sweet.',
    stats: [
      { val: '18h', label: 'Slow cold steep' },
      { val: '100%', label: 'Arabica beans' },
      { val: '0g', label: 'Added sugar' },
    ],
    storyCta: 'Read our story',
    toast: 'Live at vela.teqrix.app',
  },
  ar: {
    brand: 'فيلا',
    nav: ['المنتجات', 'قصتنا', 'تجارة عادلة', 'الوظائف'],
    findStore: 'ابحث عن فرع',
    watermark: 'تُحضّر ببطء',
    heroTitle1: 'قهوة جريئة.',
    heroTitle2: 'لحظات أجمل.',
    heroSub: 'قهوة محمصة بعناية، تُنقع ببطء وتُقدّم مثلجة لتمنحك مذاقاً غنياً ومنعشاً طوال اليوم.',
    heroCta: 'استكشف القائمة',
    favTitle1: 'المفضلة لدى الجميع،',
    favTitle2: 'تُقدّم باردة',
    seeAll: 'كل المنتجات',
    cards: [
      {
        title: 'سبانيش لاتيه مثلج',
        desc: 'إسبريسو غني مع حليب مكثف محلى فوق الثلج. قوام كريمي ومذاق متوازن.',
        cta: 'ابحث عن فرع',
        img: '/demo/vela-spanish.jpg',
        tone: 'peach',
      },
      {
        title: 'ماتشا لاتيه مثلج',
        desc: 'ماتشا يابانية مطحونة بالحجر ممزوجة مع الحليب البارد. طاقة نقية في كل رشفة.',
        cta: 'ابحث عن فرع',
        img: '/demo/vela-matcha.jpg',
        tone: 'sage',
      },
    ],
    storyEyebrow: 'قصتنا',
    storyTitle1: 'تُحضّر ببطء،',
    storyTitle2: 'لأيام مشمسة',
    storyText: 'بدأت فيلا بفكرة بسيطة: القهوة الفاخرة لا تحتاج لمقهى. ننقع حبوب الأرابيكا على البارد لساعات طويلة لمذاق سلس وغني.',
    stats: [
      { val: '18 ساعة', label: 'نقع بارد بطيء' },
      { val: '100%', label: 'حبوب أرابيكا' },
      { val: '0 جم', label: 'سكر مضاف' },
    ],
    storyCta: 'اقرأ قصتنا',
    toast: 'مباشر الآن · العربية & EN',
  },
};

function CheckDouble({ read = true }) {
  return (
    <svg className={'wa-ticks' + (read ? ' read' : '')} viewBox="0 0 16 11" width="14" height="10" aria-hidden="true">
      <path d="M11.07 0.73L4.94 6.86L2.37 4.29L1.31 5.35L4.94 8.98L12.13 1.79L11.07 0.73ZM14.69 0.73L8.56 6.86L7.63 5.93L6.57 6.99L8.56 8.98L15.75 1.79L14.69 0.73Z" fill="currentColor" />
    </svg>
  );
}

function WhatsAppBuilderStage() {
  const { isAr: siteIsAr } = useLanguage();
  const chat = siteIsAr ? CHAT_AR : CHAT_EN;
  const [elapsed, setElapsed] = useState(0);
  const [playing, setPlaying] = useState(true);
  const [inView, setInView] = useState(true);
  const stageRef = useRef(null);
  const chatRef = useRef(null);
  const previewScrollRef = useRef(null);

  useEffect(() => {
    setElapsed(0);
  }, [siteIsAr]);

  useEffect(() => {
    const el = stageRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') return;
    const io = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { threshold: 0.05 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!playing || !inView) return;
    let last = performance.now();
    // 100ms tick cuts React re-renders by 6x while keeping typing fluid
    const id = setInterval(() => {
      if (document.hidden) {
        last = performance.now();
        return;
      }
      const now = performance.now();
      const dt = Math.min(250, now - last);
      last = now;
      setElapsed((prev) => (prev + dt) % LOOP_MS);
    }, 100);
    return () => clearInterval(id);
  }, [playing, inView]);

  // Message milestones (natural unhurried conversation)
  const msg1Sent = elapsed >= 2800;
  const botTyping1 = elapsed >= 3300 && elapsed < 4700;
  const botReply1 = elapsed >= 4700;

  const msg2Sent = elapsed >= 12200;
  const botTyping2 = elapsed >= 12700 && elapsed < 13900;
  const botReply2 = elapsed >= 13900;

  const msg3Sent = elapsed >= 19800;
  const botTyping3 = elapsed >= 20300 && elapsed < 21600;
  const botReply3 = elapsed >= 21600;

  const msg4Sent = elapsed >= 24900;
  const botTyping4 = elapsed >= 25300 && elapsed < 26100;
  const botReply4 = elapsed >= 26100;

  // Website build milestones
  const showSite = elapsed >= 4800;
  const showHeroCopy = elapsed >= 5500;
  const showFavorites = elapsed >= 6800;
  const showStory = elapsed >= 13950;
  const switchedLang = elapsed >= 21650;
  const previewIsArabic = siteIsAr ? !switchedLang : switchedLang;
  const isPublished = elapsed >= 26150;

  // Auto-scroll WhatsApp chat cleanly as new bubbles appear
  const msgCount =
    (msg1Sent ? 1 : 0) +
    (botTyping1 ? 1 : 0) +
    (botReply1 ? 1 : 0) +
    (msg2Sent ? 1 : 0) +
    (botTyping2 ? 1 : 0) +
    (botReply2 ? 1 : 0) +
    (msg3Sent ? 1 : 0) +
    (botTyping3 ? 1 : 0) +
    (botReply3 ? 1 : 0) +
    (msg4Sent ? 1 : 0) +
    (botTyping4 ? 1 : 0) +
    (botReply4 ? 1 : 0);

  useEffect(() => {
    const el = chatRef.current;
    if (!el) return;
    const scrollToEnd = () => {
      el.scrollTo({ top: el.scrollHeight, behavior: elapsed < 400 ? 'auto' : 'smooth' });
    };
    const raf = requestAnimationFrame(scrollToEnd);
    const t = setTimeout(scrollToEnd, 180);
    return () => {
      cancelAnimationFrame(raf);
      clearTimeout(t);
    };
  }, [msgCount, elapsed < 400]);

  useEffect(() => {
    const el = chatRef.current;
    if (!el || typeof ResizeObserver === 'undefined') return;
    const ro = new ResizeObserver(() => {
      el.scrollTop = el.scrollHeight;
    });
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  // Keep the live website preview fixed at the top while chatting;
  // only smoothly scroll to the bottom once the site is published live.
  useEffect(() => {
    const el = previewScrollRef.current;
    if (!el) return;
    if (isPublished) {
      el.scrollTo({ top: el.scrollHeight, behavior: 'smooth' });
    } else if (elapsed < 400) {
      el.scrollTo({ top: 0, behavior: 'auto' });
    }
  }, [isPublished, elapsed < 400]);

  // Live typing preview inside WhatsApp input
  let composerText = '';
  if (elapsed < 2800) {
    composerText = chat.m1.slice(0, Math.floor(Math.min(1, elapsed / 2550) * chat.m1.length));
  } else if (elapsed >= 10200 && elapsed < 12200) {
    composerText = chat.m2.slice(0, Math.floor(Math.min(1, (elapsed - 10200) / 1800) * chat.m2.length));
  } else if (elapsed >= 17700 && elapsed < 19800) {
    composerText = chat.m3.slice(0, Math.floor(Math.min(1, (elapsed - 17700) / 1900) * chat.m3.length));
  } else if (elapsed >= 23700 && elapsed < 24900) {
    composerText = chat.m4.slice(0, Math.floor(Math.min(1, (elapsed - 23700) / 1050) * chat.m4.length));
  }

  const isBotTyping = botTyping1 || botTyping2 || botTyping3 || botTyping4;
  const updateLabel = botTyping2
    ? chat.upd2
    : botTyping3
      ? chat.upd3
      : botTyping4
        ? chat.upd4
        : chat.updDefault;
  const copy = previewIsArabic ? COPY.ar : COPY.en;

  return (
    <div
      ref={stageRef}
      className={'creation-film studio-stage' + (playing ? '' : ' is-paused')}
      role="region"
      aria-label="Interactive demo: chatting on WhatsApp with Teqrix to build and localize a live website in seconds"
      onClick={() => setPlaying((p) => !p)}
    >
      <div className="studio-window">
        {/* Frameless Split Workspace (No Browser Topbar) */}
        <div className="studio-body">
          {/* LEFT: Realistic WhatsApp Chat inside a Mobile Phone Frame */}
          <div className="wa-phone-slot">
            <div className="phone-frame">
              <div className="phone-screen">
                <div className="phone-statusbar" aria-hidden="true">
                  <span className="phone-time">10:41</span>
                  <div className="phone-island" />
                  <div className="phone-sys-icons">
                    <svg viewBox="0 0 18 12" width="14" height="9" fill="currentColor"><rect x="0" y="7" width="3" height="5" rx="0.8"/><rect x="4.5" y="4.5" width="3" height="7.5" rx="0.8"/><rect x="9" y="2" width="3" height="10" rx="0.8"/><rect x="13.5" y="0" width="3" height="12" rx="0.8"/></svg>
                    <svg viewBox="0 0 24 12" width="18" height="9" fill="none"><rect x="0.75" y="1" width="19.5" height="10" rx="2.5" stroke="currentColor" strokeWidth="1.4" opacity="0.5"/><rect x="2.5" y="2.7" width="15" height="6.6" rx="1.2" fill="currentColor"/><path d="M22 4v4a1.5 1.5 0 0 0 0-4z" fill="currentColor" opacity="0.55"/></svg>
                  </div>
                </div>
                <aside className="wa-panel" aria-label="WhatsApp conversation with Teqrix">
            <div className="wa-header">
              <div className="wa-avatar">
                <img src="/teqrix-icon.jpg" alt="Teqrix" />
                <i className="wa-online-dot" />
              </div>
              <div className="wa-contact">
                <div className="wa-name">
                  {siteIsAr ? 'تكريكس' : 'Teqrix'}
                  <svg className="wa-verified" viewBox="0 0 18 18" width="14" height="14" aria-hidden="true">
                    <circle cx="9" cy="9" r="9" fill="#25D366" />
                    <path d="M7.6 12.2L4.8 9.4l1.1-1.1 1.7 1.7 4.5-4.5 1.1 1.1-5.6 5.6z" fill="#fff" />
                  </svg>
                </div>
                <div className={'wa-status' + (isBotTyping ? ' is-typing' : '')}>
                  {isBotTyping ? chat.typing : chat.online}
                </div>
              </div>
              <div className="wa-header-icons" aria-hidden="true">
                <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.8">
                  <path d="M15 10l4.55-2.28A1 1 0 0 1 21 8.62v6.76a1 1 0 0 1-1.45.9L15 14M5 18h8a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2z" />
                </svg>
                <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" strokeWidth="1.8">
                  <path d="M22 16.92v3a2 2 0 0 1-2.18 2A19.8 19.8 0 0 1 3.1 5.18 2 2 0 0 1 5.11 3h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L9.1 10.9a16 16 0 0 0 4 4l1.26-1.26a2 2 0 0 1 2.11-.45c.91.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92z" />
                </svg>
              </div>
            </div>

            <div className="wa-messages" ref={chatRef} dir={siteIsAr ? 'rtl' : 'ltr'}>
              <div className="wa-date-pill">{chat.today}</div>

              {msg1Sent && (
                <div className="wa-bubble outgoing">
                  <p>{chat.m1}</p>
                  <span className="wa-meta">{chat.t1} <CheckDouble read={elapsed >= 3200} /></span>
                </div>
              )}

              {botTyping1 && (
                <div className="wa-bubble incoming typing-bubble">
                  <span className="typing-dots" aria-label="Teqrix is typing"><i /><i /><i /></span>
                </div>
              )}

              {botReply1 && (
                <div className="wa-bubble incoming">
                  <p>{chat.r1}</p>
                  <span className="wa-meta">{chat.t1}</span>
                </div>
              )}

              {msg2Sent && (
                <div className="wa-bubble outgoing">
                  <p>{chat.m2}</p>
                  <span className="wa-meta">{chat.t2} <CheckDouble read={elapsed >= 12600} /></span>
                </div>
              )}

              {botTyping2 && (
                <div className="wa-bubble incoming typing-bubble">
                  <span className="typing-dots" aria-label="Teqrix is typing"><i /><i /><i /></span>
                </div>
              )}

              {botReply2 && (
                <div className="wa-bubble incoming">
                  <p>{chat.r2}</p>
                  <span className="wa-meta">{chat.t2}</span>
                </div>
              )}

              {msg3Sent && (
                <div className="wa-bubble outgoing">
                  <p>{chat.m3}</p>
                  <span className="wa-meta">{chat.t2} <CheckDouble read={elapsed >= 20200} /></span>
                </div>
              )}

              {botTyping3 && (
                <div className="wa-bubble incoming typing-bubble">
                  <span className="typing-dots" aria-label="Teqrix is typing"><i /><i /><i /></span>
                </div>
              )}

              {botReply3 && (
                <div className="wa-bubble incoming">
                  <p>{chat.r3}</p>
                  <span className="wa-meta">{chat.t3}</span>
                </div>
              )}

              {msg4Sent && (
                <div className="wa-bubble outgoing">
                  <p>{chat.m4}</p>
                  <span className="wa-meta">{chat.t3} <CheckDouble read={elapsed >= 25200} /></span>
                </div>
              )}

              {botTyping4 && (
                <div className="wa-bubble incoming typing-bubble">
                  <span className="typing-dots" aria-label="Teqrix is typing"><i /><i /><i /></span>
                </div>
              )}

              {botReply4 && (
                <div className="wa-bubble incoming">
                  <p>{chat.r4}</p>
                  <div className="wa-link-card">
                    <img
                      className="wa-link-thumb"
                      src="/demo/vela-hero.jpg"
                      alt=""
                      onLoad={() => {
                        if (chatRef.current) chatRef.current.scrollTop = chatRef.current.scrollHeight;
                      }}
                    />
                    <div>
                      <strong>{chat.linkTitle}</strong>
                      <span>{chat.linkSub}</span>
                    </div>
                  </div>
                  <span className="wa-meta">{chat.t3}</span>
                </div>
              )}
            </div>

            <div className="wa-composer" dir={siteIsAr ? 'rtl' : 'ltr'}>
              <div className="wa-input-box">
                <span className="wa-emoji" aria-hidden="true">☺</span>
                <span className={'wa-input-text' + (composerText ? ' has-text' : '')}>
                  {composerText || chat.placeholder}
                  {composerText && <i className="wa-caret" />}
                </span>
              </div>
              <div className={'wa-send-btn' + (composerText ? ' active' : '')} aria-hidden="true">
                <svg viewBox="0 0 24 24" width="15" height="15" fill="currentColor" style={siteIsAr ? { transform: 'scaleX(-1)' } : undefined}>
                  <path d="M2.01 21L23 12 2.01 3 2 10l15 2-15 2z" />
                </svg>
              </div>
            </div>
                </aside>
                <div className="phone-home-bar" aria-hidden="true"><span /></div>
              </div>
            </div>
          </div>

          {/* RIGHT: Full-Bleed Hyper-Realistic Live Website Preview */}
          <div className={'preview-panel' + (previewIsArabic ? ' is-rtl' : '')} dir={previewIsArabic ? 'rtl' : 'ltr'}>
            {!showSite ? (
              <div className="preview-empty">
                <div className="empty-orb-wrap">
                  <ThinkingOrb
                    state="solving"
                    size={64}
                    theme="light"
                    color="#18181b"
                    paused={!playing}
                  />
                </div>
                <div className="empty-badge">
                  <ThinkingOrb
                    state="solving"
                    size={20}
                    theme="light"
                    color="#18181b"
                    paused={!playing}
                  />
                  <span>{msg1Sent ? chat.buildingBadge : chat.readyBadge}</span>
                </div>
                <div className="skeleton-lines"><span /><span /><span /></div>
              </div>
            ) : (
              <div className="vela-viewport" ref={previewScrollRef}>
                {/* 1. Sky-Blue Cloud Hero */}
                <div className="vela-hero reveal-in">
                  <img className="vela-hero-bg" src="/demo/vela-hero.jpg" alt="Floating iced coffee cups in a bright blue sky" />
                  <div className="vela-watermark" aria-hidden="true">{copy.watermark}</div>

                  <div className="vela-nav">
                    <span className="vela-brand">{copy.brand}</span>
                    <div className="vela-nav-links">
                      {copy.nav.map((item) => (
                        <span key={item}>{item}</span>
                      ))}
                    </div>
                    <span className="vela-pill-white">{copy.findStore}</span>
                  </div>

                  <div className={'vela-hero-bottom' + (showHeroCopy ? ' visible' : '')}>
                    <h2>
                      {copy.heroTitle1}
                      <br />
                      {copy.heroTitle2}
                    </h2>
                    <div className="vela-hero-right">
                      <p>{copy.heroSub}</p>
                      <span className="vela-pill-black">{copy.heroCta}</span>
                    </div>
                  </div>
                </div>

                {/* 2. Fan Favorites Pastel Section */}
                <div className={'vela-favorites' + (showFavorites ? ' visible' : '')}>
                  <div className="vela-fav-header">
                    <h3>
                      {copy.favTitle1}
                      <br />
                      {copy.favTitle2}
                    </h3>
                    <span className="vela-pill-outline">{copy.seeAll}</span>
                  </div>
                  <div className="vela-cards-grid">
                    {copy.cards.map((card) => (
                      <div className={`vela-card ${card.tone}`} key={card.title}>
                        <div className="vela-card-copy">
                          <h4>{card.title}</h4>
                          <p>{card.desc}</p>
                          <span className="vela-card-btn">{card.cta}</span>
                        </div>
                        <div className="vela-card-media">
                          <img src={card.img} alt={card.title} />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* 3. Our Story Section (revealed after user asks in chat) */}
                {showStory && (
                  <div className="vela-story reveal-in">
                    <div className="vela-story-photo">
                      <img src="/demo/vela-hero.jpg" alt="vela iced coffee story" />
                    </div>
                    <div className="vela-story-copy">
                      <span className="vela-story-eyebrow">{copy.storyEyebrow}</span>
                      <h3>
                        {copy.storyTitle1}
                        <br />
                        {copy.storyTitle2}
                      </h3>
                      <p>{copy.storyText}</p>
                      <div className="vela-stats">
                        {copy.stats.map((s) => (
                          <div key={s.label}>
                            <strong>{s.val}</strong>
                            <span>{s.label}</span>
                          </div>
                        ))}
                      </div>
                      <span className="vela-pill-black">{copy.storyCta}</span>
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* Show ThinkingOrb overlay each time a chat is sent until the site update is ready */}
            {showSite && isBotTyping && (
              <div className="preview-updating-overlay" aria-live="polite">
                <div className="updating-card">
                  <ThinkingOrb state="solving" size={64} theme="light" color="#18181b" paused={!playing} />
                  <span>{updateLabel}</span>
                </div>
              </div>
            )}

            {/* Floating Language / Live Status Pill */}
            {switchedLang && (
              <div className="lang-toast pop-in">
                <span className="toast-dot" />
                {isPublished ? copy.toast : chat.langActive}
              </div>
            )}

            {/* Subtle Hover-Only Pause/Play Chip */}
            <button
              type="button"
              className="floating-play-chip"
              onClick={(e) => {
                e.stopPropagation();
                setPlaying((p) => !p);
              }}
              aria-label={playing ? 'Pause demo' : 'Play demo'}
            >
              {playing ? 'Ⅱ' : '▶'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function App() {
  const { isAr } = useLanguage();
  return (
    <main>
      <section className="natural-creation" aria-labelledby="creation-heading">
        <div className="yellow-glow glow-left" />
        <div className="yellow-glow glow-right" />
        <div className="section-intro">
          <h1 id="creation-heading">
            {isAr ? 'تطوير موقعك، ببساطة محادثة واتساب' : 'Software creation, as natural as texting'}
          </h1>
          <div className="section-copy">
            <p>
              {isAr ? (
                <>
                  تواصل مع فريق تكريكس على واتساب وشوف{' '}
                  <a href="#business-solutions">موقعك أو تطبيقك</a> يجهز قدامك — بالعربي والإنجليزي.
                </>
              ) : (
                <>
                  Chat with Teqrix on WhatsApp and watch your{' '}
                  <a href="#business-solutions">custom website &amp; mobile app</a> come to life in seconds—in any language.
                </>
              )}
            </p>
            <a
              className="get-started whatsapp-cta"
              href={
                isAr
                  ? 'https://wa.me/917356568111?text=%D8%A7%D9%84%D8%B3%D9%84%D8%A7%D9%85%20%D8%B9%D9%84%D9%8A%D9%83%D9%85%20%D8%AA%D9%83%D8%B1%D9%8A%D9%83%D8%B3%D8%8C%20%D8%AD%D8%A7%D8%A8%20%D8%A3%D8%B3%D9%88%D9%8A%20%D9%85%D9%88%D9%82%D8%B9.'
                  : 'https://wa.me/917356568111?text=Hey%20Teqrix%2C%20I%20want%20to%20build%20a%20website.'
              }
              target="_blank"
              rel="noreferrer"
              aria-label={isAr ? 'تواصل عبر واتساب' : 'Chat on WhatsApp with Teqrix'}
            >
              <svg className="wa-icon" viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
                <path d="M20.52 3.48A11.86 11.86 0 0 0 12.06 0C5.5 0 .16 5.34.16 11.9c0 2.1.55 4.15 1.6 5.95L0 24l6.33-1.66a11.84 11.84 0 0 0 5.73 1.46h.01c6.55 0 11.9-5.34 11.9-11.9 0-3.18-1.24-6.17-3.45-8.42ZM12.07 21.8h-.01a9.87 9.87 0 0 1-5.04-1.38l-.36-.21-3.76.99 1-3.66-.24-.38a9.85 9.85 0 0 1-1.51-5.26c0-5.45 4.44-9.89 9.91-9.89 2.65 0 5.13 1.03 7 2.9a9.83 9.83 0 0 1 2.9 7c0 5.45-4.44 9.89-9.89 9.89Zm5.43-7.41c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.49-1.77-1.66-2.07-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48s1.07 2.88 1.22 3.08c.15.2 2.1 3.21 5.09 4.5.71.31 1.27.49 1.7.63.72.23 1.37.2 1.88.12.57-.09 1.76-.72 2.01-1.41.25-.7.25-1.29.17-1.41-.07-.13-.27-.2-.57-.35Z" />
              </svg>
              <span>{isAr ? 'تواصل عبر واتساب' : 'Chat on WhatsApp'}</span>
            </a>
          </div>
        </div>
        <WhatsAppBuilderStage />
      </section>
    </main>
  );
}
