export const journeyChapters = [
  {stop:'Brain', title:'Meet your brain.', copy:'Your brain helps you think, feel, remember and move. It works with the rest of your nervous system.', start:0, at:0},
  {stop:'Attention', title:'What holds your attention?', copy:'Attention helps you focus on what matters while filtering out competing information.', start:.10, at:.16},
  {stop:'Senses', title:'Making sense of the world.', copy:'The thalamus relays many sensory signals to other brain areas, helping you process what you see, hear and feel.', start:.24, at:.32},
  {stop:'Memory', title:'How memories begin.', copy:'The hippocampus helps form new memories. The corpus callosum lets the brain’s two halves communicate.', start:.37, at:.44},
  {stop:'Signals', title:'A conversation between cells.', copy:'Neurons send electrical signals and use chemical messengers to communicate across tiny gaps called synapses.', start:.50, at:.57},
  {stop:'Learning', title:'Practice changes connections.', copy:'With experience, some connections become stronger while others change. This ability is called neuroplasticity.', start:.64, at:.70},
  {stop:'Growth', title:'Keep growing.', copy:'The brain continues to adapt throughout life. Sleep, movement, learning and social connection support everyday brain health.', start:.80, at:1},
] as const;

export function journeyChapterAt(progress:number) {
  return journeyChapters.reduce((chapter,item,index)=>progress>=item.start?index:chapter,0);
}
