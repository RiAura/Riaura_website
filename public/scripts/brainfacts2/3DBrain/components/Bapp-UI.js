Bapp.Components.UI = function (settings) {

	this.settings = settings;
	this.parentUI = null;
	this.instance = null;
	this.buttonsUl = null;
	this.$chosen = null;
	var self = this;

	this.buildHTML = function () {


		var config = Bapp.Config.UI;

		var container = document.getElementById("bapp-main-container");
		this.parentUI = document.createElement('div');
		this.parentUI.className = 'b-app-ui';

		this.overlays = document.createElement('div');
		this.overlays.className = 'b-app-overlays';
		this.parentUI.appendChild(this.overlays);

		container.appendChild(this.parentUI);


		// make ui-header
		if (config.header.enabled) {

			var header = document.createElement('div');
			header.className = config.header.className;
			header.dataset.role = 'header';

			if (config.header.menu.enabled) {
				var navList = document.createElement('ul');
				this.buttonsUl = navList;
				navList.id = config.header.menu.id;
				for (var i=0; i<config.header.menu.menuList.length; i++) {
					var itemName = config.header.menu.menuList[i];
					if (itemName === 'button_fullscreen' && this.settings.user.mobile) continue;

					var listItem = document.createElement('li');
					var aTag = document.createElement('a');
					listItem.className = itemName;
					listItem.title = config.header.menu.titleList[i];
					listItem.appendChild(aTag);
					navList.appendChild(listItem);
				}
				header.appendChild(navList);
			}

			this.parentUI.appendChild(header);

		}

		// make search container
		if (config.search.enabled) {

			var search = document.createElement('div');
			search.className = config.search.containerClass;

			this.searchSelect = document.createElement('select');
			this.searchSelect.dataset.placeholder = config.search.select.placeholder;
			this.searchSelect.className = config.search.select.className;
			this.searchSelect.id = config.search.select.id;
			this.searchSelect.style.display = 'none';
			var blank_option = document.createElement('option');
			blank_option.value = config.search.select.blank;

			this.searchSelect.appendChild(blank_option);
			search.appendChild(this.searchSelect);

			this.parentUI.appendChild(search);

		}

		// make annotateMode elements
		if (config.annotateMode.enabled) {

			//overlay
			this.annotateModeEl = document.createElement('div');
			this.annotateModeEl.className = config.annotateMode.className;
			this.annotateModeEl.innerHTML = config.annotateMode.innerHTML;
			this.parentUI.appendChild(this.annotateModeEl);


			// EDIT POPUP
			this.annEditPanel = document.createElement('div');
			this.annEditPanel.id = config.annotateMode.editPanel.id;
			this.annEditPanel.className = config.annotateMode.editPanel.className;
			this.annEditPanel.dataset.role = 'popup';
			this.annEditPanel.dataset.theme = 'a';
			this.annEditPanel.dataset.transition = 'fade';
			this.annEditPanel.dataset.dismissible = 'false';


			var popupForm = document.createElement('form');
			this.annEditPanel.appendChild(popupForm);

			// HEADER
			var popupHeader = document.createElement('h2');
			popupHeader.innerText = 'Edit your Annotation';
			popupForm.appendChild(popupHeader);

			// TITLE INPUT
			var titleLabel = document.createElement('label');
			titleLabel.setAttribute('for', config.annotateMode.editPanel.title.id);
			titleLabel.innerText = 'Title:';
			popupForm.appendChild(titleLabel);

			this.annEditTitle = document.createElement('input');
			this.annEditTitle.setAttribute('type', 'text');
			this.annEditTitle.setAttribute('name', config.annotateMode.editPanel.title.id);
			this.annEditTitle.setAttribute('placeholder', 'Annotation Title');
			this.annEditTitle.id = config.annotateMode.editPanel.title.id;
			popupForm.appendChild(this.annEditTitle);

			// ANNOTATION INPUT
			var annLabel = document.createElement('label');
			annLabel.setAttribute('for', config.annotateMode.editPanel.annotation.id);
			annLabel.innerText = 'Annotation:';
			popupForm.appendChild(annLabel);

			this.annEditAnn = document.createElement('textarea');
			this.annEditAnn.setAttribute('cols', '40');
			this.annEditAnn.setAttribute('rows', '20');
			this.annEditAnn.setAttribute('maxlength', '300');
			this.annEditAnn.setAttribute('name', config.annotateMode.editPanel.annotation.id);
			this.annEditAnn.setAttribute('placeholder', '<Your annotation here...>');
			popupForm.appendChild(this.annEditAnn);

			// ADD BUTTON
			this.annAddButton = document.createElement('a');
			this.annAddButton.id = 'add-button';
			this.annAddButton.className = 'ui-btn';
			this.annAddButton.setAttribute('type', 'button');
			this.annAddButton.innerText = 'Add';

			popupForm.appendChild(this.annAddButton);


			// ANNOTATION DRAGGABLE
			this.annPanelDummy = document.createElement('div');
			this.annPanelDummy.id = 'annPanel-dummy';


			this.annPanel = document.createElement('div');
			this.annPanel.id = config.annotateMode.annotationPanel.id;
			this.annPanel.className = config.annotateMode.annotationPanel.className;
			this.annPanel.dataset.role = 'popup';
			this.annPanel.dataset.theme = 'a';
			this.annPanel.dataset.transition = 'fade';
			this.annPanel.dataset.dismissible = 'false';

			this.annTitle = document.createElement('h3');
			this.annPanel.appendChild(this.annTitle);

			this.annText = document.createElement('p');
			this.annPanel.appendChild(this.annText);

			// this.annPanelEditButton = document.createElement('a');
			// this.annPanelEditButton.id = 'edit-button';
			// this.annPanelEditButton.className = 'ui-btn ui-mini ui-btn-inline';
			// this.annPanelEditButton.setAttribute('type', 'button');
			// this.annPanelEditButton.innerText = 'Edit';
			//
			// this.annPanel.appendChild(this.annPanelEditButton);

		}

		if (config.intro.enabled) {

			this.introDummy = document.createElement('div');
			this.introDummy.id = 'intro-dummy';

			this.introPanel = document.createElement('div');
			this.introPanel.id = config.intro.id;
			this.introPanel.className = config.intro.className;
			this.introPanel.dataset.role = 'popup';
			// this.introPanel.dataset.transition = 'fade';
			this.introPanel.dataset.theme = 'a';
			// this.introPanel.dataset.overlayTheme = 'a';
			this.introPanel.dataset.dismissible = 'false';

			var introText = document.createElement(config.intro.text.type);
			var introImg = document.createElement('img');
			introImg.src = config.intro.image.src;
			introImg.className = config.intro.image.className;
			var introButton = document.createElement('a');
			introButton.className = config.intro.button.className;

			this.introPanel.appendChild(introText);
			this.introPanel.appendChild(introImg);
			this.introPanel.appendChild(introButton);

			this.$introText = $(introText);
			this.$introImg = $(introImg);
			this.$introButton = $(introButton);

		}

		// make screenshot popup
		if (config.screenshot.enabled) {

			this.screenshotPanel = document.createElement('div');
			this.screenshotPanel.id = config.screenshot.id;
			this.screenshotPanel.className = config.screenshot.className;
			this.screenshotPanel.dataset.role = 'popup';
			this.screenshotPanel.dataset.transition = 'fade';
			this.introPanel.dataset.theme = 'a';
			this.introPanel.dataset.overlayTheme = 'a';

		// <a href="#" data-rel="back" data-role="button" data-theme="a" data-icon="delete" data-iconpos="notext" class="ui-btn-right">Close</a>
			var closeButton = document.createElement('a');
			closeButton.dataset.role = 'button';
			closeButton.dataset.rel = 'back';
			closeButton.dataset.theme = 'a';
			closeButton.dataset.icon = 'delete';
			closeButton.dataset.iconpos = 'notext';
			closeButton.className = 'ui-btn-right';
			this.screenshotPanel.appendChild(closeButton);

			var ssTitle = document.createElement('h1');
			ssTitle.innerText = config.screenshot.title.text;
			this.screenshotPanel.appendChild(ssTitle);

			var ssContainer = document.createElement('div');
			ssContainer.id = config.screenshot.container.id;
			this.screenshotPanel.appendChild(ssContainer);

			var ssCopy = document.createElement('p');
			ssCopy.id = config.screenshot.copy.id;
			ssCopy.innerText = config.screenshot.copy.text;
			this.screenshotPanel.appendChild(ssCopy);

			if (this.settings.user.mobile){
				var ssDownload = document.createElement('p');
				ssDownload.innerText = config.screenshot.button.text.mobile;
				this.screenshotPanel.appendChild(ssDownload);
			}
			else {
				var ssButton = document.createElement('a');
				ssButton.id = config.screenshot.button.id;
				ssButton.className = config.screenshot.button.className;
				ssButton.innerText = config.screenshot.button.text.desktop;
				this.screenshotPanel.appendChild(ssButton);
				this.$ssButton = $(ssButton);
			}

			this.$ssCanvasContainer = $(ssContainer);


		}

		// make ui-footer
		if (config.footer.enabled) {

			var footer = document.createElement('div');
			footer.className = config.footer.className;
			footer.dataset.role = 'footer';

			if (config.footer.slider.enabled) {

				var sContainer = document.createElement('div');
				sContainer.className = config.footer.slider.containerClass;

				var sliderLabel = document.createElement('label');
				sliderLabel.setAttribute('for', config.footer.slider.id);
				sliderLabel.setAttribute('id', config.footer.slider.label.id);
				sliderLabel.innerText = config.footer.slider.label.text;
				sContainer.appendChild(sliderLabel);

				this.sliderInput = document.createElement('input');
				this.sliderInput.id = config.footer.slider.id;
				this.sliderInput.setAttribute('type', 'range');
				this.sliderInput.setAttribute('name', config.footer.slider.id);
				this.sliderInput.setAttribute('value', "0");
				this.sliderInput.setAttribute('min', "0");
				this.sliderInput.setAttribute('max', "100");
				this.sliderInput.setAttribute('step', "10");
				sContainer.appendChild(this.sliderInput);

				footer.appendChild(sContainer);
			}

			this.parentUI.appendChild(footer);

		}

		// make textHover div
		if (config.hoverText.enabled) {
			this.hoverTextEl = document.createElement('div');
			this.hoverTextEl.className = config.hoverText.className;
			this.parentUI.appendChild(this.hoverTextEl);
		}


	};

	this.addObjToMenu = function (data) {

		// console.log('adding mesh to menu', data.name);

		var option = document.createElement('option');
		option.innerText = data.name;
		option.value = data.label;
		option.className = data.className;
		option.dataset.order = data.menuOrder;

		if (this.searchSelect.children.length == 1) {
			this.searchSelect.appendChild(option);
		}
		else {

			var numChildren = this.searchSelect.children.length;

			for (var i=1; i<numChildren; i++) { // i starts on 1 so we skip the blank option
				// var prevChild = numChildren ? this.searchSelect.children[i-1] : false;
				var currChild = this.searchSelect.children[i];
				var nextChild = (numChildren>2) ? this.searchSelect.children[i+1] : false;

				if (data.menuOrder > currChild.dataset.order){
					if (nextChild){
						if (data.menuOrder < nextChild.dataset.order){
							this.searchSelect.insertBefore(option, nextChild);
						}
					}
					else {
						this.searchSelect.appendChild(option);
					}
				}
			}

		}

		this.$chosen.trigger('chosen:updated');

	};

	function createInfoPanel() {

		var config = Bapp.Config.UI.infoPanel;

		var panelContainer = document.createElement('div');
		panelContainer.id = config.id;
		panelContainer.className = config.className;

		var panelButton = document.createElement('a');
		panelButton.className = config.button.className;


		var infoTitle = document.createElement('h1');
		// infoTitle.innerText = 'Cranial Nerve VIII Vestibulocochlear';
		infoTitle.className = config.title.className;

		var panelDetails = document.createElement('div');
		panelDetails.id = 'panel-details';
		var panelOverlay = document.createElement('div');
		panelOverlay.id = 'panel-fadeoverlay';
		// this.panelDetails.innerHTML = "<p>140 words - Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.</p>" +
		// 	"<p>Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium, totam rem aperiam, eaque ipsa quae ab illo inventore veritatis et quasi architecto beatae vitae dicta sunt explicabo. Nemo enim ipsam voluptatem quia voluptas sit aspernatur aut odit aut fugit, sed quia consequuntur magni dolores eos qui ratione voluptatem sequi nesciunt.</p>"

		panelContainer.appendChild(panelButton);
		panelContainer.appendChild(infoTitle);
		panelContainer.appendChild(panelDetails);
		panelContainer.appendChild(panelOverlay);


		this.overlays.appendChild(panelContainer);

		this.$infoPanel = $(panelContainer);
		this.$infoTitle = $(infoTitle);
		this.$infoButton = $(panelButton);
		this.$infoDetails = $(panelDetails);
		this.$infoButton.open = false;


	};


	 function createLeaderHTML() {

	 	var config = Bapp.Config.UI;

		// create leader header
		var header = document.createElement('h1');
		header.id = config.leader.header.id;
		header.innerHTML = Bapp.Config.defaults.leaders.header.text;

		header.opacityTween = new TWEEN.Tween(header.style);
		header.currentlyExiting = false;
		this.leaderHeader = header;
		this.overlays.appendChild(header);


		// create leader details
		var detailsP = document.createElement('p');
		detailsP.id = config.leader.details.id;
		detailsP.innerHTML = Bapp.Config.defaults.leaders.details.text;

		detailsP.opacityTween = new TWEEN.Tween(detailsP.style);
		detailsP.currentlyExiting = false;

		this.leaderDetails = detailsP;
		this.overlays.appendChild(detailsP);


	};

	this.triggerChosenChange = function (value) {

		var valStr = value || '';

		// $('#' + Bapp.Config.UI.search.select.id)
		this.$chosen.val(valStr).trigger('chosen:updated');

		if (value) {
			this.$chosen.trigger('change', {selected: value})
		}


	};


	this.init = function (instance) {

		this.instance = instance;

		// console.log('initializing UI...');

		if (settings.infoPanel) {
			createInfoPanel.call(this);
		}
		else {
			createLeaderHTML.call(this);
		}

		// add button click events and listeners

		for (var i=0; i<this.buttonsUl.childNodes.length; i++) {

			var listEl = this.buttonsUl.childNodes[i];

			var handler = this.instance.nav[listEl.className];

			if (handler) {

				listEl.addEventListener('click', handler, false);

				if (this.settings.touch) {
					// add ontouchstart and ontouchend
					listEl.childNodes[0].setAttribute('ontouchstart', 'this.className = "bapp-touchstart";');
					listEl.childNodes[0].setAttribute('ontouchend', "this.className = '';");
				}

				listEl.childNodes[0].className = 'bapp-hover';

			}

		}

		this.parentUI.appendChild(this.introDummy);
		this.parentUI.appendChild(this.introPanel);


		this.$intro = $(this.introPanel);
		this.$intro.popup({
			history: false,
			beforeposition: function (e, ui) {ui.positionTo = '#intro-dummy'}
			// afteropen: function (e, ui) {console.log('hi')}
		});

		this.parentUI.appendChild(this.screenshotPanel);

		this.$screenshotPopup = $(this.screenshotPanel);
		this.$screenshotPopup.trigger('create');
		this.$screenshotPopup.popup({
			history: false,
			beforeposition: function (e, ui) {ui.positionTo = '#intro-dummy'},
			afterclose: function(){
				if (self.instance.nav.states.annotateMode.displaying) {
					self.$annotatePanel.popup('open');
				}
			}
		});

		if (!this.settings.user.mobile) {
			this.$ssButton.on("click", function () {
				// self.instance.scene.saveAsImage();
				self.$screenshotPopup.popup('close');
			});
		}


		this.$slider = $(this.sliderInput);
		this.$slider.slider();
		this.$slider.slider('disable');
		this.$slider.on( "change", function( event, ui ) {

			var newValue = parseInt(this.value);
			if (isNaN(newValue)) newValue = 0;
			self.instance.nav.isolateStructureHandle(newValue);

		} );

		var config = {
			width: '100%',
			inherit_select_classes: true
		};

		this.$chosen = $(this.searchSelect);
		this.$chosen.chosen(config);

		// $('#chosen-trig').click(function(event){
		// 	$(self.searchSelect).trigger("chosen:open");
		// 	event.stopPropagation();
		// });

		this.parentUI.appendChild(this.annEditPanel);
		this.parentUI.appendChild(this.annPanelDummy);
		this.parentUI.appendChild(this.annPanel);


		// create annotation edit popup and prevent history so no hash changes
		this.$annotateEditPopup = $(this.annEditPanel);
		this.$annotateEditPopup.trigger('create');
		this.$annotateEditPopup.popup({
			history: false
		});


		this.$annotateEditPopup.on('popupafterclose', function(e, ui){
			if (self.instance.nav.states.annotateMode.displaying) {
				self.instance.nav.displayAnnotation();
			}
			else {
				self.instance.nav.states.annotateMode.editing = false;
			}
		});

		$(this.annAddButton).on("click", function () {
			self.instance.nav.states.annotateMode.displaying = true;
			self.$annotateEditPopup.popup('close');
		});


		this.$annotatePanel = $(this.annPanel);
		this.$annotatePanel.trigger('create');
		this.$annotatePanel.popup({
			history: false,
			beforeposition: function (e, ui) {ui.positionTo = '#annPanel-dummy'},
		});

		this.$annotatePanel.draggable({
			cursor: 'move',
			containment: '.b-app canvas',
			drag: function (e){
				// console.log('DRAG!');
				// console.log(e);
			}
		});




	};


	this.buildHTML();


}