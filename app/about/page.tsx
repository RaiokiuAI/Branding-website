import { Cta, JsonLd, PageHero, SectionHead } from '@/components/ui';
import FAQ from '@/components/FAQ';
import { pageJsonLd, pageMeta } from '@/lib/site';

const path = '/about/';
const title = 'About RaiokiuAI — conversations that act';
const description = 'RaiokiuAI builds the platform that turns AI conversations into real business outcomes for teams serving customers on WhatsApp, web, app and voice.';

export const metadata = pageMeta({
  path, title, description,
  keywords: ['RaiokiuAI', 'about RaiokiuAI', 'conversational AI company India', 'AI agents startup'],
});

const beliefs: [string, string][] = [
  ['Real data', 'Answers grounded in your live systems, not in what the model guesses.'],
  ['Real systems', 'Agents that call your APIs and finish the job, not ones that hand off a link.'],
  ['Real people', 'Customers in their own language, on the channel they already use, with a human one tap away.'],
  ['Real outcomes', 'Every conversation traced, scored and costed, so results are measured rather than assumed.'],
];

const aboutFaqs = [
  {
    question: 'Why did you start RaiokiuAI?',
    answer: 'Most AI agents don\'t actually do anything—they chat and hand off a link. We built RaiokiuAI because the gap between talking and acting is where real business problems live. We wanted to build agents that finish the job.',
  },
  {
    question: 'Why focus on WhatsApp and voice?',
    answer: 'WhatsApp is the largest messaging platform in India, and voice is how most Indians prefer to interact. These are the channels where real customers live. Building AI for channels where people don\'t go misses the point.',
  },
  {
    question: 'What does "Real outcomes" mean?',
    answer: 'Every conversation should be traceable, measured, and costed. That way you know what your agents actually accomplished, not what you hope they accomplished. That\'s why tracing, cost tracking, and measurement are built into every agent.',
  },
  {
    question: 'What do you mean by "conversations grounded in real data"?',
    answer: 'Agents connected to your APIs and databases give answers from your systems, not from what the LLM guesses. If your database says the customer\'s order is pending, the agent should say that—not guess.',
  },
  {
    question: 'Is RaiokiuAI only for large enterprises?',
    answer: 'No. We are built for teams, not just enterprises. Startups can get started immediately with early access, and we\'re committed to supporting the full range from founders to established businesses.',
  },
  {
    question: 'What is your roadmap?',
    answer: 'We are in early access. Our focus is on making agents faster, smarter, more multilingual, and easier to debug. We\'re also building more prebuilt agents and use-case templates.',
  },
];

export default function AboutPage() {
  const jsonLd = pageJsonLd({
    path,
    name: 'About',
    title,
    description,
    type: 'AboutPage',
    extra: [
      {
        '@type': 'FAQPage',
        '@id': `${new URL('/about/#faqpage', 'https://raiokiuai.com').href}`,
        mainEntity: aboutFaqs.map((faq) => ({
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

  return (
    <>
      <JsonLd data={jsonLd} />
      <PageHero
        crumb="About"
        title="Intelligence is everywhere."
        accent="Outcomes aren't."
        lede="The gap between a chatbot that talks and an agent that gets something done is where customers drop off. We build for that gap."
      />

      <div className="beam" aria-hidden="true" />

      <section className="section tight">
        <div className="wrap">
          <p className="statement reveal">A conversation is only useful if it ends in something real: <strong>a question answered, a request completed, a call routed to the right person.</strong></p>
        </div>
      </section>

      <section className="section" aria-labelledby="believe-title" style={{ paddingTop: 40 }}>
        <div className="wrap">
          <SectionHead eyebrow="What we believe" id="believe-title" title="Four things we won't compromise on." />
          <div className="pillars reveal d1">
            {beliefs.map(([t, d], i) => (
              <div className="pillar" key={t}><span className="n">0{i + 1}</span><div><h3>{t}</h3><p>{d}</p></div></div>
            ))}
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="work-title" style={{ paddingTop: 0 }}>
        <div className="wrap split">
          <SectionHead eyebrow="How we work" id="work-title" title="Built with the teams who run the journeys." />
          <div className="grid g2">
            <article className="card reveal"><h3>Business teams first</h3><p>Prompt studio, visual flows and node-by-node testing mean the people who own the journey can change it.</p></article>
            <article className="card reveal d1"><h3>Developers welcome</h3><p>Code nodes, API endpoints and MCP servers mean engineers are never boxed in.</p></article>
            <article className="card reveal"><h3>Made for India</h3><p>WhatsApp-first, multilingual voice, and amounts spoken in lakhs and crores.</p></article>
            <article className="card reveal d1"><h3>Production by default</h3><p>Guardrails, tracing and tenancy come with every agent, not as an enterprise add-on.</p></article>
          </div>
        </div>
      </section>

      <FAQ items={aboutFaqs} id="about-faq" title="Questions about RaiokiuAI" />

      <Cta />
    </>
  );
}
