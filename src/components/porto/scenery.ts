export type Scene = "lake" | "experience" | "projects" | "writing" | "music";
type Brush = CanvasRenderingContext2D;
const { sin, cos, round, max, PI } = Math;
const ink = "#172f76";
const gold = "#ff985f";
const white = "#fffdf3";
const snap = (x: number) => round(x * 2) / 2;

// Fixed phases keep every ripple and star stable from one frame to the next.
function phase(i: number) {
  const n = sin(i * 78.233) * 43758.5453;
  return n - Math.floor(n);
}

function birds(c: Brush, t: number, start: number) {
  c.fillStyle = ink;
  for (let i = 0; i < 5; i++) {
    const lag = i * 0.34;
    const x = ((start + t * 17) % 560) - i * 10 - 8;
    const y = 18 + sin((t - lag) * 0.95) * 3 + sin(i * 2) * 4 + i * 0.8;
    // Each bird alternates short bursts of flapping with a glide.
    const beat = sin(t * 13 + i * 2.3) * max(0, sin(t * 2.1 + i));
    for (let j = -4; j <= 4; j++) {
      const u = Math.abs(j) / 4;
      const wing = -sin(u * 2.1) * 1.3 + beat * u * 2.9;
      c.fillRect(x + j, y + wing, 1.1, j === 0 ? 1.5 : 1.2);
    }
  }
}

function water(
  c: Brush,
  img: HTMLImageElement,
  t: number,
  horizon: number,
  sun: number,
) {
  // Refract the painted water one scanline at a time. Nearer waves travel
  // farther, with separate phases for the swell and the small surface chop.
  for (let y = horizon; y < 108; y++) {
    const depth = (y - horizon) / (108 - horizon);
    const shift =
      (0.5 + depth * 2.1) *
      (sin(y * 0.91 - t * 2.7) + 0.48 * sin(y * 2.13 + t * 3.6));
    // Blend horizontally only, preserving the crisp edges between rows.
    const left = Math.floor(shift);
    c.drawImage(img, 5 + left, 108 + y, 470, 1, 0, y, 480, 1);
    c.globalAlpha = shift - left;
    c.drawImage(img, 6 + left, 108 + y, 470, 1, 0, y, 480, 1);
    c.globalAlpha = 1;
  }
  for (let i = 0; i < 150; i++) {
    const depth = phase(i + 1);
    const y = horizon + depth * (108 - horizon);
    const nearSun = i % 3 === 0;
    const x = nearSun
      ? sun + (phase(i + 200) - 0.5) * (16 + depth * 44)
      : phase(i + 200) * 480;
    const wave = sin(x * 0.11 + y * 0.93 - t * 2.7) + sin(t * 3.5 + i);
    if (wave <= 0) continue;
    c.fillStyle = nearSun && i % 2 ? "#ffbd84" : white;
    c.globalAlpha = wave * 0.46;
    c.fillRect(
      snap(x + sin(t * 1.5 + i) * 3),
      round(y),
      snap((1 + depth * 4) * wave),
      1,
    );
  }
  c.globalAlpha = 1;
}

function sailboat(c: Brush, t: number, x: number, y: number, scale: number) {
  const pitch = sin(t * 2.2 + y);
  c.save();
  c.translate(snap(x), snap(y + pitch * 0.65));
  c.scale(scale, scale);
  // Wake and broken reflection follow the moving hull.
  for (let j = 0; j < 6; j++) {
    c.globalAlpha = 0.55 - j * 0.08;
    c.fillStyle = j === 0 ? ink : white;
    c.fillRect(snap(sin(t * 3 + j) * 2 - 5 + j * 0.6), 3 + j * 2, 11 - j, 1);
    c.fillStyle = white;
    c.fillRect(snap(-9 - j * 3 + sin(j + t * 4)), 2 + (j % 2), 3, 1);
  }
  c.globalAlpha = 1;
  c.fillStyle = ink;
  c.fillRect(-8, 0, 17, 1);
  c.fillRect(-6, 1, 13, 2);
  c.fillRect(-1, -17, 1, 17);
  for (let j = 1; j <= 15; j++) {
    const lean = round(pitch * (1 - j / 16));
    const width = round(j * 0.48);
    c.fillStyle = white;
    c.fillRect(lean - width - 1, j - 17, width, 1);
    if (j > 4) {
      c.fillStyle = "#d7e6ff";
      c.fillRect(lean + 1, j - 17, round((j - 4) * 0.55), 1);
    }
  }
  c.fillStyle = gold;
  c.fillRect(-4, -18, 4, 2);
  c.restore();
}

function sparkle(c: Brush, x: number, y: number, light: number) {
  c.globalAlpha = light;
  c.fillStyle = "#3366de";
  c.fillRect(x - 1, y - 1, 2, 2);
  const radius = round(light * 3);
  c.fillRect(x - radius, y, 2 * radius, 1);
  c.fillRect(x, y - radius, 1, 2 * radius);
  c.globalAlpha = 1;
}

function nightSky(c: Brush, t: number) {
  for (let i = 0; i < 27; i++) {
    const intensity = max(0, sin(t * (1.2 + phase(i)) + i * 7.4));
    const x = round(phase(i + 40) * 470);
    const y = round(phase(i + 80) * 26) + 4;
    if (Math.abs(x - 282) > 19 && Math.abs(x - 212) > 16)
      sparkle(c, x, y, intensity ** 4);
  }
  // A meteor's tail grows during entry, then burns away from the rear.
  const pass = (t + 0.4) % 7;
  if (pass > 1.25) return;
  const x = 350 - pass * 146;
  const y = 1 + pass * 39;
  for (let j = 0; j < 48; j++) {
    const life = pass - j / 146;
    if (life < 0 || life > 1) continue;
    c.fillStyle = j < 4 ? "#2459cc" : "#729bef";
    c.globalAlpha = (1 - j / 48) * sin(life * PI);
    c.fillRect(snap(x + j), round(y - (j * 39) / 146), 1, 1);
  }
  c.globalAlpha = 1;
}

function harbor(c: Brush, t: number) {
  // Independently timed windows and the tower's warning light.
  for (let i = 0; i < 55; i++) {
    const x = round(phase(i + 21) * 476);
    const y = 70 + round(phase(i + 82) * 7);
    c.globalAlpha = max(0, sin(t * 0.7 + i * 2.7)) * 0.9;
    c.fillStyle = gold;
    c.fillRect(x, y, 2, 2);
    c.fillRect(x + round(sin(i + t * 3) * 2), 84 + (i % 21), 4, 1);
  }
  c.globalAlpha = max(0, cos(t * 3)) ** 6;
  c.fillRect(300, 5, 3, 2);
  c.globalAlpha = 1;
  const x = snap(510 - ((t * 10 + 248) % 560));
  c.fillStyle = white;
  for (let j = 0; j < 9; j++)
    c.fillRect(x + 15 + j * 3, 92 + round(sin(t * 3 + j)), 3, 1);
  c.fillStyle = ink;
  c.fillRect(x - 11, 90, 25, 3);
  c.fillRect(x - 14, 89, 29, 1);
  c.fillRect(x - 8, 84, 18, 5);
  c.fillRect(x - 5, 82, 8, 2);
  c.fillStyle = gold;
  for (let j = 0; j < 4; j++) c.fillRect(x - 7 + j * 4, 85, 3, 2);
}

export function drawScene(
  c: Brush,
  img: HTMLImageElement,
  scene: Scene,
  t: number,
  train: HTMLImageElement | null,
) {
  c.drawImage(img, 0, 108, 480, 108, 0, 0, 480, 108);
  switch (scene) {
    case "lake":
      water(c, img, t, 76, 296);
      birds(c, t, 238);
      break;
    case "experience": {
      birds(c, t, 286);
      const x = snap(((t * 39 + 349) % 736) - 240);
      if (train) c.drawImage(train, x, 42);
      break;
    }
    case "projects":
      nightSky(c, t);
      break;
    case "writing":
      water(c, img, t, 66, 313);
      birds(c, t, 235);
      sailboat(c, t, ((t * 4 + 155) % 400) + 120, 88, 1);
      sailboat(c, t, ((t * 2.6 + 235) % 400) + 120, 75, 0.65);
      break;
    case "music":
      water(c, img, t, 80, 221);
      harbor(c, t);
      break;
  }
  if (img.naturalHeight === 324)
    c.drawImage(img, 0, 216, 480, 108, 0, 0, 480, 108);
}
