import {useState} from 'react';
import {footerData as dataEn} from './footer-data';
import { useLanguage } from '../../i18n/LanguageContext.jsx';

const columnsAr = [
  {
    title: 'الخدمات',
    links: [
      { text: 'برمجة أنظمة خاصة', href: '#operations' },
      { text: 'تصميم وتطوير المواقع', href: '#creation-heading' },
      { text: 'تطبيقات iOS', href: '#manage-section' },
      { text: 'تطبيقات Android', href: '#manage-section' },
      { text: 'تصميم واجهات UI/UX', href: '#business-solutions' },
      { text: 'الاستضافة السحابية', href: '#foundations-title' },
      { text: 'الربط البرمجي APIs', href: '#foundations-title' },
    ]
  },
  {
    title: 'الحلول',
    links: [
      { text: 'المتاجر الإلكترونية', href: '#business-solutions' },
      { text: 'أنظمة الحجوزات', href: '#business-solutions' },
      { text: 'إدارة العملاء CRM', href: '#business-solutions' },
      { text: 'مواقع الشركات', href: '#business-solutions' },
      { text: 'المنصات التعليمية', href: '#business-solutions' },
      { text: 'بوابات الدفع الإلكتروني', href: '#business-solutions' },
      { text: 'لوحات التحليلات', href: '#analytics' },
    ]
  },
  {
    title: 'القطاعات',
    links: [
      { text: 'التجزئة والمتاجر', href: '#business-solutions' },
      { text: 'الشركات الناشئة', href: '#business-solutions' },
      { text: 'العيادات والرعاية الصحية', href: '#business-solutions' },
      { text: 'العقارات', href: '#business-solutions' },
      { text: 'التقنية المالية', href: '#business-solutions' },
      { text: 'الضيافة والفعاليات', href: '#business-solutions' },
    ]
  },
  {
    title: 'المكاتب',
    links: [
      { text: 'كوزيكود (المقر الرئيسي)', href: '#teqrix-footer' },
      { text: 'سايبر بارك، كيرلا', href: '#teqrix-footer' },
      { text: 'ثريسور، كيرلا', href: '#teqrix-footer' },
      { text: 'بنغالور، كارناتاكا', href: '#teqrix-footer' },
    ]
  },
  {
    title: 'تواصل معنا',
    links: [
      { text: 'hello@teqrix.com', href: 'mailto:hello@teqrix.com' },
      { text: '+91 73565 68111', href: 'tel:+917356568111' },
      { text: 'ابدأ مشروعك', href: 'https://wa.me/917356568111', target: '_blank' },
      { text: 'الأسئلة الشائعة', href: '#faq-heading' },
    ]
  }
];

const about=[{text:'hello@teqrix.com',href:'mailto:hello@teqrix.com'},{text:'+91 73565 68111',href:'tel:+917356568111'}];

function Link({link}) {
  const isLtr = link.text.includes('@') || link.text.startsWith('+');
  return <a href={link.href} dir={isLtr ? 'ltr' : undefined} target={link.target||'_self'} rel={link.target==='_blank'?'noreferrer':undefined}>{link.text}</a>;
}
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
export default function App(){
 const { isAr } = useLanguage();
 const columns = isAr ? columnsAr : dataEn.columns;
 const legal = isAr
   ? [{text:'شروط الاستخدام',href:'#teqrix-footer'},{text:'سياسة الخصوصية',href:'#teqrix-footer'}]
   : [{text:'Terms of Use',href:'#teqrix-footer'},{text:'Privacy Policy',href:'#teqrix-footer'}];

 return <footer id="teqrix-footer"><nav aria-label={isAr ? 'روابط تكريكس' : 'Teqrix footer navigation'}>
 <div className="footer-main">
  <div className="footer-columns">{columns.map((column,index)=><Column key={column.title} column={column} index={index}/>)}</div>
  <div className="brand">
    <a className="logo" href="#top" aria-label="Teqrix logo, homepage" title="Teqrix">
      <img src="/teqrix-logo.avif" alt="Teqrix" style={{height:30,width:'auto',display:'block',objectFit:'contain',filter:'brightness(0)'}} />
    </a>
    <p>{isAr ? 'تكريكس شركة متخصصة في تطوير البرمجيات، المواقع وتطبيقات iOS وAndroid للشركات والمشاريع النامية. مسجّلة في الهند ونخدم عملاءنا في الخليج وأكثر من 12 دولة.' : dataEn.description}</p>
    <p style={{marginTop:12,fontSize:13,lineHeight:1.6,color:'#333'}}>
      <strong>{isAr ? 'المقر الرئيسي:' : 'Headquarters:'}</strong><br/>
      {isAr
        ? 'وحدة 2D، الطابق الثاني، منطقة KSITIL الاقتصادية الخاصة، مبنى ساهيا، سايبر بارك الحكومي، كوزيكود، كيرلا 673016'
        : 'Unit No. 2D, Second Floor, KSITIL Special Economic Zone, Sahya Building, Govt. Cyberpark, Kozhikode, Kerala 673016'}<br/>
      <strong>{isAr ? 'فروعنا الأخرى:' : 'Other branches:'}</strong> {isAr ? 'ثريسور، كيرلا · بنغالور، كارناتاكا' : 'Thrissur, Kerala · Bangalore, Karnataka'}
    </p>
    <ul className="about-links">{about.map(link=><li key={link.text}><Link link={link}/></li>)}</ul>
  </div>
 </div>
 <div className="footer-bottom"><div className="bottom-inner"><ul className="socials">{dataEn.socials.map(s=><li key={s.label}><a href={s.href} aria-label={s.label} title={s.label==='twitter'?'Twitter':s.label.charAt(0).toUpperCase()+s.label.slice(1)} dangerouslySetInnerHTML={{__html:s.svg}}/></li>)}</ul><div className="legal"><ul>{legal.map(link=><li key={link.text}><Link link={link}/></li>)}</ul><span>{isAr ? '© 2026 تكريكس. جميع الحقوق محفوظة.' : '© 2026 Teqrix. Registered in India.'}</span></div></div></div>
 </nav></footer>
}
