import Link from 'next/link';
import { Arrow, Cta, JsonLd, PageHero, SectionHead } from '@/components/ui';
import FAQ from '@/components/FAQ';
import { pageJsonLd, pageMeta } from '@/lib/site';

const path = '/flows/';
const title = 'Flows: visual AI workflow builder | RaiokiuAI';
const description = 'Chain LLM, API, code and logic nodes on a visual canvas, test node by node, and publish as an API endpoint, MCP server or agent tool.';

export const metadata = pageMeta({
  path, title, description,
  ogTitle: 'Flows — connect AI, APIs and logic in one visual workflow',
  keywords: ['AI workflow builder', 'visual workflow automation', 'LLM workflow', 'no-code AI automation', 'MCP server builder', 'API orchestration', 'AI gateway', 'low-code integration'],
});

const VARS = '{{variables}}';

const flowsFaqs = [
  {
    question: 'What is a visual workflow?',
    answer: 'A visual workflow is a canvas where you chain LLM calls, API requests, code execution, and logic gates together. Each node outputs data that flows downstream as variables to the next node.',
  },
  {
    question: 'Can I publish a flow as an API endpoint?',
    answer: 'Yes. Every published flow gets a versioned REST API endpoint with a ready cURL command, documentation, and an execution token. Runs can be synchronous or asynchronous with webhook callbacks.',
  },
  {
    question: 'What is an MCP server?',
    answer: 'MCP (Model Context Protocol) allows you to turn a flow into a tool that Claude, ChatGPT, and other AI models can call. You can bundle multiple flows into an MCP server and share tools across teams.',
  },
  {
    question: 'How do I add code or APIs to a flow?',
    answer: 'Use code nodes to run Python or JavaScript in a sandboxed environment with time, memory, and import limits. Use API nodes to make HTTP requests, with responses automatically available as variables for downstream nodes.',
  },
  {
    question: 'What is a Knowledge node?',
    answer: 'A Knowledge node enables RAG (Retrieval-Augmented Generation) by searching your knowledge bases and injecting relevant context into an LLM node. This keeps answers grounded in your data.',
  },
  {
    question: 'How does RaiokiuAI track timeouts and costs?',
    answer: 'Each node has individual timeouts and memory limits. The entire flow has a run budget with per-node cost tracking through a single AI gateway key, so you see spend at any granularity.',
  },
];

export default function FlowsPage() {
  const jsonLd = pageJsonLd({
    path,
    name: 'Flows',
    title,
    description,
    extra: [
      {
        '@type': 'FAQPage',
        '@id': `${new URL('/flows/#faqpage', 'https://raiokiuai.com').href}`,
        mainEntity: flowsFaqs.map((faq) => ({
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
        crumb="Flows"
        title="Connect AI, APIs and logic"
        accent="in one flow."
        lede={<>Flows is a visual canvas for AI workflows. Pull upstream outputs into any node as <span className="mono">{VARS}</span>, test one node at a time, and publish when it works.</>}
      >
        <Link className="btn btn-primary" href="/contact/">Start building <Arrow /></Link>
        <a className="btn btn-ghost" href="#ship">Ways to ship</a>
      </PageHero>

      <section className="section" aria-labelledby="build-title" style={{ paddingTop: 40 }}>
        <div className="wrap split">
          <SectionHead eyebrow="Build" id="build-title" title="Built for the way teams actually test.">
            <p>Run a single node against live data, inspect the output, then wire it into the next step.</p>
          </SectionHead>
          <div className="grid g2">
            <article className="card reveal"><span className="k">Gateway</span><h3>One key, every model</h3><p>An AI gateway gives you OpenAI, Gemini and Claude models behind a single key, with live model discovery and per-flow spend tracking.</p></article>
            <article className="card reveal d1"><span className="k">Sandbox</span><h3>Sandboxed code</h3><p>Run Python or JavaScript inline in a sandbox with time, memory and import limits.</p></article>
            <article className="card reveal"><span className="k">Variables</span><h3>Data flows downstream</h3><p>Reference any upstream output with <span className="mono">{VARS}</span> and reshape it with jq, without glue code.</p></article>
            <article className="card reveal d1"><span className="k">Versions</span><h3>Publish with confidence</h3><p>Every publish is versioned, so agents and integrations keep calling the version they were tested against.</p></article>
          </div>
        </div>
      </section>

      <section className="section" id="ship" aria-labelledby="ship-title" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <SectionHead eyebrow="Ship as" id="ship-title" title="One flow. Three ways to use it." />
          <div className="grid g3">
            <article className="card card-glow reveal"><span className="k">01 · Endpoint</span><h3>API endpoint</h3><p>Every published flow gets a versioned URL, a ready cURL and an execution token. Runs can be sync, or async with a webhook callback.</p></article>
            <article className="card card-glow reveal d1"><span className="k">02 · MCP</span><h3>MCP server</h3><p>Turn a REST API, a cURL or a whole flow into MCP tools, bundle them into a server, and share it across teams.</p></article>
            <article className="card card-glow reveal d2"><span className="k">03 · Tool</span><h3>Agent tool</h3><p>Agents call flows directly. Responses are validated and cached automatically.</p></article>
          </div>
        </div>
      </section>

      <FAQ items={flowsFaqs} id="flows-faq" title="Questions about visual workflows" />

      <Cta />
    </>
  );
}
