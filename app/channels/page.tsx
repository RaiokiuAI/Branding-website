import { Cta, JsonLd, PageHero, SectionHead } from '@/components/ui';
import FAQ from '@/components/FAQ';
import { pageJsonLd, pageMeta } from '@/lib/site';

const path = '/channels/';
const title = 'WhatsApp, web chat & voice AI agents | RaiokiuAI';
const description = 'Deploy one AI agent to WhatsApp, a web and app chat SDK, and realtime voice in English, Hindi and other Indian languages, with native UI on each.';

export const metadata = pageMeta({
  path, title, description,
  ogTitle: 'One agent on WhatsApp, web, app and voice',
  keywords: ['WhatsApp AI chatbot', 'WhatsApp Business API bot', 'chat SDK', 'voice AI agent', 'Hindi voice bot', 'multilingual voice assistant', 'Indian language AI', 'conversational IVR'],
});

const bars: [string, string][] = [['30%', '-.1s'], ['60%', '-.3s'], ['90%', '-.5s'], ['70%', '-.2s'], ['100%', '-.7s'], ['55%', '-.4s'], ['80%', '-.6s'], ['40%', '-.8s'], ['65%', '-.15s'], ['35%', '-.55s'], ['75%', '-.35s'], ['45%', '-.65s']];
const langs = ['English', 'हिन्दी', 'தமிழ்', 'తెలుగు', 'ಕನ್ನಡ', 'മലയാളം', 'मराठी', 'ગુજરાતી'];

const channelsFaqs = [
  {
    question: 'Which messaging platforms does RaiokiuAI support?',
    answer: 'RaiokiuAI supports WhatsApp through the WhatsApp Business API, with native UI components including carousels, quick replies, list forms, and call buttons. Rapid-fire messages are automatically merged, and media links are signed.',
  },
  {
    question: 'What is the web and app chat SDK?',
    answer: 'The web and app chat SDK is a real-time messaging widget that embeds in your website or mobile app with typing indicators, read receipts, cancel functionality, and built-in widgets like cards, pickers, and AI-powered summaries.',
  },
  {
    question: 'How does realtime voice work?',
    answer: 'Realtime voice provides voice conversations with semantic turn detection, so the agent knows when you\'ve finished speaking. A pre-rendered first message starts the conversation immediately.',
  },
  {
    question: 'What Indian languages does RaiokiuAI support?',
    answer: 'RaiokiuAI supports English, Hindi, Tamil, Telugu, Kannada, Malayalam, Marathi, and Gujarati across both chat and voice channels. Users can switch languages mid-conversation.',
  },
  {
    question: 'How are numbers spoken in Indian voice conversations?',
    answer: 'Amounts are read aloud in the Indian way, so "450000" is spoken as "four lakh fifty thousand" instead of "four hundred fifty thousand".',
  },
  {
    question: 'How do I hand off a conversation to a human?',
    answer: 'Mark a session as transferred and a human takes over in the same thread with the full transcript. The user stays in the same chat interface across all channels.',
  },
];

export default function ChannelsPage() {
  const jsonLd = pageJsonLd({
    path,
    name: 'Channels',
    title,
    description,
    extra: [
      {
        '@type': 'FAQPage',
        '@id': `${new URL('/channels/#faqpage', 'https://raiokiuai.com').href}`,
        mainEntity: channelsFaqs.map((faq) => ({
          '@type': 'Question',
          name: faq.question,
          acceptedAnswer: {
            '@type': 'Answer',
            text: faq.answer,
          },
        })),
      },
    ],
  });

  return (
    <>
      <JsonLd data={jsonLd} />
      <PageHero
        crumb="Channels"
        title="One agent,"
        accent="wherever your customers are."
        lede="Build an agent once and map it to messaging numbers, web and app pages, or voice lines. Each channel gets native UI, not just plain text."
      />

      <section className="section" aria-label="Channels" style={{ paddingTop: 40 }}>
        <div className="wrap">
          <div className="grid g3">
            <article className="card chan reveal" id="messaging">
              <div className="demo" aria-hidden="true">
                <div className="bubble me">Hi, can you help me with something?</div>
                <div className="bubble">Of course. What would you like to do?</div>
                <div className="qr"><span>Option 1</span><span>Option 2</span><span>Something else</span></div>
              </div>
              <div className="body"><span className="k">01</span><h2 style={{ fontSize: 26 }}>Messaging</h2><p className="muted" style={{ marginTop: 10 }}>Works with popular messaging platforms, with carousels, quick replies, list forms and call buttons. Rapid-fire messages are merged and media links are signed.</p></div>
            </article>
            <article className="card chan reveal d1" id="sdk">
              <div className="demo" aria-hidden="true">
                <div className="bubble">Here’s what I found:</div>
                <div className="carcards">
                  <div className="carcard"><div className="img" /><b>Result 1</b><small>Short summary</small></div>
                  <div className="carcard"><div className="img" /><b>Result 2</b><small>Short summary</small></div>
                </div>
                <div className="qr"><span>Tell me more</span><span>Talk to a person</span></div>
              </div>
              <div className="body"><span className="k">02</span><h2 style={{ fontSize: 26 }}>Web &amp; app</h2><p className="muted" style={{ marginTop: 10 }}>Real-time messaging with typing indicators, read receipts and cancel. Built-in widgets include cards, pickers and AI summaries, with handoff to a human.</p></div>
            </article>
            <article className="card chan reveal d2" id="voice">
              <div className="demo" style={{ justifyContent: 'center', gap: 16 }} aria-hidden="true">
                <div className="wave">{bars.map(([h, d], i) => <i key={i} style={{ height: h, animationDelay: d }} />)}</div>
                <div className="langs">{langs.map((l) => <span key={l}>{l}</span>)}</div>
              </div>
              <div className="body"><span className="k">03</span><h2 style={{ fontSize: 26 }}>Voice</h2><p className="muted" style={{ marginTop: 10 }}>Realtime voice with semantic turn detection and a pre-rendered first message. Amounts are read aloud the Indian way: &quot;four lakh fifty thousand&quot;.</p></div>
            </article>
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="native-title" style={{ paddingTop: 0 }}>
        <div className="wrap split">
          <SectionHead eyebrow="Native everywhere" id="native-title" title="Agents send UI, not walls of text.">
            <p>The same structured response renders as a carousel in a messaging app, cards in your app and a spoken summary on a call.</p>
          </SectionHead>
          <div className="grid g2">
            <article className="card reveal"><h3>One agent, many numbers</h3><p>Map a single agent to several messaging numbers, web and app pages, and voice lines, or give each its own persona.</p></article>
            <article className="card reveal d1"><h3>Human handoff</h3><p>Mark a session as transferred and a human takes over in the same thread, with the full transcript.</p></article>
            <article className="card reveal"><h3>Media in, answers out</h3><p>Photos, voice notes and documents are understood and answered in context.</p></article>
            <article className="card reveal d1"><h3>Indian languages</h3><p>English, Hindi, Tamil, Telugu, Kannada, Malayalam, Marathi and Gujarati across chat and voice.</p></article>
          </div>
        </div>
      </section>

      <FAQ items={channelsFaqs} id="channels-faq" title="Questions about channels" />

      <Cta />
    </>
  );
}
