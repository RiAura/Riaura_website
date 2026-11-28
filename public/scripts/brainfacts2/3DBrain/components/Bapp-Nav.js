Bapp.Components.Nav = function (options) {

	var self = this;

	var PI = Math.PI;
	var PIon2 = Math.PI * 0.5;
	var PI2 = Math.PI * 2;

	this.scene = options.scene;
	this.container = options.container;
	this.controller = options.controller;
	this.settings = options.settings;

	this.mouse = new THREE.Vector2(); // http://threejs.org/docs/#Reference/Math/Vector2
	this.touch = new THREE.Vector2();
	this.subsectionExplodeCenter = new THREE.Vector3(0, 15, 0);
	this.cursor360 = 'url(/images/360_cursor.cur), url(' + 'assetsDirectory' + '/images/360_cursor.png), pointer';
	//this.cursor360 = 'url(' + assetsDirectory + '/images/360_cursor.png), pointer';
	this.raycaster = new THREE.Raycaster(); // http://threejs.org/docs/#Reference/Core/Raycaster, https://en.wikipedia.org/wiki/Ray_casting
	this.intersectArray = [];
	this.events = {
		// click: new Event('pappClick')
	};

	this.tweens = {
		camera: {},
		materials: {},
		explode: false
	};

	this.states = {

		hover: {
			enabled: false,
			current: false,
			exitOptions: false
		},

		explode: {
			focusGroup: false,
			explodeArray: [],
			distance: {
				current: 0
			}
		},

		click: {
			enabled: false
		},

		tweens: {
			navigation: []
		},

		queue: false,

		focus: false,

		camState: -1,

		fullscreen: {
			enabled: true,
			current: false,
			vendor: null,
			key: null
		},

		zoomed: false,
		annotateMode: {
			active: false,
			editing: false,
			displaying: false,
			touchDown: false,
			annotations: []
		},

		subsections: {
			cerebral_hemisphere: {
				left: {
					material: false,
					alphaMapA: false,
					alphaMapB: false,
					currentAlphaMap: 'alphaMapA',
					highlighted: false
				},
				right: {
					material: false,
					alphaMapA: false,
					alphaMapB: false,
					currentAlphaMap: 'alphaMapA',
					highlighted: false
				}
			}
		}



	}

	this.build = function () {

		getFullscreenVendor();
		this.addControls();
		this.enableControls(true);
		buildTweens();

		console.log('Nav: Interactive Navigation Ready.');

	};


	var mousemove = function (event) {

		// we should work out the logic for what functions get called depending on the current state
		// console.log('MOUSEMOVE');

		if (!self.states.hover.enabled || !self.intersectArray.length) return;


		self.mouse.x = (event.offsetX / self.scene.renderer.domElement.clientWidth) * 2 - 1;
		self.mouse.y = -(event.offsetY / self.scene.renderer.domElement.clientHeight) * 2 + 1;
		// console.log(event);
		self.raycaster.setFromCamera(self.mouse, self.scene.camera);

		var intersectList = self.states.annotateMode.active ? self.states.currentFocus.focusArray : self.intersectArray;
		var intersects = self.raycaster.intersectObjects(intersectList);

		// console.log('camstate', self.states.camState);
		if (self.states.hover.current && self.states.camState !== -1) {
			var exitOpts = self.buildHoverExitOptions();
			self.handleHoverExit(exitOpts, true);
			return;
		}


		if (intersects.length === 0) {

			// we didnt intersect anything

			if (self.states.annotateMode.active && !self.states.annotateMode.editing && !self.states.annotateMode.displaying) {
				self.handleAnnotateExit();
				return;
			}

			if (self.states.hover.current) {
				var exitOpts = self.buildHoverExitOptions();
				self.handleHoverExit(exitOpts, true);
			}

		}

		else if (intersects.length > 0) {

			var firstIntersection = intersects[0];

			if (self.states.annotateMode.active && !self.states.annotateMode.editing && !self.states.annotateMode.displaying) {

				self.handleAnnotateEnter(firstIntersection);
				return;

			}

			var iObject = firstIntersection.object;

			var newIntersection = iObject.name !== self.states.hover.current.name;
			// if (newIntersection) console.log('new intersection!');

			// if currently hovering, call exit function first
			if (self.states.hover.current && newIntersection) {
				var exitOpts = self.buildHoverExitOptions();
				self.handleHoverExit(exitOpts, true);
			}


			if (self.states.camState === -1 && iObject.sectionData && iObject.sectionData.hover.enable) {
				var enterOpts = self.buildHoverEnterOptions(iObject, newIntersection, event);
				self.handleHoverEnter(enterOpts, iObject, true);
			}

		}

	};

	var mouseup = function (event) {

		if (self.states.camState !== -1 || !self.states.click.enabled) return;


		// if (typeof(self.controls[self.states.controlState]) !== 'undefined') {
		// 	self.controls[self.states.controlState].onMouseUp();
		// };

		self.mouse.x = (event.offsetX / self.scene.renderer.domElement.clientWidth) * 2 - 1;
		self.mouse.y = -(event.offsetY / self.scene.renderer.domElement.clientHeight) * 2 + 1;

		// console.log('clientX', event.clientX);
		// console.log('clientWidth', self.scene.renderer.domElement.clientWidth);
		// console.log('mouseX', self.mouse.x);


		self.raycaster.setFromCamera(self.mouse, self.scene.camera);

		var intersectList = self.states.annotateMode.active ? self.states.currentFocus.focusArray : self.intersectArray;
		var intersects = self.raycaster.intersectObjects(intersectList);


		if (intersects.length > 0) {

			var firstIntersection = intersects[0];


			if (self.states.annotateMode.active) {

				if (self.states.annotateMode.editing) return;

				if (self.states.annotateMode.displaying) {
					self.setAnnotateMode(false);
				}
				else {
					self.handleAnnotateClick(firstIntersection);
				}

				// if (self.states.annotateMode.editing  && self.states.annotateMode.displaying)
				return;
			}

			// rather than directly updating the hash, lets trigger the chosen menu
			if (self.controller.instances[self.controller.routerInstanceId]) {
				self.UI.triggerChosenChange(firstIntersection.object.name);
			}

		}
		else {

			if (self.states.annotateMode.active) {
				// exit annotation mode if we click outside and we're not currently creating an annotation

				self.setAnnotateMode(false);

			}

		}


	};

	var touchup = function (event) {

		// console.log(-( event.changedTouches[0].pageY / self.scene.renderer.domElement.clientHeight ) * 2 + 1);
		// console.log(event.changedTouches[0].pageY);
		// return;
		if (self.states.camState !== -1) return;
		// console.log(event.changedTouches[0].pageX);
		if (self.states.annotateMode.touchDown) self.states.annotateMode.touchDown = false;

		if (event.changedTouches.length) {

			var marginTop = 104;

			self.touch.x = (event.changedTouches[0].pageX / self.scene.renderer.domElement.clientWidth) * 2 - 1;
			self.touch.y = -((event.changedTouches[0].pageY - marginTop) / self.scene.renderer.domElement.clientHeight) * 2 + 1;

			self.raycaster.setFromCamera(self.touch, self.scene.camera);

			var intersectList = self.states.annotateMode.active ? self.states.currentFocus.focusArray : self.intersectArray;
			var intersects = self.raycaster.intersectObjects(intersectList);

			if (intersects.length > 0) {


				if (self.states.annotateMode.active) {

					if (self.states.annotateMode.editing) return;

					if (self.states.annotateMode.displaying) {
						self.setAnnotateMode(false);
					}
					else {
						self.handleAnnotateClick(intersects[0]);
					}

					return;
				}



				var touchedObj = intersects[0].object;

				// rather than directly updating the hash, lets trigger the chosen menu

				if (self.controller.instances[self.controller.routerInstanceId]) {

					self.UI.triggerChosenChange(touchedObj.name);

				}

			}

			else if (self.states.annotateMode.active) {
				// exit annotation mode if we click outside and we're not currently creating an annotation

				self.setAnnotateMode(false);

			}

			// self.setCamState(-1);

		}



	};

	var touchdown = function (event) {

		// this is exclusively for annotating

		if (event.changedTouches.length) {

			var marginTop = 104;

			self.touch.x = (event.changedTouches[0].pageX / self.scene.renderer.domElement.clientWidth) * 2 - 1;
			self.touch.y = -((event.changedTouches[0].pageY - marginTop) / self.scene.renderer.domElement.clientHeight) * 2 + 1;

			self.raycaster.setFromCamera(self.touch, self.scene.camera);

			var intersects = self.raycaster.intersectObjects(self.states.currentFocus.focusArray);

			if (intersects.length > 0) {

				if (self.states.annotateMode.active && !self.states.annotateMode.editing && !self.states.annotateMode.displaying) {

					self.handleAnnotateEnter(intersects[0]);
					self.states.annotateMode.touchDown = true;
					return;

				}

				// var touc hedObj = intersects[0].object;
				// console.log(touchedObj);

				// rather than directly updating the hash, lets trigger the chosen menu

			}

		}

	};

	var touchmove = function (event) {

		if (self.states.annotateMode.touchDown && event.changedTouches.length) {

			var marginTop = 104;

			self.touch.x = (event.changedTouches[0].pageX / self.scene.renderer.domElement.clientWidth) * 2 - 1;
			self.touch.y = -((event.changedTouches[0].pageY - marginTop) / self.scene.renderer.domElement.clientHeight) * 2 + 1;

			self.raycaster.setFromCamera(self.touch, self.scene.camera);

			var intersects = self.raycaster.intersectObjects(self.states.currentFocus.focusArray);

			if (intersects.length > 0) {

				if (self.states.annotateMode.touchDown) {

					self.handleAnnotateEnter(intersects[0]);

				}

			}

		}

	};

	this.addControls = function () {

		var config = Bapp.Config.camera.controls;

		if (!config.enabled) return;


		this.controls = new THREE.OrbitControls(this);

		this.controls.mobile = this.settings.user.mobile;

		// apply controls settings as determined by config
		var controlConfig = Bapp.Config.camera.controls;

		for (var property in controlConfig) {
			this.controls[property] = controlConfig[property];
		}

		// both angle are measured from top in radians (~6.3 in a full circle)
		//this.controls.minPolarAngle = (Math.PI/2) - 0.3;
		//this.controls.maxPolarAngle = (Math.PI/2) + 0.1;
		//this.controls.minAzimuthAngle = -1; // radians
		//this.controls.maxAzimuthAngle = 1;

		this.controls.init();

		this.controls.hasEventListener('start')

	};

	this.glowMaterial = function (objectArray, value, glowMesh) {

		// if glowmesh is passed, we glow it. if not, everything is default
		var gValue = value || 1.15;
		var defaultValue = 1;

		objectArray.forEach(function (mesh) {
			if (mesh.material.uniforms.glow) {
				mesh.material.uniforms.glow.value = (glowMesh && glowMesh.name === mesh.name) ? gValue : defaultValue;
			}
		});

	};

	this.updateHoverText = function (display, text, posX, posY) {

		if (this.UI.hoverTextEl) {

			this.UI.hoverTextEl.style.display = display;
			if (text) this.UI.hoverTextEl.innerText = text;

			if (posX || posY) {
				self.UI.hoverTextEl.style.left = posX + 'px';
				self.UI.hoverTextEl.style.top = posY + 'px';
			}

		}

	};

	this.updateLinePositions = function (lineOpts, mesh) {

		// console.log('updating line positions');

		var posVec = lineOpts.vertices.centerOffset ?
			new THREE.Vector3(lineOpts.vertices.centerOffset.x, lineOpts.vertices.centerOffset.y, lineOpts.vertices.centerOffset.z) : new THREE.Vector3();

		// console.log(posVec, mesh);

		if (mesh.centerPoint) {
			posVec = posVec.add(mesh.centerPoint);
		}

		// console.log(lineOpts.vertices.centerOffset, posVec);
		mesh.lines.geometry.attributes.position.array[0] = posVec.x;
		mesh.lines.geometry.attributes.position.array[1] = posVec.y;
		mesh.lines.geometry.attributes.position.array[2] = posVec.z;

		mesh.lines.geometry.attributes.position.needsUpdate = true;

		// update uniforms
		var pointA = lineOpts.vertices.pointA[this.scene.screenSize];
		var pointB = lineOpts.vertices.pointB[this.scene.screenSize];

		// console.log(pointA);
		// console.log(pointB);

		mesh.lines.material.uniforms.pointA.value.x = pointA.x;
		mesh.lines.material.uniforms.pointA.value.y = pointA.y;
		mesh.lines.material.uniforms.pointB.value.x = pointB.x;
		mesh.lines.material.uniforms.pointB.value.y = pointB.y;


	};


	this.animateLeaders = function (leaderConfig, details, mesh, action) {

		// console.log('updating info panel')
		// console.log('config', leaderConfig);
		// console.log('details', details);
		// console.log('mesh', mesh);
		// console.log('action', action);
		// details means, do we show/hide the dropdown details

		var lineOpts = leaderConfig.lines;
		var headerOpts = leaderConfig.header;
		var detailsOpts = details ? leaderConfig.details : false;


		if (self.UI.$infoPanel) {

			var titleText = '';
			var detailsHtml = '';

			if (action === 'enter') {
				titleText = headerOpts.text;
				if (detailsOpts) detailsHtml = detailsOpts.text;
				self.UI.$infoTitle.text(titleText).css('opacity', 1);
				self.UI.$introButton.css('opacity', 1);
				self.UI.$infoDetails.html(detailsHtml).css('opacity', 1).animate({ scrollTop: 0 });
				self.UI.$infoButton.css('display', 'inline');

				self.infoPanelToggle(true);

			}
			else {
				self.UI.$infoTitle.css('opacity', 0);
				self.UI.$infoDetails.css('opacity', 0);
				self.UI.$infoButton.css('display', 'none');

				self.infoPanelToggle(false);

			}



		}



		// ARE THERE LINES? SHOW 'EM

		if (mesh && mesh.lines && mesh.lines.opacityTween) {

			// if we're entering, we should check if there's an offset
			if (action == 'enter') {
				this.updateLinePositions(lineOpts, mesh);
			}

			mesh.lines.opacityTween.to({ value: lineOpts[action].opacity }, lineOpts[action].duration)
				.delay(lineOpts[action].delay || 0)
				.start();
		}

		// then animate header

		if (!self.UI.leaderHeader) return;

		// because we only have one leaderheader, we need to make sure any EXIT animations are complete before we move it and animate again

		var exitting = headerOpts[action].opacity == 0;

		var headerCompleteFunc = function () { self.UI.leaderHeader.currentlyExiting = false; };
		var detailsCompleteFunc = function () { self.UI.leaderDetails.currentlyExiting = false; };

		var headerAnim = function () {
			if (!exitting) self.updateLeaderHeader(headerOpts, lineOpts);
			self.UI.leaderHeader.opacityTween.to({ opacity: headerOpts[action].opacity }, headerOpts[action].duration)
				.delay(headerOpts[action].delay || 0)
				.onComplete(headerCompleteFunc)
				.start();
			self.UI.leaderHeader.currentlyExiting = exitting;
		};

		var detailsAnim = function () {
			if (!exitting) self.updateLeaderDetails(detailsOpts);
			var pointer = exitting ? 'none' : 'all';
			$('#details-text a').css('pointerEvents', pointer);
			self.UI.leaderDetails.opacityTween.to({ opacity: detailsOpts[action].opacity }, detailsOpts[action].duration)
				.delay(detailsOpts[action].delay || 0)
				.onComplete(detailsCompleteFunc)
				.start();
			self.UI.leaderDetails.currentlyExiting = exitting;
		};



		if (exitting) {

			// exit no matter what
			// console.log('exiting no matter what');
			headerAnim();

			if (detailsOpts) {
				detailsAnim();
			}

		}
		else {

			// we're entering so check whether leader is already exiting
			if (self.UI.leaderHeader.currentlyExiting) {
				// console.log('currently exiting, waiting to finish');
				// need to add enter as an onComplete function to existing exit
				self.UI.leaderHeader.opacityTween.onComplete(headerAnim);

				if (detailsOpts) {
					self.UI.leaderDetails.opacityTween.onComplete(detailsAnim);
				}

			}
			else {
				// console.log('entering');
				headerAnim();

				if (detailsOpts) {
					detailsAnim();
				}

			}

		}

	};


	this.updateLeaderHeader = function (headerOpts, lineOpts) {
		if (this.UI.leaderHeader.innerHTML !== headerOpts.text) {
			if (headerOpts.text === 'The Brain') headerOpts.text = '';
			this.UI.leaderHeader.innerHTML = headerOpts.text;
		}
		this.scene.updateLeaderHeaderPos(lineOpts);
	};

	this.updateLeaderDetails = function (detailsOpts) {
		if (this.UI.leaderDetails.innerHTML !== detailsOpts.text) this.UI.leaderDetails.innerHTML = detailsOpts.text;
		this.scene.updateLeaderDetailsPos();
	};

	this.closeIntroPopup = function () {

		if (this.tweens.camera.orbit.isPlaying) {
			this.tweens.camera.orbit.stop();
		}

		this.UI.$intro.popup('close');
		this.controller.updateHash('intro', 'false');
		this.controller.updateHash('focus', 'Brain');

	};

	this.updateIntroSlide = function (slideNum) {

		var config = Bapp.Config.intro;
		var ind = slideNum - 1;

		var slideInfo = config.slides[ind];

		if (this.tweens.camera.orbit.isPlaying) {
			// console.log('STOP ORBIT!');
			this.tweens.camera.orbit.stop();
		}

		var posKey = this.settings.infoPanel ? 'panel' : 'nopanel';

		// SET DUMMY POSITION
		this.UI.introDummy.style.left = (slideInfo.position && slideInfo.position[posKey] && slideInfo.position[posKey].left) ? slideInfo.position[posKey].left + '%' : '50%';
		this.UI.introDummy.style.top = (slideInfo.position && slideInfo.position[posKey] && slideInfo.position[posKey].top) ? slideInfo.position[posKey].top + '%' : '50%';


		// SET MAX WIDTH
		this.UI.$intro.css('maxWidth', (self.container.offsetWidth * 0.7) + 'px');


		var popupCommand = 'reposition';
		if (!this.UI.$intro.parent().hasClass("ui-popup-active")) popupCommand = 'open'; // open it if it's not active

		// DETERMINE WHAT NEEDS UPDATING
		var updateButton = this.UI.$introButton.text() !== slideInfo.button.text;
		var updateText = this.UI.$introText.text() !== slideInfo.text;
		var updateArrow = slideInfo.arrow && !(this.settings.infoPanel && slideInfo.arrow.hideWithPanel);

		if (updateText || updateButton) {

			self.UI.$intro.fadeOut('fast', function () {

				// always update button onclick
				if (slideInfo.button.click && self.hasOwnProperty(slideInfo.button.click.func)) {
					var buttonFunc = function () {
						self[slideInfo.button.click.func].apply(self, slideInfo.button.click.args || [])
					};
					self.UI.$introButton.off('click').on('click', buttonFunc)
				}

				if (updateButton) self.UI.$introButton.text(slideInfo.button.text);
				if (updateText) self.UI.$introText.text(slideInfo.text);

				// update arrow
				if (updateArrow) {
					// change CSS transform
					// xOffset: 10, yOffset: 10, zRotation: 50
					// translateY(-300px) rotateZ(140deg);
					var scale = slideInfo.arrow.scale || 1;

					// if (self.container.offsetHeight > self.container.offsetWidth) {
					// 	scale *= (self.container.offsetHeight/self.container.offsetWidth * 1.1);
					// }

					var transformStr = 'scaleY(' + scale + ')' +
						'translateX(' + slideInfo.arrow.translate.x + '%)' +
						' translateY(' + slideInfo.arrow.translate.y + '%)' +
						' rotateX(' + slideInfo.arrow.rotate.x + 'deg)' +
						' rotateZ(' + slideInfo.arrow.rotate.z + 'deg)';

					var leftVal = slideInfo.arrow.left ? slideInfo.arrow.left : (slideInfo.arrow.size ? (50 - slideInfo.arrow.size * 0.5) + '%' : '35%');
					var rightVal = 'unset';

					if (slideInfo.arrow.right) {
						rightVal = slideInfo.arrow.right;
						leftVal = 'unset';
					}

					self.UI.$introImg.css({
						transform: transformStr,
						width: slideInfo.arrow.size + '%' || '50%',
						right: rightVal,
						left: leftVal
					}).fadeIn('slow');

				}
				else {
					// do not display
					self.UI.$introImg.hide();
				}



				// console.log(popupCommand, this.UI.introDummy.style.top);
				self.UI.$intro.fadeIn();
				// self.UI.$intro.popup(popupCommand, {});
				setTimeout(function () {
					self.UI.$intro.popup(popupCommand, {});
					if (slideInfo.command) {
						self[slideInfo.command.func].apply(self, slideInfo.command.args || [])
					}
				}, 0);

			});



		}

		if (slideInfo.duration) {

			setTimeout(function () {
				if (self.UI.$intro.parent().hasClass("ui-popup-active")) {
					self.updateIntroSlide(slideNum + 1)
				}
			}, slideInfo.duration);

		}


	};


	this.enableControls = function (value) {

		this.controls.enabled = value;

		if (value) {
			// console.log('CONTROLS ENABLED');
			this.scene.renderer.domElement.addEventListener('mouseup', mouseup, false);
			this.scene.renderer.domElement.addEventListener('mousemove', mousemove, false);

			if (this.settings.touch) {
				this.scene.renderer.domElement.addEventListener('touchend', touchup, false);
			}

		}
		else {
			// console.log('CONTROLS DISABLED');
			this.scene.renderer.domElement.removeEventListener('mouseup', mouseup, false);
			this.scene.renderer.domElement.removeEventListener('mousemove', mousemove, false);

			if (this.settings.touch) {
				this.scene.renderer.domElement.removeEventListener('touchend', touchup, false);
			}

		}


	};

	this.getOptions = function (target, customOptions) {

		var options = {};
		// first the default options
		var defaultOptionsList = ['animation', 'materials'];

		for (var i = 0; i < defaultOptionsList.length; i++) {
			var dOption = defaultOptionsList[i];
			options[dOption] = Bapp.Config[dOption]
		}

		var targetSplit = target.split('-');
		var hemisphere = 'cerebral_hemisphere';
		var meshesWithSubsections = [hemisphere];

		options.target = target;
		options.camMoved = false;
		// options.side = targetSplit[2] === 'left' || targetSplit[2] === 'right' ? targetSplit[2] : false;
		// options.otherside = options.side ? (targetSplit[2] === 'right' ? 'left' : 'right') : false;
		options.wholeBrain = target === 'Brain' || target === 'Brain-meninges';
		options.subsection = (targetSplit[2] !== 'left' && targetSplit[2] !== 'right') ? anyIndexOf(target, meshesWithSubsections) : false;
		options.hemisphere = targetSplit[1] === hemisphere ? targetSplit[2] : false;
		options.focusArray = [];
		options.delay = 0;


		if (options.subsection) {

			options.isGroup = false;
			options.focusArray = self.scene.getObjectsWithName(options.subsection);
			options.sides = {};

			var i = options.focusArray.length;

			while (i--) {

				var focusObj = options.focusArray[i];
				var subSectionData = focusObj.subsectionData[target];

				if (!subSectionData) {
					options.focusArray.splice(i, 1);
				}
				else {

					if (subSectionData.opaque) {
						options.sides[subSectionData.side] = focusObj;
						options.hemisphere = subSectionData.side;
					}
					else {
						// remove it from focus array
						options.focusArray.splice(i, 1);
					}

				}

			}

			if (options.sides.left) options.focusObject = options.sides.left;
			else if (options.sides.right) options.focusObject = options.sides.right;

		}
		else {
			options.focusObject = self.scene.getObjectsWithName(options.target);
			var traverseObj = options.wholeBrain ? self.scene.getObjectsWithName('Brain') : options.focusObject;

			if (options.focusObject && !Array.isArray(options.focusObject)) {
				options.isGroup = options.focusObject.type === 'Object3D';
				traverseObj.traverse(function (object) {
					if (object.type === 'Mesh') {
						options.focusArray.push(object);
					}
				});
			}

		}

		// apply custom options if they exist
		if (customOptions) {
			options['custom'] = customOptions;
		}

		return options;


	};

	function navTweenComplete(tween) {
		// console.log('nav tween complete');
		tween.onUpdate(null);
		var i = self.states.tweens.navigation.indexOf(tween);
		if (i !== -1) self.states.tweens.navigation.splice(i, 1);
		if (!self.states.tweens.navigation.length) queueCallback();
	}

	function queueCallback() {
		if (self.states.queue) {
			var queueFunc = self.states.queue;
			self.states.queue = false;
			queueFunc.call(self);
		}

	}

	function checkState(target, customOptions, options) {
		// we carry out checks and return an object that tells us whether to proceed or not

		var rtnObj = {
			proceed: true,
			reason: ''
		};

		if (customOptions && customOptions.force) return rtnObj;

		// already focused on this object
		// if (self.states.currentFocus) console.log('state check, cam moved?', self.states.currentFocus.camMoved);
		if (self.states.currentFocus && self.states.currentFocus.target === options.target && !self.states.currentFocus.camMoved) {
			rtnObj.proceed = false;
			rtnObj.reason = 'Already focused on ' + options.target;
			return rtnObj;
		}

		// cant find focus object
		if (!options.focusArray.length) {
			rtnObj.proceed = false;
			rtnObj.reason = 'Cannot find target objects for ' + options.target;
			return rtnObj;
		}

		// already animating
		if (self.states.tweens.navigation.length) {

			self.states.queue = function () {
				this.focusOn(target, customOptions);
			};
			rtnObj.proceed = false;
			rtnObj.reason = 'Already animating. Queueing!';
			return rtnObj;
		}

		return rtnObj;

	}


	this.focusOn = function (target, customOptions) {


		var options = this.getOptions(target, customOptions);
		var state = checkState(target, customOptions, options);

		// console.log(options);

		if (!state.proceed) {
			console.log(state.reason);
			return;
		}

		if (this.states.annotateMode.active) this.setAnnotateMode(false);

		this.setInteraction(false);


		this.handleHoverExit(options);
		this.setRenderOrder(options);
		var resetIsolate = checkIsolate(options, 0);
		if (resetIsolate !== false) {
			this.triggerIsolate(0);
			options.delay = Bapp.Config.animation.explode.duration;
		}
		this.enableSlider(false);

		// animate materials, camera and labels

		setTimeout(function () {
			self.animateMaterials(options);
		}, options.delay);


		self.animateCamera(options);

		self.states.currentFocus = options;



		self.states.queue = function () {
			// console.log('enabling interaction');
			// this.setFocusFlag();
			if (typeof resetIsolate === 'number') {
				self.triggerIsolate(resetIsolate);
			}
			self.enableSlider(true);
			self.setInteraction(true);
			self.handleHoverEnter(options);
		}


	};

	this.setZoom = function (value) {

		// console.log('setZoom', value);
		var zoomIn = value === 'true';

		if (zoomIn === self.states.zoomed) return;

		// if (self.states.tweens.navigation.length) {
		// 	self.states.queue = function () {
		// 		this.setZoom(value);
		// 	};
		// }

		var zoomInd = 1;
		var zoomClass2 = Bapp.Config.UI.header.menu.menuList2[zoomInd];
		var zoomEl = self.UI.buttonsUl.childNodes[zoomInd];
		var options = self.states.currentFocus;

		if (zoomIn) {
			self.setCameraTween('zoom', { x: 0.8, y: 0.8, z: 0.8 }, options.animation.camera.duration, options.animation.camera.easing);
			zoomEl.classList.add(zoomClass2);
			self.states.zoomed = true;
		}
		else if (value === 'false') {
			self.setCameraTween('zoom', { x: 1, y: 1, z: 1 }, options.animation.camera.duration, options.animation.camera.easing);
			zoomEl.classList.remove(zoomClass2);
			self.states.zoomed = false;
		}

	};

	this.setFocusFlag = function () {

		self.scene.scene.traverse(function (object) {
			if (object.type === 'Mesh') { // mesh and not in focus array
				object.material.focus = self.states.currentFocus.focusArray.indexOf(object) !== -1;
			}
		})

	};

	this.demoIsolate = function (value, delay, glow) {

		var wait = delay * 1000;
		var glowClass = 'demo-glow';
		var sliderHandle = this.UI.$slider.parent().find('.ui-slider-handle');

		if (glow === true) {
			sliderHandle.addClass(glowClass);

			setTimeout(function () {
				sliderHandle.removeClass(glowClass);
			}, wait * 0.25);
			setTimeout(function () {
				sliderHandle.addClass(glowClass);
			}, wait * 0.5);
			setTimeout(function () {
				sliderHandle.removeClass(glowClass);
			}, wait * 0.75);
		}

		setTimeout(function () {
			self.triggerIsolate(value);
			if (glow === true) sliderHandle.addClass(glowClass);
			if (glow === false) sliderHandle.removeClass(glowClass);
		}, wait);

	};

	this.demoButtons = function (annotateDelay, zoomDelay, snapDelay, resetDelay, fsDelay) {

		var highlightClass = 'bapp-touchstart';

		var delay = annotateDelay * 1000;
		// annotate
		this.setAnnotateMode(true);

		setTimeout(function () {
			self.setAnnotateMode(false);

			self.UI.buttonsUl.childNodes[1].childNodes[0].className = highlightClass;
			self.setZoom('true');
		}, delay);

		// zoom
		delay += zoomDelay * 1000;

		setTimeout(function () {
			self.UI.buttonsUl.childNodes[1].childNodes[0].className = '';
			self.setZoom('false');

			self.UI.buttonsUl.childNodes[2].childNodes[0].className = highlightClass;

		}, delay);

		delay += snapDelay * 1000;

		setTimeout(function () {
			self.UI.buttonsUl.childNodes[2].childNodes[0].className = '';

			self.UI.buttonsUl.childNodes[3].childNodes[0].className = highlightClass;
			self.focusOn('Brain');

		}, delay);

		delay += resetDelay * 1000;

		setTimeout(function () {
			self.UI.buttonsUl.childNodes[3].childNodes[0].className = '';

			if (self.UI.buttonsUl.childNodes[4]) {
				self.UI.buttonsUl.childNodes[4].childNodes[0].className = highlightClass;
			}
		}, delay);

		delay += fsDelay * 1000;

		setTimeout(function () {
			if (self.UI.buttonsUl.childNodes[4]) {
				self.UI.buttonsUl.childNodes[4].childNodes[0].className = '';
			}
		}, delay);


	};

	this.enableSlider = function (value) {

		if (value && !this.states.currentFocus.wholeBrain) {
			this.UI.$slider.slider('enable')
		}
		else if (!value) {
			this.UI.$slider.slider('disable')
		}

	};

	function checkIsolate(options, value) {

		if (self.states.explode.distance.current == value) return false;

		if (self.states.currentFocus.focusObject.parent.name === options.focusObject.parent.name) return self.states.explode.distance.current;
		if (self.states.currentFocus.focusObject.parent.name === options.focusObject.name) return self.states.explode.distance.current;
		if (self.states.currentFocus.focusObject.name === options.focusObject.parent.name) return self.states.explode.distance.current;

		// if (self.states.currentFocus.focusObject.parent.name === 'Brain' || options.focusObject.parent.name === 'Brain') return 'reset';

		return 'reset';

	}

	this.triggerIsolate = function (value) {

		this.UI.$slider.val(value).slider('refresh').trigger('change');

	};


	this.getIsolateOptions = function (focusGrp) {

		this.states.explode.focusGroup = focusGrp;

		// we need build arrays of things to move
		console.log(this.states.currentFocus);
		this.states.explode.explodeArray = [];

		for (var objName in this.scene.objectsLib) {

			var object = this.scene.objectsLib[objName];
			if (this.states.currentFocus.focusArray.indexOf(object) !== -1) continue; // is same
			if (object.name === focusGrp.name) continue; // is parent
			if (object.parent.name === focusGrp.name) continue; // same parents
			if (object.parent.name !== 'Brain' && !object.parent.parent) continue;
			this.states.explode.explodeArray.push(object)
			object.originalPosition = object.position.clone();

		}

		// this.setRenderOrder(this.states.currentFocus);


	};


	this.isolateStructureHandle = function (value) {


		if (!this.states.currentFocus) return;

		var focusGroup = this.states.currentFocus.isGroup || this.states.currentFocus.focusObject.parent.name === 'Brain' ?
			this.states.currentFocus.focusObject : this.states.currentFocus.focusObject.parent;


		if (focusGroup !== this.states.explode.focusGroup) {
			this.getIsolateOptions(focusGroup);
		}

		var centerPoint = this.states.currentFocus.subsection ? this.subsectionExplodeCenter : focusGroup.centerPoint;

		var duration = Bapp.Config.animation.explode.duration;
		var easing = Bapp.Config.animation.explode.easing;

		this.tweens.explode.from({ value: self.states.explode.distance.current });

		this.tweens.explode.to({ value: value }, duration);
		this.tweens.explode.easing(easing);

		// console.log('focus',focusGroup.name);

		var unfocusDefOpacity = Bapp.Config.materials.sss01.unfocus.opacity;
		var unfocusTargOpacity = Bapp.Config.materials.sss01.explode.unfocus.opacity;
		var focusDefOcclusion = Bapp.Config.materials.sss01.focus.occlusionMix;
		var focusTargOcclusion = Bapp.Config.materials.sss01.explode.focus.occlusionMix;


		this.tweens.explode.onUpdate(function () {

			// var difference = this.value - self.states.explode.distance.previous;
			self.states.explode.distance.current = this.value;

			if (self.settings.occlusion) {
				var occlusionValue = focusDefOcclusion + ((focusTargOcclusion - focusDefOcclusion) * this.value * 0.01);

				if (focusGroup.type === 'Object3D') {
					for (var i = 0; i < focusGroup.children.length; i++) {
						var currChild = focusGroup.children[i];
						if (currChild.type === 'Mesh') currChild.material.uniforms.occlusionMix.value = occlusionValue;
					}
				}
				else if (focusGroup.type === 'Mesh') {
					focusGroup.material.uniforms.occlusionMix.value = occlusionValue;
				}
			}


			for (var i = 0; i < self.states.explode.explodeArray.length; i++) {

				var explodeObj = self.states.explode.explodeArray[i];

				var centerDiff = explodeObj.centerPoint.clone().sub(centerPoint).normalize();
				var scalar = this.value * Bapp.Config.animation.explode.distanceMult;
				var moveVec = centerDiff.multiplyScalar(scalar);

				// set position
				explodeObj.position.copy(explodeObj.originalPosition.clone().add(moveVec));

				if (explodeObj.material) explodeObj.material.uniforms.opacity.value = unfocusDefOpacity + ((unfocusTargOpacity - unfocusDefOpacity) * this.value * 0.01);

			}


		});

		this.tweens.explode.start();

	}

	this.setRenderOrder = function (options) {

		// if we're focused on a hemisphere, make sure the opposite hemisphere has render order 2
		var oppositeSideName = options.hemisphere ? 'Brain-cerebral_hemisphere-' + (options.hemisphere === 'left' ? 'right' : 'left') : false;

		for (var objName in this.scene.objectsLib) {

			var currObj = this.scene.objectsLib[objName];
			if (currObj.type === 'Mesh') {

				currObj.renderOrder = (options.focusArray.indexOf(currObj) !== -1) ? 0 : 1;

				if (!options.subsection && oppositeSideName && currObj.name === oppositeSideName) currObj.renderOrder = 2;

			}


		}

	};

	this.setInteraction = function (value) {

		this.controls.enabled = value;
		this.states.hover.enabled = value;
		this.states.click.enabled = value;

	};

	this.buildHoverExitOptions = function () {

		return {
			cursor: true,
			hoverText: true,
			glow: true,
			leaders: self.states.currentFocus.target === 'Brain'
		}

	};

	this.buildHoverEnterOptions = function (intersectedObject, newIntersection, event) {

		var currentFocus = self.states.currentFocus && intersectedObject.name === self.states.currentFocus.focusObject.name;

		return {
			cursor: !currentFocus,
			hoverText: !currentFocus && !newIntersection,
			glow: !currentFocus,
			leaders: self.states.currentFocus.target === 'Brain' && !currentFocus && newIntersection && !self.states.annotateMode.active,
			clientX: event.clientX,
			clientY: event.clientY

		}

	};

	this.handleHoverExit = function (options, mousemove) {


		var options = options || this.states.currentFocus;

		if (mousemove) {
			Bapp.Config.animation.hover.exit.call(self, self.states.hover.current, options);
			self.states.hover.current = false;
			return;
		}

		// first disable mouseover
		this.states.hover.enabled = false;

		var currOptions = this.states.currentFocus;


		if (currOptions) {

			var hoverAnimOptions = {
				cursor: true,
				hoverText: true,
				glow: true,
				leaders: currOptions.target !== options.target || self.states.annotateMode.active, // if the current hover is the same as the target, we want to keep the leader lines
				details: true
			};

			Bapp.Config.animation.hover.exit.call(self, currOptions.focusObject, hoverAnimOptions);

			if (self.states.hover.current) {
				Bapp.Config.animation.hover.exit.call(self, self.states.hover.current, { hoverText: true, glow: true });
			}
		}



	};

	this.handleHoverEnter = function (options, iObject, mousemove) {

		// if (self.states.camState === 0) return;
		var options = options || this.states.currentFocus;


		if (mousemove) {
			Bapp.Config.animation.hover.enter.call(self, iObject, options);
			self.states.hover.current = iObject;
			return;
		}

		var inAnnotationMode = self.states.annotateMode.active;

		var hoverAnimOptions = {
			cursor: false,
			hoverText: false,
			glow: false,
			leaders: !inAnnotationMode,
			details: !inAnnotationMode
		};

		// console.log(options.subsection);
		var subsectionTarget = options.subsection ? options.target : false;
		Bapp.Config.animation.hover.enter.call(self, options.focusObject, hoverAnimOptions, subsectionTarget);

	};

	this.handleAnnotateEnter = function (intersected) {

		var newAnnotation = self.states.annotateMode.annotations.length === 0;

		if (newAnnotation) {

			var annotation = {
				pointerMesh: self.scene.createAnnotationPointer()
			};

			self.states.annotateMode.annotations.push(annotation);

			// var geo = new THREE.SphereGeometry( 5, 32, 32 );
			// var mat = new THREE.MeshBasicMaterial( {color: 0xff0000} );
			// var sphere = new THREE.Mesh( geo, mat );
			// sphere.position.y = 10;
			// sphere.position.x = -15;
			// self.scene.add(sphere);
			// self.states.currentFocus.focusArray.push(sphere);

		}

		var annotationObj = self.states.annotateMode.annotations[self.states.annotateMode.annotations.length - 1];

		// lets adjust the pointer scale relative to the distance set in the config. the smaller the distance, the smaller the pointer
		var scale = intersected.object.sectionData.camera.distance.z * Bapp.Config.UI.annotateMode.pointer.scale;

		var coneHeightOffset = annotationObj.pointerMesh.geometry.parameters.height * 0.5 * scale;

		annotationObj.pointerMesh.visible = true;
		this.container.style.cssText = 'cursor: crosshair !important';

		// // get the face normal in object space
		var vec = intersected.face.normal.clone();
		// console.log(vec.x, vec.y, vec.z);
		//
		// // the cone points down
		var up = new THREE.Vector3(0, -1, 0);
		//cross will not work if vec == +up or -up, so there is a special case
		var axis = (vec.y == 1 || vec.y == -1) ? new THREE.Vector3(1, 0, 0) : up.clone().cross(vec);

		// // determine the amount to rotate
		var radians = vec.angleTo(up);

		// this little acception shit is fucking weird and I dont understand it, but it works
		if (radians > PIon2) {
			radians -= PI;
			annotationObj.pointerMesh.scale.y = -scale;
		}
		else {
			annotationObj.pointerMesh.scale.y = scale;
		}

		annotationObj.pointerMesh.scale.x = scale;
		annotationObj.pointerMesh.scale.z = scale;


		// // create a rotation matrix that implements that rotation
		var mat = new THREE.Matrix4().makeRotationAxis(axis, radians);
		// // apply the rotation to the cone
		annotationObj.pointerMesh.rotation.setFromRotationMatrix(mat);

		// offset position by half the cone height
		var pos1 = intersected.point.clone().add(intersected.face.normal.clone().normalize().multiplyScalar(coneHeightOffset));
		annotationObj.pointerMesh.position.copy(pos1);




	};

	this.handleAnnotateExit = function () {


		if (self.states.annotateMode.annotations.length) {
			var annotationObj = self.states.annotateMode.annotations[self.states.annotateMode.annotations.length - 1];
			annotationObj.pointerMesh.visible = false;
			this.container.style.cursor = 'default';
		}


	};

	this.handleAnnotateClick = function (intersected) {

		self.states.annotateMode.editing = true;

		var camAnimOpts = calcAnnotateCameraOpts(intersected);

		self.animateCamera({}, camAnimOpts);


		// after the camera has moved, pop open the edit annotation dialog
		self.showAnnotationEditPopup(intersected.object.sectionData.name);


	};

	this.showAnnotationEditPopup = function (titleValue) {

		this.UI.annEditTitle.setAttribute('value', titleValue + ' Annotation')
		this.UI.annEditAnn.value = '';

		self.UI.$annotateEditPopup.popup('open', {
			x: self.container.offsetWidth * 0.25
		});

	};

	this.displayAnnotation = function () {

		// here we take the values from the input fields in the annotation popup, we then place them in the annotation overlay
		// we also trigger the leader line animation
		// console.log('adding annotation');
		// console.log('title:', this.annEditTitle.value);
		// console.log('annotation:', this.annEditAnn.value);

		this.states.annotateMode.editing = false;

		this.UI.annTitle.innerText = this.UI.annEditTitle.value;
		this.UI.annText.innerText = this.UI.annEditAnn.value;

		this.UI.$annotatePanel.popup('open', {
			x: self.container.offsetWidth * 0.3,
			y: self.container.offsetHeight * 0.4
		});

		self.UI.annotateModeEl.style.display = 'none';

		// this.animateAnnotationLeaders();

	};


	this.infoPanelToggle = function (open) {

		var panelOpen = 'ui-overlay-shadow';
		var panelClosed = 'infoPanel-closed';
		var buttonOpen = 'icon-arrow-down';
		var buttonClosed = 'icon-arrow-up';
		var duration = Bapp.Config.animation.infoPanel.duration;
		var easing = Bapp.Config.animation.infoPanel.easing;
		var tween = this.tweens.camera.offset;

		var defaultHeight = 2;

		var height = (this.states.currentFocus.focusObject && this.states.currentFocus.focusObject.boundingBox) ?
			2 + (this.states.currentFocus.focusObject.boundingBox.max.y - this.states.currentFocus.focusObject.boundingBox.min.y) * 0.5 : 2;

		if (this.states.currentFocus.wholeBrain) defaultHeight = -1;

		this.UI.$infoDetails.scrollTop(0);

		if (open === true && !this.UI.$infoButton.open) {
			// tween.to({x:0,y:-height}, duration).start();
			this.UI.$infoPanel.removeClass(panelClosed).addClass(panelOpen);
			this.UI.$infoButton.removeClass(buttonClosed).addClass(buttonOpen);
			this.UI.$infoButton.open = true;
		}
		else if (open === false && this.UI.$infoButton.open) {
			// tween.to({x:0,y:0}, duration).start();
			this.UI.$infoPanel.removeClass(panelOpen).addClass(panelClosed);
			this.UI.$infoButton.removeClass(buttonOpen).addClass(buttonClosed);
			this.UI.$infoButton.open = false;
		}
		else if (typeof (open) === 'undefined') {
			if (this.UI.$infoButton.open) { // close it
				tween.to({ x: 0, y: -defaultHeight }, duration).start();
				this.UI.$infoPanel.removeClass(panelOpen).addClass(panelClosed);
				this.UI.$infoButton.removeClass(buttonOpen).addClass(buttonClosed);
			}
			else { // open it
				tween.to({ x: 0, y: -height }, duration).start();
				this.UI.$infoPanel.removeClass(panelClosed).addClass(panelOpen);
				this.UI.$infoButton.removeClass(buttonClosed).addClass(buttonOpen);
			}
			this.UI.$infoButton.open = !this.UI.$infoButton.open;
		}



	};

	var calcAnnotateCameraOpts = function (intersected) {

		var config = Bapp.Config.animation.annotateMode;
		var distance = config.camera.distance * intersected.object.sectionData.camera.distance.z;

		// calc azimuth and altitude so they align with the normal
		var normal = intersected.face.normal;

		// altitude range from -Pi/2 which is looking straight down overhead, to pi/2 which is looking straight up from underneath
		var altitude = -normal.y * PIon2;
		altitude *= 0.5; // make alt less extreme

		// azimuth we need to determine how many radians from the x and z value, which each range from -1 to 1
		var azimuth = normal.x * PIon2;

		if (normal.z < 0) {
			azimuth = PIon2 - (normal.z * PIon2);
			if (normal.x < 0) {
				azimuth = PI + (-normal.x * PIon2);
			}
		}

		return {
			focusData: {
				distance: { z: distance },
				azimuth: { y: azimuth },
				altitude: { x: altitude },
				position: config.camera.position,
				offset: config.camera.offset
			},
			centerPoint: intersected.point.clone(),
			duration: config.camera.duration,
			easing: config.camera.easing

		}

	};

	this.animateMaterials = function (options) {


		if (options.subsection) {

			var sides = ['left', 'right'];

			for (var i = 0; i < sides.length; i++) {
				var currSide = sides[i];
				if (options.sides.hasOwnProperty(currSide)) {
					this.highlightSubsection(options, currSide);
				}
				else {
					this.unhighlightSubsection(options, currSide);
				}
			}

		}
		else {
			this.unhighlightSubsection(options);
		}


		var duration = Bapp.Config.animation.materials.duration;
		var easing = Bapp.Config.animation.materials.easing;

		//rather than set tweens for every object (which is inefficient)
		// we should look at the material focus and unfocus values,
		// set tweens for those, then update all objects appropriately onUpdate

		// the focus array tweens must begin with the unfocus value, and tween to the focus
		var focusUniforms = options.materials['sss01'].focus;
		var unfocusUniforms = options.materials['sss01'].unfocus;

		// LOOPING THRU UNIFORMS IS A BAD IDEA - LET'S DO OPACITY AND  OCCLUSION SEPERATELY

		// OPACITY
		var focusPropOpacity = { value: unfocusUniforms.opacity };
		var focusOutcomeOpacity = { value: focusUniforms.opacity };
		var unfocusPropOpacity = { value: focusUniforms.opacity };
		var unfocusOutcomeOpacity = { value: unfocusUniforms.opacity };

		// set focus tween
		self.setMaterialTween(focusPropOpacity, focusOutcomeOpacity, duration, easing, function (force, forceVal) {

			var currValue = Math.round(this.value * 1000) * 0.001;

			for (var i = 0; i < options.focusArray.length; i++) {
				var object = options.focusArray[i];

				if (Math.abs(focusOutcomeOpacity.value - object.material.uniforms.opacity.value) >= 0.01) object.material.uniforms.opacity.value = currValue;
				else if (force) {
					// console.log(object.name, forceVal);
					object.material.uniforms.opacity.value = forceVal;
				}
			}

		});

		self.setMaterialTween(unfocusPropOpacity, unfocusOutcomeOpacity, duration, easing, function (force, forceVal) {

			var currValue = Math.round(this.value * 1000) * 0.001;

			self.scene.scene.traverse(function (object) {
				if (object.type === 'Mesh' && options.focusArray.indexOf(object) === -1 && object.material.uniforms) {
					if (Math.abs(unfocusOutcomeOpacity.value - object.material.uniforms.opacity.value) >= 0.01) object.material.uniforms.opacity.value = currValue;
					else if (force) object.material.uniforms.opacity.value = forceVal;
				}
			})

		});


		if (self.settings.occlusion) {

			var focusPropOcclusion = options.wholeBrain ? { value: focusUniforms.occlusionMix } : { value: unfocusUniforms.occlusionMix };
			var focusOutcomeOcclusion = options.wholeBrain ? { value: unfocusUniforms.occlusionMix } : { value: focusUniforms.occlusionMix };
			var unfocusPropOcclusion = options.wholeBrain ? { value: unfocusUniforms.occlusionMix } : { value: focusUniforms.occlusionMix };
			var unfocusOutcomeOcclusion = options.wholeBrain ? { value: focusUniforms.occlusionMix } : { value: unfocusUniforms.occlusionMix };

			// set focus tween
			self.setMaterialTween(focusPropOcclusion, focusOutcomeOcclusion, duration, easing, function (force, forceVal) {

				var currValue = Math.round(this.value * 1000) * 0.001;

				for (var i = 0; i < options.focusArray.length; i++) {
					var object = options.focusArray[i];
					if (Math.abs(focusOutcomeOcclusion.value - object.material.uniforms.occlusionMix.value) >= 0.01) object.material.uniforms.occlusionMix.value = currValue;
					else if (force) object.material.uniforms.occlusionMix.value = forceVal;
				}

			});

			// set unfocus tween
			self.setMaterialTween(unfocusPropOcclusion, unfocusOutcomeOcclusion, duration, easing, function (force, forceVal) {

				var currValue = Math.round(this.value * 1000) * 0.001;

				self.scene.scene.traverse(function (object) {
					if (object.type === 'Mesh' && options.focusArray.indexOf(object) === -1 && object.material.uniforms) {
						if (Math.abs(unfocusOutcomeOcclusion.value - object.material.uniforms.occlusionMix.value) >= 0.01) object.material.uniforms.occlusionMix.value = currValue;
						else if (force) object.material.uniforms.occlusionMix.value = forceVal;
					}
				})

			});

		}


	};

	this.highlightSubsection = function (options, side) {

		var states = this.states.subsections[options.subsection];

		var mapToSet = (states[side].currentAlphaMap === 'alphaMapA') ? 'alphaMapB' : 'alphaMapA';
		// var mapToSetUniform = (mapToSet === 'alphaMapA') ? 'alphaMap' : mapToSet;
		var blendTarget = (mapToSet === 'alphaMapA') ? 0 : 1;

		var newAlphaMap = Bapp.Components.Assets.getTexture(options.sides[side].subsectionData[options.target].alphaMap);

		var material = states[side].material;

		material.uniforms[mapToSet].value = newAlphaMap;
		material.uniforms.alphaMapBlend.value = blendTarget;
		material.uniforms.whiteBlend.value = 1;

		// update states
		states[side].currentAlphaMap = mapToSet;
		states[side][mapToSet] = newAlphaMap;
		states[side].highlighted = true;


	}

	this.unhighlightSubsection = function (options, side) {

		var sides = side ? [side] : ['left', 'right'];
		var states = this.states.subsections.cerebral_hemisphere;


		for (var i = 0; i < sides.length; i++) {

			var currSide = sides[i];
			if (states[currSide].highlighted) {
				var mapToSet = (states[currSide].currentAlphaMap === 'alphaMapA') ? 'alphaMapB' : 'alphaMapA';
				// var mapToSetUniform = (mapToSet === 'alphaMapA') ? 'alphaMap' : mapToSet;
				var blendTarget = (mapToSet === 'alphaMapA') ? 0 : 1;

				var newAlphaMap = this.createAlphaTexture();

				// update mat
				var material = states[currSide].material;
				material.uniforms[mapToSet].value = newAlphaMap;
				material.uniforms.alphaMapBlend.value = blendTarget;
				material.uniforms.whiteBlend.value = 0;

				// update states
				states[currSide].currentAlphaMap = mapToSet;
				states[currSide][mapToSet] = newAlphaMap;
				states[currSide].highlighted = false;


			}


		}

	};

	this.createAlphaTexture = function () {

		// console.log("CREATE DATA TEXTURE");
		// console.log(options);

		var width = 1, height = 1; // texels
		// 8bit greyscale colors
		// var defaultColor = config.alphaValues.transparent * 255;
		var defaultColor = Bapp.Config.materials.sss01.unfocus.opacity * 255;
		// var opaqueColor = config.alphaValues.opaque * 255;
		var opaqueColor = Bapp.Config.materials.sss01.focus.opacity * 255;
		var resolution = width * height;
		var dataArray = new Uint8Array(resolution);

		if (width === 1) {
			dataArray[0] = opaqueColor;
		}

		else {

			for (var i = 0; i < resolution; i++) {

				var v = Math.floor(i / width);
				var u = i - (width * v);


				if (typeof uvConfig.data === 'number') {
					var uFill = i === uvConfig.data;
				}
				else {
					var uFill = uvConfig.data.indexOf(i) !== -1;
				}

				// console.log(u);
				// console.log(i);


				dataArray[i] = uFill ?
					opaqueColor : defaultColor;

			}

		}

		// we want to make so if dont specify a containing section, it makes all inputs opaque
		// for instance if we input unit: N without floors or tranches, it makes ALL N units opaque
		// floors are an acception because each floor belongs to only 1 tranche

		var dTexture = new THREE.DataTexture(dataArray, width, height, THREE.LuminanceFormat);
		dTexture.needsUpdate = true;


		// if (this.scene) {
		// 	if (this.plane) this.scene.scene.remove(this.plane);
		//
		// 	var geometry = new THREE.PlaneGeometry( 10, 10 );
		// 	var material = new THREE.MeshBasicMaterial( {
		// 		color: 0xffff00,
		// 		side: THREE.DoubleSide,
		// 		transparent: true,
		// 		alphaMap: dTexture,
		// 	} );
		// 	this.plane = new THREE.Mesh( geometry, material );
		// 	this.plane.position.set(0,0,0);
		//
		// 	this.scene.add( this.plane );
		// 	window.plane = this.plane;
		// }

		return dTexture;

	};

	this.animateCamera = function (options, custom) {


		var focusData = (custom && custom.focusData) ?
			custom.focusData :
			(options.subsection) ? options.focusObject.subsectionData[options.target].camera : options.focusObject.sectionData.camera;

		if (!focusData) return;

		// add object center point to position
		var centerPoint = (custom && custom.centerPoint) ?
			custom.centerPoint :
			options.focusObject.centerPoint;

		if (options.subsection) {
			// center on visible hemispheres
			if (options.sides.left && options.sides.right) {
				centerPoint.x = 0
			}
			else if (options.sides.left) {
				centerPoint.x = options.sides.left.centerPoint.x;
			}
			else if (options.sides.right) {
				centerPoint.x = options.sides.right.centerPoint.x;
			}
		}

		var duration = (custom && custom.duration) ? custom.duration : options.animation.camera.duration;
		var easing = (custom && custom.easing) ? custom.easing : options.animation.camera.easing;

		// Center the 3D brain dead-center in the available viewer space (zero lateral offset)
		focusData.offset = { x: 0, y: 0, z: 0 };


		// set animation tweens of position, azimuth, altitude and distance
		var propList = ['position', 'azimuth', 'altitude', 'distance', 'offset'];

		for (var i = 0; i < propList.length; i++) {

			var currProp = propList[i];
			var outcome = focusData[currProp];

			if (currProp === 'position') {
				// Keep the entire brain model permanently centered in the layout
				// Prevents the brain from jumping, dropping down, or shifting off-center when selecting any structure
				outcome = { x: 0, y: 3.0, z: 0 };
			}
			else if (currProp === 'offset') {
				outcome = { x: 0, y: 0, z: 0 };
			}
			else if (currProp === 'distance') {
				// Keep brain comfortably fit in center with balanced margins
				outcome = { z: 54 };
			}

			if (outcome) {
				this.setCameraTween(currProp, outcome, duration, easing)
			}


		}

	};

	this.orbitCamera = function (time, easing) {

		// Automatic rotation permanently disabled per user request
		if (this.tweens && this.tweens.camera && this.tweens.camera.orbit && this.tweens.camera.orbit.isPlaying) {
			this.tweens.camera.orbit.stop();
		}
		this.focusOn('Brain');

	};

	this.stopOrbit = function () {
		if (this.tweens && this.tweens.camera && this.tweens.camera.orbit) {
			this.tweens.camera.orbit.stop();
		}
	};

	this.scrollCamera = function (time, easing) {
		var duration = time * 1000;
		var easing = easing || TWEEN.Easing.Cubic.InOut;

		var startY = this.scene.camTarget.rotation.y;
		var startX = this.scene.camAltitude.rotation.x;
		this.setCameraTween('azimuth', { y: startY - 0.7 }, duration, easing);
		this.setCameraTween('altitude', { x: startX + 0.3 }, duration, easing);

		this.states.queue = function () {
			self.setCameraTween('azimuth', { y: startY }, duration, easing);
			self.setCameraTween('altitude', { x: startX }, duration, easing);
		}
	};

	this.structureSearch = function (target) {

		var glowClass = 'demo-glow';
		var glowEl = self.UI.$chosen.parent();

		setTimeout(function () {
			glowEl.addClass(glowClass);
			self.UI.$chosen.val(target).trigger('chosen:updated');
			self.focusOn(target);
		}, 1000);


		setTimeout(function () {
			glowEl.removeClass(glowClass);
			self.UI.$chosen.val('').trigger('chosen:updated');
		}, 3500)


	};

	this.setAnnotateMode = function (value) {

		if (this.settings.touch) {
			if (value) {
				this.scene.renderer.domElement.addEventListener('touchstart', touchdown, false);
				this.scene.renderer.domElement.addEventListener('touchmove', touchmove, false);
			}
			else {
				this.scene.renderer.domElement.removeEventListener('touchstart', touchdown, false);
				this.scene.renderer.domElement.removeEventListener('touchmove', touchmove, false);
			}


		}

		self.UI.annotateModeEl.style.display = value ? 'block' : 'none';

		var annInd = 0;
		var annClass2 = Bapp.Config.UI.header.menu.menuList2[annInd];
		var annButtonEl = self.UI.buttonsUl.childNodes[annInd];

		if (value) {
			self.states.annotateMode.active = true;
			// let's close any leader lines
			self.handleHoverExit();
			self.states.hover.enabled = true;
			annButtonEl.classList.add(annClass2);

		}
		else {
			annButtonEl.classList.remove(annClass2);
			self.states.annotateMode.active = false;
			self.states.annotateMode.editing = false;
			self.handleAnnotateExit();
			if (self.states.annotateMode.displaying) {
				this.UI.$annotatePanel.popup('close');
				self.states.annotateMode.displaying = false;
			}
			// self.focusOn(self.states.currentFocus.target);
		}

	};


	this.setCamState = function (state) {

		this.states.camState = state;

	};

	this.setCamMoved = function (value) {
		if (this.states.currentFocus) {
			// console.log('setting cam moved to', value);
			this.states.currentFocus.camMoved = value;
		}
	};

	function buildTweens() {

		// CAMERA TWEENS
		self.tweens.camera.position = new TWEEN.Tween(self.scene.camTarget.position);
		self.tweens.camera.azimuth = new TWEEN.Tween(self.scene.camTarget.rotation);
		self.tweens.camera.orbit = new TWEEN.Tween(self.scene.camTarget.rotation);
		self.tweens.camera.altitude = new TWEEN.Tween(self.scene.camAltitude.rotation);
		self.tweens.camera.distance = new TWEEN.Tween(self.scene.camera.position);
		self.tweens.camera.zoom = new TWEEN.Tween(self.scene.camTarget.scale);
		self.tweens.camera.offset = new TWEEN.Tween(self.scene.lookAtVector);

		// EXPLODE
		self.tweens.explode = new TWEEN.Tween({ value: 0 });

	};

	this.button_annotate = function () {

		self.setAnnotateMode(!self.states.annotateMode.active);

	};

	this.button_zoom = function (e) {

		var zoomValue = self.states.zoomed ? 'false' : 'true';
		self.controller.updateHash('zoom', zoomValue);

	};

	this.button_snapshot = function () {

		self.scene.saveAsImage();

	};

	this.button_reset = function () {

		self.UI.triggerChosenChange('');
		self.triggerIsolate(0);
		self.states.explode.distance.current = 0;
		self.controller.updateHash('focus', 'Brain');
		self.controller.updateHash('zoom', 'false');

	};

	this.button_fullscreen = function (event) {

		if (!self.states.fullscreen.enabled) return;

		var fullInd = 4;
		var fullClass2 = Bapp.Config.UI.header.menu.menuList2[fullInd];
		var fullEl = self.UI.buttonsUl.childNodes[fullInd];

		var fs = self.states.fullscreen;
		var fullscreenChange = fs.vendor[fs.key.fullscreenchange];
		var fullscreenCurrent = fs.vendor[fs.key.fullscreenElement];


		var exitHandle = function () {
			if (document[fullscreenCurrent] === null) {
				self.button_fullscreen('exit')
			}
		};

		if (event === 'exit') {
			self.container.parentNode.removeEventListener(fullscreenChange, exitHandle, false);
			fullEl.classList.remove(fullClass2);
			fs.current = false;
			return;

		}


		if (!fs.current) {

			// enter fullscreen
			self.container.parentNode[fs.vendor[fs.key.requestFullscreen]]();
			fullEl.classList.add(fullClass2);
			self.container.parentNode.addEventListener(fullscreenChange, exitHandle, false);

			fs.current = true;

		}
		else {

			// exit fullscreen
			document[fs.vendor[fs.key.exitFullscreen]]();
		}


	};


	this.setMaterialTween = function (property, outcome, duration, easing, onUpdate) {


		// console.log('setting material tween for prop', property);
		// console.log('onupdate is', onUpdate.toString());

		var tween = new TWEEN.Tween(property)
			.to(outcome, duration)
			.easing(easing);

		if (onUpdate) tween.onUpdate(function () {

			if (onUpdate) onUpdate.call(this);


			for (var prop in outcome) {
				// if (Math.ceil(this[prop]*100)*0.01 == Math.round(outcome[prop]*100)*0.01) {
				if (Math.abs(outcome[prop] - this[prop]) < 0.01) {
					this[prop] = outcome[prop];
					// console.log('tween complete');
					onUpdate.call(this, true, outcome[prop]);
					// console.log(outcome[prop]);
					return navTweenComplete(tween);
				}
			}

		});


		tween.start();

		this.states.tweens.navigation.push(tween);

		return tween;

	};

	this.setCameraTween = function (camProp, outcome, duration, easing, loop, repeat) {

		// console.log('setting cam animation tween');
		// console.log(camProp);
		// console.log(outcome);

		// delete anything in outcome that's already there
		for (var key in outcome) {
			if (camProp[key] == outcome[key])
				delete outcome[key];
		}

		if (Object.keys(outcome).length === 0) {
			return
		}

		var tween = this.tweens.camera[camProp];
		if (loop) tween.repeat(repeat);

		if (camProp === 'azimuth' || camProp === 'altitude') {

			// its a rotation tween
			// we need to look at the current tween and the target and take the shortest route
			var valObj = tween.getInfo().object;
			var key = Object.keys(outcome)[0];

			var currVal = valObj[key];
			// console.log('currVal', currVal);
			// console.log('targVal', outcome[key]);
			var diff = valObj[key] - outcome[key];
			// console.log('diff', diff);

			if (diff > Math.PI) outcome[key] += PI2;
			else if (diff < -Math.PI) outcome[key] -= PI2;

			// if (camProp === 'altitude') console.log('altitude', key);

		}

		tween.to(outcome, duration)
			.easing(easing)
			.onUpdate(function () {
				for (var prop in outcome) {
					if (Math.abs(outcome[prop] - this[prop]) < 0.01) {
						this[prop] = outcome[prop];
						return navTweenComplete(tween);
					}
				}
			})
			// .onComplete(function(){
			// 	navTweenComplete(tween)
			// })

			.start();

		if (camProp !== 'orbit' && camProp !== 'zoom') {
			this.states.tweens.navigation.push(tween);
		}

		return tween;

	};


	// Helper funcs

	function anyIndexOf(str, list) {
		for (var i = 0; i < list.length; i++) {
			if (str.indexOf(list[i]) !== -1) return list[i];
		}
		return false;
	};

	function getFullscreenVendor() {

		var key = {
			fullscreenEnabled: 0,
			fullscreenElement: 1,
			requestFullscreen: 2,
			exitFullscreen: 3,
			fullscreenchange: 4,
			fullscreenerror: 5,
		};

		var webkit = [
			'webkitFullscreenEnabled',
			'webkitFullscreenElement',
			'webkitRequestFullscreen',
			'webkitExitFullscreen',
			'webkitfullscreenchange',
			'webkitfullscreenerror',
		];

		var moz = [
			'mozFullScreenEnabled',
			'mozFullScreenElement',
			'mozRequestFullScreen',
			'mozCancelFullScreen',
			'mozfullscreenchange',
			'mozfullscreenerror',
		];

		var ms = [
			'msFullscreenEnabled',
			'msFullscreenElement',
			'msRequestFullscreen',
			'msExitFullscreen',
			'MSFullscreenChange',
			'MSFullscreenError',
		];

		self.states.fullscreen.vendor = (
			('fullscreenEnabled' in document && Object.keys(key)) ||
			(webkit[0] in document && webkit) ||
			(moz[0] in document && moz) ||
			(ms[0] in document && ms) ||
			[]
		);

		self.states.fullscreen.key = key;


	}


};
