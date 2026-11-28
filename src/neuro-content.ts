export const neuroChapters = [
  ['Form', 'The brain is designed to adapt.', 'Experiences and learning can change how networks of brain cells communicate.'],
  ['Strengthen', 'Practice can reinforce connections.', 'Repeated engagement can strengthen patterns of activity associated with a learned skill.'],
  ['Reorganise', 'Learning can reshape a network.', 'Connections can change as we learn, adapt and respond to new experiences.'],
] as const;

export const neuroLevels = [.24, .57, 1] as const;
export const clampNeuroProgress = (value: number) => Math.max(0, Math.min(1, value));
export const neuroChapterAt = (progress: number) => progress < 1 / 3 ? 0 : progress < 2 / 3 ? 1 : 2;
