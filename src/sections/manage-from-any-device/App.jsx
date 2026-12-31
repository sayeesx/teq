import React, {useEffect,useRef,useState} from 'react';
import { useLanguage } from '../../i18n/LanguageContext.jsx';

function MediaCard({type, active, title, children}) {
  const video=useRef(null);
  const [manuallyPaused,setManuallyPaused]=useState(false);
  useEffect(()=>{const v=video.current;if(!v)return;if(active&&!manuallyPaused)v.play().catch(()=>{});else v.pause();},[active,manuallyPaused]);
  const toggle=()=>{const v=video.current; if(v.paused){setManuallyPaused(false);v.play().catch(()=>{});}else {setManuallyPaused(true);v.pause();}};
  return <article className={`card ${type}`}>
    <button className="media" onClick={toggle} aria-label={`${title}: play or pause video`}>
      <video ref={video} src={type==='phone'?'https://assets.21st.dev/42nd/studio/19f33f73f80478e529d4d98f48dbe9c48cecc76bbd01d77765c35963b9269044/assets/phone.mp4':'https://assets.21st.dev/42nd/studio/19f33f73f80478e529d4d98f48dbe9c48cecc76bbd01d77765c35963b9269044/assets/dashboard.mp4'} muted loop playsInline preload="auto" />
    </button>
    <div className="caption"><h3>{title}</h3><p>{children}</p></div>
  </article>;
}
export default function App(){
  const { isAr } = useLanguage();
  const section=useRef(null);
  const [phoneActive,setPhoneActive]=useState(false);
  useEffect(()=>{
    let rafId=0;
    const update=()=>{
      rafId=0;
      if(!section.current)return;
      const y=section.current.getBoundingClientRect().top;
      setPhoneActive(prev=>{const next=y<-140;return prev===next?prev:next;});
    };
    const onScroll=()=>{if(!rafId)rafId=requestAnimationFrame(update);};
    update();
    window.addEventListener('scroll',onScroll,{passive:true});
    return()=>{if(rafId)cancelAnimationFrame(rafId);window.removeEventListener('scroll',onScroll);};
  },[]);
  return <main><section ref={section} id="manage-section" className={phoneActive?'phone-active':''}>
    <header className="intro">
      <h2>{isAr ? <>تطبيقات الجوال والويب،<br/>تشتغل بتناغم واحد</> : <>iOS, Android &amp; Web,<br/>built to work as one</>}</h2>
      <div className="summary">
        <p>{isAr ? 'من تطبيقات الآيفون والأندرويد إلى لوحات التحكم على الويب، نضمن لك تجربة سلسة على كل جهاز.' : 'From native mobile apps to powerful web dashboards, we craft seamless software experiences across every device.'}</p>
        <a className="cta" href="mailto:hello@teqrix.com?subject=Mobile%20App%20Development%20Inquiry"><span>{isAr ? 'ابدأ مشروعك' : 'Start a Project'}</span><svg viewBox="0 0 12 8" aria-hidden="true"><path d="M7.755 8H6.09l3.44-3.36H.155V3.488H9.53L6.09.128h1.664l4.096 3.936L7.755 8Z"/></svg></a>
      </div>
    </header>
    <div className="scroll-stage"><div className="cards">
      <MediaCard type="phone" title={isAr ? 'تطبيقات iOS وAndroid' : 'iOS & Android Apps'} active={phoneActive}>
        {isAr ? 'تطبيقات سريعة وسهلة الاستخدام جاهزة لـ App Store وGoogle Play، تبقيك على تواصل مباشر مع عملائك.' : 'Fast, intuitive mobile applications engineered for App Store and Google Play, keeping your users connected in real time.'}
      </MediaCard>
      <MediaCard type="dashboard" title={isAr ? 'لوحات تحكم الويب' : 'Web Dashboards'} active={!phoneActive}>
        {isAr ? 'لوحة إدارة مركزية تجمع الطلبات، التقارير ومهام فريقك بوضوح من أي متصفح.' : 'One central hub that brings operations, analytics, and team workflows into focus from any desktop browser.'}
      </MediaCard>
    </div></div>
  </section></main>;
}
