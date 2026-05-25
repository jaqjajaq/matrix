/// <reference types="node" />
import { createClient } from '@supabase/supabase-js'

const supabase = createClient(
  process.env.NUXT_PUBLIC_SUPABASE_URL!,
  process.env.NUXT_SUPABASE_SECRET_KEY! // use service key for scripts, not anon key
)

const questions = [
  {
    subject: 'math',
    topic: 'math/algebra',
    lesson: 'math/algebra/linear-equations',
    difficulty: 1,
    courses: ['upcat', 'acet', 'dlsucet', 'ustet'],
    payload: {
      question: 'Solve for x: 2x + 3 = 7',
      correct_answer: '2',
      wrong_answers: ['4', '1', '3'],
      explanation: 'Subtract 3 from both sides to get 2x = 4, then divide by 2 to get x = 2.'
    }
  },
  {
    subject: 'math',
    topic: 'math/algebra',
    lesson: 'math/algebra/linear-equations',
    difficulty: 2,
    courses: ['upcat', 'acet'],
    payload: {
      question: 'If {a}x + {b} = {c}, what is x?',
      variables: {
        a: { type: 'int', min: 2, max: 9 },
        b: { type: 'int', min: 1, max: 10 },
        c: { type: 'int', min: 11, max: 30 },
      },
      correct_answer: '{{ (c - b) / a }}',
      wrong_answers: [
        '{{ (c + b) / a }}',
        '{{ (c - b) * a }}',
        '{{ c / a }}',
      ],
      explanation: 'Subtract {b} from both sides to get {a}x = {{ c - b }}, then divide by {a} to get x = {{ (c - b) / a }}.'
    }
  },
  {
    subject: 'science',
    topic: 'science/biology',
    lesson: 'science/biology/cell-structure',
    difficulty: 1,
    courses: ['upcat', 'ustet'],
    payload: {
      question: 'Which organelle is known as the powerhouse of the cell?',
      correct_answer: 'Mitochondria',
      wrong_answers: ['Nucleus', 'Ribosome', 'Golgi Apparatus'],
      explanation: 'Mitochondria produce ATP through cellular respiration, supplying energy to the cell.'
    }
  },
]

async function seed() {
  const { error } = await supabase
    .from('questions')
    .insert(questions)

  if (error) {
    console.error('Seed failed:', error)
    process.exit(1)
  }

  console.log(`✓ Seeded ${questions.length} questions`)
}

seed()