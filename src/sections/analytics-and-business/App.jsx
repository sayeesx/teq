import React, {useState} from 'react';
import { useLanguage } from '../../i18n/LanguageContext.jsx';

const cards = [
  {src:'https://assets.21st.dev/42nd/studio/b1e868efaf504fdc590641c49573ff8bf00f4c4f1df045de8f07ab524a76723b/assets/card-0.avif', title:'Subscriptions', titleAr:'إدارة الاشتراكات', width:330, short:true, alt:'Custom subscription management dashboard engineered by Teqrix'},
  {src:'https://assets.21st.dev/42nd/studio/b1e868efaf504fdc590641c49573ff8bf00f4c4f1df045de8f07ab524a76723b/assets/card-1.avif', title:'Marketing performance', titleAr:'أداء الحملات التسويقية', width:330, alt:'Marketing campaign analytics dashboard engineered by Teqrix'},
  {src:'https://assets.21st.dev/42nd/studio/b1e868efaf504fdc590641c49573ff8bf00f4c4f1df045de8f07ab524a76723b/assets/card-2.avif', title:'Traffic & behavior analysis', titleAr:'تحليل الزوار والسلوك', width:441, short:true, alt:'Product analytics dashboard with traffic, sessions, and device insights'},
  {src:'https://assets.21st.dev/42nd/studio/b1e868efaf504fdc590641c49573ff8bf00f4c4f1df045de8f07ab524a76723b/assets/card-3.avif', title:'Sales tracking', titleAr:'متابعة المبيعات', width:330, alt:'eCommerce sales tracking dashboard showing top products and revenue'},
  {src:'https://assets.21st.dev/42nd/studio/b1e868efaf504fdc590641c49573ff8bf00f4c4f1df045de8f07ab524a76723b/assets/card-4.avif', title:'Customer insights', titleAr:'رؤى وتقارير العملاء', width:483.75, short:true, alt:'Customer insights panel showing checkout rate and traffic patterns'},
  {src:'https://assets.21st.dev/42nd/studio/b1e868efaf504fdc590641c49573ff8bf00f4c4f1df045de8f07ab524a76723b/assets/card-5.avif', title:'Real-time analytics', titleAr:'إحصائيات فورية', width:330, alt:'Real-time analytics dashboard showing live users and app activity'},
  {src:'https://assets.21st.dev/42nd/studio/b1e868efaf504fdc590641c49573ff8bf00f4c4f1df045de8f07ab524a76723b/assets/card-6.avif', title:'Benchmarks report', titleAr:'مقارنة الأداء', width:326.25, short:true, alt:'Analytics benchmark report comparing performance metrics'},
  {src:'https://assets.21st.dev/42nd/studio/b1e868efaf504fdc590641c49573ff8bf00f4c4f1df045de8f07ab524a76723b/assets/card-7.avif', title:'Booking analytics', titleAr:'تقارير الحجوزات', width:331.5, alt:'Booking analytics dashboard showing appointment data and peak times'},
];
export default function App(){
  const { isAr } = useLanguage();
  const [paused,setPaused]=useState(false);
  return <main><section id="analytics" aria-labelledby="analytics-heading">
    <div className="intro">
      <h2 id="analytics-heading">{isAr ? 'ارصد الفرص واتخذ قراراتك بأرقام واضحة' : 'Spot the gaps, grab the opportunities'}</h2>
      <div className="description"><p>{isAr ? 'نجهز لك لوحات تحليلات وتقارير واضحة داخل موقعك أو تطبيقك لمتابعة المبيعات وسلوك العملاء بسهولة.' : 'We build custom analytics dashboards and actionable reporting into your software, websites, and mobile apps.'}</p>
      <a className="get-started" href="mailto:hello@teqrix.com?subject=Analytics%20%26%20Dashboard%20Inquiry" aria-label={isAr ? 'ابدأ مشروعك' : 'Get started with custom analytics'}><span>{isAr ? 'ابدأ مشروعك' : 'Start a Project'}</span><svg viewBox="0 0 12 8" aria-hidden="true"><path d="M7.755 8H6.09l3.44-3.36H.155V3.488H9.53L6.09.128h1.664l4.096 3.936L7.755 8Z"/></svg></a></div>
    </div>
    <div className="gallery" dir="ltr">
      <div className="track" style={{animationPlayState:paused?'paused':'running'}}>{[0,1].map(copy=><div className="card-group" key={copy} aria-hidden={copy===1?'true':undefined}>{cards.map(card=><figure className={card.short?'card short':'card'} style={{'--card-width':card.width}} key={card.title}><img src={card.src} alt={card.alt} draggable="false"/><figcaption dir={isAr ? 'rtl' : 'ltr'}>{isAr ? card.titleAr : card.title}</figcaption></figure>)}</div>)}</div>
      <button className="gallery-control" aria-label={paused?'Play':'Pause'} aria-pressed={paused} onClick={()=>setPaused(p=>!p)}><span className="sr-only">{paused?'Resume analytics gallery':'Pause analytics gallery'}</span></button>
    </div>
  </section></main>
}
