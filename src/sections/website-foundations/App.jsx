import {useState} from 'react';

const foundations = [
  {title:'Reliability',link:'Cloud-native architecture',url:'#teqrix-footer',text:' engineered for 99.99% uptime and lightning-fast load times gives your users a consistently smooth experience worldwide.',image:'https://assets.21st.dev/42nd/studio/fef55b40b56694971ed03928e34f465ef9843a87fa9edf5e18704371a15056ad/assets/reliability.jpg',alt:'Fast website and app performance powered by Teqrix cloud engineering'},
  {title:'Security',link:'Enterprise-grade security',url:'#teqrix-footer',text:', end-to-end data encryption and proactive monitoring keep your software, and your customers, safe around the clock.',image:'https://assets.21st.dev/42nd/studio/fef55b40b56694971ed03928e34f465ef9843a87fa9edf5e18704371a15056ad/assets/security.jpg',alt:'Enterprise-grade software security and data encryption'},
  {title:'Expert core',link:'Clean code & SEO',url:'#teqrix-footer',text:' and modern accessibility standards are engineered into every product’s DNA so you get discovered and trusted faster.',image:'https://assets.21st.dev/42nd/studio/fef55b40b56694971ed03928e34f465ef9843a87fa9edf5e18704371a15056ad/assets/expert.jpg',alt:'Clean engineering, technical SEO and accessibility'},
  {title:'Scalability',link:'Full-stack integrations',url:'#teqrix-footer',text:' connect your websites, mobile apps, and business tools seamlessly so operations run smoothly as you grow.',image:'https://assets.21st.dev/42nd/studio/fef55b40b56694971ed03928e34f465ef9843a87fa9edf5e18704371a15056ad/assets/functionality.jpg',alt:'Scalable web and mobile application architecture'}
];
export default function App(){
  const [active,setActive]=useState(0);
  return <main><section className="foundations" aria-labelledby="foundations-title">
    <header className="intro">
      <h2 id="foundations-title">Build your product on<br/>unshakeable foundations</h2>
      <div className="intro-right"><p>Our engineering team handles the heavy lifting so your software, websites, and mobile apps stay fast and reliable.</p>
        <a className="get-started" href="mailto:hello@teqrix.com?subject=Technical%20Consultation" aria-label="Start a project on reliable infrastructure"><span>Start a Project</span><svg viewBox="0 0 12 8" aria-hidden="true"><path d="M7.755 8H6.09l3.44-3.36H.155V3.488H9.53L6.09.128h1.664l4.096 3.936L7.755 8Z"/></svg></a>
      </div>
    </header>
    <div className="rows" role="list" onMouseLeave={()=>setActive(0)}>
      {foundations.map((item,i)=><article className={'foundation-row'+(active===i?' active':'')} key={item.title} role="listitem" tabIndex="0" onMouseEnter={()=>setActive(i)} onKeyDown={e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();setActive(i)}if(e.key==='Escape')setActive(0)}}>
        <h3>{item.title}</h3>
        <p className="description"><a href={item.url}>{item.link}</a>{item.text}</p>
        <img className="illustration" src={item.image} alt={item.alt}/>
      </article>)}
    </div>
  </section></main>
}
