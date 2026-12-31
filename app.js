/* =========================================================================
   NEW YEAR SURPRISE 2026 ➔ 2027: CINEMATIC MASTERPIECE STUDIO
   High Definition (1920x1080), Guaranteed Audio Engine, 28 Media Items
   ========================================================================= */

const canvas = document.getElementById("videoCanvas");
const ctx = canvas.getContext("2d", { alpha: false });
const bgMusic = document.getElementById("bgMusic");

// Set high-res canvas (Full HD 1080p)
canvas.width = 1920;
canvas.height = 1080;

// State Management
let mediaList = [];
let loadedMediaCache = new Map(); // id -> Image or Video element
let isPlaying = false;
let isRecording = false;
let mediaRecorder = null;
let recordedChunks = [];
let animFrameId = null;

// Exact Audio Timeline (Synced to the reference track: 34.8 seconds total)
const TIMING = {
  INTRO_END: 4.6,       // Custom golden countdown & stardust opener
  TRANSITION_BEAT: 5.7, // "GOODBYE 2026"
  MONTAGE_START: 6.8,   // Beat Drop: "WELCOME 2027" -> Montage starts
  MONTAGE_END: 30.8,    // Montage ends
  OUTRO_END: 34.8       // Grand fireworks finale
};

// Configurable Settings
const config = {
  fromYear: "2026",
  toYear: "2027",
  protagonist: "You — brave and resilient",
  switchInterval: "auto", // "auto" splits the 24s montage evenly across all items
  musicVolume: 1.0
};

// Floating Stardust Particles for Opener & Finale
const particles = [];
for (let i = 0; i < 140; i++) {
  particles.push({
    x: Math.random() * 1920,
    y: Math.random() * 1080,
    size: Math.random() * 3 + 1,
    speedX: (Math.random() - 0.5) * 0.8,
    speedY: -(Math.random() * 1.2 + 0.3),
    alpha: Math.random() * 0.7 + 0.3,
    pulseSpeed: Math.random() * 0.04 + 0.02,
    color: Math.random() > 0.3 ? "#f5c518" : "#ffffff"
  });
}

// Firework Burst Sparks
const fireworkSparks = [];
function triggerFirework(x, y, color = "#ffd700") {
  for (let i = 0; i < 45; i++) {
    const angle = (Math.PI * 2 * i) / 45;
    const speed = Math.random() * 7 + 2;
    fireworkSparks.push({
      x: x,
      y: y,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed,
      alpha: 1.0,
      size: Math.random() * 3.5 + 1.5,
      color: color,
      decay: Math.random() * 0.025 + 0.015
    });
  }
}

// Hollywood End Credits Text
const creditsLines = [
  { type: "header", text: "THE FINAL CUT" },
  { type: "tagline", text: "An Unforgettable Journey" },
  { type: "divider" },
  { type: "role", text: "PROTAGONIST" },
  { type: "name", text: () => config.protagonist },
  { type: "gap" },
  { type: "role", text: "CREATIVE DIRECTOR" },
  { type: "name", text: "Your Own Life" },
  { type: "gap" },
  { type: "role", text: "SCREENPLAY" },
  { type: "name", text: "Every lesson, laugh, and challenge that shaped you" },
  { type: "gap" },
  { type: "role", text: "CINEMATOGRAPHY" },
  { type: "name", text: "365 Days of Unfiltered Moments" },
  { type: "gap" },
  { type: "role", text: "EDITING & RESILIENCE" },
  { type: "name", text: "The strength to grow through it all" },
  { type: "gap" },
  { type: "role", text: "SPECIAL EFFECTS" },
  { type: "name", text: "Unexpected surprises that turned into memories" },
  { type: "gap" },
  { type: "role", text: "NEXT CHAPTER: 2027" },
  { type: "name", text: '"Surprise me with all the good things."' },
  { type: "gap" },
  { type: "role", text: "MAIN CHARACTER" },
  { type: "name", text: "Stronger, wiser, and much happier" },
  { type: "divider" },
  { type: "header", text: "END CREDITS" },
  { type: "quote", text: "Protagonist of my own story" },
  { type: "quote", text: "My inner peace is my greatest reward" },
  { type: "quote", text: "Closing chapters with gratitude" },
  { type: "quote", text: "Welcoming 2027 with faith and joy" },
  { type: "quote", text: "Ready to shine brighter than ever" },
  { type: "quote", text: "The best is yet to come!" },
  { type: "divider" },
  { type: "header", text: "THANK YOU 2026 • WELCOME 2027" }
];

// -------------------------------------------------------------
// Initialization
// -------------------------------------------------------------
function init() {
  setupEventListeners();
  loadMediaCatalog();
  renderFrame(0);
}

// Load media list from window.DEFAULT_MEDIA_LIST (via media_list.js) or media_list.json
function loadMediaCatalog() {
  if (window.DEFAULT_MEDIA_LIST && Array.isArray(window.DEFAULT_MEDIA_LIST) && window.DEFAULT_MEDIA_LIST.length > 0) {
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
    .catch(err => {
      console.warn("Using fallback images", err);
    });
}

// Add an item into playlist and preload safely (NO crossOrigin="anonymous" on local files!)
function addMediaItem(item, prepend = false) {
  const exists = mediaList.some(m => m.name === item.name);
  if (exists) return;

  if (prepend) mediaList.unshift(item);
  else mediaList.push(item);

  if (item.type === "image") {
    const img = new Image();
    // Do NOT set crossOrigin on local relative files - it triggers CORS blocks on file:// protocol!
    img.src = item.src;
    img.onload = () => {
      if (!isPlaying && bgMusic.currentTime >= TIMING.MONTAGE_START && bgMusic.currentTime < TIMING.MONTAGE_END) {
        renderFrame(bgMusic.currentTime);
      }
    };
    loadedMediaCache.set(item.id, img);
  } else if (item.type === "video") {
    const vid = document.createElement("video");
    // Do NOT set crossOrigin on local relative files!
    vid.src = item.src;
    vid.preload = "auto";
    vid.muted = true;
    vid.loop = true;
    vid.playsInline = true;
    vid.onloadedmetadata = () => {
      if (!isPlaying && bgMusic.currentTime >= TIMING.MONTAGE_START && bgMusic.currentTime < TIMING.MONTAGE_END) {
        renderFrame(bgMusic.currentTime);
      }
    };
    loadedMediaCache.set(item.id, vid);
  }
}

function updateMediaUI() {
  const listEl = document.getElementById("mediaList");
  const countBadge = document.getElementById("mediaCountBadge");
  if (countBadge) countBadge.textContent = `${mediaList.length} items (${mediaList.filter(m => m.type === 'image').length} photos, ${mediaList.filter(m => m.type === 'video').length} videos)`;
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

// -------------------------------------------------------------
// High-Fidelity Canvas Rendering Loop (1920x1080)
// -------------------------------------------------------------
function renderFrame(t) {
  const w = canvas.width;
  const h = canvas.height;

  ctx.imageSmoothingEnabled = true;
  ctx.imageSmoothingQuality = "high";

  // Phase 1: Custom Golden Stardust Opener (0s to 4.6s)
  if (t < TIMING.INTRO_END) {
    drawCustomOpener(t, w, h);
    return;
  }

  // Phase 2: Minimalist Luxury Beat-Drop (4.6s to 6.8s)
  if (t < TIMING.MONTAGE_START) {
    drawBeatDropTransition(t, w, h);
    return;
  }

  // Phase 3: The Main Montage & Hollywood End Credits (6.8s to 30.8s)
  if (t < TIMING.MONTAGE_END) {
    drawMontageScene(t, w, h);
    return;
  }

  // Phase 4: Grand Finale Outro (30.8s to 35s)
  drawGrandFinale(t, w, h);
}

// -------------------------------------------------------------
// Phase 1: CUSTOM OPAL & GOLD STARDUST OPENER (0s - 4.6s)
// -------------------------------------------------------------
let lastFireworkSec = -1;

function drawCustomOpener(t, w, h) {
  const grad = ctx.createRadialGradient(w / 2, h / 2, 80, w / 2, h / 2, w * 0.7);
  grad.addColorStop(0, "#0e1329");
  grad.addColorStop(0.5, "#080b18");
  grad.addColorStop(1, "#030408");
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, w, h);

  updateAndDrawParticles(ctx, w, h);

  const sec = Math.floor(t);
  if (sec !== lastFireworkSec) {
    lastFireworkSec = sec;
    triggerFirework(w * 0.25 + Math.random() * w * 0.5, h * 0.25 + Math.random() * h * 0.35, sec % 2 === 0 ? "#ffd700" : "#ff7b54");
  }
  updateAndDrawFireworks(ctx);

  let currentYear = "2024";
  let yearProgress = 0;

  if (t < 1.15) {
    currentYear = "2024";
    yearProgress = t / 1.15;
  } else if (t < 2.3) {
    currentYear = "2025";
    yearProgress = (t - 1.15) / 1.15;
  } else if (t < 3.45) {
    currentYear = "2026";
    yearProgress = (t - 2.3) / 1.15;
  } else {
    currentYear = "2027";
    yearProgress = (t - 3.45) / 1.15;
  }

  // Countdown Ring
  ctx.save();
  ctx.translate(w / 2, h / 2 - 30);

  const ringRadius = 140;
  ctx.strokeStyle = "rgba(245, 197, 24, 0.25)";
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
  ctx.font = "900 88px 'Cinzel', 'Playfair Display', 'Georgia', serif";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.shadowColor = "rgba(255, 215, 0, 0.9)";
  ctx.shadowBlur = 25;
  ctx.fillText(currentYear, 0, 0);
  ctx.restore();

  // Taglines
  ctx.save();
  ctx.textAlign = "center";
  ctx.fillStyle = "#e5b026";
  ctx.font = "700 24px 'Montserrat', sans-serif";
  ctx.letterSpacing = "10px";
  ctx.shadowColor = "rgba(229, 176, 38, 0.6)";
  ctx.shadowBlur = 12;
  ctx.fillText("✨ A JOURNEY OF MEMORIES & GROWTH ✨", w / 2, h / 2 + 160);

  ctx.fillStyle = "#8b9bb4";
  ctx.font = "400 18px 'Montserrat', sans-serif";
  ctx.letterSpacing = "4px";
  ctx.shadowBlur = 0;
  ctx.fillText("EVERY SECOND COUNTS", w / 2, h / 2 + 205);
  ctx.restore();
}

function updateAndDrawParticles(ctx, w, h) {
  for (const p of particles) {
    p.y += p.speedY;
    p.x += p.speedX;
    p.alpha += Math.sin(Date.now() * p.pulseSpeed) * 0.01;

    if (p.y < 0) {
      p.y = h;
      p.x = Math.random() * w;
    }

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

    if (s.alpha <= 0) {
      fireworkSparks.splice(i, 1);
      continue;
    }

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

// -------------------------------------------------------------
// Phase 2: LUXURY MINIMALIST BEAT-DROP (4.6s - 6.8s)
// -------------------------------------------------------------
function drawBeatDropTransition(t, w, h) {
  ctx.fillStyle = "#f6f4ee";
  ctx.fillRect(0, 0, w, h);

  ctx.textAlign = "center";
  ctx.textBaseline = "middle";

  if (t < TIMING.TRANSITION_BEAT) {
    ctx.save();
    ctx.fillStyle = "#111116";
    ctx.font = "900 82px 'Impact', 'Arial Black', sans-serif";
    ctx.letterSpacing = "10px";
    ctx.fillText("GOODBYE", w / 2, h / 2 - 50);

    ctx.font = "900 120px 'Impact', 'Arial Black', sans-serif";
    ctx.letterSpacing = "6px";
    ctx.fillStyle = "#222228";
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

    ctx.fillStyle = "#0c0d12";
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

// -------------------------------------------------------------
// Phase 3: THE MAIN MONTAGE (6.8s - 30.8s)
// -------------------------------------------------------------
function drawMontageScene(t, w, h) {
  ctx.fillStyle = "#07080c";
  ctx.fillRect(0, 0, w, h);

  // Header: THE END
  ctx.save();
  ctx.textAlign = "center";
  ctx.fillStyle = "#f3b927";
  ctx.font = "900 48px 'Cinzel', 'Playfair Display', 'Georgia', serif";
  ctx.letterSpacing = "14px";
  ctx.shadowColor = "rgba(243, 185, 39, 0.5)";
  ctx.shadowBlur = 15;
  ctx.fillText("THE END", 630, 85);

  // Footer: MOMENTS OF 2026
  ctx.font = "900 38px 'Montserrat', 'Impact', sans-serif";
  ctx.letterSpacing = "10px";
  ctx.fillStyle = "#e5b026";
  ctx.shadowBlur = 10;
  ctx.fillText(`MOMENTS OF ${config.fromYear}`, 630, h - 45);
  ctx.restore();

  // Media Stage Box (1040x800)
  const frameX = 110;
  const frameY = 135;
  const frameW = 1040;
  const frameH = 800;

  // Golden frame border
  ctx.save();
  ctx.strokeStyle = "rgba(243, 185, 39, 0.45)";
  ctx.lineWidth = 3;
  ctx.strokeRect(frameX - 2, frameY - 2, frameW + 4, frameH + 4);
  ctx.restore();

  ctx.fillStyle = "#0d0f15";
  ctx.fillRect(frameX, frameY, frameW, frameH);

  // Media Switching Logic across all items in mediaList
  if (mediaList.length > 0) {
    const elapsed = t - TIMING.MONTAGE_START;
    const totalMontageDuration = TIMING.MONTAGE_END - TIMING.MONTAGE_START;

    let interval = 0.85;
    if (config.switchInterval === "auto") {
      interval = totalMontageDuration / mediaList.length;
    } else {
      interval = Math.max(0.2, parseFloat(config.switchInterval) || 0.85);
    }

    const mediaIndex = Math.min(mediaList.length - 1, Math.max(0, Math.floor(elapsed / interval) % mediaList.length));
    const currentItem = mediaList[mediaIndex];
    const cachedAsset = loadedMediaCache.get(currentItem.id);

    // Video Lifecycle Management
    loadedMediaCache.forEach((asset, id) => {
      if (asset instanceof HTMLVideoElement && id !== currentItem.id && !asset.paused) {
        asset.pause();
      }
    });

    if (cachedAsset instanceof HTMLVideoElement) {
      if (isPlaying && cachedAsset.paused) {
        cachedAsset.play().catch(() => {});
      }
    }

    if (cachedAsset) {
      ctx.save();
      ctx.beginPath();
      ctx.rect(frameX, frameY, frameW, frameH);
      ctx.clip();

      const subT = (elapsed % interval) / interval;
      const zoom = 1.0 + subT * 0.035;

      drawCrispStudioMedia(ctx, cachedAsset, frameX, frameY, frameW, frameH, zoom, currentItem, mediaIndex, mediaList.length);
      ctx.restore();
    }
  }

  // Draw Scrolling End Credits
  drawScrollingCredits(ctx, t, 1220, frameY - 15, 600, frameH + 40);
}

// Dual-layer Studio Renderer with active metadata badge
function drawCrispStudioMedia(ctx, asset, x, y, w, h, zoom = 1.0, item = null, index = 0, total = 0) {
  const iw = asset.naturalWidth || asset.videoWidth || asset.width || 0;
  const ih = asset.naturalHeight || asset.videoHeight || asset.height || 0;

  if (!iw || !ih) {
    ctx.fillStyle = "#12151e";
    ctx.fillRect(x, y, w, h);
    ctx.fillStyle = "#ffd700";
    ctx.font = "600 24px 'Montserrat', sans-serif";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText(`Loading Memory #${index + 1}...`, x + w / 2, y + h / 2);
    return;
  }

  // 1. Ambient Background Glow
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

  // Grounding overlay
  ctx.fillStyle = "rgba(5, 7, 12, 0.35)";
  ctx.fillRect(x, y, w, h);

  // 2. Foreground Crisp Subject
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

  // Golden border around photo
  ctx.save();
  ctx.strokeStyle = "rgba(255, 215, 0, 0.35)";
  ctx.lineWidth = 2;
  ctx.strokeRect(dx, dy, dw, dh);
  ctx.restore();
}

// Right Column: Rolling Hollywood End Credits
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
        ctx.font = "800 24px 'Cinzel', 'Playfair Display', serif";
        ctx.letterSpacing = "6px";
        ctx.shadowColor = "rgba(255, 215, 0, 0.4)";
        ctx.shadowBlur = 10;
        ctx.fillText(line.text.toUpperCase(), x, currentY);
        currentY += 45;
      } else if (line.type === "tagline") {
        ctx.fillStyle = "#a8b3c6";
        ctx.font = "italic 400 18px 'Montserrat', sans-serif";
        ctx.letterSpacing = "2px";
        ctx.shadowBlur = 0;
        ctx.fillText(line.text, x, currentY);
        currentY += 35;
      } else if (line.type === "divider") {
        ctx.strokeStyle = "rgba(243, 185, 39, 0.35)";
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
        ctx.shadowBlur = 0;
        ctx.fillText(line.text, x, currentY);
        currentY += 26;
      } else if (line.type === "name" || line.type === "quote") {
        ctx.fillStyle = "#eef2f8";
        ctx.font = "400 19px 'Segoe UI', Roboto, sans-serif";
        ctx.letterSpacing = "0.5px";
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

// -------------------------------------------------------------
// Phase 4: GRAND FINALE OUTRO (30.8s - 35s)
// -------------------------------------------------------------
function drawGrandFinale(t, w, h) {
  ctx.fillStyle = "#030408";
  ctx.fillRect(0, 0, w, h);

  if (Math.random() < 0.2) {
    triggerFirework(Math.random() * w, Math.random() * h * 0.6, Math.random() > 0.5 ? "#ffd700" : "#ff5470");
  }
  updateAndDrawFireworks(ctx);
  updateAndDrawParticles(ctx, w, h);

  const elapsed = t - TIMING.MONTAGE_END;
  const fade = Math.min(1, elapsed * 1.8);

  ctx.save();
  ctx.globalAlpha = fade;
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";

  ctx.fillStyle = "#ffd700";
  ctx.font = "900 84px 'Cinzel', 'Playfair Display', serif";
  ctx.letterSpacing = "12px";
  ctx.shadowColor = "rgba(255, 215, 0, 0.8)";
  ctx.shadowBlur = 35;
  ctx.fillText(`WELCOME ${config.toYear}`, w / 2, h / 2 - 40);

  ctx.fillStyle = "#ffffff";
  ctx.font = "500 28px 'Montserrat', sans-serif";
  ctx.letterSpacing = "4px";
  ctx.shadowBlur = 10;
  ctx.fillText("May this chapter be your greatest story yet ✨", w / 2, h / 2 + 55);

  ctx.restore();
}

// -------------------------------------------------------------
// Guaranteed Sound Engine & Playback Loop
// -------------------------------------------------------------
function loop() {
  if (!isPlaying) return;

  const t = bgMusic.currentTime;
  renderFrame(t);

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
    console.error("Audio playback error:", err);
    alert("Please click anywhere on the page to enable sound in your browser!");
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
  renderFrame(0);
  if (isPlaying) bgMusic.play();
}

function formatTime(s) {
  if (!s || isNaN(s)) return "00:00";
  const m = Math.floor(s / 60);
  const sec = Math.floor(s % 60);
  return `${m.toString().padStart(2, "0")}:${sec.toString().padStart(2, "0")}`;
}

// -------------------------------------------------------------
// Recording & Video Export
// -------------------------------------------------------------
function startRecording() {
  isRecording = true;
  recordedChunks = [];

  const recordBtn = document.getElementById("recordBtn");
  recordBtn.textContent = "⏺ Recording HD Video...";
  recordBtn.classList.add("recording");

  const canvasStream = canvas.captureStream(30);

  let audioStream = null;
  if (bgMusic.captureStream) {
    audioStream = bgMusic.captureStream();
  } else if (bgMusic.mozCaptureStream) {
    audioStream = bgMusic.mozCaptureStream();
  }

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
    a.download = `New_Year_Surprise_${config.toYear}_Master.webm`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);

    recordBtn.textContent = "🎬 Export HD Video";
    recordBtn.classList.remove("recording");
    isRecording = false;
    alert("🎉 Your Master HD Video has been recorded and saved!");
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

// -------------------------------------------------------------
// Event Listeners & UI Controls
// -------------------------------------------------------------
function setupEventListeners() {
  const playBtn = document.getElementById("playBtn");
  const restartBtn = document.getElementById("restartBtn");
  const recordBtn = document.getElementById("recordBtn");
  const timeline = document.getElementById("timeline");
  const startOverlay = document.getElementById("startOverlay");
  const volumeSlider = document.getElementById("volumeSlider");
  const protagonistInput = document.getElementById("protagonistInput");
  const speedSelect = document.getElementById("speedSelect");
  const dropzone = document.getElementById("dropzone");
  const fileInput = document.getElementById("fileInput");

  playBtn.addEventListener("click", () => isPlaying ? pauseVideo() : playVideo());
  restartBtn.addEventListener("click", restartVideo);
  startOverlay.addEventListener("click", playVideo);

  recordBtn.addEventListener("click", () => {
    if (isRecording) stopRecording();
    else startRecording();
  });

  timeline.addEventListener("input", e => {
    const target = (e.target.value / 100) * (bgMusic.duration || 35);
    bgMusic.currentTime = target;
    renderFrame(target);
  });

  volumeSlider.addEventListener("input", e => {
    config.musicVolume = parseFloat(e.target.value);
    bgMusic.volume = config.musicVolume;
  });

  protagonistInput.value = config.protagonist;
  protagonistInput.addEventListener("input", e => {
    config.protagonist = e.target.value || "You";
    renderFrame(bgMusic.currentTime);
  });

  speedSelect.addEventListener("change", e => {
    config.switchInterval = e.target.value === "auto" ? "auto" : parseFloat(e.target.value);
  });

  dropzone.addEventListener("click", () => fileInput.click());
  fileInput.addEventListener("change", e => handleUserFiles(e.target.files));
  dropzone.addEventListener("dragover", e => { e.preventDefault(); dropzone.classList.add("dragover"); });
  dropzone.addEventListener("dragleave", () => dropzone.classList.remove("dragover"));
  dropzone.addEventListener("drop", e => {
    e.preventDefault();
    dropzone.classList.remove("dragover");
    handleUserFiles(e.dataTransfer.files);
  });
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
  renderFrame(bgMusic.currentTime || 7.0);
}

window.addEventListener("DOMContentLoaded", init);
