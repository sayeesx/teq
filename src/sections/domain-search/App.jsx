import { useRef, useState } from 'react';

export default function App() {
  const [idea, setIdea] = useState('');
  const input = useRef(null);

  function submitInquiry(event) {
    event.preventDefault();
    if (!idea.trim()) {
      input.current?.focus();
      return;
    }
    window.location.href = `mailto:hello@teqrix.com?subject=${encodeURIComponent('Project Inquiry: ' + idea.trim())}&body=${encodeURIComponent('Hi Teqrix team,\n\nI would like to discuss building: ' + idea.trim() + '\n')}`;
  }

  return (
    <main>
      <section className="domain-section" aria-labelledby="domain-heading">
        <h2 id="domain-heading">Have an idea? Build your next product with Teqrix</h2>
        <form className="domain-search" onSubmit={submitInquiry}>
          <input ref={input} type="text" aria-label="Tell us what you want to build" placeholder="Tell us about your website, mobile app, or software idea" value={idea} onChange={event => setIdea(event.target.value)} maxLength={120} autoComplete="off" />
          <button type="submit" aria-label="Start Inquiry">
            <span>Inquire</span>
            <svg className="search-arrow" width="13.5" height="13.5" viewBox="0.4 0.272 24.854 16.728" aria-hidden="true"><path d="M16.55 17h-3.536l7.31-7.14H.4V7.412h19.924l-7.31-7.14h3.536l8.704 8.364z" /></svg>
          </button>
        </form>
        <p className="domain-offer">Reach us directly at <a href="mailto:hello@teqrix.com">hello@teqrix.com</a> or call <a href="tel:+917356568111">+91 73565 68111</a> — Govt. Cyberpark, Kozhikode, Kerala.</p>
      </section>
    </main>
  );
}
