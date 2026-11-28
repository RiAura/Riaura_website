export const products = [
  { name: 'RiAura Assessment', verb: 'Understand', status: 'See launch status', description: 'Explore attention, memory, reasoning and decision-making through a proprietary framework.', detail: 'assessment' },
  { name: 'RiAura Labs', verb: 'Engage', status: 'In development', description: 'Handcrafted games and cognitive workouts that feel like play, rather than exams.', detail: 'labs' },
  { name: 'RiAura View', verb: 'Observe', status: 'Wearable concept · In development', description: 'A wearable device to measure cognitive abilities like attention. It is designed for everyday use in work and leisure activities.', detail: 'lens' },
  { name: 'RiAura Gym', verb: 'Integrate', status: '18+ · In development', description: 'Movement, coordination and cognitive engagement in one interactive gym environment.', detail: 'gym' },
] as const;

export const stages = [
  ['3–6', 'Early Childhood', 'Discovering, exploring, learning', 'Memory games, attention activities, pattern recognition, sensory engagement and parent-guided play.'],
  ['6–9', 'Childhood', 'Building the foundations of learning', 'Attention, memory, logical reasoning, sequencing and interactive games.'],
  ['9–12', 'Pre-Adolescence', 'Encouraging independent thinking', 'Working memory, reasoning, planning, cognitive flexibility and problem-solving.'],
  ['12–18', 'Adolescence', 'Developing awareness, focus and decision-making', 'Attention, reasoning, memory, inhibitory control and problem-solving.'],
  ['18–30', 'Young Adulthood', 'Understanding and strengthening cognitive engagement', 'Working memory, complex reasoning, decision-making, flexibility and physical-cognitive coordination.'],
  ['30–45', 'Adulthood', 'Making development part of everyday life', 'Attention, memory, planning, problem-solving, sleep awareness and physical activity.'],
  ['45–60', 'Mature Adulthood', 'Staying engaged, exploring new possibilities', 'Cognitive engagement, memory activities, reasoning, movement and coordination.'],
  ['60+', 'Older Adulthood', 'Lifelong learning has no age limit', 'Memory activities, reasoning, balance-oriented activity, coordination and social participation.'],
] as const;

export const journey = [
  ['Get started', 'Choose your age group and pathway.'],
  ['Complete the assessment', 'Short, structured, engaging tasks.'],
  ['Understand your results', 'A clear Cognitive Passport for the dimensions measured.'],
  ['Keep developing', 'Matched activities in RiAura Labs and beyond.'],
];

export const science = [
  ['The brain adapts', 'The brain reorganises in response to experience and learning throughout life.'],
  ['Sleep supports learning', 'Sleep helps form and maintain the neural pathways behind learning and memory.'],
  ['Movement matters', 'Physical activity supports brain health in children and adults, according to WHO.'],
];

export const audiences = [
  ['Families', 'Understand your child’s development with age-appropriate activities.', 'families'],
  ['Schools', 'Bring structured cognitive engagement to your students.', 'schools'],
  ['Workplaces', 'Support learning and development across your team.', 'workplaces'],
] as const;
