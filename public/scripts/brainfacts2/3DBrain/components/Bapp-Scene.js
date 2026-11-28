/**
 * Scene class
 * This builds the scene, camera, lighting, and renderer
 */

Bapp.Components.Scene = function (options) {

	var self = this;

	this.controller = options.controller;
	this.container = options.container;
	this.settings = options.settings;

	this._renderScene = false;

	this.objectsLib = {}; // groups and meshes

	this.clock = new THREE.Clock();
	this.lightPos = {x: 0, y: 50, z: 0};
	this.controls = false;
	this.lookAtVector = new THREE.Vector3(0, 0, 0);
	this.skybox = false;
	// this.screenSize = this.settings.textures === 'high' ? 'large' : 'small';
	this.screenSize = 'large';


	this.build = function () {

		console.log('Scene: Building Environment...');

		var alpha = true;

		this.scene = new THREE.Scene();


		this.renderer = new THREE.WebGLRenderer({
			antialias: true,
			alpha: true,
			logarithmicDepthBuffer: true,
			preserveDrawingBuffer: true
		});
		this.renderer.setClearColor(0x0e1215, 0);
		this.maxAnis = this.renderer.getMaxAnisotropy();

		// this.dpr = (typeof(window.orientation) !== 'undefined') ? 1 : window.devicePixelRatio; // hacky mobile check.
		this.dpr = window.devicePixelRatio || 1;
		this.renderer.setPixelRatio(this.dpr);
		// this.renderer.setPixelRatio(0.5);

		// alert(window.devicePixelRatio);
		// this.renderer.shadowMap.enabled = true;
		// this.renderer.shadowMap.type = THREE.PCFSoftShadowMap;
		// this.renderer.shadowMap.cullFace = THREE.CullFaceBack;
		// this.renderer.autoClear = true;
		// this.renderer.sortObjects = false;

		this.container.appendChild(this.renderer.domElement);

		if (Bapp.Config.stats) this.addStats();

		this.addLight();
		this.addCamera();

		// this.render();
		// this.updateSize();

		// window.addEventListener('resize', updateSize);


		console.log('Scene: Environment Build Complete.');

	}

	this.add = function (thing) {
		this.scene.add(thing);
	}

	this.killResize = function () {

		// window.removeEventListener('resize', updateSize);

	}

	this.buildParentStructures = function () {

		this.brain = new THREE.Object3D();
		this.brain.name = 'Brain';
		this.scene.add(this.brain);

		// apply brain config to brain object
		this.brain.data = Bapp.Config.sections[0];

	};

	this.getObjectsWithName = function (objName) {

		if (this.objectsLib[objName]){
			return this.objectsLib[objName];
		}

		var retArray = [];
		for (var name in this.objectsLib) {
			if (name.indexOf(objName) !== -1) {
				retArray.push(this.objectsLib[name])
			}
		}

		return retArray;

	};


	this.createLeaderLines = function(object) {
		// Leader connector line removed per user request
		return;
	};

	this.processGroupedChildren = function (parentGrp) {

		var parentObj = this.getObjectsWithName(parentGrp);

		if (parentObj) {
			this.calcCenterPoint(parentObj);
			this.createLeaderLines(parentObj);

			for (var i=0; i<parentObj.children.length; i++) {
				var currChild = parentObj.children[i];
				if (currChild.type === 'Mesh') this.createLeaderLines(parentObj.children[i]);
			}
		}


	};

	function buildDataFromConfig (sectionConfig) {

		var sectionData = sectionConfig;

		var defaultConfig = Bapp.Config.defaults;

		if (sectionConfig.leaders) {

			sectionData = deepmerge({leaders: defaultConfig.leaders}, sectionConfig)

		}

		// for some dumb reason, deep merge ignores arrays so we need to do a custom check. alphas is the only important one atm
		if (sectionConfig.leaders && sectionConfig.leaders.lines && sectionConfig.leaders.lines.alphas) {
			sectionData.leaders.lines.alphas = sectionConfig.leaders.lines.alphas;
		}

		return sectionData;

	}

	function addSubsectionData(sectionData, side) {

		var data = {};

		if (side) {

			for (var propName in sectionData) {
				if (propName !== 'sides') {
					data[propName] = sectionData[propName];
				}
			}

			data = deepmerge(data, sectionData.sides[side]);

		}
		else {
			data = sectionData;
		}

		var parent = self.getObjectsWithName(data.parent);

		if (!parent.subsectionData) parent.subsectionData = {};
		parent.subsectionData[data.label] = data;
		return data;

	}

	this.addGroupToScene = function (data) {

		var sectionData = buildDataFromConfig(data);
		var parent = getParent(sectionData.parent);
		var group = new THREE.Object3D();
		group.name = sectionData.label;
		group.sectionData = sectionData;
		parent.add(group);
		this.objectsLib[group.name] = group;
		if (parent.type === 'Scene') {
			group.centerPoint = new THREE.Vector3(0,7,0);
			this.createLeaderLines(group);
		}

		return group;

	};

	this.addSubsection = function (data) {

		var sectionData = buildDataFromConfig(data);
		var adjustedData;

		if (sectionData.sides) {
			if (sectionData.sides.left) {
				adjustedData = addSubsectionData(sectionData, 'left');
			}
			if (sectionData.sides.right) {
				adjustedData = addSubsectionData(sectionData, 'right');
			}
		}
		else {
			adjustedData = addSubsectionData(sectionData);
		}

		return adjustedData;

	};

	function getParent (parent) {
		return parent ? self.getObjectsWithName(parent) : self.scene;
	}

	this.buildGeometry = function (geometry, data) {

		var sectionData = buildDataFromConfig(data);
		var parent = getParent(sectionData.parent);

		var processedGeo;

		var subdivs = sectionData.subdivide ? (this.nav.controls.mobile ? sectionData.subdivide - 1 : sectionData.subdivide) : 0;

		if (subdivs) {

			var modifier = new THREE.BufferSubdivisionModifier( sectionData.subdivide );
			processedGeo = modifier.modify( geometry );
		}
		else {
			processedGeo = new THREE.BufferGeometry().fromGeometry(geometry);
		}

		var material = this.buildMaterial(sectionData.material);

		var nameSplit = sectionData.label.split('-');
		if (nameSplit[1] === 'cerebral_hemisphere') {
			this.nav.states.subsections[nameSplit[1]][nameSplit[2]].material = material;
		}

		// if (sectionData.material.wireframe !== 'no') {
		// 	var helper = new THREE.WireframeGeometry(currObj.geometry); // or THREE.EdgesGeometry
		// 	helper.matrixAutoUpdate = true;
		// 	helper.matrix = currObj.matrix;
		// 	var hMat = new THREE.LineBasicMaterial({color: 0xffffff})
		// 	hMat.linewidth = 0.2;
		// 	hMat.transparent = true;
		// 	hMat.opacity = 0.2;
		// 	var linesObj = new THREE.LineSegments(helper, hMat);
		// 	linesObj.renderOrder = 2;
		// 	currObj.add(linesObj);
		// }

		// if (typeof(geo.tMatrix) !== 'undefined') {
		// 	this.applyTransform(meshObj, geo.tMatrix, true, 'default');
		// }


		var mesh = new THREE.Mesh(processedGeo, material);

		mesh.name = processedGeo.name = geometry.name;
		mesh.sectionData = sectionData;

		// add to objectslib
		this.objectsLib[mesh.name] = mesh;

		if (sectionData.hover.enable) {
			this.nav.intersectArray.push(mesh);
		}

		// set opacity to 0
		// material.uniforms.opacity.value = Bapp.Config.materials.sss01.unfocus.opacity;
		material.uniforms.opacity.value = 0;
		// add to scene
		parent.add(mesh);
		// now we calculate centerpoints and build leader lines
		this.calcCenterPoint(mesh);

		if (mesh.parent.name === 'Brain') {
			this.createLeaderLines(mesh);
		}

		if (this.UI.instance.firstFocus.wholeBrain) {
			this.UI.instance.firstFocus.focusArray.push(mesh);
			if (this.nav.states.currentFocus) this.nav.states.currentFocus.focusArray.push(mesh);
		}
		else if (mesh.name === this.UI.instance.firstFocus.target) this.UI.instance.firstFocus.focusArray.push(mesh);
		else if (mesh.parent.name === this.UI.instance.firstFocus.target) this.UI.instance.firstFocus.focusArray.push(mesh);

		fadeInMesh(mesh);



		return mesh;


	};

	function fadeInMesh (mesh) {

		var duration = 1200;
		var easing = TWEEN.Easing.Cubic.InOut;

		var options = self.UI.instance.firstFocus;
		var targetOpacity = Bapp.Config.materials.sss01.focus.opacity;

		if (options) {

			var focusUniforms = Bapp.Config.materials.sss01.focus;
			var unfocusUniforms = Bapp.Config.materials.sss01.unfocus;

			targetOpacity = (options.focusArray.indexOf(mesh) === -1) ? unfocusUniforms.opacity : focusUniforms.opacity;

			if (options.subsection) {

				var hemisphere = mesh.name.split('-')[1] === 'cerebral_hemisphere';
				if (hemisphere) targetOpacity = focusUniforms.opacity;

			}

		}

		// self.nav.setMaterialTween(mesh.material.uniforms.opacity, {value: targetOpacity}, duration, easing);

		var tween = new TWEEN.Tween(mesh.material.uniforms.opacity)
			.to({value: targetOpacity}, duration)
			.easing(easing);

		tween.start();


	}


	this.addStats = function () {
		this.stats = new Stats();
		//this.stats.setMode( 1 );
		this.stats.domElement.style.position = 'absolute';
		this.stats.domElement.style.top = '0px';
		this.stats.domElement.style.zIndex = 100;
		this.container.appendChild(this.stats.domElement);
	}

	this.addLight = function () {
		var SHADOW_MAP_WIDTH = 1024;
		var SHADOW_MAP_HEIGHT = 1024;
		var ambient = new THREE.AmbientLight(0xffffff);


		// this.light = new THREE.DirectionalLight(0xffffff, 0);
		// this.light.position.set(10, 20, 10);
		// this.light.target.position.set(0,10,0);


		//this.add(lightHelper);
		this.add(ambient);
		// this.add(this.light);

		//this.light.target.updateMatrixWorld();
	}

	this.addCamera = function () {

		var config = Bapp.Config.camera;

		this.camTarget = new THREE.Object3D();
		this.camTarget.name = 'Cam_AZIMUTH';
		this.camTarget.position.set(config.position.x, config.position.y, config.position.z);
		this.camTarget.rotation.y = config.azimuth || 0;

		this.camAltitude = new THREE.Object3D();
		this.camAltitude.name = 'Cam_ALTITUDE';
		this.camAltitude.rotation.x = config.altitude || 0;

		var aspect = this.container.offsetWidth / this.container.offsetHeight;
		this.camera = new THREE.PerspectiveCamera(config.viewingAngle, aspect, config.near, config.far);
		this.camera.name = config.name;
		this.camera.position.z = config.distance || 0;

		this.camAltitude.add(this.camera);
		this.camTarget.add(this.camAltitude);
		this.add(this.camTarget);


		// if (window.plane) this.scene.remove(window.plane);
		//
		// var geometry = new THREE.PlaneGeometry( 5, 5 );
		// var material = new THREE.MeshBasicMaterial( {
		// 	color: 0xffffff,
		// 	side: THREE.DoubleSide,
		// 	transparent: true,
		// 	opacity: 0.2
		// 	// alphaMap: dTexture,
		// } );
		// var plane = new THREE.Mesh( geometry, material );
		// this.camera.add(plane)
		// plane.position.set(0,0,-10);
		//
		// window.plane = plane;




	}

	this.addSkybox = function (cTexture) {

		console.log('Scene: Adding Skybox...');


		var skyBoxGeo = new THREE.BoxGeometry(1, 1, 1);

		var uniforms = {
			tCubeA: {type: 't', value: cTexture},
			tCubeB: {type: 't', value: cTexture},
			blend: {type: 'f', value: 0},

		};

		var skyboxMat = new THREE.ShaderMaterial({
			vertexShader: Assets.getShader('cubeMap_vs'),
			fragmentShader: Assets.getShader('cubeMap_fs'),
			uniforms: uniforms,
			transparent: true,
			// depthWrite: false,
			side: THREE.BackSide
		});

		this.skybox = new THREE.Mesh(skyBoxGeo, skyboxMat);
		this.skybox.renderOrder = -3;
		this.skybox.scale.set(5000, 5000, 5000);

		this.add(this.skybox);



	}

	this.addBackdrop = function () {
		var geometry = new THREE.SphereGeometry(10000, 48, 48, 0, Math.PI);
		var backdropConfig = this.config.geometry.material.backdrop;

		var uniforms = {
			diffuse: {
				type: 'c',
				value: new THREE.Color(0, 0, 0)
			},
			glowColor: {
				type: 'c',
				//value: new THREE.Color(0x00ff00)
				value: new THREE.Color(0x3f1f1f)
			},
			opacity: {
				type: 'f',
				value: 1
			}
		}

		var material = new THREE.ShaderMaterial({
			fragmentShader: this._Assets.getShader('backdrop_fs'),
			vertexShader: this._Assets.getShader('backdrop_vs'),
			needsUpdate: true,
			// depthTest: false,
			transparent: true,
			uniforms: uniforms,
			side: THREE.BackSide,
		});
		this.backdropMesh = new THREE.Mesh(geometry, material);

	}

	this.addWireframeHelpers = function (mesh) {

		var tFunc = function (object) {
			if (object.type === 'Mesh') {
				var helper = new THREE.EdgesHelper(object, 0xffffff); // or THREE.WireframeHelper
				helper.matrixAutoUpdate = true;
				helper.matrix = object.matrix;
				helper.material.linewidth = 0.5;
				helper.material.transparent = true;
				helper.material.opacity = 0.05;
				object.add(helper);
			}
		};

		// this is fucking REGAL.
		if (typeof(mesh) !== 'undefined') {
			tFunc(mesh);
		}
		else {
			self.traverse(tFunc)
		}

	};

	function buildLines (focusObj) {

		// console.log('building lines for', focusObj.name);
		var options = focusObj.sectionData.leaders.lines;

		if (!options) return false;

		// generate arrays and push values
		var positions = [];
		var colors = [];
		var alphas = self.settings.infoPanel ? [0,0,0] : options.alphas;
		var indices = options.indices;
		var customs = options.customs;


		for (var i = 0; i < options.colors.length; i++) {

			// positions
			var posVec = options.vertices.centerOffset ?
				new THREE.Vector3(options.vertices.centerOffset.x, options.vertices.centerOffset.y + (i*10), options.vertices.centerOffset.z) : new THREE.Vector3();


			if (focusObj.centerPoint) {
				posVec = posVec.add(focusObj.centerPoint);
			}


			positions.push(posVec.x, posVec.y, posVec.z);

			// colors
			var currColor = options.colors[i];
			colors.push(currColor.r, currColor.g, currColor.b);
		}


		var uniforms = {
			opacity: {type: 'f', value: 0},
			pointA: {type: 'v3', value: new THREE.Vector3(options.vertices.pointA[self.screenSize].x, options.vertices.pointA[self.screenSize].y, options.customs[1])},
			pointB: {type: 'v3', value: new THREE.Vector3(options.vertices.pointB[self.screenSize].x, options.vertices.pointB[self.screenSize].y, options.customs[2])}
		};


		var geometry = new THREE.BufferGeometry();
		var material = new THREE.ShaderMaterial({
			vertexShader: Bapp.Components.Assets.getShader('line_vs'),
			fragmentShader: Bapp.Components.Assets.getShader('line_fs'),
			uniforms: uniforms,
			vertexColors: THREE.VertexColors,
			transparent: true,
			linewidth: 1.2,
			depthTest: false
		});


		geometry.setIndex(new THREE.BufferAttribute(new Uint16Array(indices), 1));
		geometry.addAttribute('position', new THREE.BufferAttribute(new Float32Array(positions), 3));
		geometry.addAttribute('color', new THREE.BufferAttribute(new Float32Array(colors), 3));
		geometry.addAttribute('alpha', new THREE.BufferAttribute(new Float32Array(alphas), 1));
		geometry.addAttribute('custom', new THREE.BufferAttribute(new Float32Array(customs), 1));


		var lineMesh = new THREE.LineSegments(geometry, material);
		lineMesh.renderOrder = 3;

		// here we can also build the opacity tween
		lineMesh.opacityTween = new TWEEN.Tween(material.uniforms.opacity);
		lineMesh.opacityTween.easing(TWEEN.Easing.Sinusoidal.InOut);


		focusObj.lines = lineMesh;
		focusObj.lines.displayed = false;


		return lineMesh;

	};

	this.buildMaterial = function (options) {

		var material;

		if (options && options.type === 'sss01') {

			material = _genSSSMaterial.call(this, options);
		}
		else {
			console.log('material error')
			material = new THREE.MeshLambertMaterial({
				// color: new THREE.Color(Math.random(), Math.random(), Math.random()),
				color: 0xff7757,
				transparent: true,
				opacity: 1
			});
			material.style = 'simpleLambert';
		}

		material.focus = true;

		return material;

	};

	function _genSSSMaterial (options) {

		var envMap = null;
		var diffuseTex = null;
		var alphaMapA = this.nav.createAlphaTexture();
		var alphaMapB = this.nav.createAlphaTexture();
		var defines = {};



		if (options.textures) {
			if (options.textures.envMap) {
				envMap = Bapp.Components.Assets.getTexture(options.textures.envMap);
				// envMap.anisotropy = self.maxAnis;
			}
			if (options.textures.diffuseTex) {
				diffuseTex = Bapp.Components.Assets.getTexture(options.textures.diffuseTex);
				diffuseTex.anisotropy = self.maxAnis;
			}
		}

		var uniforms = {

			// useTex: {type: 'f', value: envMap && diffuseTex ? 1 : 0},
			diffuseTex: { type: 't', value: diffuseTex },
			envMap: {type: 't', value: envMap},

			alphaMapA: {type: 't', value: alphaMapA},
			alphaMapB: {type: 't', value: alphaMapB},
			alphaMapBlend: {type: 'f', value: 0},

			glow: {type: 'f', value: 1},
			blackMult: {type: 'f', value: 1},
			whiteBlend: {type: 'f', value: 0},
			f_opacity: {type: 'f', value: 0.15},

			opacity: { type: 'f', value: 1 },

			// normalMap: { type: 't', value: normalTex},
			// normalRepeat: {type: 'v2', value: new THREE.Vector2(normalRepeat, normalRepeat) },
			// normalScale: {type: 'v2', value: new THREE.Vector2(normalScale, normalScale)},

			mFresnelBias: { type: 'f', value: 0.4 },
			mFresnelPower: { type: 'f', value: 2.0 },
			mFresnelScale: { type: 'f', value: 1.0 },

			reflectMult: { type: 'f', value: 2 }
		};


		var occlusionTex = Bapp.Components.Assets.getTexture(options.textures.occlusionTex);
		if (this.settings.occlusion && occlusionTex) {
			defines['AMBIENT_OCCLUSION'] = '';
			uniforms['occlusionTex'] = { type: 't', value: occlusionTex };
			uniforms['occlusionMix'] = { type: 'f', value: 0.9 };
		}


		//normals
		// var normalRepeat = 1.5;
		// var normalScale = 0.01;
		// var normalTex = Library.getTexture('glass_normal2');
		// normalTex.wrapS = normalTex.wrapT = THREE.RepeatWrapping;
		// normalTex.minFilter = THREE.LinearFilter;
		// normalTex.anisotropy = 16;


		var attrs = {
			vertexShader: Bapp.Components.Assets.getShader('cerebral_vs'),
			fragmentShader: Bapp.Components.Assets.getShader('cerebral_fs'),
			transparent: true,
			uniforms: uniforms,
			defines: defines
			// side: THREE.DoubleSide,
			// depthTest: false,
			// wireframe: true,
			// blending: 2
		};

		var material = new THREE.ShaderMaterial(attrs);
		material.normalMap = true;
		material.style = 'sss01';
		return material;

	}

	this.calcCenterPoint = function(object) {

		object.boundingBox = new THREE.Box3().setFromObject(object);

		var midX = object.boundingBox.min.x + ( (object.boundingBox.max.x - object.boundingBox.min.x) * 0.5 );
		var midY = object.boundingBox.min.y + ( (object.boundingBox.max.y - object.boundingBox.min.y) * 0.5 );
		var midZ = object.boundingBox.min.z + ( (object.boundingBox.max.z - object.boundingBox.min.z) * 0.5 );

		object.centerPoint = new THREE.Vector3(midX, midY, midZ);


	}

	this.calcCenterPoints = function (objects) { // takes array or object

		if (Array.isArray(objects)) {
			for (var i=0; i<objects.length; i++) {
				var currObj = objects[i];
				this.calcCenterPoint(currObj);
			}
			return;
		}

		for (var objName in objects) {
			if (objects.hasOwnProperty(objName)) {
				var currObj = objects[objName];
				this.calcCenterPoint(currObj);
			}
		}

	}

	this.saveAsImage = function(){

		// if annotation present, gotta throw the popup into our overlays div real quick

		if (this.nav.states.annotateMode.displaying) {

			var annotatePanelContainer = document.getElementById('annotation-panel').parentNode;
			var correctParent = annotatePanelContainer.parentNode;
			this.UI.overlays.appendChild(annotatePanelContainer);
			self.UI.$annotatePanel.popup('close');

		}


		// var loader = new THREE.ImageLoader();
		// loader.setCrossOrigin('anonymous');
		var img = document.createElement('img');
		img.crossOrigin = 'anonymous';
		img.style.width = '100%';

		var overlayTopMargin = self.settings.user.mobile ? 104 : 52;
		var strMime = "image/jpeg";
		var quality = Bapp.Config.UI.screenshot.quality;

		var uriData = this.renderer.domElement.toDataURL(strMime, quality);
		var canvasBase = document.createElement('canvas');
		var baseCtx = canvasBase.getContext('2d');
		canvasBase.width = self.cWidth;
		canvasBase.height = self.cHeight;

		var onRendered = function (overlaysCanvas) {
			baseCtx.drawImage(overlaysCanvas, 0, -overlayTopMargin);

			try {
				// var imgData = canvasBase.toDataURL(strMime, quality);
				var imgData = canvasBase.toDataURL(strMime, quality);
			} catch (e) {
				console.log(e);
				alert('The screenshot feature is unavailable on the device.')
			}


			// for mobile, Tap and hold over image to Save Image to your device.
			var innerImg = document.createElement('img');
			innerImg.crossOrigin = 'anonymous';

			innerImg.onload = function () {

				self.UI.$ssCanvasContainer.html(innerImg);
				self.UI.$ssCanvasContainer.css('height', self.cHeight * 0.4);
				// self.UI.$screenshotPopup.css('height', self.cHeight * 0.9);
				self.UI.$screenshotPopup.css('width', self.cWidth * (self.settings.user.mobile ? 0.8 : 0.5) );

				if (!self.settings.user.mobile) {
					// for desktop,  download button at bottom
					var name = self.nav.states.currentFocus.subsection ? self.nav.states.currentFocus.focusObject.subsectionData[self.nav.states.currentFocus.target].name : self.nav.states.currentFocus.focusObject.sectionData.name;
					var focusStr = name.split(" ").join('');
					var imageName = 'screenshot_' + focusStr + '.jpg';

					var strDownloadMime = "image/octet-stream";
					var hrefData = imgData.replace(strMime, strDownloadMime);
					self.UI.$ssButton.attr('download', imageName);
					self.UI.$ssButton.attr('href', hrefData);
				}

				self.UI.introDummy.style.left = '50%';
				self.UI.introDummy.style.top = '50%';

				setTimeout(function(){
					self.UI.$screenshotPopup.popup('open');
				}, 300);


				if (self.nav.states.annotateMode.displaying) {
					correctParent.appendChild(annotatePanelContainer);
				}


			};


			innerImg.src = imgData;


		};


		img.onload = function(){

			baseCtx.drawImage(this, 0, 0, this.width, this.height,
				0, 0, self.cWidth, self.cHeight);

			html2canvas(self.UI.overlays, {
				// logging: true,
				useCORS: true,
				onrendered: onRendered
			});

		};

		img.onerror = function (e) {
			alert('ERROR!\nUnfortunately, your browser is unable to capture a snapshot. Please update your browser to the latest version, or try a different one.')
		};

		img.src = uriData;

		// document.body.appendChild(img);

	};

	var saveFile = function (strData, filename) {

		var strMime = "image/jpeg";
		var strDownloadMime = "image/octet-stream";
		var imgSrc = self.UI.$ssCanvasContainer.first().attr('src');

		var imgData = imgSrc.replace(strMime, strDownloadMime)
		var focusStr = self.nav.states.currentFocus ? self.nav.states.currentFocus.focusObject.sectionData.name.split(" ").join('') : 'Brain';
		var imageName = 'screenshot_' + focusStr + '.jpg';


		var link = document.createElement('a');
		link.innerText = 'DOWNLOAD';
		// if (typeof link.download === 'string') {
			document.body.appendChild(link); //Firefox requires the link to be in the body
			link.download = filename;
			// link.href = data;
			// link.target = '_blank';
			link.onclick = function(){
				window.open('data:text/html;charset=utf-8,' +
					encodeURIComponent( // Escape for URL formatting
						'<!DOCTYPE html>'+
						'<html lang="en">'+
						'<head><title>Embedded Window</title></head>'+
						'<body><img style="width:100%" src="' + strData + '"/><h1>Tap and hold over image to Save Image to your device.</h1></body>'+
						'</html>'
					), '_blank'
				);
			}
			// link.click();
			// document.body.removeChild(link); //remove the link when done
		// }
		// else {
		// 	window.location.href = strData;
		// }
	};

	// DEEP MERGE FUNCS

	function isMergeableObject(value) {
		return isNonNullObject(value) && isNotSpecial(value)
	}

	function isNonNullObject(value) {
		return !!value && typeof value === 'object'
	}

	function isNotSpecial(value) {
		var stringValue = Object.prototype.toString.call(value)

		return stringValue !== '[object RegExp]'
			&& stringValue !== '[object Date]'
	}

	function emptyTarget(val) {
		return Array.isArray(val) ? [] : {}
	}

	function cloneIfNecessary(value, optionsArgument) {
		var clone = optionsArgument && optionsArgument.clone === true
		return (clone && isMergeableObject(value)) ? deepmerge(emptyTarget(value), value, optionsArgument) : value
	}

	function defaultArrayMerge(target, source, optionsArgument) {
		var destination = target.slice()
		source.forEach(function(e, i) {
			if (typeof destination[i] === 'undefined') {
				destination[i] = cloneIfNecessary(e, optionsArgument)
			} else if (isMergeableObject(e)) {
				destination[i] = deepmerge(target[i], e, optionsArgument)
			} else if (target.indexOf(e) === -1) {
				destination.push(cloneIfNecessary(e, optionsArgument))
			}
		})
		return destination
	}

	function mergeObject(target, source, optionsArgument) {
		var destination = {}
		if (isMergeableObject(target)) {
			Object.keys(target).forEach(function(key) {
				destination[key] = cloneIfNecessary(target[key], optionsArgument)
			})
		}
		Object.keys(source).forEach(function(key) {
			if (!isMergeableObject(source[key]) || !target[key]) {
				destination[key] = cloneIfNecessary(source[key], optionsArgument)
			} else {
				destination[key] = deepmerge(target[key], source[key], optionsArgument)
			}
		})
		return destination
	}

	function deepmerge(target, source, optionsArgument) {
		var sourceIsArray = Array.isArray(source)
		var targetIsArray = Array.isArray(target)
		var options = optionsArgument || { arrayMerge: defaultArrayMerge }
		var sourceAndTargetTypesMatch = sourceIsArray === targetIsArray

		if (!sourceAndTargetTypesMatch) {
			return cloneIfNecessary(source, optionsArgument)
		} else if (sourceIsArray) {
			var arrayMerge = options.arrayMerge || defaultArrayMerge
			return arrayMerge(target, source, optionsArgument)
		} else {
			return mergeObject(target, source, optionsArgument)
		}
	}

	this.updateLeaderHeaderPos = function (lineOpts) {

		// this needs to update the text and the position of the header, based on the point a and b config.

		// var options = lineOpts || this.nav.states.currentFocus.
		var header = this.UI.leaderHeader;
		if (!header) return;

		var newTextWidth = Math.ceil(header.clientWidth);
		var newTextHeight = Math.ceil(header.clientHeight);

		var halfWidth = this.cWidth * 0.5;
		var halfHeight = this.cHeight * 0.5;

		// update header position
		var pA = lineOpts.vertices.pointA[this.screenSize]; // range -1 to 1 on both x and y, with 0,0 being at the center
		var pB = lineOpts.vertices.pointB[this.screenSize];
		var xAverage = (pA.x + pB.x)*0.5;
		var yAverage = (pA.y + pB.y)*0.5;

		var headerHeight = 52;

		var topVal = Math.floor( halfHeight - yAverage*halfHeight - newTextHeight*2 + headerHeight);
		var leftVal = Math.floor( halfWidth + xAverage*halfWidth - newTextWidth*0.5);

		// header.style.width = newTextWidth + 'px';
		header.style.left = leftVal + 'px';
		header.style.top = topVal + 'px';


	};

	this.updateLeaderDetailsPos = function () {

		// console.log('updating details');

		// this needs to update the text, width and the position of the paragraph, based on the position and width of the header
		// details will ONLY be shown with reference to the header
		var topPadding = 15;

		var header = this.UI.leaderHeader;
		var details = this.UI.leaderDetails;

		if (!header || !details) return;

		details.style.top = header.offsetTop + header.clientHeight + topPadding + 'px';
		details.style.left = header.offsetLeft + header.clientWidth*0.5 - details.clientWidth*0.5 + 'px';


	};

	this.createAnnotationPointer = function() {

		var config = Bapp.Config.UI.annotateMode.pointer;

		var coneGeo = new THREE.ConeBufferGeometry( config.radius, config.height, config.segments );
		var ringGeo = new THREE.RingBufferGeometry(config.ring.inner, config.ring.outer, config.ring.segments, 1 );
		var material = new THREE.MeshBasicMaterial( {color: config.color, side: THREE.DoubleSide} );

		var ring = new THREE.Mesh( ringGeo, material );
		ring.rotation.x = -Math.PI*0.5;
		ring.position.y = config.height*0.5;
		var cone = new THREE.Mesh( coneGeo, material );
		cone.add(ring);


		this.add( cone );
		return cone;

	};

	this.updateContainerHeight = function () {
		this.container.parentNode.style.height = '100%';
	};


	function updateSize (force) {

		var padding = 0;
		self.updateContainerHeight();

		var w = self.container.offsetWidth;
		var h = self.container.offsetHeight;

		if (force || self.cWidth !== w || self.cHeight !== h) {

			// self.updateContainerHeight();

			// console.log('updating size!');
			self.cWidth = w;
			self.cHeight = h;

			// if (!self.settings.infoPanel) {
			// 	if (self.cHeight < 530) self.cHeight = 530;
			// }

			self.renderer.setSize(self.cWidth, self.cHeight);
			self.camera.aspect = self.cWidth / self.cHeight;
			self.camera.updateProjectionMatrix();

			if (self.nav.states.currentFocus) {
				var lineOpts = typeof self.nav.states.currentFocus.focusObject.sectionData.leaders !== 'undefined' ? self.nav.states.currentFocus.focusObject.sectionData.leaders.lines : false;
				if (lineOpts) {
					self.updateLeaderHeaderPos(lineOpts);
					self.updateLeaderDetailsPos();
				}
			}


			// this.updateVignette();

		}



	};

	this.updateCamera = function () {
		// console.log('updating camera');
		this.camera.updateProjectionMatrix();
		this.camera.lookAt(this.lookAtVector);

	}

	this.updateControls = function () {
		var controlState = this.nav.states.camState;
		var controls = this.nav.controls[this.nav.states.controlState];
		if (controlState === 0) { // moving balloon
			controls.update();
		}
		else {
			// console.log('not updating controls');
		}
	}


	this.startRendering = function() {

		this._renderScene = true;

		updateSize(true);
		try{ document.getElementsByClassName("master-container")[0].parentNode.style.height = 'initial'; } catch(e){};
		this.render();

	}


	this.stopRendering = function(){

		this._renderScene = false;
		if (this._requestAnimationFrameID) cancelAnimationFrame(this._requestAnimationFrameID)


	}

	/**
	 * Ye olde animation loupe
	 * @return {void}
	 */
	this.render = function () {

		if (this._renderScene) {
			this._requestAnimationFrameID = requestAnimationFrame(this.render.bind(this));
		}
		else return;

		updateSize();


		// UPDATE ACTIVE TWEENS
		TWEEN.update();

		// UPDATE CONTROLS
		// this.updateControls();

		// UPDATE ANIMATIONS - important order
		var delta = this.clock.getDelta();

		// // gpu animation
		// for (var i=0; i<this.currAnim.gpu.length; i++) {
		// 	this.currAnim.gpu[i].update(this.clock.elapsedTime);
		// };
		// // curve animation
		// for (var i=0; i<this.currAnim.curve.length; i++) {
		// 	this.currAnim.curve[i].update(delta);
		// };
		// // transform animation
		// for (var i=0; i<this.currAnim.transform.length; i++) {
		// 	this.currAnim.transform[i].update(delta);
		// };
		// // offset animation
		// for (var i=0; i<this.currAnim.offset.length; i++) {
		// 	this.currAnim.offset[i].update(delta);
		// };
		// // simple animation
		// for (var i=0; i<this.currAnim.simple.length; i++) {
		// 	this.currAnim.simple[i].update(delta);
		// };


		// UPDATE CAM
		this.updateCamera();

		// UPDATE STATS
		if (this.stats) this.stats.update();

		// RENDER SCENE
		this.renderer.render(this.scene, this.camera);
		// this.renderer.context.flush(); // "I recommend you don't hold anything back."
	}

}