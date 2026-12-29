// The rho page: choose an install command, copy it, and play the launch video.
// These buttons are hidden in the HTML, so they never show when JavaScript is off.
(function () {
  var install = document.querySelector('.install');
  var command = install.querySelector('code');
  var tabs = install.querySelector('.tabs');
  var choices = tabs.querySelectorAll('button');
  var copy = install.querySelector('[data-copy]');
  var base = command.textContent.replace(' -s -- --app', '');

  install.querySelector('.nojs').remove();
  tabs.hidden = false;
  choices.forEach(function (choice) {
    choice.addEventListener('click', function () {
      choices.forEach(function (other) { other.setAttribute('aria-pressed', String(other === choice)); });
      command.textContent = base + choice.dataset.args;
      copy.textContent = 'copy';
    });
  });

  if (navigator.clipboard) {
    copy.hidden = false;
    copy.addEventListener('click', function () {
      navigator.clipboard.writeText(command.textContent).then(function () { copy.textContent = 'copied'; }, function () {});
    });
  }

  var film = document.querySelector('.film video');
  var play = document.querySelector('.film .play');
  film.controls = false;
  play.hidden = false;
  play.addEventListener('click', function () {
    play.hidden = true;
    film.controls = true;
    film.focus();
    film.play().catch(function () {});
  });
})();
