

Bapp.Config = {

	defaultLoadSettings: {
		version: 'full', // full, limited, snapshot
		focus: 'Brain',
		textures: null, // high, low
		widthLimit: 760,
		labels: true,
		intro: false
	},

	// ASSETS
	paths: {
		assetRoot: '',
        models: 'scripts/brainfacts2/3DBrain/models/',
		shaders: 'shaders/',
		textures: 'images/textures/',
	},

	UI: {

		parentContainer: {
			className: 'ui-parent'
		},

		header: {
			enabled: true,
			className: 'ui-header',
			menu: {
				enabled: true,
				id: 'ui-navlist',
				menuList: ['button_annotate', 'button_zoom', 'button_snapshot', 'button_reset', 'button_fullscreen'],
				menuList2: ['button_annotate_2', 'button_zoom_2', 'button_snapshot_2', 'button_reset_2', 'button_fullscreen_2'],
				titleList: ['Annotate', 'Zoom', 'Take a Snapshot', 'Reset', 'Full Screen']
			}
		},
		search: {
			enabled: true,
			containerClass: 'search-container',
			select: {
				placeholder: 'Choose a Structure',
				className: 'chosen-select',
				id: 'search-select-container',
				blank: ''
			}
		},
		annotateMode: {
			enabled: true,
			className: 'ui-annotateMode',
			innerHTML: '<span>Annotate Mode</span>',
			pointer: {
				height: 1, radius: 0.25, segments: 4, color: 0xdd0000, scale: 0.02,
				ring: {inner: 0.1, outer: 0.2, segments: 18}
			},
			editPanel: {
				id: 'annotate-edit',
				className: 'ui-corner-all',
				title: {id: 'textinput-title'},
				annotation: {id: 'textarea-annotation'}
			},
			annotationPanel: {
				id: 'annotation-panel',
				className: 'ui-content'
			}
		},
		screenshot: {
			enabled: true,
			quality: 1.0,
			id: 'screenshot-share',
			className: 'ui-content',
			title: {
				text: 'Save Screenshot'
			},
			container:{id:'screenshot-container'},
			copy: {
				id:'screenshot-copy',
				text: 'Copyright © Society for Neuroscience (2017).  Users may copy images and text, but must provide attribution to the Society for Neuroscience if an image and/or text is transmitted to another party, or if an image and/or text is used or cited in User’s work.'
			},
			button: {
				id: 'ss-download',
				className: 'ui-btn ui-shadow ui-btn-inline ui-btn-a',
				text: {
					desktop: 'Download Image',
					mobile: 'Tap and hold over image to Save Image to your device.'
				}
			}
		},
		footer: {
			enabled: true,
			className: 'ui-footer',
			slider: {
				enabled: true,
				containerClass: 'iso-slider-container ui-field-contain',
				id: 'isolate-slider-1',
				label: {
					id: 'isolate-slider-label',
					text: 'Structure Isolation:'
				}
			}
		},
		hoverText: {
			enabled: true,
			className: 'hoverText-overlay'
		},
		leader: {
			header: {
				id: 'leaderHeader'
			},
			details: {
				id: 'details-text'
			}
		},
		infoPanel: {
			id: 'infoPanel-container',
			className: 'ui-corner-all infoPanel-closed',
			// button: {className: 'ui-link ui-btn-a icon-force-png icon-arrow-up ui-btn-icon-notext ui-corner-all'},
			button: {className: 'ui-link ui-btn-a icon-force-png icon-arrow-up ui-btn-icon-notext ui-corner-all'},
			title: {className: 'ui-corner-all'}
		},
		intro:{
			enabled: true,
			id: 'intro-container',
			className: 'ui-content',
			text: {type: 'h1'},
			image: {
				src: 'images/darrow_cursor.png',
				className: 'popphoto'
			},
			button: {
				className: 'ui-btn ui-shadow ui-btn-inline ui-btn-a'
			}

		}


	},

	stats: false,

	intro: {
		slides: [
			{
				text: 'Welcome to the brain!',
				position: { nopanel: {top:40}, panel:{top:40} },// ui percent
				button: {text: 'See how it works', click: {func: 'updateIntroSlide', args: [2]}},
				command: false,
				duration: false
			},
			{
				// text: 'Scroll anywhere on screen to move the brain.',
				text: 'Touch or click anywhere on the screen to move the brain.',
				position: { nopanel: {top:70}, panel:{top:70} },
				button: {text: 'Skip Intro', click: {func: 'closeIntroPopup'}},
				arrow: {// screen percentage and degrees
					translate: {x: 50, y: -200},
					rotate: {x: 0, z: -10},
					size: 6
				},
				command: {func: 'scrollCamera', args: [2]},
				duration: 6000
				// duration: false
			},
			{
				text: 'Tap or click directly on the brain to identify the structure…',
				position: { nopanel: {top:75}, panel:{top:75} },
				button: {text: 'Skip Intro', click: {func: 'closeIntroPopup'}},
				// arrow: {
				// 	translate: {x: 73, y: -90},
				// 	rotate: {x: 30, z: 170},
				// 	size: 30
				// },
				command: {func: 'focusOn', args: ['Brain-brain_stem-medulla_oblongata']},
				duration: 6000
				// duration: false
			},
			{
				text: '…or search and choose a structure from the list.',
				position: { nopanel: {top:70}, panel:{top:75} },
				button: {text: 'Skip Intro', click: {func: 'closeIntroPopup'}},
				// arrow: {
				// 	translate: {x: -70, y: -100},
				// 	rotate: {x: 180, z: 85},
				// 	scale: 1.15,
				// 	right: '30vw',
				// 	size: 39
				// },
				command: {func: 'structureSearch', args: ['Brain-cerebral_hemisphere-right']},
				duration: 6500
			},
			{
				text: 'Learn about each structure.',
				position: { nopanel: {top:70}, panel:{top:20} },
				button: {text: 'Skip Intro', click: {func: 'closeIntroPopup'}},
				// arrow: {
				// 	hideWithPanel: true,
				// 	translate: {x: 0, y: -110},
				// 	rotate: {x: 180, z: 5},
				// 	left: '27vw',
				// 	size: 32
				// },
				command: {func: 'focusOn', args: ['Brain-limbic_system-amygdala']},
				duration: 6500
			},
			{
				text: 'Use the slider bar to isolate structures…',
				position: { nopanel: {top:35}, panel:{top:65} },
				button: {text: 'Skip Intro', click: {func: 'closeIntroPopup'}},
				// arrow: {
				// 	translate: {x: 0, y: 90},
				// 	rotate: {x: 0, z: 70},
				// 	size: 35
				// },
				command: {func: 'demoIsolate', args: [100, 2.5, true]},
				duration: 6000
				// duration: false
			},
			{
				text: '…but keep a structure within its group.',
				position: { nopanel: {top:35}, panel:{top:75} },
				button: {text: 'Skip Intro', click: {func: 'closeIntroPopup'}},
				command: {func: 'demoIsolate', args: [0, 2, false]},
				duration: 5500
			},
			{
				text: 'Annotate, zoom, take a snapshot and share, reset the brain’s position, or view the brain full screen.',
				position: { nopanel: {top:50}, panel:{top:60} },
				button: {text: 'Skip Intro', click: {func: 'closeIntroPopup'}},
				// arrow: {
				// 	translate: {x: 10, y: -110},
				// 	rotate: {x: 180, z: 70},
				// 	size: 28,
				// 	left: '48vw'
				// },
				command: {func: 'demoButtons', args: [1.6, 1.6, 1.6, 1.6, 1.6]},
				duration: 9000
				// duration: false
			},
			{
				text: 'It’s Your Turn.  Explore the Brain!',
				button: {text: 'Get started', click: {func: 'closeIntroPopup'}},
				command: false,
				duration: false
			}


		]

	},


	defaults: {
		text: {
			fontsize: 22,
			fontface: "SangBleuRegular",
			textColor: {r:222, g:175, b:128, a:1.0},
			borderColor: {r:0, g:0, b:255, a:1.0},
			borderThickness:4,
			fillColor: {r:255, g:255, b:255, a:1.0},
			radius:0,
			vAlign:"top",
			hAlign:"center",
			canvasWidth: 512,
			canvasHeight: 256,
			scale: {x: 600, y: 300, z: 1}
		},

		leaders: {
			header: {
				text: "Brain Section",
				enter: { opacity: 1, duration: 300, delay: 500 },
				exit: { opacity: 0, duration: 150 }
			},
			details: {
				text: "<p>140 words - Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.</p>" +
				"<p>Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium, totam rem aperiam, eaque ipsa quae ab illo inventore veritatis et quasi architecto beatae vitae dicta sunt explicabo. Nemo enim ipsam voluptatem quia voluptas sit aspernatur aut odit aut fugit, sed quia consequuntur magni dolores eos qui ratione voluptatem sequi nesciunt.</p>" +
				"<p>Neque porro quisquam est, qui dolorem ipsum quia dolor sit amet, consectetur, adipisci velit, sed quia non numquam eius modi tempora incidunt ut labore et dolore magnam aliquam quaerat voluptatem. Ut enim ad minima veniam, quis nostrum exercitationem ullam corporis suscipit laboriosam, nisi ut aliquid ex ea commodi consequatur?</p>",
				enter: { opacity: 1, duration: 800, delay: 500 },
				exit: { opacity: 0, duration: 300 }
			},
			lines: {
				enter: { opacity: 1, duration: 300, delay: 300 },
				exit: { opacity: 0, duration: 200 },
				vertices: {
					// centerOffset: {x: 0, y: 0, z: 0},
					pointA: { large: {x: 0.3, y: 0.7}, small: {x: 0.9, y: 0.7} },
					pointB: { large: {x: 0.85, y: 0.7}, small: {x: -0.9, y: 0.7} }
				},
				colors: [
					{r: 0.6, g: 0.4, b: 0.2},
					{r: 0.6, g: 0.4, b: 0.2},
					{r: 0.85, g: 0.69, b: 0.57}
				],
				alphas: [0, 0.7, 5],
				customs: [0, 0.75, 1],
				indices: [0, 1, 1, 2]
			}
		}

	},

	// animation
	animation: {
		materials: {
			duration: 1000,
			easing: TWEEN.Easing.Cubic.InOut
		},
		camera: {
			duration: 1000,
			easing: TWEEN.Easing.Cubic.InOut
		},
		annotateMode: {
			camera: {
				duration: 1000,
				easing: TWEEN.Easing.Cubic.InOut,
				distance: 0.4,
				position: {x:0,y:0,z:0},
				offset: {x:-2}
			}
		},
		infoPanel: {
			duration: 600,
			easing: TWEEN.Easing.Cubic.InOut
		},
		explode: {
			distanceMult: 0.12,
			duration: 800,
			easing: TWEEN.Easing.Cubic.InOut

		},
		hover: {

			enter: function (iObject, options, subsection) {

				// console.log('ENTER!', iObject, options);

				var hoverConfig = iObject.sectionData.hover;
				var leaderConfig = subsection ? iObject.subsectionData[subsection].leaders : iObject.sectionData.leaders;


				if (hoverConfig) {
					if (options.cursor) this.container.style.cssText = 'cursor: pointer !important';
					if (options.hoverText) this.updateHoverText('block', hoverConfig.hoverText, options.clientX, options.clientY);
					if (options.glow) this.glowMaterial(this.intersectArray, hoverConfig.glow.intensity, iObject);
				}

				if (leaderConfig) {
					if (options.leaders) this.animateLeaders(leaderConfig, options.details, iObject, 'enter');
				}


			},
			exit: function (iObject, options) {

				// console.log('EXIT!', options);

				var hoverConfig = iObject.sectionData.hover;
				var leaderConfig = iObject.sectionData.leaders;

				if (hoverConfig) {
					if (options.cursor) this.container.style.cursor = 'auto';
					if (options.hoverText) this.updateHoverText('none');
					if (options.glow) this.glowMaterial(this.intersectArray);
				}

				if (leaderConfig) {
					if (options.leaders) this.animateLeaders(leaderConfig, options.details, iObject, 'exit');
				}


			}

		}

	},

	materials: {
		sss01: {
			focus: {
				opacity: 1,
				occlusionMix: 0.6
			},
			unfocus: {
				opacity: 0.15,
				occlusionMix: 0.9
			},
			explode: {
				unfocus: {opacity: 0.02},
				focus: {occlusionMix: 0}
			}
		},
		wireframe: {
			focus: {
				opacity: 0.1
			},
			nonfocus: {
				opacity: 0.3
			}
		}
	},

	materialGoods: {

		cubeTextures: [
			{
				name: 'Brain_Skybox',
				maps:[
					'cubeMap_F.jpg', 'cubeMap_B.jpg',
					'cubeMap_U.jpg', 'cubeMap_D.jpg',
					'cubeMap_L.jpg', 'cubeMap_R.jpg'
				]
			}

		],
		shaders: [
			'cerebral_fs.txt',
			'cerebral_vs.txt',
			'line_fs.txt',
			'line_vs.txt'
		]


	},


	sections: [
		{
			name: 'The Brain',
			label: 'Brain',
			className: 'brain-group-parent',
			group: true,
			parent: false,
			camera: {
				position: {x: 0, y: 3.0, z: 0},
				azimuth: {y: 0.2},
				altitude: {x: 0.3},
				distance: {z: 54},
				offset: {x: 0, y: 0}
			},
			hover: false,
			leaders: {
				header: {
					text: "The Brain",
					offset: {x: 0, y: -10}
					// customParams: {fontsize: 22}
				},
				details: {
					text: brainparts["Brain"]
				},

				lines: {
					alphas: [0, 0, 0],
					vertices: {
						// centerOffset: {x: 0, y: 0, z: 0},
						pointA: { large: {x: -0.3, y: 0.99}, small: {x: 0.9, y: 0.7} },
						pointB: { large: {x: -0.85, y: 0.99}, small: {x: -0.9, y: 0.7} }
					}
				}
			}
		},
		{
			name: 'Right Cerebral Hemisphere',
			label: 'Brain-cerebral_hemisphere-right',
			file: 'Brain-cerebral_hemisphere-right.js',
			className: 'brain-group-parent',
			loadGroup: 8,
			group: false,
			parent: 'Brain',
			subdivide: 2,
			camera: {
				position: {x: 0, y: 0, z: 0},
				azimuth: {y: -Math.PI*0.5},
				altitude: {x: 0},
				distance: {z: 60},
				offset: {x:5}
			},
			hover: {
				enable: true,
				hoverText: 'Right Cerebral Hemisphere',
				glow: { intensity: 1.15 }
			},
			material: {
				type: 'sss01',
				textures: {
					envMap: 'Brain_Skybox',
					diffuseTex: 'cerebral_right_tex',
					occlusionTex: 'cerebral_right_occlusion_tex'
				},
				wireframe: 'no'
			},
			leaders: {
				header: {
					text: "Right Cerebral Hemisphere",
					// offset: {x: 0, y: 0},
					// customParams: {fontsize: 22}
				},
				details: {
				    text: brainparts["Right Cerebral Hemisphere"]

				},
				lines: {
					vertices: {
						centerOffset: {x: 0, y: 0, z: 0}
					}
				}
			}
		},
		{
			name: 'Left Cerebral Hemisphere',
			label: 'Brain-cerebral_hemisphere-left',
			file: 'Brain-cerebral_hemisphere-left.js',
			className: 'brain-group-parent',
			loadGroup: 8,
			group: false,
			parent: 'Brain',
			subdivide: 2,
			camera: {
				position: {x: 0, y: 0, z: 0},
				azimuth: {y: Math.PI*0.5},
				altitude: {x: 0},
				distance: {z: 60},
				offset: {x:5}
			},
			hover: {
				enable: true,
				hoverText: 'Left Cerebral Hemisphere',
				glow: { intensity: 1.15 }
			},
			material: {
				type: 'sss01',
				textures: {
					envMap: 'Brain_Skybox',
					diffuseTex: 'cerebral_left_tex',
					occlusionTex: 'cerebral_left_occlusion_tex'
				},
				wireframe: 'no'
			},
			leaders: {
				header: {
					text: "Left Cerebral Hemisphere",
					offset: {x: 0, y: 0},
					// customParams: {fontsize: 22}
				},
				details: {
					text: brainparts["Left Cerebral Hemisphere"]
					// '<a href="https://www.ncbi.nlm.nih.gov/books/NBK10799/" target="_blank">Purves D, Augustine GJ, Fitzpatrick D, Katz LC, LaMantia AS, et al. (2001) The Organization of the Nervous System (Chapter 1). Neuroscience, Second Edition. Sinauer Associates, Inc. ISBN-10: 0-87893-742-0</a>'
				},
				lines: {
					vertices: {
						centerOffset: {x: 0, y: 3, z: 0},
						// pointA: { large: {x: -0.4, y: 0.5}, small: {x: -0.8, y: 0.4} },
						// pointB: { large: {x: -0.85, y: 0.5}, small: {x: 0.8, y: 0.4} }
					}
				}

			}
		},
		{
			name: 'Frontal Lobe',
			label: 'Brain-cerebral_hemisphere-frontal_lobe',
			className: 'brain-group-section',
			group: false,
			subsection: true,
			camera: {
				position: {x: 0, y: 2, z: 4},
				azimuth: {y: 0.8},
				altitude: {x: -Math.PI/8},
				distance: {z: 50},
				offset: {x: 5}
			},
			hover: false,
			leaders: {
				header: {text: "Frontal Lobe"},
				details: {
					text: brainparts["Frontal Lobe"]
					// '<a href="https://www.ncbi.nlm.nih.gov/pubmed/11850633" target="_blank">Semendeferi, K., Lu, A., Schenker, N., Damasio, H. (2002) Humans and great apes share a large frontal cortex. Nature Neuroscience, 5, 272-276.</a>'
				}
			},
			sides: {
				left: {
					side: 'left',
					parent: 'Brain-cerebral_hemisphere-left',
					alphaMap: 'left_frontal_lobe',
					opaque: true,
					leaders: {lines: {vertices: {centerOffset: {x: 5, y: 3, z: 6}}}}
				},
				right: {
					side: 'right',
					parent: 'Brain-cerebral_hemisphere-right',
					alphaMap: 'right_frontal_lobe',
					opaque: true,
					leaders: {lines: {vertices: {centerOffset: {x: 0, y: 2, z: 4}}}}
				}
			}
		},
		{
			name: 'Orbitofrontal Cortex',
			label: 'Brain-cerebral_hemisphere-frontal_lobe-orbitofrontal_cortex',
			className: 'brain-group-subsection',
			group: false,
			subsection: true,
			camera: {
				position: {x: 0, y: 0, z: 5},
				azimuth: {y: 0.3},
				altitude: {x: 0.4},
				distance: {z: 40},
				offset: {x: 4, y:-2}
			},
			hover: false,
			leaders: {
				header: {text: "Orbitofrontal Cortex"},
				details: {
					text: brainparts["Orbitofrontal Complex"]
					// '<a href="https://www.ncbi.nlm.nih.gov/pubmed/22345366" target="_blank">Nestor, P.G., Nakamura, M., Niznikiewicz, M., Thompson, E., Levitt, J.J., Choate, V., Shenton, M.E., McCarley, R.W. (2013) In search of the functional neuroanatomy of sociality: MRI subdivisions of orbital frontal cortex and social cognition. Social Cognitive and Affective Neuroscience, 8(4): 460–467.</a>' +
					// '<p></p><a href="https://www.ncbi.nlm.nih.gov/pubmed/17872395" target="_blank">Drevets, W.C. (2007) Orbitofrontal Cortex Function and Structure in Depression. Annals of the New York Academy of Sciences, 1121: 499–527.</a>' +
					// '<p></p><a href="https://www.ncbi.nlm.nih.gov/pubmed/22145878" target="_blank">Schoenbaum, G., Takahashi, Y., Liu, T.-L. and McDannald, M. A. (2011) Does the orbitofrontal cortex signal value?. Annals of the New York Academy of Sciences, 1239: 87–99.</a>'
				}
			},
			sides: {
				left: {
					side: 'left',
					parent: 'Brain-cerebral_hemisphere-left',
					alphaMap: 'left_orbitofrontal_cortex',
					opaque: true,
					leaders: {lines: {vertices: {centerOffset: {x: -1, y: -3.5, z: 6}}}}
				},
				right: {
					side: 'right',
					parent: 'Brain-cerebral_hemisphere-right',
					alphaMap: 'right_orbitofrontal_cortex',
					opaque: true,
					leaders: {lines: {vertices: {centerOffset: {x: 2.5, y: -4, z: 6}}}}
				}
			}
		},
		{
			name: 'Premotor Cortex',
			label: 'Brain-cerebral_hemisphere-frontal_lobe-premotor_cortex',
			className: 'brain-group-subsection',
			group: false,
			subsection: true,
			camera: {
				position: {x: 0, y: 3, z: 0},
				azimuth: {y: 1},
				altitude: {x: -0.7},
				distance: {z: 40},
				offset: {x: 3, y:-2}
			},
			hover: false,
			leaders: {
				header: {text: "Premotor Cortex"},
				details: {
					text: brainparts["Premotor Cortex"]
					// '<a href="https://www.ncbi.nlm.nih.gov/pubmed/12062029" target="_blank">Graziano, M.S., Taylor, C.S.R., Moore, T. (2002) Complex Movements Evoked by Microstimulation of Precentral Cortex. Neuron, 34(5): 841-851.</a>' +
					// '<p></p><a href="https://www.ncbi.nlm.nih.gov/pubmed/15748854" target="_blank">Cisek, P., Kalaska, J.F. (2005) Neural Correlates of Reaching Decisions in Dorsal Premotor Cortex: Specification of Multiple Direction Choices and Final Selection of Action. Neuron, 45(5): 801-814.</a>'
				}
			},
			sides: {
				left: {
					side: 'left',
					parent: 'Brain-cerebral_hemisphere-left',
					alphaMap: 'left_premotor_cortex',
					opaque: true,
					leaders: {lines: {vertices: {centerOffset: {x: 2, y: 5.5, z: 1.5}}}}
				},
				right: {
					side: 'right',
					parent: 'Brain-cerebral_hemisphere-right',
					alphaMap: 'right_premotor_cortex',
					opaque: true,
					leaders: {lines: {vertices: {centerOffset: {x: -0.5, y: 5, z: 2.5}}}}
				}
			}
		},
		{
			name: 'Middle Frontal Gyrus',
			label: 'Brain-cerebral_hemisphere-frontal_lobe-middle_frontal_gyrus',
			className: 'brain-group-subsection',
			group: false,
			subsection: true,
			camera: {
				position: {x: 0, y: 1.5, z: 4},
				azimuth: {y: 0.7},
				altitude: {x: -0.1},
				distance: {z: 40},
				offset:{x:5}
			},
			hover: false,
			leaders: {
				header: {text: "Middle Frontal Gyrus"},
				details: {
				    text: brainparts["Middle Frontal Gyrus"]
					// '<a href="https://www.ncbi.nlm.nih.gov/pmc/articles/PMC4347607/" target="_blank">Japee, S., Holiday, K., Satyshur, M.D., Mukai, I., Ungerleider, L.G. (2015) A role of right middle frontal gyrus in reorienting of attention: a case study. Frontiers in Systems Neuroscience, Vol. 9.</a>'
				}
			},
			sides: {
				left: {
					side: 'left',
					parent: 'Brain-cerebral_hemisphere-left',
					alphaMap: 'left_middle_frontal_gyrus',
					opaque: true,
					leaders: {lines: {vertices: {centerOffset: {x: 5, y: 2, z: 6}}}}
				},
				right: {
					side: 'right',
					parent: 'Brain-cerebral_hemisphere-right',
					alphaMap: 'right_middle_frontal_gyrus',
					opaque: true,
					leaders: {lines: {vertices: {centerOffset: {x: 0.5, y: 3.5, z: 6.5}}}}
				}
			}
		},
		{
			name: 'Inferior Frontal Gyrus',
			label: 'Brain-cerebral_hemisphere-frontal_lobe-inferior_frontal_gyrus',
			className: 'brain-group-subsection',
			group: false,
			subsection: true,
			camera: {
				position: {x: 0, y: 1, z: 3},
				azimuth: {y: 0.4},
				altitude: {x: 0.2},
				distance: {z: 40},
				offset: {x: 4, y:-2}
			},
			hover: false,
			leaders: {
				header: {text: "Inferior Frontal Gyrus"},
				details: {
				    text: brainparts["Inferior Frontal Gyrus"]
					// '<a href="https://www.ncbi.nlm.nih.gov/pubmed/20056157" target="_blank">Hampshire, A., Chamberlain, S.R., Monti, M.M., Duncan, J., Owens, A.M. (2010) The role of the right inferior frontal gyrus: inhibition and attentional control. Neuroimage, 50(3-3): 1313–1319.</a>'
				}
			},
			sides: {
				left: {
					side: 'left',
					parent: 'Brain-cerebral_hemisphere-left',
					alphaMap: 'left_inferior_frontal_gyrus',
					opaque: true,
					leaders: {lines: {vertices: {centerOffset: {x: 5, y: -1.5, z: 5.5}}}}
				},
				right: {
					side: 'right',
					parent: 'Brain-cerebral_hemisphere-right',
					alphaMap: 'right_inferior_frontal_gyrus',
					opaque: true,
					leaders: {lines: {vertices: {centerOffset: {x: -1, y: 0, z: 5}}}}
				}
			}
		},
		{
			name: 'Prefrontal Cortex',
			label: 'Brain-cerebral_hemisphere-frontal_lobe-prefrontal_cortex',
			className: 'brain-group-subsection',
			group: false,
			subsection: true,
			camera: {
				position: {x: 0, y: 3, z: 4},
				azimuth: {y: 0.6},
				altitude: {x: -Math.PI/10},
				distance: {z: 40},
				offset: {x:4, y:-3}
			},
			hover: false,
			leaders: {
				header: {text: "Prefrontal Cortex"},
				details: {
				    text: brainparts["Prefrontal Cortex"]
					// '<a href="https://www.ncbi.nlm.nih.gov/pubmed/8941956" target="_blank">Goldman-Rakic, P.S. (1996) Executive and cognitive functions of the prefrontal cortex - The prefrontal landscape: implications of functional architecture for understanding human mentation and the central executive. Phil. Trans. R. Soc. B, 351(1346).</a>'
				}
			},
			sides: {
				left: {
					side: 'left',
					parent: 'Brain-cerebral_hemisphere-left',
					alphaMap: 'left_prefrontal_cortex',
					opaque: true,
					leaders: {lines: {vertices: {centerOffset: {x: 3.5, y: 2.5, z: 6.5}}}}
				},
				right: {
					side: 'right',
					parent: 'Brain-cerebral_hemisphere-right',
					alphaMap: 'right_prefrontal_cortex',
					opaque: true,
					leaders: {lines: {vertices: {centerOffset: {x: 0, y: 2.5, z: 7}}}}
				}
			}
		},
		{
			name: 'Motor Cortex',
			label: 'Brain-cerebral_hemisphere-frontal_lobe-motor_cortex',
			className: 'brain-group-subsection',
			group: false,
			subsection: true,
			camera: {
				position: {x: 0, y: 4, z: -1},
				azimuth: {y: 1},
				altitude: {x: -0.7},
				distance: {z: 40},
				offset: {x:3,y:-4}
			},
			hover: false,
			leaders: {
				header: {text: "Motor Cortex"},
				details: {
				    text: brainparts["Motor Cortex"]
					// '<a href="https://academic.oup.com/brain/article-abstract/60/4/389/332082/SOMATIC-MOTOR-AND-SENSORY-REPRESENTATION-IN-THE?redirectedFrom=fulltext" target="_blank">Penfield, W., and Boldrey, E. (1937) Somatic motor and sensory representation in the cerebral cortex of man as studied by electrical stimulation. Brain, 60(4): 389–443.</a>' +
					// '<p></p><a href="https://www.ncbi.nlm.nih.gov/pubmed/18684903" target="_blank">Meier, J.D., Aflalo, T.N., Kastner, S., Graziano, M.S.A. (2008) Complex Organization of Human Primary Motor Cortex: A High-Resolution fMRI Study. J Neurophysiol.100(4): 1800–1812.</a>'
				}
			},
			sides: {
				left: {
					side: 'left',
					parent: 'Brain-cerebral_hemisphere-left',
					alphaMap: 'left_motor_cortex',
					opaque: true,
					leaders: {lines: {vertices: {centerOffset: {x: -1, y: 6, z: -2}}}}
				},
				right: {
					side: 'right',
					parent: 'Brain-cerebral_hemisphere-right',
					alphaMap: 'right_motor_cortex',
					opaque: true,
					leaders: {lines: {vertices: {centerOffset: {x: 0, y: 5, z: -0.5}}}}
				}
			}
		},
		{
			name: 'Broca\'s Area',
			label: 'Brain-cerebral_hemisphere-frontal_lobe-brocas_area',
			className: 'brain-group-subsection',
			group: false,
			subsection: true,
			camera: {
				position: {x: 1, y: 2, z: 3},
				azimuth: {y: 0.6},
				altitude: {x: 0.2},
				distance: {z: 40},
				offset: {x:2,y:-4}
			},
			hover: false,
			leaders: {
				header: {text: "Broca\'s Area"},
				details:{
				    text: brainparts["Broca\'s Area"]
					// '<a href="https://www.ncbi.nlm.nih.gov/pubmed/17405763" target="_blank">N. F. Dronkers  O. Plaisant  M. T. Iba-Zizen  E. A. Cabanis. (2007) Paul Broca\'s historic cases: high resolution MR imaging of the brains of Leborgne and Lelong. Brain, 130(5): 1432–1441</a>'
				}
			},
			sides: {
				left: {
					side: 'left',
					parent: 'Brain-cerebral_hemisphere-left',
					alphaMap: 'left_brocas_area',
					opaque: true,
					leaders: {lines: {vertices: {centerOffset: {x: 2.2, y: 0, z: 4}}}}
				}
			}

		},
		{
			name: 'Occipital Lobe',
			label: 'Brain-cerebral_hemisphere-occipital_lobe',
			className: 'brain-group-section',
			group: false,
			subsection: true,
			camera: {
				position: {x: 0, y: 0, z: -5},
				azimuth: {y: Math.PI - 0.5},
				altitude: {x: 0},
				distance: {z: 50},
				offset: {x:3,y:-2}
			},
			hover: false,
			leaders: {
				header: {text: "Occipital Lobe"},
				details:{
				    text: brainparts["Occipital Lobe"]
					// '<a href="https://www.ncbi.nlm.nih.gov/books/NBK10799/" target="_blank">Purves, D., Augustine, G.J., Fitzpatrick, D., Katz, L.C., LaMantia, A.S., McNamara, J.O., and Williams, S.M. (2001) Central Visual Pathways (Chapter 12). Neuroscience, Second Edition. Sinauer Associates, Inc. ISBN-10: 0-87893-742-0</a>'
				}
			},
			sides: {
				left: {
					side: 'left',
					parent: 'Brain-cerebral_hemisphere-left',
					alphaMap: 'left_occipital_lobe',
					opaque: true,
					leaders: {lines: {vertices: {centerOffset: {x: -2, y: -3, z: -8.5}}}}
				},
				right: {
					side: 'right',
					parent: 'Brain-cerebral_hemisphere-right',
					alphaMap: 'right_occipital_lobe',
					opaque: true,
					leaders: {lines: {vertices: {centerOffset: {x: 1, y: -2, z: -9}}}}
				}
			}
		},
		{
			name: 'Primary Visual Cortex',
			label: 'Brain-cerebral_hemisphere-occipital_lobe-primary_visual_cortex',
			className: 'brain-group-subsection',
			group: false,
			subsection: true,
			camera: {
				position: {x: 0, y: 1, z: -7},
				azimuth: {y: Math.PI - 0.5},
				altitude: {x: 0.2},
				distance: {z: 40},
				offset: {x:3,y:-4}
			},
			hover: false,
			leaders: {header: {text: 'Primary Visual Cortex'},
				details:{
				    text: brainparts["Primary Visual Cortex"]
					// '<a href="https://neuroscience5e.sinauer.com/index.html" target="_blank">Purves D, et al., editors. “Central Visual Pathways.” Neuroscience, 5th ed., Sinauer Associates, Inc., 2012, pp. 257–276.</a>'
				}
			},
			sides: {
				left: {
					side: 'left',
					parent: 'Brain-cerebral_hemisphere-left',
					alphaMap: 'left_primary_visual_cortex',
					opaque: true,
					leaders: {lines: {vertices: {centerOffset: {x: -0.2, y: -4, z: -9}}}}
				},
				right: {
					side: 'right',
					parent: 'Brain-cerebral_hemisphere-right',
					alphaMap: 'right_primary_visual_cortex',
					opaque: true,
					leaders: {lines: {vertices: {centerOffset:{x: 3, y: -4.7, z: -9}}}}
				}
			}
		},
		{
			name: 'Parietal Lobe',
			label: 'Brain-cerebral_hemisphere-pareital_lobe',
			className: 'brain-group-section',
			group: false,
			subsection: true,
			camera: {
				position: {x: 0, y: 2, z: -3},
				azimuth: {y: Math.PI - 0.5},
				altitude: {x: -0.5 },
				distance: {z: 50},
				offset:{x:3,y:-3}
			},
			hover: false,
			leaders: {
				header: {text: "Parietal Lobe"},
				details:{
				    text: brainparts["Parietal Lobe"]
					// '<a href="https://www.ncbi.nlm.nih.gov/books/NBK10799/" target="_blank">Purves, D., Augustine, G.J., Fitzpatrick, D., Katz, L.C., LaMantia, A.S., McNamara, J.O., and Williams, S.M. (2001) The Association Cortices (Chapter 23). Neuroscience, Second Edition. Sinauer Associates, Inc. ISBN-10: 0-87893-742-0</a>'
				}
			},
			sides: {
				left: {
					side: 'left',
					parent: 'Brain-cerebral_hemisphere-left',
					alphaMap: 'left_parietal_lobe',
					opaque: true,
					leaders: {lines: {vertices: {centerOffset: {x: 3, y: 4.5, z: -5}}}}
				},
				right: {
					side: 'right',
					parent: 'Brain-cerebral_hemisphere-right',
					alphaMap: 'right_parietal_lobe',
					opaque: true,
					leaders: {lines: {vertices: {centerOffset:{x: -1, y: 3, z: -4}}}}
				}
			}
		},
		{
			name: 'Inferior Parietal Lobule',
			label: 'Brain-cerebral_hemisphere-pareital_lobe-inferior_parietal_lobule',
			className: 'brain-group-subsection',
			group: false,
			subsection: true,
			camera: {
				position: {x: 0, y: 1, z: -4},
				azimuth: {y: Math.PI - 0.5},
				altitude: {x: -0.2},
				distance: {z: 48},
				offset:{x:1,y:-3}
			},
			hover: false,
			leaders: {
				header: {text: 'Inferior Parietal Lobule'},
				details:{
				    text: brainparts["Inferior Parietal Lobe"]
					// '<a href="https://www.ncbi.nlm.nih.gov/pubmed/19138694" target="_blank">Singh-Curry, V., and Husain, M. (2009) The functional role of the inferior parietal lobe in the dorsal and ventral stream dichotomy. Neuropsychologia, 47(6): 1434–1448</a>' +
					// '<p></p><a href="https://www.ncbi.nlm.nih.gov/pubmed/24308753" target="_blank">Zhang, S., and Li, C.S.R. (2014) Functional Clustering of the Human Inferior Parietal Lobule by Whole-Brain Connectivity Mapping of Resting-State Functional Magnetic Resonance Imaging Signals. Brain Connect. 4(1): 53–69</a>'
				}
			},
			sides: {
				left: {
					side: 'left',
					parent: 'Brain-cerebral_hemisphere-left',
					alphaMap: 'left_inferior_parietal_lobule',
					opaque: true,
					leaders: {lines: {vertices: {centerOffset: {x: 6, y: 0, z: -5}}}}
				},
				right: {
					side: 'right',
					parent: 'Brain-cerebral_hemisphere-right',
					alphaMap: 'right_inferior_parietal_lobule',
					opaque: true,
					leaders: {lines: {vertices: {centerOffset:{x: -2.5, y: 1.5, z: -3}}}}
				}
			}
		},
		{
			name: 'Superior Parietal Lobule',
			label: 'Brain-cerebral_hemisphere-pareital_lobe-superior_parietal_lobule',
			className: 'brain-group-subsection',
			group: false,
			subsection: true,
			camera: {
				position: {x: 0, y: 2, z: -4},
				azimuth: {y: Math.PI - 0.5},
				altitude: {x: -Math.PI/10},
				distance: {z: 48},
				offset:{x:1,y:-3}
			},
			hover: false,
			leaders: {
				header: {text: 'Superior Parietal Lobule'},
				details:{
				    text: brainparts["Superior Parietal Lobule"]
					// '<a href="https://www.ncbi.nlm.nih.gov/pubmed/15009154" target="_blank">Stoeckel, M. C., Weder, B., Binkofski, F., Choi, H.-J., Amunts, K., Pieperhoff, P., Shah, N. J. and Seitz, R. J. (2004), Left and right superior parietal lobule in tactile object discrimination. European Journal of Neuroscience, 19: 1067–1072</a>' +
					// '<p></p><a href="https://www.ncbi.nlm.nih.gov/pmc/articles/PMC2799248/" target="_blank">Koenigs, M., Barbey, A.K., Postle, B.R., Grafman, J. (2009) Superior parietal cortex is critical for the manipulation of information in working memory. J Neurosci. 29(47): 14980–14986</a>'
				}
			},
			sides: {
				left: {
					side: 'left',
					parent: 'Brain-cerebral_hemisphere-left',
					alphaMap: 'left_superior_parietal_lobule',
					opaque: true,
					leaders: {lines: {vertices: {centerOffset: {x: -1.5, y: 3.5, z: -7}}}}
				},
				right: {
					side: 'right',
					parent: 'Brain-cerebral_hemisphere-right',
					alphaMap: 'right_superior_parietal_lobule',
					opaque: true,
					leaders: {lines: {vertices: {centerOffset:{x: 0.5, y: 4, z: -5}}}}
				}
			}
		},
		{
			name: 'Precuneus',
			label: 'Brain-cerebral_hemisphere-pareital_lobe-precuneus',
			className: 'brain-group-subsection',
			group: false,
			subsection: true,
			camera: {
				position: {x: -3, y: 3, z: -5},
				azimuth: {y: Math.PI + 0.7},
				altitude: {x: -0.1},
				distance: {z: 40},
				offset:{x:5,y:-4}
			},
			hover: false,
			leaders: {
				header: {text: 'Precuneus'},
				details:{
				    text: brainparts["Precuneus"]
					// '<a href="https://www.ncbi.nlm.nih.gov/pubmed/16399806" target="_blank">Cavanna, A.E., Trimble, M.R. (2006) The precuneus: a review of its functional anatomy and behavioural correlates, Brain, 129(3): 564–583</a>'
				}
			},
			sides: {
				left: {
					side: 'left',
					parent: 'Brain-cerebral_hemisphere-left',
					alphaMap: 'left_precuneus',
					opaque: true,
					leaders: {lines: {vertices: {centerOffset: {x: -3.5, y: 2.5, z: -6.5}}}}
				},
				right: {
					side: 'right',
					parent: 'Brain-cerebral_hemisphere-right',
					alphaMap: 'right_precuneus',
					opaque: false,
					leaders: {lines: {vertices: {centerOffset:{x: 3.5, y: 3.3, z: -5.5}}}}
				}
			}
		},
		{
			name: 'Somatosensory Cortex',
			label: 'Brain-cerebral_hemisphere-pareital_lobe-somatosensory_cortex',
			className: 'brain-group-subsection',
			group: false,
			subsection: true,
			camera: {
				position: {x: 0, y: 5, z: -2},
				azimuth: {y: Math.PI - 0.5},
				altitude: {x: -0.5},
				distance: {z: 40},
				offset: {x:3,y:-5}
			},
			hover: false,
			leaders: {
				header: {text: 'Somatosensory Cortex'},
				details:{
				    text: brainparts["Somatosensory Cortex"]
					// '<a href="https://www.ncbi.nlm.nih.gov/pubmed/21900553" target="_blank">Viaene, A.N., Petrof, I., Sherman, S.M. (2011) Synaptic Properties of Thalamic Input to Layers 2/3 and 4 of Primary Somatosensory and Auditory Cortices. J Neurophys. 105 (1) 279-292</a>' +
					// '<p></p><a href="https://academic.oup.com/brain/article-abstract/60/4/389/332082/SOMATIC-MOTOR-AND-SENSORY-REPRESENTATION-IN-THE?redirectedFrom=fulltext" target="_blank">Penfield, W., and Boldrey, E. (1937) Somatic motor and sensory representation in the cerebral cortex of man as studied by electrical stimulation. Brain, 60(4): 389–443</a>'
				}
			},
			sides: {
				left: {
					side: 'left',
					parent: 'Brain-cerebral_hemisphere-left',
					alphaMap: 'left_somatosensory_cortex',
					opaque: true,
					leaders: {lines: {vertices: {centerOffset: {x: 2, y: 5.5, z: -3.5}}}}
				},
				right: {
					side: 'right',
					parent: 'Brain-cerebral_hemisphere-right',
					alphaMap: 'right_somatosensory_cortex',
					opaque: true,
					leaders: {lines: {vertices: {centerOffset:{x: -1, y: 4, z: -2}}}}
				}
			}
		},
		{
			name: 'Temporal Lobe',
			label: 'Brain-cerebral_hemisphere-temporal_lobe',
			className: 'brain-group-section',
			group: false,
			subsection: true,
			camera: {
				position: {x: 0, y: 0, z: 0},
				azimuth: {y: 1},
				altitude: {x: 0.6 },
				distance: {z: 50},
				offset:{x:4,y:-3}
			},
			hover: false,
			leaders: {
				header: {text: "Temporal Lobe"},
				details:{
				    text: brainparts["Temporal Lobe"]
					// '<a href="https://www.ncbi.nlm.nih.gov/pubmed/9151747" target="_blank">Kanwisher, N., McDermott, J., Chun, M.M. (1997) The fusiform face area: a module in human extrastriate cortex specialized for face perception. J Neurosci. 17(11): 4302-11</a>'
				}
			},
			sides: {
				left: {
					side: 'left',
					parent: 'Brain-cerebral_hemisphere-left',
					alphaMap: 'left_temporal_lobe',
					opaque: true,
					leaders: {lines: {vertices: {centerOffset: {x: 6.5, y: -4.5, z: 0}}}}
				},
				right: {
					side: 'right',
					parent: 'Brain-cerebral_hemisphere-right',
					alphaMap: 'right_temporal_lobe',
					opaque: true,
					leaders: {lines: {vertices: {centerOffset:{x: -2, y: -4, z: 0}}}}
				}
			}
		},
		{
			name: 'Primary Auditory Cortex',
			label: 'Brain-primary_auditory_cortex',
			file: 'Brain-primary_auditory_cortex.js',
			className: 'brain-group-subsection',
			loadGroup: 8,
			group: false,
			parent: 'Brain',
			camera: {
				position: {x: 3, y: 0, z: 0},
				azimuth: {y: Math.PI - 1.5},
				altitude: {x: 0},
				distance: {z: 40},
				offset: {x:4}
			},
			hover: false,
			material: {
				type: 'sss01',
				textures: {
					envMap: 'Brain_Skybox',
					diffuseTex: 'limbic_tex',
					occlusionTex: 'limbic_occlusion_tex'
				}
			},
			leaders: {
				header: {text: 'Primary Auditory Cortex'},
				details:{
				    text: brainparts["Primary Auditory Cortex"]
				}
			}
		},
		{
			name: 'Wernicke\'s Area',
			label: 'Brain-cerebral_hemisphere-temporal_lobe-wernikes_area',
			className: 'brain-group-subsection',
			group: false,
			subsection: true,
			camera: {
				position: {x: 3, y: 2, z: -4},
				azimuth: {y: Math.PI - 0.8},
				altitude: {x: 0},
				distance: {z: 40},
				offset:{x:5,y:-4}
			},
			hover: false,
			leaders: {
				header: {text: 'Wernicke\'s Area'},
				details: {
				    text: brainparts["Wernicke\'s Area"]
					// '<a href="https://www.ncbi.nlm.nih.gov/pubmed/17431404" target="_blank">Hickok, G., and Poeppel, D. (2007) The cortical organization of speech processing. Nature Reviews Neuroscience 8, 393-402</a>' +
					// '<p></p><a href="https://www.ncbi.nlm.nih.gov/pubmed/?term=Bogen+wernicke%27s" target="_blank">Bogen, J. E. and Bogen, G. M. (1976) Wernicke’s Region - Where Is It? Annals of the New York Academy of Sciences, 280: 834–843</a>'
				}
			},
			sides: {
				left: {
					side: 'left',
					parent: 'Brain-cerebral_hemisphere-left',
					alphaMap: 'left_wernickes_area',
					opaque: true,
					leaders: {lines: {vertices: {centerOffset: {x: 3.4, y: -0.6, z: -3.5}}}}
				}
			}
		},
		{
			name: 'Cingulate Cortex',
			label: 'Brain-cerebral_hemisphere-temporal_lobe-cingulate_cortex',
			className: 'brain-group-section',
			group: false,
			subsection: true,
			camera: {
				position: {x: -2, y: 2, z: 0},
				azimuth: {y: -1.3},
				altitude: {x: 0},
				distance: {z: 46},
				offset: {x:3,y:-3}
			},
			hover: false,
			leaders: {
				header: {text: 'Cingulate Cortex'},
				details:{
				    text: brainparts["Cingulate Cortex"]
					// '<a href="http://www.principlesofneuralscience.com/" target="_blank">Kandel E, et al., editors. “Pain.” Principles of Neural Science, 5th ed., McGraw Hill, 2013, pp. 545-547.</a>' +
					// '<p></p><a href="https://neuroscience5e.sinauer.com/index.html" target="_blank">Purves D, et al., editors. “Emotions.” Neuroscience, 5th ed., Sinauer Associates, Inc., 2012, pp. 652-653.</a>'
				}
			},
			sides: {
				left: {
					side: 'left',
					parent: 'Brain-cerebral_hemisphere-left',
					alphaMap: 'left_cingulate_cortex',
					opaque: true,
					leaders: {lines: {vertices: {centerOffset: {x: -3.2, y: 2, z: 1}}}}
				},
				right: {
					side: 'right',
					parent: 'Brain-cerebral_hemisphere-right',
					alphaMap: 'right_cingulate_cortex',
					opaque: false,
					leaders: {lines: {vertices: {centerOffset:{x: 3.2, y: 2, z: 1}}}}
				}
			}
		},
		{
			name: 'Meningeal Layers',
			label: 'Brain-meninges',
			className: 'brain-group-parent',
			group: true,
			parent: false,
			// loadGroup: 8,
			camera: {
				position: {x: 0, y: -4, z: 0},
				azimuth: {y: 0.25},
				altitude: {x: -0.1},
				distance: {z: 50},
				offset:{x:4, y:2}
			},
			hover: false,
			leaders: {
				header: {text: "Meningeal Layers"},
				details: {
				    text: brainparts["Meningeal Layers"]
					// '<a href="https://www.ncbi.nlm.nih.gov/books/NBK10799/" target="_blank">Purves, D., Augustine, G.J., Fitzpatrick, D., Katz, L.C., LaMantia, A.S., McNamara, J.O., and Williams, S.M. (2001) The Organization of the Nervous System (Chapter 1). Neuroscience, Second Edition. Sinauer Associates, Inc. ISBN-10: 0-87893-742-0</a>'

				},
				lines: {vertices: {centerOffset: {x: 5, y: 8, z: 3}}}
			},

			// sides: {
			// 	left: {
			// 		side: 'left',
			// 		parent: 'Brain-cerebral_hemisphere-left',
			// 		opaque: true,
			// 		leaders: {lines: {vertices: {centerOffset: {x: 0, y: 5.8, z: 0}}}}
			// 	},
			// 	right: {
			// 		side: 'right',
			// 		parent: 'Brain-cerebral_hemisphere-right',
			// 		opaque: true,
			// 		// leaders: {lines: {vertices: {centerOffset:{x: 3.5, y: 3.3, z: -5.5}}}}
			// 	}
			// }
		},
		{
			name: 'Brain Stem',
			label: 'Brain-brain_stem',
			className: 'brain-group-parent',
			group: true,
			parent: 'Brain',
			camera: {
				position: {x: 0, y: 2, z: 0},
				azimuth: {y: 0.4},
				altitude: {x: -0.05},
				distance: {z: 36},
				offset:{x:3,y:-1}
			},
			hover: false,
			leaders: {
				header: {text: 'Brain Stem'},
				details: {
				    text: brainparts["Brain Stem"]
				}
			}
		},
		{
			name: 'Midbrain',
			label: 'Brain-brain_stem-midbrain',
			file: 'Brain-brain_stem-midbrain.js',
			className: 'brain-group-section',
			loadGroup: 1,
			group: false,
			parent: 'Brain-brain_stem',
			subdivide: 1,
			camera: {
				position: {x: 0, y: 0, z: 0},
				azimuth: {y: 0},
				altitude: {x: 0.3},
				distance: {z: 25},
				offset:{x:1}
			},
			hover: {
				enable: true,
				hoverText: 'Midbrain',
				glow: { intensity: 1.15 }
			},
			material: {
				type: 'sss01',
				textures: {
					envMap: 'Brain_Skybox',
					diffuseTex: 'brainstem_tex',
					occlusionTex: 'brainstem_occlusion_tex'
				}
			},
			leaders: {
				header: {
					text: "Midbrain"
				},
				details: {
					text: brainparts["Midbrain"]
				},
				lines: {
					vertices: {
						centerOffset: {x: 0, y: 0, z: 0}
					}
				}
			}
		},
		{
			name: 'Pons',
			label: 'Brain-brain_stem-pons',
			file: 'Brain-brain_stem-pons.js',
			className: 'brain-group-section',
			loadGroup: 1,
			group: false,
			parent: 'Brain-brain_stem',
			subdivide: 1,
			camera: {
				position: {x: 0, y: 0, z: 0},
				azimuth: {y: 0},
				altitude: {x: 0.3},
				distance: {z: 30},
				offset:{x:1}
			},
			hover: {
				enable: true,
				hoverText: 'Pons',
				glow: { intensity: 1.15 }
			},
			material: {
				type: 'sss01',
				textures: {
					envMap: 'Brain_Skybox',
					diffuseTex: 'brainstem_tex',
					occlusionTex: 'brainstem_occlusion_tex'
				}
			},
			leaders: {
				header: {
					text: "Pons"
				},
				details: {
					text: brainparts["Pons"]
				},
				lines: {
					vertices: {
						centerOffset: {x: 0, y: 0, z: 0}
					}
				}
			}
		},
		{
			name: 'Medulla Oblongata',
			label: 'Brain-brain_stem-medulla_oblongata',
			file: 'Brain-brain_stem-medulla_oblongata.js',
			className: 'brain-group-section',
			loadGroup: 1,
			group: false,
			parent: 'Brain-brain_stem',
			// subdivide: 1,
			camera: {
				position: {x: 0, y: 1, z: 0},
				azimuth: {y: 0},
				altitude: {x: 0.1},
				distance: {z: 30},
				offset:{x:1}

			},
			hover: {
				enable: true,
				hoverText: 'Medulla Oblongata',
				glow: { intensity: 1.15 }
			},
			material: {
				type: 'sss01',
				textures: {
					envMap: 'Brain_Skybox',
					diffuseTex: 'brainstem_tex',
					occlusionTex: 'brainstem_occlusion_tex'
				}
			},
			leaders: {
				header: {
					text: "Medulla Oblongata"
				},
				details: {
				    text: brainparts["Medulla Oblongata"]
				},
				lines: {
					vertices: {
						centerOffset: {x: 0, y: 0, z: 0}
					}
				}
			}
		},
		{
			name: 'Limbic System',
			label: 'Brain-limbic_system',
			className: 'brain-group-parent',
			group: true,
			parent: 'Brain',
			camera: {
				position: {x: 0, y: 0, z: 0},
				azimuth: {y: -0.4},
				altitude: {x: -0.1},
				distance: {z: 32},
				offset:{x:3}
			},
			hover: false,
			leaders:{
				header:{text: 'Limbic System'},
				details: {
				    text: brainparts["Limbic System"]
				},
				lines: {
					vertices: {
						centerOffset: {y: 0.8, z:1}
					}
				}
			}
		},
		{
			name: 'Entorhinal Cortex',
			label: 'Brain-limbic_system-entorhinal_cortex',
			file: 'Brain-limbic_system-entorhinal_cortex.js',
			className: 'brain-group-section',
			group: false,
			parent: 'Brain-limbic_system',
			loadGroup: 3,
			camera: {
				position: {x: 0, y: 0, z: 0},
				azimuth: {y: 0.1},
				altitude: {x: 1},
				distance: {z: 25},
				offset:{x:2}
			},
			hover: {
				enable: true,
				hoverText: 'Entorhinal Cortex',
				glow: { intensity: 1.15 }
			},
			material: {
				type: 'sss01',
				textures: {
					envMap: 'Brain_Skybox',
					diffuseTex: 'limbic_tex',
					occlusionTex: 'limbic_occlusion_tex'
				}
			},
			leaders: {
				header: {
					text: "Entorhinal Cortex"
				},
				details: {
					text: brainparts["Entorhinal Cortex"]
					// '<a href="https://www.ncbi.nlm.nih.gov/pmc/articles/PMC3173857/" target="_blank">Doeller, C.F., Barry, C., Burgess, N. Evidence for grid cells in a human memory network. (2010) Nature, 463(7281): 657–661.</a>'
				},
				lines: {
					vertices: {
						centerOffset: {x: 2.3, y: -0.6, z: 0.5}
					}
				}
			}
		},
		{
			name: 'Amygdala',
			label: 'Brain-limbic_system-amygdala',
			file: 'Brain-limbic_system-amygdala.js',
			className: 'brain-group-section',
			loadGroup: 3,
			group: false,
			parent: 'Brain-limbic_system',
			subdivide: 1,
			camera: {
				position: {x: 0, y: 0, z: 0},
				azimuth: {y: -0.2},
				altitude: {x: 0.5},
				distance: {z: 25},
				offset:{x:2}
			},
			hover: {
				enable: true,
				hoverText: 'Amygdala',
				glow: { intensity: 1.15 }
			},
			material: {
				type: 'sss01',
				textures: {
					envMap: 'Brain_Skybox',
					diffuseTex: 'limbic_tex',
					occlusionTex: 'limbic_occlusion_tex'
				}
			},
			leaders: {
				header: {
					text: "Amygdala"
				},
				details: {
				    text: brainparts["Amygdala"]
					// '<a href="https://www.ncbi.nlm.nih.gov/pubmed/20393190" target="_blank">Pape, H.C., and Pare, D. Plastic Synaptic Networks of the Amygdala for the Acquisition, Expression, and Extinction of Conditioned Fear. (2010) Physiol Rev., 90(2): 419–463.</a>',
				},
				lines: {
					vertices: {
						centerOffset: {x: 2, y: 0, z: 0}
					}
				}
			}
		},
		{
			name: 'Hippocampus',
			label: 'Brain-limbic_system-hippocampus-hippocampus',
			file: 'Brain-limbic_system-hippocampus-hippocampus.js',
			className: 'brain-group-section',
			loadGroup: 3,
			group: false,
			parent: 'Brain-limbic_system',
			subdivide: 1,
			camera: {
				position: {x: 0, y: 0, z: 0},
				azimuth: {y: 0.5},
				altitude: {x: 1},
				distance: {z: 25},
				offset:{x:2}
			},
			hover: {
				enable: true,
				hoverText: 'Hippocampus',
				glow: { intensity: 1.15 }
			},
			material: {
				type: 'sss01',
				textures: {
					envMap: 'Brain_Skybox',
					diffuseTex: 'limbic_tex',
					occlusionTex: 'limbic_occlusion_tex'
				}
			},
			leaders: {
				header: {
					text: "Hippocampus"
				},
				details: {
				    text: brainparts["Hippocampus"]
					// '<a href="https://www.ncbi.nlm.nih.gov/pubmed/25560298" target="_blank">Matfield, A.T., and Stark, C.E.L. Functional contributions and interactions between the human hippocampus and subregions of the striatum during arbitrary associative learning and memory. (2015) Hippocampus, 25(8): 900–911.</a>' +
					// '<p></p><a href="https://www.ncbi.nlm.nih.gov/pmc/articles/PMC2748793/" target="_blank">Hannula, D.E., Ranganath, C. (2008) Medial Temporal Lobe Activity Predicts Successful Relational Memory Binding. J Neurosci, 28 (1) 116-124.</a>',
				},
				lines: {
					vertices: {
						centerOffset: {x: 3.5, y: 0, z: 0}
					}
				}
			}
		},
		{
			name: 'Subiculum',
			label: 'Brain-limbic_system-hippocampus-subiculum',
			file: 'Brain-limbic_system-hippocampus-subiculum.js',
			className: 'brain-group-subsection',
			loadGroup: 3,
			group: false,
			parent: 'Brain-limbic_system',
			camera: {
				position: {x: 0, y: 0, z: 0},
				azimuth: {y: -0.2},
				altitude: {x: 0.7},
				distance: {z: 25},
				offset:{x:2}
			},
			hover: {
				enable: true,
				hoverText: 'Subiculum',
				glow: { intensity: 1.15 }
			},
			material: {
				type: 'sss01',
				textures: {
					envMap: 'Brain_Skybox',
					diffuseTex: 'limbic_tex',
					occlusionTex: 'limbic_occlusion_tex'
				}
			},
			leaders: {
				header: {
					text: "Subiculum"
				},
				details: {
					text: brainparts["Subiculum"]
				},
				lines: {
					vertices: {
						centerOffset: {x: 2.7, y: -0.2, z: 0.5}
					}
				}
			}
		},
		{
			name: 'Dentate Gyrus',
			label: 'Brain-limbic_system-hippocampus-dentate_gyrus',
			file: 'Brain-limbic_system-hippocampus-dentate_gyrus.js',
			className: 'brain-group-subsection',
			loadGroup: 3,
			group: false,
			parent: 'Brain-limbic_system',
			camera: {
				position: {x: 0, y: 0, z: 0},
				azimuth: {y: -0.5},
				altitude: {x: 1},
				distance: {z: 25},
				offset:{x:2}
			},
			hover: {
				enable: true,
				hoverText: 'Dentate Gyrus',
				glow: { intensity: 1.15 }
			},
			material: {
				type: 'sss01',
				textures: {
					envMap: 'Brain_Skybox',
					diffuseTex: 'limbic_tex',
					occlusionTex: 'limbic_occlusion_tex'
				}
			},
			leaders: {
				header: {
					text: "Dentate Gyrus"
				},
				details: {
					text: brainparts["Dentate Gyrus"]
					// '<a href="https://www.ncbi.nlm.nih.gov/pubmed/19755107" target="_blank">Saab, B.J., Georgiou, J., Nath, A., Lee, F.J., Wang, M., Michalon, A., Liu, F., Mansuy, I.M., Roder, J.C. (2009) NCS-1 in the dentate gyrus promotes exploration, synaptic plasticity, and rapid acquisition of spatial memory. Neuron, 63(5): 643-56.</a>'
				},
				lines: {
					vertices: {
						centerOffset: {x: 3, y: -0.2, z: 0.5}
					}
				}
			}
		},
		{
			name: 'Hypothalamus',
			label: 'Brain-limbic_system-hypothalamus',
			file: 'Brain-limbic_system-hypothalamus.js',
			className: 'brain-group-parent',
			loadGroup: 3,
			group: false,
			parent: 'Brain-limbic_system',
			subdivide: 1,
			camera: {
				position: {x: 0, y: 0, z: 0},
				azimuth: {y: -0.3},
				altitude: {x: 0.6},
				distance: {z: 20},
				offset:{x:1}
			},
			hover: {
				enable: true,
				hoverText: 'Hypothalamus',
				glow: { intensity: 1.15 }
			},
			material: {
				type: 'sss01',
				textures: {
					envMap: 'Brain_Skybox',
					diffuseTex: 'limbic_tex',
					occlusionTex: 'limbic_occlusion_tex'
				}
			},
			leaders: {
				header: {
					text: "Hypothalamus"
				},
				details: {
				    text: brainparts["Hypothalamus"]
					// '<a href="https://www.ncbi.nlm.nih.gov/pubmed/24290347" target="_blank">Pearson, C.A., Placzek, M. (2013) Development of the Medial Hypothalamus: Forming a Functional Hypothalamic-Neurohypophyseal Interface. Cur Top in Dev Bio., 106: 49-88.</a>'
				},
				lines: {
					vertices: {
						centerOffset: {x: 0, y: 0, z: 0}
					}
				}
			}
		},
		{
			name: 'Thalamus',
			label: 'Brain-thalamus',
			file: 'Brain-thalamus.js',
			className: 'brain-group-parent',
			loadGroup: 4,
			group: false,
			parent: 'Brain',
			subdivide: 1,
			camera: {
				position: {x: 0, y: -1, z: 0},
				azimuth: {y: 0.2},
				altitude: {x: -0.3},
				distance: {z: 25},
				offset:{x:1}
			},
			hover: {
				enable: true,
				hoverText: 'Thalamus',
				glow: { intensity: 1.15 }
			},
			material: {
				type: 'sss01',
				textures: {
					envMap: 'Brain_Skybox',
					diffuseTex: 'external_tex',
					occlusionTex: 'external_occlusion_tex'
				}
			},
			leaders: {
				header: {
					text: "Thalamus"
				},
				details: {
				    text: brainparts["Thalamus"]
					// '<a href="https://www.ncbi.nlm.nih.gov/pubmed/28486176" target="_blank">Nakajima, M., and Halassa, M.M. (2017) Thalamic control of functional cortical connectivity. Current Opinion in Neurobiology, 44:127–131</a>'
				},
				lines: {
					vertices: {
						centerOffset: {x: 1.5, y: 0, z: -0.5}
					}
				}
			}
		},
		{
			name: 'Ventricles',
			label: 'Brain-ventricles',
			file: 'Brain-ventricles.js',
			className: 'brain-group-parent',
			loadGroup: 5,
			group: false,
			parent: 'Brain',
			subdivide: 1,
			camera: {
				position: {x: 0, y: 3, z: 0},
				azimuth: {y: 2},
				altitude: {x: -0.2},
				distance: {z: 35},
				offset: {x:1, y:-3}
			},
			hover: {
				enable: true,
				hoverText: 'Ventricles',
				glow: { intensity: 1.15 }
			},
			material: {
				type: 'sss01',
				textures: {
					envMap: 'Brain_Skybox',
					diffuseTex: 'external_tex',
					occlusionTex: 'external_occlusion_tex'
				}
			},
			leaders: {
				header: {
					text: "Ventricles"
				},
				details: {
				    text: brainparts["Ventricles"]
					// '<a href="https://www.ncbi.nlm.nih.gov/pubmed/22278331" target="_blank">Wright, B.L.C., Lai, J.T.F., Sinclair, A.J. (2012) Cerebrospinal fluid and lumbar puncture: a practical review. J Neurol., 259:1530–1545</a>' +
					// '<a href="https://www.ncbi.nlm.nih.gov/pubmed/16320258" target="_blank">Quiñones-Hinojosa, A., Sanai, N., Soriano-Navarro, M., Gonzalez-Perez, O., Mirzadeh, Z., Gil-Perotin, S., Romero-Rodriguez, R., Berger, M. S., Garcia-Verdugo, J. M. and Alvarez-Buylla, A. (2006) Cellular composition and cytoarchitecture of the adult human subventricular zone: A niche of neural stem cells. J. Comp. Neurol., 494: 415–434.</a>'
				},
				lines: {
					vertices: {
						centerOffset: {x: 0.2, y: 1.8, z: 1}
					}
				}
			}
		},
		{
			name: 'Pituitary Gland',
			label: 'Brain-pituitary_gland',
			file: 'Brain-pituitary_gland.js',
			className: 'brain-group-parent',
			loadGroup: 3,
			group: false,
			parent: 'Brain',
			subdivide: 1,
			camera: {
				position: {x: 0, y: 0, z: 0},
				azimuth: {y: 0.5},
				altitude: {x: 0.2},
				distance: {z: 16},
				offset:{x:1}
			},
			hover: {
				enable: true,
				hoverText: 'Pituitary Gland',
				glow: { intensity: 1.15 }
			},
			material: {
				type: 'sss01',
				textures: {
					envMap: 'Brain_Skybox',
					diffuseTex: 'external_tex',
					occlusionTex: 'external_occlusion_tex'
				}
			},
			leaders: {
				header: {
					text: "Pituitary Gland"
				},
				details: {
				    text: brainparts["Pituitary Gland"]
					// '<a href="https://www.ncbi.nlm.nih.gov/pubmed/28590706" target="_blank">Vankelecom, H. (2016) Pituitary Stem Cells: Quest for Hidden Functions. Chapter in Stem Cells in Neuroendocrinology. Springer, ISBN-13: 978-3-319-41602-1, ISBN-13: 978-3-319-41603-8.</a>'
				},
				lines: {
					vertices: {
						centerOffset: {x: 0, y: -0.5, z: 0}
					}
				}
			}
		},
		{
			name: 'Basal Ganglia',
			label: 'Brain-basal_ganglia',
			className: 'brain-group-parent',
			group: true,
			parent: 'Brain',
			camera: {
				position: {x: 0, y: 0, z: 0},
				azimuth: {y: -0.4},
				altitude: {x: -0.2},
				distance: {z: 32},
				offset:{x:1}
			},
			leaders: {
				header: {
					text: "Basal Ganglia"
				},
				details: {
				    text: brainparts["Basal Ganglia"]
					// '<a href="https://www.ncbi.nlm.nih.gov/pmc/articles/PMC3064519/" target="_blank">Stocco A, Lebiere C, & Anderson, JR. (2010). Conditional Routing of Information to the Cortex: A Model of the Basal Ganglia’s Role in Cognitive Coordination. Psychological Review, 117(2), 541–574.</a>',
				},
				lines: {
					vertices: {
						centerOffset: {x: 1.3, y: 1, z: 1}
					}
				}
			}
		},
		{
			name: 'Caudate Nucleus',
			label: 'Brain-basal_ganglia-caudate_nucleus',
			file: 'Brain-basal_ganglia-caudate_nucleus.js',
			className: 'brain-group-section',
			loadGroup: 4,
			group: false,
			parent: 'Brain-basal_ganglia',
			subdivide: 1,
			camera: {
				position: {x: 0, y: 0, z: 0},
				azimuth: {y: -0.8},
				altitude: {x: -0.2},
				distance: {z: 30},
				offset:{x:1}
			},
			hover: {
				enable: true,
				hoverText: 'Caudate Nucleus',
				glow: { intensity: 1.15 }
			},
			material: {
				type: 'sss01',
				textures: {
					envMap: 'Brain_Skybox',
					diffuseTex: 'basalganglia_tex',
					occlusionTex: 'basalganglia_occlusion_tex'
				}
			},
			leaders: {
				header: {
					text: "Caudate Nucleus (Dorsal Striatum)"
				},
				details: {
				    text:  brainparts["Caudate Nucleus"]
					// '<a href="https://www.ncbi.nlm.nih.gov/pubmed/15772354" target="_blank">Seger CA, Cincotta CM. (2005) The Roles of the Caudate Nucleus in Human Classification Learning. Journal of Neuroscience, 25 (11) 2941-2951.</a>' +
					// '<p> </p><a href="https://www.ncbi.nlm.nih.gov/pubmed/19111791" target="_blank">White NM. (2009) Some highlights of research on the effects of caudate nucleus lesions over the past 200 years. Behavioural Brain Research 199, 3–23.</a>',
				},
				lines: {
					vertices: {
						centerOffset: {x: 1.3, y: 1, z: 1}
					}
				}
			}
		},
		{
			name: 'Globus Pallidus',
			label: 'Brain-basal_ganglia-globus_pallidus',
			file: 'Brain-basal_ganglia-globus_pallidus.js',
			className: 'brain-group-section',
			loadGroup: 4,
			group: false,
			parent: 'Brain-basal_ganglia',
			subdivide: 1,
			camera: {
				position: {x: 0, y: 0, z: 0},
				azimuth: {y: -0.8},
				altitude: {x: 0},
				distance: {z: 30},
				offset:{x:1}
			},
			hover: {
				enable: true,
				hoverText: 'Globus Pallidus',
				glow: { intensity: 1.15 }
			},
			material: {
				type: 'sss01',
				textures: {
					envMap: 'Brain_Skybox',
					diffuseTex: 'basalganglia_tex',
					occlusionTex: 'basalganglia_occlusion_tex'
				}
			},
			leaders: {
				header: {
					text: "Globus Pallidus"
				},
				details: {
				    text: brainparts["Globus Pallidus"]
					// '<a href="https://www.ncbi.nlm.nih.gov/pubmed/28442999" target="_blank">Saga Y, Hoshi E, Tremblay L. (2017) Roles of Multiple Globus Pallidus Territories of Monkeys and Humans in Motivation, Cognition and Action: An Anatomical, Physiological and Pathophysiological Review. Front Neuroanat. 11(30).</a>',
				},
				lines: {
					vertices: {
						centerOffset: {x: 2.5, y: 0, z: 0}
					}
				}
			}
		},
		{
			name: 'Nucleus Accumbens',
			label: 'Brain-basal_ganglia-nucleus_accumbens',
			file: 'Brain-basal_ganglia-nucleus_accumbens.js',
			className: 'brain-group-section',
			loadGroup: 4,
			group: false,
			parent: 'Brain-basal_ganglia',
			camera: {
				position: {x: 0, y: 0, z: 0},
				azimuth: {y: -0.4},
				altitude: {x: 0},
				distance: {z: 18},
				offset:{x:1}
			},
			hover: {
				enable: true,
				hoverText: 'Nucleus Accumbens',
				glow: { intensity: 1.15 }
			},
			material: {
				type: 'sss01',
				textures: {
					envMap: 'Brain_Skybox',
					diffuseTex: 'basalganglia_tex',
					occlusionTex: 'basalganglia_occlusion_tex'
				}
			},
			leaders: {
				header: {
					text: "Nucleus Accumbens (Ventral Striatum)"
				},
				details: {
				    text: brainparts["Nucleus Accumbens"]
					// '<a href="https://www.ncbi.nlm.nih.gov/pubmed/17574681" target="_blank">Ikemoto S. (2007) Dopamine reward circuitry: two projection systems from the ventral midbrain to the nucleus accumbens-olfactory tubercle complex. Brain Res Rev. 56(1): 27-78.</a>',
				},
				lines: {
					vertices: {
						centerOffset: {x: 0.7, y: 0, z: 0}
					}
				}
			}
		},
		{
			name: 'Putamen',
			label: 'Brain-basal_ganglia-putamen',
			file: 'Brain-basal_ganglia-putamen.js',
			className: 'brain-group-section',
			loadGroup: 4,
			group: false,
			parent: 'Brain-basal_ganglia',
			subdivide: 1,
			camera: {
				position: {x: 0, y: 0, z: 0},
				azimuth: {y: -0.4},
				altitude: {x: 0},
				distance: {z: 24},
				offset:{x:1}
			},
			hover: {
				enable: true,
				hoverText: 'Putamen',
				glow: { intensity: 1.15 }
			},
			material: {
				type: 'sss01',
				textures: {
					envMap: 'Brain_Skybox',
					diffuseTex: 'basalganglia_tex',
					occlusionTex: 'basalganglia_occlusion_tex'
				}
			},
			leaders: {
				header: {
					text: "Putamen (Dorsal Striatum)"
				},
				details: {
					text: brainparts["Putamen"]
					// '<a href="https://www.ncbi.nlm.nih.gov/pubmed/9224828" target="_blank">Miyachi S, Hikosaka O, Miyashita K, Karadi Z, Rand MK. (1997) Differential roles of monkey striatum in learning of sequential hand movement. Exp Brain Res. 115: 1.</a>',
				},
				lines: {
					vertices: {
						centerOffset: {x: 3, y: 0, z: 0.5}
					}
				}
			}
		},
		{
			name: 'Substantia Nigra',
			label: 'Brain-basal_ganglia-substantia_nigra',
			file: 'Brain-basal_ganglia-substantia_nigra.js',
			className: 'brain-group-section',
			loadGroup: 4,
			group: false,
			parent: 'Brain-basal_ganglia',
			subdivide: 1,
			camera: {
				position: {x: 0, y: 0, z: 0},
				azimuth: {y: -0.2},
				altitude: {x: 0.2},
				distance: {z: 18},
				offset:{x:1}
			},
			hover: {
				enable: true,
				hoverText: 'Substantia Nigra',
				glow: { intensity: 1.15 }
			},
			material: {
				type: 'sss01',
				textures: {
					envMap: 'Brain_Skybox',
					diffuseTex: 'basalganglia_tex',
					occlusionTex: 'basalganglia_occlusion_tex'
				}
			},
			leaders: {
				header: {
					text: "Substantia Nigra"
				},
				details: {
				    text: brainparts["Substantia Nigra"]
					// '<a href="https://www.ncbi.nlm.nih.gov/pubmed/28765809" target="_blank">Atkinson-Clement, C., Pinto, S., Eusebio, A., Coulon, O.(2017) Diffusion tensor imaging in Parkinson\'s disease: Review and meta-analysis. Neuroimage Clin. 16: 98-110</a>',
				},
				lines: {
					vertices: {
						centerOffset: {x: 0.65, y: 0, z: 0}
					}
				}
			}
		},
		{
			name: 'Subthalamic Nucleus',
			label: 'Brain-basal_ganglia-subthalamic_nucleus',
			file: 'Brain-basal_ganglia-subthalamic_nucleus.js',
			className: 'brain-group-section',
			loadGroup: 4,
			group: false,
			parent: 'Brain-basal_ganglia',
			subdivide: 1,
			camera: {
				position: {x: 0, y: 0, z: 0},
				azimuth: {y: -0.4},
				altitude: {x: 0.4},
				distance: {z: 18},
				offset:{x:1}
			},
			hover: {
				enable: true,
				hoverText: 'Subthalamic Nucleus',
				glow: { intensity: 1.15 }
			},
			material: {
				type: 'sss01',
				textures: {
					envMap: 'Brain_Skybox',
					diffuseTex: 'basalganglia_tex',
					occlusionTex: 'basalganglia_occlusion_tex'
				}
			},
			leaders: {
				header: {
					text: "Subthalamic Nucleus"
				},
				details: {
				    text: brainparts["Subthalamic Nucleus"]
					// '<a href="https://www.ncbi.nlm.nih.gov/pubmed/17962524" target="_blank">Frank, M.J., Samanta, J., Moustafa, A.A., Sherman, S.J. (2007). Hold Your Horses: Impulsivity, Deep Brain Stimulation, and Medication in Parkinsonism. Science, 23: 1309-1312.</a>',
				},
				lines: {
					vertices: {
						centerOffset: {x: 0.5, y: 0, z: 0}
					}
				}
			}
		},
		{
			name: 'Cerebellum',
			label: 'Brain-cerebellum',
			file: 'Brain-cerebellum.js',
			className: 'brain-group-parent',
			loadGroup: 2,
			group: false,
			parent: 'Brain',
			subdivide: 1,
			camera: {
				position: {x: 0, y: 1, z: 0},
				azimuth: {y: Math.PI+0.2},
				altitude: {x: 0.5},
				distance: {z: 40},
				offset: {x:3}
			},
			hover: {
				enable: true,
				hoverText: 'Cerebellum',
				glow: { intensity: 1.15 }
			},
			material: {
				type: 'sss01',
				textures: {
					envMap: 'Brain_Skybox',
					diffuseTex: 'external_tex',
					occlusionTex: 'external_occlusion_tex'
				}
			},
			leaders: {
				header: {
					text: "Cerebellum"
				},
				details: {
				    text: brainparts["Cerebellum"]
					// '<a href="https://www.ncbi.nlm.nih.gov/pmc/articles/PMC2839851/" target="_blank">Herculano-Houzel, S. (2010) Coordinated scaling of cortical and cerebellar numbers of neurons. Front. Neuroanat., Vol. 4.</a>' +
					// '<p> </p><a href="https://www.ncbi.nlm.nih.gov/pubmed/18821439" target="_blank">Saywell, N., and Taylor, D. (2008) The role of the cerebellum in procedural learning—Are there implications for physiotherapists’ clinical practice? Physiotherapy Theory and Practice, 24(5).</a>',
				},
				lines: {
					vertices: {
						centerOffset: {x: 0, y: 0, z: 0}
					}
				}
			}
		},
		{
			name: 'Corpus Callosum',
			label: 'Brain-corpus_callosum',
			file: 'Brain-corpus_callosum.js',
			className: 'brain-group-parent',
			loadGroup: 6,
			group: false,
			parent: 'Brain',
			subdivide: 1,
			camera: {
				position: {x: 0, y: -1, z: -1},
				azimuth: {y: Math.PI/2},
				altitude: {x: -0.2},
				distance: {z: 38},
				offset: {x: 4}
			},
			hover: {
				enable: true,
				hoverText: 'Corpus Callosum',
				glow: { intensity: 1.15 }
			},
			material: {
				type: 'sss01',
				textures: {
					envMap: 'Brain_Skybox',
					diffuseTex: 'external_tex',
					occlusionTex: 'external_occlusion_tex'
				}
			},
			leaders: {
				header: {
					text: "Corpus Callosum"
				},
				details: {
				    text: brainparts["Corpus Callosum"]
					// '<a href="https://www.ncbi.nlm.nih.gov/pubmed/20720105" target="_blank">Luders, E., Thompson, P.M., Toga, A.W. (2010) The Development of the Corpus Callosum in the Healthy Human Brain. J Neurosci, 30(33): 10985-10990.</a>',
				},
				lines: {
					vertices: {
						centerOffset: {x: 0, y: 1.3, z: 0}
					}
				}
			}
		},
		{
			name: 'Olfactory Bulb',
			label: 'Brain-olfactory_bulb',
			file: 'Brain-olfactory_bulb.js',
			className: 'brain-group-parent',
			loadGroup: 7,
			group: false,
			parent: 'Brain',
			camera: {
				position: {x: 0, y: -1, z: -1},
				azimuth: {y: 0.3},
				altitude: {x: 0.2},
				distance: {z: 24},
				offset:{x:1}
			},
			hover: {
				enable: true,
				hoverText: 'Olfactory Bulb',
				glow: { intensity: 1.15 }
			},
			material: {
				type: 'sss01',
				textures: {
					envMap: 'Brain_Skybox',
					diffuseTex: 'nerves_tex',
					occlusionTex: 'nerves_occlusion_tex'
				}
			},
			leaders: {
				header: {
					text: "Olfactory Bulb"
				},
				details: {
				    text: brainparts["Olfactory Bulb"]
					// '<a href="https://www.ncbi.nlm.nih.gov/pubmed/28596977" target="_blank">Hardy, D., and Saghatelyan, A. (2017) Different forms of structural plasticity in the adult olfactory bulb. Neurogenesis, 4(1).</a>'
				},
				lines: {
					vertices: {
						centerOffset: {x: 0.4, y: 0, z: 0.4}
					}
				}
			}
		},
		{
			name: 'Cranial Nerves',
			label: 'Brain-cranial_nerves',
			className: 'brain-group-parent',
			group: true,
			parent: 'Brain',
			camera: {
				position: {x: 0, y: 1.5, z: 0},
				azimuth: {y: 0},
				altitude: {x: 0.5},
				distance: {z: 34},
				offset:{x:1,y:-1}
			},
			leaders: {
				header: {text: 'Cranial Nerves'},
				details: {
				    text: brainparts["Cranial Nerves"]
					// '<a href="https://www.ncbi.nlm.nih.gov/books/NBK10799/" target="_blank">Purves, D., Augustine, G.J., Fitzpatrick, D., Katz, L.C., LaMantia, A.S., McNamara, J.O., and Williams, S.M. (2001) The Organization of the Nervous System (Chapter 1). Neuroscience, Second Edition. Sinauer Associates, Inc. ISBN-10: 0-87893-742-0</a>'
				},
				lines: {alphas: [0, 0, 0]}
			}
		},
		{
			name: 'Cranial Nerve I Olfactory',
			label: 'Brain-cranial_nerves-cranial_nerve_I_olfactory',
			file: 'Brain-cranial_nerves-cranial_nerve_I_olfactory.js',
			className: 'brain-group-section',
			loadGroup: 6,
			group: false,
			parent: 'Brain-cranial_nerves',
			camera: {
				position: {x: 0, y: 0, z: 0},
				azimuth: {y: 0.2},
				altitude: {x: 0.7},
				distance: {z: 28},
				offset:{x:1}
			},
			hover: {
				enable: true,
				hoverText: 'Cranial Nerve I Olfactory',
				glow: { intensity: 1.15 }
			},
			material: {
				type: 'sss01',
				textures: {
					envMap: 'Brain_Skybox',
					diffuseTex: 'nerves_tex',
					occlusionTex: 'nerves_occlusion_tex'
				}
			},
			leaders: {
				header: {
					text: "Cranial Nerve I Olfactory"
				},
				details: {
				    text: brainparts["Cranial Nerve I Olfactory"]
					// '<a href="https://www.ncbi.nlm.nih.gov/books/NBK10799/" target="_blank">Purves, D., Augustine, G.J., Fitzpatrick, D., Katz, L.C., LaMantia, A.S., McNamara, J.O., and Williams, S.M. (2001) The Organization of the Nervous System (Chapter 1). Neuroscience, Second Edition. Sinauer Associates, Inc. ISBN-10: 0-87893-742-0</a>'
				},
				lines: {
					vertices: {
						centerOffset: {x: 0.5, y: -0.3, z: 0}
					}
				}
			}
		},
		{
			name: 'Cranial Nerve II Optic',
			label: 'Brain-cranial_nerves-cranial_nerve_II_optic',
			file: 'Brain-cranial_nerves-cranial_nerve_II_optic.js',
			className: 'brain-group-section',
			loadGroup: 6,
			group: false,
			parent: 'Brain-cranial_nerves',
			camera: {
				position: {x: 0, y: 0, z: 0},
				azimuth: {y: 0.1},
				altitude: {x: 0.3},
				distance: {z: 26},
				offset:{x:1}
			},
			hover: {
				enable: true,
				hoverText: 'Cranial Nerve II Optic',
				glow: { intensity: 1.15 }
			},
			material: {
				type: 'sss01',
				textures: {
					envMap: 'Brain_Skybox',
					diffuseTex: 'nerves_tex',
					occlusionTex: 'nerves_occlusion_tex'
				}
			},
			leaders: {
				header: {
					text: "Cranial Nerve II Optic"
				},
				details: {
				    text: brainparts["Cranial Nerve II Olfactory"]
					// '<a href="https://www.ncbi.nlm.nih.gov/books/NBK10799/" target="_blank">Purves, D., Augustine, G.J., Fitzpatrick, D., Katz, L.C., LaMantia, A.S., McNamara, J.O., and Williams, S.M. (2001) The Organization of the Nervous System (Chapter 1). Neuroscience, Second Edition. Sinauer Associates, Inc. ISBN-10: 0-87893-742-0</a>'
				},
				lines: {
					vertices: {
						centerOffset: {x: 0, y: -0.1, z: 0.7}
					}
				}
			}
		},
		{
			name: 'Cranial Nerve III Oculomotor',
			label: 'Brain-cranial_nerves-cranial_nerve_III_oculomotor',
			file: 'Brain-cranial_nerves-cranial_nerve_III_oculomotor.js',
			className: 'brain-group-section',
			loadGroup: 6,
			group: false,
			parent: 'Brain-cranial_nerves',
			camera: {
				position: {x: 0, y: 0, z: 0},
				azimuth: {y: 0},
				altitude: {x: 0.4},
				distance: {z: 22},
				offset:{x:1}
			},
			hover: {
				enable: true,
				hoverText: 'Cranial Nerve III Oculomotor',
				glow: { intensity: 1.15 }
			},
			material: {
				type: 'sss01',
				textures: {
					envMap: 'Brain_Skybox',
					diffuseTex: 'nerves_tex',
					occlusionTex: 'nerves_occlusion_tex'
				}
			},
			leaders: {
				header: {
					text: "Cranial Nerve III Oculomotor"
				},
				details: {
				    text: brainparts["Cranial Nerve III Oculomotor"]
					// '<a href="https://www.ncbi.nlm.nih.gov/books/NBK10799/" target="_blank">Purves, D., Augustine, G.J., Fitzpatrick, D., Katz, L.C., LaMantia, A.S., McNamara, J.O., and Williams, S.M. (2001) The Organization of the Nervous System (Chapter 1). Neuroscience, Second Edition. Sinauer Associates, Inc. ISBN-10: 0-87893-742-0</a>'
				},
				lines: {
					vertices: {
						centerOffset: {x: 0.1, y: -0.1, z: -0.2}
					}
				}
			}
		},
		{
			name: 'Cranial Nerve IV Trochlear',
			label: 'Brain-cranial_nerves-cranial_nerve_IV_trochlear',
			file: 'Brain-cranial_nerves-cranial_nerve_IV_trochlear.js',
			className: 'brain-group-section',
			loadGroup: 6,
			group: false,
			parent: 'Brain-cranial_nerves',
			camera: {
				position: {x: 0, y: 0, z: 0},
				azimuth: {y: 0.3},
				altitude: {x: 0.5},
				distance: {z: 16},
				offset:{x:1}
			},
			hover: {
				enable: true,
				hoverText: 'Cranial Nerve IV Trochlear',
				glow: { intensity: 1.15 }
			},
			material: {
				type: 'sss01',
				textures: {
					envMap: 'Brain_Skybox',
					diffuseTex: 'nerves_tex',
					occlusionTex: 'nerves_occlusion_tex'
				}
			},
			leaders: {
				header: {
					text: "Cranial Nerve IV Trochlear"
				},
				details: {
				    text: brainparts["Cranial Nerve IV Trochlear"]
					// '<a href="https://www.ncbi.nlm.nih.gov/books/NBK10799/" target="_blank">Purves, D., Augustine, G.J., Fitzpatrick, D., Katz, L.C., LaMantia, A.S., McNamara, J.O., and Williams, S.M. (2001) The Organization of the Nervous System (Chapter 1). Neuroscience, Second Edition. Sinauer Associates, Inc. ISBN-10: 0-87893-742-0</a>'
				},
				lines: {
					vertices: {
						centerOffset: {x: 1.1, y: -0.25, z: -0.18}
					}
				}
			}
		},
		{
			name: 'Cranial Nerve V Trigeminal',
			label: 'Brain-cranial_nerves-cranial_nerve_V_trigeminal',
			file: 'Brain-cranial_nerves-cranial_nerve_V_trigeminal.js',
			className: 'brain-group-section',
			loadGroup: 6,
			group: false,
			parent: 'Brain-cranial_nerves',
			camera: {
				position: {x: 0, y: 0, z: 0},
				azimuth: {y: 0.3},
				altitude: {x: 0.4},
				distance: {z: 24},
				offset:{x:1}
			},
			hover: {
				enable: true,
				hoverText: 'Cranial Nerve V Trigeminal',
				glow: { intensity: 1.15 }
			},
			material: {
				type: 'sss01',
				textures: {
					envMap: 'Brain_Skybox',
					diffuseTex: 'nerves_tex',
					occlusionTex: 'nerves_occlusion_tex'
				}
			},
			leaders: {
				header: {
					text: "Cranial Nerve V Trigeminal"
				},
				details: {
				    text: brainparts["Cranial Nerve V Trigeminal"]
					// '<a href="https://www.ncbi.nlm.nih.gov/books/NBK10799/" target="_blank">Purves, D., Augustine, G.J., Fitzpatrick, D., Katz, L.C., LaMantia, A.S., McNamara, J.O., and Williams, S.M. (2001) The Organization of the Nervous System (Chapter 1). Neuroscience, Second Edition. Sinauer Associates, Inc. ISBN-10: 0-87893-742-0</a>'
				},
				lines: {
					vertices: {
						centerOffset: {x: 2, y: 0.15, z: -0.1}
					}
				}
			}
		},
		{
			name: 'Cranial Nerve VI Abducens',
			label: 'Brain-cranial_nerves-cranial_nerve_VI_abducens',
			file: 'Brain-cranial_nerves-cranial_nerve_VI_abducens.js',
			className: 'brain-group-section',
			loadGroup: 6,
			group: false,
			parent: 'Brain-cranial_nerves',
			camera: {
				position: {x: 0, y: 0, z: 0},
				azimuth: {y: 0.1},
				altitude: {x: 0.3},
				distance: {z: 18},
				offset:{x:1}
			},
			hover: {
				enable: true,
				hoverText: 'Cranial Nerve VI Abducens',
				glow: { intensity: 1.15 }
			},
			material: {
				type: 'sss01',
				textures: {
					envMap: 'Brain_Skybox',
					diffuseTex: 'nerves_tex',
					occlusionTex: 'nerves_occlusion_tex'
				}
			},
			leaders: {
				header: {
					text: "Cranial Nerve VI Abducens"
				},
				details: {
				    text: brainparts["Cranial Nerve VI Abducens"]
					// '<a href="https://www.ncbi.nlm.nih.gov/books/NBK10799/" target="_blank">Purves, D., Augustine, G.J., Fitzpatrick, D., Katz, L.C., LaMantia, A.S., McNamara, J.O., and Williams, S.M. (2001) The Organization of the Nervous System (Chapter 1). Neuroscience, Second Edition. Sinauer Associates, Inc. ISBN-10: 0-87893-742-0</a>'
				},
				lines: {
					vertices: {
						centerOffset: {x: 0.55, y: -0.1, z: 0}
					}
				}
			}
		},
		{
			name: 'Cranial Nerve VII Facial',
			label: 'Brain-cranial_nerves-cranial_nerve_VII_facial',
			file: 'Brain-cranial_nerves-cranial_nerve_VII_facial.js',
			className: 'brain-group-section',
			loadGroup: 6,
			group: false,
			parent: 'Brain-cranial_nerves',
			camera: {
				position: {x: 0, y: 0, z: 0},
				azimuth: {y: 0.4},
				altitude: {x: 0.2},
				distance: {z: 20},
				offset:{x:1}
			},
			hover: {
				enable: true,
				hoverText: 'Cranial Nerve VII Facial',
				glow: { intensity: 1.15 }
			},
			material: {
				type: 'sss01',
				textures: {
					envMap: 'Brain_Skybox',
					diffuseTex: 'nerves_tex',
					occlusionTex: 'nerves_occlusion_tex'
				}
			},
			leaders: {
				header: {
					text: "Cranial Nerve VII Facial"
				},
				details: {
				    text: brainparts["Cranial Nerve VII Facial"]
					// '<a href="https://www.ncbi.nlm.nih.gov/books/NBK10799/" target="_blank">Purves, D., Augustine, G.J., Fitzpatrick, D., Katz, L.C., LaMantia, A.S., McNamara, J.O., and Williams, S.M. (2001) The Organization of the Nervous System (Chapter 1). Neuroscience, Second Edition. Sinauer Associates, Inc. ISBN-10: 0-87893-742-0</a>'
				},
				lines: {
					vertices: {
						centerOffset: {x: 1.4, y: -0.1, z: -0.2}
					}
				}
			}
		},
		{
			name: 'Cranial Nerve VIII Vestibulocochlear',
			label: 'Brain-cranial_nerves-cranial_nerve_VIII_vestibulocochlear',
			file: 'Brain-cranial_nerves-cranial_nerve_VIII_vestibulocochlear.js',
			className: 'brain-group-section',
			loadGroup: 6,
			group: false,
			parent: 'Brain-cranial_nerves',
			camera: {
				position: {x: 0, y: 0, z: 0},
				azimuth: {y: 0.3},
				altitude: {x: 0.2},
				distance: {z: 22},
				offset:{x:1}
			},
			hover: {
				enable: true,
				hoverText: 'Cranial Nerve VIII Vestibulocochlear',
				glow: { intensity: 1.15 }
			},
			material: {
				type: 'sss01',
				textures: {
					envMap: 'Brain_Skybox',
					diffuseTex: 'nerves_tex',
					occlusionTex: 'nerves_occlusion_tex'
				}
			},
			leaders: {
				header: {
					text: "Cranial Nerve VIII Vestibulocochlear"
				},
				details: {
				    text: brainparts["Cranial Nerve VIII Vestibulocochlear"]
					// '<a href="https://www.ncbi.nlm.nih.gov/books/NBK10799/" target="_blank">Purves, D., Augustine, G.J., Fitzpatrick, D., Katz, L.C., LaMantia, A.S., McNamara, J.O., and Williams, S.M. (2001) The Organization of the Nervous System (Chapter 1). Neuroscience, Second Edition. Sinauer Associates, Inc. ISBN-10: 0-87893-742-0</a>'
				},
				lines: {
					vertices: {
						centerOffset: {x: 1.4, y: -0.1, z: -0.4}
					}
				}
			}
		},
		{
			name: 'Cranial Nerve IX Glossopharyngeal',
			label: 'Brain-cranial_nerves-cranial_nerve_IX_glossopharyngeal',
			file: 'Brain-cranial_nerves-cranial_nerve_IX_glossopharyngeal.js',
			className: 'brain-group-section',
			loadGroup: 6,
			group: false,
			parent: 'Brain-cranial_nerves',
			camera: {
				position: {x: 0, y: 0, z: 0},
				azimuth: {y: 0.8},
				altitude: {x: 0.1},
				distance: {z: 16},
				offset:{x:1}
			},
			hover: {
				enable: true,
				hoverText: 'Cranial Nerve IX Glossopharyngeal',
				glow: { intensity: 1.15 }
			},
			material: {
				type: 'sss01',
				textures: {
					envMap: 'Brain_Skybox',
					diffuseTex: 'nerves_tex',
					occlusionTex: 'nerves_occlusion_tex'
				}
			},
			leaders: {
				header: {
					text: "Cranial Nerve IX Glossopharyngeal"
				},
				details: {
				    text: brainparts["Cranial Nerve IX Glossopharyngeal"]
					// '<a href="https://www.ncbi.nlm.nih.gov/books/NBK10799/" target="_blank">Purves, D., Augustine, G.J., Fitzpatrick, D., Katz, L.C., LaMantia, A.S., McNamara, J.O., and Williams, S.M. (2001) The Organization of the Nervous System (Chapter 1). Neuroscience, Second Edition. Sinauer Associates, Inc. ISBN-10: 0-87893-742-0</a>'
				},
				lines: {
					vertices: {
						centerOffset: {x: 1.4, y: -0.03, z: 0.03}
					}
				}
			}
		},
		{
			name: 'Cranial Nerve X Vagus',
			label: 'Brain-cranial_nerves-cranial_nerve_X_vagus',
			file: 'Brain-cranial_nerves-cranial_nerve_X_vagus.js',
			className: 'brain-group-section',
			loadGroup: 6,
			group: false,
			parent: 'Brain-cranial_nerves',
			camera: {
				position: {x: 0, y: 0, z: 0},
				azimuth: {y: 0.05},
				altitude: {x: 0},
				distance: {z: 18},
				offset:{x:1}
			},
			hover: {
				enable: true,
				hoverText: 'Cranial Nerve X Vagus',
				glow: { intensity: 1.15 }
			},
			material: {
				type: 'sss01',
				textures: {
					envMap: 'Brain_Skybox',
					diffuseTex: 'nerves_tex',
					occlusionTex: 'nerves_occlusion_tex'
				}
			},
			leaders: {
				header: {
					text: "Cranial Nerve X Vagus"
				},
				details: {
				    text: brainparts["Cranial Nerve X Vagus"]
					// '<a href="https://www.ncbi.nlm.nih.gov/books/NBK10799/" target="_blank">Purves, D., Augustine, G.J., Fitzpatrick, D., Katz, L.C., LaMantia, A.S., McNamara, J.O., and Williams, S.M. (2001) The Organization of the Nervous System (Chapter 1). Neuroscience, Second Edition. Sinauer Associates, Inc. ISBN-10: 0-87893-742-0</a>'
				},
				lines: {
					vertices: {
						centerOffset: {x: 1.6, y: 0.2, z: 0}
					}
				}
			}
		},
		{
			name: 'Cranial Nerve XI Accessory',
			label: 'Brain-cranial_nerves-cranial_nerve_XI_accessory',
			file: 'Brain-cranial_nerves-cranial_nerve_XI_accessory.js',
			className: 'brain-group-section',
			loadGroup: 6,
			group: false,
			parent: 'Brain-cranial_nerves',
			camera: {
				position: {x: 0, y: 1, z: 0},
				azimuth: {y: 0.1},
				altitude: {x: 0.3},
				distance: {z: 22},
				offset:{x:1}
			},
			hover: {
				enable: true,
				hoverText: 'Cranial Nerve XI Accessory',
				glow: { intensity: 1.15 }
			},
			material: {
				type: 'sss01',
				textures: {
					envMap: 'Brain_Skybox',
					diffuseTex: 'nerves_tex',
					occlusionTex: 'nerves_occlusion_tex'
				}
			},
			leaders: {
				header: {
					text: "Cranial Nerve XI Accessory"
				},
				details: {
					text: '<p>The accessory nerve controls shoulder and neck muscles.</p>'
					// '<a href="https://www.ncbi.nlm.nih.gov/books/NBK10799/" target="_blank">Purves, D., Augustine, G.J., Fitzpatrick, D., Katz, L.C., LaMantia, A.S., McNamara, J.O., and Williams, S.M. (2001) The Organization of the Nervous System (Chapter 1). Neuroscience, Second Edition. Sinauer Associates, Inc. ISBN-10: 0-87893-742-0</a>'
				},
				lines: {
					vertices: {
						centerOffset: {x: 1.28, y: -0.1, z: -0.25}
					}
				}
			}
		},
		{
			name: 'Cranial Nerve XII Hypoglossal',
			label: 'Brain-cranial_nerves-cranial_nerve_XII_hypoglossal',
			file: 'Brain-cranial_nerves-cranial_nerve_XII_hypoglossal.js',
			className: 'brain-group-section',
			loadGroup: 6,
			group: false,
			parent: 'Brain-cranial_nerves',
			camera: {
				position: {x: 0, y: 0, z: 0},
				azimuth: {y: 0.05},
				altitude: {x: 0.3},
				distance: {z: 18},
				offset:{x:1}
			},
			hover: {
				enable: true,
				hoverText: 'Cranial Nerve XII Hypoglossal',
				glow: { intensity: 1.15 }
			},
			material: {
				type: 'sss01',
				textures: {
					envMap: 'Brain_Skybox',
					diffuseTex: 'nerves_tex',
					occlusionTex: 'nerves_occlusion_tex'
				}
			},
			leaders: {
				header: {
					text: "Cranial Nerve XII Hypoglossal"
				},
				details: {
					text: '<p>The hypoglossal nerve controls muscles in the tongue.</p>'
					// '<a href="https://www.ncbi.nlm.nih.gov/books/NBK10799/" target="_blank">Purves, D., Augustine, G.J., Fitzpatrick, D., Katz, L.C., LaMantia, A.S., McNamara, J.O., and Williams, S.M. (2001) The Organization of the Nervous System (Chapter 1). Neuroscience, Second Edition. Sinauer Associates, Inc. ISBN-10: 0-87893-742-0</a>'
				},
				lines: {
					vertices: {
						centerOffset: {x: 0.95, y: 0.1, z: 0.1}
					}
				}
			}
		}

	],




	// CAMERA

	camera: {
		name: 'cam_PERSP',
		position: {x: 0, y: 3.0, z: 0},
		azimuth: 0.2,
		altitude: 0.3,
		distance: 54,
		near: 0.5,
		far: 200,
		viewingAngle: 30,

		controls: {
			enabled: true,
			orbit: {
				speed: {
					desktop: 1,
					mobile: 1
				}
			},
			zoom : {
				enabled: true,
				speed: {
					desktop: 1,
					mobile: 0.7
				},
				min: 3,
				max: 100
			},
			keys: {
				enabled: true,
				speed: 1.2,
				easing: TWEEN.Easing.Sinusoidal.InOut
			},
			mousewheel: {
				enabled: true,
				speed: 0.05
			},
			damping: {
				enabled: true,
				easing: TWEEN.Easing.Quintic.Out,
				time: { //ms
					desktop: 1000,
					// desktop: 750,
					// mobile: 1,
					mobile: 500
				}
			},
			clickThreshold: 1,// this is the amount someone has to drag (mouse or touch move, before it disables the hotspot click)
			limit: {
				up: Math.PI * 0.5 - 0.5,
				down: -Math.PI * 0.5 + 0.5
			}

		}

	},


	// VIGNETTE
	vignette: {
		resolution: 256,
		color: 0x000000,
		innerPosition: 0.3,
		innerOpacity: 0,
		outerPosition: 0.9,
		outerOpacity: 0.6,
		defaultDirection: "front",
		directionMapping: {
			front: {
				rotation: {x: -Math.PI/2, y: 0, z: 0},
				offsetAxis: {h: '-z', v: '-x'}
			},
			//front: {x: -Math.PI/2, y: 0, z: 0},
			back: {
				rotation: {x: -Math.PI/2, y: 0, z: Math.PI},
				offsetAxis: {h: 'z', v: 'x'}
			},
			left: {
				rotation: {x: -Math.PI/2, y: 0, z: Math.PI/2},
				offsetAxis: {h: 'z', v: 'y'}
			},
			right: {
				rotation: {x: -Math.PI/2, y: 0, z: -Math.PI/2},
				offsetAxis: {h: 'z', v: 'x'}
			},
			up: {
				rotation: {x: -Math.PI, y: 0, z: 0},
				offsetAxis: {h: 'y', v: 'x'}
			},
			down: {
				rotation: {x: 0, y: 0, z: 0},
				offsetAxis: {h: 'y', v: 'x'}
			},
		},
		visible: true,
		canvasVisible: false
	},




	// POST-PROCESSING
	postProcessing: {
		enabled: false,
		bloomPass: {
			enabled: true,
			bloom: 0.8
		},
		aaPass: {
			enabled: true
		}
	}

}