/**
 * Asset Library
 * This promises to async load all of the sexy assets
 */
Bapp.Components.Assets = (function () {

	var initialized = false;
	var pController = false;

	var paths;
	var scene;
	var nav;
	var settings;
	var lowRes;
	var materialGoods;


	var manager = new THREE.LoadingManager();
	var fileLoader = new THREE.FileLoader(manager);
	var shaderLoader = new THREE.FileLoader(manager);
	// shaderLoader.setResponseType('text');
	// shaderLoader.setMimeType('x-shader');
	var ctexLoader = new THREE.CubeTextureLoader(manager);
	var texLoader = new THREE.TextureLoader(manager);


	var assetLibrary = {
		geometry: {},
		cubeTextures: {},
		shaders: {},
		textures: {},
	};


	function init(options) {

		scene = options.scene;
		nav = options.nav;
		settings = options.settings;
		lowRes = settings.textures === 'low';
		paths = Bapp.Config.paths;
		materialGoods = Bapp.Config.materialGoods;
	}


	function updateProgress (progress, batch) {
		pController.batchProgress[batch] = progress;
		if(document.getElementById('loader')){
			$('#loader-percentage').css({transform: 'translateX('+(progress*2)+'px)'});
			document.getElementById('loader-txt').innerHTML = progress+'%';
		}
	};


	function fetch(group, num) {

		console.log('Assets: Fetching', group.length, 'assets for data group', num, '.');


		// manager.onProgress = function(currFile, currItem, totalItems){
		// 	var progress = Math.floor(currItem/totalItems * this.percentMult);
		// 	console.log('Load progress is ' + progress + '% loaded...');
		// 	// updateProgress(progress, batch);
		// };

		return loadDataGroup(group);


	}

	// GETTERS
	function getAssets(type, name) {
		// this is good for assets organized into batches - models, and cubeTextures
		if (typeof(name) !== 'undefined') return assetLibrary[type][name];
		if (typeof(type) !== 'undefined') return assetLibrary[type];
		return assetLibrary;
	}

	function getShader(name) {
		return assetLibrary.shaders[name];
	}

	function getTexture(textureInfo) {
		if (typeof(textureInfo) == 'undefined') return null;
		if (typeof(textureInfo) === 'string') return assetLibrary.textures[removeExt(textureInfo)];
		var tex = assetLibrary.textures[removeExt(textureInfo.file)];

		if (typeof(textureInfo.repeatU) !== 'undefined') {
			tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
			tex.repeat.set(textureInfo.repeatU, textureInfo.repeatV);
		};
		return tex;
	}

	function getBatchAssets(batch) {

		var batchAssetArray = ['models', 'cubeTextures'];
		var batchAssets = {};

		for (var i=0; i<batchAssetArray.length; i++) {
			var asset = batchAssetArray[i];
			batchAssets[asset] = getAssets(asset, batch) || false;
		};

		return batchAssets;

	}

	function removeExt(filename) {
		return filename.split('.')[0];
	}

	function unloadTexture(name) {
		delete assetLibrary.textures[name];
	};

	function unloadAsset(type) {
		for (var prop in assetLibrary[type]) {
			delete assetLibrary[type][prop];
		}
	};


	function createTransformMatrix(array) {
		return new THREE.Matrix4().fromArray(array);
	}


	function parseGeo (object, batch) {

		for (var i=0; i<object.models.length; i++) {
			parseModel(object.models[i], batch, false);
		}
		if (typeof(object.animation) !== 'undefined') {
			for (var i=0; i<object.animation.length; i++) {
				parseModel(object.animation[i], batch, true);
			}
		}
		return Promise.resolve();

	}


	// LOADERS


	// function loadMaterialGoods() {
	//
	// 	console.log('loading material goods');
	//
	// 	var goodsList = ['textures', 'cubeTextures', 'shaders'];
	//
	//
	// 	var promiseList = goodsList.map(function (goods) {
	//
	// 		if (goods === 'shaders') return loadAllShaders(materialGoods.shaders);
	// 		if (goods === 'textures') return loadAllTextures(materialGoods.textures);
	// 		if (goods === 'cubeTextures') return loadAllCubeTextures(materialGoods.cubeTextures);
	//
	// 	});
	//
	// 	return Promise.all(promiseList);
	//
	// }


	function loadDataGroup(dataGroup) {

		return Promise.all(dataGroup.map(function (data) {

			// console.log(data);

			if (data.group) {
				var groupObj = scene.addGroupToScene(data);
				scene.UI.addObjToMenu(groupObj.sectionData);
				return Promise.resolve();
			}
			else if (data.file) {
				var modelUrl = paths.assetRoot + paths.models + data.file;
				return loadGeometry(modelUrl, fileLoader)
					.then(function(geometry){
						// load material goods
						if (data.material.textures) {

							// we need to fetch all textures
							var texPromiseArray = [];

							for (var texType in data.material.textures) {

								var texName = data.material.textures[texType];

								if (getTexture(texName)) {
									// console.log('already loaded', texName);
									continue;
								}

								if (texType === 'envMap'){
									var cubeTextures = Bapp.Config.materialGoods.cubeTextures;
									var cubeTexObj;
									for (var i=0; i<cubeTextures.length; i++) {
										var currCubeTex = cubeTextures[i];
										if (currCubeTex.name === texName) {
											cubeTexObj = currCubeTex;
											break;
										}
									}
									if (currCubeTex) {
										texPromiseArray.push(
											loadCubeTexture(cubeTexObj, ctexLoader)
										)
									}
									else {
										console.log('could not find information for envMap', texName);
									}
								}
								else if (texType === 'diffuseTex' || (texType === 'occlusionTex' && settings.occlusion) ){
									var texFile = texName + '.jpg';
									texPromiseArray.push(
										loadTexture(texFile, texLoader)
									);
								}
							}

							return Promise.all(texPromiseArray)
								.then(function(){
									return geometry;
								})

						}
						else {
							return geometry;
						}

					})
					.then(function(geometry){
						var mesh = scene.buildGeometry(geometry, data);
						scene.UI.addObjToMenu(mesh.sectionData);
						return Promise.resolve();
					});
			}
			else if (data.subsection) {

				var amPromiseArray = [];
				// load alpha map
				for (var sideName in data.sides) {
					var alphaMap = data.sides[sideName].alphaMap;
					if (alphaMap && !getTexture(alphaMap)){
						var tFilename = 'alphaMaps/' + alphaMap + '.jpg';
						amPromiseArray.push(
							loadTexture(tFilename, texLoader)
						)
					}
				}

				return Promise.all(amPromiseArray)
					.then(function(){
						var sectionData = scene.addSubsection(data);
						scene.UI.addObjToMenu(sectionData);
						return Promise.resolve();
					})

			}


		}))


	}



	function parseModel(model, batch, animation) {

		var nameArray = model.name.split('-');

		var geometry = new THREE.JSONLoader().parse(model).geometry;
		geometry.name = model.name || '';
		geometry.textures = {};

		if (typeof(model.transform) !== 'undefined') geometry.tMatrix = createTransformMatrix(model.transform);
		if (typeof(model.parent) !== 'undefined') geometry.parent = model.parent;

		if (typeof(model.textures) !== 'undefined') {
			var name = '';
			for (var t in model.textures) {
				geometry.textures[t] = getTexture(model.textures[t]);
				name = processFilename(model.textures[t].file);
			}
			geometry.textures.name = name;
		}

		if (typeof(assetLibrary.models[batch]) === 'undefined') assetLibrary.models[batch] = [];
		assetLibrary.models[batch].push(geometry);

	}

	function loadTexture(file, loader) {
		var fn = processFilename(file);

		return new Promise(function (resolve, reject) {
			//
			// if (typeof(assetLibrary.textures[fn]) !== 'undefined') {
			// 	console.log('texture already loaded', fn);
			// 	return resolve(assetLibrary.textures[fn]);
			// };

			// for some annoying reason, onProgress doesn't get called correctly
			var onProgress = function(prog){
				console.log('Texture load progress - ' + Math.floor(prog.loaded / prog.total * 100) + "%..." );
			};

			var onLoad = function (texture) {
				// console.log('successfully loaded '+fn);// we can do a pseudo texture loading progress here
				texture.name = fn;
				assetLibrary.textures[fn] = texture;

				return resolve(texture);
			};

			var alphaMap = (file.split('/'))[0] === 'alphaMaps';

			var filename = (!alphaMap && lowRes) ? file.split('.').join('_LR.') : file;

			loader.load(paths.assetRoot + paths.textures + filename, onLoad, onProgress);

		});
	}


	function loadCubeTexture(cubeTexObj, loader) {

		return new Promise(function (resolve, reject) {

			if (assetLibrary.textures[cubeTexObj.name]) return resolve(assetLibrary.textures[cubeTexObj.name]);


			var fullPaths = cubeTexObj.maps.map(function (file) {
				var filename = lowRes ? file.split('.').join('_LR.') : file;
				return paths.assetRoot + paths.textures + filename;

			});

			var onProgress = function(prog){
				// console.log('Cube texture load progress - ' + Math.floor(prog.loaded / prog.total * 100) + "%..." );
			};

			var onLoad = function (cubeTexture) {
				// console.log('successfully loaded '+cubeTexObj.name);
				assetLibrary.textures[cubeTexObj.name] = cubeTexture;
				return resolve(cubeTexture);
			};

			loader.load(fullPaths, onLoad, onProgress);

		});
	}

	function loadShader(filename, loader) {
		var fn = processFilename(filename);
		if (loader.manager.progBar) loader.manager.progress.text.innerHTML = "LOADING SHADERS...";

		return new Promise(function (resolve, reject) {

			if (typeof(assetLibrary.shaders[fn]) !== 'undefined') {
				// console.log('shader already loaded', fn);
				return resolve(assetLibrary.shaders[fn]);
			};

			var onLoad = function (shader) {
				//console.log('successfully loaded '+fn);
				assetLibrary.shaders[fn] = shader;
				return resolve(shader);
			};

			var loadError = function(){
				return reject('connection error!')
			}

			loader.load(paths.assetRoot + paths.shaders + filename, onLoad, undefined, loadError);

		});
	}


	function loadAllGeometry(geometryObj) {


		var geoList;
		var configList = false;

		if (geometryObj.default && geometryObj.default.length) {
			geoList = geometryObj.default;
		}

		else if (Array.isArray(geometryObj)){
			geoList = geometryObj;
			configList = true;
		}

		if (geoList) {
			return Promise.all(geoList.map(function (data) {

				if (configList && !data.file) {
					return Promise.resolve();
				}

				var filename = data.file ? data.file : data;
				var modelUrl = paths.assetRoot + paths.models + filename;

				return loadGeometry(modelUrl, fileLoader);

			}))
		}

		console.log('No geometry list');
		return Promise.reject();

	}



	function loadAllTextures(texList) {
		if (!texList.length) {
			console.log('No textures list');
			return Promise.resolve();
		}
		return Promise.all(texList.map(function (t) {
			return loadTexture(t, texLoader);
		}));
	}

	function loadAllShaders(shaderList) {
		if (!shaderList.length) {
			console.log('No shaders list');
			return Promise.resolve();
		}
		return Promise.all(shaderList.map(function (s) {
			return loadShader(s, shaderLoader);
		}));
	}

	function loadAllCubeTextures(cubetexList) {
		if (!cubetexList.length) {
			// console.log('No cube textures list');
			return Promise.resolve();
		}
		return Promise.all(cubetexList.map(function (ct) {
			return loadCubeTexture(ct, ctexLoader);
		}));
	}

	function loadGeometry(filename, loader) {
		var fn = processFilename(filename);

		return new Promise(function (resolve, reject) {
			var onLoad = function (json) {
				// console.log('loaded model', fn);
				// console.log('\n\n');
				var model = JSON.parse(json);
				var geometry = new THREE.JSONLoader().parse(model.model).geometry;
				geometry.name = fn;
				assetLibrary.geometry[fn] = geometry;
				return resolve(geometry);
			};

			loader.load(filename, onLoad);
		})
	}

	function processFilename(filename) {
		var fn = filename.split('/');
		fn = fn[fn.length - 1];
		fn = fn.split('.');
		fn.pop();
		return fn.join('.');
	}


	return {
		init: init,
		loadAllShaders: loadAllShaders,
		fetch: fetch,
		getAssets: getAssets,
		getBatchAssets: getBatchAssets,
		getShader: getShader,
		getTexture: getTexture,
		unloadTexture: unloadTexture,
		unloadAsset: unloadAsset
	}

})();