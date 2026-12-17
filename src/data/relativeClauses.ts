// Relative Clauses — Who / That / Which + That-dropping drill
// Two exercise types:
//   1. "combine" — merge two sentences into one with a relative clause
//   2. "drop"    — rewrite dropping a redundant "that"
//   3. "speak"   — open-ended production practice

export type RCExerciseType = 'combine' | 'drop' | 'speak'

export interface RCSpeakItem {
  id: string
  type: 'speak'
  group: RCGroupId
  question: string
  answer: string
  hint?: string
}

export interface RCCombineItem {
  id: string
  type: 'combine'
  group: RCGroupId
  prompt: string         // two sentences to merge
  answer: string         // best combined form
  alternatives?: string[] // other accepted forms
  explanation: string
}

export interface RCDropItem {
  id: string
  type: 'drop'
  group: RCGroupId
  prompt: string         // sentence with optional/redundant "that"
  answer: string         // cleaner version without "that"
  explanation: string
}

export type RCItem = RCSpeakItem | RCCombineItem | RCDropItem

export type RCGroupId = 'who' | 'which' | 'that' | 'drop'

export interface RCGroup {
  id: RCGroupId
  label: string
  color: string
  description: string
  rule: string
}

export const rcGroups: RCGroup[] = [
  {
    id: 'who',
    label: '👤 Who',
    color: '#3b5bdb',
    description: 'Who — relative clauses for people',
    rule:
      'Use "who" (or "that") for people. "Who" is always safe and sounds more formal. Avoid chaining two sentences with a full stop when a relative clause is cleaner: instead of "I worked with a senior dev. She knew the codebase well." say "I worked with a senior dev who knew the codebase well."',
  },
  {
    id: 'which',
    label: '🔧 Which',
    color: '#e67700',
    description: 'Which — for things and non-restrictive clauses',
    rule:
      'Use "which" for things, especially in non-restrictive clauses (extra info set off by a comma). "The pipeline, which runs on every push, catches regressions early." Without the comma it would be restrictive — in that case "that" is preferred in American English.',
  },
  {
    id: 'that',
    label: '📎 That',
    color: '#2f9e44',
    description: 'That — the flexible relative pronoun',
    rule:
      '"That" works for people or things in restrictive clauses (no comma). It\'s more informal than "who/which" but very common in spoken English. Never use "that" with a comma to introduce non-restrictive info — use "which" there.',
  },
  {
    id: 'drop',
    label: '✂️ Drop That',
    color: '#c92a2a',
    description: 'Dropping "that" — when less is more',
    rule:
      'When "that" is the object of the relative clause (not the subject), you can and often should drop it. "The tool that I built" → "The tool I built." "The engineer that you should talk to" → "The engineer you should talk to." Dropping it sounds more natural in conversation and writing. If "that" is the subject, you cannot drop it: "The bug that caused the crash" — here "that" is the subject of "caused", so it stays.',
  },
]

// ─── Who group ────────────────────────────────────────────────────────────────
const whoItems: RCItem[] = [
  {
    id: 'rc-who-01',
    type: 'combine',
    group: 'who',
    prompt: 'I worked with a designer. She had a strong eye for accessibility.',
    answer: 'I worked with a designer who had a strong eye for accessibility.',
    explanation: '"Who" replaces "she" and joins the two sentences. No need for "She" in the second clause.',
  },
  {
    id: 'rc-who-02',
    type: 'combine',
    group: 'who',
    prompt: 'I reported to a CTO. He had 20 years of infrastructure experience.',
    answer: 'I reported to a CTO who had 20 years of infrastructure experience.',
    explanation: 'One smooth sentence instead of two choppy ones. Much better in an interview.',
  },
  {
    id: 'rc-who-03',
    type: 'combine',
    group: 'who',
    prompt: 'I hired two engineers. They had never worked in a startup before.',
    answer: 'I hired two engineers who had never worked in a startup before.',
    explanation: '"Who" for people, plural is fine — no need for "whom" in spoken English.',
  },
  {
    id: 'rc-who-04',
    type: 'speak',
    group: 'who',
    question: 'Describe a colleague who helped you grow professionally.',
    answer:
      'There was a senior engineer who gave me brutal but fair code reviews — he was the person who taught me to really think about edge cases.',
    hint: 'Use "who" twice to link both descriptions.',
  },
  {
    id: 'rc-who-05',
    type: 'combine',
    group: 'who',
    prompt: 'I need a collaborator. That person understands distributed systems.',
    answer: 'I need a collaborator who understands distributed systems.',
    explanation: '"That person" is exactly what "who" replaces — merge and drop the subject.',
  },
]

// ─── Which group ─────────────────────────────────────────────────────────────
const whichItems: RCItem[] = [
  {
    id: 'rc-which-01',
    type: 'combine',
    group: 'which',
    prompt: 'We used DynamoDB. DynamoDB handled millions of reads per day.',
    answer: 'We used DynamoDB, which handled millions of reads per day.',
    explanation: 'Non-restrictive: the comma + "which" adds extra info about DynamoDB. If you dropped this clause, the sentence still makes sense.',
  },
  {
    id: 'rc-which-02',
    type: 'combine',
    group: 'which',
    prompt: 'The API has rate limiting. The rate limiting prevents abuse.',
    answer: 'The API has rate limiting, which prevents abuse.',
    explanation: '"Which" adds a reason/effect as extra info. The comma signals it\'s non-restrictive.',
  },
  {
    id: 'rc-which-03',
    type: 'combine',
    group: 'which',
    prompt: 'I refactored the payment module. The refactor reduced latency by 40%.',
    answer: 'I refactored the payment module, which reduced latency by 40%.',
    explanation: 'Great interview sentence — one action + one measurable result, joined cleanly.',
  },
  {
    id: 'rc-which-04',
    type: 'speak',
    group: 'which',
    question: 'Describe a technical decision that had a measurable impact.',
    answer:
      'I introduced server-side caching, which cut average response time from 800ms to under 100ms and reduced database load significantly.',
    hint: '"which" to connect the decision to its result.',
  },
  {
    id: 'rc-which-05',
    type: 'combine',
    group: 'which',
    prompt: 'We migrated to a monorepo. The migration simplified dependency management.',
    answer: 'We migrated to a monorepo, which simplified dependency management.',
    explanation: 'Effect clause as "which" phrase. Much more natural than two separate sentences.',
  },
]

// ─── That group ───────────────────────────────────────────────────────────────
const thatItems: RCItem[] = [
  {
    id: 'rc-that-01',
    type: 'combine',
    group: 'that',
    prompt: 'I built a tool. The tool automates the deployment process.',
    answer: 'I built a tool that automates the deployment process.',
    explanation: 'Restrictive clause — no comma. "That" specifies which tool.',
  },
  {
    id: 'rc-that-02',
    type: 'combine',
    group: 'that',
    prompt: 'We followed a process. The process required two reviewers per PR.',
    answer: 'We followed a process that required two reviewers per PR.',
    explanation: '"That required" identifies which process — restrictive, no comma.',
  },
  {
    id: 'rc-that-03',
    type: 'combine',
    group: 'that',
    prompt: 'I fixed a bug. The bug was causing random 500 errors.',
    answer: 'I fixed a bug that was causing random 500 errors.',
    explanation: '"That was causing" specifies which bug. Restrictive clause with "that".',
  },
  {
    id: 'rc-that-04',
    type: 'speak',
    group: 'that',
    question: 'Describe a system you built that you\'re proud of.',
    answer:
      'I built a form engine that generates fully typed React components from a JSON schema. It\'s the system that reduced our form dev time from days to hours.',
    hint: 'Use "that" twice — once to describe what it does, once to explain its impact.',
  },
  {
    id: 'rc-that-05',
    type: 'combine',
    group: 'that',
    prompt: 'I prefer a workflow. The workflow gives me fast feedback cycles.',
    answer: 'I prefer a workflow that gives me fast feedback cycles.',
    explanation: '"That" identifies the specific kind of workflow — restrictive.',
  },
]

// ─── Drop That group ──────────────────────────────────────────────────────────
const dropItems: RCItem[] = [
  {
    id: 'rc-drop-01',
    type: 'drop',
    group: 'drop',
    prompt: 'The feature that I built shipped in two weeks.',
    answer: 'The feature I built shipped in two weeks.',
    explanation: '"That" is the object of "built", so it can be dropped. "I built" directly modifies "feature".',
  },
  {
    id: 'rc-drop-02',
    type: 'drop',
    group: 'drop',
    prompt: 'The approach that we chose saved a lot of time.',
    answer: 'The approach we chose saved a lot of time.',
    explanation: '"That" is the object of "chose" — drop it. The sentence flows better without it.',
  },
  {
    id: 'rc-drop-03',
    type: 'drop',
    group: 'drop',
    prompt: 'The engineer that you should contact is on the platform team.',
    answer: 'The engineer you should contact is on the platform team.',
    explanation: '"That" is the object of "contact" — easily dropped.',
  },
  {
    id: 'rc-drop-04',
    type: 'drop',
    group: 'drop',
    prompt: 'The bug that I found in production was a null pointer exception.',
    answer: 'The bug I found in production was a null pointer exception.',
    explanation: '"That" is the object of "found" — drop it for a cleaner sentence.',
  },
  {
    id: 'rc-drop-05',
    type: 'drop',
    group: 'drop',
    prompt: 'The process that we implemented reduced deployment failures by 80%.',
    answer: 'The process we implemented reduced deployment failures by 80%.',
    explanation: '"We implemented" directly after the noun — no "that" needed here.',
  },
  {
    id: 'rc-drop-06',
    type: 'drop',
    group: 'drop',
    prompt: 'The library that I recommended is now used across all services.',
    answer: 'The library I recommended is now used across all services.',
    explanation: '"That" is the object of "recommended" — drop it.',
  },
  {
    id: 'rc-drop-07',
    type: 'drop',
    group: 'drop',
    prompt: 'The meeting that we had yesterday clarified a lot of ambiguities.',
    answer: 'The meeting we had yesterday clarified a lot of ambiguities.',
    explanation: '"That we had" → "we had". Much lighter.',
  },
  {
    id: 'rc-drop-08',
    type: 'drop',
    group: 'drop',
    prompt: 'The refactor that I did last quarter is still paying dividends.',
    answer: 'The refactor I did last quarter is still paying dividends.',
    explanation: '"That" is the object of "did" — drop it. Sounds natural in an interview context.',
  },
  {
    id: 'rc-drop-09',
    type: 'speak',
    group: 'drop',
    question: 'Describe a decision you made without dropping the word "that" first, then say the same sentence without it.',
    answer:
      'With "that": "The architecture that I proposed reduced infrastructure costs." Without "that": "The architecture I proposed reduced infrastructure costs." — The second version is cleaner.',
    hint: 'Practice the conscious habit of dropping "that" when it\'s the object.',
  },
]

export const rcGroupItems: Record<RCGroupId, RCItem[]> = {
  who: whoItems,
  which: whichItems,
  that: thatItems,
  drop: dropItems,
}
