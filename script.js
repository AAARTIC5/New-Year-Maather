// Page navigation and small interactions.
const $ = (selector) => document.querySelector(selector);

const startButton = $('#startBtn');
startButton.addEventListener('click', () => {
  $('#memories').scrollIntoView({ behavior: 'smooth' });
  heartBurst(startButton);
});

document.querySelectorAll('.memory').forEach((card) => {
  card.addEventListener('click', () => card.classList.toggle('open'));
});

// Shared photos load directly from the assets folder (so they work on GitHub Pages and every device).
const photoCards = [
  { input: 'photoInput1', frame: 'photoFrame1', caption: 'photoCaption1' },
  { input: 'photoInput2', frame: 'photoFrame2', caption: 'photoCaption2' },
];
photoCards.forEach(({ input, frame, caption }) => {
  const picker = document.getElementById(input);
  const photoFrame = document.getElementById(frame);
  const image = photoFrame?.querySelector('img');
  if (!image || !photoFrame) return;
  const showPhoto = () => {
    photoFrame.style.setProperty('--photo-bg', `url("${image.currentSrc || image.src}")`);
    photoFrame.classList.add('has-photo');
  };
  image.addEventListener('load', showPhoto);
  image.addEventListener('error', () => {
    photoFrame.classList.remove('has-photo');
    const label = document.getElementById(caption);
    if (label) label.textContent = 'Photo not found — check assets folder';
    console.error('Could not load shared photo:', image.src);
  });
  if (image.complete && image.naturalWidth > 0) showPhoto();
  if (picker) picker.addEventListener('change', (event) => {
    const file = event.target.files?.[0];
    if (!file) return;
    if (image.dataset.previewUrl) URL.revokeObjectURL(image.dataset.previewUrl);
    const previewUrl = URL.createObjectURL(file);
    image.dataset.previewUrl = previewUrl;
    image.src = previewUrl;
    const label = document.getElementById(caption);
    if (label) label.textContent = file.name + ' · preview only';
    toast('Preview only. To share it, replace the file in assets and upload it to GitHub.');
  });
});

// Open and close the letter.
$('#envelope').addEventListener('click', () => {
  const letter = $('#letterText');
  letter.classList.toggle('show');
  $('#envelope').textContent = letter.classList.contains('show') ? '✉' : '♡';
  if (letter.classList.contains('show')) {
    setTimeout(() => letter.scrollIntoView({ behavior: 'smooth', block: 'center' }), 100);
    heartBurst($('#envelope'));
  }
});

function heartBurst(element) {
  const bounds = element.getBoundingClientRect();
  for (let i = 0; i < 9; i++) {
    const sparkle = document.createElement('span');
    sparkle.className = 'spark';
    sparkle.textContent = i % 2 ? '✦' : '♡';
    sparkle.style.left = (bounds.left + bounds.width / 2) + 'px';
    sparkle.style.top = (bounds.top + bounds.height / 2) + 'px';
    sparkle.style.setProperty('--x', (Math.random() * 150 - 75) + 'px');
    sparkle.style.setProperty('--y', (Math.random() * -130 - 20) + 'px');
    document.body.append(sparkle);
    setTimeout(() => sparkle.remove(), 1000);
  }
}

let toastTimer;
function toast(message) {
  const element = $('#toast');
  element.textContent = message;
  element.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => element.classList.remove('show'), 2400);
}

// Countdown to midnight at the start of the next calendar year, in the visitor's local time.
function updateCountdown() {
  const now = new Date();
  const year = now.getFullYear();
  const newYear = new Date(year + 1, 0, 1);
  const remaining = Math.max(0, newYear.getTime() - now.getTime());
  $('#days').textContent = String(Math.floor(remaining / 86400000)).padStart(2, '0');
  $('#hours').textContent = String(Math.floor(remaining / 3600000) % 24).padStart(2, '0');
  $('#mins').textContent = String(Math.floor(remaining / 60000) % 60).padStart(2, '0');
  $('#secs').textContent = String(Math.floor(remaining / 1000) % 60).padStart(2, '0');
  $('#footerYear').textContent = year;
  if (remaining === 0) $('#yearNote').textContent = 'Happy New Year, my love. Here’s to everything ahead ♡';
}
updateCountdown();
setInterval(updateCountdown, 1000);

// The shared MP3 is declared in index.html so it remains playable even if this script fails.
const audio = $('#audio');
const playButton = $('#playBtn');
const disc = $('#disc');
const trackTitle = $('#trackTitle');
const trackInfo = $('#trackInfo');

function syncAudioUI() {
  const isPlaying = !audio.paused && !audio.ended;
  playButton.textContent = isPlaying ? 'Ⅱ Pause' : '▶ Play';
  disc.classList.toggle('playing', isPlaying);
}

audio.addEventListener('loadedmetadata', () => {
  trackInfo.textContent = 'Your song is ready — tap Play ♡';
  playButton.disabled = false;
});
audio.addEventListener('canplay', () => {
  trackInfo.textContent = 'Your song is ready — tap Play ♡';
  playButton.disabled = false;
});
audio.addEventListener('play', syncAudioUI);
audio.addEventListener('pause', syncAudioUI);
audio.addEventListener('ended', syncAudioUI);
audio.addEventListener('error', () => {
  trackInfo.textContent = 'Song not found. Make sure assets/our-song.mp3 is uploaded to the repository root assets folder.';
  playButton.disabled = true;
  console.error('Could not load shared song:', audio.currentSrc);
});

$('#audioFile').addEventListener('change', (event) => {
  const file = event.target.files?.[0];
  if (!file) return;
  if (audio.dataset.previewUrl) URL.revokeObjectURL(audio.dataset.previewUrl);
  audio.dataset.previewUrl = URL.createObjectURL(file);
  audio.src = audio.dataset.previewUrl;
  audio.load();
  trackTitle.textContent = file.name.replace(/\.[^.]+$/, '');
  trackInfo.textContent = 'Loading your song…';
  playButton.disabled = true;
});

playButton.addEventListener('click', async () => {
  if (audio.paused) {
    try {
      await audio.play();
    } catch (error) {
      trackInfo.textContent = 'Could not play this audio. Try the audio controls or choose an MP3.';
      toast('Could not play the song. Please try again.');
      console.error(error);
    }
  } else {
    audio.pause();
  }
  syncAudioUI();
});
