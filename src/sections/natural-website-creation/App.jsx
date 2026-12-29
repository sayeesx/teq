import { useEffect, useRef, useState } from 'react';
import { ThinkingOrb } from 'thinking-orbs';

const MSG_1 = "need a site for my iced coffee brand, vela. blue sky vibe with cold drinks";
const MSG_2 = "nice. can u add our story part under the drinks?";
const MSG_3 = "also we sell in dubai, can u make it arabic?";
const MSG_4 = "looks good, let's launch it";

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
  const [elapsed, setElapsed] = useState(0);
  const [playing, setPlaying] = useState(true);
  const chatRef = useRef(null);
  const previewScrollRef = useRef(null);

  useEffect(() => {
    if (!playing) return;
    let rafId;
    let last = performance.now();
    const tick = (now) => {
      const dt = now - last;
      last = now;
      setElapsed((prev) => (prev + dt) % LOOP_MS);
      rafId = requestAnimationFrame(tick);
    };
    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [playing]);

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
  const isArabic = elapsed >= 21650;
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

  // Choreographed smooth scroll of the live website preview
  const scrollPhase =
    elapsed < 7400
      ? 'top'
      : elapsed < 13950
        ? 'mid'
        : elapsed < 21650
          ? 'story'
          : elapsed < 25200
            ? 'top-ar'
            : 'mid-ar';

  useEffect(() => {
    const el = previewScrollRef.current;
    if (!el) return;
    if (scrollPhase === 'top') el.scrollTo({ top: 0, behavior: 'auto' });
    else if (scrollPhase === 'mid') el.scrollTo({ top: 210, behavior: 'smooth' });
    else if (scrollPhase === 'story') el.scrollTo({ top: 580, behavior: 'smooth' });
    else if (scrollPhase === 'top-ar') el.scrollTo({ top: 0, behavior: 'smooth' });
    else if (scrollPhase === 'mid-ar') el.scrollTo({ top: 220, behavior: 'smooth' });
  }, [scrollPhase]);

  // Live typing preview inside WhatsApp input
  let composerText = '';
  if (elapsed < 2800) {
    composerText = MSG_1.slice(0, Math.floor(Math.min(1, elapsed / 2550) * MSG_1.length));
  } else if (elapsed >= 10200 && elapsed < 12200) {
    composerText = MSG_2.slice(0, Math.floor(Math.min(1, (elapsed - 10200) / 1800) * MSG_2.length));
  } else if (elapsed >= 17700 && elapsed < 19800) {
    composerText = MSG_3.slice(0, Math.floor(Math.min(1, (elapsed - 17700) / 1900) * MSG_3.length));
  } else if (elapsed >= 23700 && elapsed < 24900) {
    composerText = MSG_4.slice(0, Math.floor(Math.min(1, (elapsed - 23700) / 1050) * MSG_4.length));
  }

  const isBotTyping = botTyping1 || botTyping2 || botTyping3 || botTyping4;
  const updateLabel = botTyping2
    ? 'Adding story section...'
    : botTyping3
      ? 'Switching to Arabic...'
      : botTyping4
        ? 'Publishing live...'
        : 'Updating site...';
  const copy = isArabic ? COPY.ar : COPY.en;

  return (
    <div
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
                  Teqrix
                  <svg className="wa-verified" viewBox="0 0 18 18" width="14" height="14" aria-hidden="true">
                    <circle cx="9" cy="9" r="9" fill="#25D366" />
                    <path d="M7.6 12.2L4.8 9.4l1.1-1.1 1.7 1.7 4.5-4.5 1.1 1.1-5.6 5.6z" fill="#fff" />
                  </svg>
                </div>
                <div className={'wa-status' + (isBotTyping ? ' is-typing' : '')}>
                  {isBotTyping ? 'typing...' : 'online'}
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

            <div className="wa-messages" ref={chatRef}>
              <div className="wa-date-pill">TODAY</div>

              {msg1Sent && (
                <div className="wa-bubble outgoing">
                  <p>{MSG_1}</p>
                  <span className="wa-meta">10:41 AM <CheckDouble read={elapsed >= 3200} /></span>
                </div>
              )}

              {botTyping1 && (
                <div className="wa-bubble incoming typing-bubble">
                  <span className="typing-dots" aria-label="Teqrix is typing"><i /><i /><i /></span>
                </div>
              )}

              {botReply1 && (
                <div className="wa-bubble incoming">
                  <p>Got it. Putting the first draft together.</p>
                  <span className="wa-meta">10:41 AM</span>
                </div>
              )}

              {msg2Sent && (
                <div className="wa-bubble outgoing">
                  <p>{MSG_2}</p>
                  <span className="wa-meta">10:42 AM <CheckDouble read={elapsed >= 12600} /></span>
                </div>
              )}

              {botTyping2 && (
                <div className="wa-bubble incoming typing-bubble">
                  <span className="typing-dots" aria-label="Teqrix is typing"><i /><i /><i /></span>
                </div>
              )}

              {botReply2 && (
                <div className="wa-bubble incoming">
                  <p>Added. Scrolled down so you can see it.</p>
                  <span className="wa-meta">10:42 AM</span>
                </div>
              )}

              {msg3Sent && (
                <div className="wa-bubble outgoing">
                  <p>{MSG_3}</p>
                  <span className="wa-meta">10:42 AM <CheckDouble read={elapsed >= 20200} /></span>
                </div>
              )}

              {botTyping3 && (
                <div className="wa-bubble incoming typing-bubble">
                  <span className="typing-dots" aria-label="Teqrix is typing"><i /><i /><i /></span>
                </div>
              )}

              {botReply3 && (
                <div className="wa-bubble incoming">
                  <p>Done. Switched to Arabic, full RTL.</p>
                  <span className="wa-meta">10:43 AM</span>
                </div>
              )}

              {msg4Sent && (
                <div className="wa-bubble outgoing">
                  <p>{MSG_4}</p>
                  <span className="wa-meta">10:43 AM <CheckDouble read={elapsed >= 25200} /></span>
                </div>
              )}

              {botTyping4 && (
                <div className="wa-bubble incoming typing-bubble">
                  <span className="typing-dots" aria-label="Teqrix is typing"><i /><i /><i /></span>
                </div>
              )}

              {botReply4 && (
                <div className="wa-bubble incoming">
                  <p>Live now at vela.teqrix.app</p>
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
                      <strong>vela — Cold Brew &amp; Iced Lattes</strong>
                      <span>vela.teqrix.app · Live</span>
                    </div>
                  </div>
                  <span className="wa-meta">10:43 AM</span>
                </div>
              )}
            </div>

            <div className="wa-composer">
              <div className="wa-input-box">
                <span className="wa-emoji" aria-hidden="true">☺</span>
                <span className={'wa-input-text' + (composerText ? ' has-text' : '')}>
                  {composerText || 'Message Teqrix...'}
                  {composerText && <i className="wa-caret" />}
                </span>
              </div>
              <div className={'wa-send-btn' + (composerText ? ' active' : '')} aria-hidden="true">
                <svg viewBox="0 0 24 24" width="15" height="15" fill="currentColor">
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
          <div className={'preview-panel' + (isArabic ? ' is-rtl' : '')} dir={isArabic ? 'rtl' : 'ltr'}>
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
                  <span>{msg1Sent ? 'Building vela...' : 'Ready for your message'}</span>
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
            {isArabic && (
              <div className="lang-toast pop-in">
                <span className="toast-dot" />
                {isPublished ? copy.toast : 'RTL · العربية Active'}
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
  return (
    <main>
      <section className="natural-creation" aria-labelledby="creation-heading">
        <div className="yellow-glow glow-left" />
        <div className="yellow-glow glow-right" />
        <div className="section-intro">
          <h1 id="creation-heading">Software creation, as natural as texting</h1>
          <div className="section-copy">
            <p>
              Chat with Teqrix on WhatsApp and watch your{' '}
              <a href="#business-solutions">custom website &amp; mobile app</a> come to life in seconds—in any language.
            </p>
            <a
              className="get-started"
              href="mailto:hello@teqrix.com?subject=Start%20a%20Project%20with%20Teqrix"
              aria-label="Start a project with Teqrix"
            >
              <span>Start a Project</span>
              <svg viewBox="0 0 12 8" width="12" height="8" aria-hidden="true">
                <path d="M7.755 8H6.09l3.44-3.36H.155V3.488H9.53L6.09.128h1.664l4.096 3.936L7.755 8Z" />
              </svg>
            </a>
          </div>
        </div>
        <WhatsAppBuilderStage />
      </section>
    </main>
  );
}
