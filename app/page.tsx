import Link from 'next/link';
import DemoVideo from '@/components/DemoVideo';
import ScrollWords from '@/components/ScrollWords';
import SplitWords from '@/components/SplitWords';
import AboutOverview from '@/components/AboutOverview';
import FAQ from '@/components/FAQ';
import { Arrow, ChatLink, JsonLd, Prism } from '@/components/ui';
import { SITE, pageJsonLd, pageMeta } from '@/lib/site';

const title = 'RaiokiuAI: AI agents for WhatsApp, web, app & voice';
const description = SITE.description;

export const metadata = pageMeta({ path: '/', title, ogTitle: `RaiokiuAI — ${SITE.tagline}`, description });

// FAQ data must be declared before jsonLd that uses it
const homepageFaqs = [
  {
    question: 'What can RaiokiuAI agents do?',
    answer: 'RaiokiuAI agents can answer questions, capture and validate information, update business records, schedule tasks, follow up with customers, and hand off to human agents. They work across WhatsApp, web chat, app chat, and voice.',
  },
  {
    question: 'Which channels does RaiokiuAI support?',
    answer: 'RaiokiuAI agents work on WhatsApp (using the WhatsApp Business API), embedded web and app chat, and realtime voice. All channels support both English and Indian languages.',
  },
  {
    question: 'How do I connect agents to my business systems?',
    answer: 'Use visual workflows to connect your agents to APIs, databases, and business logic. Workflows can be deployed as REST API endpoints or MCP servers, making integration seamless with your existing systems.',
  },
  {
    question: 'Does RaiokiuAI include guardrails and safety?',
    answer: 'Yes. Every agent includes guardrails to constrain behavior, per-turn execution tracing, cost tracking, encrypted secrets management, role-based access control, and PII-masked logs.',
  },
  {
    question: 'Can I publish workflows as APIs?',
    answer: 'Yes. Workflows can be published as REST API endpoints or MCP (Model Context Protocol) servers, allowing seamless integration with other applications and services.',
  },
  {
    question: 'Is RaiokiuAI suitable for Indian businesses?',
    answer: 'Absolutely. RaiokiuAI is built for Indian businesses with WhatsApp-first deployment, support for Indian languages (Hindi, Tamil, Telugu, Bengali and more), and amounts spoken in lakhs and crores.',
  },
];

const jsonLd = pageJsonLd({
  path: '/',
  name: 'Home',
  title,
  description,
  extra: [
    // The product demo, so search engines can show it as a video result.
    {
      '@type': 'VideoObject',
      '@id': `${SITE.url}/#demo-video`,
      name: 'Agent Studio by RaiokiuAI: product demo',
      description: 'Build a team of AI agents, connect your knowledge base and APIs, and go live on WhatsApp, web and voice.',
      thumbnailUrl: [`${SITE.url}/demo/agent-studio-demo-poster.jpg`],
      uploadDate: '2026-11-29',
      duration: 'PT1M28S',
      contentUrl: `${SITE.url}/demo/agent-studio-demo.mp4`,
      embedUrl: `${SITE.url}/#demo`,
      publisher: { '@id': `${SITE.url}/#organization` },
    },
    // `Service`, not `SoftwareApplication`: Google's SoftwareApplication rich result requires
    // `offers` plus ratings/reviews, which we don't publish yet (Ahrefs flagged it as a validation error).
    {
      '@type': 'Service',
      '@id': `${SITE.url}/#service`,
      name: 'RaiokiuAI conversational AI agent platform',
      serviceType: 'Conversational AI agent and workflow automation platform',
      url: `${SITE.url}/`,
      description: 'A platform for building conversational AI agents and visual AI workflows, deployable to WhatsApp, web and app chat, and voice.',
      provider: { '@id': `${SITE.url}/#organization` },
      brand: { '@type': 'Brand', name: SITE.name },
      slogan: SITE.tagline,
      areaServed: { '@type': 'Country', name: 'India' },
      hasOfferCatalog: {
        '@type': 'OfferCatalog',
        name: 'RaiokiuAI platform',
        itemListElement: [
          { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'AI agents', url: `${SITE.url}/agents/` } },
          { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Flows: visual AI workflows', url: `${SITE.url}/flows/` } },
          { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Channels: WhatsApp, web, app and voice', url: `${SITE.url}/channels/` } },
          { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Security and observability', url: `${SITE.url}/security/` } },
        ],
      },
    },
    // FAQPage schema for search engines and AI answer engines
    {
      '@type': 'FAQPage',
      '@id': `${SITE.url}/#faqpage`,
      mainEntity: homepageFaqs.map((faq) => ({
        '@type': 'Question',
        name: faq.question,
        acceptedAnswer: {
          '@type': 'Answer',
          text: typeof faq.answer === 'string' ? faq.answer : '',
        },
      })),
    },
  ],
});

function LoomDiagram() {
  const node = (x: number, y: number, t: string, s: string, cls = 'node') => (
    <g className={cls}><rect x={x} y={y} width="108" height="44" rx="12" /><text x={x + 14} y={y + 20}>{t}</text><text x={x + 14} y={y + 35} className="sub">{s}</text></g>
  );
  return (
    <svg viewBox="0 0 520 300" aria-hidden="true">
      <defs>
        <path id="p1" d="M118 50 C 180 50, 190 150, 232 150" /><path id="p2" d="M118 150 L 232 150" /><path id="p3" d="M118 250 C 180 250, 190 150, 232 150" />
        <path id="q1" d="M332 150 C 370 150, 370 50, 402 50" /><path id="q2" d="M332 150 C 370 150, 370 150, 402 150" /><path id="q3" d="M332 150 C 370 150, 370 250, 402 250" />
      </defs>
      {['p1', 'p2', 'p3', 'q1', 'q2', 'q3'].map((id) => <use key={id} href={`#${id}`} className="thread" />)}
      <use href="#p1" className="thread-live" /><use href="#p3" className="thread-live" style={{ animationDelay: '-.8s' }} /><use href="#q2" className="thread-live" style={{ animationDelay: '-1.2s' }} />
      <g className="beadm">
        {[['p1', '2.8s', '0s'], ['p2', '2.2s', '-.9s'], ['p3', '3.1s', '-1.6s'], ['q1', '2.6s', '-.3s'], ['q3', '2.4s', '-1.2s']].map(([id, dur, begin]) => (
          <circle key={id} r="4" className="bead"><animateMotion dur={dur} begin={begin} repeatCount="indefinite"><mpath href={`#${id}`} /></animateMotion></circle>
        ))}
      </g>
      {node(10, 28, 'Messaging', 'chat apps')}
      {node(10, 128, 'Web & app', 'embedded chat')}
      {node(10, 228, 'Voice', 'realtime')}
      <g className="node agent"><rect x="232" y="110" width="100" height="80" rx="16" /><text x="248" y="142">Agent</text><text x="248" y="159" className="sub">memory · tools</text><text x="248" y="173" className="sub">guardrails</text></g>
      {node(402, 28, 'API tool', 'your systems')}
      {node(402, 128, 'Workflow', 'logic → action')}
      {node(402, 228, 'Knowledge', 'RAG', 'node accent')}
    </svg>
  );
}

const doing: [string, string][] = [
  ['Conversation', 'AI agents with memory, tools and guardrails.'],
  ['Action', 'Visual workflows connected to your APIs, data and models.'],
  ['Every channel', 'One agent across messaging, web, app and voice.'],
  ['Your languages', 'English and multiple Indian languages.'],
];

const doors: { n: string; k: string; title: string; sub: string; href: string }[] = [
  { n: '01', k: 'Agents', title: 'Conversational AI agents.', sub: 'Memory, tools and guardrails, built in.', href: '/agents/' },
  { n: '02', k: 'Flows', title: 'Visual workflows.', sub: 'Shipped as APIs, MCP servers or agent tools.', href: '/flows/' },
  { n: '03', k: 'Channels', title: 'Every channel.', sub: 'Messaging, web and app chat, and voice.', href: '/channels/' },
];

export default function Home() {
  return (
    <>
      <JsonLd data={jsonLd} />

      {/* Act 1 · Poster */}
      <section className="hero grain" aria-labelledby="hero-title">
        <Prism second />
        <div className="mark-wrap" aria-hidden="true"><img className="mark" src="/logo-mark.png" alt="" width={190} height={190} /></div>
        <div className="wrap hero-inner">
          <div>
            <span className="hero-badge reveal"><b>NEW</b> Publish flows as API endpoints &amp; MCP servers</span>
            {/* Category keywords next to the H1: competitors all name "AI agents" here, and our headline doesn't. */}
            <p className="eyebrow hero-eyebrow reveal">AI agent platform for WhatsApp, web &amp; voice</p>
            <h1 id="hero-title"><SplitWords text="Agents that talk." start={0.15} /><br /><SplitWords text="Workflows that act." start={0.4} wordClass="soft" /></h1>
          </div>
          <div className="reveal d2">
            <p className="lede">AI agents for every channel, connected to your systems through visual workflows.</p>
            <div className="ctas">
              <ChatLink />
              <Link className="btn btn-ghost" href="/agents/">See the platform</Link>
            </div>
            <a className="demo-link" href="#demo">
              <span className="demo-link-icon" aria-hidden="true"><svg viewBox="0 0 24 24" width="12" height="12"><path d="M8 5.5v13l11-6.5z" fill="currentColor" /></svg></span>
              Watch the 90-second demo
            </a>
          </div>
        </div>
        <span className="scroll-cue" aria-hidden="true">Scroll</span>
      </section>

      {/* Act 2 · What we do */}
      <section className="act statement-act" aria-labelledby="do-title">
        <div className="wrap">
          <span className="eyebrow act-eyebrow" id="do-title">What we do</span>
          <ScrollWords className="act-line" text="RaiokiuAI builds AI agents that talk with your customers, and workflows that act on your systems." />
          <div className="ticks reveal">
            {doing.map(([t, d]) => (
              <div className="tick" key={t}><span className="tick-mark" aria-hidden="true" /><h3>{t}</h3><p>{d}</p></div>
            ))}
          </div>
        </div>
      </section>

      {/* Act 2½ · The demo */}
      <section className="act demo-act" id="demo" aria-labelledby="demo-title">
        <div className="wrap">
          <div className="demo-head reveal">
            <span className="eyebrow">Product demo</span>
            <h2 id="demo-title">See Agent Studio <span className="soft">in action.</span></h2>
            <p className="demo-lede">Build a team of AI agents, plug in your knowledge and APIs, and go live on WhatsApp, web and voice.</p>
          </div>
          <div className="reveal d1"><DemoVideo /></div>
        </div>
      </section>

      {/* Act 3 · The product, in one picture */}
      <section className="act product-act" aria-labelledby="loop-title">
        <div className="wrap">
          <div className="product-head reveal">
            <span className="eyebrow">How it fits</span>
            <h2 id="loop-title">Channels in. Agent in the middle. Your systems out.</h2>
          </div>
          <div className="product-visual reveal d1"><LoomDiagram /></div>
        </div>
      </section>

      {/* Act 4 · What we provide: the rows are the links */}
      <section className="doors" aria-labelledby="provide-title">
        <div className="wrap doors-head">
          <span className="eyebrow" id="provide-title">What we provide</span>
        </div>
        <div className="hairline" aria-hidden="true" />
        {doors.map((d) => (
          <div key={d.href}>
            <Link className="door" href={d.href}>
              <div className="wrap door-inner">
                <div className="door-main">
                  <span className="door-k">{d.n} · {d.k}</span>
                  <h3 className="door-title">{d.title}</h3>
                  <p className="door-sub">{d.sub}</p>
                </div>
                <span className="door-go" aria-hidden="true"><Arrow /></span>
              </div>
            </Link>
            <div className="hairline" aria-hidden="true" />
          </div>
        ))}
      </section>

      {/* Act 5 · Close */}
      <section className="act close-act" aria-labelledby="close-title">
        <Prism fade={false} />
        <div className="wrap close-inner reveal">
          <span className="eyebrow">Let&apos;s talk</span>
          <h2 id="close-title">Bring us your<br /><span className="soft">next journey.</span></h2>
          <ChatLink className="btn btn-primary btn-lg" />
        </div>
      </section>

      {/* Overview section for AI answer engines */}
      <AboutOverview />

      {/* FAQ for homepage */}
      <FAQ items={homepageFaqs} id="homepage-faq" title="Common questions about RaiokiuAI" />
    </>
  );
}
