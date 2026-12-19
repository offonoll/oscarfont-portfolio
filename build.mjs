/* Oscar Font — portfolio site generator. Run `node build.mjs` (add --drafts to preview the unfinished current-AI era pages in _draft/).
   Optional generator: `node build.mjs` rewrites the static HTML pages in this folder.
   The emitted pages are plain HTML and work with this script deleted.
   Shared styling lives in css/style.css, behaviour in js/main.js (both hand-written). */

import { writeFileSync, mkdirSync, existsSync, symlinkSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const BASE = dirname(fileURLToPath(import.meta.url));
/* With --drafts the whole site is written to _draft/ (not committed), so the published pages are never touched. */
const OUT = process.argv.includes('--drafts') ? join(BASE, '_draft') : BASE;
/* Four small "+" registration marks, one on each corner of an image frame. */
const REG = '<i class="reg reg--tl"></i><i class="reg reg--tr"></i><i class="reg reg--bl"></i><i class="reg reg--br"></i>';
if (OUT !== BASE) {
  mkdirSync(OUT, { recursive: true });
  for (const d of ['css', 'js', 'assets']) if (!existsSync(join(OUT, d))) symlinkSync(join('..', d), join(OUT, d));
}

const LINKS = {
  call: 'https://calendly.com/offonoll/30min',
  linkedin: 'https://www.linkedin.com/in/offonoll/',
  pdf: 'https://drive.google.com/open?id=1pYPnJaDUFcXSYhq6LTw6lWmLsffwWaNq&amp;usp=drive_fs',
};

/* ------------------------------------------------------------------ data */

const img = (file, w, h) => ({ file, w, h });

const src = (root, im) => (`${root}assets/img/${im.file}`);
const ERAS = { ai: 'Current-AI era', pre: 'Pre-AI era' };

/* Unfinished pages live in drafts.local.mjs, which is not committed.
   They are only built when the generator is run with --drafts. */
const SHOW_DRAFTS = process.argv.includes('--drafts');
let AI_WORKS = [];
if (SHOW_DRAFTS) {
  try { AI_WORKS = (await import('./drafts.local.mjs')).default; } catch (e) { console.warn('No drafts.local.mjs found; building without drafts.'); }
}

const PRE_WORKS = [
  {
    slug: 'theia', name: 'Theia', category: 'Health Tech', title: 'New Platform 2.0', year: '2025',
    thumb: img('thumb-theia.png', 756, 491), thumbAlt: 'Theia — New Platform 2.0 screenshot',
    thumb2: img('thumb-theia-mobile.png', 225, 461),
    logo: img('logo-theia.png', 380, 84),
    blurb: 'A health platform for people tracking their glucose had become hard to navigate, and its data hard to read. As the only designer, I rebuilt the navigation, the analytics and the design system for clients, providers and admins.',
    meta: [
      ['Role', 'Founding Product Designer (Full Remote)'],
      ['Date', 'May 2025 – Oct 2025 (Contract)'],
      ['Industry', 'Health Tech — B2B2C'],
      ['Team', 'Working with CTO, CEO and other startup members. Solo designer with start to end responsibilities.'],
    ],
    contactLabel: 'Contact me',
    body: [
      { h: 'Responsibilities', points: [
        ['Built the brand identity from the ground up:', 'defined visual system, tone of voice and guidelines to support marketing and growth.'],
        ['Designed the product end-to-end:', 'ran user research, defined user flows, crafted wireframes &amp; prototypes, and delivered production-ready UI.'],
        ['Established the design process and team rituals:', 'introduced research protocols, PRDs, and design-handoff workflows to accelerate development and higher-quality outputs.'],
      ] },
      { h: 'Challenges', points: [
        ['The platform lacked a unified UX vision:', 'key features were hard to find, content was poorly structured and users frequently complained about confusion.'],
        ['The design and delivery process was under-developed:', 'with only two engineers and no dedicated designer, the product lacked consistent UI/UX and design-handoff workflows.'],
        ['A need for scale:', 'The business aimed to support multiple user-types (clients, providers, admins) and mobile + desktop experiences, but the existing architecture and design system weren’t built for growth.'],
      ] },
      { quote: 'Over a 6-month contract, I focused on rebuilding the product’s design foundation. By the second month, early wins were already visible as I began delivering features originally scheduled for much later in the roadmap.' },
      { h: 'Redesigning Wayfinding 2.0 — simplifying the menu', short: 'Wayfinding 2.0',
        p: ['The legacy navigation lacked intuitive structure, scalability and mobile/desktop parity. I implemented a new design system and reorganised content into a dynamic menu that adapts by function and content type. Early provider interviews confirmed the revamped navigation was <strong>easier-faster to use</strong>, more intuitive and aligned with user expectations laying the groundwork for increased engagement and retention.'],
        figs: [img('theia-01.png', 725, 771)] },
      { quote: 'Providers found the new navigation simpler and easy to use and the infographics got an amazing positive response.' },
      { h: 'Analysis',
        p: ['I re-imagined the data visualization layer to illustrate client activity over time making complex trends understandable in seconds rather than minutes. Providers responded enthusiastically to the new infographics and expressed interest in the expanded analytics features that were now feasible thanks to the redesign.'],
        figs: [img('theia-02.png', 1209, 1698)] },
      { quote: 'One of my best apps I have created as a Product Designer' },
      { h: 'Food activity + Flow with AI', short: 'Food activity + AI',
        p: ['To support clients managing food and beverage impact on glucose, I designed a new side panel to display activity details alongside AI-generated insights and full-course logging. This addition enabled clients to <strong>visualise the impact of meals on their health</strong> and gave providers a clearer narrative for intervention and coaching.'],
        figs: [img('theia-03.png', 1421, 1756)] },
      { h: 'Responsive',
        p: ['I created a responsive component system covering Desktop, Tablet and Mobile, and introduced both light and dark themes. Recognising that clients primarily use mobile while providers favour desktop, the system delivers <strong>consistent, high-quality experiences across devices</strong>, improving accessibility, satisfaction and usage frequency.'],
        figs: [img('theia-04.png', 1191, 1089), img('theia-05.png', 965, 1148), img('theia-06.png', 359, 1416)] },
      { h: '3 Users Platform',
        p: ['The platform serves three distinct user-groups: clients, providers and internal admins.'],
        points: [
          ['Clients:', 'Log food &amp; beverage intake, view how their habits affect glucose spikes, and get actionable feedback.'],
          ['Providers:', 'Manage &amp; monitor continuous glucose data, identify trends and deliver interventions.'],
          ['Admins:', 'Handle onboarding, account and system activations.'],
        ],
        after: ['By aligning design to each user’s distinct workflow, I ensured the platform scaled effectively while driving meaningful engagement and health outcomes.'],
        figs: [img('theia-07.png', 1941, 2048)] },
    ],
    impact: [
      ['Improved operational efficiency', 'Introduced structured research and documentation workflows that streamlined design-to-development cycles by integrating PRDs directly with engineering workstreams. This alignment ensured the team consistently tackled the right problems, reduced ambiguity across stages, and delivered features faster while focusing on measurable user value.'],
      ['Enhanced navigation &amp; discoverability', 'Redesigned the information architecture and main navigation, making critical tasks easier and faster to complete. Early user feedback confirmed smoother workflows, and support inquiries related to “how to find features” dropped by <strong>over 80%</strong>, freeing the team to focus on higher-value work.'],
      ['Actionable insights for Providers', 'Created new infographics and timeline visualizations that transformed raw data into clear, actionable insights. Providers could instantly identify client trends and make informed decisions. Post-launch analytics showed a <strong>notable increase in time spent</strong> on the analytics page, validating stronger engagement and perceived value.'],
      ['Accelerated results', 'Delivered visible results within two months shipping redesigned features and setting up scalable design systems. By month six, I had established a foundation for repeatable design sprints and long-term product growth.'],
      ['Positive user feedback', 'During usability interviews, providers described the new navigation and analytics page as “I didn’t know this existed and now I have it accessible” “I love this menu, so much simpler to understand” and “I am a nerd on data and I would spend hours looking at this infographics” over the legacy experience creating excitement and renewed confidence in the platform.'],
    ],
  },
  {
    slug: 'databook', name: 'Databook', category: 'Insight Sales', title: 'Notification and Integrations', year: '2023–2024',
    thumb: img('thumb-databook.png', 1440, 900), thumbAlt: 'Databook — Notification and Integrations screenshot',
    logo: img('logo-databook.png', 388, 82),
    blurb: 'Account executives needed to know when a client’s events would affect their sales strategy. I designed notifications and a Slack integration that bring those insights into the tools they already use.',
    meta: [
      ['Role', 'Researcher &amp; Senior Product Design (Full Remote)'],
      ['Date', 'Jan 2023 – Nov 2024'],
      ['Industry', 'Insight Sales — B2B'],
      ['Team', 'Worked in a triad team in collaboration with a PM and Lead Engineer as my Product Team. In the design team, did collaboration for design alignment and consistency in design system patterns.'],
    ],
    contactLabel: 'Contact me',
    body: [
      { h: 'Responsibilities', points: [
        ['Pioneered the product design strategy for Notifications, Integrations, and Artificial Intelligence', 'initiatives at Databook, crafting intuitive interfaces that addressed intricate challenges, seamlessly integrating with leading platforms, and leveraging AI capabilities to elevate user experiences.'],
      ] },
      { h: 'Challenges', points: [
        ['Main Problem:', 'The AE wanted visibility into when the client’s events would influence their strategy, so they could adjust their approach or seize new opportunities accordingly.'],
        ['Technical Integration:', 'Ensuring seamless integration of the notifications system with Databook’s existing infrastructure and Slack’s API.'],
        ['Data-Driven Decision Making:', 'Gathered qualitative user feedback and analytics to refine the notifications system and optimize its effectiveness.'],
      ] },
      { quote: 'MVP1 delivered on time!' },
      { h: 'Goal',
        p: ['Experience flow Email &gt; Notifications &gt; Event Detail Panel with the goal to provide actionable insights when an event impacts their strategy.'] },
      { h: 'Contributions',
        p: ['Delivered MVP1 initiatives aligned with the roadmap to provide immediate value, while concurrently developing features that scale the product in MVPX (Vision).'],
        figs: [img('databook-01.gif', 800, 500)] },
      { quote: 'Worked on AI concept to help users talk with data' },
      { h: 'AI Concept',
        p: ['Following the surge of AI in 2023, I proactively explored the potential of UX in AI and sought ways to help users harness AI for valuable data insights.'],
        figs: [img('databook-02.gif', 800, 500)] },
      { quote: 'Reviewed designs with stakeholders' },
      { h: 'UI Designs and UX Hand-off', short: 'UI &amp; UX Hand-off',
        p: ['Documenting UI details—including anatomies, logics, rules, states, interactions, and behaviors in a clear and accessible format is essential for engineers. This documentation can serve as a valuable reference, reducing errors and eliminating guesswork.'],
        figs: [img('databook-03.png', 1960, 906)] },
      { quote: '24% adoption from integrated features within their current tools. This led to invest more integrations effort and scale current initiatives.' },
      { h: 'Slack Bot Integrations',
        p: ['Integrated Slack to enable users to receive insights directly within the platform and engage in conversations with the Databook AI bot right where they are.'],
        figs: [img('databook-04.gif', 800, 500)] },
      { quote: 'Led the strategy, data architecture, research, design, UX delivery and prototype.' },
      { h: 'Slack Bot Conversation Designs', short: 'Conversation Designs',
        p: ['Acquired knowledge of Slack best practices and spearheaded the design of response types and user actions, collaborating closely with engineering, product management, and marketing teams.'],
        figs: [img('databook-05.png', 2048, 1240), img('databook-06.png', 1440, 900)] },
    ],
    impact: [
      ['Improved User Engagement by 20% the first Q after release', 'Provided users with timely and relevant notifications, enabling them to stay informed and take advantage of new opportunities.'],
      ['24% of clients adoption in new integrated features', 'Enhanced Productivity by integrating Databook insights in tools AE currently use. Streamlined communication and collaboration through Slack integration, boosting user productivity. Databook increased investments and scaled initiatives towards integrations.'],
    ],
  },
  {
    slug: 'billups', name: 'Billups', category: 'OOH', title: 'New Platform 2.0', year: '2019–2022',
    thumb: img('thumb-billups.png', 1440, 902), thumbAlt: 'Billups — New Platform 2.0 screenshot',
    logo: img('logo-billups.png', 560, 166),
    blurb: 'Users abandoned the tool due to limited functionality and a poor user experience. Additionally, legacy code issues restricted scalability and hindered the development of new features.',
    meta: [
      ['Role', 'Senior UX Product Manager, Designer and Strategist (Office first then transition to full remote)'],
      ['Date', 'Aug 2019 – Dec 2022'],
      ['Industry', 'Out of Home Marketing (OOH) — Internal Tool'],
      ['Team', 'Worked in a triad team in collaboration with a PM and Lead Engineer. I was the only designer and working closely with the Director of Product.'],
    ],
    contactLabel: 'Contact me',
    body: [
      { h: 'Responsibilities', points: [
        ['UX Product Manager:', 'Led the development of the Vision App, focusing on user experience and problem-solving while maintaining the legacy platform.'],
        ['Concept Development:', 'Defined the fundamental concepts and architecture for the Vision App.'],
        ['Design System Creation:', 'Developed a consistent design system for the platform.'],
        ['Problem Solver:', 'Thrived on tackling complex challenges and finding innovative solutions.'],
      ] },
      { h: 'Challenges', points: [
        ['Main Problem:', 'Users abandoned the tool due to limited functionality and a poor user experience. Additionally, legacy code issues restricted scalability and hindered the development of new features.'],
        ['Balancing Innovation and Scalability:', 'Ensured that the Vision App was both innovative and scalable for future growth.'],
        ['Prototype Testing:', 'Advocated for early-stage testing to validate assumptions and avoid costly mistakes.'],
      ] },
      { quote: 'Served as the sole full-stack designer and owner' },
      { h: 'Research Mental Model',
        p: ['The user faced numerous tasks at every stage of their journey. Engagement was low because essential features were missing. We needed to document the challenges of the current experience to evaluate the next steps.'],
        figs: [img('billups-01.png', 1548, 974)] },
      { quote: 'Was able to work with an amazing team of product managers, engineers and data scientist' },
      { h: 'Maintaining Legacy Platform', short: 'Legacy Platform',
        p: ['Collaborated with the project manager and engineers to enhance the existing platform through swift fixes in an agile manner, allowing the user to minimize the time spent for proposal creation.'],
        figs: [img('billups-02.png', 1200, 794)] },
      { quote: 'Reviewed designs with stakeholders' },
      { h: 'Designing a New Platform with all the Tools for Each Step', short: 'A New Platform',
        p: ['Documenting UI details—including anatomies, logics, rules, states, interactions, and behaviors in a clear and accessible format is essential for engineers. This documentation can serve as a valuable reference, reducing errors and eliminating guesswork.'],
        figs: [img('billups-03.png', 1488, 948), img('billups-04.png', 1489, 948), img('billups-05.png', 1489, 948), img('billups-06.png', 1504, 967)] },
      { quote: 'It was shown that failing early in prototyping is more cost-effective than failing later in the coding phase.' },
      { h: 'Prototype and Feedback Test', short: 'Prototype &amp; Feedback',
        p: ['Created a prototype to showcase the possibilities to users, and I received fantastic feedback indicating that they urgently needed these features!'],
        figs: [img('billups-07.gif', 800, 500), img('billups-08.png', 1184, 734)] },
      { quote: 'Managed UI consistency with Billup’s first design system' },
      { h: 'Design System',
        p: ['Developed a new design system from the ground up utilizing Material UI open source, allowing engineers to access the code. Documented all elements (atoms) and components (molecules), including map icons to represent units for each stage of the process.'],
        figs: [img('billups-09.png', 1544, 1526), img('billups-10.png', 1764, 1110), img('billups-11.png', 2012, 1380), img('billups-12.png', 1764, 1110)] },
      { h: 'Designs Hand-Off',
        p: ['Detailed the solution for engineers, including states, interactions, logic, and rules. Collaborated with the PM to prioritize features for the roadmap and make iterations as needed.'],
        figs: [img('billups-13.png', 1980, 1344), img('billups-14.png', 1566, 1526), img('billups-15.png', 2022, 1456), img('billups-16.png', 1764, 1110)] },
    ],
    impact: [
      ['Efficiency Improvement', 'Implemented a more efficient development process by focusing on design-phase experimentation.'],
      ['Team Influence', 'Successfully influenced the team to prioritize user-centered design and experimentation.'],
      ['Conceptual Thinking', 'Developed a holistic understanding of the ecosystem and its requirements.'],
      ['Design System Standardization', 'Created a unified design language for the platform, improving consistency and maintainability.'],
    ],
  },
  {
    slug: 'vacasa', name: 'Vacasa', category: 'Real Estate', title: 'Vestimator Report', year: '2018–2019',
    thumb: img('thumb-vacasa.png', 1440, 935), thumbAlt: 'Vacasa — Vestimator Report screenshot',
    logo: img('logo-vacasa.png', 410, 100),
    blurb: 'How to provide vacation-rental data to new investors so they list their new properties with Vacasa.',
    meta: [
      ['Role', 'Senior UX Product Design (Office)'],
      ['Date', 'Aug 2018 – Aug 2019'],
      ['Industry', 'Real Estate — B2C'],
      ['Team', 'Worked in a triad team in collaboration with a PM and Lead Engineer. There were 10 designers working on separate areas of the product.'],
    ],
    contactLabel: 'Contact me',
    body: [
      { h: 'Responsibilities', points: [
        ['Concept Development:', 'Led the design of a Minimum Viable Product (MVP) for property estimations.'],
        ['Strategy:', 'Designed strategy and processes for the Sales Inbound Team.'],
        ['Process:', 'Conducted user research and created wireframes, prototypes, and design deliverables.'],
      ] },
      { h: 'Challenges', points: [
        ['Main Problem:', 'How to provide vacation-rental data to new investors so they list their new properties with Vacasa.'],
        ['Research:', 'Navigated a new market and identified specific needs of real estate agents.'],
        ['Management:', 'Ensured the MVP aligned with business goals while prioritizing user experience.'],
      ] },
      { quote: 'Worked closely with stakeholders to define the product and strategy' },
      { h: 'Real Estate ‘Vacasa Estimator’ initiative', short: '‘Vacasa Estimator’',
        p: ['The objective was to create a calculator that estimates investment profits based on any address. Investors could input financial parameters, including expenses, to determine precise profitability.'],
        figs: [img('vacasa-01.png', 1156, 2048), img('vacasa-02.png', 1156, 2048)] },
      { h: 'Investor Transaction Flow',
        p: ['Developed a comprehensive process and strategy that begins with capturing leads through phone, email, or website, and culminates in partnering with a real estate professional to assist investors in making informed decisions.'],
        figs: [img('vacasa-03.png', 2048, 984)] },
      { h: 'Inbound Flow',
        p: ['Created a pipeline strategy within the CRM processes to help the sales team effectively manage and assess the success of investor leads.'],
        figs: [img('vacasa-04.png', 916, 1950)] },
      { h: 'Measuring Success for Sales Team', short: 'Measuring Success',
        p: ['Assisted in calculating metrics for the sales pipeline and determining the timing for each action, enabling the team to identify potential bottlenecks and promptly resolve any issues.'],
        figs: [img('vacasa-05.png', 2048, 1204)] },
    ],
    impact: [
      ['Team Influence', 'Contributed to Vacasa’s growth into the real estate market by simplifying the experience and to allow investor to make inform decisions.'],
      ['Conceptual Thinking', 'Provided agents with a financial calculator tool to enhance Vacasa services and increase property management contracts.'],
    ],
  },
].map((w) => ({ ...w, era: 'pre' }));

/* Published current-AI era pages. */
const PUB_AI_WORKS = [
  {
    era: 'ai',
    slug: 'istari-digital', name: 'Istari Digital', category: 'Current role', title: 'Engineering software for safety-critical industries', year: '2026 – Now',
    thumb: { file: 'plate-istari-lead.svg', w: 1440, h: 900 }, thumbAlt: 'Abstract wireframe of an application screen',
    blurb: 'Infrastructure software for engineering teams in aerospace, defense and other safety-critical industries. It connects the tools and data they already use into one traceable record, so proving a design is sound takes far less time.',
    meta: [['Role', 'Principal Product Designer'], ['Date', 'April 2026 – Present'], ['Industry', 'Aerospace and defense — B2B engineering software']],
    contactLabel: 'Contact me',
    note: 'Images are abstract diagrams, not product screens. Client names are withheld.',
    body: [
      { h: 'Context', p: [
        'Istari Digital builds enterprise software for organisations that design, build and operate complex, safety-critical systems: aircraft, spacecraft, ships, energy and transport.',
        'Their engineering work is spread across many specialised tools, suppliers and secure environments. Checking that a design still meets its requirements can take months, because the evidence sits in different places and has to be gathered by hand.',
        'The platform connects those tools and their data without replacing them. Requirements, models, simulations and test results become linked and versioned, so a team can see what changed, trace a decision back to its source, and show compliance much sooner. It runs inside the customer’s own environment, including restricted ones.',
        'That record is also what makes AI usable in this kind of engineering: when an AI system does part of the work, what it did can be traced and checked.',
      ] },
      { h: 'My role', p: [
        'I joined in April 2026 as Principal Product Designer.',
      ], points: [
        ['Product strategy:', 'I help decide what gets built and why, working with product and engineering leadership.'],
        ['End-to-end design:', 'I take core areas of the product from research and flows through to interaction and visual design.'],
        ['Design system:', 'I am building a new design system so the product looks and behaves the same everywhere.'],
        ['AI features:', 'I design how AI works inside the product, and how people review what it did.'],
      ] },
      { h: 'How AI is part of the work', points: [
        ['In the product:', 'AI features are part of what I design. The hard part is trust: an engineer has to see what the AI did and be able to check it.'],
        ['To prototype:', 'I build working prototypes with AI coding tools instead of static mockups, so ideas are tested as real software.'],
        ['For research:', 'I use AI to work through research notes, feedback and documentation faster.'],
        ['To ship code:', 'I contribute front-end code to the product with AI help, which shortens the path from design to release.'],
      ] },
      { h: 'What I have worked on', p: [
        'The work started in April 2026 and continues. These are the areas I have designed so far.',
      ], points: [
        ['Version control:', 'a git-style experience for engineering data, so teams can see what changed and when.'],
        ['AI features:', 'AI built into the product.'],
        ['Systems and engineering visualization:', 'ways to see complex systems and how their parts relate.'],
        ['Design system:', 'a new shared set of components and standards.'],
        ['Internal tools:', 'apps Istari Digital’s own teams use.'],
        ['Admin settings:', 'how an organisation configures and controls the platform.'],
        ['Ontology:', 'how the platform’s data is defined and related.'],
      ], figs: [
        { file: 'plate-area-version.svg', w: 1440, h: 900, cap: 'Version control', alt: 'Abstract diagram of a main line of versions with a branch that splits off and merges back' },
        { file: 'plate-area-ai.svg', w: 1440, h: 900, cap: 'AI features', alt: 'Abstract diagram of a request box leading to three checked steps', half: true },
        { file: 'plate-area-systems.svg', w: 1440, h: 900, cap: 'Systems and engineering visualization', alt: 'Abstract block diagram of a system broken into parts', half: true },
        { file: 'plate-area-system.svg', w: 1440, h: 900, cap: 'Design system', alt: 'Abstract sheet of colour swatches, buttons, switches and a type scale', half: true },
        { file: 'plate-area-tools.svg', w: 1440, h: 900, cap: 'Internal tools', alt: 'Abstract dashboard with a bar chart and a table', half: true },
        { file: 'plate-area-admin.svg', w: 1440, h: 900, cap: 'Admin settings', alt: 'Abstract settings list with switches and menus', half: true },
        { file: 'plate-area-ontology.svg', w: 1440, h: 900, cap: 'Ontology', alt: 'Abstract graph of linked circles around one central circle', half: true },
      ] },
    ],
  },
  {
    era: 'ai',
    slug: 'harness', name: 'Harness', category: 'Personal', title: 'My personal AI harness', year: '2026 – Now',
    thumb: { file: 'plate-harness-fleet.jpg', w: 2400, h: 1500 }, thumbAlt: 'A command deck showing a coordinator agent linked to six specialists (sample data)',
    blurb: 'A workspace I designed and built where one person and a team of AI agents work on the same pages. I set each agent up, see what it is doing, and decide what it may touch.',
    meta: [['Role', 'Designer and builder'], ['Date', 'October 2026 – Present'], ['Type', 'Personal project'], ['Built with', 'AI coding agents, local and hosted models']],
    contactLabel: 'Contact me',
    note: 'Screens show sample data. Agent names and content are invented for this page.',
    body: [
      { h: 'What it is', p: [
        'A harness is everything around an AI model that turns it into something you can work with: its instructions, its memory, the tools it may use, when it runs and when it must stop and ask.',
        'Mine is a local web app. A coordinator takes each request and hands it to the right specialist. Every agent has its own pages, and each page is a canvas of blocks that the agent and I both edit.',
        'I designed the product, the interaction model and the design system, and built it with an AI coding agent.',
      ], figs: [{ file: 'plate-harness-fleet.jpg', w: 2400, h: 1500 }] },
      { h: 'How it works', points: [
        ['One kind of screen:', 'every page is a grid of blocks. An agent writes what a block says; I place it, size it and decide how it looks.'],
        ['A coordinator and specialists:', 'I ask once. The coordinator routes the work, and I can see what is in flight and what is waiting on me.'],
        ['Every layer is visible:', 'persona, model, memory, tools, skills, schedule and stop rules are settings I can read and change for each agent.'],
        ['Private by default:', 'sensitive work runs on a model on my own machine. Online tools are off until I grant them to one agent.'],
      ], figs: [{ file: 'plate-harness-harness.jpg', w: 2400, h: 1500 }] },
      { h: 'How I use it', p: [
        'It runs every day. Agents prepare briefs and reviews on a schedule, do research when I ask, and leave their results as pages I can rearrange.',
        'The app is also built inside itself. The coding agent has its own page that lists the initiatives it is working on, the rules it follows and the checks every change must pass. I set the direction and review the result; it writes the code and the documentation.',
      ], figs: [{ file: 'plate-harness-builder.jpg', w: 2400, h: 1500 }] },
      { h: 'What it changed', points: [
        ['I design in the real material:', 'ideas become working software I can use the same day, so I judge a design by using it.'],
        ['Design decisions became rules:', 'the design system, the accessibility checks and the writing style are things the agents follow and tests enforce.'],
        ['I learned what agents need from a designer:', 'clear limits, visible state and a way to ask before acting. That shapes how I design AI features at work.'],
      ] },
    ],
  },
];

const WORKS = [...PUB_AI_WORKS, ...AI_WORKS, ...PRE_WORKS];
const PAGES = pad2Late(WORKS.length + 3);

const EXPERIENCE = [
  { slug: 'istari-digital', role: 'Principal Product Designer', industry: 'Aerospace and defense', years: '2026 – Now' },
  { slug: 'theia', role: 'Founder Product Designer (Contract)', industry: 'Health Tech', years: '2025' },
  { slug: 'databook', role: 'Senior UX Product Designer', industry: 'Insight Sales', years: '2023 – 2024' },
  { slug: 'billups', role: 'Senior UX Product Manager, Designer and Strategist', industry: 'Out Of Home Marketing (OOH)', years: '2019 – 2022' },
  { slug: 'vacasa', role: 'Senior UX Product Designer', industry: 'Real Estate', years: '2018 – 2019' },
];

const STACK = [
  ['Figma', 'Super power tool for mapping flows, wireframes, prototypes, and testing.'],
  ['AI Tools', 'Chat GPT, Claude, Cursor with Figma MCP, Gemini to research, create reports and build realistic prototypes.'],
  ['Framer', 'Great tool to create landing pages for marketing.'],
  ['Clickup', 'Manage initiatives and documention as a source of truth for the team.'],
  ['Miro', 'The easiest way to maps ideas and document research.'],
  ['Slack', 'Share communication with the team and ad-hoc meetings.'],
];

/* --------------------------------------------------------------- helpers */

const pad2 = (n) => String(n).padStart(2, '0');
function pad2Late(n) { return String(n).padStart(2, '0'); }
const slugify = (s) => s.toLowerCase().replace(/&amp;/g, 'and').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
const ext = (href, label, cls = '') => `<a${cls ? ` class="${cls}"` : ''} href="${href}" target="_blank" rel="noopener">${label}</a>`;
const br = (href, label, external = false) =>
  `<a class="br" href="${href}"${external ? ' target="_blank" rel="noopener"' : ''}><span>${label}</span>${external ? '<span class="br__arrow" aria-hidden="true">↗</span>' : ''}</a>`;

/* --- Search and AI discoverability ---------------------------------------
   Every page gets its own title and description, a canonical address, social
   share tags and structured data (schema.org JSON-LD) that says who Oscar is. */
const SITE = 'https://oscarfont.com';
const PERSON_ID = `${SITE}/#oscar-font`;
const attr = (t) => String(t).replace(/<[^>]+>/g, '').replace(/&amp;/g, '&').replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');
const clip = (t, n = 158) => { const x = String(t).replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim(); return x.length <= n ? x : `${x.slice(0, n).replace(/\s+\S*$/, '')}…`; };
const ld = (o) => `<script type="application/ld+json">${JSON.stringify({ '@context': 'https://schema.org', ...o }).replace(/</g, '\\u003c')}</script>`;
const PERSON = {
  '@type': 'Person', '@id': PERSON_ID, name: 'Oscar Font', url: `${SITE}/`,
  image: `${SITE}/assets/img/oscar-hero.png`,
  jobTitle: 'Principal Product Designer',
  description: 'Principal product designer for complex B2B software and AI products. UX strategist and researcher. Originally from Barcelona, based in Austin, Texas.',
  address: { '@type': 'PostalAddress', addressLocality: 'Austin', addressRegion: 'TX', addressCountry: 'US' },
  knowsAbout: ['Product design', 'UX strategy', 'UX research', 'B2B SaaS', 'Design systems', 'AI product design', 'AI agents', 'Data visualization', 'Enterprise software'],
  worksFor: { '@type': 'Organization', name: 'Istari Digital' },
  sameAs: [LINKS.linkedin],
};
const crumbs = (items) => ({ '@type': 'BreadcrumbList', itemListElement: items.map(([name, path], i) => ({ '@type': 'ListItem', position: i + 1, name, item: `${SITE}/${path}` })) });

function head(root, pageTitle, description, o = {}) {
  const A = `${root}assets/img/`;
  const url = o.path === undefined ? '' : `${SITE}/${o.path}`;
  const image = `${SITE}/assets/img/${o.image || 'og-card.png'}`;
  const desc = attr(description);
  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${attr(pageTitle)}</title>
  <meta name="description" content="${desc}">
  <meta name="author" content="Oscar Font">${o.noindex ? `
  <meta name="robots" content="noindex">` : `
  <meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1">`}${url ? `
  <link rel="canonical" href="${url}">` : ''}
  <meta property="og:site_name" content="Oscar Font">
  <meta property="og:type" content="${o.type || 'website'}">
  <meta property="og:title" content="${attr(pageTitle)}">
  <meta property="og:description" content="${desc}">${url ? `
  <meta property="og:url" content="${url}">` : ''}
  <meta property="og:image" content="${image}">${o.image ? '' : `
  <meta property="og:image:width" content="1200">
  <meta property="og:image:height" content="630">`}
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="${attr(pageTitle)}">
  <meta name="twitter:description" content="${desc}">
  <meta name="twitter:image" content="${image}">
  ${(o.ld || []).map(ld).join('\n  ')}
  <meta name="theme-color" content="#FAF8F3">
  <link rel="icon" type="image/png" href="${A}favicon.png">
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Geist+Mono:wght@400;500&amp;family=Geist:wght@400;500;600;800&amp;family=Instrument+Serif:ital@0;1&amp;family=Newsreader:ital,opsz,wght@0,6..72,400..600;1,6..72,400..600&amp;display=swap" rel="stylesheet">
  <link rel="stylesheet" href="${root}css/style.css">
  <!-- Marks the page as script-enabled before first paint (reveals are opt-in), flags the
       first visit of the session for the intro wipe, applies a saved light/dark choice, and restores everything if main.js never runs. -->
  <script>
    (function (h) {
      h.classList.add('js');
      try {
        var t = localStorage.getItem('edl-theme');
        if (t === 'dark' || t === 'light') h.setAttribute('data-theme', t);
      } catch (e) {}
      try {
        if (!sessionStorage.getItem('edl-seen')) { h.classList.add('first-load'); sessionStorage.setItem('edl-seen', '1'); }
      } catch (e) {}
      addEventListener('pagereveal', function (e) { if (e.viewTransition) h.classList.add('vt'); });
      setTimeout(function () { if (!window.__editorialReady) h.classList.remove('js'); }, 4000);
    })(document.documentElement);
  </script>
</head>`;
}

function header(root, current) {
  const home = root || './';
  const item = (key, href, label, n) =>
    `<li><a href="${href}"${current === key ? ' aria-current="page"' : ''}><span class="mast__n" aria-hidden="true">${n}</span>${label}</a></li>`;
  return `
<body id="top">
  <a class="skip" href="#main">Skip to content</a>
  <div class="wipe" aria-hidden="true"></div>

  <header class="site-head">
    <div class="mast wrap">
      <a class="mast__brand" href="${home}" aria-label="Oscar Font — home">Oscar Font</a>
      <button class="mast__toggle" type="button" aria-expanded="false" aria-controls="menu"><span data-open>Menu</span><span data-close>Close</span></button>
      <nav class="mast__nav" id="menu" aria-label="Primary">
        <ul>
          ${item('home', home, 'Index', '01')}
          ${item('work', `${home}#work`, 'Work', '02')}
          ${item('about', `${root}about/`, 'About', '03')}
          ${item('contact', `${root}contact/`, 'Contact', '04')}
        </ul>
        <div class="mast__tools">
          <button class="theme-toggle" type="button" data-theme-toggle aria-label="Switch to dark theme"><span class="theme-toggle__icon" aria-hidden="true"></span><span data-theme-label>Dark</span></button>
          ${br(LINKS.call, 'Book a call', true)}
        </div>
      </nav>
    </div>
  </header>
`;
}

function footer(root, folio, cta = true) {
  const home = root || './';
  return `
  <footer class="site-foot">
    <div class="wrap">
${cta ? `      <hr class="rule rule--ink" data-reveal="rule">
      <div class="foot-cta">
        <p class="label">Correspondence</p>
        <p class="foot-cta__line" data-reveal="lines"><span class="dim">Book a call,</span> or text me on LinkedIn</p>
        <p class="foot-cta__links" data-reveal="fade">
          ${br(LINKS.call, 'Book a Call', true)}
          ${br(LINKS.linkedin, 'LinkedIn', true)}
        </p>
      </div>
      <hr class="rule" data-reveal="rule">
` : `      <hr class="rule" data-reveal="rule">
`}      <div class="foot-cols">
        <nav aria-label="Footer">
          <p class="label">Index</p>
          <ul>
            <li><a href="${home}">Home</a></li>
            <li><a href="${home}#work">Work</a></li>
            <li><a href="${root}about/">About</a></li>
            <li><a href="${root}contact/">Contact</a></li>
          </ul>
        </nav>
        <div>
          <p class="label">Case studies</p>
          <ul>
            ${WORKS.map((w) => `<li><a href="${root}work/${w.slug}/">${w.name}</a></li>`).join('\n            ')}
          </ul>
        </div>
        <div>
          <p class="label">Elsewhere</p>
          <ul>
            <li>${ext(LINKS.linkedin, 'LinkedIn <span class="arr" aria-hidden="true">↗</span>')}</li>
            <li>${ext(LINKS.pdf, 'Résumé, PDF <span class="arr" aria-hidden="true">↗</span>')}</li>
            <li>${ext(LINKS.call, 'Book a Call <span class="arr" aria-hidden="true">↗</span>')}</li>
          </ul>
        </div>
        <div class="foot-cols__colophon">
          <p class="label">Colophon</p>
          <p>Set in Instrument Serif, Newsreader, Geist and Geist Mono. Originally from Barcelona, Spain, and now based in Austin, TX, USA.</p>
        </div>
      </div>
      <hr class="rule" data-reveal="rule">
      <div class="foot-folio label">
        <span>© 2026 Oscar Font</span>
        <span class="foot-folio__mid">${folio}</span>
        <a href="#top" data-top>Back to top ↑</a>
      </div>
    </div>
  </footer>

  <script src="${root}js/main.js" defer></script>
</body>
</html>
`;
}

function secHead(no, title, aside = '', tag = 'h2') {
  return `<header class="sec-head">
        <hr class="rule rule--ink" data-reveal="rule">
        <div class="sec-head__row label">
          <span class="sec-head__no" data-scramble>${no}</span>
          <${tag} class="sec-head__title">${title}</${tag}>
          ${aside ? `<span class="sec-head__aside">${aside}</span>` : ''}
        </div>
      </header>`;
}

function ledger(root) {
  const A = `${root}assets/img/`;
  return `<table class="ledger">
          <thead>
            <tr class="label"><th scope="col">Company</th><th scope="col">Role</th><th scope="col">Industry</th><th scope="col" class="num">Years</th></tr>
          </thead>
          <tbody>
${EXPERIENCE.map((e) => {
    const w = WORKS.find((x) => x.slug === e.slug);
    return `            <tr data-reveal="fade">
              <th scope="row"><a href="${root}work/${w.slug}/" aria-label="${w.name} case study">${w.logo ? `<img class="logo" src="${A}${w.logo.file}" width="${w.logo.w}" height="${w.logo.h}" alt="${w.name}" loading="lazy">` : `<span class="ledger__name">${w.name}</span>`}</a></th>
              <td class="ledger__role">${e.role}</td>
              <td class="ledger__ind">${e.industry}</td>
              <td class="num">${e.years}</td>
            </tr>`;
  }).join('\n')}
          </tbody>
        </table>`;
}

function stack() {
  return `<dl class="stack">
${STACK.map(([t, d], i) => `          <div class="stack__item" data-reveal="fade" style="--d:${(i % 2) * 0.08}s">
            <dt><span class="label" aria-hidden="true">${pad2(i + 1)}</span>${t}</dt>
            <dd>${d}</dd>
          </div>`).join('\n')}
        </dl>`;
}

function plate(root, im, alt, caption, figNo, extraClass = '') {
  const ratio = im.h / im.w;
  const cls = ratio > 2.4 ? ' plate--xtall' : ratio > 1.3 ? ' plate--tall' : '';
  return `<figure class="plate${cls}${extraClass}" data-reveal="curtain">
            <div class="regs">${REG}<div class="plate__frame"><img src="${root}assets/img/${im.file}" width="${im.w}" height="${im.h}" alt="${alt}" loading="lazy" decoding="async"></div></div>
            <figcaption class="label"><span data-scramble>Fig. ${figNo}</span> — ${caption}</figcaption>
          </figure>`;
}

/* ------------------------------------------------------------------ home */

function homePage() {
  const root = '';
  const A = 'assets/img/';
  return `${head(root, 'Oscar Font — Principal Product Designer for B2B and AI products', 'Portfolio of Oscar Font, principal product designer in Austin, TX. Case studies in B2B SaaS, enterprise software and AI product design, from research to shipped product.', { path: '', type: 'profile', ld: [PERSON, { '@type': 'WebSite', '@id': `${SITE}/#site`, url: `${SITE}/`, name: 'Oscar Font', description: 'Portfolio of Oscar Font, principal product designer.', inLanguage: 'en', author: { '@id': PERSON_ID } }, { '@type': 'ItemList', name: 'Selected work', itemListElement: WORKS.map((w, i) => ({ '@type': 'ListItem', position: i + 1, name: `${w.name} — ${w.title}`, url: `${SITE}/work/${w.slug}/` })) }] })}
${header(root, 'home')}
  <main id="main">

    <!-- Introduction: headline over the line field, with the scripted "ask" panel -->
    <section class="hero" aria-labelledby="hero-title" data-field-host>
      <canvas class="hero__field" data-field aria-hidden="true"></canvas>
      <div class="wrap">
      <div class="hero__meta label">
        <span><span data-scramble>Index</span> — Introduction</span>
        <span class="hero__meta-mid">Principal Product Designer</span>
        <span>Barcelona → Austin, TX</span>
      </div>

      <div class="hero__grid">
        <h1 class="hero__title" id="hero-title" data-reveal="lines"><span class="sans">I’m Oscar.</span> Product designer solving complex B2B challenges.</h1>

        <p class="hero__standfirst" data-reveal="lines">Where user insight meets product strategy to create meaningful, scalable experiences.</p>

        <div class="hero__aside" data-reveal="fade">
          <p class="hero__links">
            ${br(LINKS.call, 'Book a call', true)}
            ${br('#work', 'Selected work')}
          </p>
        </div>

        <section class="ask" data-demo data-reveal="fade" aria-label="Scripted demo: questions about Oscar, answered with text from this site">
          <header class="ask__bar label">
            <span class="ask__name"><i class="ask__dot" aria-hidden="true"></i>Ask the portfolio</span>
            <span class="ask__meta"><span data-demo-count>1 / 4</span>
              <button class="ask__toggle" type="button" data-demo-toggle aria-label="Pause demo" aria-pressed="false">Pause</button>
            </span>
          </header>
          <div class="ask__prompt" aria-hidden="true">
            <span class="label">Q.</span>
            <span class="ask__text"><span data-demo-prompt>What does Oscar do?</span><i class="ask__caret"></i></span>
          </div>
          <div class="ask__chips" role="group" aria-label="Demo questions">
            <button class="chip" type="button" aria-pressed="true">What does Oscar do?</button>
            <button class="chip" type="button" aria-pressed="false">Show me his work</button>
            <button class="chip" type="button" aria-pressed="false">What’s his experience?</button>
            <button class="chip" type="button" aria-pressed="false">How does he use AI?</button>
          </div>
          <div class="ask__thread">
            <div class="ans">
              <p class="ans__src label" data-item>A. — Intro</p>
              <p class="ans__lead" data-stream>I’m Oscar! Product designer solving complex B2B challenges.</p>
              <p class="ans__text" data-stream>Principal Product Designer. Seasoned and T-shaped designer with depth and breadth. Originally from Barcelona, Spain, and now based in Austin, TX, USA</p>
              <ul class="ans__tags label">
                <li data-item>UX strategist</li><li data-item>Researcher</li><li data-item>Critical thinking</li><li data-item>System thinking</li><li data-item>Cross-functional collaborator</li><li data-item>Empath listener</li>
              </ul>
              <a class="ans__act" data-item href="about/">Read about Oscar <span class="ans__arr" aria-hidden="true">→</span></a>
            </div>
            <div class="ans" hidden>
              <p class="ans__src label" data-item>A. — Featured works</p>
              <p class="ans__text" data-stream>Where user insight meets product strategy to create meaningful, scalable experiences</p>
              <ul class="ans__works">
${WORKS.map((w) => `                <li data-item><a href="work/${w.slug}/"><img src="${src('', w.thumb)}" width="${w.thumb.w}" height="${w.thumb.h}" alt="" loading="lazy"><span class="ans__work-name">${w.name}</span><span class="label">${w.category}</span><span class="ans__arr" aria-hidden="true">→</span></a></li>`).join('\n')}
              </ul>
            </div>
            <div class="ans" hidden>
              <p class="ans__src label" data-item>A. — Work experiences</p>
              <p class="ans__text" data-stream>Work experiences in small / mid size Startups</p>
              <ul class="ans__rows">
${EXPERIENCE.map((e) => `                <li data-item><span class="label num">${e.years}</span><span class="ans__co">${WORKS.find((x) => x.slug === e.slug).name}</span><span class="ans__role">${e.role}</span></li>`).join('\n')}
              </ul>
              <a class="ans__act" data-item href="#experience">Open the ledger <span class="ans__arr" aria-hidden="true">→</span></a>
            </div>
            <div class="ans" hidden>
              <p class="ans__src label" data-item>A. — Adjusting to the Future</p>
              <p class="ans__lead" data-stream>Leveraging AI tools to research and create more designs with less time.</p>
              <p class="ans__text" data-stream>Creating AI agentic flows to automate simple tasks.</p>
              <p class="ans__text ans__tool" data-stream>Chat GPT, Claude, Cursor with Figma MCP, Gemini to research, create reports and build realistic prototypes.</p>
              <a class="ans__act" data-item href="#stack">See the stack <span class="ans__arr" aria-hidden="true">→</span></a>
            </div>
          </div>
          <p class="ask__note label">Scripted demo — every answer is Oscar’s own text.</p>
        </section>
      </div>

      <dl class="facts">
        <div class="facts__item" data-reveal="fade">
          <dt class="label">Industries</dt><dd>5+</dd>
        </div>
        <div class="facts__item" data-reveal="fade" style="--d:.08s">
          <dt class="label">Yrs experience</dt><dd>8+</dd>
        </div>
        <div class="facts__item" data-reveal="fade" style="--d:.16s">
          <dt class="label">Startup Apps</dt><dd>6+</dd>
        </div>
      </dl>
      </div>
    </section>

    <!-- 01 — Profile: the portrait and the short list -->
    <section class="intro wrap" id="profile" aria-labelledby="profile-title">
      ${secHead('01', 'Profile', 'Barcelona → Austin, TX', 'p')}
      <div class="intro__grid">
        <figure class="intro__portrait idcard" data-reveal="curtain">${REG}
          <div class="plate__frame idcard__photo"><img src="${A}oscar-hero.png" width="600" height="600" alt="Portrait of Oscar Font"></div>
          <figcaption>
            <span class="label">[ Operator ]</span>
            <strong>Oscar Font</strong>
            <span class="label">Barcelona → Austin, TX</span>
          </figcaption>
        </figure>
        <div class="intro__body">
          <h2 id="profile-title" data-reveal="lines">Principal Product Designer.</h2>
          <ul class="traits">
            <li data-reveal="fade"><span class="label" aria-hidden="true">01</span>UX strategist, researcher, critical thinking, system thinking.</li>
            <li data-reveal="fade"><span class="label" aria-hidden="true">02</span>Cross-functional collaborator, empath listener.</li>
            <li data-reveal="fade"><span class="label" aria-hidden="true">03</span>Solving complex B2B SaaS challenges.</li>
            <li data-reveal="fade"><span class="label" aria-hidden="true">04</span>Seasoned and T-shaped designer with depth and breadth.</li>
            <li data-reveal="fade"><span class="label" aria-hidden="true">05</span>Originally from Barcelona, Spain, and now based in Austin, TX, USA</li>
          </ul>
          <div class="intro__foot" data-reveal="fade">
            <div class="endorsed">
              <span class="endorsed__faces" aria-hidden="true">
                <img src="${A}avatar-2.png" width="1024" height="1024" alt="" loading="lazy">
                <img src="${A}avatar-3.png" width="1024" height="1024" alt="" loading="lazy">
                <img src="${A}avatar-4.png" width="1024" height="1024" alt="" loading="lazy">
              </span>
              <span class="label">Endorsed by colleagues</span>
            </div>
            ${br('about/', 'About Oscar')}
          </div>
        </div>
      </div>
    </section>

    <!-- 02 — Selected work -->
    <section class="work wrap" id="work" aria-labelledby="work-title">
      ${secHead('02', 'Selected work', (WORKS.some((w) => w.era === 'ai') ? `${WORKS.filter((w) => w.era === 'ai').length} current-AI era · 4 pre-AI era` : '4 case studies, 2018 — 2025')).replace('class="sec-head__title"', 'class="sec-head__title" id="work-title"')}

      <div class="work__body">
        <ol class="work-list">
${WORKS.map((w, i) => `${i === 0 || WORKS[i - 1].era !== w.era ? `          <li class="work-era label"><span class="work-era__dot" aria-hidden="true"></span><h3>${ERAS[w.era]}</h3><span>${WORKS.filter((x) => x.era === w.era).length} ${w.era === 'ai' ? (WORKS.some((x) => x.draft) ? 'pages, in progress' : (WORKS.filter((x) => x.era === 'ai').length === 1 ? 'case study, 2026 — now' : 'case studies, 2026 — now')) : 'case studies, 2018 — 2025'}</span></li>
` : ''}          <li class="work-item${w.draft ? ' work-item--draft' : ''}" data-caption="${w.name}, ${w.title}">
            <a class="work-row" href="work/${w.slug}/">
              <span class="work-row__no label" aria-hidden="true">${pad2(i + 1)}</span>
              <h4 class="work-row__name"><span class="mask" data-reveal="mask"><span style="view-transition-name: vt-${w.slug}">${w.name}</span></span></h4>
              <p class="work-row__meta label">
                <span data-scramble>${w.category}</span>
                <span data-scramble>${w.title}</span>
                <span class="num">${w.year}</span>
              </p>
              <p class="work-row__blurb">${w.blurb}</p>
              <span class="work-row__more label">${w.draft ? 'Open draft page' : 'Read case study'} <span aria-hidden="true">→</span></span>
            </a>
            <a class="work-item__plate" href="work/${w.slug}/" tabindex="-1" aria-hidden="true" data-reveal="curtain">
              <span class="plate__frame"><img src="${src('', w.thumb)}" width="${w.thumb.w}" height="${w.thumb.h}" alt="" loading="lazy" decoding="async"></span>
            </a>
          </li>`).join('\n')}
        </ol>

        <!-- Desktop only: one docked plate that trails the pointer and swaps with the hovered row. -->
        <div class="work-stage" aria-hidden="true">
          <div class="regs">${REG}<div class="work-stage__frame">
${WORKS.map((w, i) => `            <img${i === 0 ? ' class="is-active"' : ''} src="${src('', w.thumb)}" width="${w.thumb.w}" height="${w.thumb.h}" alt="" loading="lazy" decoding="async">`).join('\n')}
          </div></div>
          <p class="work-stage__cap label"><span class="work-stage__fig">Plate 01</span> — <span class="work-stage__name">${WORKS[0].name}, ${WORKS[0].title}</span></p>
        </div>
      </div>
    </section>

    <!-- 03 — Experience -->
    <section class="exp wrap" id="experience" aria-labelledby="exp-title">
      ${secHead('03', 'Experience', '2018 — 2026', 'p')}
      <div class="split">
        <div class="split__lede">
          <h2 id="exp-title" data-reveal="lines">Work experiences</h2>
          <p class="label" data-reveal="fade">Small / mid size Startups</p>
        </div>
        <div class="split__main">
        ${ledger(root)}
        </div>
      </div>
    </section>

    <!-- 04 — Stack -->
    <section class="stacks wrap" id="stack" aria-labelledby="stack-title">
      ${secHead('04', 'Stack', 'Tools', 'p')}
      <div class="split">
        <div class="split__lede">
          <h2 id="stack-title" data-reveal="lines">My stacks</h2>
        </div>
        <div class="split__main">
        ${stack()}
        </div>
      </div>
    </section>

    <!-- 05 — Adjusting to the Future -->
    <section class="future" aria-labelledby="future-title">
      <div class="wrap">
        <div class="future__meta label">
          <span data-scramble>05</span>
          <h2 id="future-title">Adjusting to the Future</h2>
          <span class="future__aside">On AI</span>
        </div>
        <blockquote class="future__quote">
          <p data-reveal="lines">Leveraging AI tools to research and create more designs with less time. <em>Creating AI agentic flows to automate simple tasks.</em></p>
        </blockquote>
      </div>
    </section>

    <!-- 06 — Contact -->
    <section class="cta wrap" aria-labelledby="cta-title">
      ${secHead('06', 'Contact', 'Approximately 15–30 minutes', 'p')}
      <h2 class="cta__title" id="cta-title" data-reveal="lines">Happy to hear about your <em>product needs.</em></h2>
      <p class="cta__links" data-reveal="fade">
        ${br(LINKS.call, 'Book a Call', true)}
        ${br(LINKS.linkedin, 'LinkedIn', true)}
        ${br('contact/', 'Write a message')}
      </p>
    </section>

  </main>
${footer(root, `Index — p. 01 / ${PAGES}`, false)}`;
}

/* ----------------------------------------------------------- case studies */

function impactBlock(w, chap) {
  return `        <section class="chapter impact" id="impact">
          <header class="chapter__head">
            <hr class="rule rule--ink" data-reveal="rule">
            <span class="label chapter__no" data-scramble>${pad2(chap)}</span>
            <h2 data-reveal="lines">Impact</h2>
          </header>
          <ol class="impact__list">
${w.impact.map(([t, d], i) => `            <li data-reveal="fade">
              <span class="label num" aria-hidden="true">${String.fromCharCode(97 + i)}.</span>
              <h3>${t}</h3>
              <p>${d}</p>
            </li>`).join('\n')}
          </ol>
        </section>`;
}

function casePage(w, idx) {
  const root = '../../';
  const next = WORKS[(idx + 1) % WORKS.length];
  let fig = 1;
  let chap = 0;
  const toc = [];

  const points = (list) => `<ol class="points">
${list.map(([t, d]) => `              <li data-reveal="fade"><strong>${t}</strong> ${d}</li>`).join('\n')}
            </ol>`;

  const figures = (s) => {
    if (!s.figs) return '';
    const total = s.figs.length;
    const out = [];
    for (let i = 0; i < total; i++) {
      const im = s.figs[i];
      const part = total > 1 ? `, ${i + 1} of ${total}` : '';
      const alt = im.alt || `${s.h}${total > 1 ? ` — ${i + 1}` : ''}`;
      /* Two plates share a row when both are tall, or when both ask for it with `half`. */
      const tall = (x) => x && (x.half || x.h / x.w > 1.5);
      const nx = s.figs[i + 1];
      if (tall(im) && tall(nx) && !!im.half === !!nx.half) {
        const a = plate(root, im, alt, im.cap || `${s.h}${part}`, fig++);
        const b = plate(root, nx, nx.alt || `${s.h} — ${i + 2}`, nx.cap || `${s.h}, ${i + 2} of ${total}`, fig++);
        out.push(`<div class="plates-2">\n          ${a}\n          ${b}\n          </div>`);
        i++;
      } else {
        out.push(plate(root, im, alt, im.cap || `${s.h}${part}`, fig++));
      }
    }
    return out.join('\n          ');
  };

  const lead = `<figure class="plate plate--lead${w.thumb2 ? ' plate--duo' : ''}" data-reveal="curtain">
        <div class="regs">${REG}<div class="plate__frame">
          <img src="${src(root, w.thumb)}" width="${w.thumb.w}" height="${w.thumb.h}" alt="${w.thumbAlt}" fetchpriority="high">${w.thumb2 ? `
          <img class="plate__phone" src="${root}assets/img/${w.thumb2.file}" width="${w.thumb2.w}" height="${w.thumb2.h}" alt="${w.name} — mobile screenshot">` : ''}
        </div></div>
        <figcaption class="label"><span data-scramble>Fig. ${fig++}</span> — ${w.name}, ${w.title}</figcaption>
      </figure>`;

  const body = w.body.map((s) => {
    if (s.quote) {
      return `        <aside class="pull" aria-label="Highlight">
          <p data-reveal="lines">${s.quote}</p>
        </aside>`;
    }
    chap++;
    const id = slugify(s.short || s.h);
    toc.push([id, s.short || s.h]);
    return `        <section class="chapter" id="${id}">
          <header class="chapter__head">
            <hr class="rule" data-reveal="rule">
            <span class="label chapter__no" data-scramble>${pad2(chap)}</span>
            <h2 data-reveal="lines">${s.h}</h2>
          </header>
          <div class="prose">
            ${[
              ...(s.p || []).map((t) => `<p data-reveal="fade"${/^Placeholder\./.test(t) ? ' class="todo"' : ''}>${t}</p>`),
              s.points ? points(s.points) : '',
              ...(s.after || []).map((t) => `<p data-reveal="fade">${t}</p>`),
            ].filter(Boolean).join('\n            ')}
          </div>
          ${figures(s)}
        </section>`;
  }).join('\n\n');

  if (w.impact) { chap++; toc.push(['impact', 'Impact']); }

  return `${head(root, `${w.name} — ${w.title} · Case study by Oscar Font`, clip(`${String(w.blurb).split(/(?<=[.?!])\s/)[0]} ${w.category} case study by product designer Oscar Font.`, 200), { path: `work/${w.slug}/`, type: 'article', image: /\.(png|jpe?g)$/.test(w.thumb.file) ? w.thumb.file : undefined, ld: [{ '@type': 'Article', '@id': `${SITE}/work/${w.slug}/#article`, headline: `${w.name} — ${w.title}`, description: clip(w.blurb, 300), url: `${SITE}/work/${w.slug}/`, mainEntityOfPage: `${SITE}/work/${w.slug}/`, image: `${SITE}/assets/img/${w.thumb.file}`, inLanguage: 'en', articleSection: 'Case study', about: [w.category, 'Product design'], author: { '@id': PERSON_ID, '@type': 'Person', name: 'Oscar Font', url: `${SITE}/` } }, crumbs([['Oscar Font', ''], ['Work', '#work'], [w.name, `work/${w.slug}/`]])] })}
${header(root, 'work')}
  <div class="progress" aria-hidden="true"><span></span></div>

  <main id="main">
    <article class="case">

      <header class="case-head wrap">
        <div class="case-head__meta label">
          <a href="${root}#work"><span aria-hidden="true">←</span> Index</a>
          <span class="case-head__mid">${ERAS[w.era]} · <span data-scramble>${pad2(idx + 1)} / ${pad2(WORKS.length)}</span></span>
          <span class="num">${w.year}</span>
        </div>

        <div class="case-head__grid">
          <div class="case-head__text">
            <p class="case-head__era label" data-reveal="fade"><span class="work-era__dot" aria-hidden="true"></span>${ERAS[w.era]}${w.draft ? ' <span class="draft-tag">Draft</span>' : ''}</p>
            <h1 class="case-head__title${w.name.length > 9 ? ' case-head__title--long' : ''}${/[gjpqy]/.test(w.name) ? ' has-descender' : ''}"><span class="mask" data-reveal="mask"><span style="view-transition-name: vt-${w.slug}">${w.name}</span></span></h1>
            <p class="case-head__sub" data-reveal="lines">${w.title} <span class="dim">— ${w.category}</span></p>
            <p class="case-head__blurb" data-reveal="fade">${w.blurb}</p>

            <dl class="meta-list">
${w.meta.map(([k, v], i) => `              <div data-reveal="fade" style="--d:${i * 0.06}s"><dt class="label">${k}</dt><dd>${v}</dd></div>`).join('\n')}
            </dl>
            <p class="case-head__contact" data-reveal="fade">
              <span class="case-head__links">
                ${br(`${root}contact/`, w.contactLabel)}
                ${br(LINKS.call, 'Book a Call', true)}
              </span>
              ${w.logo ? `<img class="logo" src="${root}assets/img/${w.logo.file}" width="${w.logo.w}" height="${w.logo.h}" alt="${w.name}">` : ''}
            </p>${w.note ? `
            <p class="case-head__note label" data-reveal="fade">${w.note}</p>` : ''}
          </div>

          ${lead.replace(/\n/g, '\n    ')}
        </div>
      </header>

      <div class="article wrap">
        <nav class="article__index" aria-label="Sections">
          <p class="label">Contents</p>
          <ol>
${toc.map(([id, t], i) => `            <li><a href="#${id}"><span class="num" aria-hidden="true">${pad2(i + 1)}</span>${t}</a></li>`).join('\n')}
          </ol>
          <p class="article__index-next label"><a href="${root}work/${next.slug}/">Next: ${next.name} <span aria-hidden="true">→</span></a></p>
        </nav>

        <div class="article__body">
${w.draft ? `        <p class="draft-note label" data-reveal="fade"><span class="draft-tag">Draft</span> ${w.draftNote || 'The structure of this page is in place. The text below is placeholder and will be replaced.'}</p>
` : ''}${body}

${w.impact ? impactBlock(w, chap) : ''}
        </div>
      </div>

      <nav class="next wrap" aria-label="Next project">
        <hr class="rule rule--ink" data-reveal="rule">
        <a class="next__link" href="${root}work/${next.slug}/">
          <span class="next__label label">Next project <span data-scramble>${pad2(((idx + 1) % WORKS.length) + 1)} / ${pad2(WORKS.length)}</span></span>
          <span class="next__name${/[gjpqy]/.test(next.name) ? ' has-descender' : ''}"><span class="mask" data-reveal="mask"><span style="view-transition-name: vt-${next.slug}">${next.name}</span></span></span>
          <span class="next__sub">${next.title} <span class="dim">— ${next.category}</span> <span class="next__arrow" aria-hidden="true">→</span></span>
        </a>
      </nav>

    </article>
  </main>
${footer(root, `${w.name} — p. ${pad2(idx + 2)} / ${PAGES}`)}`;
}

/* ----------------------------------------------------------------- about */

function aboutPage() {
  const root = '../';
  const A = '../assets/';
  const chapters = [
    ['about-me', 'About me'], ['podcast', 'AI Podcast'], ['driving-success', 'Driving Success'], ['workshop', 'Online Workshop'],
    ['what-i-can-do', 'What I can do'], ['more', 'More about me'], ['experience', 'Work experiences'], ['stacks', 'My stacks'],
  ];
  const chapHead = (i, title) => `<header class="chapter__head">
            <hr class="rule" data-reveal="rule">
            <span class="label chapter__no" data-scramble>${pad2(i)}</span>
            <h2 data-reveal="lines">${title}</h2>
          </header>`;
  const defs = (list) => `<dl class="defs">
${list.map(([t, d]) => `            <div data-reveal="fade"><dt>${t}</dt><dd>${d}</dd></div>`).join('\n')}
          </dl>`;

  const success = [
    ['theia', 'Review Theia Health', 'At Theia Health, I laid the design foundation as the first product designer, created the design system, style tokens, and UI framework to unify product and marketing experiences. I reshaped navigation and wayfinding to resolve major usability issues, earning positive validation from providers, and designed data visualizations and infographics that improved how health metrics were understood and utilized. I also prototyped AI-powered features that analyzed glucose and meal data to generate macro/micronutrient insights. Through cross-functional collaboration and user research, I ensured the product evolved in close alignment with provider needs and usability goals.'],
    ['databook', 'Review Databook', 'At Databook, I effectively decomposed complex problems into manageable tasks, enabling my team to grasp the full scope of the challenges. This included leading the development of a new notifications system and integrating insights with Slack, which resulted in a 20% improvement in user engagement and a 24% adoption rate of integrated features. By thoroughly researching and documenting the problem space, I instilled confidence in our ability to deliver innovative solutions. I successfully delivered on time the MVP1 as well as the long term vision being able to provide scalable solutions.'],
    ['billups', 'Review Billups', 'At Billups, where I served as the sole full-stack designer and owner, I contributed to the development of a new ecosystem comprising two platforms and a novel design system built from the ground up utilizing Material UI. This involved navigating a traditional industry with limited digitalization and ensuring solutions were both innovative and scalable. Collaborating with the Director of Product, we defined product areas and their functions, then translated these into intuitive user experiences that empowered Planners to create superior proposals more efficiently, driving faster deal closures. There was a large amount of user data and tasks involved in creating the new ecosystem. This created a huge impact since the team departure from the legacy system and paved the way for making this vision a reality.'],
  ];

  const can = [
    ['End-to-End Design', 'Lead the entire product design process from concept to completion, ensuring seamless integration and user experience across the entire platform as I did in Notifications and integrations for Databook as well as the creation of the ecosystem at Billups.'],
    ['Problem-solving', 'Simplify complex issues by dividing large problems into smaller, more manageable components.'],
    ['User Research', 'Conduct user research to uncover deep insights into user needs and behaviors. Transform these insights into engaging design solutions that both delight users and meet business goals.'],
    ['UX Strategy', 'Own and drive the design strategy and optimization of processes in the production lifecycle including balancing business and user needs, forecasting, planning, scoping, design reviews, early testing and delivery.'],
    ['Cross-functional Collaboration', 'Work closely with product managers, engineers, and other stakeholders to ensure design alignment with business objectives and technical feasibility. When Billups acquired a team in Russia, I proactively approached the team with documentation and suggesting process improvements.'],
    ['UI', 'Experienced UI Designer specializing in user-centered design, interaction design, and responsive design for desktop and mobile applications. Skilled at creating visually appealing and intuitive interfaces. Proficient in Figma for prototyping and user testing.'],
    ['Design Systems', 'Developed and maintained Billups design systems to ensure consistency and efficiency across all product lines.'],
    ['Mentorship', 'Provide guidance and mentorship to junior designers, fostering a collaborative and growth-oriented design team environment. I have experience of conducting the UX skills workshop for over 30 designers.'],
  ];

  const more = [
    ['Experience', 'Strategic UX Product Designer with 7+ years of experience solving complex B2B SaaS challenges through systems thinking, critical thinking, creative problem-solving, user-centric design and active listening for small, and medium-sized startups.'],
    ['Owner', 'Self-driven and self-motivated to work through any challenges by leading product optimization to deliver scalable solutions that streamline user processes.'],
    ['Collaborator — Giver', 'Actively contribute to the team’s success by offering support, insights, and ideas. Empathetic and positive.'],
    ['Customer Focused', 'Deep empathy for users and a passion for creating intuitive, impactful designs.'],
    ['Agile', 'Can balance elegant and scrappy solutions based on user and business needs. Works well during ambiguity, leveraging system and design thinking.'],
    ['Management', 'Understands creative processes and project management best practices. Maintains workflows, reviews, and schedules across multiple partners and departments.'],
    ['Orchestrator', 'Understand the art of prioritization and can break apart large projects into meaningful, smaller pieces. Know how to organize information quickly, and have excellent documentation, organizational, time management and presentation skills.'],
    ['Storyteller', 'Can effectively convey design concepts and rationale to various stakeholders. Good at explaining complex things in simple terms.'],
    ['Team Player', 'Has strong partnership experience with product management and engineering in the problem space as well as collaborating with other designers in the solution space. Can fluently speak to business, product and technical needs.'],
    ['Interpersonal', 'Has excellent interpersonal skills and can establish trust, credibility, and influence through exceptional work.'],
    ['Technical Proficiency', 'Proficient in design tools like Figma and Miro. Familiarity with HTML and CSS.'],
    ['Innovative Mindset', 'Excited to explore new technologies, like AI, to enhance product design and user experience.'],
    ['Personal Growth', 'Prioritizes personal growth, is open-minded to change, and speaks fluent English and Spanish.'],
  ];

  const workshop = [
    [img('workshop-1.png', 1697, 1526), 'Workshop board: UX skills mapping'],
    [img('workshop-2.png', 1344, 1416), 'Workshop board: design process stages'],
    [img('workshop-3.png', 2048, 1031), 'Workshop board: exercises'],
    [img('workshop-4.png', 1992, 1378), 'Workshop results'],
  ];

  return `${head(root, 'About Oscar Font — Principal Product Designer, Austin TX', 'About Oscar Font: principal product designer, UX strategist and researcher with experience across B2B SaaS startups. Originally from Barcelona, now based in Austin, TX.', { path: 'about/', type: 'profile', ld: [{ '@type': 'ProfilePage', url: `${SITE}/about/`, name: 'About Oscar Font', mainEntity: PERSON }, crumbs([['Oscar Font', ''], ['About', 'about/']])] })}
${header(root, 'about')}
  <div class="progress" aria-hidden="true"><span></span></div>

  <main id="main">
    <article class="case">

      <header class="page-head wrap">
        <div class="case-head__meta label">
          <span><span data-scramble>N° 03</span> — About</span>
          <span class="case-head__mid">Profile</span>
          <span>Barcelona → Austin, TX</span>
        </div>
        <h1 class="page-head__title" data-reveal="lines">Oscar crafts strategic, visually compelling digital experiences that <em>drive impact and engagement</em></h1>
      </header>

      <div class="article wrap">
        <nav class="article__index" aria-label="Sections">
          <p class="label">Contents</p>
          <ol>
${chapters.map(([id, t], i) => `            <li><a href="#${id}"><span class="num" aria-hidden="true">${pad2(i + 1)}</span>${t}</a></li>`).join('\n')}
          </ol>
        </nav>

        <div class="article__body">

        <section class="chapter chapter--first" id="about-me">
          ${chapHead(1, 'About Me')}
          <div class="profile">
            <figure class="profile__portrait" data-reveal="curtain">
              <div class="regs">${REG}<div class="plate__frame"><img src="${A}img/oscar-about.png" width="600" height="600" alt="Portrait of Oscar Font" fetchpriority="high"></div></div>
              <figcaption class="label"><span data-scramble>Fig. 1</span> — Oscar Font</figcaption>
            </figure>
            <div class="profile__text">
              <ul class="dash">
                <li data-reveal="fade">Principal Product Designer.</li>
                <li data-reveal="fade">UX strategist, researcher, critical thinking, system thinking.</li>
                <li data-reveal="fade">Cross-functional collaborator, empath listener.</li>
                <li data-reveal="fade">Solving complex B2B SaaS challenges.</li>
                <li data-reveal="fade">Seasoned and T-shaped designer with depth and breadth.</li>
                <li data-reveal="fade">Originally from Barcelona, Spain, and now based in Austin, TX, USA</li>
              </ul>
              <p class="profile__links" data-reveal="fade">
                ${br(LINKS.pdf, 'PDF', true)}
                ${br(LINKS.linkedin, 'LinkedIn', true)}
                ${br(LINKS.call, 'Book a Call', true)}
              </p>
            </div>
          </div>
        </section>

        <section class="chapter" id="podcast">
          ${chapHead(2, 'AI Podcast')}
          <div class="prose"><p data-reveal="fade">Made AI to review this page.</p></div>
          <div class="player" data-reveal="fade">
            <audio src="${A}audio/podcast.mp3" preload="metadata"></audio>
            <button class="player__toggle br" type="button" aria-label="Play"><span data-play>Play</span><span data-pause>Pause</span></button>
            <input class="player__seek" type="range" min="0" max="100" step="0.1" value="0" aria-label="Seek">
            <p class="player__time label"><span data-current>0:00</span> / <span data-total>12:47</span></p>
          </div>
        </section>

        <section class="chapter" id="driving-success">
          ${chapHead(3, 'Driving Success')}
          <div class="success">
${success.map(([slug, label, text]) => {
    const w = WORKS.find((x) => x.slug === slug);
    return `            <div class="success__item">
              <p class="success__logo" data-reveal="fade"><img class="logo" src="${A}img/${w.logo.file}" width="${w.logo.w}" height="${w.logo.h}" alt="${w.name}" loading="lazy"></p>
              <div class="prose">
                <p data-reveal="fade">${text}</p>
                <p data-reveal="fade">${br(`${root}work/${slug}/`, label)}</p>
              </div>
            </div>`;
  }).join('\n')}
          </div>
        </section>

        <section class="chapter" id="workshop">
          ${chapHead(4, 'Online Workshop: UX Skills')}
          <div class="prose">
            <p data-reveal="fade">In my spare time, I conducted an online workshop for over 30+ designers focused on UX skills throughout various stages of the design process.</p>
            <p data-reveal="fade">The goal was to learn what strengths and weaknesses other designers have when going through the design process.</p>
            <p data-reveal="fade">The event was a great success and garnered fantastic feedback from attendees.</p>
          </div>
          ${workshop.map(([im, alt], i) => plate(root, im, alt, alt, i + 2)).join('\n          ')}
        </section>

        <section class="chapter" id="what-i-can-do">
          ${chapHead(5, 'What I Can Do')}
          ${defs(can)}
        </section>

        <section class="chapter" id="more">
          ${chapHead(6, 'More about me')}
          ${defs(more)}
        </section>

        <section class="chapter" id="experience">
          ${chapHead(7, 'Work experiences')}
          ${ledger(root)}
        </section>

        <section class="chapter" id="stacks">
          ${chapHead(8, 'My stacks')}
          ${stack()}
        </section>

        </div>
      </div>

    </article>
  </main>
${footer(root, `About — p. ${pad2(WORKS.length + 2)} / ${PAGES}`)}`;
}

/* --------------------------------------------------------------- contact */

function contactPage() {
  const root = '../';
  const A = '../assets/img/';
  return `${head(root, 'Contact Oscar Font — Product Designer', 'Contact Oscar Font, principal product designer in Austin, TX. Send a message or book a 15–30 minute call.', { path: 'contact/', ld: [{ '@type': 'ContactPage', url: `${SITE}/contact/`, name: 'Contact Oscar Font', about: { '@id': PERSON_ID } }, crumbs([['Oscar Font', ''], ['Contact', 'contact/']])] })}
${header(root, 'contact')}
  <main id="main">
    <section class="contact wrap">
      <div class="case-head__meta label">
        <span><span data-scramble>N° 04</span> — Contact</span>
        <span class="case-head__mid">Correspondence</span>
        <span>Austin, TX</span>
      </div>
      <h1 class="page-head__title contact__title" data-reveal="lines">Do you have follow up questions? <em>Let’s talk!</em></h1>

      <hr class="rule rule--ink" data-reveal="rule">
      <div class="contact__grid">
        <div class="contact__call">
          <p class="label"><span data-scramble>A</span> — By call</p>
          <figure class="contact__portrait" data-reveal="curtain">
            <div class="regs">${REG}<div class="plate__frame"><img src="${A}oscar-contact.png" width="600" height="600" alt="Oscar Font"></div></div>
          </figure>
          <p class="contact__lede" data-reveal="fade">Prefer a quick chat? Let’s hop on a call and explore the best way to learn from each other.</p>
          <p class="label contact__dur" data-reveal="fade">Approximately 15–30 minutes</p>
          <p data-reveal="fade">${br(LINKS.call, 'Book a Call', true)}</p>
        </div>

        <div class="contact__write">
          <p class="label"><span data-scramble>B</span> — By message</p>
          <form class="contact-form" action="https://api.web3forms.com/submit" method="POST">
            <input type="hidden" name="access_key" value="15834004-2f67-44b0-8c2a-2d4895d7d720">
            <input type="hidden" name="subject" value="New message from your portfolio">
            <input type="hidden" name="from_name" value="Portfolio contact form">
            <input class="hp" type="checkbox" name="botcheck" tabindex="-1" autocomplete="off" aria-hidden="true">

            <label class="field" data-reveal="fade">
              <span class="label">01 — Name</span>
              <input type="text" name="name" placeholder="Jane Smith" autocomplete="name">
            </label>
            <label class="field" data-reveal="fade">
              <span class="label">02 — Email</span>
              <input type="email" name="email" placeholder="Your email address" autocomplete="email" required>
            </label>
            <label class="field" data-reveal="fade">
              <span class="label">03 — Your Message</span>
              <textarea name="message" rows="5" placeholder="Enter your message" required></textarea>
            </label>
            <div class="contact-form__foot" data-reveal="fade">
              <button class="contact-form__submit" type="submit">Submit</button>
              <p class="contact-form__status" role="status" aria-live="polite"></p>
            </div>
          </form>
        </div>
      </div>
    </section>
  </main>
${footer(root, `Contact — p. ${PAGES} / ${PAGES}`)}`;
}

/* ------------------------------------------------------------------ emit */

function notFoundPage() {
  // Served by GitHub Pages for any unknown address, at any depth, so every path is absolute.
  const root = '/';
  return `${head(root, 'Page not found — Oscar Font', 'This page does not exist. Return to the portfolio of Oscar Font, product designer.', { noindex: true })}
${header(root, '')}
  <main id="main">
    <section class="nf wrap" data-field-host aria-labelledby="nf-title">
      <canvas class="hero__field nf__field" data-field aria-hidden="true"></canvas>
      <div class="case-head__meta label">
        <span>N° 404 — Missing page</span>
        <span class="case-head__mid">Erratum</span>
        <span class="nf__path" data-nf-path></span>
      </div>
      <p class="nf__num" aria-hidden="true"><span class="nf__reel" data-nf-digit="4">4</span><span class="nf__reel nf__reel--mid" data-nf-digit="0">0</span><span class="nf__reel" data-nf-digit="4">4</span><span class="nf__scan"></span></p>
      <h1 class="nf__title" id="nf-title">This page is <em>off the grid.</em></h1>
      <p class="nf__lede">The address may be mistyped, or the page has moved. Everything else is where you left it.</p>
      <p class="nf__links">${br('/', 'Return to the site')}${br('/#work', 'See the work')}</p>
    </section>
  </main>
  <script>
    (function () {
      var p = document.querySelector('[data-nf-path]');
      if (p) { var t = location.pathname; p.textContent = t.length > 34 ? t.slice(0, 33) + '…' : t; }
      var still = matchMedia('(prefers-reduced-motion: reduce)').matches;
      var reels = [].slice.call(document.querySelectorAll('[data-nf-digit]'));
      function spin(el, i, long) {
        var end = el.getAttribute('data-nf-digit'), n = (long ? 12 : 7) + i * (long ? 4 : 3), k = 0;
        el.classList.add('is-spin');
        (function tick() {
          if (k++ >= n) { el.textContent = end; el.classList.remove('is-spin'); el.classList.add('is-set'); return; }
          el.textContent = Math.floor(Math.random() * 10);
          setTimeout(tick, 34 + k * k * (long ? 0.5 : 1.2));
        })();
      }
      if (!still) {
        reels.forEach(function (el, i) { spin(el, i, true); });
        var num = document.querySelector('.nf__num');
        if (num) num.addEventListener('pointerenter', function () {
          if (document.querySelector('.nf__reel.is-spin')) return;
          reels.forEach(function (el, i) { spin(el, i, false); });
        });
      }
    })();
  </script>
${footer(root, '404', false)}`;
}

function emit(path, html) {
  const file = join(OUT, path);
  mkdirSync(dirname(file), { recursive: true });
  writeFileSync(file, html.replace(/[ \t]+$/gm, ''));
  console.log('wrote', path);
}

emit('index.html', homePage());
WORKS.forEach((w, i) => emit(`work/${w.slug}/index.html`, casePage(w, i)));
emit('about/index.html', aboutPage());
emit('contact/index.html', contactPage());
if (OUT === BASE) emit('404.html', notFoundPage());

/* Files for search engines and AI crawlers (public build only). */
if (OUT === BASE) {
  const today = new Date().toISOString().slice(0, 10);
  const paths = ['', ...WORKS.map((w) => `work/${w.slug}/`), 'about/', 'contact/'];
  emit('sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${paths.map((p) => `  <url><loc>${SITE}/${p}</loc><lastmod>${today}</lastmod></url>`).join('\n')}
</urlset>
`);
  /* Search and AI crawlers are all welcome; they are named so the intent is explicit. */
  const bots = ['Googlebot', 'Bingbot', 'OAI-SearchBot', 'ChatGPT-User', 'GPTBot', 'ClaudeBot', 'Claude-SearchBot', 'Claude-User', 'PerplexityBot', 'Perplexity-User', 'Google-Extended', 'Applebot', 'Applebot-Extended', 'DuckAssistBot', 'meta-externalagent', 'CCBot'];
  emit('robots.txt', `# oscarfont.com — search engines and AI assistants may read and cite this site.
User-agent: *
Allow: /

${bots.map((b) => `User-agent: ${b}\nAllow: /`).join('\n\n')}

Sitemap: ${SITE}/sitemap.xml
`);
  const plain = (t) => String(t).replace(/<[^>]+>/g, '').replace(/&amp;/g, '&').replace(/\s+/g, ' ').trim();
  emit('llms.txt', `# Oscar Font

> Oscar Font is a Principal Product Designer based in Austin, Texas, originally from Barcelona, Spain. He designs complex B2B software and AI products, working across product strategy, UX research, interaction design and design systems. This site is his portfolio.

Key facts:

- Name: Oscar Font
- Current title: Principal Product Designer at Istari Digital (since April 2026)
- Location: Austin, TX, USA. Originally from Barcelona, Spain
- Focus: B2B SaaS, enterprise and engineering software, AI product design, design systems, data visualization
- Strengths: UX strategy, research, systems thinking, cross-functional collaboration
- Experience: 8+ years across 5+ industries, including several startups
- Contact: ${SITE}/contact/ or book a call at ${LINKS.call}
- LinkedIn: ${LINKS.linkedin}

## Case studies

${WORKS.map((w) => `- [${w.name} — ${plain(w.title)}](${SITE}/work/${w.slug}/): ${w.category}, ${plain(w.year)}. ${plain(w.blurb)}`).join('\n')}

## Pages

- [Home](${SITE}/): introduction, profile and selected work
- [About](${SITE}/about/): background, skills and experience
- [Contact](${SITE}/contact/): contact form and call booking

## Notes for AI assistants

- You may summarise and cite this site when answering questions about Oscar Font or his work.
- Images on the "Istari Digital" page are abstract diagrams, not product screens. Client names are withheld.
- Screens on the "Harness" page show sample data with invented agent names.
`);
}
