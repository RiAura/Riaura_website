var h = false;
function glossaryOnClick(e) {
    var id = "def-" + e.id;
    var temp = document.getElementById(id);

    var jTemp = $(temp);
    var parent = jTemp.parent();

    if (parent.prop('tagName') !== 'body') {
        moveToolTips(jTemp);
    }

    var offset = e.getBoundingClientRect();

    jTemp.offset({
        top: offset.top - 10,
        left: offset.right + 10
    });

	var fadeValue = h ? 0 : 1;
	
	jTemp.fadeTo("1000", fadeValue, "linear");
	
	handleSideSwap(jTemp, offset);

	h = !h;
}

// The tooltip need to be embedded at the highest level of the body
// to ensure that other events do not swallow the close action
// I'm lookin' at you, 3D Brain... O.O
function moveToolTips(tooltips) {
    tooltips.remove();

    $('body').append(tooltips);

    tooltips.find('.close').on('click', function (event) {
        var id = this.parentElement.id;

        var tooltiplink = document.getElementById(id.replace('def-', ''));

        $(tooltiplink).click();
    });
}

function handleSideSwap(jTip, boundingRectOffset) {
    var width = jTip.width();
    var jTipOffset = jTip.offset();

    if (jTipOffset.left + width < window.innerWidth) {
        jTip.removeClass('tooltipstyle-right');
        return;
    }

    jTip.addClass('tooltipstyle-right');

    jTip.offset({
        left: boundingRectOffset.left - jTip[0].offsetWidth - 10
    });
}