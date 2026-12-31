import React, {useEffect, useState} from 'react';
import { useLanguage } from '../../i18n/LanguageContext.jsx';

const topicsEn = [
  { title: 'Custom automations', description: 'Automate repetitive tasks across your business software so your team can focus on growth instead of manual busywork.', image: 'https://assets.21st.dev/42nd/studio/17bcf5ad49289a600007155e006775cc2cb587ba5f5c57ad742101e3a4313971/assets/automations.avif', alt: 'Custom workflow automation software built by Teqrix' },
  { title: 'Contact management', description: 'Unify customer data, manage sales leads, and segment accounts inside a tailored CRM built around your operations.', image: 'https://assets.21st.dev/42nd/studio/17bcf5ad49289a600007155e006775cc2cb587ba5f5c57ad742101e3a4313971/assets/contacts.avif', alt: 'Custom CRM and contact management platform built by Teqrix' },
  { title: 'Unified inbox', description: 'Bring app chat, web inquiries, email, and notifications into a single hub so your team never misses a client message.', image: 'https://assets.21st.dev/42nd/studio/17bcf5ad49289a600007155e006775cc2cb587ba5f5c57ad742101e3a4313971/assets/inbox.avif', alt: 'Unified customer communication hub built by Teqrix' }
];

const topicsAr = [
  { title: 'أتمتة المهام اليومية', description: 'شغّل المهام المتكررة والإشعارات والفواتير تلقائياً عشان يركز فريقك على الشغل الأهم.', image: topicsEn[0].image, alt: 'أتمتة الأعمال من تكريكس' },
  { title: 'إدارة العملاء والمبيعات', description: 'اجمع بيانات عملائك، الطلبات والاستفسارات في نظام CRM واحد مصمم على طريقة شغلك.', image: topicsEn[1].image, alt: 'إدارة العملاء من تكريكس' },
  { title: 'صندوق رسائل موحد', description: 'رسائل الموقع، التطبيق والإيميل في مكان واحد عشان ما يفوتك أي عميل.', image: topicsEn[2].image, alt: 'صندوق رسائل موحد من تكريكس' }
];

export default function App() {
  const { isAr } = useLanguage();
  const topics = isAr ? topicsAr : topicsEn;
  const [active, setActive] = useState(0);
  useEffect(() => {
    const timer = setTimeout(() => setActive(index => (index + 1) % topics.length), 5000);
    return () => clearTimeout(timer);
  }, [active, topics.length]);
  return <main>
    <section id="operations" className="operations" aria-labelledby="operations-title">
      <div className="intro">
        <h2 id="operations-title">{isAr ? 'طريقة أسهل لإدارة شغلك اليومي' : 'A better way to run your day-to-day'}</h2>
        <div className="summary">
          <p>{isAr ? 'رتّب سير العمل وأدر عملاءك من خلال أنظمة داخلية وCRM مصممة خصيصاً لشركتك.' : 'Streamline workflows with custom software, built-in CRM modules, and internal tools tailored to how your business operates.'}</p>
          <a className="get-started" href="mailto:hello@teqrix.com?subject=Custom%20Business%20Software" aria-label={isAr ? 'ابدأ مشروعك' : 'Start building custom business software'}><span>{isAr ? 'ابدأ مشروعك' : 'Start a Project'}</span><svg viewBox="0 0 12 8" aria-hidden="true"><path d="M7.755 8H6.09l3.44-3.36H.155V3.488H9.53L6.09.128h1.664l4.096 3.936L7.755 8Z"/></svg></a>
        </div>
      </div>
      <div className="feature-area">
        <div className="topics">
          {topics.map((topic,index) => <article key={topic.title} className={'topic ' + (active === index ? 'active' : '')}>
            {active === index && <div className="progress" key={active}/>}
            <h3><button onClick={() => setActive(index)} aria-expanded={active === index} aria-controls={'description-' + index}>{topic.title}</button></h3>
            <div id={'description-' + index} className="description" aria-hidden={active !== index}><p>{topic.description}</p></div>
          </article>)}
        </div>
        <div className="dashboard" aria-live="off">
          {topics.map((topic,index) => <img key={topic.title} src={topic.image} alt={topic.alt} className={active === index ? 'visible' : ''} aria-hidden={active !== index}/>)}
        </div>
      </div>
    </section>
  </main>;
}
