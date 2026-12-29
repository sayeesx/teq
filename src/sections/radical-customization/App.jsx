import React, {useEffect,useRef} from 'react';
import './style.css';
const cards=[
 {title:'Product-first discovery',text:'Share your business goals in your own words and watch our engineering team shape them into a clear roadmap.',bg:'https://assets.21st.dev/42nd/studio/544825b5d91084b45570167f2c5bda74b35f866db9424691bc1aa3fe1e3f1fc5/assets/books.jpg',video:'https://assets.21st.dev/42nd/studio/544825b5d91084b45570167f2c5bda74b35f866db9424691bc1aa3fe1e3f1fc5/assets/vibe.mp4'},
 {title:'Pixel-perfect UI & UX',text:'Every screen across web, iOS, and Android is crafted with precision on a fluid, responsive design system.',bg:'https://assets.21st.dev/42nd/studio/544825b5d91084b45570167f2c5bda74b35f866db9424691bc1aa3fe1e3f1fc5/assets/blue.jpg',video:'https://assets.21st.dev/42nd/studio/544825b5d91084b45570167f2c5bda74b35f866db9424691bc1aa3fe1e3f1fc5/assets/drag.mp4'},
 {title:'Modular architecture',text:'Clean, reusable components, APIs, and cloud-native modules built to evolve as your business scales.',bg:'https://assets.21st.dev/42nd/studio/544825b5d91084b45570167f2c5bda74b35f866db9424691bc1aa3fe1e3f1fc5/assets/garden.jpg',video:'https://assets.21st.dev/42nd/studio/544825b5d91084b45570167f2c5bda74b35f866db9424691bc1aa3fe1e3f1fc5/assets/library.mp4'},
 {title:'Built for your brand',text:'Custom typography, colors, and native micro-interactions engineered to keep every product unmistakably yours.',bg:'https://assets.21st.dev/42nd/studio/544825b5d91084b45570167f2c5bda74b35f866db9424691bc1aa3fe1e3f1fc5/assets/lavender.jpg',video:'https://assets.21st.dev/42nd/studio/544825b5d91084b45570167f2c5bda74b35f866db9424691bc1aa3fe1e3f1fc5/assets/brand.mp4'}
];
function AlphaVideo({src,videoRef}) {
 const canvas=useRef(null);
 useEffect(()=>{
 const v=videoRef.current,c=canvas.current,gl=c.getContext('webgl',{alpha:true,premultipliedAlpha:false});
 if(!gl)return;
 const shader=(type,source)=>{const s=gl.createShader(type);gl.shaderSource(s,source);gl.compileShader(s);return s;};
 const p=gl.createProgram();gl.attachShader(p,shader(gl.VERTEX_SHADER,'attribute vec2 position; varying vec2 uv; void main(){gl_Position=vec4(position,0.,1.);uv=vec2((position.x+1.)*.5,(1.-position.y)*.5);}'));
 gl.attachShader(p,shader(gl.FRAGMENT_SHADER,'precision mediump float; uniform sampler2D image; varying vec2 uv; void main(){vec3 color=texture2D(image,vec2(uv.x,uv.y*.5)).rgb;float alpha=texture2D(image,vec2(uv.x,.5+uv.y*.5)).r;gl_FragColor=vec4(color,alpha);}'));
 gl.linkProgram(p);gl.useProgram(p);const b=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,b);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,-1,1,1,-1,1,1]),gl.STATIC_DRAW);const loc=gl.getAttribLocation(p,'position');gl.enableVertexAttribArray(loc);gl.vertexAttribPointer(loc,2,gl.FLOAT,false,0,0);
 const texture=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,texture);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);
 let frame;const draw=()=>{if(v.readyState>=2){gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,v);gl.drawArrays(gl.TRIANGLES,0,6);}frame=requestAnimationFrame(draw);};draw();return ()=>{cancelAnimationFrame(frame);gl.deleteTexture(texture);gl.deleteBuffer(b);gl.deleteProgram(p);};
 },[src]);
 return <><video ref={videoRef} src={src} crossOrigin="anonymous" muted playsInline loop preload="auto"/><canvas ref={canvas} width="540" height="480" aria-hidden="true"/></>;
}
function Card({card}){
 const video=useRef(null);
 const play=()=>video.current.play().catch(()=>{}),pause=()=>video.current.pause();
 return <article className="card" tabIndex="0" aria-label={card.title+' animation'} onMouseEnter={play} onMouseLeave={pause} onFocus={play} onBlur={pause} onClick={()=>video.current.paused?play():pause()} onKeyDown={e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();video.current.paused?play():pause();}}}>
 <img className="background" src={card.bg} alt=""/><AlphaVideo src={card.video} videoRef={video}/><div className="fade"/><div className="caption"><h3>{card.title}</h3><p>{card.text}</p></div>
 </article>;
}
export default function App(){
 const section=useRef(null),track=useRef(null);
 useEffect(()=>{const update=()=>{const w=innerWidth;const y=-section.current.getBoundingClientRect().top;const max=track.current.scrollWidth-w+w*.046875;const rate=w>900?.368885:max/(2900-innerHeight-w*.11927);const distance=Math.max(0,Math.min(max,(y-w*.11927)*rate));track.current.style.transform=`translate3d(${-distance}px,0,0)`;};update();window.addEventListener('scroll',update,{passive:true});window.addEventListener('resize',update);return()=>{window.removeEventListener('scroll',update);window.removeEventListener('resize',update);};},[]);
 return <main><section className="customization" ref={section}><div className="pin"><header><h2>Radical engineering,<br/> remarkably simple</h2><div className="intro"><p>Take control of every detail with <a href="#business-solutions">custom software &amp; apps</a> that never trade craft for delivery speed.</p><a className="start" href="mailto:hello@teqrix.com?subject=Custom%20Software%20Inquiry">Start a Project<span aria-hidden="true">→</span></a></div></header><div className="viewport"><div className="track" ref={track}>{cards.map(c=><Card key={c.title} card={c}/>)}</div></div></div></section></main>;
}
