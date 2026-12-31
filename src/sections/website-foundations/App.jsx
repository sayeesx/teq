import {useState} from 'react';
import { useLanguage } from '../../i18n/LanguageContext.jsx';

const foundationsEn = [
  {title:'Reliability',link:'Cloud-native architecture',url:'#teqrix-footer',text:' engineered for 99.99% uptime and lightning-fast load times gives your users a consistently smooth experience worldwide.',image:'https://assets.21st.dev/42nd/studio/fef55b40b56694971ed03928e34f465ef9843a87fa9edf5e18704371a15056ad/assets/reliability.jpg',alt:'Fast website and app performance powered by Teqrix cloud engineering'},
  {title:'Security',link:'Enterprise-grade security',url:'#teqrix-footer',text:', end-to-end data encryption and proactive monitoring keep your software, and your customers, safe around the clock.',image:'https://assets.21st.dev/42nd/studio/fef55b40b56694971ed03928e34f465ef9843a87fa9edf5e18704371a15056ad/assets/security.jpg',alt:'Enterprise-grade software security and data encryption'},
  {title:'Expert core',link:'Clean code & SEO',url:'#teqrix-footer',text:' and modern accessibility standards are engineered into every product’s DNA so you get discovered and trusted faster.',image:'https://assets.21st.dev/42nd/studio/fef55b40b56694971ed03928e34f465ef9843a87fa9edf5e18704371a15056ad/assets/expert.jpg',alt:'Clean engineering, technical SEO and accessibility'},
  {title:'Scalability',link:'Full-stack integrations',url:'#teqrix-footer',text:' connect your websites, mobile apps, and business tools seamlessly so operations run smoothly as you grow.',image:'https://assets.21st.dev/42nd/studio/fef55b40b56694971ed03928e34f465ef9843a87fa9edf5e18704371a15056ad/assets/functionality.jpg',alt:'Scalable web and mobile application architecture'}
];

const foundationsAr = [
  {title:'الاستقرار',link:'بنية سحابية قوية',url:'#teqrix-footer',text:' تضمن تشغيل موقعك وتطبيقك بنسبة 99.99% وبسرعة عالية لعملائك في الخليج والعالم.',image:'https://assets.21st.dev/42nd/studio/fef55b40b56694971ed03928e34f465ef9843a87fa9edf5e18704371a15056ad/assets/reliability.jpg',alt:'استقرار وسرعة الأنظمة السحابية'},
  {title:'الأمان',link:'حماية على مستوى الشركات',url:'#teqrix-footer',text:'، تشفير كامل للبيانات ومراقبة على مدار الساعة تحمي مشروعك وبيانات عملائك.',image:'https://assets.21st.dev/42nd/studio/fef55b40b56694971ed03928e34f465ef9843a87fa9edf5e18704371a15056ad/assets/security.jpg',alt:'حماية البيانات وأمان المواقع'},
  {title:'كود نظيف',link:'برمجة حديثة وSEO',url:'#teqrix-footer',text:' مبنية على أفضل المعايير التقنية عشان يظهر موقعك في نتائج البحث الأولى بسرعة.',image:'https://assets.21st.dev/42nd/studio/fef55b40b56694971ed03928e34f465ef9843a87fa9edf5e18704371a15056ad/assets/expert.jpg',alt:'كود نظيف وتحسين محركات البحث'},
  {title:'قابلية التوسع',link:'ربط متكامل للأنظمة',url:'#teqrix-footer',text:' يجمع موقعك، تطبيقك وأدواتك الإدارية في منظومة واحدة تكبر مع نمو مبيعاتك.',image:'https://assets.21st.dev/42nd/studio/fef55b40b56694971ed03928e34f465ef9843a87fa9edf5e18704371a15056ad/assets/functionality.jpg',alt:'قابلية التوسع والربط البرمجي'}
];

export default function App(){
  const { isAr } = useLanguage();
  const [active,setActive]=useState(0);
  const foundations = isAr ? foundationsAr : foundationsEn;
  return <main><section className="foundations" aria-labelledby="foundations-title">
    <header className="intro">
      <h2 id="foundations-title">{isAr ? <>أساس تقني قوي<br/>يعتمد عليه مشروعك</> : <>Build your product on<br/>unshakeable foundations</>}</h2>
      <div className="intro-right">
        <p>{isAr ? 'فريقنا يتولى التفاصيل التقنية كاملة عشان يبقى موقعك وتطبيقك سريع، آمن وجاهز دائماً.' : 'Our engineering team handles the heavy lifting so your software, websites, and mobile apps stay fast and reliable.'}</p>
        <a className="get-started" href="mailto:hello@teqrix.com?subject=Technical%20Consultation" aria-label={isAr ? 'ابدأ مشروعك' : 'Start a project on reliable infrastructure'}><span>{isAr ? 'ابدأ مشروعك' : 'Start a Project'}</span><svg viewBox="0 0 12 8" aria-hidden="true"><path d="M7.755 8H6.09l3.44-3.36H.155V3.488H9.53L6.09.128h1.664l4.096 3.936L7.755 8Z"/></svg></a>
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
