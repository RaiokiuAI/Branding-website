import AccessForm from '@/components/AccessForm';
import { ChatLink, JsonLd, PageHero, SectionHead } from '@/components/ui';
import { SITE, pageJsonLd, pageMeta } from '@/lib/site';

const path = '/contact/';
const title = 'Talk to RaiokiuAI: book a call';
const description = "Book a call with the RaiokiuAI team, or tell us the customer journey you want to automate on WhatsApp, web, app or voice, and we'll get in touch.";

export const metadata = pageMeta({
  path, title, description,
  ogTitle: 'Talk to RaiokiuAI',
  keywords: ['book a demo RaiokiuAI', 'AI agent demo', 'contact RaiokiuAI', 'WhatsApp AI agent pricing'],
});

export default function ContactPage() {
  return (
    <>
      <JsonLd data={pageJsonLd({ path, name: 'Contact', title, description, type: 'ContactPage' })} />
      <PageHero
        crumb="Contact"
        title="Bring us your"
        accent="last mile."
        lede="Book a slot with our team to talk through the journey you want to automate, or send us a message and we'll get back to you."
      />

      <section className="section" aria-labelledby="book-title" style={{ paddingTop: 40, paddingBottom: 0 }}>
        <div className="wrap">
          <div className="card book-card reveal">
            <div>
              <span className="eyebrow">Fastest way</span>
              <h2 id="book-title">Book a slot with us.</h2>
              <p>Pick a time that suits you on our calendar. We&apos;ll walk you through the platform and scope your first journey together.</p>
            </div>
            <ChatLink className="btn btn-primary btn-lg" label="Book a slot" />
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="form-title" style={{ paddingTop: 40 }}>
        <div className="wrap split">
          <SectionHead eyebrow="Prefer writing?" id="form-title" title="Tell us what you're building." style={{ fontSize: 'clamp(32px,3.6vw,48px)' }}>
            <p>Prefer email? Write to <a className="link-arrow" href={`mailto:${SITE.email}`}>{SITE.email}</a></p>
            <p>Or follow us on <a className="link-arrow" href={SITE.social.linkedin} target="_blank" rel="noopener me">LinkedIn</a> and <a className="link-arrow" href={SITE.social.x} target="_blank" rel="noopener me">X</a></p>
          </SectionHead>
          <div className="card reveal d1" style={{ padding: 'clamp(24px,4vw,40px)' }}>
            <AccessForm />
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="next-title" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <SectionHead eyebrow="What happens next" id="next-title" title="From first call to first live journey." />
          <div className="steps">
            <article className="step reveal"><div className="num">01 · TALK</div><h3>Scope the journey</h3><p>A short call to understand the customer journey, the channel and the systems it touches.</p></article>
            <article className="step reveal d1"><div className="num">02 · BUILD</div><h3>Wire the flows</h3><p>We connect your APIs and data as flows and set up the agent with you.</p></article>
            <article className="step reveal d2"><div className="num">03 · SHIP</div><h3>Go live and measure</h3><p>Launch on the channel and score every conversation against your rules.</p></article>
          </div>
        </div>
      </section>
    </>
  );
}
