/* THE ROBOT DRAWINGS. Each one is a 120 x 120 picture that stands on y = 110.
   box(x, y, width, height, colour, corner radius, animation) and
   dot(x, y, radius, colour, animation) draw the shapes.
   The animations (wave, spin, jab...) are in style.css.
   "printer", "jumper", "drone" and "arm" are ready for future projects. */

const WHITE = 'var(--white)', GREY = 'var(--grey)', SKY = 'var(--sky)';
const box = (x, y, w, h, c, r = 4, move = '') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${c}" class="${move}"/>`;
const dot = (x, y, r, c, move = '') => `<circle cx="${x}" cy="${y}" r="${r}" fill="${c}" class="${move}"/>`;
const wheel = (x, y, r) => dot(x, y, r, GREY) + `<g class="spin">${dot(x, y, r * .62, SKY)}<path d="M${x - r * .6} ${y}h${r * 1.2}M${x} ${y - r * .6}v${r * 1.2}" stroke="${GREY}" stroke-width="${r * .22}"/></g>`;
const line = (d, c, w) => `<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;

const person = box(54, 34, 12, 12, GREY, 2) + box(43, 9, 34, 31, WHITE, 15) + box(47, 19, 26, 12, GREY, 6)
  + box(40, 43, 40, 37, WHITE, 10) + box(45, 80, 12, 30, GREY, 5) + box(63, 80, 12, 30, GREY, 5);

const ROBOTS = {
  humanoid: person + box(27, 46, 11, 32, GREY, 5)
    + `<g class="wave">${box(83, 24, 11, 32, GREY, 5)}${box(80, 12, 17, 15, SKY, 5)}${box(80, 3, 4, 12, SKY, 2)}${box(86, 1, 4, 13, SKY, 2)}${box(92, 4, 4, 11, SKY, 2)}</g>`,

  courier: line('M100 82L86 34L76 62', GREY, 5) + line('M50 31L87 31', GREY, 6) + line('M22 78L62 62M22 62L62 78', GREY, 5)
    + `<g class="lift">${box(14, 54, 58, 8, WHITE, 2)}${box(30, 34, 26, 20, SKY, 3)}</g>`
    + box(12, 78, 98, 11, WHITE, 3) + wheel(24, 102, 8) + wheel(98, 102, 8) + wheel(61, 98, 12),

  rover: line('M16 60L60 50', SKY, 7) + box(22, 64, 70, 19, WHITE, 5) + box(82, 38, 6, 28, GREY, 2) + box(68, 24, 34, 17, SKY, 5, 'look')
    + wheel(26, 97, 13) + wheel(57, 97, 13) + wheel(88, 97, 13),

  boxer: person + `<g class="jab">${box(76, 50, 16, 9, GREY, 4)}${dot(97, 53, 13, SKY)}</g><g class="jab late">${box(56, 60, 26, 9, GREY, 4)}${dot(87, 66, 13, SKY)}</g>`,

  printer: `<path d="M20 106V20h80v86" fill="none" stroke="${WHITE}" stroke-width="8"/>` + box(20, 38, 80, 6, GREY, 0)
    + `<g class="slide">${box(28, 32, 20, 20, SKY)}<path d="M34 52h8l-4 8z" fill="${SKY}"/></g>` + box(42, 82, 36, 20, SKY, 3) + box(16, 102, 88, 8, GREY, 2),

  jumper: `<g class="hop">${dot(60, 46, 21, WHITE)}${box(49, 41, 22, 10, GREY, 5)}${line('M50 66L34 84L50 105M70 66L86 84L70 105', SKY, 9)}</g>`,

  drone: `<g class="hover">${box(42, 56, 36, 24, WHITE, 9)}${line('M28 48L46 62M92 48L74 62', GREY, 6)}${box(10, 40, 36, 7, SKY, 3)}${box(74, 40, 36, 7, SKY, 3)}${dot(60, 68, 7, GREY)}</g>`,

  arm: box(36, 96, 48, 14, GREY) + `<g class="wave">${box(54, 54, 13, 46, WHITE, 6)}${line('M60 56L88 36', SKY, 11)}${dot(60, 56, 9, GREY)}${dot(90, 34, 8, GREY)}</g>`
};

const robot = name => `<svg viewBox="0 0 120 120" aria-hidden="true">${ROBOTS[name] || ROBOTS.humanoid}</svg>`;
