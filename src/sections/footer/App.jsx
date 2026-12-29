import {useState} from 'react';
import {footerData as data} from './footer-data';
const about=[{text:'hello@teqrix.com',href:'mailto:hello@teqrix.com'},{text:'+91 73565 68111',href:'tel:+917356568111'}];
const legal=[{text:'Terms of Use',href:'#teqrix-footer'},{text:'Privacy Policy',href:'#teqrix-footer'}];
function Link({link}) {return <a href={link.href} target={link.target||'_self'} rel={link.target==='_blank'?'noreferrer':undefined}>{link.text}</a>}
function Column({column,index}){
 const [open,setOpen]=useState(false);
 return <div className={'column'+(open?' is-open':'')}>
  <h2>{column.title}</h2>
  <button className="column-toggle" aria-expanded={open} aria-controls={'links-'+index} onClick={()=>setOpen(!open)}>{column.title}<svg aria-hidden="true" width="24" height="24" viewBox="0 0 24 24"><path d="M7 9.79a.5.5 0 0 1 .854-.353L12 13.584l4.146-4.147a.5.5 0 1 1 .708.708L12 14.998l-4.854-4.853A.5.5 0 0 1 7 9.79"/></svg></button>
  <ul id={'links-'+index} className="column-links" style={{'--expanded-height':(column.links.length+(index===4?2:0))*54+'px'}}>
   {index===4&&about.map(link=><li className="mobile-about" key={link.text}><Link link={link}/></li>)}
   {column.links.map(link=><li key={link.text}><Link link={link}/></li>)}
  </ul>
 </div>
}
export default function App(){return <footer id="teqrix-footer"><nav aria-label="Teqrix footer navigation">
 <div className="footer-main">
  <div className="footer-columns">{data.columns.map((column,index)=><Column key={column.title} column={column} index={index}/>)}</div>
  <div className="brand">
    <a className="logo" href="#top" aria-label="Teqrix logo, homepage" title="Teqrix">
      <img src="/teqrix-logo.avif" alt="Teqrix" style={{height:30,width:'auto',display:'block',objectFit:'contain',filter:'brightness(0)'}} />
    </a>
    <p>{data.description}</p>
    <p style={{marginTop:12,fontSize:13,lineHeight:1.6,color:'#333'}}>
      <strong>Headquarters:</strong><br/>
      Unit No. 2D, Second Floor, KSITIL Special Economic Zone, Sahya Building, Govt. Cyberpark, Kozhikode, Kerala 673016<br/>
      <strong>Other branches:</strong> Thrissur, Kerala · Bangalore, Karnataka
    </p>
    <ul className="about-links">{about.map(link=><li key={link.text}><Link link={link}/></li>)}</ul>
  </div>
 </div>
 <div className="footer-bottom"><div className="bottom-inner"><ul className="socials">{data.socials.map(s=><li key={s.label}><a href={s.href} aria-label={s.label} title={s.label==='twitter'?'Twitter':s.label.charAt(0).toUpperCase()+s.label.slice(1)} dangerouslySetInnerHTML={{__html:s.svg}}/></li>)}</ul><div className="legal"><ul>{legal.map(link=><li key={link.text}><Link link={link}/></li>)}</ul><span>© 2026 Teqrix. Registered in India.</span></div></div></div>
 </nav></footer>}
