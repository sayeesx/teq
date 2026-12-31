import React, {useState} from 'react';
import faqsEn from './faqs.json';
import { useLanguage } from '../../i18n/LanguageContext.jsx';

const faqsAr = [
  {
    question: 'وش الخدمات اللي تقدمها تكريكس؟',
    answer: 'نطوّر مواقع إلكترونية، متاجر، تطبيقات جوال (iOS وAndroid) وأنظمة برمجية خاصة للشركات والمشاريع النامية — من التصميم والبرمجة لين الإطلاق والدعم المستمر.',
    links: []
  },
  {
    question: 'وين موقع الشركة وهل تخدمون دول الخليج؟',
    answer: 'تكريكس شركة مسجّلة في الهند ونخدم عملاءنا في الإمارات، السعودية، قطر، الكويت، البحرين، عُمان وأكثر من 12 دولة. مقرنا الرئيسي في Govt. Cyberpark، كوزيكود، كيرلا، مع فروع في ثريسور وبنغالور.',
    links: []
  },
  {
    question: 'هل تطورون تطبيقات للآيفون والأندرويد معاً؟',
    answer: 'نعم، نصمم ونبرمج تطبيقات iOS وAndroid بأداء سريع وواجهة عربية وإنجليزية (RTL وLTR) مع رفع التطبيق على App Store وGoogle Play.',
    links: []
  },
  {
    question: 'تقدرون تسوون موقع أو متجر إلكتروني بالعربي والإنجليزي؟',
    answer: 'أكيد. كل المواقع والمتاجر اللي نبنيها تدعم اللغة العربية بالكامل (من اليمين لليسار) والإنجليزية، مع بوابات الدفع المعتمدة في الخليج مثل مدى، Apple Pay، فيزا وماستركارد.',
    links: []
  },
  {
    question: 'كيف أتواصل معكم وأبدأ مشروعي؟',
    answer: 'تقدر تراسلنا مباشرة عبر hello@teqrix.com أو تتصل وتراسلنا على واتساب عبر +91 73565 68111. عطنا فكرة بسيطة عن مشروعك ونرتب لك مكالمة سريعة مع عرض سعر واضح.',
    links: [
      { text: 'hello@teqrix.com', url: 'mailto:hello@teqrix.com' },
      { text: '+91 73565 68111', url: 'tel:+917356568111' }
    ]
  },
  {
    question: 'هل توفرون الاستضافة السحابية والدعم الفني بعد الإطلاق؟',
    answer: 'نعم، نجهز لك استضافة سحابية سريعة وآمنة مع نسخ احتياطي تلقائي وخطط صيانة ودعم فني عشان يظل موقعك وتطبيقك شغال بأفضل أداء.',
    links: []
  },
  {
    question: 'هل يمكن ربط الموقع مع بوابات الدفع وشركات الشحن وأنظمة CRM؟',
    answer: 'نعم، نربط مشروعك مع بوابات الدفع الخليجية والعالمية، شركات التوصيل، وأنظمة المحاسبة وإدارة العملاء بكل سلاسة.',
    links: []
  },
  {
    question: 'كيف تضمنون جودة الكود والظهور في جوجل (SEO)؟',
    answer: 'نلتزم بأحدث معايير البرمجة النظيفة، سرعة التحميل العالية، وتهيئة محركات البحث (SEO) من البداية عشان يظهر موقعك في النتائج الأولى ويكبر معك بدون مشاكل.',
    links: []
  }
];

function Answer({item}) {
  const text = item.answer;
  const parts = [];
  let cursor = 0;
  while (cursor < text.length) {
    const next = item.links.map(link => ({...link, index: text.indexOf(link.text, cursor)}))
      .filter(link => link.index >= 0).sort((a,b) => a.index-b.index)[0];
    if (!next) { parts.push(text.slice(cursor)); break; }
    parts.push(text.slice(cursor,next.index));
    parts.push(<a key={next.index} href={next.url} dir="ltr">{next.text}</a>);
    cursor = next.index + next.text.length;
  }
  return <p>{parts}</p>;
}

function Faq({item,index}) {
  const [open,setOpen] = useState(index===0);
  return <article className={`faq-row${open?' is-open':''}`} role="listitem">
    <h3><button aria-expanded={open} aria-controls={`answer-${index}`} onClick={()=>setOpen(!open)}>
      <span>{item.question}</span>
      <svg className="plus" viewBox="0.972 0 28.167 28.167" aria-hidden="true"><path d="M16.139 13V0h-2.167v13h-13v2.167h13v13h2.167v-13h13V13h-13Z" /></svg>
    </button></h3>
    {open && <div className="answer" id={`answer-${index}`}><Answer item={item}/></div>}
  </article>;
}

export default function App() {
  const { isAr } = useLanguage();
  const faqs = isAr ? faqsAr : faqsEn;
  return <main><section className="faq-section" aria-labelledby="faq-heading">
    <h2 id="faq-heading">{isAr ? <>الأسئلة<br/>الشائعة</> : <>Teqrix<br/>FAQs</>}</h2>
    <div className="faq-list" role="list">{faqs.map((item,index)=><Faq item={item} index={index} key={item.question}/>)}</div>
  </section></main>;
}
