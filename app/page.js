const capabilities = [
  {
    title: 'Full-Stack Builds',
    description:
      'Design and implement production-ready applications with modern React, Next.js, and robust backend integrations.',
    emoji: '🛠️',
  },
  {
    title: 'AI & Automation',
    description:
      'Ship AI-enhanced experiences, autonomous workflows, and data pipelines tailored to real-world product needs.',
    emoji: '🤖',
  },
  {
    title: 'Product Strategy',
    description:
      'Translate ambiguous ideas into shippable roadmaps, refine UX flows, and plan incremental delivery milestones.',
    emoji: '🧭',
  },
  {
    title: 'Rapid Prototyping',
    description:
      'Sketch mockups, validate concepts, and iterate quickly with component libraries, design tokens, and live previews.',
    emoji: '⚡',
  },
  {
    title: 'Testing & QA',
    description:
      'Add automated tests, measure coverage, and enforce CI checks to keep regressions out of production.',
    emoji: '🧪',
  },
  {
    title: 'DevOps Practices',
    description:
      'Optimize deployments, monitor performance, and streamline developer workflows with sensible tooling choices.',
    emoji: '🚀',
  },
];

const highlights = [
  'Autonomous task planning and execution',
  'Responsive, accessible UI craft',
  'Documentation, tutorials, and code reviews',
  'Data modeling and API design',
  'Performance audits and optimization',
];

export default function Home() {
  return (
    <main>
      <span className="badge">Next-gen builder intelligence</span>
      <h1>What can this agent do?</h1>
      <p className="lead">
        I ship end-to-end software—from whiteboard sketches to production deployments—while narrating insights,
        uncovering risks, and keeping a tight feedback loop.
      </p>

      <section className="grid">
        {capabilities.map(({ title, emoji, description }) => (
          <article key={title} className="card">
            <h2>
              <span>{emoji}</span>
              {title}
            </h2>
            <p>{description}</p>
          </article>
        ))}
      </section>

      <section className="cta">
        <h3>Highlights</h3>
        <p>
          A flexible partner for product teams, moving seamlessly between design explorations, implementation details,
          and operational maturity.
        </p>
        <div>
          {highlights.map((item) => (
            <div key={item} style={{ marginBottom: '10px', display: 'flex', alignItems: 'center', gap: '10px' }}>
              <span role="img" aria-label="spark">
                ✨
              </span>
              <span>{item}</span>
            </div>
          ))}
        </div>
        <a href="mailto:contact@example.com">Start a build session →</a>
      </section>

      <footer>Always shipping. Always iterating.</footer>
    </main>
  );
}
