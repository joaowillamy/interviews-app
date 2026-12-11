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
  /** Short answer — one sentence drill. */
  answer: string
  /** Longer answer — ~50 words, more context and detail. */
  answerLong?: string
}

// ─── /t/ sound ───────────────────────────────────────────────────────────────
const tGroup: PastTenseItem[] = [
  {
    id: 'past-tense-t-01',
    group: 't',
    sound: '/t/',
    verb: 'helped',
    question: 'Did you help build the AI support agent?',
    answer: 'Yes, I helped design and build it.',
    answerLong: 'Yes, I helped design and build it from the ground up. I worked on the architecture using Amazon Bedrock, SQS, and DynamoDB, and I helped define how the agent would use RAG to retrieve business context and tool calling to take actions like generating payment links.',
  },
  {
    id: 'past-tense-t-02',
    group: 't',
    sound: '/t/',
    verb: 'shipped',
    question: 'Did you ship the MVP quickly?',
    answer: 'Yes, we shipped it in a short timeframe.',
    answerLong: 'Yes, we shipped it in a short timeframe. The deadline was tight, so I prioritized the core backend infrastructure first, made sure it was observable and stable in production, and then we iterated from there. It was a good exercise in making smart trade-offs under pressure.',
  },
  {
    id: 'past-tense-t-03',
    group: 't',
    sound: '/t/',
    verb: 'dropped',
    question: 'Did the number of support requests drop?',
    answer: 'Yes, it dropped after we automated the workflow.',
    answerLong: 'Yes, it dropped significantly after we automated the workflow with the AI support agent. The agent handled repetitive requests that used to require manual engineering time, so the team could focus on more complex and high-impact problems instead.',
  },
  {
    id: 'past-tense-t-04',
    group: 't',
    sound: '/t/',
    verb: 'kept',
    question: 'Did you keep type safety across the form engine?',
    answer: 'Yes, I kept it end-to-end with TypeScript.',
    answerLong: 'Yes, I kept it end-to-end with TypeScript. The schema-driven form engine I built used TypeScript to infer types directly from the schema, so any mismatch would surface at compile time rather than at runtime. That reduced a whole category of bugs we had before.',
  },
  {
    id: 'past-tense-t-05',
    group: 't',
    sound: '/t/',
    verb: 'worked',
    question: 'Did you work on the e-commerce platform?',
    answer: 'Yes, I worked on it for over two years.',
    answerLong: 'Yes, I worked on it for over two years as a Frontend Engineer. The platform operated 24/7 and served millions of users, so reliability and performance were always a concern. I worked on feature development, state management improvements, and an internal debugging tool that helped the team investigate production issues faster.',
  },
  {
    id: 'past-tense-t-06',
    group: 't',
    sound: '/t/',
    verb: 'launched',
    question: 'Did you launch the new backend service on time?',
    answer: 'Yes, I launched it under a tight deadline.',
    answerLong: 'Yes, I launched it under a tight deadline. I was responsible for building the backend infrastructure from scratch — the API layer, database schema, and deployment pipeline. I focused on getting it production-ready from day one, with proper error handling and observability, so we could ship confidently.',
  },
  {
    id: 'past-tense-t-07',
    group: 't',
    sound: '/t/',
    verb: 'developed',
    question: 'Did you develop features for high-scale traffic?',
    answer: 'Yes, I developed them for millions of users.',
    answerLong: 'Yes, I developed them for millions of users. Working at that scale meant every performance decision mattered. I had to think carefully about rendering, state updates, caching, and how the frontend interacted with backend services under heavy load.',
  },
  {
    id: 'past-tense-t-08',
    group: 't',
    sound: '/t/',
    verb: 'slept',
    question: 'Did you sleep well before the production deploy?',
    answer: 'No, I barely slept that night.',
    answerLong: "No, I barely slept that night. It was a critical launch with a tight deadline and a lot of moving parts. I stayed up monitoring the deployment, checking logs, and making sure everything was stable. Once we confirmed it was running cleanly in production, I finally managed to get some rest.",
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
    answer: 'Yes, I designed the full workflow.',
    answerLong: 'Yes, I designed the full workflow. I was responsible for the architecture decisions — choosing which AWS services to use, how to handle asynchronous message processing with SQS, how to manage conversation history in DynamoDB with TTL, and how to integrate the RAG pipeline with Amazon Bedrock.',
  },
  {
    id: 'past-tense-d-02',
    group: 'd',
    sound: '/d/',
    verb: 'improved',
    question: 'Did you improve the metrics dashboard?',
    answer: 'Yes, I improved its performance significantly.',
    answerLong: 'Yes, I improved its performance significantly at Quero Educação. The dashboard was slow and had rendering bottlenecks. I profiled the component tree, reduced unnecessary re-renders, and optimized the data-fetching layer. The result was a much faster experience for the internal teams that relied on it.',
  },
  {
    id: 'past-tense-d-03',
    group: 'd',
    sound: '/d/',
    verb: 'used',
    question: 'Did you use PostgreSQL in the project?',
    answer: 'Yes, I used it as the main database.',
    answerLong: 'Yes, I used it as the main database in several projects at iFood. I designed schemas, wrote complex queries, and worked on data consistency across services. For the AI project I also used DynamoDB for conversation history because of its TTL feature and low-latency reads at scale.',
  },
  {
    id: 'past-tense-d-04',
    group: 'd',
    sound: '/d/',
    verb: 'joined',
    question: 'When did you join iFood?',
    answer: 'I joined iFood in 2021.',
    answerLong: 'I joined iFood in 2021 as a Frontend Software Engineer. It was a big step because iFood operates at a much larger scale than any company I had worked at before — millions of daily users and dozens of engineering teams. It pushed me to grow fast, especially in terms of system design and engineering best practices.',
  },
  {
    id: 'past-tense-d-05',
    group: 'd',
    sound: '/d/',
    verb: 'centralized',
    question: 'Did you centralize the app state?',
    answer: 'Yes, I centralized it to remove data-flow bottlenecks.',
    answerLong: 'Yes, I centralized it to remove data-flow bottlenecks. The application had scattered state spread across many components, which made updates unpredictable and caused performance issues. I redesigned the state architecture to have a single source of truth, which made the data flow easier to reason about and the app more scalable.',
  },
  {
    id: 'past-tense-d-06',
    group: 'd',
    sound: '/d/',
    verb: 'solved',
    question: 'Did you solve the editing conflicts in real time?',
    answer: 'Yes, I solved them with a presence architecture.',
    answerLong: 'Yes, I solved them with a real-time presence architecture. When multiple users accessed the same resource simultaneously, we had editing conflicts and data overwrites. I designed a system that tracked active users per resource in real time and surfaced that information in the UI, preventing conflicts before they happened.',
  },
  {
    id: 'past-tense-d-07',
    group: 'd',
    sound: '/d/',
    verb: 'served',
    question: 'Did the platform serve millions of users?',
    answer: 'Yes, it served them around the clock.',
    answerLong: 'Yes, it served them around the clock, 24/7. The iFood e-commerce platform was always on, and traffic spikes during peak hours were significant. That environment taught me a lot about building resilient systems — proper error handling, observability, graceful degradation, and thinking about what happens when things go wrong.',
  },
  {
    id: 'past-tense-d-08',
    group: 'd',
    sound: '/d/',
    verb: 'combined',
    question: 'Did you combine React and GraphQL at Resolvvi?',
    answer: 'Yes, I combined them with Ruby on Rails.',
    answerLong: 'Yes, I combined React on the frontend with Ruby on Rails on the backend at Resolvvi. It was a full-stack setup where the Rails API served both a GraphQL endpoint and REST routes. Working across the whole stack early in my career gave me a solid foundation for thinking about systems end-to-end.',
  },
  {
    id: 'past-tense-d-09',
    group: 'd',
    sound: '/d/',
    verb: 'managed',
    question: 'Did you manage the backend and frontend at the same time?',
    answer: 'Yes, I managed both sides of the stack.',
    answerLong: 'Yes, I managed both sides of the stack on several projects at iFood. As a Senior Full Stack Engineer I was responsible for the React frontend and the Node.js backend services simultaneously. That included designing the API contracts, keeping the data models consistent, and making sure both layers were production-ready and well-tested.',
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
    answer: 'Yes, I created it from scratch.',
    answerLong: 'Yes, I created it from scratch under a tight deadline. I set up the API layer, designed the database schema in PostgreSQL, configured the deployment pipeline, and made sure the service had proper error handling and observability from day one so we could monitor it confidently in production.',
  },
  {
    id: 'past-tense-id-02',
    group: 'id',
    sound: '/ɪd/',
    verb: 'automated',
    question: 'Did you automate the support workflow?',
    answer: 'Yes, I automated it with the AI agent.',
    answerLong: 'Yes, I automated it with the AI agent I built on Amazon Bedrock. The agent could handle repetitive support requests end-to-end, including actions like generating payment links via tool calling. It reduced the manual work significantly and freed the engineering team to focus on higher-impact problems.',
  },
  {
    id: 'past-tense-id-03',
    group: 'id',
    sound: '/ɪd/',
    verb: 'integrated',
    question: 'Did you integrate a design system into the legacy app?',
    answer: 'Yes, I integrated it at Quero Educação.',
    answerLong: 'Yes, I integrated it at Quero Educação. The challenge was that the legacy app had its own global styles that conflicted with the design system. I isolated the styling layers by scoping CSS carefully so the design system components could coexist with the existing codebase without breaking anything.',
  },
  {
    id: 'past-tense-id-04',
    group: 'id',
    sound: '/ɪd/',
    verb: 'started',
    question: 'When did you start working with TypeScript?',
    answer: 'I started using it at Resolvvi.',
    answerLong: 'I started using it at Resolvvi, my first job, and I never looked back. TypeScript changed how I think about code quality. Having type safety at compile time catches a whole class of bugs before they reach production, and it makes large codebases much easier to navigate and refactor with confidence.',
  },
  {
    id: 'past-tense-id-05',
    group: 'id',
    sound: '/ɪd/',
    verb: 'implemented',
    question: 'Did you implement retry logic in the AI project?',
    answer: 'Yes, I implemented it with SQS and a dead-letter queue.',
    answerLong: 'Yes, I implemented it with SQS and a dead-letter queue. Messages that failed processing would be retried automatically up to a configured limit, and anything that still failed after all retries went to the DLQ for investigation. That made the system resilient to transient failures without losing any requests.',
  },
  {
    id: 'past-tense-id-06',
    group: 'id',
    sound: '/ɪd/',
    verb: 'isolated',
    question: 'Did you isolate the styling layers?',
    answer: 'Yes, I isolated them to avoid visual conflicts.',
    answerLong: 'Yes, I isolated them to avoid visual conflicts when integrating the design system into the legacy app. The main challenge was that both systems used global CSS selectors that clashed. I created clear boundaries between the two, using scoped styles and wrapper components, so they could coexist without affecting each other.',
  },
  {
    id: 'past-tense-id-07',
    group: 'id',
    sound: '/ɪd/',
    verb: 'presented',
    question: 'Did you present the architecture decisions to the team?',
    answer: 'Yes, I presented the trade-offs clearly.',
    answerLong: 'Yes, I presented the trade-offs clearly. For complex technical decisions I would put together a short document or diagram showing the options, their pros and cons, and my recommendation. I think being able to communicate architecture decisions clearly — not just implement them — is an important part of being a senior engineer.',
  },
  {
    id: 'past-tense-id-08',
    group: 'id',
    sound: '/ɪd/',
    verb: 'wanted',
    question: 'Did you want to work on backend as well?',
    answer: 'Yes, I wanted to grow into full-stack engineering.',
    answerLong: 'Yes, I wanted to grow into full-stack engineering deliberately. I started with a strong frontend background, but I knew that understanding the full system — backend services, databases, infrastructure — would make me a much more effective engineer. At iFood I took on backend responsibilities progressively and eventually moved into a Senior Full Stack role.',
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
    answer: 'Yes, I built it to cut repetitive code.',
    answerLong: 'Yes, I built it to cut repetitive code and enforce type safety across the application. Before it, every form was hand-coded with its own validation and state logic. The engine took a schema as input and derived the form structure, validations, and TypeScript types automatically, which saved a lot of development time.',
  },
  {
    id: 'past-tense-irr-02',
    group: 'irregular',
    sound: 'irregular',
    verb: 'led',
    question: 'Did you lead the real-time presence architecture?',
    answer: 'Yes, I led the design and implementation.',
    answerLong: 'Yes, I led the design and implementation. I was responsible for defining the approach — how to track active users per resource, how to propagate presence updates in real time, and how to surface that information in the UI without impacting performance. It was one of the more technically interesting problems I worked on at iFood.',
  },
  {
    id: 'past-tense-irr-03',
    group: 'irregular',
    sound: 'irregular',
    verb: 'made',
    question: 'Did you make important architectural decisions?',
    answer: 'Yes, I made several key trade-off decisions.',
    answerLong: 'Yes, I made several key trade-off decisions throughout my career. At iFood I was involved in choices like how to handle real-time communication, which AWS services to use for the AI project, and how to structure the state architecture. Good architecture is mostly about understanding the trade-offs, not finding a perfect solution.',
  },
  {
    id: 'past-tense-irr-04',
    group: 'irregular',
    sound: 'irregular',
    verb: 'wrote',
    question: 'Did you write the backend infrastructure for the new service?',
    answer: 'Yes, I wrote it from scratch.',
    answerLong: 'Yes, I wrote it from scratch. I set up the Node.js API, the PostgreSQL schema, the deployment configuration, and the monitoring setup. The service needed to be production-ready from day one because of the deadline, so I focused on reliability and observability first, then performance optimizations after launch.',
  },
  {
    id: 'past-tense-irr-05',
    group: 'irregular',
    sound: 'irregular',
    verb: 'had',
    question: 'Did you have experience with AWS before the AI project?',
    answer: 'Yes, I had worked with it at iFood.',
    answerLong: 'Yes, I had worked with it at iFood before the AI project. I already had experience with services like Lambda, S3, and SQS. The AI project pushed me deeper into Bedrock, DynamoDB, and SNS, but having the existing AWS foundation made it easier to pick up the new services quickly.',
  },
  {
    id: 'past-tense-irr-06',
    group: 'irregular',
    sound: 'irregular',
    verb: 'ran',
    question: 'Did you run services on Kubernetes?',
    answer: 'Yes, I ran them on Kubernetes with Docker.',
    answerLong: 'Yes, I ran them on Kubernetes with Docker at iFood. Most backend services were containerized and deployed to a Kubernetes cluster. I worked with deployment manifests, environment configuration, and health checks. Having that infrastructure knowledge made me more confident when reasoning about how services behave in production.',
  },
  {
    id: 'past-tense-irr-07',
    group: 'irregular',
    sound: 'irregular',
    verb: 'went',
    question: 'Did your role go beyond just writing features?',
    answer: 'Yes, it went into architecture and technical decisions.',
    answerLong: 'Yes, it went well beyond just writing features. As a senior engineer at iFood, I was involved in architecture discussions, code reviews, technical roadmap planning, and cross-team collaboration. I also mentored less experienced engineers and helped the team establish better engineering practices around testing and observability.',
  },
  {
    id: 'past-tense-irr-08',
    group: 'irregular',
    sound: 'irregular',
    verb: 'found',
    question: 'Did you find the debug tool useful for the team?',
    answer: 'Yes, I found it reduced support requests a lot.',
    answerLong: 'Yes, I found it reduced support requests significantly. Before the tool, engineers had to go through logs manually or rely on other teams to investigate issues. The debugging tool gave them a structured way to query relevant data and trace problems, which cut investigation time considerably and reduced the number of requests that escalated to internal support.',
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
