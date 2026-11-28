export const regions = [
  { name: 'Frontal lobe', summary: 'Involved in planning, decision-making and voluntary movement.', color: '#F1B96C', angle: -0.55 },
  { name: 'Parietal lobe', summary: 'Helps process touch and understand where things are in space.', color: '#86BADB', angle: -0.2 },
  { name: 'Temporal lobe', summary: 'Involved in hearing, language and memory.', color: '#E59A8B', angle: 0.18 },
  { name: 'Occipital lobe', summary: 'Processes information from the eyes.', color: '#B8A0D7', angle: 0.52 },
  { name: 'Cerebellum', summary: 'Helps coordinate movement, posture and balance.', color: '#89CBB8', angle: 0.32 },
  { name: 'Brainstem', summary: 'Helps regulate vital functions such as breathing and heart rate.', color: '#DDAE79', angle: 0 },
] as const;

function surface(count: number, radius: number[], offset: number[]) {
  return Array.from({ length: count }, (_, i) => {
    const v = 1 - 2 * ((i + 0.5) / count);
    const angle = i * 2.399963;
    const ring = Math.sqrt(1 - v * v);
    const fold = 1 + 0.085 * Math.sin(i * 0.87) * Math.sin(i * 0.157);
    return [
      offset[0] + Math.cos(angle) * ring * radius[0] * fold,
      offset[1] + v * radius[1] * fold,
      offset[2] + Math.sin(angle) * ring * radius[2] * fold,
    ];
  });
}

export const brainPoints = [
  ...surface(720, [135, 78, 78], [0, -19, 0]).map(([x, y, z]) => ({
    x, y, z, region: x < -61 ? 0 : x > 72 ? 3 : y > 2 ? 2 : 1,
  })),
  ...surface(145, [43, 35, 32], [73, 52, 2]).map(([x, y, z]) => ({ x, y, z, region: 4 })),
  ...surface(80, [16, 47, 15], [20, 72, 0]).map(([x, y, z]) => ({ x, y, z, region: 5 })),
];

export function project(point: typeof brainPoints[number], angle: number) {
  const cos = Math.cos(angle), sin = Math.sin(angle);
  const z = point.x * sin + point.z * cos;
  const perspective = 360 / (428 - z);
  return { x: (point.x * cos - point.z * sin) * perspective, y: point.y * perspective, perspective };
}
