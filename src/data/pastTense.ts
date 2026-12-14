// Past-tense pronunciation drill — based on resume context.
// Each item is a Q&A pair used in the ShadowingTrainer flow.
// Audio IDs follow the pattern: past-tense-<group>-<n>

export type SoundGroup = 't' | 'd' | 'id' | 'irregular'

export interface PastTenseItem {
  id: string
  group: SoundGroup
  /** Phonetic label shown in the UI chip, e.g. "/t/" */
  sound: string
  /** The key verb being drilled */
  verb: string
  question: string
  /** Short answer — one or two sentence drill. */
  answer: string
}

// ─── /t/ sound ───────────────────────────────────────────────────────────────
const tGroup: PastTenseItem[] = [
  {
    id: 'past-tense-t-01',
    group: 't',
    sound: '/t/',
    verb: 'helped',
    question: 'Did you help build the AI support agent?',
    answer: 'I helped design and build it from the ground up, using Bedrock, SQS, and DynamoDB.',
  },
  {
    id: 'past-tense-t-02',
    group: 't',
    sound: '/t/',
    verb: 'shipped',
    question: 'Did you ship the MVP quickly?',
    answer: 'We shipped it fast — the deadline was tight, so I focused on getting the core infrastructure stable first.',
  },
  {
    id: 'past-tense-t-03',
    group: 't',
    sound: '/t/',
    verb: 'dropped',
    question: 'Did the number of support requests drop?',
    answer: 'It dropped a lot once the AI agent started handling the repetitive ones automatically.',
  },
  {
    id: 'past-tense-t-04',
    group: 't',
    sound: '/t/',
    verb: 'kept',
    question: 'Did you keep type safety across the form engine?',
    answer: 'I kept it end-to-end — TypeScript inferred the types straight from the schema, so mismatches surfaced at compile time.',
  },
  {
    id: 'past-tense-t-05',
    group: 't',
    sound: '/t/',
    verb: 'worked',
    question: 'Did you work on the e-commerce platform?',
    answer: 'I worked on it for over two years — feature development, state management, and an internal debugging tool.',
  },
  {
    id: 'past-tense-t-06',
    group: 't',
    sound: '/t/',
    verb: 'launched',
    question: 'Did you launch the new backend service on time?',
    answer: 'I launched it under a tight deadline, with observability in place from day one.',
  },
  {
    id: 'past-tense-t-07',
    group: 't',
    sound: '/t/',
    verb: 'developed',
    question: 'Did you develop features for high-scale traffic?',
    answer: 'I developed them for millions of users — at that scale, every rendering and caching decision matters.',
  },
  {
    id: 'past-tense-t-08',
    group: 't',
    sound: '/t/',
    verb: 'slept',
    question: 'Did you sleep well before the production deploy?',
    answer: 'Barely slept — I was up monitoring the deployment until everything looked clean in production.',
  },
  {
    id: 'past-tense-t-09',
    group: 't',
    sound: '/t/',
    verb: 'looked',
    question: 'Did you look into the performance issue?',
    answer: 'I looked into it and tracked down a bottleneck in the render cycle.',
  },
  {
    id: 'past-tense-t-10',
    group: 't',
    sound: '/t/',
    verb: 'asked',
    question: 'Did you ask for help when you were stuck?',
    answer: 'I asked the team — we figured it out together pretty quickly.',
  },
  {
    id: 'past-tense-t-11',
    group: 't',
    sound: '/t/',
    verb: 'talked',
    question: 'Did you talk to the product team about the requirements?',
    answer: 'I talked to them before writing a single line of code.',
  },
  {
    id: 'past-tense-t-12',
    group: 't',
    sound: '/t/',
    verb: 'picked',
    question: 'Did you pick the tech stack for the new service?',
    answer: 'I picked Node.js and PostgreSQL — the team already knew them well, so the ramp-up was fast.',
  },
  {
    id: 'past-tense-t-13',
    group: 't',
    sound: '/t/',
    verb: 'pushed',
    question: 'Did you push the fix to production on the same day?',
    answer: 'I pushed it after the full test suite passed — same day.',
  },
  {
    id: 'past-tense-t-14',
    group: 't',
    sound: '/t/',
    verb: 'stopped',
    question: 'Did you stop the deploy when the error rate spiked?',
    answer: 'I stopped it immediately and rolled back — no point pushing forward with a spike like that.',
  },
]

// ─── /d/ sound ───────────────────────────────────────────────────────────────
const dGroup: PastTenseItem[] = [
  {
    id: 'past-tense-d-01',
    group: 'd',
    sound: '/d/',
    verb: 'designed',
    question: 'Did you design the AI support agent?',
    answer: 'I designed the full workflow — service selection, async processing with SQS, and the RAG pipeline on Bedrock.',
  },
  {
    id: 'past-tense-d-02',
    group: 'd',
    sound: '/d/',
    verb: 'improved',
    question: 'Did you improve the metrics dashboard?',
    answer: 'I improved it significantly at Quero Educação — profiled the component tree and cut the rendering bottlenecks.',
  },
  {
    id: 'past-tense-d-03',
    group: 'd',
    sound: '/d/',
    verb: 'used',
    question: 'Did you use PostgreSQL in the project?',
    answer: 'I used it as the main database across several projects at iFood.',
  },
  {
    id: 'past-tense-d-04',
    group: 'd',
    sound: '/d/',
    verb: 'joined',
    question: 'When did you join iFood?',
    answer: 'I joined in 2021 — it was a big jump in scale, millions of daily users across dozens of engineering teams.',
  },
  {
    id: 'past-tense-d-05',
    group: 'd',
    sound: '/d/',
    verb: 'centralized',
    question: 'Did you centralize the app state?',
    answer: 'I centralized it to fix scattered state that was causing unpredictable updates and performance issues.',
  },
  {
    id: 'past-tense-d-06',
    group: 'd',
    sound: '/d/',
    verb: 'solved',
    question: 'Did you solve the editing conflicts in real time?',
    answer: 'I solved them with a presence architecture that tracked active users per resource and surfaced that in the UI.',
  },
  {
    id: 'past-tense-d-07',
    group: 'd',
    sound: '/d/',
    verb: 'served',
    question: 'Did the platform serve millions of users?',
    answer: 'It served them around the clock — 24/7, with significant traffic spikes during peak hours.',
  },
  {
    id: 'past-tense-d-08',
    group: 'd',
    sound: '/d/',
    verb: 'combined',
    question: 'Did you combine React and GraphQL at Resolvvi?',
    answer: 'I combined React on the frontend with Rails on the backend — full-stack from the start of my career.',
  },
  {
    id: 'past-tense-d-09',
    group: 'd',
    sound: '/d/',
    verb: 'managed',
    question: 'Did you manage the backend and frontend at the same time?',
    answer: 'I managed both sides of the stack — React frontend and Node.js services — on several projects at iFood.',
  },
  {
    id: 'past-tense-d-10',
    group: 'd',
    sound: '/d/',
    verb: 'called',
    question: 'Did you call the external API directly from the frontend?',
    answer: 'I called it through a backend proxy to keep credentials out of the client.',
  },
  {
    id: 'past-tense-d-11',
    group: 'd',
    sound: '/d/',
    verb: 'learned',
    question: 'Did you learn AWS on the job?',
    answer: 'I learned most of it hands-on while building the AI project.',
  },
  {
    id: 'past-tense-d-12',
    group: 'd',
    sound: '/d/',
    verb: 'opened',
    question: 'Did you open a pull request for every change?',
    answer: 'I opened one for every change — small fixes included, nothing goes straight to main.',
  },
  {
    id: 'past-tense-d-13',
    group: 'd',
    sound: '/d/',
    verb: 'reviewed',
    question: 'Did you review code from other engineers?',
    answer: 'I reviewed it regularly and tried to leave feedback that was actually useful, not just approvals.',
  },
  {
    id: 'past-tense-d-14',
    group: 'd',
    sound: '/d/',
    verb: 'deployed',
    question: 'Did you deploy the service using a CI/CD pipeline?',
    answer: 'I deployed through the pipeline — no manual steps, everything automated.',
  },
  {
    id: 'past-tense-d-15',
    group: 'd',
    sound: '/d/',
    verb: 'failed',
    question: 'Did any part of the system fail in production?',
    answer: 'A few requests failed on transient errors, but the dead-letter queue caught them all.',
  },
]

// ─── /ɪd/ sound ──────────────────────────────────────────────────────────────
const idGroup: PastTenseItem[] = [
  {
    id: 'past-tense-id-01',
    group: 'id',
    sound: '/ɪd/',
    verb: 'created',
    question: 'Did you create the backend from scratch?',
    answer: 'I created the whole thing from scratch — API layer, database schema, deployment pipeline, observability.',
  },
  {
    id: 'past-tense-id-02',
    group: 'id',
    sound: '/ɪd/',
    verb: 'automated',
    question: 'Did you automate the support workflow?',
    answer: 'I automated it with the AI agent on Bedrock — it handled repetitive requests end-to-end, including generating payment links.',
  },
  {
    id: 'past-tense-id-03',
    group: 'id',
    sound: '/ɪd/',
    verb: 'integrated',
    question: 'Did you integrate a design system into the legacy app?',
    answer: 'I integrated it at Quero Educação — the tricky part was scoping the CSS so the two systems could coexist.',
  },
  {
    id: 'past-tense-id-04',
    group: 'id',
    sound: '/ɪd/',
    verb: 'started',
    question: 'When did you start working with TypeScript?',
    answer: 'I started at Resolvvi, my first job, and never went back to plain JS.',
  },
  {
    id: 'past-tense-id-05',
    group: 'id',
    sound: '/ɪd/',
    verb: 'implemented',
    question: 'Did you implement retry logic in the AI project?',
    answer: 'I implemented it with SQS and a dead-letter queue — failed messages retried automatically, and the DLQ caught anything that exhausted retries.',
  },
  {
    id: 'past-tense-id-06',
    group: 'id',
    sound: '/ɪd/',
    verb: 'isolated',
    question: 'Did you isolate the styling layers?',
    answer: 'I isolated them so the design system and the legacy styles could coexist without clashing.',
  },
  {
    id: 'past-tense-id-07',
    group: 'id',
    sound: '/ɪd/',
    verb: 'presented',
    question: 'Did you present the architecture decisions to the team?',
    answer: 'I presented the trade-offs — options, pros and cons, and my recommendation — before we committed to anything.',
  },
  {
    id: 'past-tense-id-08',
    group: 'id',
    sound: '/ɪd/',
    verb: 'wanted',
    question: 'Did you want to work on backend as well?',
    answer: 'I wanted to understand the full system, so I deliberately took on backend work at iFood until it felt natural.',
  },
  {
    id: 'past-tense-id-09',
    group: 'id',
    sound: '/ɪd/',
    verb: 'needed',
    question: 'Did the team need a faster feedback loop?',
    answer: 'It needed one badly — deploys were slow and developers were losing a lot of time waiting.',
  },
  {
    id: 'past-tense-id-10',
    group: 'id',
    sound: '/ɪd/',
    verb: 'decided',
    question: 'Did you decide to refactor the state management?',
    answer: 'I decided to after the third bug caused by state scattered across unrelated components.',
  },
  {
    id: 'past-tense-id-11',
    group: 'id',
    sound: '/ɪd/',
    verb: 'tested',
    question: 'Did you test the API before connecting the frontend?',
    answer: 'I tested every endpoint manually before touching the frontend — catches issues before they compound.',
  },
  {
    id: 'past-tense-id-12',
    group: 'id',
    sound: '/ɪd/',
    verb: 'updated',
    question: 'Did you update the dependencies regularly?',
    answer: 'I updated them in batches and ran the full test suite after each one to catch regressions early.',
  },
  {
    id: 'past-tense-id-13',
    group: 'id',
    sound: '/ɪd/',
    verb: 'added',
    question: 'Did you add observability to the new service?',
    answer: 'I added structured logs and metrics from day one — I never want to be blind in production.',
  },
  {
    id: 'past-tense-id-14',
    group: 'id',
    sound: '/ɪd/',
    verb: 'connected',
    question: 'Did you connect the frontend to the new API?',
    answer: 'I connected it once the contract was locked and the TypeScript types were defined on both sides.',
  },
]

// ─── Irregular verbs ─────────────────────────────────────────────────────────
const irregularGroup: PastTenseItem[] = [
  {
    id: 'past-tense-irr-01',
    group: 'irregular',
    sound: 'irregular',
    verb: 'built',
    question: 'Did you build the schema-driven form engine?',
    answer: 'I built it to cut the repetitive boilerplate — the engine derived form structure and TypeScript types directly from the schema.',
  },
  {
    id: 'past-tense-irr-02',
    group: 'irregular',
    sound: 'irregular',
    verb: 'led',
    question: 'Did you lead the real-time presence architecture?',
    answer: 'I led the design and implementation — tracking active users per resource and surfacing it in the UI without hurting performance.',
  },
  {
    id: 'past-tense-irr-03',
    group: 'irregular',
    sound: 'irregular',
    verb: 'made',
    question: 'Did you make important architectural decisions?',
    answer: 'I made several — real-time communication strategy, AWS service selection, state architecture — good engineering is mostly about trade-offs.',
  },
  {
    id: 'past-tense-irr-04',
    group: 'irregular',
    sound: 'irregular',
    verb: 'wrote',
    question: 'Did you write the backend infrastructure for the new service?',
    answer: 'I wrote it from scratch — Node.js API, PostgreSQL schema, deployment config, and monitoring, all production-ready from day one.',
  },
  {
    id: 'past-tense-irr-05',
    group: 'irregular',
    sound: 'irregular',
    verb: 'had',
    question: 'Did you have experience with AWS before the AI project?',
    answer: 'I had worked with Lambda, S3, and SQS at iFood, so the foundation was there — Bedrock and DynamoDB were the new pieces.',
  },
  {
    id: 'past-tense-irr-06',
    group: 'irregular',
    sound: 'irregular',
    verb: 'ran',
    question: 'Did you run services on Kubernetes?',
    answer: 'I ran them on Kubernetes with Docker at iFood — manifests, health checks, environment config, the whole thing.',
  },
  {
    id: 'past-tense-irr-07',
    group: 'irregular',
    sound: 'irregular',
    verb: 'went',
    question: 'Did your role go beyond just writing features?',
    answer: 'It went well beyond — architecture discussions, code reviews, roadmap planning, cross-team work, and some mentoring.',
  },
  {
    id: 'past-tense-irr-08',
    group: 'irregular',
    sound: 'irregular',
    verb: 'found',
    question: 'Did you find the debug tool useful for the team?',
    answer: 'I found it cut investigation time significantly — engineers stopped escalating issues they could now trace themselves.',
  },
  {
    id: 'past-tense-irr-09',
    group: 'irregular',
    sound: 'irregular',
    verb: 'got',
    question: 'Did you get feedback from users quickly?',
    answer: 'I got real feedback within the first week after launch — always faster than you expect.',
  },
  {
    id: 'past-tense-irr-10',
    group: 'irregular',
    sound: 'irregular',
    verb: 'knew',
    question: 'Did you know the codebase well when you joined?',
    answer: 'I knew just enough to be dangerous — the rest I picked up fast.',
  },
  {
    id: 'past-tense-irr-11',
    group: 'irregular',
    sound: 'irregular',
    verb: 'took',
    question: 'Did it take long to ramp up on the new stack?',
    answer: 'It took a few weeks, but the core concepts transferred — the syntax was the easy part.',
  },
  {
    id: 'past-tense-irr-12',
    group: 'irregular',
    sound: 'irregular',
    verb: 'gave',
    question: 'Did you give the team a walkthrough of the architecture?',
    answer: 'I gave a short presentation before we started — shared the trade-offs and got buy-in early.',
  },
  {
    id: 'past-tense-irr-13',
    group: 'irregular',
    sound: 'irregular',
    verb: 'saw',
    question: 'Did you see any issues after the first deploy?',
    answer: 'I saw a few edge cases in the logs and patched them the same day.',
  },
  {
    id: 'past-tense-irr-14',
    group: 'irregular',
    sound: 'irregular',
    verb: 'thought',
    question: 'Did you think the approach would scale?',
    answer: 'I thought it would — and the load tests confirmed it.',
  },
]

export const pastTenseItems: PastTenseItem[] = [
  ...tGroup,
  ...dGroup,
  ...idGroup,
  ...irregularGroup,
]

export interface PastTenseGroup {
  id: SoundGroup
  label: string
  sound: string
  description: string
  rule: string
  color: string
  items: PastTenseItem[]
}

export const pastTenseGroups: PastTenseGroup[] = [
  {
    id: 't',
    label: 'Som /t/',
    sound: '/t/',
    description: 'Verbos regulares: terminação soa como "t"',
    rule: 'Após consoantes sem voz: -p, -k, -f, -s, -sh, -ch. Ex: work → work**t**, help → help**t**',
    color: '#2f9e44',
    items: tGroup,
  },
  {
    id: 'd',
    label: 'Som /d/',
    sound: '/d/',
    description: 'Verbos regulares: terminação soa como "d"',
    rule: 'Após consoantes com voz e vogais: -v, -n, -l, -z, -r, etc. Ex: design → design**d**, solve → solv**d**',
    color: '#1971c2',
    items: dGroup,
  },
  {
    id: 'id',
    label: 'Som /ɪd/',
    sound: '/ɪd/',
    description: 'Verbos regulares: terminação vira sílaba extra "id"',
    rule: 'Após os sons /t/ ou /d/. Ex: create → creat**ed** (3 sílabas), automate → automat**ed** (4 sílabas)',
    color: '#e67700',
    items: idGroup,
  },
  {
    id: 'irregular',
    label: 'Irregulares',
    sound: 'irregular',
    description: 'Verbos irregulares mais comuns do currículo',
    rule: 'Sem regra: build → built, lead → led, make → made, write → wrote, have → had, run → ran, go → went, find → found',
    color: '#862e9c',
    items: irregularGroup,
  },
]
