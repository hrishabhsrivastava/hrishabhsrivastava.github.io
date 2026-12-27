/* The lens: a ring that turns as you scroll, with one building for each page */

const section = document.querySelector('.lens');
const svg = section.querySelector('svg');
const links = [...section.querySelectorAll('.lens-list a')];
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ---------- 1. THE BUILDINGS ----------
   One per link in the list, in the same order.
   f = walls, l = thin lines, g = windows and doors */

const BUILDINGS = [
  // Research
  `<path class="f" d="M-58 0V-34H20V0Z"/>
   <path class="f" d="M-52-34a27 27 0 0 1 54 0Z"/>
   <path class="f" d="M-22-52l20-24 9 7-20 24Z"/>
   <path class="f" d="M20 0V-48H58V0Z"/>
   <rect class="g" x="-48" y="-24" width="13" height="12"/>
   <rect class="g" x="-26" y="-24" width="13" height="12"/>
   <path class="g" d="M-2 0v-22h13V0Z"/>
   <path class="l" d="M35-39h8M37-39v9l-8 15h20l-8-15v-9"/>
   <path class="g" d="M33-21h12l3 6H30Z"/>`,
  // Academics
  `<path class="f" d="M-62 0V-34H62V0Z"/>
   <path class="f" d="M-27 0V-46H27V0Z"/>
   <path class="f" d="M-33-46 0-70 33-46Z"/>
   <path class="l" d="M0-70v-24"/>
   <path class="g" d="M0-94l17 6-17 6Z"/>
   <circle class="g" cy="-54" r="5"/>
   <path class="l" d="M-17 0v-38M17 0v-38"/>
   <path class="g" d="M-8 0v-25H8V0Z"/>
   <path class="g" d="M-53-24h10v12h-10ZM-40-24h8v12h-8ZM43-24h10v12H43ZM32-24h8v12h-8Z"/>`,
  // Outreach
  `<path class="f" d="M-46-88H40V-34H-46Z"/>
   <path class="l" d="M-36-34V-14M30-34V-14"/>
   <circle class="l" cx="-10" cy="-61" r="16"/>
   <circle class="g" cx="-10" cy="-61" r="6"/>
   <path class="f" d="M38-14v-20q8-12 16 0v20Z"/>
   <circle class="f" cx="46" cy="-48" r="7"/>
   <path class="l" d="M39-32-0-46"/>
   <path class="f" d="M-60-14H62V-6H-60Z"/>
   <g class="g"><circle cx="-48" cy="-2" r="7"/>
   <circle cx="-28" cy="-2" r="7"/>
   <circle cx="-8" cy="-2" r="7"/>
   <circle cx="12" cy="-2" r="7"/></g>`,
  // Writing
  `<path class="f" d="M-38 0V-44H38V0Z"/>
   <path class="f" d="M0-68Q-28-84-60-52L-54-38Q-26-64 0-52Q26-64 54-38L60-52Q28-84 0-68Z"/>
   <path class="l" d="M0-68v16M-44-54q18-15 34-9M44-54q-18-15-34-9"/>
   <path class="g" d="M-7 0v-26H9V0Z"/>
   <path class="g" d="M-30-32h15v13h-15ZM17-32h15v13H17Z"/>`,
  // Projects
  `<path class="f" d="M-60 0V-40L-40-54V-40L-20-54V-40L0-54V-40H22V0Z"/>
   <path class="g" d="M-50-29h30v18h-30Z"/>
   <path class="l" d="M-43-24l-4 4 4 4M-27-24l4 4-4 4M-33-25l-4 10"/>
   <path class="g" d="M-8 0v-24H10V0Z"/>
   <path class="l" d="M28 0H62M56 0V-62"/>
   <path class="f" d="M36-14V-58Q43-76 50-58V-14Z"/>
   <path class="f" d="M36-28l-7 14h7ZM50-28l7 14h-7Z"/>
   <circle class="g" cx="43" cy="-48" r="4"/>
   <path class="g" d="M39-12h8l-4 10Z"/>`
];

/* ---------- 2. DRAWING THE LENS ---------- */

const RADIUS = 170;
const TURN = 360 / BUILDINGS.length;

// A lensed arc: thick in the middle, thin at the ends
const ARC = 'M-82-154A174 174 0 0 1 82-154A430 430 0 0 0-82-154Z';

let stars = '';
for (let i = 0; i < 70; i++) {
  const x = Math.random() * 600 - 300, y = Math.random() * 600 - 300;
  stars += `<circle cx="${x}" cy="${y}" r="${0.6 + Math.random()}" fill="#fff" opacity="${0.2 + Math.random() * 0.5}"/>`;
}

svg.innerHTML = `
  <defs>
    <radialGradient id="glow">
      <stop offset="0" stop-color="#fff3d6"/>
      <stop offset=".25" stop-color="#f3c27a" stop-opacity=".85"/>
      <stop offset="1" stop-color="#f3c27a" stop-opacity="0"/>
    </radialGradient>
  </defs>
  ${stars}
  <ellipse rx="110" ry="92" fill="url(#glow)"/>
  <circle r="${RADIUS}" fill="none" stroke="#9cc4ea" stroke-opacity=".25" stroke-width="2"/>
  <g class="ring">
    ${BUILDINGS.map((shape, i) => `
      <g class="building" transform="rotate(${i * TURN})">
        <path class="arc" d="${ARC}"/>
        <g transform="translate(0 ${-RADIUS - 2}) scale(1.12)">
          <rect x="-66" y="-92" width="132" height="92" fill="transparent"/>
          ${shape}
        </g>
      </g>`).join('')}
  </g>`;

const ring = svg.querySelector('.ring');
const buildings = [...svg.querySelectorAll('.building')];

/* ---------- 3. TURNING IT ---------- */

const clamp = v => Math.max(0, Math.min(1, v));

function show(turns) {
  ring.setAttribute('transform', `rotate(${-turns * TURN})`);
  const top = Math.round(turns);
  buildings.forEach((b, i) => b.classList.toggle('on', i === top));
  links.forEach((a, i) => a.classList.toggle('on', i === top));
}

// Each building waits at the top for a while, then the ring turns to the next one
function update() {
  const box = section.getBoundingClientRect();
  const progress = clamp(-box.top / (box.height - innerHeight));
  const t = progress * (BUILDINGS.length - 0.55);
  const step = Math.min(BUILDINGS.length - 1, Math.floor(t));
  const f = step === BUILDINGS.length - 1 ? 0 : clamp((t - step - 0.45) / 0.55);
  show(step + f * f * (3 - 2 * f));
}

buildings.forEach((b, i) => b.addEventListener('click', () => links[i].click()));

if (calm) {
  show(0);                               // no movement for people who ask for less motion
} else {
  section.classList.add('moving');
  update();
  addEventListener('scroll', () => requestAnimationFrame(update), { passive: true });
  addEventListener('resize', update);
}
