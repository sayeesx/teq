import React, {useRef, useState} from 'react';
const cards = [
 {title:'AI & search visibility',image:'https://assets.21st.dev/42nd/studio/173bb3d9eed71b7fc33f34844c58f20de74081f9d7d395a04c9331e0f961ad6b/assets/geo.jpg',description:"Structured data, fast rendering, and semantic markup engineered so your brand stands out across modern search and AI platforms."},
 {title:'Social & omnichannel',image:'https://assets.21st.dev/42nd/studio/173bb3d9eed71b7fc33f34844c58f20de74081f9d7d395a04c9331e0f961ad6b/assets/social.jpg',description:'Connect your web and mobile apps with social channels, deep links, and shareable experiences that keep users coming back.'},
 {title:'Conversion-ready funnels',image:'https://assets.21st.dev/42nd/studio/173bb3d9eed71b7fc33f34844c58f20de74081f9d7d395a04c9331e0f961ad6b/assets/ads.jpg',description:'High-speed landing pages and clean attribution tracking built to maximize ROI on your Google and Meta ad campaigns.'},
 {title:'Lifecycle messaging',image:'https://assets.21st.dev/42nd/studio/173bb3d9eed71b7fc33f34844c58f20de74081f9d7d395a04c9331e0f961ad6b/assets/email.jpg',description:'Automated transactional emails, push notifications, and in-app messages engineered for retention and repeat engagement.'},
 {title:'Technical SEO',image:'https://assets.21st.dev/42nd/studio/173bb3d9eed71b7fc33f34844c58f20de74081f9d7d395a04c9331e0f961ad6b/assets/seo.jpg',description:'Core Web Vitals optimization, clean URLs, and server-ready architecture built in from day one to help you rank higher.'}
];
export default function App(){
 const [active,setActive]=useState(0); const locked=useRef(false); const touch=useRef(null);
 function step(delta){if(locked.current)return;locked.current=true;setActive(x=>(x+delta+5)%5);setTimeout(()=>locked.current=false,600)}
 return <section className="marketing" aria-labelledby="marketing-title">
  <div className="intro"><h2 id="marketing-title">Turn first launch into<br className="desktop-break"/> lasting growth</h2><div className="intro-copy"><p>Increase your digital reach with SEO-ready websites, high-converting apps, and integrated growth tools built for scaling businesses.</p><a className="cta" href="mailto:hello@teqrix.com?subject=Web%20%26%20Growth%20Inquiry" aria-label="Start growing with Teqrix"><span>Start a Project</span><svg viewBox="0 0 12 8" aria-hidden="true"><path d="M7.755 8H6.09l3.44-3.36H.155V3.488H9.53L6.09.128h1.664l4.096 3.936L7.755 8Z"/></svg></a></div></div>
  <div className="gallery" role="region" aria-label="Growth engineering carousel" onKeyDown={e=>{if(e.key==='ArrowRight')step(1);if(e.key==='ArrowLeft')step(-1)}} onTouchStart={e=>touch.current=e.touches[0].clientX} onTouchEnd={e=>{let dx=e.changedTouches[0].clientX-touch.current;if(Math.abs(dx)>30)step(dx<0?1:-1)}}>
   {cards.map((card,i)=>{let offset=(i-active+7)%5-2;return <article key={card.title} className={'card '+(offset===0?'active':Math.abs(offset)===1?'adjacent':'distant')} style={{'--offset':offset}} aria-hidden={offset!==0}><img src={card.image} alt={card.title+' preview'}/><div className="caption"><h3>{card.title}</h3><p>{card.description}</p></div></article>})}
   <div className="controls"><button className="previous" aria-label="previous" onClick={()=>step(-1)}/><button className="next" aria-label="next" onClick={()=>step(1)}/></div>
  </div><div className="dots" aria-hidden="true">{cards.map((_,i)=><span className={i===active?'selected':''} key={i}/>)}</div>
 </section>
}
