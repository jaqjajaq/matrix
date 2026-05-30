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
    lesson: 'math/algebra/quadratic-equations',
    difficulty: 1,
    courses: [],
    payload: {
      question: 'What are the roots of the quadratic equation $x^2 - 5x + 6 = 0$?',
      correct_answers: ['$2$ and $3$'],
      wrong_answers: ['$-2$ and $-3$', '$1$ and $6$', '$-1$ and $-6$'],
      explanation: 'Factoring the quadratic equation gives $(x - 2)(x - 3) = 0$. Solving for $x$ yields $x = 2$ and $x = 3$.'
    }
  },
  {
    subject: 'math',
    topic: 'math/algebra',
    lesson: 'math/algebra/linear-equations',
    difficulty: 2,
    courses: [],
    payload: {
      question: 'Evaluate the linear expression $y = {m}x + {b}$ when $x = {x}$.',
      variables: {
        m: { type: 'int', min: 2, max: 5 },
        x: { type: 'int', min: 2, max: 6 },
        b: { type: 'int', min: 1, max: 10 }
      },
      correct_answers: ['{{ m * x + b }}'],
      wrong_answers: [
        '{{ m * x - b }}',
        '{{ m + x + b }}',
        '{{ m * b + x }}'
      ],
      explanation: 'Substitute the given values into the equation: $y = {m}({x}) + {b} = {{ m * x }} + {b} = {{ m * x + b }}.'
    }
  },
  {
    subject: 'science',
    topic: 'science/biology',
    lesson: 'science/biology/genetics',
    difficulty: 1,
    courses: [],
    payload: {
      question: 'Which of the following genetic descriptions represents a heterozygous genotype?',
      correct_answers: ['Bb'],
      wrong_answers: ['BB', 'bb', 'Homozygous dominant', 'Homozygous recessive'],
      explanation: 'A heterozygous genotype contains two different alleles for a specific gene (one dominant and one recessive), typically denoted with a capital and a lowercase letter (Bb).'
    }
  },
  {
    subject: 'science',
    topic: 'science/physics',
    lesson: 'science/physics/kinematics',
    difficulty: 2,
    courses: [],
    payload: {
      question: 'An object travels a total distance of {distance} meters in exactly {time} seconds at a constant speed. What is its calculated speed in meters per second (m/s)?',
      variables: {
        distance: { type: 'int', min: 60, max: 240 },
        time: { type: 'int', min: 2, max: 6 }
      },
      correct_answers: ['{{ distance / time }}'],
      wrong_answers: [
        '{{ distance * time }}',
        '{{ distance + time }}',
        '{{ time / distance }}'
      ],
      explanation: 'Speed is determined by dividing the total distance traveled by the time taken: $\\text{Speed} = \\frac{\\text{Distance}}{\\text{Time}} = \\frac{{distance}}{{time}} = {{ distance / time }}\\text{ m/s}$.'
    }
  },
  {
    subject: 'english',
    topic: 'english/grammar',
    lesson: 'english/grammar/subject-verb-agreement',
    difficulty: 1,
    courses: [],
    payload: {
      question: 'Choose the correct word to complete the sentence: "Either the lead instructor or the student coordinators ___ responsible for organizing the orientation assembly."',
      correct_answers: ['are'],
      wrong_answers: ['is', 'was', 'has been', 'is being'],
      explanation: 'When two subjects are connected using "either... or", the verb must agree with the closer subject. Since "student coordinators" is plural, the plural verb "are" is required.'
    }
  },
  {
    subject: 'math',
    topic: 'math/geometry',
    lesson: 'math/geometry/triangles',
    difficulty: 1,
    courses: [],
    payload: {
      question: 'What is the area of a right-angled triangle that features a base dimension of $8\\text{ cm}$ and a vertical height of $12\\text{ cm}$?',
      correct_answers: ['$48\\text{ cm}^2$'],
      wrong_answers: ['$96\\text{ cm}^2$', '$20\\text{ cm}^2$', '$14\\text{ cm}^2$'],
      explanation: 'The area of a triangle is calculated using the formula: $\\text{Area} = \\frac{1}{2} \\times \\text{base} \\times \\text{height} = \\frac{1}{2} \\times 8 \\times 12 = 48\\text{ cm}^2$.'
    }
  },
  {
    subject: 'math',
    topic: 'math/algebra',
    lesson: 'math/algebra/exponents',
    difficulty: 2,
    courses: [],
    payload: {
      question: 'Simplify the mathematical power expression: $({base}^{exp1})^{exp2}$. What is its fully evaluated integer value?',
      variables: {
        base: { type: 'int', min: 2, max: 3 },
        exp1: { type: 'int', min: 2, max: 3 },
        exp2: { type: 'int', min: 2, max: 2 }
      },
      correct_answers: ['{{ Math.pow(base, exp1 * exp2) }}'],
      wrong_answers: [
        '{{ Math.pow(base, exp1 + exp2) }}',
        '{{ Math.pow(base, exp1) * exp2 }}',
        '{{ base * exp1 * exp2 }}'
      ],
      explanation: 'According to the power-of-a-power exponent rule, $(a^m)^n = a^{m \\times n}$. Here, $({base}^{exp1})^{exp2} = {base}^{{exp1} \\times {exp2}} = {base}^{{ {{ exp1 * exp2 }} }} = {{ Math.pow(base, exp1 * exp2) }}.'
    }
  },
  {
    subject: 'science',
    topic: 'science/chemistry',
    lesson: 'science/chemistry/periodic-table',
    difficulty: 1,
    courses: [],
    payload: {
      question: 'What is the correct elemental chemical symbol used to identify Gold on the periodic table?',
      correct_answers: ['Au'],
      wrong_answers: ['Ag', 'Gd', 'Go', 'Fe', 'G'],
      explanation: 'The chemical symbol for Gold is Au, which originates from its classical Latin name, "aurum".'
    }
  },
  {
    subject: 'science',
    topic: 'science/chemistry',
    lesson: 'science/chemistry/density',
    difficulty: 2,
    courses: [],
    payload: {
      question: 'A chemical sample of an unidentified liquid solution weighs exactly {mass} grams and occupies a volume of {volume} mL. Compute its density fluid parameter.',
      variables: {
        mass: { type: 'int', min: 30, max: 150 },
        volume: { type: 'int', min: 5, max: 10 }
      },
      correct_answers: ['{{ mass / volume }}'],
      wrong_answers: [
        '{{ mass * volume }}',
        '{{ volume / mass }}',
        '{{ mass + volume }}'
      ],
      explanation: 'Density is defined mathematically as the mass of a substance divided by its volume ($D = \\frac{M}{V}$). Therefore, $\\text{Density} = \\frac{{mass}}{{volume}} = {{ mass / volume }}\\text{ g/mL}$.'
    }
  },
  {
    subject: 'english',
    topic: 'english/vocabulary',
    lesson: 'english/vocabulary/synonyms',
    difficulty: 1,
    courses: [],
    payload: {
      question: 'Identify the word that serves as the closest contextual synonym for "ephemeral".',
      correct_answers: ['Transient'],
      wrong_answers: ['Perpetual', 'Resilient', 'Precious', 'Monolithic'],
      explanation: '"Ephemeral" describes something that is fleeting or lasts for a very short duration. "Transient" shares this exact meaning.'
    }
  },
  {
    subject: 'math',
    topic: 'math/probability',
    lesson: 'math/probability/basic-events',
    difficulty: 1,
    courses: [],
    payload: {
      question: 'A fair, standard six-sided single die is rolled once. What is the theoretical probability of landing on a prime number?',
      correct_answers: ['$\\frac{1}{2}$'],
      wrong_answers: ['$\\frac{1}{3}$', '$\\frac{2}{3}$', '$\\frac{1}{6}$'],
      explanation: 'The prime numbers on a standard die are 2, 3, and 5 (3 favorable outcomes out of 6 total possibilities). The simplified probability is $\\frac{3}{6} = \\frac{1}{2}$.'
    }
  },
  {
    subject: 'math',
    topic: 'math/arithmetic',
    lesson: 'math/arithmetic/percentages',
    difficulty: 2,
    courses: [],
    payload: {
      question: 'Calculate the exact numeric value representing {percent}% of a baseline population total of {total}.',
      variables: {
        percent: { type: 'int', min: 15, max: 75 },
        total: { type: 'int', min: 200, max: 400 }
      },
      correct_answers: ['{{ (percent / 100) * total }}'],
      wrong_answers: [
        '{{ percent * total }}',
        '{{ (percent / 10) * total }}',
        '{{ total - percent }}'
      ],
      explanation: 'To compute a percentage, change the percentage value to a decimal fraction and multiply it by the base number: $\\frac{{percent}}{100} \\times {total} = {{ (percent / 100) * total }}.'
    }
  },
  {
    subject: 'science',
    topic: 'science/earth-science',
    lesson: 'science/earth-science/geology',
    difficulty: 1,
    courses: [],
    payload: {
      question: 'Which specific structural layer of the Earth is scientifically classified as being primarily fluid and composed of liquid iron and nickel?',
      correct_answers: ['Outer Core'],
      wrong_answers: ['Crust', 'Lithosphere', 'Inner Core', 'Mantle'],
      explanation: 'The Earth\'s outer core is a fluid layer consisting mainly of iron and nickel, situated beneath the mantle and surrounding the solid inner core.'
    }
  },
  {
    subject: 'science',
    topic: 'science/physics',
    lesson: 'science/physics/electricity',
    difficulty: 2,
    courses: [],
    payload: {
      question: 'Using Ohm\'s Law constraints, if an electrical circuit maintains a constant current flow of {current} Amperes across a resistor unit of {resistance} Ohms, determine the total voltage drop.',
      variables: {
        current: { type: 'int', min: 3, max: 8 },
        resistance: { type: 'int', min: 4, max: 12 }
      },
      correct_answers: ['{{ current * resistance }}'],
      wrong_answers: [
        '{{ resistance / current }}',
        '{{ current / resistance }}',
        '{{ current + resistance }}'
      ],
      explanation: 'Ohm\'s Law defines voltage as the product of the current and the electrical circuit resistance ($V = I \\times R$). Thus, $V = {current} \\times {resistance} = {{ current * resistance }}\\text{ Volts}$.'
    }
  },
  {
    subject: 'english',
    topic: 'english/verbal-reasoning',
    lesson: 'english/verbal-reasoning/analogies',
    difficulty: 1,
    courses: [],
    payload: {
      question: 'Complete the following verbal analogy logic chain: ALTRUISTIC : SELFLESS :: SCRUPULOUS : _____',
      correct_answers: ['Conscientious'],
      wrong_answers: ['Deceitful', 'Hasty', 'Indifferent', 'Skeptical'],
      explanation: 'The relationship established is synonymous; "altruistic" is a synonym for "selfless". Similarly, a "scrupulous" person is highly thorough and "conscientious".'
    }
  },
  {
    subject: 'math',
    topic: 'math/sequences',
    lesson: 'math/sequences/arithmetic',
    difficulty: 1,
    courses: [],
    payload: {
      question: 'Determine the exact value of the 12th term in the following linear arithmetic sequence: $5, 11, 17, 23, ...$',
      correct_answers: ['$71$'],
      wrong_answers: ['$77$', '$65$', '$72$', '$66$'],
      explanation: 'The sequence features a starting term $a_1 = 5$ and a common difference $d = 6$. The $n$-th term formula is $a_n = a_1 + (n - 1)d$. For $n = 12$, $a_{12} = 5 + (12 - 1) \\times 6 = 5 + 66 = 71$.'
    }
  },
  {
    subject: 'math',
    topic: 'math/algebra',
    lesson: 'math/algebra/functions',
    difficulty: 2,
    courses: [],
    payload: {
      question: 'Given the single-variable equations $f(x) = {c1}x + 3$ and $g(x) = {c2}x - 2$, find the value of the composite mathematical operation $(f \\circ g)(3)$.',
      variables: {
        c1: { type: 'int', min: 2, max: 4 },
        c2: { type: 'int', min: 2, max: 3 }
      },
      correct_answers: ['{{ c1 * (c2 * 3 - 2) + 3 }}'],
      wrong_answers: [
        '{{ (c1 * 3 + 3) * (c2 * 3 - 2) }}',
        '{{ c2 * (c1 * 3 + 3) - 2 }}',
        '{{ c1 * c2 * 3 }}'
      ],
      explanation: 'First evaluate the inner expression: $g(3) = {c2}(3) - 2 = {{ c2 * 3 - 2 }}$. Next, substitute this integer value back into the external wrapper function: $f({{ c2 * 3 - 2 }}) = {c1}({{ c2 * 3 - 2 }}) + 3 = {{ c1 * (c2 * 3 - 2) + 3 }}.'
    }
  },
  {
    subject: 'science',
    topic: 'science/biology',
    lesson: 'science/biology/ecology',
    difficulty: 1,
    courses: [],
    payload: {
      question: 'Within a standard ecological food web, organisms capable of synthesizing organic compounds using sunlight energy are designated as:',
      correct_answers: ['Producers'],
      wrong_answers: ['Primary Consumers', 'Secondary Consumers', 'Decomposers', 'Apex Predatory Species'],
      explanation: 'Producers (autotrophs) utilize solar radiation or chemical reactions to manufacture their nutrient fuel compounds via photosynthesis or chemosynthesis.'
    }
  },
  {
    subject: 'science',
    topic: 'science/physics',
    lesson: 'science/physics/work-energy',
    difficulty: 2,
    courses: [],
    payload: {
      question: 'A constant pushing force of {force} Newtons shifts a mechanical cargo container smoothly across a distance of {dist} meters. Compute the physical work metric.',
      variables: {
        force: { type: 'int', min: 15, max: 60 },
        dist: { type: 'int', min: 3, max: 8 }
      },
      correct_answers: ['{{ force * dist }}'],
      wrong_answers: [
        '{{ force / dist }}',
        '{{ force + dist }}',
        '{{ dist / force }}'
      ],
      explanation: 'Mechanical work performed is equivalent to the applied scalar force multiplied by the displacement vector distance ($W = F \\times d$). Therefore, $\\text{Work} = {force} \\times {dist} = {{ force * dist }}\\text{ Joules}$.'
    }
  },
  {
    subject: 'english',
    topic: 'english/reading-comprehension',
    lesson: 'english/reading-comprehension/inference',
    difficulty: 1,
    courses: [],
    payload: {
      question: 'Read the text excerpt: "Thick layers of soot coated the remaining support structures, and the structural skeleton smelled faintly of charcoal as investigators searched for points of origin." What can be logically inferred?',
      correct_answers: ['The building was recently damaged by a severe fire.'],
      wrong_answers: ['The property was undergoing routine painting updates.', 'A localized flood impacted the lower levels.', 'The structure was abandoned during a sandstorm.'],
      explanation: 'The contextual elements "soot," "support structures," "smelled faintly of charcoal," and "investigators searching for points of origin" directly indicate an investigation following a structural fire.'
    }
  }
];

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