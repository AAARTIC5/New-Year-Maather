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

// The picker previews a photo on this device. For shared photos, add the named files to assets.
const photoCards = [
  { input: 'photoInput1', frame: 'photoFrame1', caption: 'photoCaption1', sharedFile: 'assets/first-meeting.jpg' },
  { input: 'photoInput2', frame: 'photoFrame2', caption: 'photoCaption2', sharedFile: 'assets/second-meeting.jpg' },
];
photoCards.forEach(({ input, frame, caption, sharedFile }) => {
  const picker = document.getElementById(input);
  const photoFrame = document.getElementById(frame);
  const image = photoFrame.querySelector('img');
  image.addEventListener('load', () => photoFrame.classList.add('has-photo'));
  image.addEventListener('error', () => {
    image.removeAttribute('src');
    photoFrame.classList.remove('has-photo');
  });
  image.src = sharedFile;
  picker.addEventListener('change', (event) => {
    const file = event.target.files[0];
    if (!file) return;
    if (image.dataset.previewUrl) URL.revokeObjectURL(image.dataset.previewUrl);
    const previewUrl = URL.createObjectURL(file);
    image.dataset.previewUrl = previewUrl;
    image.src = previewUrl;
    document.getElementById(caption).textContent = file.name;
    toast('Memory photo added ♡');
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

// Picked audio previews locally. The shared track loads from assets/our-song.mp3 when present.
const audio = $('#audio');
const playButton = $('#playBtn');
const disc = $('#disc');
const trackTitle = $('#trackTitle');
const trackInfo = $('#trackInfo');
const sharedAudio = 'assets/our-song.mp3';
audio.src = sharedAudio;
audio.addEventListener('canplay', () => {
  playButton.disabled = false;
  trackInfo.textContent = 'Your song is ready ♡';
});
audio.addEventListener('error', () => {
  if (!audio.src || audio.currentSrc.endsWith('/assets/our-song.mp3')) {
    playButton.disabled = true;
    trackInfo.textContent = 'Add assets/our-song.mp3 or choose a song on this device.';
  }
});
$('#audioFile').addEventListener('change', (event) => {
  const file = event.target.files[0];
  if (!file) return;
  audio.src = URL.createObjectURL(file);
  audio.load();
  trackTitle.textContent = file.name.replace(/\.[^.]+$/, '');
  trackInfo.textContent = 'Loading your song…';
  playButton.disabled = true;
  playButton.textContent = '▶ Play';
  disc.classList.remove('playing');
});
playButton.addEventListener('click', async () => {
  if (audio.paused) {
    try {
      await audio.play();
      playButton.textContent = 'Ⅱ Pause';
      disc.classList.add('playing');
    } catch {
      toast('This audio file could not play. Try another file.');
    }
  } else {
    audio.pause();
    playButton.textContent = '▶ Play';
    disc.classList.remove('playing');
  }
});
audio.addEventListener('ended', () => {
  playButton.textContent = '▶ Play';
  disc.classList.remove('playing');
});
