import {useState} from 'react';
import solutionsEn from './solutions.json';
import { useLanguage } from '../../i18n/LanguageContext.jsx';

const images=['https://assets.21st.dev/42nd/studio/3795dee4f2224504eeba2a342a9eae6a8ee7662d24ff26d6ea00e8bf82be1c7e/assets/solution-0.jpg','https://assets.21st.dev/42nd/studio/3795dee4f2224504eeba2a342a9eae6a8ee7662d24ff26d6ea00e8bf82be1c7e/assets/solution-1.jpg','https://assets.21st.dev/42nd/studio/3795dee4f2224504eeba2a342a9eae6a8ee7662d24ff26d6ea00e8bf82be1c7e/assets/solution-2.jpg','https://assets.21st.dev/42nd/studio/3795dee4f2224504eeba2a342a9eae6a8ee7662d24ff26d6ea00e8bf82be1c7e/assets/solution-3.jpg','https://assets.21st.dev/42nd/studio/3795dee4f2224504eeba2a342a9eae6a8ee7662d24ff26d6ea00e8bf82be1c7e/assets/solution-4.jpg','https://assets.21st.dev/42nd/studio/3795dee4f2224504eeba2a342a9eae6a8ee7662d24ff26d6ea00e8bf82be1c7e/assets/solution-5.jpg','https://assets.21st.dev/42nd/studio/3795dee4f2224504eeba2a342a9eae6a8ee7662d24ff26d6ea00e8bf82be1c7e/assets/solution-6.jpg','https://assets.21st.dev/42nd/studio/3795dee4f2224504eeba2a342a9eae6a8ee7662d24ff26d6ea00e8bf82be1c7e/assets/solution-7.jpg'];

const solutionsAr = [
  { title: 'المتاجر الإلكترونية', desc: 'نبني لك متجر إلكتروني وتطبيق تسوق سريع مع إدارة مخزون، شحن ودفع إلكتروني متكامل.', label: 'اطلب متجرك الإلكتروني', href: 'https://wa.me/917356568111', image: { alt: 'متجر إلكتروني من تكريكس' } },
  { title: 'الحجوزات والمواعيد', desc: 'نظام حجز مواعيد وتنظيم الموظفين للعيادات، الصالونات ومقدمي الخدمات عبر الويب والجوال.', label: 'ابنِ نظام حجوزات', href: 'https://wa.me/917356568111', image: { alt: 'نظام حجوزات من تكريكس' } },
  { title: 'إدارة العملاء والمبيعات', desc: 'تابع كل استفسار من أول رسالة لين إصدار الفاتورة داخل نظام CRM مخصص لفريق مبيعاتك.', label: 'اطلب نظام CRM خاص', href: 'https://wa.me/917356568111', image: { alt: 'نظام إدارة عملاء من تكريكس' } },
  { title: 'مواقع الشركات', desc: 'موقع رسمي سريع ومرتب يعكس قوة شركتك ويزيد ثقة عملائك في الخليج وخارجه.', label: 'صمّم موقع شركتك', href: 'https://wa.me/917356568111', image: { alt: 'موقع شركة من تكريكس' } },
  { title: 'إدارة المحتوى', desc: 'انشر مقالاتك وأخبارك بسهولة عبر لوحة تحكم سريعة ومهيأة لمحركات البحث.', label: 'ابنِ منصة محتوى', href: 'https://wa.me/917356568111', image: { alt: 'منصة محتوى من تكريكس' } },
  { title: 'المنصات التعليمية', desc: 'قدّم دوراتك وبرامجك أونلاين مع حسابات للطلاب، اختبارات، شهادات واشتراكات شهرية.', label: 'أطلق منصتك التعليمية', href: 'https://wa.me/917356568111', image: { alt: 'منصة تعليمية من تكريكس' } },
  { title: 'الفعاليات والتذاكر', desc: 'إدارة تذاكر، تسجيل حضور وجدول فعاليات بسلاسة للفعاليات الحضورية والأونلاين.', label: 'ابنِ منصة فعاليات', href: 'https://wa.me/917356568111', image: { alt: 'منصة فعاليات من تكريكس' } },
  { title: 'الدفع الإلكتروني', desc: 'ربط آمن مع مدى، Apple Pay، فيزا وماستركارد مع اشتراكات وفوترة تلقائية.', label: 'اربط بوابات الدفع', href: 'https://wa.me/917356568111', image: { alt: 'بوابات دفع إلكتروني من تكريكس' } },
];

const contactEn='https://wa.me/917356568111?text=Hey%20Teqrix%2C%20I%20want%20to%20discuss%20a%20business%20solution.';
const contactAr='https://wa.me/917356568111?text=%D8%A7%D9%84%D8%B3%D9%84%D8%A7%D9%85%20%D8%B9%D9%84%D9%8A%D9%83%D9%85%20%D8%AA%D9%83%D8%B1%D9%8A%D9%83%D8%B3%D8%8C%20%D8%AD%D8%A7%D8%A8%20%D8%A3%D8%B3%D8%AA%D9%81%D8%B3%D8%B1%20%D8%B9%D9%86%20%D8%AD%D9%84%D9%88%D9%84%20%D8%A7%D9%84%D8%A3%D8%B9%D9%85%D8%A7%D9%84.';

function WhatsAppIcon(){return <svg className="wa-icon" viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path d="M20.52 3.48A11.86 11.86 0 0 0 12.06 0C5.5 0 .16 5.34.16 11.9c0 2.1.55 4.15 1.6 5.95L0 24l6.33-1.66a11.84 11.84 0 0 0 5.73 1.46h.01c6.55 0 11.9-5.34 11.9-11.9 0-3.18-1.24-6.17-3.45-8.42ZM12.07 21.8h-.01a9.87 9.87 0 0 1-5.04-1.38l-.36-.21-3.76.99 1-3.66-.24-.38a9.85 9.85 0 0 1-1.51-5.26c0-5.45 4.44-9.89 9.91-9.89 2.65 0 5.13 1.03 7 2.9a9.83 9.83 0 0 1 2.9 7c0 5.45-4.44 9.89-9.89 9.89Zm5.43-7.41c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.49-1.77-1.66-2.07-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48s1.07 2.88 1.22 3.08c.15.2 2.1 3.21 5.09 4.5.71.31 1.27.49 1.7.63.72.23 1.37.2 1.88.12.57-.09 1.76-.72 2.01-1.41.25-.7.25-1.29.17-1.41-.07-.13-.27-.2-.57-.35Z"/></svg>}
function Arrow({diagonal=false}){return diagonal?<svg viewBox="0 0 24 24"><path d="M24 0v23.352h-2.215V3.782L1.567 24 0 22.433 20.219 2.215H.648V0z"/></svg>:<svg viewBox="0 0 12 8"><path d="M7.755 8H6.09l3.44-3.36H.155V3.488H9.53L6.09.128h1.664l4.096 3.936L7.755 8Z"/></svg>}

export default function App(){
  const { isAr } = useLanguage();
  const [active,setActive]=useState(0);
  const solutions = isAr ? solutionsAr : solutionsEn;
  return <main><section id="business-solutions" className="business-solutions" aria-label={isAr ? 'حلول الأعمال' : 'Business solutions'}>
    <div className="intro">
      <h2>{isAr ? <>حلول تقنية تدعم<br/>كل خطوة في شغلك</> : <>Solutions to fuel every<br/>business move</>}</h2>
      <div className="intro-copy">
        <p>{isAr ? 'مواقع، تطبيقات جوال وبرمجة خاصة مصممة تساعد مشروعك يكبر ويتوسع بدون قيود.' : 'Tap into custom software, websites, and mobile apps engineered so your business can grow and evolve in any direction.'}</p>
        <a className="get-started whatsapp-cta" href={isAr ? contactAr : contactEn} target="_blank" rel="noreferrer"><WhatsAppIcon/><span>{isAr ? 'تواصل عبر واتساب' : 'Chat on WhatsApp'}</span></a>
      </div>
    </div>
    <div className="solutions-list">{solutions.map((s,i)=><article key={s.title} className={`solution ${active===i?'active':''}`} onMouseEnter={()=>setActive(i)}><div className="solution-image"><img src={images[i]} alt={s.image.alt}/></div><div className="solution-content"><button className="solution-title" aria-expanded={active===i} aria-controls={`detail-${i}`} onFocus={()=>setActive(i)} onClick={()=>setActive(i)}><span>{s.title}</span><span className="diagonal"><Arrow diagonal/></span></button><div className="details" id={`detail-${i}`} inert={active!==i?true:undefined}><div className="details-inner"><p>{s.desc}</p><a className="learn-more" href={s.href} target={isAr ? '_blank' : undefined} rel={isAr ? 'noreferrer' : undefined}><span>{s.label}</span><Arrow/></a></div></div></div></article>)}</div>
  </section></main>;
}
