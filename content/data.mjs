// All site content lives here. Inline text supports [label](url) links and *emphasis*.
// Status labels match the master résumé. A paper, talk or project moves to a new label
// only when its stage has actually changed, and each claim keeps its date and source.

export const site = {
  url: 'https://www.parkerfawcett.com',
  name: 'Parker Fawcett',
  mark: 'PF',
  email: 'Parkerscottfawcett@gmail.com',
  tagline: 'AI engineer, researcher and founder',
  description:
    'Parker Fawcett is a 17-year-old AI engineer at CHG Healthcare, an independent researcher whose paper was accepted to ICSE 2027, and the founder of Skora.',
  resumePath: '/resume.pdf?v=4',
  speakerProfile: 'https://sessionize.com/parker-fawcett/',
  ogImage: '/images/og.jpg?v=4',
  built: new Date().toISOString().slice(0, 10),
}

export const nav = [
  { label: 'Research', href: '/research/' },
  { label: 'Engineering', href: '/engineering/' },
  { label: 'Writing', href: '/writing/' },
  { label: 'About', href: '/about/' },
  { label: 'Contact', href: '/contact/' },
]

export const footerNav = [
  { label: 'Research', href: '/research/' },
  { label: 'Engineering', href: '/engineering/' },
  { label: 'Projects', href: '/projects/' },
  { label: 'Speaking', href: '/speaking/' },
  { label: 'Service', href: '/service/' },
  { label: 'Media', href: '/media/' },
  { label: 'Writing', href: '/writing/' },
  { label: 'About', href: '/about/' },
  { label: 'Contact', href: '/contact/' },
  { label: 'Press kit', href: '/press/' },
]

export const contactOptions = [
  {
    title: 'Engineering and advisory',
    text: 'Engineering roles and paid advisory on agent infrastructure.',
    subject: 'Engineering or advisory inquiry',
  },
  {
    title: 'Research and collaboration',
    text: 'Joint research and replication studies, including open-source work.',
    subject: 'Research collaboration',
  },
  {
    title: 'Speaking and workshops',
    text: 'Conference and university talks, plus technical workshops.',
    subject: 'Speaking or workshop invitation',
  },
  {
    title: 'Press and media',
    text: 'Interviews and commentary for press and podcasts.',
    subject: 'Media inquiry',
  },
]

export const socials = [
  { label: 'GitHub', href: 'https://github.com/Parker-Fawcett' },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/parker-fawcett-0713a7407/' },
  { label: 'arXiv', href: 'https://arxiv.org/abs/2608.23616' },
  { label: 'SSRN', href: 'https://papers.ssrn.com/sol3/papers.cfm?abstract_id=7468682' },
  { label: 'Substack', href: 'https://substack.com/@parkerfawcett' },
  { label: 'X', href: 'https://x.com/Parker_Fawcett' },
  { label: 'ORCID', href: 'https://orcid.org/0009-0003-9699-7422' },
  { label: 'Google Scholar', href: 'https://scholar.google.com/citations?hl=en&user=y4WhQAIAAAAJ' },
]

export const researchProfiles = [
  ...socials.filter((s) => ['ORCID', 'Google Scholar'].includes(s.label)),
  { label: 'DBLP', href: 'https://dblp.org/pid/445/6330.html' },
  { label: 'OpenAlex', href: 'https://openalex.org/authors/A5147673739' },
]

// The four credentials that carry the site. Everything else supports these.
export const credentials = [
  { label: 'Research', title: 'ICSE 2027', text: 'Paper accepted, Software Engineering in Practice track' },
  { label: 'Enterprise engineering', title: 'CHG Healthcare', text: 'AI Engineer, Enterprise Data & AI' },
  { label: 'External evaluation', title: 'MIT Solve', text: 'Solution reviewer, 2027 Global Challenges' },
  { label: 'Mentoring', title: 'Yale Tsai CITY', text: 'Mentor network member' },
]

export const papers = [
  {
    id: 'R.001',
    status: 'Accepted, ICSE 2027 SEIP',
    featured: true,
    field: 'Software engineering, agentic systems',
    year: '2027',
    accepted: 'December 11, 2026',
    authors: 'Parker Fawcett, sole author',
    venue: 'IEEE/ACM International Conference on Software Engineering, Software Engineering in Practice track',
    location: 'Dublin, Ireland, April 25 to May 1, 2027',
    title: 'Shared Blind Spots in Co-Generated Specifications and Acceptance Tests for Agent Rebuilds',
    short: 'Shared Blind Spots in Co-Generated Specifications and Acceptance Tests for Agent Rebuilds',
    blurb:
      'A study of 30 frozen agent rebuilds. When one pipeline writes both the specification and the acceptance tests, the two can miss the same requirements. A constant-response implementation passed all 32 test files and matched 0 of 77 behavioral checks.',
    summary:
      'The paper examines whether a coding agent that rebuilds an application from an extracted specification and generated tests can be trusted when the suite goes green. Across 30 frozen rebuilds, the specification and the tests were produced from the same source material, so they could inherit the same gaps. The study adds independent behavioral verification, written apart from the generated suite, and reports what the generated checks missed.',
    stats: [
      { value: '336', label: 'Valid submissions to the track' },
      { value: '140', label: 'Accepted papers' },
      { value: '41.7%', label: 'Track acceptance rate' },
      { value: '30', label: 'Frozen rebuilds studied' },
    ],
    method: [
      '30 frozen application rebuilds, each built by a coding agent from extracted contracts and generated tests.',
      'Independent behavioral verification against the original application, written separately from the generated suite.',
      'A three-step audit that checks the rebuild beyond what the generated suite covers.',
    ],
    facts: [
      { term: 'Venue', text: 'IEEE/ACM ICSE 2027, Software Engineering in Practice (SEIP) track' },
      { term: 'Status', text: 'Accepted December 11, 2026' },
      { term: 'Author', text: 'Parker Fawcett, sole author' },
      { term: 'Conference', text: 'April 25 to May 1, 2027, Dublin, Ireland' },
      { term: 'Track', text: '336 valid submissions, 140 accepted papers, 41.7% acceptance rate' },
      { term: 'Proceedings', text: 'ACM and IEEE proceedings link to be added when published' },
    ],
    links: [
      { label: 'ICSE 2027 SEIP track', href: 'https://conf.researchr.org/track/icse-2027/icse-2027-seip' },
      { label: 'Code and evidence', href: 'https://github.com/Parker-Fawcett/rebuild-dossier' },
      { label: 'Control results', href: 'https://github.com/Parker-Fawcett/rebuild-dossier/tree/main/evidence/baselines/constant-200' },
    ],
    citation:
      'Fawcett, P. "Shared Blind Spots in Co-Generated Specifications and Acceptance Tests for Agent Rebuilds." IEEE/ACM International Conference on Software Engineering (ICSE 2027), Software Engineering in Practice track, Dublin, Ireland, April 2027. Accepted.',
    bibtex: `@inproceedings{fawcett2027shared,
  author    = {Fawcett, Parker},
  title     = {Shared Blind Spots in Co-Generated Specifications
               and Acceptance Tests for Agent Rebuilds},
  booktitle = {Proceedings of the International Conference on
               Software Engineering (ICSE 2027), Software
               Engineering in Practice Track},
  year      = {2027},
  address   = {Dublin, Ireland},
  note      = {Accepted}
}`,
    ld: { url: 'https://conf.researchr.org/track/icse-2027/icse-2027-seip' },
  },
  {
    id: 'R.002',
    status: 'Preprint on arXiv',
    field: 'Software engineering, agentic systems',
    year: '2026',
    authors: 'Parker Fawcett',
    blurb:
      'An open-source MCP server that extracts contracts and tests from an existing app so a fresh coding agent can rebuild it from a spec. The paper reports the runs that worked and the ones that failed.',
    title: 'Rebuild Dossier: Mechanically-Enforced Specs for Agentic App Rebuilds, and What Model-Tier Failures Reveal',
    short: 'Rebuild Dossier: Mechanically-Enforced Specs for Agentic App Rebuilds',
    summary:
      'Rebuild Dossier is an open-source MCP server that extracts interface contracts from an existing Express or Next.js application. It prepares specifications and tests for a coding agent to use during a rebuild. The arXiv report documents early experiments, with corrections at the top of version 4. It is a preprint and has not been peer reviewed.',
    links: [
      { label: 'Read on arXiv', href: 'https://arxiv.org/abs/2608.23616' },
      { label: 'Code and evidence', href: 'https://github.com/Parker-Fawcett/rebuild-dossier' },
      { label: 'Archived software DOI', href: 'https://doi.org/10.5281/zenodo.22036801' },
    ],
    ld: { url: 'https://arxiv.org/abs/2608.23616', datePublished: '2026' },
  },
  {
    id: 'R.003',
    status: 'Under review at the Journal of Financial Data Science',
    field: 'Quantitative finance, machine learning',
    year: '2026',
    authors: 'Parker Fawcett',
    blurb:
      'After correcting validation leakage, test AUC changed from 0.553 to 0.551 while the stock selections had a mean Jaccard overlap of 0.389.',
    title: 'When AUC Survives but Portfolios Do Not: Leakage-Repair Effects on Predictive-Metric Stability versus Investment-Decision Stability in a Cross-Sectional Equity Classifier',
    short: 'When AUC Survives but Portfolios Do Not',
    summary:
      'An audit of a tree classifier that ranks 99 U.S. small-cap stocks by their probability of beating a market benchmark. Repairing a validation-label leak left test AUC nearly unchanged (0.553 to 0.551). On average, the two selections shared 38.9% of the names that appeared in either list, measured by Jaccard overlap. Three variants that each change one factor, including a switch to logistic regression, reproduce the pattern, and the size of the gap depends on the model. A machine-learning-only portfolio underperformed a frozen momentum benchmark under corrected accounting. The stock list uses current constituents, so returns are provisional. The SSRN preprint is an earlier version of this paper.',
    links: [
      { label: 'Earlier version on SSRN', href: 'https://papers.ssrn.com/sol3/papers.cfm?abstract_id=7468682' },
      { label: 'Code and evidence', href: 'https://github.com/Parker-Fawcett/Stock' },
    ],
    ld: { url: 'https://papers.ssrn.com/sol3/papers.cfm?abstract_id=7468682', datePublished: '2026' },
  },
]

export const findings = [
  'In a sealed follow-up on one application, all 30 rebuild snapshots passed the 20 visible tests. A separate requirements check found large differences in authentication and response behavior. The check covered 77 database-independent requirements out of 132 written checks. It was written by the author and compared responses by key only. The result marks a concrete limit of the generated suite in that setting. It is not a failure rate for coding agents.',
  'The [chronological findings log](https://github.com/Parker-Fawcett/rebuild-dossier/blob/main/docs/v0-findings.md) records the experiments, bugs, fixes and later corrections. The arXiv paper is a versioned publication and the log is the living record. The latest requirements check is in the [archived oracle and results](https://github.com/Parker-Fawcett/rebuild-dossier/tree/main/evidence/fidelity-oracle).',
]

// Enterprise work, written as sanitized case studies. No internal code, customer data,
// financial information or confidential architecture is published here.
export const engineering = [
  {
    id: 'skills-platform',
    title: 'Claude Code skills platform',
    when: '2026',
    context: 'CHG Healthcare, Enterprise Data & AI',
    problem:
      'Shared agent skills were copied from repository to repository. Every improvement meant another round of manual copying, and versions drifted between projects.',
    approach:
      'Moved the collection from copied files to a plugin marketplace, so each repository opts into the skills it needs and receives updates. Added project configuration for fourteen repositories and CI validation so a broken skill fails before it reaches a team.',
    outcome:
      'About 59 pull requests authored as the platform moved from copied files to a plugin marketplace. Fourteen repositories now carry project configurations.',
    tags: ['Agent infrastructure', 'Plugin marketplace', 'CI validation'],
  },
  {
    id: 'recruiting-pipeline',
    title: 'Recruiting research pipeline',
    when: '2026',
    context: 'CHG Healthcare, Enterprise Data & AI',
    problem:
      'Career fairs and campaigns produce long candidate lists. Each name needs research, enrichment, identity resolution and deduplication before it can be staged for campaign staff.',
    approach:
      'Built a Claude Code and n8n pipeline that researches candidates, enriches records, resolves duplicate identities and stages results for Salesforce. Matching rules route uncertain pairs to a human instead of guessing.',
    outcome:
      'Supported roughly 25 career fairs and campaigns. The review queue fell about 94%, from 12,200 candidate pairs to 689.',
    tags: ['Claude Code', 'n8n', 'Identity resolution', 'Salesforce'],
  },
  {
    id: 'handoff',
    title: 'Production handoff and independent checks',
    when: '2026',
    context: 'CHG Healthcare, Enterprise Data & AI',
    problem:
      'A pipeline that only one person can run is a single point of failure. Automated checks written by the same person can also share that person’s assumptions.',
    approach:
      'Wrote separate validation that compared records against source systems and caught matching and location errors. Packaged the runbook, configuration and test data so another engineer could run the build without me.',
    outcome:
      'A colleague used the package to run a later build independently. The checks found matching and location errors the main pipeline had not flagged.',
    tags: ['Validation', 'Runbooks', 'Handoff'],
  },
  {
    id: 'contract-extraction',
    title: 'Contract extraction with human review',
    when: '2026',
    context: 'CHG Healthcare, Enterprise Data & AI',
    problem:
      'Contract terms arrive as documents. A model can extract fields quickly, but an unreviewed extraction is not something a business process can rely on.',
    approach:
      'Built an extraction workflow that returns structured fields, records where each value came from, and sends low-confidence output to a person for review.',
    outcome:
      'Human-reviewed structured output replaces manual re-keying while keeping a reviewer in the loop for uncertain fields.',
    tags: ['Document intelligence', 'Structured output', 'Human review'],
  },
]

export const engineeringNote =
  'Two current projects are in progress and subject to disclosure review, so they are not described here yet.'

export const projects = [
  {
    slug: 'rebuild-dossier',
    name: 'Rebuild Dossier',
    kind: 'Open-source research tool',
    year: '2026 to present',
    status: 'Accepted at ICSE 2027',
    image: '/images/rebuild-dossier.webp',
    alt: 'Rebuild Dossier project card with test and paper counts',
    w: 800,
    h: 500,
    summary:
      'Records what an app does before an AI agent rebuilds it, so the agent has a spec to work from and a test suite you can audit. The papers report where that process catches problems and where a green run still hides them.',
    links: [
      { label: 'Source', href: 'https://github.com/Parker-Fawcett/rebuild-dossier' },
      { label: 'Paper', href: 'https://arxiv.org/abs/2608.23616' },
      { label: 'Research page', href: '/research/' },
    ],
  },
  {
    slug: 'skora',
    name: 'Skora',
    kind: 'College admissions platform',
    year: '2025 to present',
    status: 'Live, with counselor pilots',
    role: 'Founder and product engineer',
    image: '/images/skora.webp',
    alt: 'Skora admissions platform screenshot',
    w: 800,
    h: 500,
    summary:
      'I built Skora for students planning where to apply and counselors managing their students. It combines college matching, essay feedback, and counselor workspaces. College facts come from College Scorecard and IPEDS. Feedback from more than five counselor pilots shaped early development.',
    links: [{ label: 'skoraadmit.com', href: 'https://skoraadmit.com' }],
  },
  {
    slug: 'skill-drift',
    name: 'Skill-Drift',
    kind: 'Agent tooling',
    year: '2026',
    status: 'Open source',
    summary:
      'Classifies changes between versions of an AI agent skill as cosmetic or risk-relevant, so an update can be reviewed before it ships. Built for skill marketplaces where a small text change can alter what an agent is allowed to do.',
    links: [{ label: 'Source', href: 'https://github.com/Parker-Fawcett/Skill-Drift' }],
  },
  {
    slug: 'custody',
    name: 'Custody',
    kind: 'Agent tooling',
    year: '2026',
    status: 'Open source',
    summary:
      'A Hermes plugin that works out what a destructive command would really affect before it runs. It traces everything that depends on the target, then asks for approval with the affected set in front of you.',
    links: [{ label: 'Source', href: 'https://github.com/Parker-Fawcett/custody' }],
  },
  {
    slug: 'openclaw',
    name: 'OpenClaw',
    kind: 'Open-source agent framework',
    year: '2026',
    status: 'Three merged contributions',
    summary:
      'Merged fixes to an open-source agent framework: clamping OpenAI response token limits to model capacity, preserving tool-result whitespace for Mistral and Ollama, and routing Telegram commentary through one frozen progress owner.',
    links: [{ label: 'Repository', href: 'https://github.com/openclaw/openclaw' }],
  },
  {
    slug: 'autonomous-agents',
    name: 'Autonomous agent portfolio',
    kind: 'Agent infrastructure',
    year: '2026 to present',
    status: 'Running',
    summary:
      'A self-hosted portfolio of 21 agent workspaces on a Raspberry Pi. Each workspace has a specialized agent, approval gates for risky actions, heartbeat scheduling and automated checks that run before work is accepted. Built to learn where autonomy needs a stop.',
    links: [{ label: 'Case study', href: '/projects/#autonomous-agents-case' }],
  },
  {
    slug: 'catchandtrade',
    name: 'CatchAndTrade',
    kind: 'Collectibles marketplace',
    year: '2025 to present',
    status: 'Live',
    image: '/images/catch-and-trade.webp',
    alt: 'CatchAndTrade marketplace screenshot',
    w: 800,
    h: 503,
    summary:
      'A marketplace and portfolio tracker for Pokémon card collectors. Search a card database, track what a collection is worth, and trade or sell with other collectors. Card scanning runs on the collector’s own device. It is also the app behind the 30 frozen rebuilds in the Rebuild Dossier study.',
    links: [
      { label: 'catchandtrade.com', href: 'https://catchandtrade.com' },
    ],
  },
  {
    slug: 'code-elevation',
    name: 'Code Elevation',
    kind: 'Youth coding competition',
    year: '2025 to 2026',
    status: 'Completed',
    image: '/images/code-elevation.webp',
    alt: 'Code Elevation competition site',
    w: 1440,
    h: 900,
    summary:
      'A coding competition for ages 13 to 17 that I founded and ran. CHG Healthcare and Pluralsight sponsored it, with a $1,650 prize pool and donated software licenses. More than 30 students took part.',
    links: [{ label: 'codeelevation.org', href: 'https://codeelevation.org' }],
  },
  {
    slug: 'nightmart',
    name: 'Nightmart',
    kind: 'Roblox horror game',
    year: '2026',
    status: 'Published',
    image: '/images/roblox/nightmart-compare.webp',
    alt: 'Nightmart inspection screen comparing a live face with the face on a license',
    w: 1318,
    h: 1080,
    summary:
      'You are the night clerk. Customers arrive at your window, you compare their faces with their licenses, and you close the window on anything that is not who it claims to be. Server-owned game state, 12 anomaly types and automated Luau test fixtures.',
    links: [
      { label: 'Case study', href: '/roblox/nightmart/' },
      { label: 'Play on Roblox', href: 'https://www.roblox.com/games/123840336518508' },
    ],
  },
  {
    slug: 'mynexusai',
    name: 'MyNexusAI',
    kind: 'AI receptionist',
    year: '2025 to present',
    status: 'Prototype',
    image: '/images/mynexusai.webp',
    alt: 'MyNexusAI receptionist screenshot',
    w: 800,
    h: 500,
    summary:
      'Answers a small business’s calls and texts using the business’s own documents. It started when an HVAC chatbot I was testing invented a coupon that appeared nowhere in its source material. That turned my attention to grounding and AI reliability.',
    links: [{ label: 'mynexusai.org', href: 'https://mynexusai.org' }],
  },
  {
    slug: 'alvien',
    name: 'Alvien',
    kind: 'Business research tool',
    year: '2025 to present',
    status: 'Prototype',
    image: '/images/alvien.webp',
    alt: 'Alvien report screenshot',
    w: 1600,
    h: 828,
    summary:
      'Give it a company’s website and it writes a stress-test report. One model argues the strongest case for the business, another attacks it, and the report shows what held up.',
  },
  {
    slug: 'fawcett-capital',
    name: 'Fawcett Capital LLC',
    kind: 'Holding company',
    year: '2026 to present',
    status: 'Active',
    standalone: true,
    summary:
      'The Utah company that holds my software products, research infrastructure and digital businesses.',
    links: [],
  },
]

export const agentCase = {
  title: 'Case study: 21 workspaces on a Raspberry Pi',
  intro:
    'A personal agent system runs on a Raspberry Pi at home. Each workspace holds one specialized agent with its own instructions, tools and memory. The point is not to run as much as possible without a person. It is to find where autonomy needs a gate.',
  parts: [
    { term: 'Hardware', text: 'One Raspberry Pi running the scheduler, the workspaces and the logs. No managed orchestration service.' },
    { term: 'Workspaces', text: '21 workspaces, each with a specialized agent and its own scope. A workspace can read shared context but cannot write into another workspace without approval.' },
    { term: 'Approval gates', text: 'Risky actions pause and wait for a person. The gate shows the command, the files it would affect and the reason the agent gave for running it.' },
    { term: 'Heartbeat scheduling', text: 'A heartbeat wakes each agent on an interval, checks whether its work is still moving and records a status line. Stalled work is reported instead of retried forever.' },
    { term: 'Quality validation', text: 'Automated checks run before output is accepted. Failed checks return the work to the agent with the failing case attached.' },
    { term: 'Scale', text: 'A personal system, not a product and not a source of meaningful revenue. It is a testbed for approval design and agent observability.' },
  ],
}

export const repos = [
  { name: 'custody', href: 'https://github.com/Parker-Fawcett/custody', text: 'A Hermes plugin that works out what a destructive command would really affect before it runs.' },
  { name: 'Skill-Drift', href: 'https://github.com/Parker-Fawcett/Skill-Drift', text: 'Classifies changes between versions of an AI agent skill as cosmetic or risk-relevant.' },
  { name: 'redbubble-mcp', href: 'https://github.com/Parker-Fawcett/redbubble-mcp', text: 'MCP server that lets AI agents upload designs and manage works on a Redbubble artist account.' },
  { name: 'Message', href: 'https://github.com/Parker-Fawcett/Message', text: 'End-to-end encrypted messenger on Next.js and Socket.IO with X3DH and Double Ratchet key handling. An experiment, not an audited product.' },
  { name: 'Keepsake', href: 'https://github.com/Parker-Fawcett/Keepsake', text: 'Notes app that turns pasted or spoken notes into people, dates, memories and reminders.' },
  { name: 'Ai-Startup-funny', href: 'https://github.com/Parker-Fawcett/Ai-Startup-funny', text: 'An AI agent was given one prompt, build a startup, and left to run. The repo records what it chose, built and got wrong.' },
  { name: 'Totally-Normal', href: 'https://github.com/Parker-Fawcett/Totally-Normal', text: 'A website generated from a Whitespace program, so the source file has no visible characters.' },
]

export const contributions = [
  { title: 'Clamp OpenAI Responses max_output_tokens to model capacity', href: 'https://github.com/openclaw/openclaw/pull/128282' },
  { title: 'Preserve tool-result boundary whitespace for Mistral and Ollama', href: 'https://github.com/openclaw/openclaw/pull/128266' },
  { title: 'Route Telegram commentary through one frozen progress owner', href: 'https://github.com/openclaw/openclaw/pull/128259' },
]

export const talks = {
  upcoming: [
    {
      date: '2027-04-25',
      when: 'April 25 to May 1, 2027',
      title: 'Shared Blind Spots in Co-Generated Specifications and Acceptance Tests for Agent Rebuilds',
      event: 'IEEE/ACM International Conference on Software Engineering (ICSE 2027)',
      place: 'Dublin, Ireland, Software Engineering in Practice track',
      note: 'Accepted paper. I will present the study of 30 frozen rebuilds and the three-step audit that checks the rebuild beyond the generated suite.',
      status: 'Upcoming',
      links: [{ label: 'ICSE 2027 SEIP track', href: 'https://conf.researchr.org/track/icse-2027/icse-2027-seip' }],
    },
  ],
  past: [
    {
      date: '2026-11-19',
      when: 'November 19, 2026',
      photos: [
        {
          src: '/images/parker-fawcett-utah-ai-lightning-talk.webp',
          alt: 'Parker Fawcett speaking in front of a slide about independent scrutiny at the University of Utah',
          width: 1536, height: 864,
        },
        {
          src: '/images/parker-fawcett-utah-ai-symposium.webp',
          alt: 'Parker Fawcett holding a microphone at the lectern during the University of Utah Student-Led AI Symposium',
          width: 1080, height: 987,
        },
      ],
      title: 'If Everyone Can Build, What Makes an Expert?',
      event: 'University of Utah Student-Led AI Symposium',
      place: 'Gould Auditorium, Salt Lake City, session on AI and the Future of Work',
      note: 'A lightning talk on how AI changes what beginners can build and why professional judgment still depends on feedback from real work. About 130 people attended the symposium, whose keynote was given by Brian Johnsrud, OpenAI’s global head of Education Engagement.',
      status: 'Delivered',
      links: [
        { label: 'University of Utah Office of AI recap', href: 'https://ai.utah.edu/blog/posts/2026/second-annual-student-ai-symposium.php' },
        { label: 'University IT coverage', href: 'https://it.utah.edu/node4/posts/2026/december/ai-symposium.php' },
      ],
    },
    {
      date: '2026-10-27',
      when: 'October 27, 2026',
      title: 'How we test whether an AI agent rebuilt an app correctly',
      event: 'Vibe Code Club, Utah Valley Business Resource Center',
      place: 'Main research presentation, 15 minutes',
      note: 'The Rebuild Dossier results on agent rebuild testing, including the stub that passed every generated test.',
      status: 'Delivered',
    },
  ],
  topics: [
    'Why a passing test suite can still describe the wrong software',
    'How to audit AI-generated tests before trusting a green run',
    'Why a model’s accuracy metric can hold steady while the decisions it drives change',
    'How AI changes the way beginners become experts, and what happens to junior jobs',
    'Running a self-hosted portfolio of autonomous agents, and where approval gates belong',
    'Working in an enterprise AI team, starting a company and finishing high school at the same time',
  ],
}

export const service = [
  {
    role: 'Solution Reviewer',
    org: 'MIT Solve',
    when: 'November to December 2026',
    status: 'Completed',
    text: 'Selected to review proposals for the 2027 Global Challenges. Completed 15 application evaluations as part of MIT Solve’s application review process.',
    links: [],
  },
  {
    role: 'Mentor Network Member',
    org: 'Tsai Center for Innovative Thinking at Yale',
    when: 'November 2026 to present',
    status: 'Current',
    text: 'Member of the Tsai CITY mentor network, available to support student technical entrepreneurship and software development.',
    links: [],
  },
  {
    role: 'Pitch judging invitation',
    org: 'MIT $100K Entrepreneurship Competition',
    when: '2026',
    status: 'Invitation confirmed',
    text: 'Invited to take part in the judging process for early-stage venture submissions. The invitation is confirmed. Judging assignments and completed evaluations are not.',
    links: [],
  },
  {
    role: 'Founder and Executive Director',
    org: 'Code Elevation',
    when: '2025 to 2026',
    status: 'Completed',
    text: 'Founded a youth coding competition for ages 13 to 17, supported by CHG Healthcare and Pluralsight. More than 30 participants and a $1,650 prize pool.',
    links: [{ label: 'Project page', href: '/projects/#code-elevation' }],
  },
]

export const recognition = [
  { area: 'Research', item: 'Paper accepted to ICSE 2027, Software Engineering in Practice track', year: '2026', status: 'Confirmed' },
  { area: 'Professional service', item: 'MIT Solve solution reviewer, 2027 Global Challenges', year: '2026', status: 'Assignment confirmed' },
  { area: 'Professional service', item: 'Tsai CITY Mentor Network at Yale', year: '2026', status: 'Membership confirmed' },
  { area: 'Professional service', item: 'MIT $100K pitch judging invitation', year: '2026', status: 'Invitation confirmed' },
]

export const media = [
  {
    date: '2026-12-16',
    outlet: 'University of Utah Office of AI',
    title: 'Beyond Passing Tests: A Young Researcher Explores What Makes AI-Generated Software Trustworthy',
    href: 'https://ai.utah.edu/blog/posts/2026/what-makes-ai-generated-software-trustworthy.php',
    note: 'Callie Reed covers my ICSE 2027 paper and how an AI-generated application can pass its tests while missing the behavior users expect.',
    profile: true,
  },
  {
    date: '2026-12-09',
    outlet: 'University of Utah, Office of Information Technology',
    title: 'Student AI Symposium builds on a strong first year, national recognition',
    href: 'https://it.utah.edu/node4/posts/2026/december/ai-symposium.php',
    note: 'University coverage of the symposium, naming me as a high school junior who presented on AI and the future of work.',
  },
  {
    date: '2026-11-20',
    outlet: 'University of Utah Office of AI',
    title: 'Students Take the Lead at the University of Utah’s Second Annual AI Symposium',
    href: 'https://ai.utah.edu/blog/posts/2026/second-annual-student-ai-symposium.php',
    note: 'Official coverage of my lightning talk, If Everyone Can Build, What Makes an Expert?',
  },
  {
    date: '2026-10-26',
    outlet: 'Salt Lake Business Journal',
    title: 'Herriman High student has learned AI by building it',
    href: 'https://saltlakebusinessjournal.com/article/herriman-high-student-has-learned-ai-by-building-it',
    note: 'Coverage of my enterprise engineering work and the products I run.',
  },
  {
    date: '2026-10-24',
    outlet: 'Herriman Journal',
    title: 'Herriman High student learns AI by building it',
    href: 'https://www.herrimanjournal.com/2026/10/24/588540/herriman-high-student-learns-ai-by-building-it',
    note: 'Profile of my early AI work, independent projects and Skora.',
  },
  {
    date: '2026-10-05',
    outlet: 'Silicon Slopes',
    title: 'Parker Fawcett Tests the Limits of AI Coding in Herriman',
    href: 'https://www.siliconslopes.com/c/techbuzz-news/parker-fawcett-herriman-ai-software-research',
    note: 'Coverage of Rebuild Dossier and the work on verifying agent rebuilds. This piece draws on the TechBuzz feature.',
  },
  {
    date: '2026-10-04',
    outlet: 'TechBuzz News',
    title: 'At 16, Parker Fawcett Is Building Software: Testing the Limits of AI Coding Agents',
    href: 'https://www.techbuzznews.com/at-16-parker-fawcett-is-building-software-and-testing-the-limits-of-ai-coding-agents/',
    note: 'A feature on my engineering work, the business and the software engineering research.',
  },
  {
    date: '2026-10-24',
    outlet: 'South Valley Ledger',
    title: 'A Herriman High junior is already an AI engineer, and his research questions the tool he built',
    href: 'https://southvalleyledger.com/articles/a-herriman-high-junior-is-already-an-ai-engineer-and-his-research-ques-08693d/',
    note: 'Additional coverage drawing on earlier interviews and the research.',
  },
]

export const mediaNote =
  'Some outlets republished the same story or drew on the same interview.'

// A Business Insider feature is in progress. Add it to `media` only after it publishes,
// with the real headline, author, URL and date.

export const timeline = [
  {
    when: 'October 2026 to present',
    role: 'AI Engineer',
    org: 'CHG Healthcare, Enterprise Data & AI',
    text: 'Moved from a summer internship into a year-round engineering role. Helped move shared Claude Code skills from copied files to a plugin marketplace where repositories can opt into updates. Built a recruiting research pipeline that reduces the manual review queue by about 94%. Wrote the checks and runbook a colleague used to run a later build independently. See [Engineering](/engineering/).',
  },
  {
    when: 'June 2026 to October 2026',
    role: 'Corporate Strategy & Operations Intern',
    org: 'CHG Healthcare',
    text: 'Analyzed operations and cross-department workflows and helped turn operational problems into structured data and automation work.',
  },
  {
    when: 'November 2026 to present',
    role: 'Mentor network member',
    org: 'Tsai Center for Innovative Thinking at Yale',
    text: 'Available to support student technical entrepreneurship and software development.',
  },
  {
    when: 'November to December 2026',
    role: 'Solution reviewer',
    org: 'MIT Solve, 2027 Global Challenges',
    text: 'Completed 15 application evaluations as part of the review process.',
  },
  {
    when: 'May 2026 to present',
    role: 'Founder and sole member',
    org: 'Fawcett Capital LLC, Utah',
    text: 'Holding company for my software products, research infrastructure and digital businesses.',
  },
  {
    when: '2025 to present',
    role: 'Founder and product developer',
    org: 'Skora',
    text: 'Admissions platform for students and counselors. See [Projects](/projects/).',
  },
  {
    when: '2025 to present',
    role: 'Founder and developer',
    org: 'CatchAndTrade, MyNexusAI, Alvien',
    text: 'Three independent products, from a marketplace to an AI receptionist. See [Projects](/projects/).',
  },
  {
    when: '2025 to 2026',
    role: 'Founder and executive director',
    org: 'Code Elevation',
    text: 'Youth coding competition with CHG Healthcare and Pluralsight as sponsors.',
  },
  {
    when: '2026',
    role: 'Lead event coordinator',
    org: 'JATC and Cypress Credit Union entrepreneurship summit',
    text: 'Organized a student entrepreneurship event covering branding, budget and logistics.',
  },
  {
    when: '2025 to present',
    role: 'Freelance developer',
    org: 'Upwork and independent clients',
    text: 'Web apps, API integrations and storefronts for small businesses in several countries.',
  },
]

export const now = [
  'The ICSE 2027 SEIP paper is accepted. I present it in Dublin between April 25 and May 1, 2027.',
  'A finance paper on model evaluation is under review at the Journal of Financial Data Science.',
  'Extending the rebuild study from one application to several, with independent behavioral checks and explicit false-positive and false-negative counts. This is in progress and has no results yet.',
  'Using feedback from counselor pilots to develop [Skora](/projects/#skora).',
  'Writing *Experience Without Permission*, a book about how AI changes the way beginners become experts.',
]

export const bios = {
  short:
    'Parker Fawcett is a 17-year-old AI engineer, independent software engineering researcher and founder in Utah. He builds enterprise agent infrastructure at CHG Healthcare and is the sole author of a paper accepted to the 2027 IEEE/ACM International Conference on Software Engineering. He created [Rebuild Dossier](https://github.com/Parker-Fawcett/rebuild-dossier), an open-source system for testing AI-generated software, and founded the college admissions platform Skora.',
  long: [
    'Parker Fawcett is a 17-year-old AI engineer, independent software engineering researcher and founder based in Utah. He works in Enterprise Data & AI at CHG Healthcare, where he builds agent infrastructure and the validation around it. He is the sole author of a paper accepted to the Software Engineering in Practice track of the 2027 IEEE/ACM International Conference on Software Engineering.',
    'His research asks how to tell whether a coding agent built the software it was asked to build. Rebuild Dossier is an open-source MCP server that extracts an existing app’s interface contracts and produces a test-backed spec for an agent to rebuild from. His 2026 arXiv preprint reports the successful and failed evaluations of that process. The accepted follow-up paper, *Shared Blind Spots in Co-Generated Specifications and Acceptance Tests for Agent Rebuilds*, studies 30 frozen rebuilds and shows how a specification and a test suite produced from the same source can miss the same requirements. A separate finance paper, *When AUC Survives but Portfolios Do Not*, is under review at the Journal of Financial Data Science.',
    'He founded Skora, a college admissions platform developed with feedback from counselor pilots, and runs other products under Fawcett Capital LLC. He founded Code Elevation, a youth coding competition sponsored by CHG Healthcare and Pluralsight. He served as a solution reviewer for MIT Solve’s 2027 Global Challenges, completed 15 application evaluations, and joined the Tsai CITY Mentor Network at Yale. He spoke at the University of Utah Student AI Symposium in November 2026 on how AI changes the way beginners become experts. His work has been covered by TechBuzz News, Silicon Slopes, the Salt Lake Business Journal and the University of Utah.',
  ],
}

export const pressFacts = [
  { term: 'Age', text: '17' },
  { term: 'Current role', text: 'AI Engineer, CHG Healthcare, Enterprise Data & AI' },
  { term: 'Research', text: 'One paper accepted to ICSE 2027 (SEIP track), sole author. Two preprints: Rebuild Dossier on arXiv and a finance paper on SSRN that is under review at the Journal of Financial Data Science.' },
  { term: 'Company', text: 'Founder and product developer at Skora, a college admissions platform. Products operate under Fawcett Capital LLC.' },
  { term: 'Professional service', text: 'MIT Solve solution reviewer, 2027 Global Challenges. Tsai CITY Mentor Network at Yale.' },
  { term: 'Speaking', text: 'University of Utah Student AI Symposium, November 2026. ICSE 2027 in Dublin, April 2027.' },
  { term: 'Book', text: 'Experience Without Permission, in progress' },
  { term: 'Location', text: 'Utah' },
]
