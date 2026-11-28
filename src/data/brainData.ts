import { BrainStructure } from '../types/brain';

export const BRAIN_STRUCTURES: BrainStructure[] = [
  // Major Cortical Regions & Lobes
  {
    id: 'frontal-lobe',
    title: 'Frontal Lobe',
    subtitle: 'Executive Center & Motor Control',
    category: 'lobe',
    isCortical: true,
    alphaMapLeft: 'left_frontal_lobe.jpg',
    alphaMapRight: 'right_frontal_lobe.jpg',
    center: [0, 1.2, 4.5],
    cameraPosition: [4, 4, 16],
    zoomDistance: 18,
    description: 'The frontal lobe is the largest lobe of the cerebral cortex, responsible for personality, decision making, motor control, and higher-order executive functions. It synthesizes environmental cues, memories, and emotions to steer deliberate human behavior.',
    primaryFunctions: [
      'Executive function & planning',
      'Voluntary motor control (primary motor cortex)',
      'Speech production (Broca\'s area)',
      'Working memory and sustained attention',
      'Personality expression and social conduct'
    ],
    location: 'Anterior cranial fossa, situated behind the forehead anterior to the central sulcus.',
    relatedStructures: ['Prefrontal Cortex', 'Motor Cortex', 'Broca\'s Area', 'Basal Ganglia', 'Thalamus'],
    cognitiveProcesses: ['Decision-Making', 'Impulse Inhibition', 'Strategic Reasoning', 'Creative Problem Solving'],
    clinicalRelevance: 'Lesions or dysregulation are linked to ADHD, frontotemporal dementia, personality shifts, and executive dysfunction.'
  },
  {
    id: 'parietal-lobe',
    title: 'Parietal Lobe',
    subtitle: 'Somatosensory & Spatial Integration',
    category: 'lobe',
    isCortical: true,
    alphaMapLeft: 'left_parietal_lobe.jpg',
    alphaMapRight: 'right_parietal_lobe.jpg',
    center: [0, 3.8, -1.5],
    cameraPosition: [6, 12, 14],
    zoomDistance: 19,
    description: 'The parietal lobe integrates multisensory streams into a coherent mental model of spatial awareness, touch, body position (proprioception), and mathematical reasoning. It reconciles touch receptors with visual fields to calibrate physical movement.',
    primaryFunctions: [
      'Somatosensory processing (touch, temperature, nociception)',
      'Proprioception and spatial orientation',
      'Visuospatial coordinate transformation',
      'Mathematical processing & symbolic reasoning'
    ],
    location: 'Superior parietal bone area, bounded anteriorly by the central sulcus and posteriorly by the parieto-occipital sulcus.',
    relatedStructures: ['Somatosensory Cortex', 'Superior Parietal Lobule', 'Occipital Lobe', 'Thalamus'],
    cognitiveProcesses: ['Spatial Navigation', 'Body Schema Awareness', 'Tactile Discrimination', 'Calculation'],
    clinicalRelevance: 'Unilateral lesions may cause hemispatial neglect, Gerstmann syndrome, or tactile agnosia.'
  },
  {
    id: 'temporal-lobe',
    title: 'Temporal Lobe',
    subtitle: 'Auditory Perception, Language & Memory Consolidation',
    category: 'lobe',
    isCortical: true,
    alphaMapLeft: 'left_temporal_lobe.jpg',
    alphaMapRight: 'right_temporal_lobe.jpg',
    center: [4.5, -1.8, 1.2],
    cameraPosition: [16, 2, 8],
    zoomDistance: 18,
    description: 'The temporal lobe houses auditory processing, language comprehension, and long-term memory formation via the limbic system. It contains Wernicke\'s area for decoding language semantics and bridges perceptual processing with the hippocampus.',
    primaryFunctions: [
      'Auditory perception and pitch discrimination',
      'Language comprehension (Wernicke\'s area)',
      'High-level visual object and facial recognition (FFA)',
      'Emotional and episodic memory consolidation'
    ],
    location: 'Inferior to the lateral (Sylvian) fissure on both cerebral hemispheres.',
    relatedStructures: ['Primary Auditory Cortex', 'Hippocampus', 'Amygdala', 'Wernicke\'s Area'],
    cognitiveProcesses: ['Semantic Comprehension', 'Acoustic Processing', 'Facial Recognition', 'Memory Recall'],
    clinicalRelevance: 'Temporal lobe epilepsy, Wernicke\'s receptive aphasia, and early-stage Alzheimer\'s pathology.'
  },
  {
    id: 'occipital-lobe',
    title: 'Occipital Lobe',
    subtitle: 'Primary Visual Processing & Image Decoding',
    category: 'lobe',
    isCortical: true,
    alphaMapLeft: 'left_occipital_lobe.jpg',
    alphaMapRight: 'right_occipital_lobe.jpg',
    center: [0, 0.5, -6.5],
    cameraPosition: [0, 3, -18],
    zoomDistance: 18,
    description: 'The occipital lobe decodes visual information transmitted from the retina via the optic radiation and lateral geniculate nucleus. It organizes visual signals into retinotopic representations of edges, orientations, color, depth, and spatial motion.',
    primaryFunctions: [
      'Primary visual perception (V1 / striate cortex)',
      'Edge, orientation, and spatial frequency detection',
      'Color perception and luminance processing',
      'Dorsal ("where") and ventral ("what") pathway routing'
    ],
    location: 'Posterior cranial fossa, positioned beneath the occipital bone posterior to the parieto-occipital notch.',
    relatedStructures: ['Primary Visual Cortex', 'Optic Nerve', 'Thalamus (LGN)', 'Superior Colliculus'],
    cognitiveProcesses: ['Visual Perception', 'Motion Discrimination', 'Pattern Recognition'],
    clinicalRelevance: 'Cortical blindness, visual agnosia, prosopagnosia, and visual field scotomas.'
  },

  // Cerebrum & Hemispheres
  {
    id: 'Brain-cerebral_hemisphere-left',
    title: 'Left Cerebral Hemisphere',
    subtitle: 'Analytical, Sequential & Linguistic Processing',
    category: 'cerebrum',
    meshId: 'Brain-cerebral_hemisphere-left',
    center: [4.0, 0.0, 0.0],
    cameraPosition: [16, 4, 10],
    zoomDistance: 22,
    description: 'The left cerebral hemisphere orchestrates analytical reasoning, sequential logic, language production (Broca\'s area), and comprehension (Wernicke\'s area) for right-handed individuals. It receives sensory inputs and drives motor commands for the right side of the body.',
    primaryFunctions: [
      'Language production and syntactic comprehension',
      'Linear logical and mathematical deduction',
      'Motor and somatosensory innervation of contralateral body',
      'Detailed focal feature extraction'
    ],
    location: 'Left supratentorial cavity of the cranium.',
    relatedStructures: ['Right Cerebral Hemisphere', 'Corpus Callosum', 'Thalamus', 'Basal Ganglia'],
    cognitiveProcesses: ['Grammar', 'Logic', 'Analytical Thinking', 'Contralateral Dexterity'],
    clinicalRelevance: 'Aphasias, right-sided hemiplegia, apraxia following middle cerebral artery (MCA) infarction.'
  },
  {
    id: 'Brain-cerebral_hemisphere-right',
    title: 'Right Cerebral Hemisphere',
    subtitle: 'Holistic, Spatial & Affective Processing',
    category: 'cerebrum',
    meshId: 'Brain-cerebral_hemisphere-right',
    center: [-4.0, 0.0, 0.0],
    cameraPosition: [-16, 4, 10],
    zoomDistance: 22,
    description: 'The right cerebral hemisphere specializes in holistic spatial orientation, visual imagery, emotional prosody, non-verbal intuition, and global scene perception. It innervates and receives somatosensory feedback from the left side of the body.',
    primaryFunctions: [
      'Visuospatial processing and spatial transformation',
      'Emotional intonation, prosody, and facial affect',
      'Global scene synthesis and contextual nuance',
      'Motor and somatosensory innervation of contralateral body'
    ],
    location: 'Right supratentorial cavity of the cranium.',
    relatedStructures: ['Left Cerebral Hemisphere', 'Corpus Callosum', 'Thalamus', 'Amygdala'],
    cognitiveProcesses: ['Spatial Intuition', 'Affective Resonance', 'Holistic Perception', 'Metaphor Comprehension'],
    clinicalRelevance: 'Hemispatial neglect, amusia, aprosodia, left-sided hemiparesis.'
  },

  // Cerebellum
  {
    id: 'Brain-cerebellum',
    title: 'Cerebellum',
    subtitle: 'Motor Coordination, Precision & Procedural Learning',
    category: 'cerebellum',
    meshId: 'Brain-cerebellum',
    center: [0, -3.8, -5.2],
    cameraPosition: [0, -4, -16],
    zoomDistance: 16,
    description: 'Known as the "little brain," the cerebellum contains over 70 billion neurons—more than half the neurons in the entire human brain. It computes real-time predictive motor error correction, ensures fluid physical fluidity, and calibrates procedural reflexes.',
    primaryFunctions: [
      'Real-time motor coordination and error-correction',
      'Balance, posture, and vestibulospinal reflexes',
      'Procedural and muscle memory consolidation',
      'Motor timing and rhythm prediction'
    ],
    location: 'Infratentorial region of the posterior cranial fossa, dorsal to the pons and medulla oblongata.',
    relatedStructures: ['Pons', 'Medulla Oblongata', 'Motor Cortex', 'Spinal Cord'],
    cognitiveProcesses: ['Procedural Mastery', 'Physical Equilibrium', 'Motor Precision', 'Cognitive Timing'],
    clinicalRelevance: 'Cerebellar ataxia, dysmetria, intention tremor, Romberg\'s sign impairment.'
  },

  // Brainstem Substructures
  {
    id: 'Brain-brain_stem-midbrain',
    title: 'Midbrain (Mesencephalon)',
    subtitle: 'Conduit, Dopamine Origin & Sensory Reflex Hub',
    category: 'brainstem',
    meshId: 'Brain-brain_stem-midbrain',
    center: [0, -1.8, -0.5],
    cameraPosition: [7, -1, 10],
    zoomDistance: 13,
    description: 'The midbrain forms the uppermost segment of the brainstem. It houses the substantia nigra (which produces dopamine for motor initiation), the red nucleus, and the superior and inferior colliculi for involuntary visual and auditory orienting reflexes.',
    primaryFunctions: [
      'Dopamine synthesis for motor control (Substantia Nigra)',
      'Visual tracking reflexes (Superior Colliculus)',
      'Auditory sound location reflexes (Inferior Colliculus)',
      'Ascending sensory and descending motor fiber conduction'
    ],
    location: 'Connecting the diencephalon above to the pons below.',
    relatedStructures: ['Substantia Nigra', 'Pons', 'Thalamus', 'Basal Ganglia'],
    cognitiveProcesses: ['Sensory Alerting', 'Orienting Reflexes', 'Motor Priming'],
    clinicalRelevance: 'Loss of dopaminergic neurons in substantia nigra triggers Parkinson\'s disease.'
  },
  {
    id: 'Brain-brain_stem-pons',
    title: 'Pons',
    subtitle: 'Neural Relay & Sleep-Wake Rhythm Engine',
    category: 'brainstem',
    meshId: 'Brain-brain_stem-pons',
    center: [0, -3.2, 0.4],
    cameraPosition: [6, -3, 8],
    zoomDistance: 12,
    description: 'The pons serves as the primary bridge between the cerebral cortex and cerebellum via the middle cerebellar peduncles. It contains the locus coeruleus, modulating norepinephrine release for arousal, REM sleep cycling, and autonomic breathing rate.',
    primaryFunctions: [
      'Corticopontocerebellar transmission',
      'Regulation of REM sleep cycles and sleep-state paralysis',
      'Respiratory pneumotaxic and apneustic centers',
      'Origin of cranial nerves V, VI, VII, VIII'
    ],
    location: 'Middle brainstem, between the midbrain superiorly and the medulla inferiorly.',
    relatedStructures: ['Cerebellum', 'Medulla Oblongata', 'Midbrain', 'Reticular Formation'],
    cognitiveProcesses: ['Vigilance', 'REM Dreaming', 'Autonomic Arousal'],
    clinicalRelevance: 'Locked-in syndrome following pontine artery stroke or central pontine myelinolysis.'
  },
  {
    id: 'Brain-brain_stem-medulla_oblongata',
    title: 'Medulla Oblongata',
    subtitle: 'Autonomic Life-Sustaining Autoregulation',
    category: 'brainstem',
    meshId: 'Brain-brain_stem-medulla_oblongata',
    center: [0, -5.2, -0.6],
    cameraPosition: [5, -5, 8],
    zoomDistance: 12,
    description: 'The medulla oblongata controls the involuntary survival centers necessary for human life. It regulates heart rate, blood vessel diameter, respiration rhythm via the pre-Bötzinger complex, and autonomic defensive reflexes such as coughing, swallowing, and vomiting.',
    primaryFunctions: [
      'Cardiac rhythm regulation & baroreflex blood pressure control',
      'Involuntary respiratory rhythm generation (Pre-Bötzinger complex)',
      'Protective reflexes: swallowing, coughing, vomiting, sneezing',
      'Decussation of the corticospinal motor pyramids'
    ],
    location: 'Lowest subdivision of the brainstem, transitioning into the spinal cord at the foramen magnum.',
    relatedStructures: ['Pons', 'Spinal Cord', 'Vagus Nerve', 'Pre-Bötzinger Complex'],
    cognitiveProcesses: ['Autonomic Homeostasis', 'Survival Reflexes', 'Visceral Sensory Relays'],
    clinicalRelevance: 'Compression from tonsillar herniation is fatal; Wallenberg lateral medullary syndrome.'
  },

  // Limbic System & Diencephalon
  {
    id: 'Brain-limbic_system-amygdala',
    title: 'Amygdala',
    subtitle: 'Emotional Valence, Threat Detection & Fear Conditioning',
    category: 'limbic',
    meshId: 'Brain-limbic_system-amygdala',
    center: [0, -2.1, 1.8],
    cameraPosition: [5, -1, 7],
    zoomDistance: 10,
    description: 'An almond-shaped nucleus embedded in the temporal lobe, the amygdala assigns emotional significance to sensory experiences. It orchestrates fear conditioning, autonomic fight-or-flight triggers, and works in tandem with the hippocampus to encode vivid emotional memories.',
    primaryFunctions: [
      'Valence assignment: fear, threat, reward, and social salience',
      'Autonomic fight-or-flight signaling via the hypothalamus',
      'Strengthening of emotional memory consolidation (LTP)',
      'Non-verbal threat and aggressive response regulation'
    ],
    location: 'Anterior portion of the medial temporal lobe, rostral to the hippocampus.',
    relatedStructures: ['Hippocampus', 'Hypothalamus', 'Prefrontal Cortex', 'Cingulate Gyrus'],
    cognitiveProcesses: ['Fear Conditioning', 'Emotional Salience', 'Threat Vigilance', 'Affective Memory'],
    clinicalRelevance: 'Klüver-Bucy syndrome (hyperorality, loss of fear), PTSD, and anxiety disorders.'
  },
  {
    id: 'Brain-limbic_system-hippocampus-hippocampus',
    title: 'Hippocampus',
    subtitle: 'Episodic Memory Creation & Cognitive Spatial Mapping',
    category: 'limbic',
    meshId: 'Brain-limbic_system-hippocampus-hippocampus',
    center: [0, -1.8, 0.4],
    cameraPosition: [6, 0, 7],
    zoomDistance: 11,
    description: 'Resembling a seahorse, the hippocampus is the epicenter of explicit, declarative long-term memory formation. Utilizing place cells, it creates mental cognitive maps of physical spaces and coordinates memory replay to the cortex during sleep.',
    primaryFunctions: [
      'Consolidation of short-term memories into neocortical long-term storage',
      'Spatial navigation and internal cognitive mapping (Place cells)',
      'Pattern separation and pattern completion',
      'Lifelong adult neurogenesis (Dentate Gyrus)'
    ],
    location: 'Medial temporal lobe, forming the floor of the inferior horn of the lateral ventricle.',
    relatedStructures: ['Dentate Gyrus', 'Entorhinal Cortex', 'Subiculum', 'Fornix', 'Amygdala'],
    cognitiveProcesses: ['Episodic Memory', 'Spatial Navigation', 'Declarative Recall', 'Mental Simulation'],
    clinicalRelevance: 'Severe anterograde amnesia (as in patient H.M.) and hallmark neurodegeneration in Alzheimer\'s disease.'
  },
  {
    id: 'Brain-thalamus',
    title: 'Thalamus',
    subtitle: 'Sensory Grand Central Station & Cortical Gating',
    category: 'limbic',
    meshId: 'Brain-thalamus',
    center: [0, -0.5, 0.1],
    cameraPosition: [5, 2, 7],
    zoomDistance: 10,
    description: 'The thalamus is the primary relay station of the central nervous system. Virtually all sensory inputs (except olfaction) must synapse in thalamic nuclei before reaching the cerebral cortex, where reciprocal corticothalamic loops filter consciousness and attention.',
    primaryFunctions: [
      'Relay and filtering of all sensory modalities except olfaction',
      'Cortico-subcortical loop integration with basal ganglia and cerebellum',
      'Gating of attention, conscious awareness, and sleep spindles',
      'Synchronization of neocortical electrical rhythms'
    ],
    location: 'Dorsal diencephalon, situated centrally atop the brainstem and flanking the third ventricle.',
    relatedStructures: ['Cerebral Cortex', 'Hypothalamus', 'Basal Ganglia', 'Reticular Nucleus'],
    cognitiveProcesses: ['Selective Attention', 'Sensory Gating', 'Conscious Perception', 'Arousal'],
    clinicalRelevance: 'Thalamic pain syndrome (Dejerine-Roussy), disorders of consciousness, fatal familial insomnia.'
  },
  {
    id: 'Brain-limbic_system-hypothalamus',
    title: 'Hypothalamus',
    subtitle: 'Homeostatic Master Regulator & Neuroendocrine Bridge',
    category: 'limbic',
    meshId: 'Brain-limbic_system-hypothalamus',
    center: [0, -2.4, 1.4],
    cameraPosition: [4, -1, 6],
    zoomDistance: 9,
    description: 'The hypothalamus bridges the nervous system to the endocrine system via the pituitary gland. It regulates circadian rhythms, body temperature, thirst, hunger, sexual behavior, and autonomic stress responses through neurohormone secretion.',
    primaryFunctions: [
      'Master control of the endocrine system through pituitary signaling',
      'Thermoregulation, thirst (osmoregulation), and energy balance (hunger/satiety)',
      'Circadian rhythm pacemaker (Suprachiasmatic Nucleus)',
      'Autonomic sympathetic and parasympathetic regulation'
    ],
    location: 'Ventral diencephalon, directly inferior to the thalamus and forming the floor of the third ventricle.',
    relatedStructures: ['Pituitary Gland', 'Thalamus', 'Amygdala', 'Brainstem Autonomic Nuclei'],
    cognitiveProcesses: ['Homeostatic Equilibrium', 'Drive States', 'Circadian Pacing', 'Stress Response'],
    clinicalRelevance: 'Hypopituitarism, central diabetes insipidus, narcolepsy, hypothalamic amenorrhea.'
  },
  {
    id: 'Brain-basal_ganglia-caudate_nucleus',
    title: 'Caudate Nucleus',
    subtitle: 'Goal-Directed Planning & Habitual Action Selection',
    category: 'basal_ganglia',
    meshId: 'Brain-basal_ganglia-caudate_nucleus',
    center: [0, 0.4, 0.2],
    cameraPosition: [6, 3, 7],
    zoomDistance: 11,
    description: 'The caudate nucleus forms the dorsal striatum alongside the putamen. It processes higher-order motor planning, goal-directed motivation, reward reinforcement, and works to suppress unnecessary movements while executing intentional actions.',
    primaryFunctions: [
      'Execution of learned motor sequences and habitual routines',
      'Reward-based reinforcement learning and associative learning',
      'Cognitive inhibition and goal-directed decision evaluation',
      'Integration of frontal cortical inputs'
    ],
    location: 'Deep within the cerebral hemispheres, curving along the lateral ventricles.',
    relatedStructures: ['Putamen', 'Globus Pallidus', 'Substantia Nigra', 'Prefrontal Cortex'],
    cognitiveProcesses: ['Goal-Directed Action', 'Habit Selection', 'Executive Flexibility'],
    clinicalRelevance: 'Huntington\'s disease (degeneration of caudate neurons), OCD, Tourette\'s syndrome.'
  },
  {
    id: 'Brain-ventricles',
    title: 'Ventricular System',
    subtitle: 'Cerebrospinal Fluid Dynamics & Brain Buoyancy',
    category: 'ventricles',
    meshId: 'Brain-ventricles',
    center: [0, 0.2, 0.0],
    cameraPosition: [6, 3, 8],
    zoomDistance: 12,
    description: 'A connected system of fluid-filled cavities containing the choroid plexus, which secretes ~500 ml of cerebrospinal fluid (CSF) daily. CSF cushions the brain from mechanical shock, provides metabolic waste clearance (glymphatic system), and maintains neutral buoyancy.',
    primaryFunctions: [
      'CSF production (~500 mL/day via choroid plexus) and mechanical shock cushioning',
      'Reduction of brain effective weight from 1,400g to ~50g via fluid buoyancy',
      'Metabolic waste clearance through the glymphatic system',
      'Endocrine and signaling molecule transport'
    ],
    location: 'Central core of the brain: Lateral ventricles, Third ventricle, Cerebral aqueduct, and Fourth ventricle.',
    relatedStructures: ['Choroid Plexus', 'Subarachnoid Space', 'Ependymal Lining', 'Brainstem'],
    cognitiveProcesses: ['Glymphatic Cleansing', 'Biochemical Homeostasis', 'Intracranial Compliance'],
    clinicalRelevance: 'Hydrocephalus (obstructive or communicating), normal pressure hydrocephalus (NPH), meningitis.'
  },
  {
    id: 'Brain-corpus_callosum',
    title: 'Corpus Callosum',
    subtitle: 'Interhemispheric Superhighway & Axonal Bridge',
    category: 'cerebrum',
    meshId: 'Brain-corpus_callosum',
    center: [0, 1.4, 0.1],
    cameraPosition: [6, 4, 7],
    zoomDistance: 11,
    description: 'The largest white matter structure in the human brain, containing over 200 million myelinated axons. It enables high-speed interhemispheric communication, allowing the left and right cerebral hemispheres to share sensory, motor, and cognitive information synchronously.',
    primaryFunctions: [
      'High-speed interhemispheric communication via ~200 million axonal fibers',
      'Bilateral sensory and motor coordination',
      'Integration of lateralized cognitive faculties into a unified conscious experience',
      'Structural connection of frontal, parietal, and occipital lobes across midline'
    ],
    location: 'Deep inside the longitudinal fissure, beneath the cingulate cortex.',
    relatedStructures: ['Left Cerebral Hemisphere', 'Right Cerebral Hemisphere', 'Cingulate Gyrus'],
    cognitiveProcesses: ['Interhemispheric Synthesis', 'Bilateral Sensorimotor Coordination', 'Unified Consciousness'],
    clinicalRelevance: 'Split-brain syndrome (following corpus callosotomy), agenesis of the corpus callosum (ACC).'
  }
];

export const VIEW_PRESETS = [
  { id: 'default', label: 'Default 3D', position: [-16, 5, 20] as [number, number, number], target: [0, 0, 0] as [number, number, number] },
  { id: 'lateral', label: 'Lateral View', position: [-26, 0, 0] as [number, number, number], target: [0, 0, 0] as [number, number, number] },
  { id: 'anterior', label: 'Frontal View', position: [0, 0, 26] as [number, number, number], target: [0, 0, 0] as [number, number, number] },
  { id: 'superior', label: 'Superior (Top)', position: [0, 26, 0.1] as [number, number, number], target: [0, 0, 0] as [number, number, number] },
  { id: 'inferior', label: 'Inferior (Base)', position: [0, -26, 0.1] as [number, number, number], target: [0, 0, 0] as [number, number, number] },
  { id: 'posterior', label: 'Posterior View', position: [0, 0, -26] as [number, number, number], target: [0, 0, 0] as [number, number, number] },
];
