import { useState } from 'react';
import AccordionItem from './AccordionItem.jsx';
import faqs from '../data/faqs.js';
import './FaqPage.css';

function FaqPage() {
  const [openIds, setOpenIds] = useState([]);

  function toggle(id) {
    setOpenIds((current) => (
      current.includes(id) ? current.filter((openId) => openId !== id) : [...current, id]
    ));
  }

  return (
    <>
      <h1 className="page-title">Frequently asked questions</h1>
      <p className="page-intro">Everything you need to know before your cat’s first bite.</p>

      <div className="faq-list">
        {faqs.map((faq) => (
          <AccordionItem
            key={faq.id}
            id={faq.id}
            title={faq.question}
            isOpen={openIds.includes(faq.id)}
            onToggle={() => toggle(faq.id)}
          >
            {faq.answer}
          </AccordionItem>
        ))}
      </div>

      <p className="faq-page__more">
        Ready to treat your cat? <a className="text-link" href="#treats">See all our treats</a>
      </p>
    </>
  );
}

export default FaqPage;
