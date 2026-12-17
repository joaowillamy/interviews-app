// Quiz questions for There is / There are vs Have / Has
export type QuizType = 'mc' | 'fill'

export interface QuizQuestion {
  id: string
  section: 'there-is' | 'relative-clauses'
  type: QuizType
  /** Full prompt shown to the user */
  prompt: string
  /** For fill-in-the-blank: the sentence with ___ replacing the blank */
  blank?: string
  /** For multiple choice: the options */
  options?: string[]
  /** For mc: index into options. For fill: the exact expected string (case-insensitive match) */
  correct: number | string
  explanation: string
}

export const thereIsQuiz: QuizQuestion[] = [
  // ── Multiple choice ────────────────────────────────────────────────────────
  {
    id: 'tiq-01',
    section: 'there-is',
    type: 'mc',
    prompt: 'Which sentence correctly introduces the number of engineers on a team?',
    options: [
      'The team has eight engineers.',
      'There are eight engineers on the team.',
      'It has eight engineers.',
      'Eight engineers are there on the team.',
    ],
    correct: 1,
    explanation: '"There are" introduces facts about existence. "The team has" is also possible but less natural when you are describing the team to someone who doesn\'t know it yet.',
  },
  {
    id: 'tiq-02',
    section: 'there-is',
    type: 'mc',
    prompt: 'Pick the most natural way to describe a production incident.',
    options: [
      'The system has a memory leak.',
      'There is a memory leak in the system.',
      'It is a memory leak.',
      'A memory leak is existed.',
    ],
    correct: 1,
    explanation: '"There is" presents the problem as an observable situation, which is what you want when reporting an incident.',
  },
  {
    id: 'tiq-03',
    section: 'there-is',
    type: 'mc',
    prompt: 'Your manager asks: "Any blockers?" What is the best reply?',
    options: [
      'Yes, it has a blocker on the API integration.',
      'Yes, there is a blocker on the API integration.',
      'Yes, the API integration has a block.',
      'Yes, we are having a blocker.',
    ],
    correct: 1,
    explanation: '"There is a blocker" is the standard way to report an obstacle\'s existence in a standup.',
  },
  {
    id: 'tiq-04',
    section: 'there-is',
    type: 'mc',
    prompt: 'How do you ask whether a codebase has tests?',
    options: [
      'Does the codebase is having tests?',
      'Is it tests in the codebase?',
      'Are there any tests in the codebase?',
      'Has there any tests?',
    ],
    correct: 2,
    explanation: '"Are there any...?" is the correct question form for checking existence of plural things.',
  },
  {
    id: 'tiq-05',
    section: 'there-is',
    type: 'mc',
    prompt: 'Which sentence correctly describes an absence?',
    options: [
      'The project doesn\'t have no documentation.',
      'There isn\'t no documentation.',
      'There is no documentation for the project.',
      'The project is not having documentation.',
    ],
    correct: 2,
    explanation: '"There is no" is the clean, single-negative form. Options A and B create double negatives.',
  },
  {
    id: 'tiq-06',
    section: 'there-is',
    type: 'mc',
    prompt: '"I ___ experience with AWS" — which word fits?',
    options: ['there is', 'am having', 'have', 'there have'],
    correct: 2,
    explanation: '"Have" expresses personal skill/possession. "There is" describes existence, not ownership.',
  },
  {
    id: 'tiq-07',
    section: 'there-is',
    type: 'mc',
    prompt: 'Which is the most natural way to describe what a service contains?',
    options: [
      'The service is having an API layer and a database.',
      'The service has an API layer and there is a database.',
      'There is an API layer and a database in the service.',
      'It has an API layer. The service has a database.',
    ],
    correct: 2,
    explanation: '"There is" introduces the components as things that exist inside the service — natural for a description.',
  },
  {
    id: 'tiq-08',
    section: 'there-is',
    type: 'mc',
    prompt: 'Past tense: how do you say the team previously had no QA engineer?',
    options: [
      'There was no QA engineer on the team.',
      'The team didn\'t had a QA engineer.',
      'There were not any QA engineer.',
      'It wasn\'t a QA engineer.',
    ],
    correct: 0,
    explanation: '"There was no" is correct past-tense negative for a singular absence.',
  },
  // ── Fill in the blank ──────────────────────────────────────────────────────
  {
    id: 'tiq-09',
    section: 'there-is',
    type: 'fill',
    prompt: 'Complete the sentence about a team.',
    blank: '___ about twelve engineers working on the platform.',
    correct: 'There are',
    explanation: '"There are" because "twelve engineers" is plural.',
  },
  {
    id: 'tiq-10',
    section: 'there-is',
    type: 'fill',
    prompt: 'Complete the incident report.',
    blank: '___ a critical bug in the payment flow right now.',
    correct: 'There is',
    explanation: '"There is" because "a critical bug" is singular.',
  },
  {
    id: 'tiq-11',
    section: 'there-is',
    type: 'fill',
    prompt: 'Complete the question.',
    blank: '___ a deadline for this sprint?',
    correct: 'Is there',
    explanation: 'Invert to ask: "Is there" for a singular noun.',
  },
  {
    id: 'tiq-12',
    section: 'there-is',
    type: 'fill',
    prompt: 'Complete the sentence about missing documentation.',
    blank: '___ any documentation for the internal APIs.',
    correct: "There isn't",
    explanation: '"There isn\'t any" = negative singular (or uncountable).',
  },
  {
    id: 'tiq-13',
    section: 'there-is',
    type: 'fill',
    prompt: 'You are describing your personal skill.',
    blank: 'I ___ two years of experience with TypeScript.',
    correct: 'have',
    explanation: 'Personal possession/skill uses "have", not "there is".',
  },
  {
    id: 'tiq-14',
    section: 'there-is',
    type: 'fill',
    prompt: 'Describe the state of the codebase when you joined.',
    blank: '___ no tests and ___ no documentation when I joined.',
    correct: 'There were / there was',
    explanation: '"There were" (plural: tests), "there was" (singular: documentation).',
  },
  {
    id: 'tiq-15',
    section: 'there-is',
    type: 'fill',
    prompt: 'Ask if the company has a remote policy.',
    blank: '___ a remote work policy at this company?',
    correct: 'Is there',
    explanation: '"Is there" is the correct form to ask about existence of a policy.',
  },
]
