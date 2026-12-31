import React, {useEffect,useRef,useState} from 'react';
import './style.css';
import { useLanguage } from '../../i18n/LanguageContext.jsx';

const wordsEn=['engineering partner','mobile app team','web design studio','product strategist','dedicated developers','growth catalyst','engineering partner'];
const wordsAr=['شريكك التقني','فريق تطبيقات الجوال','استوديو تصميم المواقع','فريق البرمجة الخاص','مطورون مخصصون لك','شريك نمو أعمالك','شريكك التقني'];

const promptsEn=[['Build an iOS & Android app',63,134,190],['Launch a custom web portal',302,208,195],['Integrate payment gateways',-115,382,195],['Scale our cloud API',48,453,145],['Improve site SEO & speed',785,97,178],['Connect our CRM & ERP',666,730,175],['Design a SaaS dashboard',1136,788,180],['Automate order & booking workflows',1102,556,245],['Ship cross-platform Flutter',1410,627,185],['Modernize legacy software',1060,264,185],['Build an eCommerce platform',1270,60,205],['Redesign our company site',372,497,190]];
const promptsAr=[['تطبيق iOS وAndroid لمتجري',63,134,190],['موقع تعريفي لشركتنا',302,208,195],['ربط مدى وApple Pay',-115,382,195],['لوحة تحكم لإدارة الطلبات',48,453,145],['تحسين سرعة الموقع وSEO',785,97,178],['ربط نظام CRM مع الموقع',666,730,175],['تصميم منصة حجز مواعيد',1136,788,180],['أتمتة الفواتير والإشعارات',1102,556,245],['تطوير تطبيق Flutter سريع',1410,627,185],['تحديث نظامنا القديم',1060,264,185],['إطلاق متجر إلكتروني متكامل',1270,60,205],['تطوير واجهة مستخدم حديثة',372,497,190]];

export default function App(){
 const { isAr } = useLanguage();
 const words = isAr ? wordsAr : wordsEn;
 const prompts = isAr ? promptsAr : promptsEn;
 const section=useRef(null),eyes=useRef(null),bubbleRefs=useRef([]);const [paused,setPaused]=useState(false);const [scale,setScale]=useState(1);
 useEffect(()=>{const resize=()=>setScale(section.current.clientWidth/1440);resize();window.addEventListener('resize',resize);return()=>window.removeEventListener('resize',resize)},[]);
 useEffect(()=>{
   const el=section.current;
   if(!el)return;
   let visible=true,frame=0;
   const start=performance.now();
   const loop=now=>{
     if(!visible){frame=0;return;}
     const t=((now-start)%50000)/50000;
     prompts.forEach((p,i)=>{
       const width=p[3],span=1440+width;
       let x=((p[1]+width-t*span)%span+span)%span-width;
       if(bubbleRefs.current[i])bubbleRefs.current[i].style.transform=`translateX(${x}px)`;
     });
     frame=requestAnimationFrame(loop);
   };
   const io=typeof IntersectionObserver!=='undefined'?new IntersectionObserver(([entry])=>{
     visible=entry.isIntersecting;
     if(visible&&!frame)frame=requestAnimationFrame(loop);
   },{threshold:0.02}):null;
   if(io)io.observe(el);
   frame=requestAnimationFrame(loop);
   return()=>{if(frame)cancelAnimationFrame(frame);if(io)io.disconnect();};
 },[isAr]);
 useEffect(()=>{const move=e=>{if(!eyes.current)return;eyes.current.style.transform=`translate(${(e.clientX/innerWidth*2-1)*12}px, ${(e.clientY/innerHeight*2-1)*12}px)`};window.addEventListener('pointermove',move);return()=>window.removeEventListener('pointermove',move)},[]);
 return <main><section ref={section} className="aria-section" aria-label={isAr ? 'تعرّف على تكريكس' : 'Meet Teqrix'} style={{height:862.5*scale}}><div className="scene" dir="ltr" style={{transform:`scale(${scale})`}}>
 <div className="prompts" aria-hidden="true">{prompts.map((p,i)=><div ref={el=>bubbleRefs.current[i]=el} className="prompt" dir={isAr ? 'rtl' : 'ltr'} key={p[0]} style={{top:p[2],transform:`translateX(${p[1]}px)`}}><span>{p[0]}</span></div>)}</div>
 <div className="green-haze"/><div className="white-haze"/>
 <div className="face" aria-hidden="true"><div className="eyes" ref={eyes}><i/><i/></div></div>
 <h1 dir={isAr ? 'rtl' : 'ltr'}>{isAr ? 'تعرّف على تكريكس،' : 'Meet Teqrix, your'}<br/><button aria-label="Toggle Animation" aria-pressed={paused} onClick={()=>setPaused(p=>!p)} className={'word-window '+(paused?'paused':'')}><span className="word-slider">{words.map((w,i)=><span key={i}>{w}</span>)}</span></button></h1>
 <a className="get-started" href="https://wa.me/917356568111" target="_blank" rel="noreferrer" aria-label={isAr ? 'تواصل معنا' : 'Start building with Teqrix'}><span>{isAr ? 'تواصل معنا' : 'Talk to Us'}</span><svg width="17" height="12" viewBox="0 0 12 8" aria-hidden="true"><path d="M7.755 8H6.09l3.44-3.36H.155V3.488H9.53L6.09.128h1.664l4.096 3.936L7.755 8Z"/></svg></a>
 </div></section></main>
}
