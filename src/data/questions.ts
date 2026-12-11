export interface Question {
  id: string
  stage: string
  question: string
  note?: string
  /** Short answer — interview-tight, used for shadowing audio. */
  answer: string
  /** Longer, more elaborated version of the same answer. */
  answerLong?: string
  keywords: string[]
}

export interface Stage { id: string; label: string }

export const stages: Stage[] = [
  { id: 'screening', label: 'Screening Interview' },
  { id: 'past-tense', label: '🗣 Past Tense' },
]

/** Splits the answer into sentences for shadowing practice. */
export function splitSentences(answer: string): string[] {
  return answer
    .replace(/['']/g, "'")
    .split(/\n\s*\n/)
    .flatMap((p) => p.replace(/\s*\n\s*/g, ' ').trim().split(/(?<=[.!?])\s+/))
    .filter(Boolean)
}

export const questions: Question[] = [
  {
    id: 'screening-01-about-yourself',
    stage: 'screening',
    question: 'Tell me about yourself.',
    keywords: ['9+ years', 'Full Stack', 'High-scale applications', 'Continuous learning'],
    answer: `Sure! I'm a Senior Software Engineer with over 9 years of experience in software development, including more than 5 years at iFood, one of the largest food delivery platforms in Latin America.

My background is mainly in frontend engineering, but over the years I've expanded my experience into backend development, cloud infrastructure, and software architecture. Today, I consider myself a Full Stack Engineer.

I've worked with technologies such as JavaScript, TypeScript, React, Node.js, PostgreSQL, and AWS. I've also had the opportunity to work with distributed systems, microservices, and event-driven architectures.

During my time at iFood, I worked on high-scale applications that serve millions of users. This experience helped me develop a strong understanding of scalability, performance, maintainability, and the importance of making good technical decisions.

I also enjoy working on problems beyond just writing code. I like understanding business requirements, discussing technical solutions with the team, participating in architecture decisions, and helping other engineers grow through code reviews and knowledge sharing.

Recently, I've been focusing more on backend engineering, system design, cloud architecture, and AI-powered applications because I want to continue evolving as a well-rounded engineer.

Outside work, I enjoy running, going to the gym, and studying new technologies. I'm also continuously improving my English because I want to work in an international environment and collaborate with people from different backgrounds.`,
    answerLong: `Sure! I'm a Senior Software Engineer with over 9 years of experience, including more than 5 years at iFood — one of the largest food delivery platforms in Latin America, handling millions of daily transactions.

My foundation is in frontend engineering, but I've deliberately expanded over the years into backend development, distributed systems, cloud infrastructure on AWS, and software architecture. At this point I think of myself as a Full Stack Engineer who's comfortable owning a problem end-to-end, from the database schema to the UI.

On the technical side I've worked extensively with JavaScript, TypeScript, React, Node.js, PostgreSQL, and AWS services including Lambda, SQS, DynamoDB, and Bedrock. I've shipped features in monoliths and microservices, synchronous and event-driven architectures, and I've had to care about things like scalability, observability, and cost — not just correctness.

What I enjoy most, though, is the part that goes beyond writing code. I like sitting down with product managers and designers to really understand what problem we're solving, then translating that into clean, maintainable engineering. I've participated in architecture reviews, led technical discussions, and mentored junior engineers through code reviews.

More recently I've been focusing on backend systems, system design, and AI-powered applications — I built a production support assistant on Amazon Bedrock using RAG and tool calling, which was a great challenge because it forced me to think about reliability, cost optimization, and conversation state management all at once.

Outside of work I run, hit the gym, and keep studying — right now that includes deepening my English so I can collaborate naturally with international teams, which is exactly the kind of environment I'm looking for next.`,
  },
  {
    id: 'screening-02-background',
    stage: 'screening',
    question: 'Tell me about your background experience.',
    keywords: ['Startup', 'Legacy applications', 'iFood', 'Architecture', 'Scalability'],
    answer: `Of course! Let me walk you through my professional journey.

I started my career as a software engineer, working mainly with full-stack development. My first significant experience was at Resolvvi, a startup in the legal technology industry.

There, I worked on developing features for a platform that helped users claim compensation for flight-related problems. I worked with technologies like React, Ruby on Rails, and JavaScript.

Because it was a startup environment, I had the opportunity to work across different parts of the application, from frontend development to backend integrations. This experience helped me build a strong foundation in full-stack development and understand how technology supports business operations.

After that, I joined Quero Educação, where I worked with an existing legacy application. One of my responsibilities was maintaining an internal metrics dashboard and improving its performance.

I also worked on integrating a design system into a legacy application. We had some styling conflicts, so I helped isolate the styling layers to make the integration possible without breaking existing components.

Then, in 2021, I joined iFood, where I spent more than five years and had the opportunity to work on some challenging projects.

Initially, I worked as a Frontend Software Engineer, developing features for a large-scale e-commerce platform that operates 24/7 and serves millions of users.

One important challenge was improving application state management. We had some data-flow bottlenecks, so I worked on centralizing the state architecture to make updates more predictable and improve scalability.

I also developed an internal diagnostic and debugging tool that helped engineers investigate issues more efficiently and reduced the need for internal support.

Later, I moved into a Senior Full Stack Software Engineer position, where my responsibilities became broader.

I started working more closely with backend services, system architecture, and technical decisions.

For example, I worked on a real-time presence architecture to prevent editing conflicts when multiple users accessed the same resource simultaneously.

I also developed a schema-driven form engine that reduced repetitive code and improved type safety across the application.

Another important experience was launching a new service under a tight deadline. I was responsible for building the backend infrastructure from scratch and making sure it was stable and production-ready.

More recently, I also worked on an AI-powered support agent to automate support workflows and reduce repetitive tasks for the engineering team.

Throughout these experiences, I've worked with React, TypeScript, Node.js, PostgreSQL, Docker, Kubernetes, and AWS.

Overall, I believe my career has been a continuous evolution. I started with a strong frontend background, expanded into full-stack development, and gradually became more involved in architecture, scalability, and technical decision-making.

Today, I'm particularly interested in solving complex engineering problems and building reliable, scalable systems.`,
    answerLong: `Of course! Let me walk you through my professional journey.

I started at Resolvvi, a legal-tech startup where users could claim compensation for flight disruptions. It was a small team, so I worked across the full stack — React on the frontend, Ruby on Rails on the backend — and I got direct exposure to how product decisions translate into engineering trade-offs. That startup mindset of shipping fast while keeping things maintainable has stayed with me.

After that I moved to Quero Educação, an edtech platform. My main challenge there was working with a large legacy codebase: I maintained an internal metrics dashboard, improved its performance, and helped integrate a design system without breaking the existing UI. That taught me how to make incremental improvements to a system you can't simply rewrite — isolating styling layers, adding abstraction where needed, and moving carefully.

In 2021 I joined iFood, and that's where my experience really accelerated. iFood is at a different scale — millions of daily users, dozens of engineering teams, 24/7 uptime requirements.

I started as a Frontend Engineer working on the e-commerce platform. I addressed a data-flow bottleneck by centralizing the state architecture, which made updates more predictable and reduced rendering issues at scale. I also built an internal debugging tool that engineers used to diagnose production issues faster, cutting down support requests significantly.

As I grew into a Senior Full Stack role, my scope expanded. I designed a real-time presence system to prevent editing conflicts when multiple users accessed the same record simultaneously — that required thinking carefully about WebSocket lifecycle, optimistic locking, and fallback strategies. I also built a schema-driven form engine that eliminated a lot of repetitive boilerplate and enforced type safety across the platform.

One of the more demanding experiences was leading the backend launch of a new service under a tight deadline. I built the infrastructure from scratch — API layer, database schema, deployment pipeline — and made sure it was observable and production-ready on day one.

Most recently I built an AI-powered support assistant on Amazon Bedrock that automated a significant portion of repetitive support workflows, using RAG for contextual knowledge retrieval and tool calling for actions like generating payment links.

Throughout all of this I've worked with React, TypeScript, Node.js, PostgreSQL, Docker, Kubernetes, and various AWS services. My career has been a deliberate expansion: strong frontend foundation, then full-stack depth, then architectural ownership. That's the trajectory I want to continue.`,
  },
  {
    id: 'screening-03-proud-project',
    stage: 'screening',
    question: 'What is the project you worked on that you feel most proud of and why?',
    keywords: ['AI-powered assistant', 'RAG', 'Bedrock', 'SQS', 'Cost optimization'],
    answer: `One of the projects I'm most proud of was building an AI-powered support assistant using Amazon Bedrock.

The main goal was to automate support requests and reduce repetitive tasks, allowing the engineering team to focus on more complex and high-impact activities.

I was involved in designing the solution and making important architectural decisions.

We built an architecture using AWS services, including Amazon Bedrock, Lambda, SQS, SNS, and DynamoDB.

One of the interesting challenges was designing the interaction between the AI model and our application.

We used Retrieval-Augmented Generation, also known as RAG, to provide the assistant with relevant business information instead of relying only on the model's general knowledge.

We also implemented tool calling, which allowed the assistant to perform specific actions, such as generating payment links, rather than simply responding with text.

Another important aspect was managing conversation history.

We needed to balance the quality of the responses with infrastructure costs because the longer the conversation history, the more tokens we would send to the model.

So, we implemented a strategy to store conversation history with a 24-hour TTL in DynamoDB.

We also considered reliability and scalability. For example, we used SQS to process messages asynchronously, with retry mechanisms and a dead-letter queue to handle failures.

What makes this project particularly interesting to me is that it involved much more than integrating an AI model.

I had to think about system architecture, asynchronous processing, cost optimization, reliability, security, and the overall user experience.

I'm proud of this project because it gave me the opportunity to combine several areas of software engineering to solve a real business problem.

It also reinforced something I strongly believe: good engineering is not just about choosing the latest technology. It's about understanding the problem and making the right trade-offs.`,
    answerLong: `The project I'm most proud of is an AI-powered support assistant I built on Amazon Bedrock at iFood.

The problem it solved was real: the engineering team was spending a significant amount of time on repetitive support requests — things that followed predictable patterns but still required manual effort. The goal was to automate those workflows so the team could focus on higher-impact work.

I was responsible for both the design and the implementation, which meant making architectural decisions with real consequences.

The core of the system used Retrieval-Augmented Generation — RAG — to give the model relevant business context rather than relying purely on what Claude knew from training. That distinction matters a lot in a business context, because you need the assistant to know your specific processes, not just generic best practices.

We also implemented tool calling, so the assistant wasn't limited to text responses. It could take actions — generating payment links, looking up order status, triggering workflows — which made it genuinely useful rather than just a smart FAQ bot.

One of the harder engineering challenges was conversation history management. Sending the full history of every conversation to the model is expensive, and costs grow fast at scale. We designed a TTL-based storage strategy in DynamoDB — 24 hours — that kept context available within a session without accumulating indefinitely. That single decision had a meaningful impact on operating cost.

For reliability, we used SQS to process messages asynchronously with retry logic and a dead-letter queue, so failures were isolated and observable rather than silently lost.

What makes me proud of this project isn't just the AI piece. It's that it forced me to think across multiple layers at the same time: system architecture, asynchronous processing, cost management, security boundaries, and user experience. That's the kind of engineering problem I find most interesting — when there's no obvious right answer and the trade-offs actually matter.`,
  },
  {
    id: 'screening-04-responsibilities',
    stage: 'screening',
    question: 'What are your responsibilities in your current job?',
    note: 'Esta resposta descreve seu cargo mais recente no iFood, sem sugerir que você ainda trabalha lá.',
    keywords: ['Technical ownership', 'Architecture', 'Code reviews', 'Collaboration'],
    answer: `In my most recent role at iFood, I worked as a Senior Full Stack Software Engineer.

My responsibilities went beyond implementing features. I was also involved in technical discussions, architecture decisions, code reviews, and helping the team find solutions to complex problems.

On the frontend side, I worked on building scalable applications using React and TypeScript, focusing on performance, maintainability, and code quality.

On the backend side, I worked with Node.js, PostgreSQL, and distributed systems, developing services and integrating different parts of the platform.

I was also involved in designing solutions for real-time communication, data consistency, and asynchronous processing.

Another important responsibility was ensuring that our solutions were reliable and ready for production. This included thinking about error handling, testing strategies, observability, and deployment processes.

I also collaborated closely with product managers, designers, and other engineers to understand business requirements and translate them into technical solutions.

Besides that, I regularly participated in code reviews and technical discussions, sharing knowledge and helping the team maintain good engineering practices.

Overall, my role was a combination of hands-on development, technical ownership, and collaboration with different teams to deliver reliable and scalable solutions.`,
    answerLong: `In my most recent role at iFood, I was a Senior Full Stack Software Engineer — and at that level the job is much more than shipping features.

On the frontend I owned scalable React and TypeScript applications, with a strong focus on performance and maintainability. That meant making deliberate choices about component architecture, state management, and rendering behavior — not just making things work, but making them sustainable as the codebase and the team grow.

On the backend I worked with Node.js and PostgreSQL, building services and integrating across a distributed platform. I dealt with things like real-time communication, data consistency across services, and asynchronous message processing via SQS.

A meaningful part of my role was also technical ownership at a broader level. I participated in architecture discussions, helped define technical direction for new projects, and was involved in decisions around reliability — error handling strategies, observability, testing approaches, deployment pipelines.

I also worked closely with product managers and designers. That collaboration was important because translating a business requirement into the right technical solution requires genuinely understanding the intent, not just the spec. I've found that the best engineering decisions happen when you understand both sides.

Beyond that, I did regular code reviews and contributed to technical knowledge sharing within the team. I think that's one of the highest-leverage things a senior engineer can do — raising the quality bar collectively rather than just in your own work.

So in short: hands-on engineering, technical ownership, cross-functional collaboration, and helping the team operate at a higher level.`,
  },
  {
    id: 'screening-05-next-job',
    stage: 'screening',
    question: 'What are you looking for in your next job?',
    keywords: ['Technical challenges', 'Ownership', 'Backend', 'Distributed systems'],
    answer: `I'm looking for an opportunity where I can continue growing as a software engineer while contributing to challenging technical problems.

I'd like to work with a team that values engineering quality, collaboration, and continuous learning.

I'm particularly interested in projects involving scalable systems, backend development, cloud technologies, and system architecture.

I also value environments where engineers have ownership and can participate in technical decisions, rather than just receiving tasks and implementing them.

At this stage of my career, I want to bring my experience to the team, contribute to meaningful business outcomes, and continue developing my technical skills, especially in backend and distributed systems.

I'm also excited about the opportunity to work in an international environment and collaborate with engineers from different backgrounds.`,
    answerLong: `I'm looking for an opportunity where I can work on genuinely complex technical problems and have real ownership over the solutions.

At this point in my career, I've built a broad foundation — frontend, backend, cloud, system design — and I want to go deeper, particularly on backend and distributed systems. I'm drawn to problems where scale, reliability, and architectural trade-offs actually matter, not just feature work.

The team culture is also important to me. I work best in environments where engineers are involved in technical decisions, where code quality is taken seriously, and where there's a culture of continuous learning and honest feedback. I've seen firsthand how much impact a strong engineering culture has on the quality of what gets built.

I'm also genuinely excited about working in an international environment. I've been investing in my English specifically because I want to collaborate with engineers from different backgrounds — that kind of diversity tends to produce better decisions and push me to communicate more clearly and precisely.

What I can bring to the team is a combination of hands-on engineering experience, the ability to reason about systems at an architectural level, and the habit of thinking about business impact alongside technical quality. I want to contribute to something meaningful while continuing to grow.`,
  },
  {
    id: 'screening-06-salary',
    stage: 'screening',
    question: 'What is your salary goal?',
    keywords: ['Monthly compensation', 'Responsibilities', 'Open to discussion'],
    answer: `I'm targeting a monthly compensation between $6,000 and $8,000, depending on the role, responsibilities, and overall compensation package.

However, I'm open to discussing the details based on the opportunity and the value I can bring to the team.`,
    answerLong: `I'm targeting a monthly compensation in the range of $6,000 to $8,000. That range reflects my experience level and the kind of role I'm looking for — senior engineering work with real technical ownership and scope.

That said, I'm open to discussion. Compensation is one part of the overall picture, and I'd want to understand the full package — including benefits, equity if applicable, and the nature of the role itself — before anchoring on a specific number. If the opportunity and the team are the right fit, I'm flexible on where exactly within that range we land.`,
  },
]

export const story = [
  ['Foundation', 'You started as a Full Stack Engineer and developed strong frontend expertise.'],
  ['Growth', 'You worked at iFood, building high-scale applications and solving complex engineering problems.'],
  ['Evolution', 'You expanded your expertise into backend development, cloud infrastructure, AI, and system architecture.'],
  ['Next step', 'You want to work on challenging systems, take technical ownership, and contribute to architectural decisions.'],
]

export const tips = [
  'Não decore cada palavra. Foque em entender a estrutura e em desenvolver cada resposta naturalmente.',
  'Prioridade 1: Tell me about yourself. Cria a primeira impressão e precisa sair natural.',
  'Prioridade 2: Background experience. Mostra seus 9+ anos de experiência.',
  "Prioridade 3: Project you're proud of. Mostra profundidade técnica e capacidade de explicar decisões e trade-offs.",
  'Use inglês claro e natural. Uma resposta bem explicada, com vocabulário simples e confiança, vale mais que palavras difíceis.',
]
