import {useEffect, useRef, useState} from 'react';
import './style.css';
import { useLanguage } from '../../i18n/LanguageContext.jsx';

const customers = [
 {name:'Kangaroo',url:'mailto:hello@teqrix.com?subject=Portfolio%20Inquiry',video:'https://assets.21st.dev/42nd/studio/5c91edd3d007e61eca525a0d045f93481932340977af1151c15c8afe0c679137/assets/kangaroo.mp4',poster:'https://assets.21st.dev/42nd/studio/5c91edd3d007e61eca525a0d045f93481932340977af1151c15c8afe0c679137/assets/kangaroo.jpg',x:-57.6,y:272.4,w:360.75,h:362.25,min:.15,start:25,end:57,round:true},
 {name:'Studio Motion',url:'mailto:hello@teqrix.com?subject=Portfolio%20Inquiry',video:'https://assets.21st.dev/42nd/studio/5c91edd3d007e61eca525a0d045f93481932340977af1151c15c8afe0c679137/assets/chanelle.mp4',poster:'https://assets.21st.dev/42nd/studio/5c91edd3d007e61eca525a0d045f93481932340977af1151c15c8afe0c679137/assets/chanelle.jpg',x:235.5,y:168.75,w:120,h:206.25,min:.6,start:0,end:43},
 {name:'Invade & Interno',url:'mailto:hello@teqrix.com?subject=Portfolio%20Inquiry',video:'https://assets.21st.dev/42nd/studio/5c91edd3d007e61eca525a0d045f93481932340977af1151c15c8afe0c679137/assets/invade.mp4',poster:'https://assets.21st.dev/42nd/studio/5c91edd3d007e61eca525a0d045f93481932340977af1151c15c8afe0c679137/assets/invade.jpg',x:877.5,y:234.73,w:110.875,h:154.078,min:.6,start:0,end:43},
 {name:'Keta Commerce',url:'mailto:hello@teqrix.com?subject=Portfolio%20Inquiry',image:'https://assets.21st.dev/42nd/studio/5c91edd3d007e61eca525a0d045f93481932340977af1151c15c8afe0c679137/assets/keta.jpg',x:1038,y:63.73,w:451.5,h:280.5,min:.34,start:23,end:63},
 {name:'Fork N’ Film',url:'mailto:hello@teqrix.com?subject=Portfolio%20Inquiry',image:'https://assets.21st.dev/42nd/studio/5c91edd3d007e61eca525a0d045f93481932340977af1151c15c8afe0c679137/assets/fork.jpg',x:240,y:663.31,w:193.5,h:213,min:.3,start:0,end:23},
 {name:'Cherry & Mint',url:'mailto:hello@teqrix.com?subject=Portfolio%20Inquiry',image:'https://assets.21st.dev/42nd/studio/5c91edd3d007e61eca525a0d045f93481932340977af1151c15c8afe0c679137/assets/cherry.jpg',x:477,y:760.8,w:90,h:155.25,min:.15,start:0,end:10},
 {name:'Pausania Digital',url:'mailto:hello@teqrix.com?subject=Portfolio%20Inquiry',image:'https://assets.21st.dev/42nd/studio/5c91edd3d007e61eca525a0d045f93481932340977af1151c15c8afe0c679137/assets/calvin.jpg',x:1098.765,y:732.31,w:140.25,h:195.75,min:.15,start:0,end:15},
 {name:'Zych Platform',url:'mailto:hello@teqrix.com?subject=Portfolio%20Inquiry',video:'https://assets.21st.dev/42nd/studio/5c91edd3d007e61eca525a0d045f93481932340977af1151c15c8afe0c679137/assets/kevin.mp4',poster:'https://assets.21st.dev/42nd/studio/5c91edd3d007e61eca525a0d045f93481932340977af1151c15c8afe0c679137/assets/kevin.jpg',x:1175.23,y:554.28,w:367.188,h:249.109,min:.6,start:0,end:43},
];

function Customer({customer:c, progress, unit}) {
 const video = useRef(null);
 const [paused,setPaused]=useState(false);
 const virtualTop=900-progress*1012.5;
 const viewProgress=(900-virtualTop-c.y)/(900+c.h)*100;
 const fraction=Math.max(0,Math.min(1,(viewProgress-c.start)/(c.end-c.start)));
 const scale=c.min+(1-c.min)*fraction;
 const toggle=()=>{const el=video.current;if(!el)return;if(el.paused){el.play().catch(()=>{});setPaused(false)}else{el.pause();setPaused(true)}};
 return <article className={`customer ${c.round?'round':''} ${paused?'paused':''}`} style={{left:c.x*unit,top:c.y*unit,width:c.w*unit,height:c.h*unit,'--scale':scale}} tabIndex={0} aria-label={c.name}>
   <div className="media" style={{borderRadius:c.round?'50%':10*unit}}>
    {c.video ? <button className="video-toggle" onClick={toggle} aria-label={`${paused?'Play':'Pause'} ${c.name} video`} aria-pressed={!paused}>
      <video ref={video} src={c.video} poster={c.poster} autoPlay muted loop playsInline preload="auto" />
      <span className="play-symbol" aria-hidden="true"><svg viewBox="0 0 62 62"><circle cx="31" cy="31" r="31"/><path d="M25 21 43 31 25 41Z" fill="white"/></svg></span>
    </button> : <img src={c.image} alt={`${c.name} project showcase`} />}
   </div>
   <a className="customer-label" href={c.url}>{c.name}<span aria-hidden="true">›</span></a>
 </article>
}
export default function App(){
 const { isAr } = useLanguage();
 const section=useRef(null);
 const [unit,setUnit]=useState(()=>window.innerWidth/1440);
 const [progress,setProgress]=useState(0.5);
 useEffect(()=>{
  let rafId = 0;
  const onResize=()=>{
    const el=section.current;
    if(!el)return;
    setUnit(el.clientWidth/1440);
  };
  const update=()=>{
    rafId = 0;
    const el=section.current;
    if(!el)return;
    const rect=el.getBoundingClientRect();
    if(rect.bottom < -100 || rect.top > window.innerHeight + 100) return;
    const total=el.offsetHeight+window.innerHeight;
    const scrolled=window.innerHeight-rect.top;
    setProgress(Math.max(0,Math.min(1,scrolled/Math.max(1,total))));
  };
  const onScroll=()=>{
    if(!rafId) rafId = requestAnimationFrame(update);
  };
  onResize();
  update();
  window.addEventListener('resize',onResize,{passive:true});
  window.addEventListener('scroll',onScroll,{passive:true});
  return()=>{
    if(rafId) cancelAnimationFrame(rafId);
    window.removeEventListener('resize',onResize);
    window.removeEventListener('scroll',onScroll);
  };
 },[]);
 return <main><section ref={section} className="showcase" dir="ltr" aria-labelledby="showcase-title" style={{'--unit':unit}}>
   <div className="gallery">{customers.map(c=><Customer key={c.name} customer={c} progress={progress} unit={unit}/>)}</div>
   <div className="intro" dir={isAr ? 'rtl' : 'ltr'}>
    <h1 id="showcase-title">{isAr ? 'شغلك في أيدٍ أمينة' : 'You’re in good company'}</h1>
    <p>{isAr ? 'نخدم شركات ومتاجر في الخليج وأكثر من 12 دولة.' : 'Serving clients globally across 12+ countries.'}</p>
    <a className="explore" href="https://wa.me/917356568111" target="_blank" rel="noreferrer"><span>{isAr ? 'ابدأ مشروعك' : 'Start Your Project'}</span><svg aria-hidden="true" viewBox="0 0 12 8"><path d="M7.755 8H6.09l3.44-3.36H.155V3.488H9.53L6.09.128h1.664l4.096 3.936L7.755 8Z"/></svg></a>
   </div>
 </section></main>
}
