import {useEffect,useRef,useState} from 'react';

const projects = [
  {name:'Retail & D2C Store',image:'https://assets.21st.dev/42nd/studio/2ce53e94680187faec8c274faf678e8e85d639e77a279bb649008a0bf4d838f6/assets/store.avif',url:'mailto:hello@teqrix.com?subject=Retail%20eCommerce%20Project'},
  {name:'Creative Studio Web',image:'https://assets.21st.dev/42nd/studio/2ce53e94680187faec8c274faf678e8e85d639e77a279bb649008a0bf4d838f6/assets/artist.avif',url:'mailto:hello@teqrix.com?subject=Web%20Design%20Project'},
  {name:'Media & Publishing',image:'https://assets.21st.dev/42nd/studio/2ce53e94680187faec8c274faf678e8e85d639e77a279bb649008a0bf4d838f6/assets/blog.avif',url:'mailto:hello@teqrix.com?subject=Media%20Platform%20Project'},
  {name:'Enterprise Consulting',image:'https://assets.21st.dev/42nd/studio/2ce53e94680187faec8c274faf678e8e85d639e77a279bb649008a0bf4d838f6/assets/business.avif',url:'mailto:hello@teqrix.com?subject=Enterprise%20Web%20Project'},
  {name:'Hospitality & Events',image:'https://assets.21st.dev/42nd/studio/2ce53e94680187faec8c274faf678e8e85d639e77a279bb649008a0bf4d838f6/assets/wedding.avif',url:'mailto:hello@teqrix.com?subject=Hospitality%20App%20Project'}
];
const categories=['eCommerce','Mobile Apps','SaaS','Enterprise','Healthcare','Real Estate','FinTech'];
const positions=['active','next-1','next-2','prev-2','prev-1'];
export default function App(){
  const [active,setActive]=useState(3);
  const [paused,setPaused]=useState(false);
  const [manual,setManual]=useState(false);
  const touch=useRef(null);
  const change=(delta)=>{setManual(true);setActive(a=>(a+delta+5)%5)};
  useEffect(()=>{if(paused||manual)return;const timer=setInterval(()=>setActive(a=>(a+1)%5),2000);return()=>clearInterval(timer)},[paused,manual]);
  return <main><section className="templates" aria-labelledby="templates-title">
    <div className="intro">
      <h2 id="templates-title">Products built for<br/>any industry</h2>
      <div className="intro-right"><p>Custom web platforms and mobile experiences crafted<br className="desktop-break"/> for growing businesses across 12+ countries.</p>
        <div className="actions"><a className="get-started" href="mailto:hello@teqrix.com?subject=Start%20a%20Project">Start a Project</a><a className="all-templates" href="#showcase-title"><span>Client Showcase</span><svg width="14" height="14" viewBox="0 0 14 14" aria-hidden="true"><path d="M1 7h11M8 3l4 4-4 4" fill="none" stroke="currentColor"/></svg></a></div>
      </div>
    </div>
    <div className="gallery" aria-label="Teqrix project gallery" onKeyDown={e=>{if(e.key==='ArrowRight')change(1);if(e.key==='ArrowLeft')change(-1)}} onTouchStart={e=>{touch.current=e.touches[0].clientX}} onTouchEnd={e=>{if(touch.current!==null&&Math.abs(e.changedTouches[0].clientX-touch.current)>40)change(e.changedTouches[0].clientX<touch.current?1:-1);touch.current=null}}>
      <div className="cards">
      {projects.map((t,i)=><div className={'card '+positions[(i-active+5)%5]} key={t.name}><img src={t.image} alt={`${t.name} crafted by Teqrix`} draggable="false"/></div>)}
      </div>
      <button className="navigation previous" aria-label="previous" onClick={()=>change(-1)}><span aria-hidden="true">←</span></button>
      <button className="navigation next" aria-label="next" onClick={()=>change(1)}><span aria-hidden="true">→</span></button>
      <div className="center-interaction" onMouseEnter={()=>setPaused(true)} onMouseLeave={()=>setPaused(false)} onFocus={()=>setPaused(true)} onBlur={()=>setPaused(false)}>
        <div className="template-overlay"><div className="template-details"><span>{projects[active].name}</span><a href={projects[active].url} aria-label={`Inquire about ${projects[active].name}`}>Inquire</a></div></div>
      </div>
    </div>
    <nav className="categories" aria-label="Industries we serve">{categories.map(name=><a key={name} href={`mailto:hello@teqrix.com?subject=${encodeURIComponent(name + ' Project Inquiry')}`}>{name}</a>)}</nav>
  </section></main>
}
