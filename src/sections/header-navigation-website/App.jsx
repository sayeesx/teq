import React,{useEffect,useRef,useState} from 'react';
const contact='mailto:hello@teqrix.com?subject=Start%20a%20Project%20with%20Teqrix';
const whatsappBot='https://wa.me/917356568111?text=Hey%20Teqrix%2C%20I%20need%20a%20website%20built.';
const groups={
  Services:[
    ['DEVELOPMENT',
      ['Custom software','Tailored software systems engineered for your workflows.','#operations'],
      ['Web development','High-performance websites and full-stack web apps.','#creation-heading'],
      ['iOS & Android apps','Native and cross-platform mobile apps for growing businesses.','#manage-section'],
      ['UI/UX design','Human-centered interfaces built for conversion and clarity.','#templates-title'],
      ['API & cloud engineering','Scalable backends, microservices, and third-party integrations.','#foundations-title']
    ],
    ['SOLUTIONS',
      ['eCommerce platforms','Custom online storefronts, catalogs, and checkout flows.','#business-solutions'],
      ['SaaS applications','Multi-tenant web products built to scale globally.','#business-solutions'],
      ['Booking & scheduling','Appointment, dispatch, and reservation platforms.','#business-solutions'],
      ['CRM & ERP portals','Internal dashboards, lead pipelines, and automation.','#operations'],
      ['Analytics dashboards','Real-time KPIs, reporting, and business intelligence.','#analytics']
    ],
    ['ESSENTIALS',
      ['Cloud hosting & DevOps','99.99% uptime infrastructure and CI/CD pipelines.','#foundations-title'],
      ['Security & compliance','Enterprise encryption, audits, and 24/7 monitoring.','#foundations-title'],
      ['Support & maintenance','Dedicated engineering teams post-launch.','#faq-heading']
    ]
  ],
  Solutions:[
    ['PLATFORMS',
      ['Mobile app development','iOS, Android, React Native, and Flutter apps.','#manage-section'],
      ['Custom web portals','Customer portals, marketplaces, and B2B platforms.','#business-solutions'],
      ['Payment integrations','Razorpay, Stripe, subscriptions, and invoicing.','#business-solutions'],
      ['Workflow automation','Eliminate manual busywork across teams.','#operations']
    ],
    ['GROWTH',
      ['SEO & web performance','Fast load times and search-ready architecture.','#marketing-title'],
      ['Analytics & insights','Track user behavior, funnels, and retention.','#analytics'],
      ['Digital transformation','Modernize legacy software into cloud apps.','#foundations-title']
    ],
    ['GLOBAL DELIVERY',
      ['12+ countries served','Trusted by growing businesses worldwide.','#showcase-title'],
      ['Kozhikode HQ','Govt. Cyberpark, KSITIL SEZ, Kerala.','#teqrix-footer'],
      ['Thrissur & Bangalore','Regional engineering branches across South India.','#teqrix-footer']
    ]
  ],
  Company:[
    ['ABOUT TEQRIX',
      ['Our company','Software & mobile app development registered in India.','#teqrix-footer'],
      ['Client showcase','Explore products built for growing businesses.','#showcase-title']
    ],
    ['CONTACT',
      ['hello@teqrix.com','Email our team for project inquiries and quotes.',contact],
      ['+91 73565 68111','Speak directly with our solutions team.','tel:+917356568111']
    ],
    ['OFFICES',
      ['Kozhikode · Thrissur · Bangalore','Sahya Building, Govt. Cyberpark, Kozhikode 673016.','#teqrix-footer']
    ]
  ]
};
function Globe(){return <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor"><circle cx="12" cy="12" r="10"/><ellipse cx="12" cy="12" rx="4.8" ry="10"/><path d="M2 12h20M4 6.5h16M4 17.5h16"/></svg>}
function TeqrixLogo(){
  return (
    <img src="/teqrix-logo.avif" alt="Teqrix" style={{height:30,width:'auto',display:'block',objectFit:'contain',filter:'brightness(0)'}} />
  );
}
function AlphaVideo({paused,onToggle,onTime}){const video=useRef(),canvas=useRef();useEffect(()=>{const v=video.current,c=canvas.current,gl=c.getContext('webgl',{alpha:true,premultipliedAlpha:false});if(!gl)return;const shader=(type,src)=>{let s=gl.createShader(type);gl.shaderSource(s,src);gl.compileShader(s);return s};const p=gl.createProgram();gl.attachShader(p,shader(gl.VERTEX_SHADER,'attribute vec2 a;varying vec2 uv;void main(){uv=(a+1.0)/2.0;gl_Position=vec4(a,0.,1.);}'));gl.attachShader(p,shader(gl.FRAGMENT_SHADER,'precision mediump float;varying vec2 uv;uniform sampler2D tex;void main(){vec2 q=vec2(uv.x,clamp(1.-uv.y,.00082,.99918));vec3 rgb=texture2D(tex,vec2(q.x,q.y*.5)).rgb;float alpha=texture2D(tex,vec2(q.x,.5+q.y*.5)).r;if(alpha<.025||q.y<.008)alpha=0.;gl_FragColor=vec4(rgb,alpha);}'));gl.linkProgram(p);gl.useProgram(p);const b=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,b);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),gl.STATIC_DRAW);const a=gl.getAttribLocation(p,'a');gl.enableVertexAttribArray(a);gl.vertexAttribPointer(a,2,gl.FLOAT,false,0,0);const t=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,t);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);let id;const draw=()=>{if(v.readyState>=2){gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,v);gl.drawArrays(gl.TRIANGLE_STRIP,0,4);onTime(v.currentTime)}id=requestAnimationFrame(draw)};draw();v.play().catch(()=>{});return()=>cancelAnimationFrame(id)},[]);useEffect(()=>{if(paused)video.current.pause();else video.current.play().catch(()=>{})},[paused]);return <button className={'hero-media '+(paused?'paused':'')} onClick={onToggle} aria-label={paused?'Play product showcase':'Pause product showcase'} aria-pressed={!paused}><video ref={video} src="https://assets.21st.dev/42nd/studio/71464ef91b4689a70c35361790dfd58570907aa8e691ac4680c332d420416c15/assets/hero.mp4" crossOrigin="anonymous" muted playsInline loop preload="auto"/><canvas ref={canvas} width="2020" height="614"/><span className="play-state">{paused?'▶':'Ⅱ'}</span></button>}
export default function App(){
  const [menu, setMenu] = useState(null);
  const [phase, setPhase] = useState(0);
  const [paused, setPaused] = useState(false);
  const header = useRef();
  const handleTime = (t) => {
    const next = t < 2.45 ? 0 : t < 4.9 ? 1 : 2;
    setPhase((prev) => (prev === next ? prev : next));
  };
  useEffect(()=>{
    const key=e=>{if(e.key==='Escape')setMenu(null)};
    const click=e=>{if(!header.current?.contains(e.target))setMenu(null)};
    document.addEventListener('keydown',key);
    document.addEventListener('pointerdown',click);
    return()=>{document.removeEventListener('keydown',key);document.removeEventListener('pointerdown',click)};
  },[]);
  return <div id="reconstruction">
    <header ref={header}>
      <a className="logo" href="#top" aria-label="Teqrix logo, homepage"><TeqrixLogo/></a>
      <nav aria-label="Main menu">
        {Object.keys(groups).map(n=><button key={n} className={menu===n?'selected':''} aria-expanded={menu===n} onClick={()=>setMenu(menu===n?null:n)}>{n}<i/></button>)}
        <a href="#showcase-title">Portfolio</a>
        <a href="#faq-heading">FAQs</a>
        <span className="divider"/>
        <a href="#manage-section">Mobile Apps</a>
        <a href="#teqrix-footer">Contact</a>
      </nav>
      <div className="account">
        <button className="globe" aria-label="Regions served: 12+ countries globally" onClick={()=>setMenu(menu==='language'?null:'language')}><Globe/></button>
        <span className="divider"/>
        <a className="login" href="tel:+917356568111">+91 73565 68111</a>
        <a className="start" href={contact}>Start a Project</a>
      </div>
      {groups[menu]&&<>
        <div className="shade" onClick={()=>setMenu(null)}/>
        <div className={'mega '+(menu==='Services'?'product':menu==='Solutions'?'solutions':'resources')}>
          {groups[menu].map((g,i)=><div className={'menu-group group-'+i} key={g[0]}>
            <div className="group-title">{g[0]}</div>
            <div className="menu-items">{g.slice(1).map(([name,description,url])=><a key={name} href={url} onClick={()=>setMenu(null)}><strong>{name}</strong><p>{description}</p></a>)}</div>
          </div>)}
          <a className="menu-bottom" href={contact} onClick={()=>setMenu(null)}>
            <strong>{menu==='Services'?'Request a custom quote':menu==='Solutions'?'Explore enterprise engineering':'Talk to our Kozhikode HQ'} →</strong>
            <span>{menu==='Services'?'Custom software, websites, and iOS & Android apps tailored to your roadmap.':menu==='Solutions'?'Registered in India. Serving clients globally across 12+ countries.':'hello@teqrix.com · +91 73565 68111'}</span>
          </a>
        </div>
      </>}
      {menu==='language'&&<div className="languages">
        <button className="language-close" aria-label="Close regions list" onClick={()=>setMenu(null)}>×</button>
        {['India (HQ — Kozhikode)','Thrissur, Kerala','Bangalore, Karnataka','United States','United Kingdom','United Arab Emirates','Saudi Arabia','Qatar','Singapore','Australia','Canada','Germany'].map(l=><button key={l} onClick={()=>setMenu(null)}>{l}</button>)}
      </div>}
    </header>
    <main id="top" className={paused?'is-paused':''}>
      <div className="glow" style={{'--glowA':phase===0?'#8ccee9':phase===1?'#ffe8ab':'#b4ecd3','--glowB':phase===0?'#a7f0ff':phase===1?'#ffe1ff':'#c2f3b3'}}><div className="glow-blur"><div className="orbit">{[0,1,2,3,4,5,6].map(i=><div key={i} className={"orb orb-"+i}/>)}</div></div></div>
      <div className="hero-copy">
        <h1>Websites, apps &amp; software <br/>built without the wait.</h1>
        <h2>Custom web platforms and iOS &amp; Android apps—shipped fast by a team you can actually text.</h2>
        <div className="hero-actions">
          <a className="cta" href={contact}>Start a Project<span> →</span></a>
          <a className="cta-whatsapp" href={whatsappBot} target="_blank" rel="noreferrer">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M20.52 3.48A11.86 11.86 0 0 0 12.06 0C5.5 0 .16 5.34.16 11.9c0 2.1.55 4.15 1.6 5.95L0 24l6.33-1.66a11.84 11.84 0 0 0 5.73 1.46h.01c6.55 0 11.9-5.34 11.9-11.9 0-3.18-1.24-6.17-3.45-8.42ZM12.07 21.8h-.01a9.87 9.87 0 0 1-5.04-1.38l-.36-.21-3.76.99 1-3.66-.24-.38a9.85 9.85 0 0 1-1.51-5.26c0-5.45 4.44-9.89 9.91-9.89 2.65 0 5.13 1.03 7 2.9a9.83 9.83 0 0 1 2.9 7c0 5.45-4.44 9.89-9.89 9.89Zm5.43-7.41c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.49-1.77-1.66-2.07-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48s1.07 2.88 1.22 3.08c.15.2 2.1 3.21 5.09 4.5.71.31 1.27.49 1.7.63.72.23 1.37.2 1.88.12.57-.09 1.76-.72 2.01-1.41.25-.7.25-1.29.17-1.41-.07-.13-.27-.2-.57-.35Z"/></svg>
            Start a site on WhatsApp
          </a>
        </div>
        <p>Registered in India. Serving clients globally across 12+ countries.</p>
      </div>
      <AlphaVideo paused={paused} onToggle={()=>setPaused(!paused)} onTime={handleTime}/>
      <div className="numbers">
        <div><b>12+</b><span>Countries served globally</span></div>
        <div><b>3</b><span>Offices across South India</span></div>
      </div>
    </main>
  </div>
}
