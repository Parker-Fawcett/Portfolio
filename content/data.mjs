// All site content lives here. Inline text supports [label](url) links and *emphasis*.
// Status labels match the master résumé: submitted or under review papers are labeled that way
// and an accepted talk is labeled upcoming until it has been delivered.

export const site = {
  url: 'https://www.parkerfawcett.com',
  name: 'Parker Fawcett',
  email: 'Parkerscottfawcett@gmail.com',
  tagline: 'AI Engineer · Software Engineering Researcher · Founder',
  age: 17, // update on the next birthday; used on the home page and in the press bio
  description:
    'Parker Fawcett is a 17-year-old AI engineer at CHG Healthcare, sole author of a paper accepted to ICSE 2027 (SEIP), creator of Rebuild Dossier, founder of Skora Admit, and a solution reviewer for MIT Solve.',
  resumePath: '/resume.pdf?v=4',
  ogImage: '/images/og.jpg?v=3',
  built: new Date().toISOString().slice(0, 10),
}

export const nav = [
  { label: 'Research', href: '/research/' },
  { label: 'Engineering', href: '/engineering/' },
  { label: 'Projects', href: '/projects/' },
  { label: 'Speaking', href: '/speaking/' },
  { label: 'Service', href: '/service/' },
  { label: 'Media', href: '/media/' },
  { label: 'Writing', href: '/writing/' },
  { label: 'About', href: '/about/' },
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

export const icse = {
  title: 'Shared Blind Spots in Co-Generated Specifications and Acceptance Tests for Agent Rebuilds',
  venue: 'IEEE/ACM International Conference on Software Engineering (ICSE 2027), Software Engineering in Practice (SEIP) track',
  place: 'Dublin, Ireland',
  dates: 'April 25 to May 1, 2027',
  accepted: 'December 11, 2026',
  site: 'https://conf.researchr.org/track/icse-2027/icse-2027-seip',
  // Source for the figures: the track's acceptance notification, December 11, 2026.
  stats: [
    { n: '336', l: 'Valid submissions' },
    { n: '140', l: 'Accepted papers' },
    { n: '41.7%', l: 'Track acceptance rate' },
    { n: '17', l: 'Age at acceptance' },
  ],
  citation:
    'Fawcett, P. (2027). Shared Blind Spots in Co-Generated Specifications and Acceptance Tests for Agent Rebuilds. In IEEE/ACM International Conference on Software Engineering (ICSE 2027), Software Engineering in Practice track, Dublin, Ireland. Accepted December 11, 2026; to appear.',
  bibtex: `@inproceedings{fawcett2027sharedblindspots,
  author    = {Fawcett, Parker},
  title     = {Shared Blind Spots in Co-Generated Specifications and Acceptance Tests for Agent Rebuilds},
  booktitle = {IEEE/ACM International Conference on Software Engineering (ICSE 2027), Software Engineering in Practice Track},
  year      = {2027},
  address   = {Dublin, Ireland},
  note      = {Accepted December 11, 2026; to appear. Proceedings DOI pending.}
}`,
}

export const papers = [
  {
    id: 'R.001',
    blurb:
      'Sole-author paper on 30 frozen rebuilds, independent behavioral verification and a three-step audit. In a separate control, a constant-response implementation passed all 32 test files and matched 0 of 77 behavioral checks.',
    status: 'Accepted at ICSE 2027 SEIP',
    field: 'Software engineering, agentic systems',
    year: '2026',
    title: icse.title,
    short: icse.title,
    summary:
      'Sole author. Accepted December 11, 2026 to the Software Engineering in Practice track of ICSE 2027 in Dublin. The paper evaluates 30 frozen application rebuilds and uses independent behavioral verification and a three-step audit to show how specifications and tests derived from the same source can miss the same requirements. In a separate control on one application, a constant-response implementation passed 20 visible and 12 held-out test files and matched 0 of 77 separate behavioral checks.',
    links: [
      { label: 'Conference track', href: icse.site },
      { label: 'Code and evidence', href: 'https://github.com/Parker-Fawcett/rebuild-dossier' },
      { label: 'Control results', href: 'https://github.com/Parker-Fawcett/rebuild-dossier/tree/main/evidence/baselines/constant-200' },
      { label: 'Cite this paper', href: '/research/#cite' },
    ],
    ld: { url: icse.site },
  },
  {
    id: 'R.002',
    blurb:
      'The earlier, not peer-reviewed arXiv report on Rebuild Dossier, an open-source MCP server that extracts contracts and tests from an existing app so a fresh coding agent can rebuild it from a spec. It reports the runs that worked and the ones that failed.',
    status: 'Preprint on arXiv',
    field: 'Software engineering, agentic systems',
    year: '2026',
    title: 'Rebuild Dossier: Mechanically-Enforced Specs for Agentic App Rebuilds, and What Model-Tier Failures Reveal',
    short: 'Rebuild Dossier: Mechanically-Enforced Specs for Agentic App Rebuilds',
    summary:
      'The earlier research that led to the accepted ICSE paper. Rebuild Dossier is an open-source MCP server that extracts interface contracts from an existing Express or Next.js application and prepares specifications and tests for a coding agent to use during a rebuild. The arXiv report documents early experiments, with corrections at the top of version 4. It has not been peer reviewed.',
    links: [
      { label: 'Read on arXiv', href: 'https://arxiv.org/abs/2608.23616' },
      { label: 'Code and evidence', href: 'https://github.com/Parker-Fawcett/rebuild-dossier' },
      { label: 'Archived software DOI', href: 'https://doi.org/10.5281/zenodo.22036801' },
    ],
    ld: { url: 'https://arxiv.org/abs/2608.23616', datePublished: '2026' },
  },
  {
    id: 'R.003',
    blurb:
      'After correcting validation leakage, test AUC changed from 0.553 to 0.551 while the stock selections had a mean Jaccard overlap of 0.389.',
    status: 'Under review at the Journal of Financial Data Science',
    field: 'Quantitative finance, machine learning',
    year: '2026',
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

export const projects = [
  {
    slug: 'rebuild-dossier',
    name: 'Rebuild Dossier',
    kind: 'Peer-reviewed research and open-source infrastructure',
    year: '2026',
    status: 'Active research',
    featured: true,
    summary:
      'Records what an app does before an AI agent rebuilds it, so the agent has a spec to work from and a test suite you can audit. The accepted ICSE 2027 paper and the earlier arXiv report show where that process catches problems and where a green run still hides them.',
    links: [
      { label: 'Source', href: 'https://github.com/Parker-Fawcett/rebuild-dossier' },
      { label: 'Research page', href: '/research/' },
    ],
  },
  {
    slug: 'skora',
    name: 'Skora Admit',
    kind: 'College admissions platform. Founder, CEO and product engineering',
    year: '2025 to present',
    status: 'Live, with counselor pilots',
    featured: true,
    image: '/images/skora.webp',
    alt: 'Skora admissions platform screenshot',
    w: 800,
    h: 500,
    summary:
      'I built Skora Admit for students planning where to apply and counselors managing their students. It combines college matching, essay feedback, and counselor workspaces. College facts come from College Scorecard and IPEDS. Feedback from more than five counselor pilots shaped early development.',
    links: [{ label: 'skoraadmit.com', href: 'https://skoraadmit.com' }],
  },
  {
    slug: 'skill-drift',
    name: 'Skill-Drift',
    kind: 'Agent skill change classification',
    year: '2026',
    status: 'Open source',
    summary: 'Classifies changes between versions of an AI agent skill as cosmetic or risk-relevant.',
    links: [{ label: 'Source', href: 'https://github.com/Parker-Fawcett/Skill-Drift' }],
  },
  {
    slug: 'custody',
    name: 'Custody',
    kind: 'Agent command safety and authorization',
    year: '2026',
    status: 'Open source',
    summary: 'A Hermes plugin that works out what a destructive command would really affect before it runs.',
    links: [{ label: 'Source', href: 'https://github.com/Parker-Fawcett/custody' }],
  },
  {
    slug: 'openclaw',
    name: 'OpenClaw contributions',
    kind: 'Upstream open-source work',
    year: '2026',
    status: 'Three merged',
    featured: true,
    summary: 'Three merged contributions to OpenClaw, an open-source agent framework: an output-token clamp for OpenAI Responses, whitespace handling for Mistral and Ollama tool results, and Telegram progress routing.',
    links: [
      { label: 'The three pull requests', href: '/projects/#open-source' },
      { label: 'OpenClaw', href: 'https://github.com/openclaw/openclaw' },
    ],
  },
  {
    slug: 'agent-portfolio',
    name: 'Autonomous agent portfolio',
    kind: 'Multi-agent orchestration experiment',
    year: '2026 to present',
    status: 'Experiment, no meaningful revenue',
    featured: true,
    summary:
      'A Raspberry Pi running 21 agent workspaces with specialized agents, approval gates, heartbeat scheduling and automated quality validation. It is an orchestration experiment, not a profitable business.',
    links: [{ label: 'Technical case study', href: '/engineering/#agent-portfolio' }],
  },
  {
    slug: 'catchandtrade',
    name: 'CatchAndTrade',
    kind: 'Full-stack marketplace and research testbed',
    year: '2025 to present',
    status: 'Live',
    image: '/images/catch-and-trade.webp',
    alt: 'CatchAndTrade marketplace screenshot',
    w: 800,
    h: 503,
    summary:
      'A marketplace and portfolio tracker for Pokémon card collectors. Search a card database, track what a collection is worth, and trade or sell with other collectors. Card scanning runs on the collector’s own device. It is also the app behind the 30 frozen rebuilds in the Rebuild Dossier study.',
    links: [{ label: 'catchandtrade.com', href: 'https://catchandtrade.com' }],
  },
  {
    slug: 'code-elevation',
    name: 'Code Elevation',
    kind: 'Sponsored youth coding competition',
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
    kind: 'Published Roblox game',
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
    kind: 'AI receptionist prototype',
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
    kind: 'Multi-agent business analysis prototype',
    year: '2025 to present',
    status: 'Prototype',
    image: '/images/alvien.webp',
    alt: 'Alvien report screenshot',
    w: 1600,
    h: 828,
    summary:
      'Give it a company’s website and it writes a stress-test report. One model argues the strongest case for the business, another attacks it, and the report shows what held up.',
    links: [{ label: 'Live demo', href: 'https://alvien.onrender.com' }],
  },
  {
    slug: 'fawcett-capital',
    name: 'Fawcett Capital LLC',
    kind: 'Holding company',
    year: '2026 to present',
    status: 'Active',
    summary: 'Utah holding company for my software products, research infrastructure and digital businesses. I am the founder and sole member.',
    links: [],
  },
]

export const repos = [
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

// ---------- credentials, service, recognition ----------
export const credentials = [
  { label: 'Research', big: 'ICSE 2027', sub: 'Accepted research · SEIP track', href: '/research/' },
  { label: 'Enterprise engineering', big: 'CHG Healthcare', sub: 'AI Engineer, Enterprise Data & AI', href: '/engineering/' },
  { label: 'Mentorship', big: 'Yale Tsai CITY', sub: 'Mentor network member', href: '/service/' },
  { label: 'External evaluation', big: 'MIT Solve', sub: 'Solution reviewer', href: '/service/' },
]

export const service = [
  {
    slug: 'mit-solve',
    role: 'Solution Reviewer',
    org: 'MIT Solve',
    when: 'November to December 2026',
    program: '2027 Global Challenges',
    text: 'Selected to evaluate innovation proposals as part of MIT Solve’s application review process. Completed 15 application evaluations.',
  },
  {
    slug: 'yale-tsai-city',
    role: 'Mentor Network Member',
    org: 'Yale Tsai CITY',
    when: 'November 2026 to present',
    program: 'Tsai Center for Innovative Thinking at Yale',
    text: 'Member of the mentor network at the Tsai Center for Innovative Thinking at Yale, available to support technical entrepreneurship and software development.',
  },
  {
    slug: 'mit-100k',
    role: 'Judging invitation',
    org: 'MIT $100K Entrepreneurship Competition',
    when: '2026',
    program: 'Pitch judging',
    text: 'Invited to participate in the judging process for early-stage venture submissions.',
  },
  {
    slug: 'code-elevation',
    role: 'Founder and Executive Director',
    org: 'Code Elevation',
    when: '2025 to 2026',
    program: 'Youth coding competition',
    text: 'Founded a youth coding competition supported by CHG Healthcare and Pluralsight. More than 30 participants and a $1,650 prize pool.',
  },
]

// Type separates research, professional service and invitations so an acceptance is never read as a competition award.
export const recognition = [
  { item: 'ICSE 2027 SEIP paper acceptance', type: 'Research', year: '2026', status: 'Confirmed by acceptance notification' },
  { item: 'MIT Solve Solution Reviewer', type: 'Professional service', year: '2026', status: 'Assignment confirmed' },
  { item: 'Yale Tsai CITY Mentor Network', type: 'Professional service', year: '2026', status: 'Membership confirmed' },
  { item: 'MIT $100K judging invitation', type: 'Invitation', year: '2026', status: 'Invitation confirmed' },
]

// ---------- media ----------
// Several of these pieces draw on the same interviews or on earlier coverage.
export const media = [
  {
    outlet: 'University of Utah',
    when: 'December 9, 2026',
    title: 'Student AI Symposium builds on a strong first year, national recognition',
    note: 'University coverage identifying Parker as a high school junior presenting on AI and the future of work.',
    href: 'https://it.utah.edu/node4/posts/2026/december/ai-symposium.php',
  },
  {
    outlet: 'University of Utah Office of AI',
    when: 'November 20, 2026',
    title: 'Students Take the Lead at the University of Utah’s Second Annual AI Symposium',
    note: 'Official coverage of his lightning talk.',
    href: 'https://ai.utah.edu/blog/posts/2026/second-annual-student-ai-symposium.php',
  },
  {
    outlet: 'Salt Lake Business Journal',
    when: 'October 26, 2026',
    title: 'Herriman High student has learned AI by building it',
    note: 'Coverage of his enterprise engineering work and entrepreneurship.',
    href: 'https://saltlakebusinessjournal.com/article/herriman-high-student-has-learned-ai-by-building-it',
  },
  {
    outlet: 'Herriman Journal',
    when: 'October 2026',
    title: 'Herriman High student learns AI by building it',
    note: 'Profile of his early AI career, independent projects and Skora.',
    href: 'https://www.herrimanjournal.com/2026/10/24/588540/herriman-high-student-learns-ai-by-building-it',
  },
  {
    outlet: 'Silicon Slopes',
    when: 'October 5, 2026',
    title: 'Parker Fawcett Tests the Limits of AI Coding in Herriman',
    note: 'Coverage of his work on Rebuild Dossier and agent verification.',
    href: 'https://www.siliconslopes.com/c/techbuzz-news/parker-fawcett-herriman-ai-software-research',
  },
  {
    outlet: 'TechBuzz News',
    when: 'October 4, 2026',
    title: 'At 16, Parker Fawcett Is Building Software—and Testing the Limits of AI Coding Agents',
    note: 'Feature covering his career, business and software engineering research.',
    href: 'https://www.techbuzznews.com/at-16-parker-fawcett-is-building-software-and-testing-the-limits-of-ai-coding-agents/',
  },
  {
    outlet: 'South Valley Ledger',
    when: 'October 2026',
    title: 'A Herriman High junior is already an AI engineer, and his research questions the tool he built',
    note: 'Additional coverage drawing on earlier interviews and his research.',
    href: 'https://southvalleyledger.com/articles/a-herriman-high-junior-is-already-an-ai-engineer-and-his-research-ques-08693d/',
  },
]

// ---------- engineering ----------
export const engMetrics = [
  { n: '~59', l: 'Pull requests authored for the skills platform' },
  { n: '14', l: 'Repositories with project configurations' },
  { n: '94%', l: 'Reduction in the recruiting review queue' },
  { n: '~25', l: 'Career fairs and campaigns supported' },
]

export const caseStudies = [
  {
    slug: 'skills-platform',
    title: 'Claude Code skills platform',
    kind: 'Shared agent infrastructure',
    summary: 'Moved shared Claude Code skills from copied files to a central plugin marketplace with CI validation.',
    parts: [
      ['Problem', 'Shared skills were copied as files into individual repositories.'],
      ['What I built', 'Centralized agent infrastructure: reusable skills, a plugin marketplace that serves them, and CI validation of skills.'],
      ['Decision', 'Updates are opt-in. Each repository chooses which skills to install and when to update, so a change to a shared skill cannot silently change another team’s agent. The cost is that adoption is gradual and the marketplace has to support several live versions.'],
      ['Result', 'About 59 pull requests authored for the platform, and 14 repositories with project configurations using it.'],
    ],
  },
  {
    slug: 'careermd',
    title: 'CareerMD research pipeline',
    kind: 'Recruiting data workflow',
    summary: 'An automated pipeline that researches and enriches candidate records, resolves identities and stages clean records for Salesforce.',
    parts: [
      ['Problem', 'Recruiting campaigns depended on a manual review queue of candidate records.'],
      ['What I built', 'Automated research and enrichment, identity resolution, deduplication and Salesforce staging. Matches the pipeline is confident about go through. Uncertain ones are routed to a person.'],
      ['Decision', 'The pipeline never decides an uncertain match alone. It spends human attention only on the ambiguous records. I also wrote separate checks that caught matching and location errors the pipeline’s own logic did not.'],
      ['Result', 'A 94% reduction in the manual review queue and support for about 25 career fairs and campaigns.'],
    ],
  },
  {
    slug: 'handoff',
    title: 'Production handoff',
    kind: 'Validation and runbooks',
    summary: 'Making a build repeatable by someone who was not there when it was written.',
    parts: [
      ['What I did', 'Independent validation of the build, a runbook, and repeatable workflows.'],
      ['Check', 'A colleague used the runbook to run a later build.'],
    ],
  },
  {
    slug: 'contracts',
    title: 'Contract extraction',
    kind: 'Document intelligence',
    summary: 'Human-reviewed structured extraction from contracts.',
    parts: [
      ['Approach', 'Structured document intelligence with a person reviewing the extracted output.'],
    ],
  },
]

export const agentPortfolio = {
  summary:
    'An independent multi-agent orchestration experiment. It has not generated meaningful revenue and is not presented as a profitable portfolio of businesses.',
  facts: [
    ['Hardware', 'A single Raspberry Pi.'],
    ['Scale', '21 agent workspaces.'],
    ['Roles', 'Specialized agents, each with its own workspace and responsibilities.'],
    ['Control', 'Approval gates that require sign-off before consequential actions.'],
    ['Scheduling', 'Heartbeat scheduling: agents wake on a schedule.'],
    ['Quality', 'Automated quality validation of agent output.'],
  ],
}

// ---------- speaking ----------
export const talks = {
  upcoming: [
    {
      date: '2027-04-25',
      endDate: '2027-05-01',
      when: 'April 25 to May 1, 2027',
      title: 'Shared Blind Spots in Co-Generated Specifications and Acceptance Tests for Agent Rebuilds',
      event: 'IEEE/ACM ICSE 2027, Software Engineering in Practice track',
      place: 'Dublin, Ireland',
      status: 'Accepted paper, presentation upcoming',
      note: 'Presenting the accepted paper. The session time will be added when the program is published.',
      links: [{ label: 'Conference track', href: icse.site }],
    },
  ],
  past: [
    {
      date: '2026-11-19',
      when: 'November 19, 2026',
      title: 'If Everyone Can Build, What Makes an Expert?',
      event: 'University of Utah Student-Led AI Symposium',
      place: 'Gould Auditorium, Salt Lake City, session on AI and the Future of Work',
      status: 'Presented',
      note: 'A lightning talk on how AI changes what beginners can build and why professional judgment still takes feedback from real work.',
      details: [
        'About 130 attendees at the overall symposium.',
        'Keynote by Brian Johnsrud, OpenAI’s global head of Education Engagement.',
        'Two official university articles cover the talk.',
      ],
      links: [
        { label: 'Office of AI recap', href: 'https://ai.utah.edu/blog/posts/2026/second-annual-student-ai-symposium.php' },
        { label: 'University IT recap', href: 'https://it.utah.edu/node4/posts/2026/december/ai-symposium.php' },
      ],
    },
    {
      date: '2026-10-27',
      when: 'October 27, 2026',
      title: 'How we test whether an AI agent rebuilt an app correctly',
      event: 'Vibe Code Club, Utah Valley Business Resource Center',
      place: 'Main research presentation, 15 minutes',
      status: 'Presented',
      note: 'The Rebuild Dossier results on agent rebuild testing, including the stub that passed every generated test.',
    },
  ],
  topics: [
    'Why a passing test suite can still describe the wrong software',
    'How to audit AI-generated tests before trusting a green run',
    'Why a model’s accuracy metric can hold steady while the decisions it drives change',
    'How AI changes the way beginners become experts, and what happens to junior jobs',
    'Working in an enterprise AI team, starting a company and finishing high school at the same time',
  ],
}

export const timeline = [
  {
    when: 'December 2026',
    role: 'Author, accepted paper',
    org: 'ICSE 2027, Software Engineering in Practice',
    text: 'Sole author of *Shared Blind Spots in Co-Generated Specifications and Acceptance Tests for Agent Rebuilds*, accepted December 11, 2026. See [Research](/research/).',
  },
  {
    when: 'November 2026 to present',
    role: 'Mentor Network Member',
    org: 'Yale Tsai CITY',
    text: 'Available to support technical entrepreneurship and software development through the mentor network at the Tsai Center for Innovative Thinking at Yale.',
  },
  {
    when: 'November to December 2026',
    role: 'Solution Reviewer',
    org: 'MIT Solve, 2027 Global Challenges',
    text: 'Evaluated innovation proposals in the application review process. Completed 15 application evaluations.',
  },
  {
    when: 'October 2026 to present',
    role: 'AI Engineer',
    org: 'CHG Healthcare, Enterprise Data & AI',
    text: 'Moved from a summer internship into a year-round engineering role. Helped move shared Claude Code skills from copied files to a plugin marketplace where repositories can opt into updates. Built a recruiting workflow that checks records against Salesforce, routes uncertain matches for review, and exports files for campaign staff. Wrote the runbook a colleague used to run a later build. See [Engineering](/engineering/).',
  },
  {
    when: 'Started June 2026',
    role: 'Corporate Strategy & Operations Intern',
    org: 'CHG Healthcare',
    text: 'Analyzed operations and cross-department workflows and helped turn vague operational problems into structured data and automation work.',
  },
  {
    when: 'May 2026 to present',
    role: 'Founder and sole member',
    org: 'Fawcett Capital LLC, Utah',
    text: 'Holding company for my software products, research infrastructure and digital businesses.',
  },
  {
    when: '2025 to present',
    role: 'Founder and CEO',
    org: 'Skora Admit',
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
  'Preparing the accepted ICSE 2027 paper for presentation in Dublin. The finance paper on model evaluation is under review at the Journal of Financial Data Science.',
  'Extending the rebuild study from one application to several, with independent behavioral checks and explicit false-positive and false-negative counts. This is in progress and has no results yet.',
  'Using feedback from counselor pilots to develop [Skora Admit](/projects/#skora).',
  'Writing *Experience Without Permission*, a book about how AI changes the way beginners become experts. A sample chapter will be posted when it is ready.',
]

export const bios = {
  short:
    `Parker Fawcett is a ${site.age}-year-old AI engineer, independent software engineering researcher, and technology founder based in Utah. He builds enterprise agent infrastructure at CHG Healthcare and is the sole author of research accepted to the 2027 IEEE/ACM International Conference on Software Engineering (ICSE).`,
  medium:
    'He created [Rebuild Dossier](https://github.com/Parker-Fawcett/rebuild-dossier), an open-source system investigating the reliability of AI-generated software, founded the college admissions platform Skora Admit, and has served as a solution reviewer for MIT Solve. He is a member of Yale’s Tsai CITY Mentor Network and has presented at the University of Utah Student AI Symposium. His work has been covered by TechBuzz News, Silicon Slopes, and the Salt Lake Business Journal.',
  long: [
    'Parker Fawcett builds agent tooling and workflow automation as an AI engineer in CHG Healthcare’s Enterprise Data & AI team. He joined CHG as a summer intern in June 2026 and became a year-round contractor in October. He attends high school in Utah and takes courses through the Jordan Applied Technology Center and Salt Lake Community College.',
    'His research asks how to tell whether a coding agent built the software it was asked to build. Rebuild Dossier is an open-source MCP server that extracts an existing app’s interface contracts and produces a test-backed spec for an agent to rebuild from. His 2026 arXiv preprint reports the successful and failed evaluations of that process. His follow-up, *Shared Blind Spots in Co-Generated Specifications and Acceptance Tests for Agent Rebuilds*, was accepted on December 11, 2026 to the Software Engineering in Practice track of ICSE 2027, where he is the sole author. A separate 2026 finance paper, under review at the Journal of Financial Data Science, *When AUC Survives but Portfolios Do Not*, shows how a standard accuracy metric can barely move while a model’s actual stock picks change.',
    'He builds Skora Admit, a college admissions platform developed with feedback from counselor pilots, and other products under Fawcett Capital LLC. He was a solution reviewer for MIT Solve’s 2027 Global Challenges, is a member of the Yale Tsai CITY Mentor Network, and founded Code Elevation, a youth coding competition sponsored by CHG Healthcare and Pluralsight. His [University of Utah symposium talk](/speaking/) covered how AI changes the way beginners develop expertise.',
  ],
  abstract:
    'Coding agents can rebuild an application until every generated test passes, but a passing suite can still describe the wrong software. The paper studies 30 frozen rebuilds of one application and shows how a specification and an acceptance suite generated from the same source can share the same blind spots. Independent behavioral verification and a three-step audit expose requirements, such as authentication behavior, that the generated tests never checked. In a separate control on one application, a constant-response implementation passed all 32 visible and held-out test files and matched 0 of 77 behavioral checks.',
}
