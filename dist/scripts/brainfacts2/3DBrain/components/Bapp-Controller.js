Bapp.Components.Bapp = function (options) {

	var self = this;

	this.controller = options.controller;
	this.container = options.container;
	this.settings = options.settings;
	this.playIntro = false;
	this.firstFocus = false;

	this.includeUI = this.settings.version === 'full';

	this.envReady = false;

	this.scene = null;
	this.nav = null;


	function initialize() {

		console.log('Creating Bapp...');

		// console.log('container', this.container);
		// console.log('focus', this.focus);
		// console.log('settings', this.settings);

		// INITIALIZE

		this.UI = this.includeUI ? new Bapp.Components.UI(this.settings) : false;

		loadEnvironment.call(this);
		getFocusOptions.call(this);
		initUI.call(this);
		loadAssets();

	}

	function initUI (){

		if (this.UI) {
			this.UI.init(this);
			this.controller.routerInstanceId = this.container.id;
		}

	}

	function getFocusOptions () {
		this.firstFocus = this.nav.getOptions(options.focus);
		this.firstFocus.defaultFocus = options.defaultFocus;
	}


	function loadEnvironment () {

		// console.log('loading env');
		// console.log(this.settings);

		// load env
		this.scene = new Bapp.Components.Scene(options);
		this.nav = new Bapp.Components.Nav(options);
		this.scene.nav = this.nav;
		this.nav.scene = this.scene;
		this.nav.UI = this.scene.UI = this.UI;
		this.scene.build();
		this.nav.build();

		Bapp.Components.Assets.init({scene: self.scene, nav: self.nav, settings: self.settings});

		this.envReady = true;

		this.scene.startRendering();

	}

	function sortLoadGroups () {

		var loadGroups = [];

		// start group (containing actual groups - this doesnt technically load anything)
		// plus however many actual load groups
		// plus the subsection end group
		var num_load_groups = 10;

		for (var i=0; i<num_load_groups; i++){
			loadGroups.push(new Array());
		}

		for (var i=0; i<Bapp.Config.sections.length; i++) {

			var currSection = Bapp.Config.sections[i];
			currSection.menuOrder = i;
			var index;
			if (currSection.group) index = 0;
			else if (currSection.subsection) index = num_load_groups-1;
			else index = currSection.loadGroup;

			loadGroups[index].push(currSection)

		}

		if (self.firstFocus.target === 'Brain'){
			return loadGroups;
		}

		// Now we re-arrange the load order according to first focus

		// groups always load first
		// if first focus is a hemisphere or a subsection, move them both to load second
		// else if first focus is a mesh whose parent is brain, move that mesh to load second
		// else if first focus in a mesh within a group or the group itself, move all meshes in group to load second

		if (self.firstFocus.hemisphere) {
			var subGroup = loadGroups.splice(loadGroups.length-1, 1)[0];
			var hemiGroup = loadGroups.splice(loadGroups.length-1, 1)[0];

			loadGroups.splice(1, 0, hemiGroup);
			loadGroups.splice(2, 0, subGroup);
			return loadGroups;
		}

		// now let's check to see if it's a mesh and not a group
		var focusMeshIndex;

		for (var i=1; i<loadGroups.length-1; i++) { // skips first and last
			var currGrp = loadGroups[i];
			for (var j=0; j<currGrp.length; j++){
				if (currGrp[j].label === self.firstFocus.target) {
					focusMeshIndex = i;
					break;
				}
			}
		}

		if (typeof(focusMeshIndex) !== 'undefined') {
			var focusMeshGrp = loadGroups.splice(focusMeshIndex, 1)[0];
			loadGroups.splice(1, 0, focusMeshGrp);
			return loadGroups;
		}

		// lets check to see if it's a group
		var groupsGrp = loadGroups[0];
		var isGroup = false;

		for (var i=1; i<groupsGrp.length; i++){ // starts iteration at 1 to skip main brain group
			if (groupsGrp[i].label === self.firstFocus.target) {
				isGroup = true;
				break;
			}
		}

		if (isGroup) {

			var focusGrpIndex;

			// loop through loadGroups until we find the meshes with this group as a parent
			for (var i=0; i<loadGroups.length; i++) {
				var currLoadGrp = loadGroups[i];
				for (var j=0; j<currLoadGrp.length; j++) {
					if (currLoadGrp[j].parent === self.firstFocus.target) {
						focusGrpIndex = i;
						break;
					}
				}
			}

			if (typeof(focusGrpIndex) !== 'undefined') {
				var focusGrp = loadGroups.splice(focusGrpIndex, 1)[0];
				loadGroups.splice(1, 0, focusGrp);
				return loadGroups;
			}


		}

		return loadGroups;

	}

	function loadAssets() {


		// organise load groups
		var sortedLoadGroups = sortLoadGroups();

		// console.log(sortedLoadGroups);

		var promise = Promise.resolve();

		promise.then(function(){
			var shaderArray = Bapp.Config.materialGoods.shaders;
			return Bapp.Components.Assets.loadAllShaders(shaderArray);
		})
		.then(function(){

			sortedLoadGroups.forEach(function(loadGroup, i){
				var groupNum = i+1;
				promise = promise
					.then(function(){
						// performs fetches on each group
						return Bapp.Components.Assets.fetch(loadGroup, groupNum)
					})
					.then(function(){
						// post-fetch actions
						// console.log('checking for post fetch actions');

						// create calculate center points and build leader lines for grouped geo (this order is important as to not distort the centerpoint calculations)


						// let's see if any of the loaded meshes have parent groups
						var groupedChildren = loadGroup.filter(function(obj){
							return obj.parent && obj.parent !== 'Brain'
						});

						if (groupedChildren.length) {
							// this means all the children of the group have been loaded and we need to update the group's bounding box and center point
							self.scene.processGroupedChildren(groupedChildren[0].parent);
						}

						self.controller.updateLoader(groupNum * 10);

						var readyToFocus = self.firstFocus.subsection ? (groupNum === 3) : (groupNum === 2);
						if (readyToFocus) {
							self.controller.addChangeEvents();
							self.controller.setLoaderOpacity(0.3);
							if (self.playIntro) {
								console.log('Playing Intro...');
								self.nav.UI.triggerChosenChange();
								self.nav.focusOn('Brain');
								self.controller.updateHash('intro', 'true');
							}
							else if (self.firstFocus.defaultFocus) {
								// console.log(self.firstFocus.target);
								self.nav.focusOn(self.firstFocus.target)
							}
							else {
								self.nav.UI.triggerChosenChange(self.firstFocus.target);
							}

						}

					})
			});

			promise.then(function(){
				// self.scene.updateContainerHeight();
				setTimeout(function(){
					self.controller.bappLoaded(self.container);
				}, 0)
				return Promise.resolve();
			})

		})


	}

	initialize.call(this);

};

(function() {


	function BappController () {

		// the controller's job is to instantiate and organize all instances of the brain app.
		// it also contains the necessary router functions

		// there can only be one UI per page load, and it must be noted! as this is where the router will pass the hash changes to

		var self = this;
		this.instances = {};
		this.routerInstanceId = false;
		this.loaderEl = false;


		this.showLoader = function(container) {
			if(!this.loaderEl){
				this.loaderEl = document.createElement('div');
				this.loaderEl.innerHTML = "<div><span id='loader-percentage'></span></div>";
				this.loaderEl.id = 'loadingbar';
				this.setLoaderOpacity(1);
				container.appendChild(this.loaderEl);
				this.$loaderEl = $(this.loaderEl);
				this.$loaderEl.fadeIn(500);
			}

		}

		this.hideLoader = function() {
			if (this.$loaderEl) {
				this.$loaderEl.delay(500).fadeOut(500, function (){
                    self.loaderEl = null;
                    adjustHeightIfOverlap();
                    scrollcanvas();
				});

			}
		};

		this.updateLoader = function(percentage) {
			if(this.loaderEl){
				var loaderSpan = document.getElementById('loader-percentage');

				if (!loaderSpan.tween) {
					loaderSpan.tween = new TWEEN.Tween({value: 0});
					// loaderSpan.tween.easing = TWEEN.Easing.Exponential.Out;
					loaderSpan.tween.onUpdate(function(){
						loaderSpan.style.transform = 'translateX(' + this.value + '%)';
					})
				}

				loaderSpan.tween.stop();
				loaderSpan.tween.to({value: percentage}, 500);
				loaderSpan.tween.start();
				loaderSpan.style.transform = 'translateX(' + percentage + '%)';
				// document.getElementById('loader-txt').innerHTML = progress+'%';
			}

		};

		this.setLoaderOpacity = function (opacity) {
			if (this.$loaderEl){
				this.$loaderEl.queue(function(){
					self.$loaderEl.animate({opacity: opacity}, 500).dequeue()
				})
			}
		};


		this.applyHashSettings = function (settings, hash){

			// we have args in the url and need to parse them
			var keyValueArray = hash.substr(1).split('%');

			keyValueArray.forEach(function(keyValue){
				var kv = keyValue.split('=');
				var key = kv.slice(0,1)[0];
				var value = kv.slice(-1)[0];
				if (settings.hasOwnProperty(key)) {
					settings[key] = value;
				}
			})

			if (settings.version === 'limited') {
				settings.intro = settings.labels  = false;
			}

		};

		this.getValueFromHashKey = function(key) {

			var focusSplit = location.hash.split(key+'=');

			if (focusSplit.length > 1) {
				return focusSplit.slice(-1)[0].split('&').slice(0,1)[0];
			}
			else {
				// console.log('no value for ' + key + ' found in hash');
				return false;
			}

		};

		this.updateHash = function(keyName, updatedValue) {


			var foundKey = false;
			var hash = window.location.hash;

			// we have args in the url and need to parse them
			var splitHash = hash.substr(1).split('&');

			// check split hash to see if our key is there

			for (var i=0; i<splitHash.length; i++) {

				var kv = splitHash[i].split('=');
				var key = kv.slice(0,1)[0];
				// var value = kv.slice(-1)[0];
				if (key === keyName) {
					splitHash[i] = keyName + '=' + updatedValue;
					foundKey = true;
				}

			}

			var newHash;

			if (foundKey) {
				newHash = '#' + splitHash.join('&');
			}
			// if we havent returned yet, the key was not found in the existing hash, therefore we need to append it.
			else {
				newHash = window.location.hash += ( (window.location.hash.length < 2) ? '#' : '&' ) + keyName + '=' + updatedValue ;
			}

			window.location.hash = newHash;

			if (hash === window.location.hash) {
				// if the hash hasn't changed, we still need to trigger a hashchange
				hashChange();

			}

		};

		this.createBapp = function (container, settings) {

			// console.log('create Bapp');
			// console.log(container);

			this.showLoader(container);

			// apply hash settings
			var hash = window.location.hash;
			if (hash.length > 1) {
				this.applyHashSettings(settings, hash);
			}

			// create bapp options
			var defaultFocus = Bapp.Config.defaultLoadSettings.focus;
			var focus = this.getValueFromHashKey('focus');
			var intro = this.getValueFromHashKey('intro');
			var zoom = this.getValueFromHashKey('zoom');

			var bapp_options = {
				controller: self,
				container: container,
				settings: settings,
				intro: false,
				focus: (focus && focus !== defaultFocus) ? focus : defaultFocus
			};

			bapp_options.defaultFocus = (bapp_options.focus === defaultFocus);

			// build the instance
			this.instances[container.id] = new Bapp.Components.Bapp(bapp_options);

		};


		this.bappLoaded = function (container) {

			console.log('Controller:', container.id, 'has loaded');
			this.hideLoader();

		};

		function hashChange(event) {

			// console.log('HASH CHANGE');
			// console.log(event);

			// if (!jackLocal) {
			// 	var brainRouteStr = '3d-brain';
			//
			// 	if (event && event.newURL.indexOf(brainRouteStr) === -1) {
			// 		// we're no longer in the brain route, we need to unload the brain
			// 		console.log('unloading brain');
			// 		unloadBrain3D();
			// 		return;
			// 	}
			// }

			// parse the hash change and feed it to the focus

			if (self.routerInstanceId) {

				var focus = self.getValueFromHashKey('focus');
				var zoom = self.getValueFromHashKey('zoom');
				var intro = self.getValueFromHashKey('intro');

				if (focus) {
					self.instances[self.routerInstanceId].nav.focusOn(focus);
					// check if chosen container has been updated
					if (self.instances[self.routerInstanceId].UI.$chosen.val() !== focus) {
						self.instances[self.routerInstanceId].UI.$chosen.val(focus).trigger('chosen:updated');
					}
				}
				if (zoom) self.instances[self.routerInstanceId].nav.setZoom(zoom);

				// intro auto-slide disabled

			}

		}

		this.addChangeEvents = function() {

			// this should be called just before navigation is programatically possible

			window.addEventListener("hashchange", hashChange, false);

			if (self.instances[self.routerInstanceId].settings.infoPanel) {
				self.instances[self.routerInstanceId].UI.$infoButton.click(function(){
					self.instances[self.routerInstanceId].nav.infoPanelToggle();
				});
			}



			$('#search-select-container').on('change', function(evt, params) {

				if (params && params.selected) {
					self.updateHash('focus', params.selected);
				}
				else {
					console.log('no change data');
                }
                setTimeout(function () { adjustHeightIfOverlap() }, 500)
			});


		}


	}
    var clicked = false, clickY;
    $('#bapp-main-container').on({
        'mousemove': function (e) {
            clicked && updateScrollPos(e);
        },
        'mousedown': function (e) {
            clicked = true;
            clickY = e.pageY;
        },
        'mouseup': function () {
            clicked = false;

        }
    });

    var updateScrollPos = function (e) {
        $('#details-text').scrollTop($('#details-text').scrollTop() + (clickY - e.pageY));
    }
	Bapp.Controller = new BappController();


})();

function adjustHeightIfOverlap() {
    var $element = $('#details-text');
    if (!$element.length || !$element.offset()) return;
    var offset = $element.offset();
    if (!offset) return;
    var windowHeight = $(window).height();
    var elementHeight = $element.height() + offset.top;
    var $parent = $element.parent();
    var parentHeight = ($parent && $parent.length) ? $parent.height() : windowHeight;

    var footerH = $('.ui-footer').length ? $('.ui-footer').outerHeight() : 0;
    if (elementHeight >= windowHeight) {
        $element.css('overflow-x', 'auto');
        $element.height((windowHeight - offset.top) - (footerH - 20));
    }
    else if (parentHeight && elementHeight > parentHeight) {
        $element.css('overflow-x', 'auto');
        $element.height((parentHeight - offset.top) - (footerH - 20));
    }
}

function scrollcanvas() {

    var startY, startScrollTop;

    $('canvas').on('touchstart', function (e) {
        if (e.originalEvent.touches.length > 0) {
            startY = e.originalEvent.touches[0].pageY;
            startScrollTop = $('#details-text').scrollTop();
        }
    });

    $('canvas').on('touchmove', function (e) {
        if (e.originalEvent.touches.length > 0) {
            e.preventDefault(); // Prevent default scrolling behavior

            var currentY = e.originalEvent.touches[0].pageY;
            var deltaY = startY - currentY;

            $('#details-text').scrollTop(startScrollTop + deltaY);
        }
    });

    $('canvas').on('touchend', function () {
        // Optionally handle touch end
    });


}

window.onresize = adjustHeightIfOverlap;