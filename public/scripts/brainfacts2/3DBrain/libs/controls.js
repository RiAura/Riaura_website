THREE.OrbitControls = function ( nav ) {

	this.nav = nav;
	this.domElement = nav.scene.renderer.domElement;
	this.camera = nav.scene.camera;

	this.alt = this.camera.parent;
	this.azi = this.alt.parent;
	
	this.mobile = false;

	this.enabled = true;

	this.orbit = {
		speed: {
			desktop: 1,
			mobile: 1
		}
	};

	this.zoom = {
		enabled: true,
		speed: {
			desktop: 1,
			mobile: 0.7
		},
		min: 10,
		max: 100
	};

	this.keys = {
		enabled: true,
		speed: 1.5,
		easing: TWEEN.Easing.Quartic.InOut
	}

	this.mousewheel = {
		enabled: true,
		speed: 0.01
	}

	this.damping = {
		enabled: true,
		easing: TWEEN.Easing.Quartic.Out,
		time: { //ms
			// desktop: 1,
			desktop: 1000,
			// mobile: 1,
			mobile: 1000
		}
	};

	this.clickThreshold = 1; // this is the amount someone has to drag (mouse or touch move, before it disables the hotspot click)

	this.limit = {
		up: Math.PI*0.5 - 0.5,
		down: -Math.PI*0.5 + 0.5
	};


	// The four arrow keys
	this.keyCodes = { LEFT: 37, UP: 38, RIGHT: 39, BOTTOM: 40 };

	// Mouse buttons
	this.mouseButtons = { LEFT: THREE.MOUSE.LEFT, RIGHT: THREE.MOUSE.RIGHT };


	// device orientation
	this.camera.rotation.reorder( "YXZ" );
	this.gyroDetected = typeof(window.orientation) !== 'undefined' || false;
	this.gyroEnabled = false;
	this.gyroYoffset = -2.9;
	this.gyroXoffset = 0.5;

	this.deviceOrientation = {};
	this.screenOrientation = 0;

	this.alpha = 0;
	this.alphaOffsetAngle = 0;

	var setObjectQuaternion = function() {

		var zee = new THREE.Vector3( 0, 0, 1 );
		var euler = new THREE.Euler();
		var q0 = new THREE.Quaternion();
		var q1 = new THREE.Quaternion( - Math.sqrt( 0.5 ), 0, 0, Math.sqrt( 0.5 ) ); // - PI/2 around the x-axis

		return function( quaternion, alpha, beta, gamma, orient ) {
			euler.set( beta, alpha, - gamma, 'YXZ' ); // 'ZXY' for the device, but 'YXZ' for us
			quaternion.setFromEuler( euler ); // orient the device
			quaternion.multiply( q1 ); // camera looks out the back of the device, not the top
			quaternion.multiply( q0.setFromAxisAngle( zee, - orient ) ); // adjust for screen orientation
		}

	}();

	////////////
	// internals

	var scope = this;

	var PI_HALF = Math.PI * 0.5;
	var PI_2 = Math.PI * 2;

	var STATE = { NONE : -1, CLICK_AZIALT : 0, CLICK_ZOOM : 1, TOUCH_AZIALT : 2, TOUCH_ZOOM : 3 };
	var state = STATE.NONE;

	var azialt = new THREE.Vector2();
	var azialtStart = new THREE.Vector2();
	var azialtEnd = new THREE.Vector2();
	var azialtDelta = new THREE.Vector2();

	var scale = 1.0;
	var zoomStart = new THREE.Vector2();
	var zoomEnd = new THREE.Vector2();
	var zoomDelta = new THREE.Vector2();


	// MOUSE SHIT
	var currLeftMouse = {x:0,y:0};
	var targetLeftMouse = {x:0, y:0};
	var leftMouseTween = false;
	var leftMouseXthreshold = 10;
	var leftMouseYthreshold = 10;

	var currRightMouse = {x:0,y:0};
	var targetRightMouse = {x:0, y:0};
	var rightMouseTween = false;
	var rightMouseXthreshold = 10;
	var rightMouseYthreshold = 10;

	var whereWheelIs = {x: 0};
	var whereWheelIsGoing = {x: 0};
	var wheelTween = false;

	// KEYS
	var whereKeyOrbitIs = {value: 0};
	var whereKeyOrbitIsGoing = {value: 0};
	var keyState = STATE.NONE;
	var keyTween = false;

	// TOUCH
	var whereOrbitIs = {x: 0, y: 0};
	var whereOrbitIsGoing = {x: 0, y: 0};
	var touchOrbitTween = false;
	var oneTouchXthreshold = 10;
	var oneTouchYthreshold = 10;

	var whereZoomIs = {x: 0, y: 0};
	var whereZoomIsGoing = {x: 0, y: 0};
	var touchZoomTween = false;
	var twoTouchYthreshold = 10;


	// for reset

	this.position0 = this.camera.position.clone();

	// events

	var changeEvent = { type: 'change' };
	var startEvent = { type: 'start' };
	var endEvent = { type: 'end' };

	function getZoomScale(delta) {

		var speed = 0.1 * (scope.mobile ? scope.zoom.speed.mobile : scope.zoom.speed.desktop);
		return Math.pow( 0.97, speed * delta );

	}

	this.letsZoom = function (deltaY) {

		var absDelta = Math.abs(deltaY);

		if ( deltaY > 0 ) {
			// zoom in
			scale /= getZoomScale(absDelta) ;
		} else if ( deltaY < 0 ) {
			// zoom out
			scale *= getZoomScale(absDelta)
		}

	}

	// pass in x,y of change desired in pixel space,
	// right and down are positive
	this.azialt = function ( deltaX, deltaY ) {

		var azialtMultiple = this.mobile ? (0.005 * this.orbit.speed.mobile) : (0.01 * this.orbit.speed.desktop);
		azialt.set(azialtMultiple * deltaX, azialtMultiple * deltaY);

	};


	this.update = function () {

		if (!this.enabled) return;

		// GYRO
		if (this.gyroDetected && this.gyroEnabled) {
			var alpha = this.deviceOrientation.alpha ? THREE.Math.degToRad( this.deviceOrientation.alpha ) + this.alphaOffsetAngle : 0; // Z
			var beta = this.deviceOrientation.beta ? THREE.Math.degToRad( this.deviceOrientation.beta ) : 0; // X'
			var gamma = this.deviceOrientation.gamma ? THREE.Math.degToRad( this.deviceOrientation.gamma ) : 0; // Y''
			var orient = this.screenOrientation ? THREE.Math.degToRad( this.screenOrientation ) : 0; // O

			setObjectQuaternion( this.camera.quaternion, alpha, beta, gamma, orient );

			this.camera.rotation.x += this.gyroXoffset;
			this.camera.rotation.y += this.gyroYoffset;
			this.alpha = alpha;
		}
		else if (!this.gyroDetected || !this.gyroEnabled){
			// if (this.mobile) azialt.y *= -1;
			var newAlt = this.alt.rotation.x - azialt.y;
			// this.alt.rotation.x = Math.max( -this.limit.up, Math.min( this.limit.down, newAlt));
			this.alt.rotation.x = newAlt;
		}

		// ALWAYS UPDATE azi
		var newAzi = this.azi.rotation.y - azialt.x;
		if (newAzi > Math.PI) {
			newAzi -= PI_2;
		} else if (newAzi < -Math.PI) {
			newAzi += PI_2;
		}
		this.azi.rotation.y = newAzi;

		// update scale, apply limits
		this.camera.position.z *= scale;
		this.camera.position.z = Math.max( scope.zoom.min, Math.min( scope.zoom.max, Math.abs(this.camera.position.z) ) );

		this.nav.setCamMoved(true);


		// reset values
		azialt.set(0, 0);
		scale = 1.0;

	};

	var onDeviceOrientationChangeEvent = function( event ) {

		scope.deviceOrientation = event;
		scope.update();

	};


	var onScreenOrientationChangeEvent = function() {

		scope.screenOrientation = window.orientation || 0;
		scope.update();

	};


	function createLeftMouseTween () {

		leftMouseTween = new TWEEN.Tween(currLeftMouse);
		leftMouseTween.easing(scope.damping.easing);

		leftMouseTween.onUpdate(function(){

			azialtEnd.set( currLeftMouse.x, currLeftMouse.y );
			azialtDelta.subVectors( azialtEnd, azialtStart );
			if (Math.abs(azialtDelta.x) > scope.clickThreshold || Math.abs(azialtDelta.y) > scope.clickThreshold) {
				scope.nav.setCamState(state);
			}

			// if (state !== STATE.NONE) {
			// 	console.log('curr: ' + currLeftMouse.x + ', targ: ' + targetLeftMouse.x + ', elapsed: ' + leftMouseTween.getInfo().elapsed);
			// }

			scope.azialt( azialtDelta.x, azialtDelta.y );
			azialtStart.copy( azialtEnd );
			scope.update();

		});

		leftMouseTween.onComplete(function() {
			leftMouseTween.stop();
		});

	}

	function createRightMouseTween () {

		rightMouseTween = new TWEEN.Tween(currRightMouse);
		rightMouseTween.easing(scope.damping.easing);

		rightMouseTween.onUpdate(function(){
			zoomEnd.set( currRightMouse.x, currRightMouse.y );
			zoomDelta.subVectors( zoomEnd, zoomStart );
			if (Math.abs(zoomDelta.y) > scope.clickThreshold) {
				scope.nav.setCamState(state);
			}
			scope.letsZoom(zoomDelta.y);
			zoomStart.copy( zoomEnd );
			scope.update();
		});

		rightMouseTween.onComplete(function() {
			// zoomEnd.set(currRightMouse.x, currRightMouse.y);
			// zoomStart.copy(zoomEnd);
			rightMouseTween.stop();
		});

	}

	function onMouseDown( event ) {

		if ( scope.enabled === false ) return;
		event.preventDefault();

		// console.log('CONTROLS: MOUSE DOWN');

		if ( event.button === scope.mouseButtons.LEFT ) {

			state = STATE.CLICK_AZIALT;
			azialtStart.set( event.clientX, event.clientY );
			scope.nav.states.altAziOffset = true;
			// console.log(scope.nav.container);
			scope.nav.container.classList.add('b-app-dragging');

		}

		else if ( event.button === scope.mouseButtons.RIGHT ) {

			if ( scope.zoom.enabled === false ) return;
			state = STATE.CLICK_ZOOM;
			zoomStart.set( event.clientX, event.clientY );
			scope.nav.container.classList.add('b-app-zoom');

		}

		if ( state !== STATE.NONE ) {

			if (state === STATE.CLICK_AZIALT) {


				currLeftMouse.x = event.clientX;
				currLeftMouse.y = event.clientY;

				leftMouseTween.stop();
				azialtEnd.set(currLeftMouse.x,currLeftMouse.y);
				azialtStart.copy( azialtEnd );


			}

			else if (state === STATE.CLICK_ZOOM) {

				currRightMouse.x = event.clientX;
				currRightMouse.y = event.clientY;

				rightMouseTween.stop();
				zoomEnd.set(currRightMouse.x,currRightMouse.y);
				zoomStart.copy( zoomEnd );

			}

			window.addEventListener( 'mousemove', onMouseMove, false );
			window.addEventListener( 'mouseup', scope.onMouseUp, false );
			scope.domElement.addEventListener( 'mousemove', onMouseMove, false );
			scope.domElement.addEventListener( 'mouseup', scope.onMouseUp, false );
			scope.dispatchEvent( startEvent );
		}


	}



	function onMouseMove( event ) {

		if ( scope.enabled === false ) return;

		// Ensure hovering does not rotate: must have mouse button pressed down to drag
		if ( typeof event.buttons === 'number' && event.buttons === 0 ) {
			scope.onMouseUp();
			return;
		}

		event.preventDefault();

		if (state === STATE.CLICK_AZIALT) {

			targetLeftMouse.x = event.clientX;
			targetLeftMouse.y = event.clientY;

			// console.log(leftMouseTween.isPlaying);
			// console.log(targetLeftMouse.x);

			// I don't quite know why, because this is silly complicated,
			// but if you only set a new tween when the difference of targ and curr mouse pos is under a threshold,
			// it kills the jerkiness

			if (!leftMouseTween.isPlaying || ( Math.abs(targetLeftMouse.x - currLeftMouse.x) < leftMouseXthreshold && Math.abs(targetLeftMouse.y - currLeftMouse.y) < leftMouseYthreshold ) ) {

				if (leftMouseTween.isPlaying) leftMouseTween.stop();
				leftMouseTween.to(targetLeftMouse, scope.damping.time.desktop).start();

			}


		}

		else if (state === STATE.CLICK_ZOOM) {

			if ( scope.zoom.enabled === false ) return;

			targetRightMouse.x = event.clientX;
			targetRightMouse.y = event.clientY;

			// console.log(Math.abs(targetRightMouse.y - currRightMouse.y));

			if ( !rightMouseTween.isPlaying || ( Math.abs(targetRightMouse.y - currRightMouse.y) < rightMouseYthreshold ) ) {
				if (rightMouseTween.isPlaying) rightMouseTween.stop();
				rightMouseTween.to(targetRightMouse, scope.damping.time.desktop).start();
			}



		}

	}

	this.onMouseUp = function() {

		if ( scope.enabled === false ) return;

		window.removeEventListener( 'mousemove', onMouseMove, false );
		window.removeEventListener( 'mouseup', scope.onMouseUp, false );
		scope.domElement.removeEventListener( 'mousemove', onMouseMove, false );
		scope.domElement.removeEventListener( 'mouseup', scope.onMouseUp, false );
		if (leftMouseTween && leftMouseTween.isPlaying) leftMouseTween.stop();
		if (rightMouseTween && rightMouseTween.isPlaying) rightMouseTween.stop();
		scope.dispatchEvent( endEvent );
		state = STATE.NONE;
		scope.nav.setCamState(state);
		scope.nav.container.classList.remove('b-app-dragging');
		scope.nav.container.classList.remove('b-app-zoom');

	}

	window.addEventListener( 'blur', function() {
		if (state !== STATE.NONE) {
			scope.onMouseUp();
		}
	}, false );


	// KEYS

	function createKeyTween () {

		keyTween = new TWEEN.Tween(whereKeyOrbitIs);
		keyTween.easing(scope.keys.easing);

		keyTween.onUpdate(function(){
			if(keyTween.enable) {
				if (keyState === 'left') scope.azialt( whereKeyOrbitIs.value, 0 );
				else if (keyState === 'right') scope.azialt( -whereKeyOrbitIs.value, 0 );
				else if (keyState === 'up') scope.azialt( 0, whereKeyOrbitIs.value );
				else if (keyState === 'down') scope.azialt( 0, -whereKeyOrbitIs.value );
				scope.update();
			}
		});

		keyTween.onComplete(function() {
			scope.dispatchEvent( endEvent );
			keyTween.stop();
		});

	}


	function onKeyDown( event ) {

		if ( scope.enabled === false || scope.keys.enabled === false ) return;

		switch ( event.keyCode ) {

			case scope.keyCodes.UP:
				keyState = 'up';
				break;

			case scope.keyCodes.BOTTOM:
				keyState = 'down';
				break;

			case scope.keyCodes.LEFT:
				keyState = 'left';
				break;

			case scope.keyCodes.RIGHT:
				keyState = 'right';
				break;

		}

		whereKeyOrbitIs.value = scope.keys.speed;
		whereKeyOrbitIsGoing.value = 0;

		if (keyTween.isPlaying) keyTween.stop();
		keyTween.from(whereKeyOrbitIs);
		keyTween.to(whereKeyOrbitIsGoing, scope.damping.time.desktop);
		keyTween.enable = true;
		keyTween.start();

		scope.dispatchEvent( startEvent );

	}


	// MOUSEWHEEL
	function createWheelTween () {

		wheelTween = new TWEEN.Tween(whereWheelIs);
		wheelTween.easing(scope.damping.easing);

		wheelTween.onUpdate(function(){
			if(wheelTween.enable) {
				// Reversing zoom direction: deltaY > 0 (minimise / pinch-in) zooms out, deltaY < 0 (maximise / pinch-out) zooms in
				scope.letsZoom(whereWheelIs.x);
				scope.update();
			}
		});

		wheelTween.onComplete(function() {
			scope.dispatchEvent( endEvent );
			rightMouseTween.stop();
		});

	}

	function onMouseWheel( event ) {

		// Allow normal webpage scrolling unless user explicitly holds Ctrl or pinches
		if (!event.ctrlKey && !event.metaKey) {
			return;
		}

		if ( scope.enabled === false || scope.mousewheel.enabled === false || ( state !== STATE.NONE && state !== STATE.CLICK_AZIALT ) ) return;

		event.preventDefault();
		event.stopPropagation();

		whereWheelIs = {x: event.deltaY * scope.mousewheel.speed};
		whereWheelIsGoing = {x: 0};

		if (wheelTween.isPlaying) wheelTween.stop();
		wheelTween.from(whereWheelIs);
		wheelTween.to(whereWheelIsGoing, scope.damping.time.desktop);
		wheelTween.enable = true;
		wheelTween.start();

		scope.dispatchEvent( startEvent );

	}


	function createTouchOrbitTween () {

		touchOrbitTween = new TWEEN.Tween(whereOrbitIs);
		touchOrbitTween.easing(scope.damping.easing);

		touchOrbitTween.onUpdate(function(){

			azialtEnd.set( whereOrbitIs.x, whereOrbitIs.y );
			azialtDelta.subVectors( azialtEnd, azialtStart );
			if (Math.abs(azialtDelta.x) > scope.clickThreshold || Math.abs(azialtDelta.y) > scope.clickThreshold) {
				scope.nav.setCamState(state);
			}
			scope.azialt( azialtDelta.x, azialtDelta.y );
			azialtStart.copy( azialtEnd );
			scope.update();

		});

		touchOrbitTween.onComplete(function() {
			touchOrbitTween.stop();
		});

	}

	function createTouchZoomTween () {

		touchZoomTween = new TWEEN.Tween(whereZoomIs);
		touchZoomTween.easing(scope.damping.easing);

		touchZoomTween.onUpdate(function(){
			zoomEnd.set( whereZoomIs.x, whereZoomIs.y );
			zoomDelta.subVectors( zoomEnd, zoomStart );
			if (Math.abs(zoomDelta.y) > scope.clickThreshold) {
				scope.nav.setCamState(state);
			}
			scope.letsZoom( -zoomDelta.y );
			zoomStart.copy( zoomEnd );
			scope.update();
		});

		touchZoomTween.onComplete(function() {
			touchZoomTween.stop();
		});

	}

	function onTouchStart( event ) {

		if ( scope.enabled === false ) return;

		if ( event.touches.length === 1 ) {

			// one-fingered touch: orbit

			state = STATE.TOUCH_AZIALT;
			azialtStart.set( event.touches[0].pageX, event.touches[0].pageY );


		}

		else if (event.touches.length === 2) {
			// two-fingered touch: zoom
			if ( scope.zoom.enabled === false ) return;

			var dx = event.touches[ 0 ].pageX - event.touches[ 1 ].pageX;
			var dy = event.touches[ 0 ].pageY - event.touches[ 1 ].pageY;
			var distance = Math.sqrt( dx * dx + dy * dy );

			zoomStart.set( 0, distance );

			state = STATE.TOUCH_ZOOM;

		}

		else {
			state = STATE.NONE;
		}

		if (state !== STATE.NONE) {

			if ( state === STATE.TOUCH_AZIALT ) {

				whereOrbitIs.x = event.touches[0].pageX;
				whereOrbitIs.y = event.touches[0].pageY;
				touchOrbitTween.stop();
				azialtEnd.set( whereOrbitIs.x, whereOrbitIs.y );
				azialtStart.copy( azialtEnd );

			}
			else if ( state === STATE.TOUCH_ZOOM ) {

				whereZoomIs.x = 0;
				whereZoomIs.y = distance;
				touchZoomTween.stop();
				zoomEnd.set( whereZoomIs.x, whereZoomIs.y );
				zoomStart.copy( zoomEnd );

			}

			scope.dispatchEvent( startEvent );

		}



	}

	function onTouchMove( event ) {

		if ( scope.enabled === false ) return;

		if (scope.nav.states.annotateMode.touchDown) {
			state = STATE.NONE;
			return;
		}

		event.preventDefault();
		event.stopPropagation();

		if ( state === STATE.TOUCH_AZIALT ) {

			whereOrbitIsGoing.x = event.touches[0].pageX;
			whereOrbitIsGoing.y = event.touches[0].pageY;

			if (!touchOrbitTween.isPlaying || ( Math.abs(whereOrbitIsGoing.x - currLeftMouse.x) < oneTouchXthreshold && Math.abs(whereOrbitIsGoing.y - currLeftMouse.y) < oneTouchYthreshold ) ) {
				if (touchOrbitTween.isPlaying) touchOrbitTween.stop();
				touchOrbitTween.to(whereOrbitIsGoing, scope.damping.time.desktop).start();
			}

		}

		else if ( state === STATE.TOUCH_ZOOM ) {

			if ( scope.zoom.enabled === false ) return;


			var dx = event.touches[ 0 ].pageX - event.touches[ 1 ].pageX;
			var dy = event.touches[ 0 ].pageY - event.touches[ 1 ].pageY;
			var distance = Math.sqrt( dx * dx + dy * dy );

			whereZoomIsGoing.x = 0;
			whereZoomIsGoing.y = distance;

			if ( !touchZoomTween.isPlaying || ( Math.abs(whereZoomIsGoing.y - whereZoomIs.y) < twoTouchYthreshold ) ) {
				if (touchZoomTween.isPlaying) touchZoomTween.stop();
				touchZoomTween.to(whereZoomIsGoing, scope.damping.time.desktop).start();
			}

		}
		else {
			state = STATE.NONE;
		}


	};

	function onTouchEnd( /* event */ ) {

		if ( scope.enabled === false ) return;

		scope.dispatchEvent( endEvent );
		state = STATE.NONE;
		setTimeout(function(){
			scope.nav.setCamState(state);
		}, 0);

	};

	function buildDampTweens() {

		if (scope.enabled) {
			createLeftMouseTween();
			createTouchOrbitTween();
		}
		if (scope.zoom.enabled) {
			createRightMouseTween();
			createTouchZoomTween();
		}

		if (scope.mousewheel.enabled) createWheelTween();
		if (scope.keys.enabled) createKeyTween();

	}

	this.dispose = function() {
		scope.domElement.removeEventListener( 'contextmenu', onContextMenu, false );
		scope.domElement.removeEventListener( 'mousedown', onMouseDown, false );
		scope.domElement.removeEventListener( 'touchstart', onTouchStart, false );

		if (this.gyroDetected) {
			window.removeEventListener( 'orientationchange', onScreenOrientationChangeEvent, false );
			window.removeEventListener( 'deviceorientation', onDeviceOrientationChangeEvent, false );
		}

	};

	this.init = function() {

		this.domElement.addEventListener( 'contextmenu', function ( event ) { event.preventDefault(); }, false );

		this.domElement.addEventListener( 'wheel', onMouseWheel, false );
		this.domElement.addEventListener( 'mousedown', onMouseDown, false );

		this.domElement.addEventListener( 'touchstart', onTouchStart, false );
		this.domElement.addEventListener( 'touchend', onTouchEnd, false );
		this.domElement.addEventListener( 'touchmove', onTouchMove, false );
		// alert(window.orientation);
		if (this.gyroDetected) {
			onScreenOrientationChangeEvent(); // run once on load
			window.addEventListener( 'orientationchange', onScreenOrientationChangeEvent, false );
			window.addEventListener( 'deviceorientation', onDeviceOrientationChangeEvent, false );
		}

		window.addEventListener( 'keydown', onKeyDown, false );

		// if no damping, set time to 1ms
		if (!this.damping.enabled) this.damping.time = {mobile: 1, desktop: 1};

		buildDampTweens();

		// force an update at start
		this.update();
	};



};


THREE.OrbitControls.prototype = Object.create( THREE.EventDispatcher.prototype );
THREE.OrbitControls.prototype.constructor = THREE.OrbitControls;