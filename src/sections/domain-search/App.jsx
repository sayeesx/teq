import { useRef, useState } from 'react';
import { useLanguage } from '../../i18n/LanguageContext.jsx';

export default function App() {
  const { isAr } = useLanguage();
  const [idea, setIdea] = useState('');
  const input = useRef(null);

  function submitInquiry(event) {
    event.preventDefault();
    if (!idea.trim()) {
      input.current?.focus();
      return;
    }
    window.open(
      `https://wa.me/917356568111?text=${encodeURIComponent((isAr ? 'السلام عليكم تكريكس، فكرة مشروعي: ' : 'Hi Teqrix, I want to build: ') + idea.trim())}`,
      '_blank',
      'noopener,noreferrer'
    );
  }

  return (
    <main>
      <section className="domain-section" aria-labelledby="domain-heading">
        <h2 id="domain-heading">
          {isAr ? 'عندك فكرة مشروع؟ خلنا نبدأ تنفيذها معاً' : 'Have an idea? Build your next product with Teqrix'}
        </h2>
        <form className="domain-search" onSubmit={submitInquiry}>
          <input
            ref={input}
            type="text"
            aria-label={isAr ? 'اكتب فكرة موقعك أو تطبيقك' : 'Tell us what you want to build'}
            placeholder={isAr ? 'اكتب فكرة موقعك، متجرك أو تطبيقك هنا...' : 'Tell us about your website, mobile app, or software idea'}
            value={idea}
            onChange={event => setIdea(event.target.value)}
            maxLength={120}
            autoComplete="off"
          />
          <button type="submit" aria-label={isAr ? 'أرسل' : 'Start Inquiry'}>
            <span>{isAr ? 'تواصل' : 'Inquire'}</span>
            <svg className="search-arrow" width="13.5" height="13.5" viewBox="0.4 0.272 24.854 16.728" aria-hidden="true"><path d="M16.55 17h-3.536l7.31-7.14H.4V7.412h19.924l-7.31-7.14h3.536l8.704 8.364z" /></svg>
          </button>
        </form>
        <p className="domain-offer">
          {isAr ? (
            <>تواصل معنا مباشرة عبر <a href="mailto:hello@teqrix.com">hello@teqrix.com</a> أو اتصل على <a dir="ltr" href="tel:+917356568111">+91 73565 68111</a>.</>
          ) : (
            <>Reach us directly at <a href="mailto:hello@teqrix.com">hello@teqrix.com</a> or call <a href="tel:+917356568111">+91 73565 68111</a> — Govt. Cyberpark, Kozhikode, Kerala.</>
          )}
        </p>
      </section>
    </main>
  );
}
