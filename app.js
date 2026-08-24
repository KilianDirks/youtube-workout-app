function renderGrid(videos) {
  var grid = document.getElementById('grid');
  grid.innerHTML = '';

  videos.forEach(function (video) {
    var tile = document.createElement('button');
    tile.className = 'tile';
    tile.type = 'button';

    var img = document.createElement('img');
    img.src = 'https://i.ytimg.com/vi/' + video.id + '/hqdefault.jpg';
    img.alt = video.title || '';
    img.loading = 'lazy';
    img.decoding = 'async';
    img.onerror = function () {
      img.onerror = null;
      img.src = 'https://i.ytimg.com/vi/' + video.id + '/mqdefault.jpg';
    };
    tile.appendChild(img);

    var info = document.createElement('span');
    info.className = 'tile-info';

    var title = document.createElement('span');
    title.className = 'tile-title';
    title.textContent = video.title || '';
    info.appendChild(title);

    if (video.duration) {
      var duration = document.createElement('span');
      duration.className = 'tile-duration';
      duration.textContent = video.duration;
      info.appendChild(duration);
    }

    tile.appendChild(info);

    tile.addEventListener('click', function () {
      openPlayer(video.id);
    });

    grid.appendChild(tile);
  });
}

function showError(message) {
  var error = document.getElementById('error');
  error.textContent = message;
  error.hidden = false;
}

var overlay = document.getElementById('overlay');
var playerIframe = document.getElementById('player-iframe');
var closeBtn = document.getElementById('close-btn');

function openPlayer(id) {
  playerIframe.src = 'https://www.youtube-nocookie.com/embed/' + id + '?rel=0&playsinline=1';
  overlay.hidden = false;
  document.body.classList.add('overlay-open');
}

function closePlayer() {
  overlay.hidden = true;
  document.body.classList.remove('overlay-open');
  playerIframe.src = '';
}

closeBtn.addEventListener('click', closePlayer);

overlay.addEventListener('click', function (event) {
  if (event.target === overlay) {
    closePlayer();
  }
});

document.addEventListener('keydown', function (event) {
  if (event.key === 'Escape' && !overlay.hidden) {
    closePlayer();
  }
});

fetch('videos.json', { cache: 'no-cache' })
  .then(function (response) {
    if (!response.ok) {
      throw new Error('HTTP ' + response.status);
    }
    return response.json();
  })
  .then(renderGrid)
  .catch(function (err) {
    showError('Videos konnten nicht geladen werden: ' + err.message);
  });
