import React, {useState} from 'react';
import faqs from './faqs.json';

function Answer({item}) {
  const text = item.answer;
  const parts = [];
  let cursor = 0;
  while (cursor < text.length) {
    const next = item.links.map(link => ({...link, index: text.indexOf(link.text, cursor)}))
      .filter(link => link.index >= 0).sort((a,b) => a.index-b.index)[0];
    if (!next) { parts.push(text.slice(cursor)); break; }
    parts.push(text.slice(cursor,next.index));
    parts.push(<a key={next.index} href={next.url}>{next.text}</a>);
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
  return <main><section className="faq-section" aria-labelledby="faq-heading">
    <h2 id="faq-heading">Teqrix<br/>FAQs</h2>
    <div className="faq-list" role="list">{faqs.map((item,index)=><Faq item={item} index={index} key={item.question}/>)}</div>
  </section></main>;
}
