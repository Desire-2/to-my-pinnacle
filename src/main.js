import './style.css';
import { ICONS } from './icons.js';

/* ============================================================
   PERSONALIZE ME — edit everything in this block
   ============================================================ */
const CONTENT = {
  herName: 'my Pinnacle',

  welcome: {
    eyebrow: "Happy Girlfriend's Day my Pinnacle",
    title: 'For the girl who makes it all worth it.',
    sub: "I made this for you. There's a mountain to climb, a letter to read, and a gift hidden inside. One rule: whatever you pick is what you get.",
    cta: 'Choose Your Gift',
  },

  giftIntro: {
    eyebrow: 'Six sealed gifts',
    title: 'Pick one. No peeking, no take-backs.',
    sub: 'Whatever is under the card you pick is coming to you. Choose with your heart, not your head.',
  },

  heroSub:
    "Now that it's decided, we'll do the rest one way: climbing. Scroll up through camp after camp. There's a summit waiting at the top, and it has your name on it.",

  campI: {
    marker: 'CAMP I — 1,400m',
    title: 'Where it started',
    body:
      "I still remember the exact moment I knew you were special. Somewhere between then and now, you stopped being someone I was getting to know and became the person I plan my life around.",
  },

  campII: {
    marker: 'CAMP II — 3,200m',
    title: 'A few reasons',
    cards: [
      { front: '01', back: 'The way you always know how to handle any situation.' },
      { front: '02', back: 'How you remember the small things I say once.' },
      { front: '03', back: 'You make hard days feel easier, just by texting back.' },
      { front: '04', back: "You're the calmest, kindest person I know." },
    ],
  },

  campIII: {
    marker: 'CAMP III — 5,600m — STORM RIDGE',
    title: 'A letter, for the hard part of the climb',
    letter: [
      "Every mountain has a part where the weather turns and you find out what you're made of. I had a few of those this year, and you were there for every single one.",
      "You didn't fix things. You didn't disappear either. You were just there. Steady. Making the wind feel smaller.",
      "I don't say it enough, so I'm saying it here: thank you for being the reason the hard parts feel possible.",
    ],
    signoff: '— still climbing, still choosing you',
  },

  summit: {
    buttonLabel: 'Plant the flag',
    revealTitle: `You are ${'my Pinnacle'}.`,
    revealBody:
      "Not the finish line — the whole reason the climb is worth it. Happy Girlfriend's Day. Here's to every peak ahead of us, and to reaching them together, one step at a time.",
    date: new Date().toLocaleDateString(undefined, { year: 'numeric', month: 'long', day: 'numeric' }),
  },
};

/* Six sealed gifts — edit labels, keep the six icon keys or swap for ones in icons.js */
const GIFTS = [
  { id: 'flask', label: 'A Travel Mug, Just For You', icon: ICONS.flask },
  { id: 'shoes', label: 'A New Pair of Shoes', icon: ICONS.shoes },
  { id: 'umbrella', label: 'An Umbrella', icon: ICONS.umbrella },
  { id: 'necklace', label: 'A Necklace', icon: ICONS.necklace },
  { id: 'outing', label: 'A Day Out, Just Us', icon: ICONS.outing },
  { id: 'custom', label: 'Something Only You Would Pick', icon: ICONS.custom },
];

/* ============================================================
   Markup
   ============================================================ */
const app = document.getElementById('app');

app.innerHTML = `
  <section class="screen active" id="screenWelcome">
    <div class="night-bg" id="starsWelcome"></div>
    <div class="screen-content" id="welcomeContent">
      <div class="eyebrow shimmer" id="welcomeEyebrow">${CONTENT.welcome.eyebrow}</div>
      <h1 class="screen-title">
        <span class="typewriter" id="welcomeType" aria-label="${CONTENT.welcome.title}"></span>
        <span class="writing-hand" id="welcomeHand" aria-hidden="true">✍️</span>
      </h1>
      <p class="screen-sub hidden" id="welcomeSub">${CONTENT.welcome.sub}</p>
      <button class="primary-btn hidden" id="toGiftBtn">${CONTENT.welcome.cta} &rarr;</button>
    </div>
  </section>

  <section class="screen" id="screenGift">
    <div class="night-bg" id="starsGift"></div>
    <div class="screen-content wide">
      <div class="eyebrow">${CONTENT.giftIntro.eyebrow}</div>
      <h1 class="screen-title small">${CONTENT.giftIntro.title}</h1>
      <p class="screen-sub">${CONTENT.giftIntro.sub}</p>

      <div class="gift-grid" id="giftGrid">
        ${GIFTS.map(
          (g, i) => `
          <button class="gift-card" data-i="${i}" style="--i:${i}" aria-label="Sealed gift ${i + 1}">
            <span class="gift-card-inner">
              <span class="gift-face gift-front">
                <span class="wax-seal">?</span>
              </span>
              <span class="gift-face gift-back">
                <span class="gift-icon">${g.icon}</span>
                <span class="gift-label">${g.label}</span>
              </span>
            </span>
          </button>`
        ).join('')}
      </div>

      <div class="gift-result" id="giftResult">
        <p id="giftResultText"></p>
        <button class="primary-btn" id="toClimbBtn">Continue the Climb &rarr;</button>
      </div>
    </div>
  </section>

  <div id="climbRoot">
    <div class="sky" id="sky"></div>
    <canvas class="stars" id="stars"></canvas>

    <div class="mountain-wrap" id="mountainWrap">
      <svg viewBox="0 0 1000 400" preserveAspectRatio="none">
        <defs>
          <clipPath id="climbClip">
            <rect id="climbRect" x="0" y="400" width="1000" height="0" />
          </clipPath>
        </defs>
        <polygon points="0,400 0,260 180,90 340,220 520,40 680,190 840,120 1000,260 1000,400"
          fill="rgba(247,245,239,0.08)" />
        <polygon class="mountain-fill" clip-path="url(#climbClip)"
          points="0,400 0,260 180,90 340,220 520,40 680,190 840,120 1000,260 1000,400" />
      </svg>
    </div>

    <div class="altimeter">
      <div class="altimeter-rail">
        <div class="altimeter-dot" id="altDot"></div>
        <div class="altimeter-label" id="altLabel">BASE CAMP</div>
      </div>
    </div>

    <main>
      <section class="hero">
        <div class="eyebrow">Happy Girlfriend's Day &middot; a climb</div>
        <h1>To <span class="name">${CONTENT.herName}</span>,<br />the climb starts here</h1>
        <p class="sub">${CONTENT.heroSub}</p>
        <div class="scroll-cue"><span class="arrow">&#8595;</span> scroll to begin the climb</div>
      </section>

      <section class="camp">
        <div class="camp-marker">${CONTENT.campI.marker}</div>
        <h2 class="camp-title">${CONTENT.campI.title}</h2>
        <p class="camp-body">${CONTENT.campI.body}</p>
      </section>

      <section class="camp">
        <div class="camp-marker">${CONTENT.campII.marker}</div>
        <h2 class="camp-title">${CONTENT.campII.title}</h2>
        <p class="camp-body" style="margin-bottom:0;">Tap each card.</p>
        <div class="cards" id="cards">
          ${CONTENT.campII.cards
            .map(
              (c, i) => `
            <div class="card" data-i="${i}">
              <div class="card-inner">
                <div class="card-face card-front">${c.front}</div>
                <div class="card-face card-back">${c.back}</div>
              </div>
            </div>`
            )
            .join('')}
        </div>
      </section>

      <section class="camp">
        <div class="camp-marker">${CONTENT.campIII.marker}</div>
        <h2 class="camp-title">${CONTENT.campIII.title}</h2>
        <div class="letter">
          ${CONTENT.campIII.letter.map((p) => `<p>${p}</p>`).join('')}
          <p class="signoff">${CONTENT.campIII.signoff}</p>
        </div>
      </section>

      <section class="summit">
        <div class="camp-marker">SUMMIT — 8,848m</div>
        <h2 class="camp-title">You made it.</h2>
        <p class="camp-body">One flag, one view, one message that was long overdue.</p>
        <button class="flag-btn" id="flagBtn">${CONTENT.summit.buttonLabel}</button>
        <div class="summit-reveal" id="summitReveal">
          <h2>${CONTENT.summit.revealTitle}</h2>
          <p>${CONTENT.summit.revealBody}</p>
          <p class="summit-gift-line" id="summitGiftLine"></p>
          <div class="summit-date">${CONTENT.summit.date}</div>
        </div>
      </section>
    </main>
  </div>

  <button class="music-toggle" id="musicToggle" type="button" aria-label="Turn music off" aria-pressed="false">
    <svg class="music-icon music-on" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
      <path d="M11 5 6 9H2v6h4l5 4V5z"/>
      <path d="M15.54 8.46a5 5 0 0 1 0 7.07"/>
      <path d="M19.07 4.93a10 10 0 0 1 0 14.14"/>
    </svg>
    <svg class="music-icon music-off" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
      <path d="M11 5 6 9H2v6h4l5 4V5z"/>
      <line x1="23" y1="9" x2="17" y2="15"/>
      <line x1="17" y1="9" x2="23" y2="15"/>
    </svg>
  </button>
`;

/* ============================================================
   Twinkling star fields for the welcome / gift screens
   ============================================================ */
function scatterStars(container) {
  const count = 46;
  for (let i = 0; i < count; i++) {
    const s = document.createElement('span');
    s.className = 'twinkle';
    s.style.left = `${Math.random() * 100}%`;
    s.style.top = `${Math.random() * 100}%`;
    s.style.setProperty('--d', `${2 + Math.random() * 3}s`);
    s.style.setProperty('--delay', `${Math.random() * 3}s`);
    s.style.width = s.style.height = `${1 + Math.random() * 2}px`;
    container.appendChild(s);
  }
}
scatterStars(document.getElementById('starsWelcome'));
scatterStars(document.getElementById('starsGift'));

/* ============================================================
   Screen navigation: welcome -> gift -> climb
   ============================================================ */
const screenWelcome = document.getElementById('screenWelcome');
const screenGift = document.getElementById('screenGift');
const climbRoot = document.getElementById('climbRoot');

document.documentElement.classList.add('lock-scroll');

function switchScreen(from, to) {
  from.classList.remove('active');
  setTimeout(() => {
    from.style.display = 'none';
    to.style.display = 'flex';
    requestAnimationFrame(() => to.classList.add('active'));
  }, 500);
}

document.getElementById('toGiftBtn').addEventListener('click', () => {
  switchScreen(screenWelcome, screenGift);
});

document.getElementById('toClimbBtn').addEventListener('click', () => {
  screenGift.classList.remove('active');
  setTimeout(() => {
    screenGift.style.display = 'none';
    document.documentElement.classList.remove('lock-scroll');
    climbRoot.style.display = 'block';
    window.scrollTo(0, 0);
    updateScroll();
  }, 500);
});

/* ============================================================
   Welcome typewriter — writes the title letter by letter,
   a little writing hand rides along the line, then lifts off
   ============================================================ */
const welcomeType = document.getElementById('welcomeType');
const welcomeHand = document.getElementById('welcomeHand');
const welcomeSub = document.getElementById('welcomeSub');
const toGiftBtn = document.getElementById('toGiftBtn');

const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

function typeWelcomeTitle() {
  const text = CONTENT.welcome.title;

  // Reduced motion: show the full title instantly, no hand animation
  if (prefersReducedMotion) {
    welcomeType.textContent = text;
    welcomeHand.style.opacity = '0';
    welcomeSub.classList.remove('hidden');
    toGiftBtn.classList.remove('hidden');
    return;
  }

  // Build each letter as its own span so it can "ink in" individually
  welcomeType.textContent = '';
  const letterSpans = [];
  for (const ch of text) {
    if (ch === ' ') {
      // regular space text node: .typewriter has white-space: pre-wrap,
      // so the space is preserved AND stays a valid line-break point
      welcomeType.appendChild(document.createTextNode(' '));
    } else {
      const s = document.createElement('span');
      s.className = 'tw-letter';
      s.textContent = ch;
      welcomeType.appendChild(s);
      letterSpans.push(s);
    }
  }

  const isPunct = (c) => /[.,!?—;:]/.test(c);
  const isCap = (c) => /[A-Z]/.test(c);

  let j = 0; // index into letterSpans
  welcomeHand.classList.add('writing');

  const step = (textIdx) => {
    const ch = text[textIdx];

    if (ch !== ' ') {
      const el = letterSpans[j];
      el.classList.add('shown');
      el.classList.add('fresh'); // wet-ink glow on the newest letter
      if (j > 0) letterSpans[j - 1].classList.remove('fresh');
      j += 1;

      // pen taps the paper as each letter lands
      welcomeHand.classList.remove('nudge');
      void welcomeHand.offsetWidth; // restart the nudge animation
      welcomeHand.classList.add('nudge');
    }

    if (j >= letterSpans.length) {
      // done writing — let the ink settle to snow, pen lifts off, title glints
      welcomeHand.classList.remove('writing', 'nudge');
      welcomeHand.classList.add('done');
      welcomeType.querySelectorAll('.tw-letter.fresh').forEach((el) => el.classList.remove('fresh'));
      welcomeType.classList.add('done');
      welcomeSub.classList.remove('hidden');
      welcomeSub.classList.add('reveal');
      toGiftBtn.classList.remove('hidden');
      toGiftBtn.classList.add('reveal');
      return;
    }

    // Slower, hand-written pacing: breathe after words, linger on punctuation
    let delay = 95 + Math.random() * 75;
    if (ch === ' ') delay += 220;
    if (isPunct(ch)) delay += 380;
    if (isCap(text[textIdx + 1] || '')) delay += 90;

    setTimeout(() => step(textIdx + 1), delay);
  };

  setTimeout(() => step(0), 800); // a calm beat before the pen starts
}

typeWelcomeTitle();

/* ============================================================
   Welcome eyebrow — shimmering gold, letters rise in one by one
   ============================================================ */
const welcomeEyebrow = document.getElementById('welcomeEyebrow');

function animateEyebrow() {
  const text = CONTENT.welcome.eyebrow;

  // Reduced motion: show the text plainly, no letter animation
  if (prefersReducedMotion) {
    welcomeEyebrow.textContent = text;
    return;
  }

  let letterIndex = 0;
  welcomeEyebrow.innerHTML = [...text]
    .map((ch) => {
      if (ch === ' ') return '&nbsp;'; // spaces stay put, not animated
      const span = `<span class="eb-letter" style="--i:${letterIndex}">${ch}</span>`;
      letterIndex += 1;
      return span;
    })
    .join('');
}

animateEyebrow();

/* Detect low-end devices (used by the gift confetti + star field to
   reduce element counts for performance) */
const isLowPerfDevice = (
  /Android|webOS|iPhone|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent) &&
  (!navigator.hardwareConcurrency || navigator.hardwareConcurrency <= 4)
);

/* ============================================================
   Mystery gift selection — pick one, it's locked in
   ============================================================ */
let chosenGift = null;
const giftGrid = document.getElementById('giftGrid');
const giftResult = document.getElementById('giftResult');
const giftResultText = document.getElementById('giftResultText');
const summitGiftLine = document.getElementById('summitGiftLine');

giftGrid.addEventListener('click', (e) => {
  if (chosenGift) return; // one pick only
  const btn = e.target.closest('.gift-card');
  if (!btn) return;

  const i = Number(btn.dataset.i);
  chosenGift = GIFTS[i];
  btn.classList.add('flipped', 'chosen');

  document.querySelectorAll('.gift-card').forEach((c) => {
    if (c !== btn) c.classList.add('locked');
  });

  spawnSparkles(btn);
  spawnConfetti(btn);
  playCelebrationPop();

  giftResultText.innerHTML = `You picked <strong>${chosenGift.label}</strong>. Locked in — that one is yours. 🎁`;
  summitGiftLine.textContent = `(And somewhere on the way up, ${chosenGift.label.toLowerCase()} is already on its way to you.)`;

  setTimeout(() => giftResult.classList.add('shown'), 400);
});

function spawnSparkles(btn) {
  const rect = btn.getBoundingClientRect();
  const cx = rect.left + rect.width / 2;
  const cy = rect.top + rect.height / 2;
  for (let i = 0; i < 14; i++) {
    const s = document.createElement('div');
    s.className = 'sparkle';
    s.style.left = `${cx}px`;
    s.style.top = `${cy}px`;
    document.body.appendChild(s);
    const angle = (Math.PI * 2 * i) / 14;
    const dist = 60 + Math.random() * 50;
    const dx = Math.cos(angle) * dist;
    const dy = Math.sin(angle) * dist;
    const anim = s.animate(
      [
        { transform: 'translate(0,0) scale(1)', opacity: 1 },
        { transform: `translate(${dx}px, ${dy}px) scale(0)`, opacity: 0 },
      ],
      { duration: 700 + Math.random() * 300, easing: 'ease-out' }
    );
    anim.onfinish = () => s.remove();
  }
}

/* Confetti celebration when the chosen gift card is revealed — a main
   burst from the card center, two more tossed from the hands at the card's
   lower corners, and a finale pop timed to the moment the flip lands */
function spawnConfetti(btn) {
  if (prefersReducedMotion) return;
  const rect = btn.getBoundingClientRect();
  const cx = rect.left + rect.width / 2;
  const cy = rect.top + rect.height / 2;
  const colors = confettiColors();
  const count = isLowPerfDevice ? 26 : 50; // per burst, lighter on low-end phones

  // main burst from the card center
  confettiBurst(cx, cy, count, colors);
  // both hands toss from the card's lower corners
  confettiBurst(rect.left + rect.width * 0.18, rect.bottom, Math.round(count * 0.6), colors);
  confettiBurst(rect.right - rect.width * 0.18, rect.bottom, Math.round(count * 0.6), colors);

  // finale pop as the springy flip (0.8s) lands — skipped if she's
  // already moved on to the climb screen
  setTimeout(() => {
    if (!screenGift.classList.contains('active')) return;
    confettiBurst(cx, cy - rect.height * 0.25, Math.round(count * 0.7), colors);
    playCelebrationPop(0.6); // softer echo, right as the flip lands
  }, 820);
}

function confettiColors() {
  // theme palette pulled from the CSS variables so the colors can't drift
  const rootStyle = getComputedStyle(document.documentElement);
  return [
    rootStyle.getPropertyValue('--gold').trim(),
    rootStyle.getPropertyValue('--coral').trim(),
    rootStyle.getPropertyValue('--snow').trim(),
    '#FFE9A8',
    '#D8B4FE',
  ];
}

function confettiBurst(ox, oy, count, colors) {
  for (let i = 0; i < count; i++) {
    const c = document.createElement('div');
    c.className = 'confetti';
    if (Math.random() < 0.3) c.classList.add('confetti-round');
    c.style.background = colors[Math.floor(Math.random() * colors.length)];
    c.style.left = `${ox}px`;
    c.style.top = `${oy}px`;
    document.body.appendChild(c);

    // random upward blast angle with a wide fan
    const angle = -Math.PI / 2 + (Math.random() - 0.5) * 2.4;
    const speed = 260 + Math.random() * 380;
    const vx = Math.cos(angle) * speed;
    const vy = Math.sin(angle) * speed;
    const duration = 1500 + Math.random() * 1300;
    const spin = (Math.random() < 0.5 ? -1 : 1) * (540 + Math.random() * 540);
    const drift = (Math.random() - 0.5) * 260;

    // sample the parabola so pieces arc upward then fall with gravity
    const steps = 20;
    const keyframes = [];
    const gravity = 1500;
    for (let s = 0; s <= steps; s++) {
      const t = s / steps;
      const x = vx * t * duration * 0.001 + drift * t;
      const y = vy * t * duration * 0.001 + 0.5 * gravity * (t * duration * 0.001) ** 2;
      keyframes.push({
        transform: `translate(${x}px, ${y}px) rotate(${spin * t}deg)`,
        opacity: t < 0.85 ? 1 : Math.max(0, 1 - (t - 0.85) / 0.15),
      });
    }

    const anim = c.animate(keyframes, {
      duration,
      easing: 'linear',
      fill: 'forwards',
    });
    anim.onfinish = () => c.remove();
  }
}

/* Soft celebratory pop when a gift card is revealed — synthesized with the
   Web Audio API so no audio files are needed. Created lazily on the click
   (a user gesture), which keeps browsers' autoplay policies happy. */
let popCtx = null;

function playCelebrationPop(volume = 1) {
  if (prefersReducedMotion) return;
  if (musicMuted) return; // the mute toggle silences the whole experience
  try {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return;
    if (!popCtx) popCtx = new AC();
    if (popCtx.state === 'suspended') popCtx.resume();

    const now = popCtx.currentTime;
    const master = popCtx.createGain();
    master.gain.value = 0.6 * volume;
    master.connect(popCtx.destination);

    // the "pop" body — a quick upward chirp that falls away softly
    const osc = popCtx.createOscillator();
    const g1 = popCtx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(190, now);
    osc.frequency.exponentialRampToValueAtTime(540, now + 0.09);
    g1.gain.setValueAtTime(0.0001, now);
    g1.gain.exponentialRampToValueAtTime(0.32, now + 0.015);
    g1.gain.exponentialRampToValueAtTime(0.0001, now + 0.26);
    osc.connect(g1).connect(master);
    osc.start(now);
    osc.stop(now + 0.28);

    // a bright "blip" shimmer on top, quieter, for the celebratory feel
    const spark = popCtx.createOscillator();
    const g2 = popCtx.createGain();
    spark.type = 'triangle';
    spark.frequency.setValueAtTime(780, now);
    spark.frequency.exponentialRampToValueAtTime(1240, now + 0.06);
    g2.gain.setValueAtTime(0.0001, now);
    g2.gain.exponentialRampToValueAtTime(0.12, now + 0.01);
    g2.gain.exponentialRampToValueAtTime(0.0001, now + 0.14);
    spark.connect(g2).connect(master);
    spark.start(now);
    spark.stop(now + 0.16);
  } catch (e) {
    /* audio is a nicety — never let it break the experience */
  }
}

/* ============================================================
   Ambient background music — a soft generative chord pad synthesized
   with the Web Audio API (no audio files). Starts on the first tap
   anywhere (browsers require a user gesture), with a floating toggle
   to mute/unmute. Reduced-motion users get nothing automatically.
   ============================================================ */
const musicToggle = document.getElementById('musicToggle');

let musicCtx = null;
let musicMaster = null;
let musicStarted = false;
let musicMuted = false;
let musicChordIdx = 0;

/* a warm, slow progression in Hertz: Cmaj7 -> Am7 -> Fmaj7 -> G */
const MUSIC_CHORDS = [
  [261.63, 329.63, 392.0, 493.88],
  [220.0, 261.63, 329.63, 392.0],
  [174.61, 220.0, 261.63, 329.63],
  [196.0, 246.94, 293.66, 392.0],
];
const MUSIC_CHORD_SECS = 9;
const MUSIC_VOLUME = 0.09;

function getMusicCtx() {
  if (musicCtx) return musicCtx;
  const AC = window.AudioContext || window.webkitAudioContext;
  if (!AC) return null;
  musicCtx = new AC();
  musicMaster = musicCtx.createGain();
  musicMaster.gain.value = MUSIC_VOLUME;
  const warmth = musicCtx.createBiquadFilter();
  warmth.type = 'lowpass';
  warmth.frequency.value = 1100;
  musicMaster.connect(warmth).connect(musicCtx.destination);
  return musicCtx;
}

function playMusicChord(chord, startTime) {
  const ctx = musicCtx;
  if (!ctx) return;
  chord.forEach((freq) => {
    const osc = ctx.createOscillator();
    osc.type = 'sine';
    osc.frequency.value = freq;
    const g = ctx.createGain();
    const attack = 2.5;
    const release = 3.5;
    g.gain.setValueAtTime(0.0001, startTime);
    g.gain.exponentialRampToValueAtTime(0.4, startTime + attack);
    g.gain.setValueAtTime(0.4, startTime + MUSIC_CHORD_SECS - release);
    g.gain.exponentialRampToValueAtTime(0.0001, startTime + MUSIC_CHORD_SECS);
    osc.connect(g).connect(musicMaster);
    osc.start(startTime);
    osc.stop(startTime + MUSIC_CHORD_SECS + 0.1);
  });
}

function scheduleNextChord() {
  if (!musicCtx) return;
  const ctx = musicCtx;
  const startTime = ctx.currentTime + 0.1;
  playMusicChord(MUSIC_CHORDS[musicChordIdx % MUSIC_CHORDS.length], startTime);
  musicChordIdx += 1;
  setTimeout(scheduleNextChord, MUSIC_CHORD_SECS * 1000);
}

function startMusic() {
  try {
    const ctx = getMusicCtx();
    if (!ctx || musicStarted) return;
    if (ctx.state === 'suspended') ctx.resume();
    musicStarted = true;
    scheduleNextChord();
  } catch (e) {
    /* music is a nicety — never let it break the experience */
  }
}

function setMusicMuted(muted) {
  musicMuted = muted;
  if (musicCtx && musicMaster) {
    const t = musicCtx.currentTime;
    musicMaster.gain.cancelScheduledValues(t);
    musicMaster.gain.setTargetAtTime(muted ? 0 : MUSIC_VOLUME, t, 0.35);
  }
  musicToggle.classList.toggle('muted', muted);
  musicToggle.setAttribute('aria-pressed', String(muted));
  musicToggle.setAttribute('aria-label', muted ? 'Turn music on' : 'Turn music off');
}

musicToggle.addEventListener('click', () => {
  if (!musicStarted) {
    startMusic(); // her tap is the user gesture that unlocks audio
    return;
  }
  setMusicMuted(!musicMuted);
});

/* first tap anywhere starts the ambient music (autoplay-safe), unless
   the tap was on the toggle itself, which handles its own start */
document.addEventListener('pointerdown', (e) => {
  if (musicStarted) return;
  if (e.target.closest('#musicToggle')) return;
  if (prefersReducedMotion) return; // only start via their explicit toggle tap
  startMusic();
}, { once: true });

/* ============================================================
   Scroll-driven sky, mountain fill, altimeter (climb section)
   ============================================================ */
const sky = document.getElementById('sky');
const climbRect = document.getElementById('climbRect');
const altDot = document.getElementById('altDot');
const altLabel = document.getElementById('altLabel');

const skyStops = [
  { pos: 0, color: [22, 27, 51] }, // night
  { pos: 0.35, color: [66, 58, 107] }, // dusk
  { pos: 0.7, color: [232, 93, 76] }, // coral
  { pos: 1, color: [242, 184, 75] }, // gold
];

function lerp(a, b, t) { return a + (b - a) * t; }

function skyColorAt(t) {
  for (let i = 0; i < skyStops.length - 1; i++) {
    const a = skyStops[i];
    const b = skyStops[i + 1];
    if (t >= a.pos && t <= b.pos) {
      const localT = (t - a.pos) / (b.pos - a.pos || 1);
      return a.color.map((c, idx) => Math.round(lerp(c, b.color[idx], localT)));
    }
  }
  return skyStops[skyStops.length - 1].color;
}

const altStages = [
  { t: 0, label: 'BASE CAMP' },
  { t: 0.2, label: 'CAMP I — 1,400m' },
  { t: 0.45, label: 'CAMP II — 3,200m' },
  { t: 0.7, label: 'STORM RIDGE — 5,600m' },
  { t: 0.95, label: 'SUMMIT — 8,848m' },
];

function altLabelAt(t) {
  let current = altStages[0].label;
  for (const stage of altStages) {
    if (t >= stage.t) current = stage.label;
  }
  return current;
}

let ticking = false;

function updateScroll() {
  const doc = document.documentElement;
  const max = doc.scrollHeight - doc.clientHeight;
  const t = max > 0 ? Math.min(1, Math.max(0, doc.scrollTop / max)) : 0;

  const [r, g, b] = skyColorAt(t);
  sky.style.background = `linear-gradient(180deg, rgb(${r},${g},${b}), rgb(${Math.round(r * 0.7)},${Math.round(
    g * 0.7
  )},${Math.round(b * 0.7)}))`;

  climbRect.setAttribute('y', String(400 - t * 400));
  climbRect.setAttribute('height', String(t * 400));

  const railPx = window.innerHeight * 0.6;
  altDot.style.bottom = `${t * railPx}px`;
  altLabel.style.bottom = `${t * railPx}px`;
  altLabel.textContent = altLabelAt(t);

  // Flip the altimeter to dark ink once the sky turns bright (gold summit)
  const luminance = 0.2126 * r + 0.7152 * g + 0.0722 * b;
  const brightSky = luminance > 140;
  altDot.style.background = brightSky ? 'var(--night)' : '';
  altDot.style.boxShadow = brightSky ? '0 0 12px rgba(22, 27, 51, 0.45)' : '';
  altLabel.style.color = brightSky ? 'var(--night)' : '';

  ticking = false;
}

window.addEventListener('scroll', () => {
  if (!ticking) {
    requestAnimationFrame(updateScroll);
    ticking = true;
  }
});
window.addEventListener('resize', updateScroll);
updateScroll();

/* ============================================================
   Stars (subtle, twinkling, canvas) — climb section background
   ============================================================ */
const canvas = document.getElementById('stars');
const ctx = canvas.getContext('2d');
let starField = [];
let starsAnimationId = null;

const STAR_DENSITY = isLowPerfDevice ? 14000 : 9000;

function sizeCanvas() {
  const dpr = Math.min(window.devicePixelRatio || 1, 2); // cap DPR to 2 for performance
  canvas.width = window.innerWidth * dpr;
  canvas.height = window.innerHeight * dpr;
  canvas.style.width = window.innerWidth + 'px';
  canvas.style.height = window.innerHeight + 'px';
  ctx.setTransform(1, 0, 0, 1, 0, 0); // reset before scaling to prevent compounding
  ctx.scale(dpr, dpr);

  const count = Math.floor((window.innerWidth * window.innerHeight) / STAR_DENSITY);
  starField = Array.from({ length: count }, () => ({
    x: Math.random() * window.innerWidth,
    y: Math.random() * window.innerHeight * 0.7,
    r: Math.random() * 1.4 + 0.2, // CSS-pixel radius; scale transform handles DPR
    phase: Math.random() * Math.PI * 2,
  }));
}
sizeCanvas();

/* Debounced resize for performance */
let resizeTimer;
window.addEventListener('resize', () => {
  clearTimeout(resizeTimer);
  resizeTimer = setTimeout(sizeCanvas, 150);
});

function drawStars(time) {
  ctx.save();
  ctx.setTransform(1, 0, 0, 1, 0, 0); // reset transform for clears
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  ctx.restore();

  for (const s of starField) {
    const twinkle = 0.5 + 0.5 * Math.sin(time / 900 + s.phase);
    ctx.globalAlpha = 0.15 + twinkle * 0.5;
    ctx.fillStyle = '#F7F5EF';
    ctx.beginPath();
    ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.globalAlpha = 1;
  starsAnimationId = requestAnimationFrame(drawStars);
}
starsAnimationId = requestAnimationFrame(drawStars);

/* Pause/resume canvas animation for performance while offscreen */
document.addEventListener('visibilitychange', () => {
  if (document.hidden && starsAnimationId) {
    cancelAnimationFrame(starsAnimationId);
    starsAnimationId = null;
  } else if (!document.hidden && !starsAnimationId) {
    starsAnimationId = requestAnimationFrame(drawStars);
  }
});

/* ============================================================
   Flip cards (reasons)
   ============================================================ */
document.getElementById('cards').addEventListener('click', (e) => {
  const card = e.target.closest('.card');
  if (card) card.classList.toggle('flipped');
});

/* ============================================================
   Summit reveal + floating hearts
   ============================================================ */
const flagBtn = document.getElementById('flagBtn');
const summitReveal = document.getElementById('summitReveal');

function spawnHearts() {
  const count = 24;
  for (let i = 0; i < count; i++) {
    setTimeout(() => {
      const heart = document.createElement('div');
      heart.className = 'heart';
      heart.textContent = '♥';
      const startX = Math.random() * window.innerWidth;
      heart.style.left = `${startX}px`;
      heart.style.top = `${window.innerHeight + 20}px`;
      heart.style.fontSize = `${12 + Math.random() * 16}px`;
      heart.style.opacity = String(0.6 + Math.random() * 0.4);
      document.body.appendChild(heart);

      const drift = (Math.random() - 0.5) * 160;
      const duration = 2600 + Math.random() * 1800;
      const anim = heart.animate(
        [
          { transform: 'translate(0, 0) rotate(0deg)', opacity: heart.style.opacity },
          {
            transform: `translate(${drift}px, -${window.innerHeight + 120}px) rotate(${
              (Math.random() - 0.5) * 60
            }deg)`,
            opacity: 0,
          },
        ],
        { duration, easing: 'ease-out' }
      );
      anim.onfinish = () => heart.remove();
    }, i * 90);
  }
}

/* Summit confetti — a pop from the planted flag plus a shower of pieces
   raining down from the sky. The summit sky is bright gold, so the palette
   uses dark ink + coral that pop against it */
function spawnSummitConfetti() {
  if (prefersReducedMotion) return;
  const rootStyle = getComputedStyle(document.documentElement);
  const colors = [
    rootStyle.getPropertyValue('--night').trim(),
    rootStyle.getPropertyValue('--dusk').trim(),
    rootStyle.getPropertyValue('--coral').trim(),
    rootStyle.getPropertyValue('--snow').trim(),
    '#D8B4FE',
  ];

  // pop straight out of the flag itself
  const rect = flagBtn.getBoundingClientRect();
  confettiBurst(rect.left + rect.width / 2, rect.top + rect.height / 2, isLowPerfDevice ? 28 : 55, colors);

  // shower: pieces fall from above the viewport, swaying as they drop
  const count = isLowPerfDevice ? 40 : 80;
  for (let i = 0; i < count; i++) {
    const c = document.createElement('div');
    c.className = 'confetti';
    if (Math.random() < 0.3) c.classList.add('confetti-round');
    c.style.background = colors[Math.floor(Math.random() * colors.length)];
    c.style.left = `${Math.random() * window.innerWidth}px`;
    c.style.top = `${-30 - Math.random() * 70}px`; // start just above the viewport
    document.body.appendChild(c);

    const sway = (Math.random() - 0.5) * 220;
    const spin = (Math.random() < 0.5 ? -1 : 1) * (360 + Math.random() * 540);
    const fall = window.innerHeight + 180; // fall past the bottom edge
    const anim = c.animate(
      [
        { transform: 'translate(0, 0) rotate(0deg)', opacity: 1 },
        {
          transform: `translate(${sway}px, ${fall}px) rotate(${spin}deg)`,
          opacity: 0,
        },
      ],
      {
        duration: 2200 + Math.random() * 1600,
        delay: Math.random() * 1400, // stagger so it reads as continuous rain
        easing: 'ease-in',
        fill: 'forwards',
      }
    );
    anim.onfinish = () => c.remove();
  }
}

flagBtn.addEventListener('click', () => {
  summitReveal.classList.add('shown');
  spawnHearts();
  spawnSummitConfetti();
  flagBtn.disabled = true;
  flagBtn.style.opacity = '0.5';
  flagBtn.style.cursor = 'default';
});

/* ============================================================
   Orientation change: re-trigger scroll update for mobile
   ============================================================ */
if ('screen' in window && 'orientation' in window.screen) {
  window.screen.orientation.addEventListener('change', () => {
    setTimeout(updateScroll, 200);
  });
}
