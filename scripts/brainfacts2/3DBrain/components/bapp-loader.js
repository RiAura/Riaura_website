var Bapp = {
	Components: {}
};

// what are the scenarios where we load the brain app?

// versions of the brain app

// TEXTURES:
// HIGH or LOW, dependant on screen width

// FULL VERSION:
// when there is only one instance of the brain app on the page (utilizing memory with full functionality)

// LIMITED VERSION:
// when there are multiple instances of the brain app on the page
// low res textures
// no labels/menu/search
// option to open full version
// only interactivity is orbit
// only showing one feature with one label (title)
// no intro animation

// how do we detect what to load?
// first we need to look at the key value pairs of the hash (to see if we're loading from direct url)
// then we need to check the id tags in the HTML (this should be the priority options)


// options
// version
// textures
//

// if we have options in the uri hash, we can assume that we are on the main brain app page, ie. it's the only app on the page
// if there are multiple tags with the b-app class, we should ignore any uri stuff and allow each of them to have their own config



function loadBrain3D () {

	// detect user settings
	var userSettings = (function() {
		var settings = UAParser() || {};

		// determine if webgl is available
		settings['webGl'] = (function() {
			// return false;
			try {
				var canvas = document.createElement('canvas');
				return !!(canvas.getContext('webgl') || canvas.getContext('experimental-webgl'));
			} catch (error) {
				return false;
			}
		})();

		return settings;

	})();

	if (!userSettings.webGl) {
		console.log('WebGL is not available for this device.');
		return;
	}

	// scripts are loaded in sequential async arrays
	var scriptsArray = [
		[
			'scripts/brainfacts2/3DBrain/libs/three',
			'scripts/brainfacts2/3DBrain/libs/stats.min',
			'scripts/brainfacts2/3DBrain/libs/html2canvas.min',
			'scripts/brainfacts2/3DBrain/libs/tweenjs'
		],
		[
			'scripts/brainfacts2/3DBrain/libs/BufferSubdivisionModifier',
			'scripts/brainfacts2/3DBrain/libs/controls',
			'scripts/brainfacts2/3DBrain/components/Bapp-UI',
			'scripts/brainfacts2/3DBrain/components/Bapp-Config',
			'scripts/brainfacts2/3DBrain/components/Bapp-Assets',
			'scripts/brainfacts2/3DBrain/components/Bapp-Nav',
			'scripts/brainfacts2/3DBrain/components/Bapp-Scene',
			'scripts/brainfacts2/3DBrain/components/Bapp-Controller'
		]
	];


	function loadScript (url) {

		return new Promise(function (resolve, reject) {
			var ready = false;
			var script = document.createElement("script");
			script.type = "text/javascript";
			script.src = url;
			script.async = true;
			script.onload = script.onreadystatechange = function () {
				if (!ready && (!this.readyState || this.readyState == "complete")) {
					ready = true;
					Bapp.Components.scripts[url] = true;
					resolve(this);
				}
			};
			script.onerror = script.onabort = reject;
			document.body.appendChild(script);
		});

	}

	function loadScripts (scriptsArray) {

		if (!Bapp.Components.hasOwnProperty('scripts')) Bapp.Components.scripts = {};

		var promise = Promise.resolve();
		scriptsArray.forEach(function (scriptGroup){
			promise = promise
				.then(function (){
					return Promise.all(scriptGroup.map(function (scriptName) {
						var url = scriptName + '.js';
						if (Bapp.Components.scripts[url]) {
							return Promise.resolve();
						}
						return loadScript(url)
					}))
				})
		})

		promise.then(function(){

				onScriptsLoaded();

		})

	}


	function calcTexRes (container, settings) {
		var safari = (settings.user.browser.name === 'Safari');
		var widthLimit = settings.widthLimit || 760;
		settings.textures = (container.offsetWidth > widthLimit && !safari) ? 'high' : 'low';
		settings.infoPanel = container.offsetWidth < widthLimit;
		settings.occlusion = settings.textures === 'high';
	}

	function setMasterContainerSize(container) {

		var master = container.parentNode;
		if (master) {
			var heightProportion = 0.8;
			master.style.height = window.innerHeight * heightProportion + 'px';
		}

	}

	function fixButtonLinks() {

		$('[href^="/"]a').each(function(){

			var aTag = $(this);
			var href = aTag.attr('href');
			var onclickStr = 'location.href="' + href + '";return false;';
			aTag.attr('onclick', onclickStr);
			aTag.removeAttr("href");

		});

		$('button#mainheader_0_SearchButton').off().on('click', function(){
			event.preventDefault();
			var searchVal = $('input#mainheader_0_SearchField').val();
			location.href='/search?q='+searchVal;
		})

	}

	function onScriptsLoaded () {

		console.log('All scripts have loaded.');

		fixButtonLinks();

		// make sure our stylesheets are good
		var stylesheets = document.getElementsByClassName('bapp-style');

		for (var i=0; i<stylesheets.length; i++) {
			stylesheets[i].disabled = false;
		}

		// we are now ready to determine how to make instances of the brain app

		// get default settings from config
		var loadSettings = Object.assign({}, Bapp.Config.defaultLoadSettings);
		loadSettings.user = userSettings;
		loadSettings.user.mobile = loadSettings.user.device.type === 'mobile';
		loadSettings.touch = !!(window.ontouchend) || window.ontouchend ===  null || window.navigator.maxTouchPoints > 0;
		// JSON.parse(JSON.stringify(Bapp.Config.defaultLoadSettings))

		// first, lets check how many containers we have
		var bappContainers = document.body.getElementsByClassName('b-app');


		// if we have no containers, we need to add the b-app class to whatever container we want to put the app in
		if (!bappContainers.length) {
			console.warn('Could not find a container to attach the Brain App to. Adding one.');

		// <div id="bapp-main-container" class="b-app"></div>

			var main = document.createElement('div');
			main.id = 'bapp-main-container';
			main.className = 'b-app';

			var master = document.getElementsByClassName('master-container')[0];

			if (master) {
				master.appendChild(main);
			}

			bappContainers = [main];
		}

		if (bappContainers.length === 1) {

			// we have a container and we can look at the uri hash for any additional settings or focus
			var container = bappContainers[0];

			// first, detect width to determine resolution of textures
			calcTexRes(container, loadSettings);

			// now let's set the size of the master container
			// setMasterContainerSize(container);

			Bapp.Controller.createBapp(container, loadSettings);

		}
		else {

			// we have multiple containers so we ignore the uri hash and look for any options in the tags themselves
			console.log('There are multiple tags with the b-app class. We need to make multiple instances of the app.');

			// console.log(bappContainers);


			for (var i=0; i<bappContainers.length; i++) {

				var container = bappContainers[i];
				// we can assume we want low res textures and we dont want intro or labels if there are multiple apps
				loadSettings.textures = 'low';
				loadSettings.focus = 'overview';
				loadSettings.intro = loadSettings.labels = false;

				// detect width to determine resolution of textures
				calcTexRes(container, loadSettings);

				// look at container for data attributes

				for (var data in container.dataset) {
					if (container.dataset.hasOwnProperty(data)) {
						if (loadSettings.hasOwnProperty(data)) {
							loadSettings[data] = container.dataset[data];
							console.log('updated loadSettings for', data, 'to', container.dataset[data]);
						}
					}
				}

			}



		}


	}


	loadScripts(scriptsArray)


};

function unloadBrain3D (){

	// disable stylesheets
	var stylesheets = document.getElementsByClassName('bapp-style');
	for (var i=0; i<stylesheets.length; i++) {
		stylesheets[i].disabled = true;
	}
	// destroy threejs scene

	// kill asset refs
	var assets = ['geometry', 'cubeTextures', 'shaders', 'textures'];
	for (var i=0; i<assets.length; i++){
		Bapp.Components.Assets.unloadAsset(assets[i])
	}


	for (var instance in Bapp.Controller.instances) {

		var currInstance = Bapp.Controller.instances[instance];

		if (!currInstance.scene) break;

		currInstance.scene.killResize();
		currInstance.scene.stopRendering();
		currInstance.scene.objectsLib = null;

		currInstance.scene.scene.traverse(function(obj) {

			// console.log(obj);
			if (obj.children.length) {
				for (var i=0; i<obj.children.length; i++){
					currInstance.scene.scene.remove(obj.children[i]);
				}
			}


			if(obj.geometry) obj.geometry.dispose();
			if(obj.material) {

				for (var i=0; i<obj.material.uniforms.length; i++) {
					var currUniform = obj.material.uniforms[i].value;
					if(currUniform.type === 1009) {
						currUniform.dispose()
					}

				}
				obj.material.dispose();
			}




		});


		currInstance.scene.renderer.dispose();
		currInstance.scene.renderer.forceContextLoss();
		currInstance.scene.renderer.context = undefined;
		currInstance.scene.renderer.domElement = undefined;


		currInstance.scene = undefined;
		currInstance.nav = undefined;
		currInstance.UI = undefined;
		currInstance = undefined;

	}

	// remove elements
	var master = $('.master-container')[0];
	while (master.lastChild) master.removeChild(master.lastChild);

}

