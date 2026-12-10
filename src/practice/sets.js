/**
 * Grammar and vocabulary practice for 6° básico: short sets of
 * instant-feedback questions, checked in the browser (no AI, nothing saved).
 *
 * Topics come from the 6th-grade Scope and Sequence and weekly planners:
 *   Unit 1 My 24 Hour Clock     present simple, frequency adverbs, connectors
 *   Unit 2 Resistance to Injustice (Number the Stars)   unit vocabulary, questions
 *   Unit 3 Are You a Man or an Ant? (Bug Muldoon)       past simple/continuous,
 *          similes, personification, suspense, insects, collectivism
 *
 * Example sentences may mention the class novels but are never quotations, and
 * they must not answer a question the reading modules ask.
 */

const mc = (prompt, options, answer, explain) => ({ kind: 'choice', prompt, options, answer, explain });
const gap = (prompt, answers, explain) => ({ kind: 'type', prompt, answers, explain });

export function normalise(s) {
  return s
    .toLowerCase()
    .replace(/[’‘]/g, "'")
    .replace(/\s+/g, ' ')
    .replace(/[.!?,;:]+$/g, '')
    .trim();
}

export const grammar = [
  {
    id: 'present-simple',
    title: 'Present simple: routines',
    summary: 'I wake up, she wakes up, he doesn’t…',
    unit: 'Unit 1 · My 24 Hour Clock',
    intro: [
      'Use the present simple for habits, routines and facts: I get up at seven.',
      'With he, she and it, add -s: she walks, he plays. Add -es after o, ch, sh, s, x: he goes, she watches.',
      'Consonant + y → -ies: study → she studies.',
      'Negative: I don’t eat breakfast. / She doesn’t eat breakfast.',
      'Question: Do you walk to school? / Does he walk to school?',
    ],
    introEs: 'El presente simple sirve para rutinas y hechos. Con he, she, it agregamos -s (o -es). Para negar usamos don’t / doesn’t, y para preguntar Do / Does + verbo sin -s.',
    questions: [
      gap('My sister ___ (wash) the dishes after dinner.', ['washes'], 'She → add -es after sh: washes.'),
      gap('I ___ (have) breakfast at eight o’clock every day.', ['have'], 'With I, no -s: have.'),
      gap('The baby ___ (cry) every night.', ['cries'], 'Consonant + y → -ies: cries.'),
      mc('Choose the correct sentence.', ['He don’t like vegetables.', 'He doesn’t like vegetables.', 'He doesn’t likes vegetables.'], 1, 'He → doesn’t + verb with no -s.'),
      mc('___ your parents work at the weekend?', ['Do', 'Does', 'Is'], 0, 'Parents = they → Do.'),
      mc('___ your brother play football?', ['Do', 'Does', 'Are'], 1, 'Your brother = he → Does.'),
      gap('My dad ___ (do) the shopping on Saturdays.', ['does'], 'Do → does with he.'),
      mc('Which sentence describes a routine?', ['I am eating a sandwich now.', 'I eat lunch at one o’clock.', 'I ate a sandwich yesterday.'], 1, 'A routine that happens every day → present simple.'),
    ],
  },
  {
    id: 'frequency',
    title: 'Adverbs of frequency',
    summary: 'always, usually, often, sometimes, rarely, never',
    unit: 'Unit 1 · My 24 Hour Clock',
    intro: [
      '100% always → usually → often → sometimes → rarely → never 0%',
      'Put the adverb BEFORE the main verb: I usually walk to school.',
      'Put the adverb AFTER be: She is always happy.',
      'How often…? asks about frequency: How often do you play sport?',
    ],
    introEs: 'Los adverbios de frecuencia van antes del verbo principal (I often read), pero después del verbo to be (He is never late).',
    questions: [
      mc('Choose the correct sentence.', ['I always am tired on Mondays.', 'I am always tired on Mondays.', 'Always I am tired on Mondays.'], 1, 'After be: am always.'),
      mc('Choose the correct sentence.', ['She brushes often her teeth.', 'She often brushes her teeth.', 'She brushes her teeth often always.'], 1, 'Before the main verb: often brushes.'),
      mc('Which word means 0%?', ['rarely', 'sometimes', 'never'], 2, 'Never = not at all.'),
      mc('Which word is closest to 100%?', ['usually', 'often', 'sometimes'], 0, 'Usually is almost always.'),
      gap('Put the adverb in: We play video games. (sometimes) → We ___ play video games.', ['sometimes'], 'Before the main verb: sometimes play.'),
      mc('___ does your sister visit your grandparents?', ['How often', 'How many', 'How much'], 0, 'How often asks about frequency.'),
      mc('Which sentence is correct?', ['He is never late for school.', 'He never is late for school.', 'He is late never for school.'], 0, 'After be: is never.'),
    ],
  },
  {
    id: 'present-continuous',
    title: 'Present simple or present continuous?',
    summary: 'I read every day / I am reading now',
    unit: 'Unit 2 & 3',
    intro: [
      'Present continuous = am / is / are + verb-ing. Use it for things happening NOW: I am reading.',
      'Present simple is for habits: I read every night.',
      'Clue words for continuous: now, right now, at the moment, Look!, Listen!',
      'Clue words for simple: every day, usually, on Mondays, never.',
      'Spelling: make → making, sit → sitting, run → running.',
    ],
    introEs: 'Presente continuo (am/is/are + -ing) para lo que pasa ahora. Presente simple para costumbres.',
    questions: [
      mc('Look! The ants ___ a bridge.', ['build', 'are building', 'builds'], 1, 'Look! → happening now: are building.'),
      mc('Ants ___ in large groups called colonies.', ['live', 'are living', 'is living'], 0, 'A fact → present simple: live.'),
      gap('Be quiet! The baby ___ (sleep).', ['is sleeping'], 'Happening now: is sleeping.'),
      gap('We ___ (have) English on Tuesdays.', ['have'], 'A routine → present simple: have.'),
      mc('Which is the correct spelling?', ['swiming', 'swimming', 'swimeing'], 1, 'Short vowel + one consonant → double it: swimming.'),
      mc('At the moment, my mum ___ dinner.', ['cooks', 'is cooking', 'cooking'], 1, 'At the moment → is cooking.'),
      mc('Which sentence is wrong?', ['I am liking chocolate.', 'I like chocolate.', 'She likes chocolate.'], 0, 'Like is a state verb: we don’t usually use it in the continuous.'),
      gap('Listen! Someone ___ (knock) at the door.', ['is knocking'], 'Listen! → happening now: is knocking.'),
    ],
  },
  {
    id: 'past-simple',
    title: 'Past simple',
    summary: 'walked, went, didn’t go, did you…?',
    unit: 'Unit 3 · Bug Muldoon',
    intro: [
      'Use the past simple for finished actions in the past: Yesterday I walked home.',
      'Regular verbs add -ed: walk → walked, plan → planned, carry → carried.',
      'Irregular verbs change: go → went, eat → ate, take → took, come → came.',
      'Negative: I didn’t see him. Question: Did you see him? (didn’t / did + base verb)',
    ],
    introEs: 'El pasado simple es para acciones terminadas. Verbos regulares: -ed. Irregulares: hay que aprenderlos. Negativo y pregunta con did + verbo base.',
    questions: [
      gap('Yesterday we ___ (play) in the garden.', ['played'], 'Regular: play → played.'),
      gap('The beetle ___ (run) under a leaf.', ['ran'], 'Irregular: run → ran.'),
      gap('Last night I ___ (find) a spider in my shoe.', ['found'], 'Irregular: find → found.'),
      gap('She ___ (try) to open the box.', ['tried'], 'Consonant + y → -ied: tried.'),
      mc('Choose the correct negative.', ['He didn’t went to school.', 'He didn’t go to school.', 'He not went to school.'], 1, 'didn’t + base verb: didn’t go.'),
      mc('___ you finish your homework?', ['Did', 'Do', 'Were'], 0, 'Past question → Did + base verb.'),
      gap('The detective ___ (see) something strange.', ['saw'], 'Irregular: see → saw.'),
      mc('Which is the correct past of stop?', ['stoped', 'stopped', 'stopt'], 1, 'Short vowel + one consonant → double it: stopped.'),
    ],
  },
  {
    id: 'past-continuous',
    title: 'Past continuous and past simple',
    summary: 'I was walking when it started to rain',
    unit: 'Unit 3 · Bug Muldoon',
    intro: [
      'Past continuous = was / were + verb-ing. It shows an action in progress in the past: At eight o’clock I was reading.',
      'Use it with the past simple when a short action interrupts a longer one: I was walking home WHEN it started to rain.',
      'WHILE goes with the longer action: While we were eating, the phone rang.',
      'I / he / she / it → was. You / we / they → were.',
    ],
    introEs: 'El pasado continuo (was/were + -ing) muestra una acción en progreso. Se combina con el pasado simple cuando algo la interrumpe.',
    questions: [
      mc('We ___ TV when the lights went out.', ['were watching', 'was watching', 'watched'], 0, 'We → were + -ing, the longer action.'),
      mc('I was reading ___ my friend called.', ['while', 'when', 'during'], 1, 'WHEN + the short action that interrupts.'),
      mc('___ the ants were working, the grasshopper was singing.', ['While', 'When', 'Then'], 0, 'WHILE + two long actions at the same time.'),
      gap('She ___ (sleep) when the alarm went off.', ['was sleeping'], 'She → was + -ing.'),
      gap('They were playing outside when a ball ___ (fall) into the pond.', ['fell'], 'The short interrupting action → past simple (fall → fell).'),
      mc('Which sentence is correct?', ['He were running to school.', 'He was running to school.', 'He was run to school.'], 1, 'He → was + -ing.'),
      mc('Which part is the LONGER action? “I was crossing the road when I saw a dog.”', ['I was crossing the road', 'I saw a dog'], 0, 'The past continuous shows the longer action.'),
    ],
  },
  {
    id: 'questions',
    title: 'Making questions',
    summary: 'Who, what, where, why… and do, does, did',
    unit: 'Units 2 & 3',
    intro: [
      'Question words: who (person), what (thing), where (place), when (time), why (reason), how (way).',
      'Present: Where do you live? / Where does she live?',
      'Past: Why did they leave? / Were you scared?',
      'With be, swap the order: She is brave. → Is she brave?',
      'Questions can be literal (the answer is in the text), inferential (you work it out from clues) or debatable (people can disagree).',
    ],
    introEs: 'Para preguntar usamos una palabra interrogativa + do/does/did + sujeto + verbo. Con to be, invertimos el orden.',
    questions: [
      mc('___ is your best friend? — Sofía.', ['Who', 'What', 'Where'], 0, 'A person → Who.'),
      mc('___ did the family hide? — In the attic.', ['When', 'Where', 'Why'], 1, 'A place → Where.'),
      mc('Choose the correct question.', ['Where you live?', 'Where do you live?', 'Where does you live?'], 1, 'You → do + base verb.'),
      mc('Choose the correct question.', ['Why did she ran away?', 'Why did she run away?', 'Why she ran away?'], 1, 'did + base verb: run.'),
      gap('Make it a question: They are ready. → ___ they ready?', ['are'], 'With be, swap: Are they ready?'),
      mc('“What colour is the book’s cover?” is a…', ['literal question', 'inferential question', 'debatable question'], 0, 'The answer is right there to see: literal.'),
      mc('“Is it ever right to break the rules to help someone?” is a…', ['literal question', 'inferential question', 'debatable question'], 2, 'People can disagree: debatable.'),
      mc('“How do you think the character feels? Use clues.” is a…', ['literal question', 'inferential question', 'debatable question'], 1, 'You work it out from clues: inferential.'),
    ],
  },
  {
    id: 'connectors',
    title: 'Connectors: compare and contrast',
    summary: 'and, also, both, but, however, whereas',
    unit: 'Unit 1 · My 24 Hour Clock',
    intro: [
      'To show things are the SAME: and, also, too, both, similarly.',
      'To show things are DIFFERENT: but, however, whereas, while, on the other hand.',
      'However starts a new sentence and has a comma: I like cats. However, my sister prefers dogs.',
      'Whereas joins two halves of one sentence: I get up early, whereas my brother gets up late.',
    ],
    introEs: 'Conectores para comparar (and, also, both) y para contrastar (but, however, whereas). However va al inicio de la oración y lleva coma.',
    questions: [
      mc('I walk to school. ___, my cousin takes the bus.', ['However', 'Also', 'Both'], 0, 'A difference, new sentence → However,'),
      mc('My mum likes tea, ___ my dad prefers coffee.', ['whereas', 'also', 'similarly'], 0, 'A difference inside one sentence → whereas.'),
      mc('___ my brother and I love football.', ['Both', 'However', 'But'], 0, 'The same for two people → Both.'),
      mc('I play the piano. My sister ___ plays the piano.', ['also', 'however', 'whereas'], 0, 'The same → also (before the main verb).'),
      mc('Where does the comma go?', ['However I was tired.', 'However, I was tired.', 'However I, was tired.'], 1, 'Comma straight after However.'),
      mc('Which connector shows the SAME?', ['but', 'similarly', 'whereas'], 1, 'Similarly = in the same way.'),
      gap('I wanted to go out, ___ it was raining. (b…)', ['but'], 'A contrast in one sentence: but.'),
    ],
  },
];

export const vocabulary = [
  {
    id: 'injustice',
    title: 'Resistance to Injustice words',
    summary: 'brutal, cruel, brave, fair, injustice, atrocious…',
    unit: 'Unit 2 · Number the Stars',
    intro: [
      'brave — not afraid to do something dangerous or difficult (bravery = the noun)',
      'cruel — happy to make others suffer',
      'brutal — very violent and cruel',
      'atrocious — extremely bad or shocking',
      'fair — treating people equally and in the right way (fairness = the noun)',
      'unfair — not treating people equally',
      'injustice — a situation where people are treated unfairly',
      'resistance — fighting back against something you think is wrong',
      'protect — keep someone safe from harm',
    ],
    introEs: 'brave = valiente · cruel = cruel · brutal = brutal · atrocious = atroz · fair = justo · unfair = injusto · injustice = injusticia · resistance = resistencia · protect = proteger',
    questions: [
      mc('Someone who is not afraid to do something dangerous is…', ['cruel', 'brave', 'unfair'], 1, 'Brave = courageous.'),
      mc('A situation where people are treated unfairly is an…', ['injustice', 'bravery', 'protection'], 0, 'Injustice.'),
      mc('Which word is the strongest?', ['bad', 'atrocious', 'unfair'], 1, 'Atrocious = extremely bad or shocking.'),
      gap('The noun from brave is b___.', ['bravery'], 'brave → bravery.'),
      gap('The noun from fair is f___.', ['fairness'], 'fair → fairness.'),
      mc('People who secretly fight against an unfair government are part of the…', ['resistance', 'injustice', 'fairness'], 0, 'Resistance = fighting back.'),
      mc('The opposite of fair is…', ['unfair', 'brave', 'brutal'], 0, 'un- + fair.'),
      mc('To keep someone safe from harm is to…', ['protect', 'resist', 'punish'], 0, 'Protect.'),
      mc('Very violent and cruel is…', ['brutal', 'fair', 'brave'], 0, 'Brutal.'),
    ],
  },
  {
    id: 'persuasion',
    title: 'Letters, pamphlets and persuasion',
    summary: 'pamphlet, persuade, call to action, formal, informal…',
    unit: 'Unit 2 · Number the Stars',
    intro: [
      'pamphlet — a small printed paper that gives information or tries to persuade',
      'persuade — make someone agree with you or do something',
      'call to action — the part of a text that tells the reader what to DO',
      'slogan — a short phrase that is easy to remember',
      'formal letter — to someone you don’t know well: Dear Sir or Madam, … Yours faithfully',
      'informal letter — to a friend or family: Hi Ana, … Love, / See you soon,',
    ],
    introEs: 'pamphlet = panfleto/folleto · persuade = persuadir · call to action = llamado a la acción · slogan = eslogan · formal / informal letter = carta formal / informal',
    questions: [
      mc('“Join us today! Stand up for your neighbours!” is a…', ['call to action', 'formal greeting', 'question'], 0, 'It tells the reader what to do.'),
      mc('A small printed paper that tries to persuade is a…', ['pamphlet', 'novel', 'diary'], 0, 'Pamphlet.'),
      mc('Which ending is right for a FORMAL letter?', ['Love,', 'Yours faithfully,', 'See ya!'], 1, 'Formal → Yours faithfully.'),
      mc('Which opening is right for an INFORMAL letter?', ['Dear Sir or Madam,', 'Hi Ana,', 'To whom it may concern,'], 1, 'Informal → Hi + name.'),
      gap('To make someone agree with you is to p___ them.', ['persuade'], 'Persuade.'),
      mc('A short phrase that is easy to remember is a…', ['slogan', 'paragraph', 'chapter'], 0, 'Slogan.'),
    ],
  },
  {
    id: 'literary',
    title: 'Literary terms',
    summary: 'anthropomorphism, personification, simile, suspense…',
    unit: 'Unit 3 · Bug Muldoon',
    intro: [
      'anthropomorphism — an animal or object that acts like a person: it talks, thinks, wears clothes, has a job',
      'personification — giving ONE human quality to something not human: the wind whispered',
      'simile — a comparison with like or as: as quiet as a mouse',
      'suspense — the feeling of waiting nervously to find out what happens',
      'tension — a feeling that something bad might happen',
      'cover, spine, blurb — the front of a book, its side edge, and the short summary on the back',
    ],
    introEs: 'anthropomorphism = un animal que actúa como persona · personification = darle una cualidad humana a algo · simile = comparación con like/as · suspense = suspenso · blurb = resumen de la contraportada',
    questions: [
      mc('A beetle who works as a detective and talks to his friends is an example of…', ['anthropomorphism', 'a simile', 'a blurb'], 0, 'The whole animal acts like a person: anthropomorphism.'),
      mc('“The old door groaned” is…', ['personification', 'anthropomorphism', 'a simile'], 0, 'One human quality (groaning) for a thing: personification.'),
      mc('“Her hands were as cold as ice” is a…', ['simile', 'metaphor', 'blurb'], 0, 'A comparison with as: simile.'),
      mc('The short summary on the back of a book is the…', ['spine', 'blurb', 'cover'], 1, 'Blurb.'),
      mc('The narrow edge of a book that you see on a shelf is the…', ['spine', 'blurb', 'chapter'], 0, 'Spine.'),
      mc('Waiting nervously to find out what happens next is…', ['suspense', 'personification', 'a simile'], 0, 'Suspense.'),
      gap('A comparison using like or as is a s___.', ['simile'], 'Simile.'),
      mc('What is the difference?', ['Personification gives one human quality; anthropomorphism makes an animal act fully like a person.', 'They are exactly the same.', 'Anthropomorphism is only about the weather.'], 0, 'One quality vs a whole character who acts human.'),
    ],
  },
  {
    id: 'insects',
    title: 'Insects and the insect world',
    summary: 'invertebrate, colony, antennae, collectivism…',
    unit: 'Unit 3 · Bug Muldoon',
    intro: [
      'invertebrate — an animal with no backbone (insects, spiders, worms, snails)',
      'insect — a small invertebrate with six legs and three body parts',
      'antennae — the two feelers on an insect’s head (one antenna)',
      'colony — a big group of ants or bees that live and work together',
      'larva — a young insect before it changes into an adult (plural: larvae)',
      'collectivism — the idea that the group is more important than the individual',
      'individualism — the idea that each person should think and choose for themselves',
    ],
    introEs: 'invertebrate = invertebrado · antennae = antenas · colony = colonia · larva = larva · collectivism = colectivismo · individualism = individualismo',
    questions: [
      mc('An animal with no backbone is an…', ['invertebrate', 'insect', 'antenna'], 0, 'Invertebrate.'),
      mc('How many legs does an insect have?', ['four', 'six', 'eight'], 1, 'Six legs (spiders have eight, so they are not insects).'),
      mc('A big group of ants that live and work together is a…', ['colony', 'larva', 'spine'], 0, 'Colony.'),
      mc('The feelers on an insect’s head are its…', ['antennae', 'wings', 'larvae'], 0, 'Antennae.'),
      mc('“Everyone must do the same job for the good of the group” is an idea of…', ['collectivism', 'individualism', 'personification'], 0, 'The group comes first: collectivism.'),
      mc('“I want to think for myself and make my own choices” is an idea of…', ['collectivism', 'individualism', 'suspense'], 1, 'The person comes first: individualism.'),
      gap('A young insect before it becomes an adult is a l___.', ['larva'], 'Larva (plural larvae).'),
      mc('Is a spider an insect?', ['Yes, it has six legs.', 'No, it has eight legs.', 'Yes, it has antennae.'], 1, 'Spiders have eight legs: they are arachnids, not insects.'),
    ],
  },
  {
    id: 'feelings',
    title: 'Feelings and kindness words',
    summary: 'confident, embarrassed, lonely, respectful…',
    unit: 'Sticks and Stones',
    intro: [
      'confident — sure of yourself',
      'embarrassed — feeling silly or ashamed in front of others',
      'lonely — sad because you are alone',
      'frustrated — annoyed because you can’t do or change something',
      'hopeful — believing something good will happen',
      'respectful — treating others politely and kindly',
      'hurtful — causing someone to feel upset',
      'insult — a rude word or comment that hurts someone',
    ],
    introEs: 'confident = seguro/a · embarrassed = avergonzado/a · lonely = solo/a, solitario/a · frustrated = frustrado/a · hopeful = esperanzado/a · respectful = respetuoso/a · hurtful = hiriente · insult = insulto',
    questions: [
      mc('You trip in front of the whole class. You feel…', ['confident', 'embarrassed', 'hopeful'], 1, 'Embarrassed = feeling silly in front of others.'),
      mc('Nobody sits with you at lunch. You might feel…', ['lonely', 'respectful', 'confident'], 0, 'Lonely = sad because you are alone.'),
      mc('A rude word that hurts someone is an…', ['insult', 'compliment', 'apology'], 0, 'Insult.'),
      mc('You try ten times and the puzzle still won’t work. You feel…', ['frustrated', 'hopeful', 'lonely'], 0, 'Frustrated.'),
      gap('Words that make someone upset are h___.', ['hurtful'], 'Hurtful = causing hurt.'),
      mc('Someone who is sure of themselves is…', ['confident', 'embarrassed', 'frustrated'], 0, 'Confident.'),
      mc('The opposite of an insult is a…', ['compliment', 'complaint', 'blurb'], 0, 'A compliment says something nice.'),
      mc('Treating others politely and kindly is being…', ['respectful', 'hurtful', 'lonely'], 0, 'Respectful.'),
    ],
  },
];
