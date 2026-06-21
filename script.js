// =========================================================
// BACKGROUND MUSIC
// =========================================================
const bgMusic = document.getElementById('bgMusic');
const musicToggle = document.getElementById('musicToggle');
const musicLabel = document.getElementById('musicLabel');
let musicReady = true;

bgMusic.addEventListener('error', () => {
  musicReady = false;
  musicToggle.style.opacity = '0.4';
  musicToggle.style.cursor = 'not-allowed';
  musicLabel.textContent = 'add a song file';
});

function playMusic(){
  if(!musicReady) return;
  bgMusic.volume = 0.55;
  bgMusic.play().then(() => {
    musicToggle.classList.add('playing');
    musicToggle.setAttribute('aria-pressed', 'true');
    musicLabel.textContent = 'pause song';
  }).catch(() => {
    // Autoplay was blocked — wait for explicit tap on the toggle
  });
}

function pauseMusic(){
  bgMusic.pause();
  musicToggle.classList.remove('playing');
  musicToggle.setAttribute('aria-pressed', 'false');
  musicLabel.textContent = 'play song';
}

musicToggle.addEventListener('click', () => {
  if(!musicReady) return;
  if(bgMusic.paused){
    playMusic();
  } else {
    pauseMusic();
  }
});

// =========================================================
// AMBIENT FLOATING PETALS
// =========================================================
(function initPetals(){
  const ambient = document.getElementById('ambient');
  const symbols = ['✿', '♡', '❀', '✦'];
  const count = window.innerWidth < 600 ? 10 : 18;

  for(let i = 0; i < count; i++){
    const petal = document.createElement('span');
    petal.className = 'petal';
    petal.textContent = symbols[Math.floor(Math.random() * symbols.length)];
    petal.style.left = Math.random() * 100 + 'vw';
    petal.style.fontSize = (12 + Math.random() * 14) + 'px';
    petal.style.setProperty('--drift', (Math.random() * 100 - 50) + 'px');
    petal.style.animationDuration = (10 + Math.random() * 14) + 's';
    petal.style.animationDelay = (Math.random() * 14) + 's';
    ambient.appendChild(petal);
  }
})();

// =========================================================
// ENVELOPE OPEN INTERACTION
// =========================================================
const envelope = document.getElementById('envelope');
const envelopeScreen = document.getElementById('envelopeScreen');
const site = document.getElementById('site');
let opened = false;

function openEnvelope(){
  if(opened) return;
  opened = true;
  envelope.classList.add('open');
  playMusic();

  setTimeout(() => {
    envelopeScreen.classList.add('opened');
    site.classList.add('visible');
    document.body.style.overflow = 'auto';
  }, 850);
}

envelope.addEventListener('click', openEnvelope);
envelope.addEventListener('keydown', (e) => {
  if(e.key === 'Enter' || e.key === ' '){
    e.preventDefault();
    openEnvelope();
  }
});
envelope.setAttribute('tabindex', '0');
envelope.setAttribute('role', 'button');
envelope.setAttribute('aria-label', 'Open your letter');

// Lock scroll until opened
document.body.style.overflow = 'hidden';

// =========================================================
// TIMELINE SCROLL REVEAL
// =========================================================
const timelineItems = document.querySelectorAll('.timeline-item');

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if(entry.isIntersecting){
      entry.target.classList.add('in-view');
    }
  });
}, { threshold: 0.2 });

timelineItems.forEach(item => observer.observe(item));

// =========================================================
// CLOSING BUTTON — HEART BURST
// =========================================================
const loveButton = document.getElementById('loveButton');
const closingBurst = document.getElementById('closingBurst');
const heartSymbols = ['♡', '✿', '❀', '♥'];

loveButton.addEventListener('click', () => {
  for(let i = 0; i < 16; i++){
    const heart = document.createElement('span');
    heart.className = 'burst-heart';
    heart.textContent = heartSymbols[Math.floor(Math.random() * heartSymbols.length)];
    const angle = (Math.PI * 2 * i) / 16 + Math.random() * 0.3;
    const distance = 80 + Math.random() * 90;
    heart.style.setProperty('--tx', Math.cos(angle) * distance + 'px');
    heart.style.setProperty('--ty', Math.sin(angle) * distance + 'px');
    closingBurst.appendChild(heart);
    setTimeout(() => heart.remove(), 1200);
  }

  loveButton.textContent = 'love you, Boo ♡';
  setTimeout(() => { loveButton.textContent = 'tap here, Boo'; }, 2200);
});
