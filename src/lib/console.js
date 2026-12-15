// A hello for anyone who opens DevTools.
//
// Only backgrounds carry colour: plain text inherits the console's own colour,
// so it stays readable in both light and dark DevTools themes.

const RED = '#e0312a';
const YELLOW = '#f7c600';
const BLUE = '#1e4fa3';
const INK = '#16150f';
const PAPER = '#fbfbf9';

const block = (bg, width) => `background:${bg}; padding:14px ${width}px; border:3px solid ${INK};`;
const chip = (bg, fg) =>
  `background:${bg}; color:${fg}; padding:3px 7px; border-radius:2px; font-weight:600; font-family:ui-monospace, monospace;`;
const plain = 'color:inherit; font-family:ui-monospace, monospace; line-height:1.7;';

export function sayHello() {
  if (typeof console === 'undefined') return;

  // A little Mondriaan, echoing the strip in the footer.
  console.log(
    '%c %c %c %c ',
    block(RED, 46),
    block(PAPER, 16),
    block(YELLOW, 28),
    block(BLUE, 54)
  );

  console.log(
    '%cKevin de Meijer%c\n\n' +
      '%cUX designer & photographer%c\n' +
      'Curious how this site is put together? Here’s the short version.\n\n' +
      '%c stack  %c Svelte 5 + Vite, built with help from Claude\n' +
      '%c design %c Mondriaan-inspired, WCAG AA contrast\n' +
      '%c source %c https://github.com/KevindeMeijer/Portfolio\n\n' +
      '%cAlways happy to talk design or code: hello@devmeijer.com',
    `font: 600 26px/1.3 ui-sans-serif, system-ui, sans-serif; letter-spacing:-0.02em; padding:4px 0;`,
    plain,
    `${plain} font-size:13px; font-weight:600;`,
    plain,
    chip(RED, '#ffffff'),
    plain,
    chip(YELLOW, INK),
    plain,
    chip(BLUE, '#ffffff'),
    plain,
    `${plain} font-weight:600;`
  );
}
