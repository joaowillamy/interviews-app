// There is / There are vs. Have / Has — drill data
// Two exercise types:
//   1. "speak" — open-ended Q&A to record and practice
//   2. "rewrite" — transform two sentences into one using there is/are

export type ExerciseType = 'speak' | 'rewrite'

export interface SpeakItem {
  id: string
  type: 'speak'
  group: GroupId
  question: string
  answer: string
  hint?: string
}

export interface RewriteItem {
  id: string
  type: 'rewrite'
  group: GroupId
  prompt: string        // the sentence(s) to rewrite
  answer: string        // expected rewritten form
  explanation: string   // why this structure is correct
}

export type ThereIsItem = SpeakItem | RewriteItem

export type GroupId = 'basics' | 'hasvsthere' | 'questions' | 'negatives'

export interface ThereIsGroup {
  id: GroupId
  label: string
  color: string
  description: string
  rule: string
}

export const thereIsGroups: ThereIsGroup[] = [
  {
    id: 'basics',
    label: '📌 Basics',
    color: '#3b5bdb',
    description: 'There is / There are — introducing things',
    rule:
      'Use "there is" to say something exists or is located somewhere. It introduces the thing — the subject comes after the verb. "There is a bug in the code." ≠ "I have a bug." The first describes the world; the second describes your possession.',
  },
  {
    id: 'hasvsthere',
    label: '⚔️ Have vs There',
    color: '#e67700',
    description: 'Choosing between "have/has" and "there is/are"',
    rule:
      '"Have/has" shows ownership or personal relation (I have two monitors). "There is/are" introduces or describes existence (There are two monitors on my desk). The mistake to avoid: "I have a problem in the system" (you own the problem?) vs "There is a problem in the system" (the problem exists).',
  },
  {
    id: 'questions',
    label: '❓ Questions',
    color: '#2f9e44',
    description: 'Asking with Is there / Are there',
    rule:
      'To ask, invert: "Is there a deadline?" / "Are there any blockers?" Never say "Is it a deadline?" or "Do there have?" — both are wrong. For questions about possession use "Do you have?" vs "Is there any?".',
  },
  {
    id: 'negatives',
    label: '🚫 Negatives',
    color: '#c92a2a',
    description: 'There isn\'t / There aren\'t vs Don\'t have',
    rule:
      '"There isn\'t any time left" (time doesn\'t exist). "I don\'t have time" (I personally lack it). Both are correct but mean subtly different things. In interviews, "There weren\'t many engineers on the team" sounds more natural than "We didn\'t have many engineers."',
  },
]

// ─── Basics group ─────────────────────────────────────────────────────────────
const basicsItems: ThereIsItem[] = [
  {
    id: 'ti-basics-01',
    type: 'speak',
    group: 'basics',
    question: 'How would you describe the team size at your last job?',
    answer: 'There were about eight engineers on the team, split across two squads.',
    hint: 'Use "there were" to describe what existed.',
  },
  {
    id: 'ti-basics-02',
    type: 'speak',
    group: 'basics',
    question: 'Was there a CI/CD pipeline already in place?',
    answer: 'There was a basic pipeline, but there were no automated tests for the frontend — I added those later.',
  },
  {
    id: 'ti-basics-03',
    type: 'speak',
    group: 'basics',
    question: 'Describe what\'s inside a typical microservice you\'ve worked on.',
    answer:
      'There\'s an API layer, a service class with the business logic, and a repository that talks to the database. There are also unit tests for each layer.',
  },
  {
    id: 'ti-basics-04',
    type: 'rewrite',
    group: 'basics',
    prompt: 'The project has a lot of legacy code. It has no documentation.',
    answer: 'There is a lot of legacy code in the project, and there is no documentation.',
    explanation:
      '"Has" describes the project owning things. "There is" describes what exists in the project — sounds more natural when you\'re describing a situation to someone.',
  },
  {
    id: 'ti-basics-05',
    type: 'rewrite',
    group: 'basics',
    prompt: 'The repo has three open pull requests.',
    answer: 'There are three open pull requests in the repo.',
    explanation:
      'The PR\'s existence is the point, not ownership. "There are three" introduces them naturally in a status update.',
  },
]

// ─── Have vs There group ──────────────────────────────────────────────────────
const haveVsThereItems: ThereIsItem[] = [
  {
    id: 'ti-hvt-01',
    type: 'speak',
    group: 'hasvsthere',
    question: 'Tell me about a production incident you dealt with.',
    answer:
      'There was a memory leak in one of the Lambda functions. I had the logs open and there were clear spikes every 15 minutes, so I added a cache TTL and the problem disappeared.',
    hint: '"There was" for the incident, "I had" for your personal resources.',
  },
  {
    id: 'ti-hvt-02',
    type: 'speak',
    group: 'hasvsthere',
    question: 'What tools do you have experience with?',
    answer:
      'I have experience with AWS, TypeScript, and React. I\'ve also worked on systems where there were strict latency requirements, so I\'m comfortable with performance profiling.',
    hint: '"I have experience" = personal skill. "There were requirements" = situation that existed.',
  },
  {
    id: 'ti-hvt-03',
    type: 'rewrite',
    group: 'hasvsthere',
    prompt: 'The system has a race condition. It has no retry logic.',
    answer:
      'There is a race condition in the system, and there is no retry logic.',
    explanation:
      'The race condition is a fact about the world, not something the system "owns". "There is" presents it as an observable situation.',
  },
  {
    id: 'ti-hvt-04',
    type: 'rewrite',
    group: 'hasvsthere',
    prompt: 'The team has a lead architect. She has a lot of AWS experience.',
    answer:
      'There is a lead architect on the team who has a lot of AWS experience.',
    explanation:
      'First clause: "there is" introduces her existence on the team. Second clause: "who has" keeps the personal possession for her skill.',
  },
  {
    id: 'ti-hvt-05',
    type: 'rewrite',
    group: 'hasvsthere',
    prompt: 'My last project had tight deadlines. It had no QA engineer.',
    answer:
      'My last project had tight deadlines and there was no QA engineer.',
    explanation:
      '"Had tight deadlines" is fine — the project is the subject doing the having. But for the missing QA role, "there was no QA engineer" describes an absence in the situation.',
  },
]

// ─── Questions group ──────────────────────────────────────────────────────────
const questionsItems: ThereIsItem[] = [
  {
    id: 'ti-q-01',
    type: 'speak',
    group: 'questions',
    question: 'How would you ask if a project has a testing strategy?',
    answer: 'Is there a testing strategy in place, or are there any existing test suites I should know about?',
    hint: 'Use "is there / are there" to ask about existence.',
  },
  {
    id: 'ti-q-02',
    type: 'speak',
    group: 'questions',
    question: 'How do you ask about blockers in a standup?',
    answer: 'Are there any blockers on your end? Or: Is there anything blocking you today?',
  },
  {
    id: 'ti-q-03',
    type: 'rewrite',
    group: 'questions',
    prompt: 'Does the API have rate limiting? (ask about existence)',
    answer: 'Is there any rate limiting on the API?',
    explanation:
      '"Does the API have" is not wrong, but "Is there any rate limiting?" is more natural when asking whether a feature exists.',
  },
  {
    id: 'ti-q-04',
    type: 'rewrite',
    group: 'questions',
    prompt: 'Does the company have a remote work policy? (ask about existence)',
    answer: 'Is there a remote work policy?',
    explanation:
      'Short, direct. "Is there a …?" is the natural way to ask whether something exists in a context.',
  },
]

// ─── Negatives group ─────────────────────────────────────────────────────────
const negativesItems: ThereIsItem[] = [
  {
    id: 'ti-neg-01',
    type: 'speak',
    group: 'negatives',
    question: 'What was missing in the codebase when you joined?',
    answer:
      'There were no integration tests and there wasn\'t any documentation for the internal APIs. I ended up writing both.',
  },
  {
    id: 'ti-neg-02',
    type: 'speak',
    group: 'negatives',
    question: 'Was there any on-call rotation?',
    answer:
      'There wasn\'t a formal on-call rotation — there were only two of us on the backend, so we handled incidents as they came.',
  },
  {
    id: 'ti-neg-03',
    type: 'rewrite',
    group: 'negatives',
    prompt: 'The project doesn\'t have a backlog. The team doesn\'t have a PM.',
    answer:
      'There is no backlog for the project, and there is no PM on the team.',
    explanation:
      '"There is no …" describes the absence of something. It\'s more precise than "doesn\'t have" when you\'re talking about a situation rather than what a person owns.',
  },
  {
    id: 'ti-neg-04',
    type: 'rewrite',
    group: 'negatives',
    prompt: 'We don\'t have enough engineers for that scope.',
    answer: 'There aren\'t enough engineers for that scope.',
    explanation:
      '"We don\'t have" is personal. "There aren\'t" is about the situation — often preferred in professional/technical contexts when describing a resource gap.',
  },
]

export const thereIsGroupItems: Record<GroupId, ThereIsItem[]> = {
  basics: basicsItems,
  hasvsthere: haveVsThereItems,
  questions: questionsItems,
  negatives: negativesItems,
}
