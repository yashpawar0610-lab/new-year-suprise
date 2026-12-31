/* ==========================================================================
   PRINCESS NEW YEAR KINGDOM 2027 • FULL FRONTEND ANIMATION & CINEMA ENGINE
   1. Animated Midnight Palace Background (Aurora, Castle, Stars, Rose Petals)
   2. Grand Palace Gate Reveal
   3. Interactive Constellation Sky
   4. Lifetime Storybook (Happy/Sad Days -> Parents -> Marriage -> Dada's Girl -> Old Age)
   5. Princess Pamper Lounge (Hug Meter + Claimable Royal Passes)
   6. The Royal Cinema (63-item 1080p Montage + Unlinked Vault)
   7. Wax-Sealed Eternal Promise Finale
   ========================================================================== */

// --------------------------------------------------------------------------
// 1. FULL-SCREEN ANIMATED PALACE SKY BACKGROUND
// --------------------------------------------------------------------------
const bgCanvas = document.getElementById("palaceBgCanvas");
const bgCtx = bgCanvas.getContext("2d");

let bgW = 0;
let bgH = 0;
let bgStars = [];
let shootingStars = [];
let bgPetals = [];
let bgFireflies = [];
let skyFireworks = [];

function resizeBgCanvas() {
  bgW = bgCanvas.width = window.innerWidth;
  bgH = bgCanvas.height = window.innerHeight;
}
window.addEventListener("resize", resizeBgCanvas);
resizeBgCanvas();

// Initialize stars, petals, fireflies
for (let i = 0; i < 160; i++) {
  bgStars.push({
    x: Math.random(),
    y: Math.random() * 0.85,
    r: Math.random() * 2 + 0.4,
    twinkleOffset: Math.random() * Math.PI * 2,
    speed: Math.random() * 0.03 + 0.01,
    color: Math.random() > 0.3 ? "#ffffff" : (Math.random() > 0.5 ? "#ffd700" : "#f4acb7")
  });
}

for (let i = 0; i < 28; i++) {
  bgPetals.push({
    x: Math.random() * window.innerWidth,
    y: Math.random() * window.innerHeight,
    size: Math.random() * 7 + 5,
    vx: (Math.random() - 0.3) * 0.7,
    vy: Math.random() * 0.8 + 0.4,
    rot: Math.random() * Math.PI * 2,
    rotSpeed: (Math.random() - 0.5) * 0.03,
    alpha: Math.random() * 0.45 + 0.25
  });
}

for (let i = 0; i < 45; i++) {
  bgFireflies.push({
    x: Math.random() * window.innerWidth,
    y: Math.random() * window.innerHeight,
    r: Math.random() * 2.5 + 1.2,
    vx: (Math.random() - 0.5) * 0.5,
    vy: -(Math.random() * 0.6 + 0.2),
    alpha: Math.random() * 0.6 + 0.2,
    color: Math.random() > 0.4 ? "#ffd700" : "#f4acb7"
  });
}

function spawnShootingStar() {
  shootingStars.push({
    x: Math.random() * bgW * 0.8,
    y: Math.random() * bgH * 0.35,
    len: Math.random() * 110 + 70,
    speed: Math.random() * 10 + 10,
    angle: Math.PI / 5 + (Math.random() - 0.5) * 0.15,
    alpha: 1.0
  });
}

function launchSkyFirework(x, y) {
  const colors = ["#ffd700", "#f4acb7", "#ffffff", "#ff8fab", "#ffe066"];
  const c = colors[Math.floor(Math.random() * colors.length)];
  for (let i = 0; i < 42; i++) {
    const a = (Math.PI * 2 * i) / 42;
    const sp = Math.random() * 4.5 + 1.5;
    skyFireworks.push({
      x, y,
      vx: Math.cos(a) * sp,
      vy: Math.sin(a) * sp,
      alpha: 1,
      size: Math.random() * 2.8 + 1.2,
      color: c,
      decay: Math.random() * 0.018 + 0.012
    });
  }
}

function drawPalaceSilhouette(ctx, w, h, time) {
  const baseH = h;
  ctx.save();
  ctx.fillStyle = "rgba(8, 5, 18, 0.88)";

  // Ground hill
  ctx.beginPath();
  ctx.moveTo(0, baseH);
  ctx.lineTo(0, baseH - 45);
  ctx.quadraticCurveTo(w * 0.5, baseH - 95, w, baseH - 45);
  ctx.lineTo(w, baseH);
  ctx.closePath();
  ctx.fill();

  // Palace center & towers
  const cx = w * 0.5;
  const towers = [
    { x: cx - 180, w: 34, h: 120, spire: 48 },
    { x: cx - 115, w: 46, h: 165, spire: 65 },
    { x: cx - 42,  w: 84, h: 215, spire: 88 },
    { x: cx + 69,  w: 46, h: 165, spire: 65 },
    { x: cx + 146, w: 34, h: 120, spire: 48 }
  ];

  // Connecting walls
  ctx.fillRect(cx - 175, baseH - 110, 350, 75);

  towers.forEach((tw, idx) => {
    const topY = baseH - tw.h;
    ctx.fillStyle = "rgba(10, 6, 22, 0.92)";
    ctx.fillRect(tw.x, topY, tw.w, tw.h);

    // Pointed royal roof spire
    ctx.beginPath();
    ctx.moveTo(tw.x - 5, topY);
    ctx.lineTo(tw.x + tw.w / 2, topY - tw.spire);
    ctx.lineTo(tw.x + tw.w + 5, topY);
    ctx.closePath();
    ctx.fill();

    // Glowing golden spire tip
    ctx.fillStyle = "rgba(255, 215, 0, 0.8)";
    ctx.beginPath();
    ctx.arc(tw.x + tw.w / 2, topY - tw.spire, 2.5, 0, Math.PI * 2);
    ctx.fill();

    // Glowing palace windows
    const glowAlpha = 0.5 + 0.3 * Math.sin(time * 2 + idx);
    ctx.fillStyle = `rgba(255, 215, 130, ${glowAlpha})`;
    const winW = 8;
    const winH = 14;
    ctx.beginPath();
    ctx.roundRect(tw.x + tw.w / 2 - winW / 2, topY + 26, winW, winH, [4, 4, 0, 0]);
    ctx.fill();
  });

  ctx.restore();
}

let frameTick = 0;
function renderPalaceBackground() {
  frameTick++;
  const time = frameTick * 0.016;

  // Deep midnight royal gradient
  const skyGrad = bgCtx.createLinearGradient(0, 0, 0, bgH);
  skyGrad.addColorStop(0, "#05040d");
  skyGrad.addColorStop(0.55, "#110a24");
  skyGrad.addColorStop(1, "#1e1033");
  bgCtx.fillStyle = skyGrad;
  bgCtx.fillRect(0, 0, bgW, bgH);

  // Flowing Aurora Borealis ribbons
  bgCtx.save();
  for (let band = 0; band < 3; band++) {
    const grad = bgCtx.createLinearGradient(0, 0, bgW, bgH * 0.6);
    if (band === 0) {
      grad.addColorStop(0, "rgba(244, 172, 183, 0.03)");
      grad.addColorStop(0.5, "rgba(244, 172, 183, 0.11)");
      grad.addColorStop(1, "rgba(138, 79, 255, 0.04)");
    } else if (band === 1) {
      grad.addColorStop(0, "rgba(255, 215, 0, 0.02)");
      grad.addColorStop(0.5, "rgba(255, 215, 0, 0.07)");
      grad.addColorStop(1, "rgba(244, 172, 183, 0.03)");
    } else {
      grad.addColorStop(0, "rgba(120, 70, 220, 0.03)");
      grad.addColorStop(0.5, "rgba(180, 110, 240, 0.09)");
      grad.addColorStop(1, "rgba(255, 215, 0, 0.02)");
    }

    bgCtx.fillStyle = grad;
    bgCtx.beginPath();
    const baseY = bgH * (0.18 + band * 0.12);
    bgCtx.moveTo(0, baseY);
    for (let x = 0; x <= bgW; x += 40) {
      const y = baseY + Math.sin(x * 0.004 + time * 0.7 + band * 1.5) * 45 + Math.cos(x * 0.008 - time * 0.5) * 20;
      bgCtx.lineTo(x, y);
    }
    bgCtx.lineTo(bgW, baseY + 180);
    bgCtx.lineTo(0, baseY + 180);
    bgCtx.closePath();
    bgCtx.fill();
  }
  bgCtx.restore();

  // Twinkling stars
  for (const st of bgStars) {
    const alpha = 0.3 + 0.65 * (0.5 + 0.5 * Math.sin(time * 3 * st.speed * 30 + st.twinkleOffset));
    bgCtx.save();
    bgCtx.globalAlpha = alpha;
    bgCtx.fillStyle = st.color;
    bgCtx.beginPath();
    bgCtx.arc(st.x * bgW, st.y * bgH, st.r, 0, Math.PI * 2);
    bgCtx.fill();
    bgCtx.restore();
  }

  // Random shooting stars
  if (Math.random() < 0.012) spawnShootingStar();
  for (let i = shootingStars.length - 1; i >= 0; i--) {
    const ss = shootingStars[i];
    ss.x += Math.cos(ss.angle) * ss.speed;
    ss.y += Math.sin(ss.angle) * ss.speed;
    ss.alpha -= 0.018;
    if (ss.alpha <= 0) {
      shootingStars.splice(i, 1);
      continue;
    }
    bgCtx.save();
    const tailX = ss.x - Math.cos(ss.angle) * ss.len;
    const tailY = ss.y - Math.sin(ss.angle) * ss.len;
    const g = bgCtx.createLinearGradient(ss.x, ss.y, tailX, tailY);
    g.addColorStop(0, `rgba(255, 235, 170, ${ss.alpha})`);
    g.addColorStop(1, "rgba(255, 215, 0, 0)");
    bgCtx.strokeStyle = g;
    bgCtx.lineWidth = 2.5;
    bgCtx.beginPath();
    bgCtx.moveTo(ss.x, ss.y);
    bgCtx.lineTo(tailX, tailY);
    bgCtx.stroke();
    bgCtx.restore();
  }

  // Soft distant midnight fireworks
  if (Math.random() < 0.015) {
    launchSkyFirework(bgW * (0.15 + Math.random() * 0.7), bgH * (0.15 + Math.random() * 0.35));
  }
  for (let i = skyFireworks.length - 1; i >= 0; i--) {
    const f = skyFireworks[i];
    f.x += f.vx;
    f.y += f.vy;
    f.vy += 0.035;
    f.alpha -= f.decay;
    if (f.alpha <= 0) { skyFireworks.splice(i, 1); continue; }
    bgCtx.save();
    bgCtx.globalAlpha = f.alpha;
    bgCtx.fillStyle = f.color;
    bgCtx.shadowColor = f.color;
    bgCtx.shadowBlur = 8;
    bgCtx.beginPath();
    bgCtx.arc(f.x, f.y, f.size, 0, Math.PI * 2);
    bgCtx.fill();
    bgCtx.restore();
  }

  // Palace horizon silhouette
  drawPalaceSilhouette(bgCtx, bgW, bgH, time);

  // Floating golden fireflies
  for (const ff of bgFireflies) {
    ff.x += ff.vx + Math.sin(time + ff.y * 0.01) * 0.25;
    ff.y += ff.vy;
    if (ff.y < -10) { ff.y = bgH + 10; ff.x = Math.random() * bgW; }
    if (ff.x < -10) ff.x = bgW + 10;
    if (ff.x > bgW + 10) ff.x = -10;

    bgCtx.save();
    bgCtx.globalAlpha = ff.alpha;
    bgCtx.fillStyle = ff.color;
    bgCtx.shadowColor = ff.color;
    bgCtx.shadowBlur = 10;
    bgCtx.beginPath();
    bgCtx.arc(ff.x, ff.y, ff.r, 0, Math.PI * 2);
    bgCtx.fill();
    bgCtx.restore();
  }

  // Floating rose petals
  for (const pt of bgPetals) {
    pt.x += pt.vx + Math.sin(time * 1.5 + pt.rot) * 0.4;
    pt.y += pt.vy;
    pt.rot += pt.rotSpeed;
    if (pt.y > bgH + 20) {
      pt.y = -20;
      pt.x = Math.random() * bgW;
    }
    bgCtx.save();
    bgCtx.translate(pt.x, pt.y);
    bgCtx.rotate(pt.rot);
    bgCtx.globalAlpha = pt.alpha;
    bgCtx.fillStyle = "#f4acb7";
    bgCtx.beginPath();
    bgCtx.ellipse(0, 0, pt.size, pt.size * 0.58, 0, 0, Math.PI * 2);
    bgCtx.fill();
    bgCtx.restore();
  }

  requestAnimationFrame(renderPalaceBackground);
}
requestAnimationFrame(renderPalaceBackground);

// --------------------------------------------------------------------------
// 2. FAIRY STARDUST CURSOR & CELEBRATION PARTICLES
// --------------------------------------------------------------------------
const sparkleCanvas = document.getElementById("sparkleCanvas");
const sCtx = sparkleCanvas.getContext("2d");
let sparkles = [];

function resizeSparkleCanvas() {
  sparkleCanvas.width = window.innerWidth;
  sparkleCanvas.height = window.innerHeight;
}
window.addEventListener("resize", resizeSparkleCanvas);
resizeSparkleCanvas();

window.addEventListener("mousemove", e => addSparkles(e.clientX, e.clientY, 2));
window.addEventListener("touchmove", e => {
  if (e.touches.length > 0) addSparkles(e.touches[0].clientX, e.touches[0].clientY, 3);
});

function addSparkles(x, y, count = 4, burst = false) {
  for (let i = 0; i < count; i++) {
    const angle = Math.random() * Math.PI * 2;
    const speed = burst ? (Math.random() * 6 + 2) : (Math.random() * 2);
    sparkles.push({
      x: x + (Math.random() - 0.5) * 14,
      y: y + (Math.random() - 0.5) * 14,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed - (burst ? 1 : 0.8),
      size: Math.random() * (burst ? 4.5 : 3.2) + 1.4,
      alpha: 1.0,
      color: Math.random() > 0.4 ? "#ffd700" : "#f4acb7"
    });
  }
}

function updateSparkles() {
  sCtx.clearRect(0, 0, sparkleCanvas.width, sparkleCanvas.height);
  for (let i = sparkles.length - 1; i >= 0; i--) {
    const s = sparkles[i];
    s.x += s.vx;
    s.y += s.vy;
    s.alpha -= 0.022;
    if (s.alpha <= 0) {
      sparkles.splice(i, 1);
      continue;
    }
    sCtx.save();
    sCtx.globalAlpha = s.alpha;
    sCtx.fillStyle = s.color;
    sCtx.shadowColor = s.color;
    sCtx.shadowBlur = 10;
    sCtx.beginPath();
    sCtx.arc(s.x, s.y, s.size, 0, Math.PI * 2);
    sCtx.fill();
    sCtx.restore();
  }
  requestAnimationFrame(updateSparkles);
}
requestAnimationFrame(updateSparkles);

// --------------------------------------------------------------------------
// 3. GRAND PALACE GATE ENTRANCE
// --------------------------------------------------------------------------
function enterPalace() {
  const gate = document.getElementById("palaceGate");
  if (!gate) return;

  // Big firework & sparkle celebration
  addSparkles(window.innerWidth / 2, window.innerHeight / 2, 55, true);
  launchSkyFirework(bgW * 0.3, bgH * 0.3);
  launchSkyFirework(bgW * 0.7, bgH * 0.3);

  gate.classList.add("opening");
  document.body.classList.remove("gate-locked");

  setTimeout(() => {
    gate.classList.add("opened");
  }, 1350);
}

// --------------------------------------------------------------------------
// 4. INTERACTIVE CONSTELLATION SKY ("WRITTEN IN THE STARS")
// --------------------------------------------------------------------------
const constellationCanvas = document.getElementById("constellationCanvas");
const cCtx = constellationCanvas ? constellationCanvas.getContext("2d") : null;

const constellationStars = [
  { rx: 0.50, ry: 0.24, label: "My Lil Baby Girl", title: "👑 Star #1 — My Lil Baby Girl", msg: "No matter how old we get or how big the world becomes, you will always be my precious Lil Baby Girl to love, protect, and adore." },
  { rx: 0.35, ry: 0.19, label: "Your Smile",       title: "✨ Star #2 — Your Smile",       msg: "One genuine smile from you can turn my hardest day into my happiest memory." },
  { rx: 0.65, ry: 0.19, label: "Your Pure Heart",  title: "💖 Star #3 — Your Pure Heart",  msg: "Your kindness, softness, and strength make you the rarest princess in this entire universe." },
  { rx: 0.23, ry: 0.39, label: "Happy Days",       title: "🌸 Star #4 — Every Happy Day",  msg: "I want to laugh with you, celebrate every little win with you, and dance through all your happiest days." },
  { rx: 0.77, ry: 0.39, label: "Sad Days",         title: "🫂 Star #5 — Every Sad Day",    msg: "Even on your lowest, hardest, or saddest days, I am never leaving your side—my shoulder and my arms are always yours." },
  { rx: 0.32, ry: 0.64, label: "Our Parents",      title: "🏡 Star #6 — Telling Our Parents", msg: "One day soon, holding hands together, we will tell our parents with pride and take the biggest step toward forever." },
  { rx: 0.68, ry: 0.64, label: "Our Baby Girl",    title: "🎀 Star #7 — Dada's Little Girl", msg: "I already dream of our happy married home and our cute little daughter who will be completely obsessed with her Dada!" },
  { rx: 0.50, ry: 0.82, label: "Last Breath",      title: "💍 Star #8 — Until My Last Breath", msg: "From young love to wrinkled hands—I will always choose you as my life partner until my very last breath." }
];

let revealedStars = new Set([0]);
let activeStarIdx = 0;

function resizeConstellation() {
  if (!constellationCanvas) return;
  const rect = constellationCanvas.parentElement.getBoundingClientRect();
  constellationCanvas.width = rect.width;
  constellationCanvas.height = rect.height;
}

function drawConstellation() {
  if (!cCtx || !constellationCanvas) return;
  const w = constellationCanvas.width;
  const h = constellationCanvas.height;
  const time = Date.now() * 0.002;

  cCtx.clearRect(0, 0, w, h);

  // Subtle background micro-stars
  for (let i = 0; i < 40; i++) {
    const px = ((i * 197) % 100) / 100 * w;
    const py = ((i * 313) % 100) / 100 * h;
    cCtx.fillStyle = `rgba(255, 255, 255, ${0.15 + 0.15 * Math.sin(time + i)})`;
    cCtx.beginPath();
    cCtx.arc(px, py, 1.3, 0, Math.PI * 2);
    cCtx.fill();
  }

  // Draw connecting heart/crown lines between revealed stars
  const edges = [
    [1, 0], [0, 2], [1, 3], [2, 4], [3, 5], [4, 6], [5, 7], [6, 7], [0, 7]
  ];

  edges.forEach(([a, b]) => {
    const bothLit = revealedStars.has(a) && revealedStars.has(b);
    const sA = constellationStars[a];
    const sB = constellationStars[b];
    cCtx.save();
    cCtx.strokeStyle = bothLit ? "rgba(255, 215, 0, 0.72)" : "rgba(244, 172, 183, 0.16)";
    cCtx.lineWidth = bothLit ? 2.4 : 1;
    if (bothLit) {
      cCtx.shadowColor = "#ffd700";
      cCtx.shadowBlur = 12;
    } else {
      cCtx.setLineDash([5, 6]);
    }
    cCtx.beginPath();
    cCtx.moveTo(sA.rx * w, sA.ry * h);
    cCtx.lineTo(sB.rx * w, sB.ry * h);
    cCtx.stroke();
    cCtx.restore();
  });

  // Draw stars
  constellationStars.forEach((st, idx) => {
    const x = st.rx * w;
    const y = st.ry * h;
    const isLit = revealedStars.has(idx);
    const isActive = activeStarIdx === idx;
    const pulse = 1 + 0.18 * Math.sin(time * 2 + idx);

    cCtx.save();
    // Outer halo
    if (isLit || isActive) {
      cCtx.fillStyle = isActive ? "rgba(255, 215, 0, 0.25)" : "rgba(244, 172, 183, 0.18)";
      cCtx.beginPath();
      cCtx.arc(x, y, (isActive ? 26 : 18) * pulse, 0, Math.PI * 2);
      cCtx.fill();
    }

    // Star core
    cCtx.fillStyle = isActive ? "#ffd700" : (isLit ? "#f4acb7" : "rgba(255, 255, 255, 0.6)");
    cCtx.shadowColor = isActive ? "#ffd700" : "#f4acb7";
    cCtx.shadowBlur = isLit ? 18 : 6;
    cCtx.beginPath();
    cCtx.arc(x, y, isActive ? 8 : (isLit ? 6.5 : 5), 0, Math.PI * 2);
    cCtx.fill();

    // Label
    cCtx.shadowBlur = 0;
    cCtx.font = isActive ? "700 13px Montserrat, sans-serif" : "600 12px Montserrat, sans-serif";
    cCtx.fillStyle = isActive ? "#ffd700" : (isLit ? "#fff" : "#b8b2cf");
    cCtx.textAlign = "center";
    cCtx.fillText(st.label, x, y + 24);
    cCtx.restore();
  });

  requestAnimationFrame(drawConstellation);
}

function selectStar(idx) {
  activeStarIdx = idx;
  revealedStars.add(idx);
  const st = constellationStars[idx];
  const titleEl = document.getElementById("starMessageTitle");
  const bodyEl = document.getElementById("starMessageBody");
  if (titleEl) titleEl.textContent = st.title;
  if (bodyEl) bodyEl.textContent = `"${st.msg}"`;
}

function illuminateAllStars() {
  constellationStars.forEach((_, idx) => revealedStars.add(idx));
  selectStar(constellationStars.length - 1);
  if (constellationCanvas) {
    const r = constellationCanvas.getBoundingClientRect();
    addSparkles(r.left + r.width / 2, r.top + r.height / 2, 35, true);
  }
}

if (constellationCanvas) {
  window.addEventListener("resize", resizeConstellation);
  resizeConstellation();
  requestAnimationFrame(drawConstellation);

  constellationCanvas.addEventListener("click", (e) => {
    const rect = constellationCanvas.getBoundingClientRect();
    const clickX = e.clientX - rect.left;
    const clickY = e.clientY - rect.top;

    let closest = -1;
    let minDist = 48;
    constellationStars.forEach((st, idx) => {
      const dx = st.rx * rect.width - clickX;
      const dy = st.ry * rect.height - clickY;
      const dist = Math.hypot(dx, dy);
      if (dist < minDist) {
        minDist = dist;
        closest = idx;
      }
    });

    if (closest !== -1) {
      selectStar(closest);
      addSparkles(e.clientX, e.clientY, 18, true);
    }
  });
}

// --------------------------------------------------------------------------
// 5. OUR LIFETIME STORYBOOK ("CHAPTERS OF FOREVER")
// --------------------------------------------------------------------------
const storyChapters = [
  {
    badge: "Chapter I • Always Together",
    emoji: "🌦️💖",
    title: "Every Happy Day & Every Sad Day",
    text: "I don't just want to be there when everything is easy and bright. I want to enjoy every single moment of life with you—celebrating your happiest days with you, and holding you tighter on your sad days so you never feel alone for even a second."
  },
  {
    badge: "Chapter II • Brave & Proud",
    emoji: "🤝🌸",
    title: "Telling Our Parents Together",
    text: "Just like this, hand in hand, I want us to stand together and tell our parents about our love with full respect and pride—turning our quiet dreams into a lifelong blessing for both of our families."
  },
  {
    badge: "Chapter III • Our Forever Home",
    emoji: "👰‍♀️🤵‍♂️✨",
    title: "Getting Married & Living Happily",
    text: "Walking into our wedding day, bringing you home as my bride, building a warm and peaceful life together where every morning begins beside you and every night ends in your arms."
  },
  {
    badge: "Chapter IV • Our Little Family",
    emoji: "👨‍👧🎀",
    title: "Our Cute 'Dada's Obsessed' Baby Girl",
    text: "Living happily together and welcoming our own sweet little daughter—a cute little mini-you who is totally obsessed with her Dada, while her Mommy forever stays my first and favorite Lil Baby Girl."
  },
  {
    badge: "Chapter V • Until The Last Breath",
    emoji: "👵👴💍",
    title: "Wrinkled Hands & One Eternal Choice",
    text: "When we grow old together with silver hair and wrinkled hands, sitting beside my bed at the very end of our journey—I will hold your wrinkled hand in mine and promise you with my last breath that I will always choose you as my life partner."
  }
];

let currentChapter = 0;

function showChapter(idx) {
  currentChapter = (idx + storyChapters.length) % storyChapters.length;
  const ch = storyChapters[currentChapter];

  const tabs = document.querySelectorAll(".chapter-tab");
  tabs.forEach((tab, i) => tab.classList.toggle("active", i === currentChapter));

  const page = document.getElementById("storybookPage");
  if (!page) return;
  page.style.opacity = "0";
  page.style.transform = "translateY(8px)";

  setTimeout(() => {
    document.getElementById("chapterBadge").textContent = ch.badge;
    document.getElementById("chapterEmoji").textContent = ch.emoji;
    document.getElementById("chapterTitle").textContent = ch.title;
    document.getElementById("chapterText").textContent = ch.text;
    document.getElementById("chapterCounter").textContent = `Chapter ${currentChapter + 1} of ${storyChapters.length}`;

    page.style.opacity = "1";
    page.style.transform = "translateY(0)";
  }, 180);
}

// --------------------------------------------------------------------------
// 6. PRINCESS PAMPER LOUNGE (HUG METER + ROYAL PASSES)
// --------------------------------------------------------------------------
let hugCount = 0;
const hugStatuses = [
  "Tap the heart to send Princess endless hugs & kisses! 💕",
  "Hug received! Wrapping My Lil Baby Girl in warm cuddles 🫂",
  "Forehead kisses delivered! Love meter rising ✨",
  "100% Obsessed With You — Unlimited Pampering Active 👑",
  "Infinity Love Unlocked! Forever yours, My Princess 💖"
];

function sendPrincessHug(event) {
  hugCount++;
  const pct = Math.min(100, 15 + hugCount * 17);
  const fill = document.getElementById("loveBarFill");
  const counter = document.getElementById("hugCountText");
  const status = document.getElementById("hugStatusText");

  if (fill) fill.style.width = `${pct}%`;
  if (counter) counter.textContent = `${hugCount} Hugs & Kisses Sent 💖`;
  if (status) {
    const idx = Math.min(hugStatuses.length - 1, Math.floor(hugCount / 2));
    status.textContent = hugStatuses[idx];
  }

  if (event) {
    addSparkles(event.clientX, event.clientY, 22, true);
  }
}

function claimPass(el, event) {
  el.classList.toggle("claimed");
  const stamp = el.querySelector(".pass-stamp");
  if (stamp) {
    stamp.textContent = el.classList.contains("claimed")
      ? "CLAIMED BY PRINCESS 💖"
      : "TAP TO CLAIM ✨";
  }
  if (event) addSparkles(event.clientX, event.clientY, 18, true);
}

// --------------------------------------------------------------------------
// 7. THE ROYAL CINEMA ENGINE (63 ITEMS • 1080P • ORIGINAL MUSIC)
// --------------------------------------------------------------------------
const canvas = document.getElementById("videoCanvas");
const ctx = canvas.getContext("2d", { alpha: false });
const bgMusic = document.getElementById("bgMusic");

canvas.width = 1920;
canvas.height = 1080;

let mediaList = [];
let loadedMediaCache = new Map();
let isPlaying = false;
let isRecording = false;
let mediaRecorder = null;
let recordedChunks = [];
let animFrameId = null;

const TIMING = {
  INTRO_END: 4.6,
  TRANSITION_BEAT: 5.7,
  MONTAGE_START: 6.8,
  MONTAGE_END: 30.8,
  OUTRO_END: 34.8
};

const config = {
  fromYear: "2026",
  toYear: "2027",
  protagonist: "My Princess & Lil Baby Girl",
  musicVolume: 1.0
};

const videoParticles = [];
for (let i = 0; i < 120; i++) {
  videoParticles.push({
    x: Math.random() * 1920,
    y: Math.random() * 1080,
    size: Math.random() * 3 + 1,
    speedX: (Math.random() - 0.5) * 0.8,
    speedY: -(Math.random() * 1.2 + 0.3),
    alpha: Math.random() * 0.7 + 0.3,
    pulseSpeed: Math.random() * 0.04 + 0.02,
    color: Math.random() > 0.4 ? "#ffd700" : "#f4acb7"
  });
}

const fireworkSparks = [];
function triggerFirework(x, y, color = "#ffd700") {
  for (let i = 0; i < 45; i++) {
    const angle = (Math.PI * 2 * i) / 45;
    const speed = Math.random() * 7 + 2;
    fireworkSparks.push({
      x, y,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed,
      alpha: 1.0,
      size: Math.random() * 3.5 + 1.5,
      color,
      decay: Math.random() * 0.025 + 0.015
    });
  }
}

const creditsLines = [
  { type: "header", text: "THE ROYAL CUT" },
  { type: "tagline", text: "Our Forever Story" },
  { type: "divider" },
  { type: "role", text: "STARRING" },
  { type: "name", text: () => config.protagonist },
  { type: "gap" },
  { type: "role", text: "PROMISE" },
  { type: "name", text: "Happy days & sad days, always together" },
  { type: "gap" },
  { type: "role", text: "NEXT CHAPTER" },
  { type: "name", text: "2027 — Telling our parents & choosing forever" },
  { type: "gap" },
  { type: "role", text: "FUTURE DREAM" },
  { type: "name", text: "Marriage, home & our cute Dada's girl" },
  { type: "gap" },
  { type: "role", text: "ETERNAL VOW" },
  { type: "name", text: "Holding wrinkled hands until my last breath" },
  { type: "divider" },
  { type: "header", text: "END CREDITS" },
  { type: "quote", text: "Always choosing you as my life partner" },
  { type: "quote", text: "I love you so much, My Lil Baby Girl" },
  { type: "quote", text: "Happy New Year 2027, My Princess!" },
  { type: "divider" },
  { type: "header", text: "THANK YOU 2026 • WELCOME 2027" }
];

function initVideoEngine() {
  loadMediaCatalog();
  renderVideoFrame(0);
}

function loadMediaCatalog() {
  if (window.DEFAULT_MEDIA_LIST && Array.isArray(window.DEFAULT_MEDIA_LIST)) {
    window.DEFAULT_MEDIA_LIST.forEach(item => addMediaItem(item, false));
    updateMediaUI();
    return;
  }

  fetch("media_list.json")
    .then(res => res.json())
    .then(data => {
      data.forEach(item => addMediaItem(item, false));
      updateMediaUI();
    })
    .catch(err => console.warn("Fallback media loading", err));
}

function addMediaItem(item, prepend = false) {
  const exists = mediaList.some(m => m.name === item.name);
  if (exists) return;

  if (prepend) mediaList.unshift(item);
  else mediaList.push(item);

  if (item.type === "image") {
    const img = new Image();
    img.src = item.src;
    img.onload = () => {
      if (!isPlaying && bgMusic.currentTime >= TIMING.MONTAGE_START && bgMusic.currentTime < TIMING.MONTAGE_END) {
        renderVideoFrame(bgMusic.currentTime);
      }
    };
    loadedMediaCache.set(item.id, img);
  } else if (item.type === "video") {
    const vid = document.createElement("video");
    vid.src = item.src;
    vid.preload = "auto";
    vid.muted = true;
    vid.loop = true;
    vid.playsInline = true;
    vid.onloadedmetadata = () => {
      if (!isPlaying && bgMusic.currentTime >= TIMING.MONTAGE_START && bgMusic.currentTime < TIMING.MONTAGE_END) {
        renderVideoFrame(bgMusic.currentTime);
      }
    };
    loadedMediaCache.set(item.id, vid);
  }
}

function updateMediaUI() {
  const listEl = document.getElementById("mediaList");
  const countBadge = document.getElementById("mediaCountBadge");
  if (countBadge) countBadge.textContent = `${mediaList.length} items`;
  if (!listEl) return;

  listEl.innerHTML = "";
  mediaList.forEach((item, idx) => {
    const thumb = document.createElement("div");
    thumb.className = "media-thumb";
    thumb.title = `#${idx + 1}: ${item.name}`;

    if (item.type === "image") {
      const img = document.createElement("img");
      img.src = item.src;
      thumb.appendChild(img);
    } else {
      const vid = document.createElement("video");
      vid.src = item.src;
      vid.muted = true;
      vid.preload = "metadata";
      vid.playsInline = true;
      thumb.appendChild(vid);
    }

    const tag = document.createElement("span");
    tag.className = "tag";
    tag.textContent = item.type === "video" ? `VID #${idx + 1}` : `#${idx + 1}`;
    thumb.appendChild(tag);
    listEl.appendChild(thumb);
  });
}

function renderVideoFrame(t) {
  const w = canvas.width;
  const h = canvas.height;
  ctx.imageSmoothingEnabled = true;
  ctx.imageSmoothingQuality = "high";

  if (t < TIMING.INTRO_END) { drawCustomOpener(t, w, h); return; }
  if (t < TIMING.MONTAGE_START) { drawBeatDropTransition(t, w, h); return; }
  if (t < TIMING.MONTAGE_END) { drawMontageScene(t, w, h); return; }
  drawGrandFinale(t, w, h);
}

let lastFireworkSec = -1;
function drawCustomOpener(t, w, h) {
  const grad = ctx.createRadialGradient(w / 2, h / 2, 80, w / 2, h / 2, w * 0.7);
  grad.addColorStop(0, "#18122b");
  grad.addColorStop(0.5, "#0d0a1a");
  grad.addColorStop(1, "#05040a");
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, w, h);

  updateAndDrawVideoParticles(ctx, w, h);

  const sec = Math.floor(t);
  if (sec !== lastFireworkSec) {
    lastFireworkSec = sec;
    triggerFirework(w * 0.25 + Math.random() * w * 0.5, h * 0.25 + Math.random() * h * 0.35, sec % 2 === 0 ? "#ffd700" : "#f4acb7");
  }
  updateAndDrawFireworks(ctx);

  let currentYear = "2024";
  let yearProgress = 0;
  if (t < 1.15) { currentYear = "2024"; yearProgress = t / 1.15; }
  else if (t < 2.3) { currentYear = "2025"; yearProgress = (t - 1.15) / 1.15; }
  else if (t < 3.45) { currentYear = "2026"; yearProgress = (t - 2.3) / 1.15; }
  else { currentYear = "2027"; yearProgress = (t - 3.45) / 1.15; }

  ctx.save();
  ctx.translate(w / 2, h / 2 - 30);

  const ringRadius = 140;
  ctx.strokeStyle = "rgba(244, 172, 183, 0.3)";
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.arc(0, 0, ringRadius, 0, Math.PI * 2);
  ctx.stroke();

  const angle = yearProgress * Math.PI * 2;
  ctx.strokeStyle = "#ffd700";
  ctx.lineWidth = 6;
  ctx.shadowColor = "#ffd700";
  ctx.shadowBlur = 20;
  ctx.beginPath();
  ctx.arc(0, 0, ringRadius, -Math.PI / 2, -Math.PI / 2 + angle);
  ctx.stroke();

  const scale = 1.0 + Math.sin(yearProgress * Math.PI) * 0.08;
  ctx.scale(scale, scale);

  ctx.fillStyle = "#ffffff";
  ctx.font = "900 88px 'Cinzel', serif";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.shadowColor = "rgba(255, 215, 0, 0.9)";
  ctx.shadowBlur = 25;
  ctx.fillText(currentYear, 0, 0);
  ctx.restore();

  ctx.save();
  ctx.textAlign = "center";
  ctx.fillStyle = "#f4acb7";
  ctx.font = "700 24px 'Montserrat', sans-serif";
  ctx.letterSpacing = "8px";
  ctx.shadowColor = "rgba(244, 172, 183, 0.7)";
  ctx.shadowBlur = 12;
  ctx.fillText("✨ FOR MY LIL BABY GIRL & PRINCESS ✨", w / 2, h / 2 + 160);

  ctx.fillStyle = "#c5c2d9";
  ctx.font = "400 18px 'Montserrat', sans-serif";
  ctx.letterSpacing = "4px";
  ctx.shadowBlur = 0;
  ctx.fillText("TOGETHER UNTIL OUR LAST BREATH", w / 2, h / 2 + 205);
  ctx.restore();
}

function updateAndDrawVideoParticles(ctx, w, h) {
  for (const p of videoParticles) {
    p.y += p.speedY;
    p.x += p.speedX;
    p.alpha += Math.sin(Date.now() * p.pulseSpeed) * 0.01;
    if (p.y < 0) { p.y = h; p.x = Math.random() * w; }

    ctx.save();
    ctx.globalAlpha = Math.max(0.1, Math.min(1, p.alpha));
    ctx.fillStyle = p.color;
    ctx.shadowColor = p.color;
    ctx.shadowBlur = 10;
    ctx.beginPath();
    ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }
}

function updateAndDrawFireworks(ctx) {
  for (let i = fireworkSparks.length - 1; i >= 0; i--) {
    const s = fireworkSparks[i];
    s.x += s.vx;
    s.y += s.vy;
    s.vy += 0.08;
    s.alpha -= s.decay;

    if (s.alpha <= 0) { fireworkSparks.splice(i, 1); continue; }

    ctx.save();
    ctx.globalAlpha = s.alpha;
    ctx.fillStyle = s.color;
    ctx.shadowColor = s.color;
    ctx.shadowBlur = 12;
    ctx.beginPath();
    ctx.arc(s.x, s.y, s.size, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }
}

function drawBeatDropTransition(t, w, h) {
  ctx.fillStyle = "#f8f5ee";
  ctx.fillRect(0, 0, w, h);
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";

  if (t < TIMING.TRANSITION_BEAT) {
    ctx.save();
    ctx.fillStyle = "#161324";
    ctx.font = "900 82px 'Impact', 'Arial Black', sans-serif";
    ctx.letterSpacing = "10px";
    ctx.fillText("GOODBYE", w / 2, h / 2 - 50);

    ctx.font = "900 120px 'Impact', 'Arial Black', sans-serif";
    ctx.letterSpacing = "6px";
    ctx.fillStyle = "#2d2546";
    ctx.fillText(config.fromYear, w / 2, h / 2 + 75);

    ctx.fillStyle = "#d4af37";
    ctx.fillRect(w / 2 - 120, h / 2 + 160, 240, 4);
    ctx.restore();
  } else {
    const progress = (t - TIMING.TRANSITION_BEAT) / (TIMING.MONTAGE_START - TIMING.TRANSITION_BEAT);
    const pulse = Math.max(0, 0.15 * (1 - progress * 2.5));

    ctx.save();
    ctx.translate(w / 2, h / 2);
    ctx.scale(1.0 + pulse, 1.0 + pulse);

    ctx.fillStyle = "#120e20";
    ctx.font = "900 86px 'Impact', 'Arial Black', sans-serif";
    ctx.letterSpacing = "12px";
    ctx.fillText("WELCOME", 0, -50);

    ctx.font = "900 130px 'Impact', 'Arial Black', sans-serif";
    ctx.letterSpacing = "8px";
    ctx.fillStyle = "#c59b27";
    ctx.shadowColor = "rgba(197, 155, 39, 0.4)";
    ctx.shadowBlur = 30;
    ctx.fillText(config.toYear, 0, 75);
    ctx.restore();
  }
}

function drawMontageScene(t, w, h) {
  ctx.fillStyle = "#07080e";
  ctx.fillRect(0, 0, w, h);

  ctx.save();
  ctx.textAlign = "center";
  ctx.fillStyle = "#ffd700";
  ctx.font = "900 48px 'Cinzel', serif";
  ctx.letterSpacing = "14px";
  ctx.shadowColor = "rgba(255, 215, 0, 0.5)";
  ctx.shadowBlur = 15;
  ctx.fillText("THE END", 630, 85);

  ctx.font = "900 36px 'Montserrat', sans-serif";
  ctx.letterSpacing = "8px";
  ctx.fillStyle = "#f4acb7";
  ctx.shadowBlur = 10;
  ctx.fillText(`MOMENTS OF ${config.fromYear}`, 630, h - 45);
  ctx.restore();

  const frameX = 110;
  const frameY = 135;
  const frameW = 1040;
  const frameH = 800;

  ctx.save();
  ctx.strokeStyle = "rgba(255, 215, 0, 0.4)";
  ctx.lineWidth = 3;
  ctx.strokeRect(frameX - 2, frameY - 2, frameW + 4, frameH + 4);
  ctx.restore();

  ctx.fillStyle = "#0c0d16";
  ctx.fillRect(frameX, frameY, frameW, frameH);

  if (mediaList.length > 0) {
    const elapsed = t - TIMING.MONTAGE_START;
    const totalMontageDuration = TIMING.MONTAGE_END - TIMING.MONTAGE_START;
    const interval = totalMontageDuration / mediaList.length;

    const mediaIndex = Math.min(mediaList.length - 1, Math.max(0, Math.floor(elapsed / interval) % mediaList.length));
    const currentItem = mediaList[mediaIndex];
    const cachedAsset = loadedMediaCache.get(currentItem.id);

    loadedMediaCache.forEach((asset, id) => {
      if (asset instanceof HTMLVideoElement && id !== currentItem.id && !asset.paused) {
        asset.pause();
      }
    });

    if (cachedAsset instanceof HTMLVideoElement && isPlaying && cachedAsset.paused) {
      cachedAsset.play().catch(() => {});
    }

    if (cachedAsset) {
      ctx.save();
      ctx.beginPath();
      ctx.rect(frameX, frameY, frameW, frameH);
      ctx.clip();

      const subT = (elapsed % interval) / interval;
      const zoom = 1.0 + subT * 0.035;
      drawCrispStudioMedia(ctx, cachedAsset, frameX, frameY, frameW, frameH, zoom);
      ctx.restore();
    }
  }

  drawScrollingCredits(ctx, t, 1220, frameY - 15, 600, frameH + 40);
}

function drawCrispStudioMedia(ctx, asset, x, y, w, h, zoom = 1.0) {
  const iw = asset.naturalWidth || asset.videoWidth || asset.width || 0;
  const ih = asset.naturalHeight || asset.videoHeight || asset.height || 0;
  if (!iw || !ih) return;

  ctx.save();
  try {
    ctx.filter = "blur(24px) brightness(0.65)";
    const bgScale = Math.max(w / iw, h / ih) * 1.05;
    const bgW = iw * bgScale;
    const bgH = ih * bgScale;
    const bgX = x + (w - bgW) / 2;
    const bgY = y + (h - bgH) / 2;
    ctx.drawImage(asset, bgX, bgY, bgW, bgH);
  } catch (e) {
    ctx.globalAlpha = 0.35;
    ctx.drawImage(asset, x, y, w, h);
  } finally {
    ctx.restore();
  }

  ctx.fillStyle = "rgba(6, 6, 14, 0.35)";
  ctx.fillRect(x, y, w, h);

  const targetRatio = w / h;
  const imgRatio = iw / ih;

  let dw, dh;
  if (imgRatio > targetRatio) {
    dw = w * 0.92 * zoom;
    dh = dw / imgRatio;
  } else {
    dh = h * 0.92 * zoom;
    dw = dh * imgRatio;
  }

  const dx = x + (w - dw) / 2;
  const dy = y + (h - dh) / 2;

  ctx.save();
  ctx.shadowColor = "rgba(0, 0, 0, 0.75)";
  ctx.shadowBlur = 30;
  ctx.shadowOffsetY = 10;
  ctx.drawImage(asset, dx, dy, dw, dh);
  ctx.restore();

  ctx.save();
  ctx.strokeStyle = "rgba(255, 215, 0, 0.35)";
  ctx.lineWidth = 2;
  ctx.strokeRect(dx, dy, dw, dh);
  ctx.restore();
}

function drawScrollingCredits(ctx, t, x, y, w, h) {
  ctx.save();
  ctx.beginPath();
  ctx.rect(x, y, w, h);
  ctx.clip();

  const elapsed = t - TIMING.MONTAGE_START;
  const totalDuration = TIMING.MONTAGE_END - TIMING.MONTAGE_START;
  const progress = elapsed / totalDuration;

  let totalContentHeight = 0;
  creditsLines.forEach(line => {
    if (line.type === "header") totalContentHeight += 60;
    else if (line.type === "divider") totalContentHeight += 35;
    else if (line.type === "gap") totalContentHeight += 25;
    else totalContentHeight += 38;
  });

  const scrollOffset = progress * (totalContentHeight + h * 0.4);
  let currentY = y + h * 0.8 - scrollOffset;

  ctx.textAlign = "left";

  creditsLines.forEach(line => {
    if (currentY > y - 40 && currentY < y + h + 40) {
      if (line.type === "header") {
        ctx.fillStyle = "#ffd700";
        ctx.font = "800 24px 'Cinzel', serif";
        ctx.letterSpacing = "6px";
        ctx.shadowColor = "rgba(255, 215, 0, 0.4)";
        ctx.shadowBlur = 10;
        ctx.fillText(line.text.toUpperCase(), x, currentY);
        currentY += 45;
      } else if (line.type === "tagline") {
        ctx.fillStyle = "#f4acb7";
        ctx.font = "italic 400 18px 'Montserrat', sans-serif";
        ctx.letterSpacing = "2px";
        ctx.shadowBlur = 0;
        ctx.fillText(line.text, x, currentY);
        currentY += 35;
      } else if (line.type === "divider") {
        ctx.strokeStyle = "rgba(255, 215, 0, 0.35)";
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(x, currentY);
        ctx.lineTo(x + w * 0.85, currentY);
        ctx.stroke();
        currentY += 28;
      } else if (line.type === "role") {
        ctx.fillStyle = "#e5b026";
        ctx.font = "700 16px 'Montserrat', sans-serif";
        ctx.letterSpacing = "2px";
        ctx.fillText(line.text, x, currentY);
        currentY += 26;
      } else if (line.type === "name" || line.type === "quote") {
        ctx.fillStyle = "#ffffff";
        ctx.font = "400 19px sans-serif";
        const val = typeof line.text === "function" ? line.text() : line.text;
        ctx.fillText(val, x + 8, currentY);
        currentY += 34;
      } else if (line.type === "gap") {
        currentY += 18;
      }
    } else {
      if (line.type === "header") currentY += 45;
      else if (line.type === "divider") currentY += 28;
      else if (line.type === "role") currentY += 26;
      else if (line.type === "gap") currentY += 18;
      else currentY += 34;
    }
  });

  ctx.restore();
}

function drawGrandFinale(t, w, h) {
  ctx.fillStyle = "#05040a";
  ctx.fillRect(0, 0, w, h);

  if (Math.random() < 0.2) {
    triggerFirework(Math.random() * w, Math.random() * h * 0.6, Math.random() > 0.5 ? "#ffd700" : "#f4acb7");
  }
  updateAndDrawFireworks(ctx);
  updateAndDrawVideoParticles(ctx, w, h);

  const elapsed = t - TIMING.MONTAGE_END;
  const fade = Math.min(1, elapsed * 1.8);

  ctx.save();
  ctx.globalAlpha = fade;
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";

  ctx.fillStyle = "#ffd700";
  ctx.font = "900 84px 'Cinzel', serif";
  ctx.letterSpacing = "12px";
  ctx.shadowColor = "rgba(255, 215, 0, 0.8)";
  ctx.shadowBlur = 35;
  ctx.fillText(`WELCOME ${config.toYear}`, w / 2, h / 2 - 40);

  ctx.fillStyle = "#ffffff";
  ctx.font = "500 28px 'Montserrat', sans-serif";
  ctx.letterSpacing = "4px";
  ctx.shadowBlur = 10;
  ctx.fillText("I love you so much, My Lil Baby Girl ✨", w / 2, h / 2 + 55);
  ctx.restore();
}

function loop() {
  if (!isPlaying) return;
  const t = bgMusic.currentTime;
  renderVideoFrame(t);

  const timeline = document.getElementById("timeline");
  const timeDisplay = document.getElementById("timeDisplay");
  if (timeline && bgMusic.duration) {
    timeline.value = (t / bgMusic.duration) * 100;
  }
  if (timeDisplay) {
    timeDisplay.textContent = `${formatTime(t)} / ${formatTime(bgMusic.duration || 35)}`;
  }

  if (bgMusic.ended || t >= TIMING.OUTRO_END) {
    pauseVideo();
    if (isRecording) stopRecording();
    return;
  }
  animFrameId = requestAnimationFrame(loop);
}

function playVideo() {
  bgMusic.volume = config.musicVolume;
  bgMusic.play().then(() => {
    isPlaying = true;
    document.getElementById("playBtn").innerHTML = "⏸ Pause";
    document.getElementById("startOverlay").classList.add("hidden");
    animFrameId = requestAnimationFrame(loop);
  }).catch(err => {
    console.error("Audio error:", err);
    alert("Please click anywhere on the page to allow audio playback!");
  });
}

function pauseVideo() {
  bgMusic.pause();
  isPlaying = false;
  document.getElementById("playBtn").innerHTML = "▶ Play";
  loadedMediaCache.forEach(asset => {
    if (asset instanceof HTMLVideoElement && !asset.paused) asset.pause();
  });
  if (animFrameId) cancelAnimationFrame(animFrameId);
}

function restartVideo() {
  bgMusic.currentTime = 0;
  loadedMediaCache.forEach(asset => {
    if (asset instanceof HTMLVideoElement) {
      asset.pause();
      asset.currentTime = 0;
    }
  });
  renderVideoFrame(0);
  if (isPlaying) bgMusic.play();
}

function formatTime(s) {
  if (!s || isNaN(s)) return "00:00";
  const m = Math.floor(s / 60);
  const sec = Math.floor(s % 60);
  return `${m.toString().padStart(2, "0")}:${sec.toString().padStart(2, "0")}`;
}

function startRecording() {
  isRecording = true;
  recordedChunks = [];

  const recordBtn = document.getElementById("recordBtn");
  recordBtn.textContent = "⏺ Recording HD Video...";
  recordBtn.classList.add("recording");

  const canvasStream = canvas.captureStream(30);
  let audioStream = null;
  if (bgMusic.captureStream) audioStream = bgMusic.captureStream();
  else if (bgMusic.mozCaptureStream) audioStream = bgMusic.mozCaptureStream();

  const tracks = [...canvasStream.getVideoTracks()];
  if (audioStream && audioStream.getAudioTracks().length > 0) {
    tracks.push(...audioStream.getAudioTracks());
  }

  const combinedStream = new MediaStream(tracks);
  let options = {};
  if (MediaRecorder.isTypeSupported("video/webm;codecs=vp9,opus")) {
    options = { mimeType: "video/webm;codecs=vp9,opus" };
  } else if (MediaRecorder.isTypeSupported("video/webm")) {
    options = { mimeType: "video/webm" };
  }

  mediaRecorder = new MediaRecorder(combinedStream, options);
  mediaRecorder.ondataavailable = e => {
    if (e.data.size > 0) recordedChunks.push(e.data);
  };

  mediaRecorder.onstop = () => {
    const blob = new Blob(recordedChunks, { type: "video/webm" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `New_Year_Surprise_Princess_2027.webm`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);

    recordBtn.textContent = "🎬 Export HD Video";
    recordBtn.classList.remove("recording");
    isRecording = false;
    alert("🎉 Your Princess Master HD Video has been downloaded!");
  };

  bgMusic.currentTime = 0;
  mediaRecorder.start(100);
  playVideo();
}

function stopRecording() {
  if (mediaRecorder && mediaRecorder.state !== "inactive") {
    mediaRecorder.stop();
  }
}

function setupCinemaControls() {
  const playBtn = document.getElementById("playBtn");
  const restartBtn = document.getElementById("restartBtn");
  const recordBtn = document.getElementById("recordBtn");
  const timeline = document.getElementById("timeline");
  const startOverlay = document.getElementById("startOverlay");
  const volumeSlider = document.getElementById("volumeSlider");
  const dropzone = document.getElementById("dropzone");
  const fileInput = document.getElementById("fileInput");

  if (playBtn) playBtn.addEventListener("click", () => isPlaying ? pauseVideo() : playVideo());
  if (restartBtn) restartBtn.addEventListener("click", restartVideo);
  if (startOverlay) startOverlay.addEventListener("click", playVideo);

  if (recordBtn) {
    recordBtn.addEventListener("click", () => {
      if (isRecording) stopRecording();
      else startRecording();
    });
  }

  if (timeline) {
    timeline.addEventListener("input", e => {
      const target = (e.target.value / 100) * (bgMusic.duration || 35);
      bgMusic.currentTime = target;
      renderVideoFrame(target);
    });
  }

  if (volumeSlider) {
    volumeSlider.addEventListener("input", e => {
      config.musicVolume = parseFloat(e.target.value);
      bgMusic.volume = config.musicVolume;
    });
  }

  if (dropzone && fileInput) {
    dropzone.addEventListener("click", () => fileInput.click());
    fileInput.addEventListener("change", e => handleUserFiles(e.target.files));
    dropzone.addEventListener("dragover", e => { e.preventDefault(); });
    dropzone.addEventListener("drop", e => {
      e.preventDefault();
      handleUserFiles(e.dataTransfer.files);
    });
  }
}

function handleUserFiles(files) {
  for (const file of files) {
    const isImage = file.type.startsWith("image/");
    const isVideo = file.type.startsWith("video/");
    if (!isImage && !isVideo) continue;

    const url = URL.createObjectURL(file);
    addMediaItem({
      id: Date.now() + Math.random(),
      type: isImage ? "image" : "video",
      src: url,
      name: file.name
    }, false);
  }
  updateMediaUI();
  renderVideoFrame(bgMusic.currentTime || 7.0);
}

// --------------------------------------------------------------------------
// 8. WAX-SEALED ETERNAL PROMISE FINALE
// --------------------------------------------------------------------------
function openEternalPromise(event) {
  const sealWrap = document.getElementById("promiseSealedView");
  const letter = document.getElementById("promiseOpenView");
  if (!sealWrap || !letter) return;

  sealWrap.classList.add("hidden");
  letter.classList.remove("hidden");

  if (event) {
    addSparkles(event.clientX, event.clientY, 45, true);
  }
  launchSkyFirework(bgW * 0.25, bgH * 0.25);
  launchSkyFirework(bgW * 0.75, bgH * 0.25);
}

function acceptEternalPromise(event) {
  const btn = document.getElementById("acceptPromiseBtn");
  const confirmMsg = document.getElementById("promiseAcceptedMsg");
  if (btn) {
    btn.textContent = "💍 Sealed Forever & Always 💖";
    btn.disabled = true;
  }
  if (confirmMsg) {
    confirmMsg.classList.remove("hidden");
  }

  if (event) addSparkles(event.clientX, event.clientY, 60, true);
  for (let i = 0; i < 4; i++) {
    setTimeout(() => {
      launchSkyFirework(bgW * (0.2 + Math.random() * 0.6), bgH * (0.2 + Math.random() * 0.35));
    }, i * 250);
  }
}

// --------------------------------------------------------------------------
// INITIALIZATION
// --------------------------------------------------------------------------
window.addEventListener("DOMContentLoaded", () => {
  showChapter(0);
  selectStar(0);
  setupCinemaControls();
  initVideoEngine();
});
