/*
* Greedy Navigation
*
* http://codepen.io/lukejacksonn/pen/PwmwWV
*
*/

var $nav = $('#site-nav');
var $btn = $('#site-nav button');
var $vlinks = $('#site-nav .visible-links');
var $hlinks = $('#site-nav .hidden-links');

var breaks = [];

function setMenuExpanded(expanded) {
  $btn.attr('aria-expanded', expanded ? 'true' : 'false');
  $btn.toggleClass('close', expanded);
  $hlinks.toggleClass('hidden', !expanded);
}

function updateNav() {
  var navWidth = $nav.width();
  var spaceWithButton = navWidth - $btn.width() - 30;

  // The last overflow link can use the full width because its button disappears.
  while(breaks.length && breaks[breaks.length - 1] <= (breaks.length === 1 ? navWidth : spaceWithButton)) {
    $hlinks.children().first().appendTo($vlinks);
    breaks.pop();
  }

  if(breaks.length || $vlinks.width() > navWidth) {
    while($vlinks.width() > spaceWithButton && $vlinks.children().length > 1) {
      breaks.push($vlinks.width());
      $vlinks.children().last().prependTo($hlinks);
    }
  }

  $btn.toggleClass('hidden', !breaks.length);
  if(!breaks.length) {
    setMenuExpanded(false);
  }
}

// Window listeners

$(window).resize(function() {
  updateNav();
});

$btn.on('click', function() {
  setMenuExpanded($btn.attr('aria-expanded') !== 'true');
});

$nav.on('keydown', function(event) {
  if(event.key === 'Escape' && $btn.attr('aria-expanded') === 'true') {
    setMenuExpanded(false);
    $btn.focus();
  }
});

updateNav();
