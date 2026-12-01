'use client';

import { useState } from 'react';

export interface FAQItem {
  question: string;
  answer: string | React.ReactNode;
}

interface FAQProps {
  items: FAQItem[];
  id?: string;
  title?: string;
}

export default function FAQ({ items, id = 'faq', title }: FAQProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section className="section" aria-labelledby={title ? `${id}-title` : undefined}>
      <div className="wrap">
        {title && (
          <div className="section-head reveal">
            <span className="eyebrow">FAQ</span>
            <h2 id={`${id}-title`}>{title}</h2>
          </div>
        )}
        <div className="faq reveal">
          {items.map((item, index) => (
            <details
              key={index}
              open={openIndex === index}
              onToggle={(e) => {
                if ((e.target as HTMLDetailsElement).open) {
                  setOpenIndex(index);
                } else {
                  setOpenIndex(null);
                }
              }}
            >
              <summary>{item.question}</summary>
              {typeof item.answer === 'string' ? <p>{item.answer}</p> : item.answer}
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
