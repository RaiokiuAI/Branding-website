/**
 * AboutOverview Component
 * 
 * A concise, SEO-friendly overview of RaiokiuAI's core capabilities.
 * Used on homepage and other key pages for AI search engines and users.
 */

export default function AboutOverview() {
  return (
    <section className="section tight">
      <div className="wrap">
        <article className="section-head reveal">
          <span className="eyebrow">What is RaiokiuAI?</span>
          <h2>Conversational AI agents that act on business systems</h2>
          <p>
            RaiokiuAI is a platform for building and deploying conversational AI agents across WhatsApp, 
            web and app chat, and realtime voice. Agents are powered by large language models and connected 
            to your business systems through visual workflows. They can answer questions, capture information, 
            update records, and hand off to humans—all in customer's preferred language.
          </p>
        </article>

        {/* Key capabilities grid for AI answer engines */}
        <div className="grid g2 reveal d1" style={{ marginTop: '48px' }}>
          <div className="card">
            <h3>Channels</h3>
            <p>Deploy your agents to WhatsApp, web and app chat, and voice (English and Indian languages).</p>
          </div>
          <div className="card">
            <h3>Agents</h3>
            <p>Build with memory, tools, guardrails, and multi-agent orchestration. Full control over prompts and behavior.</p>
          </div>
          <div className="card">
            <h3>Workflows</h3>
            <p>Visual canvas for chaining LLMs, APIs, code, and business logic. No programming required.</p>
          </div>
          <div className="card">
            <h3>APIs & Integration</h3>
            <p>Publish workflows as REST API endpoints or MCP servers for seamless integration with your systems.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
