import {useEffect,useRef} from 'react';
export default function App(){
 const section=useRef(null),glow=useRef(null);
 useEffect(()=>{const move=e=>{const r=section.current.getBoundingClientRect();const x=e.clientX/innerWidth*192-92,y=(e.clientY-r.top)/innerHeight*160-80.31;glow.current.style.transform=`translateX(${x}vw) translateY(${y}vw)`};window.addEventListener('pointermove',move,{passive:true});return()=>window.removeEventListener('pointermove',move)},[]);
 return <main><section className="invitation" ref={section} aria-labelledby="invitation-heading">
 <div className="base" aria-hidden="true"/><div className="drift green" aria-hidden="true"><div className="paint"/></div><div className="drift blue" aria-hidden="true"><div className="paint"/></div><div className="pointer-glow" ref={glow} aria-hidden="true"/><div className="fade" aria-hidden="true"/>
 <div className="content"><h2 id="invitation-heading">Ready to build with Teqrix?</h2>
 <a className="cta" href="mailto:hello@teqrix.com?subject=Start%20a%20Project%20with%20Teqrix" aria-label="Contact Teqrix to start your project"><span>Contact Us</span><svg aria-hidden="true" viewBox="0 0 12 8"><path d="M7.755 8H6.09l3.44-3.36H.155V3.488H9.53L6.09.128h1.664l4.096 3.936L7.755 8Z"/></svg></a></div>
 </section></main>
}
