// ==========================================
// 1. VIDEO BÌA + AVATAR TÍCH HỢP (cover.mp4)
// ==========================================
const DRIVE_ID = "1Zs2eR28v1IDJj8Kw4o53a9gPk97prnTp";
const TELEGRAM_HANDLE = "@tung_tungsahurrr";

const coverVideo = document.getElementById("cover-video");
const coverFallback = document.getElementById("cover-fallback");
const lightbox = document.getElementById("media-lightbox");
const lightboxVideo = document.getElementById("lightbox-video");
const lightboxFallback = document.getElementById("lightbox-fallback");
const lightboxMuteBtn = document.getElementById("lightbox-mute");

let hasCoverVideo = true;

function switchCoverToImage() {
  hasCoverVideo = false;
  coverVideo.classList.add("is-hidden");
  coverFallback.classList.remove("is-hidden");
  lightboxVideo.classList.add("is-hidden");
  lightboxFallback.classList.remove("is-hidden");
  lightboxMuteBtn.classList.add("is-hidden");
}

// Nếu chưa up file cover.mp4 thì tự chuyển sang ảnh tĩnh dự phòng
const coverSource = coverVideo.querySelector("source");
coverSource.addEventListener("error", switchCoverToImage);
coverVideo.addEventListener("error", switchCoverToImage);

function attachImageFallback(imgEl) {
  let step = 0;
  imgEl.addEventListener("error", () => {
    step += 1;
    if (step === 1) {
      imgEl.src = `https://lh3.googleusercontent.com/d/${DRIVE_ID}=s800`;
    } else if (step === 2) {
      imgEl.src = `https://drive.google.com/thumbnail?id=${DRIVE_ID}&sz=w800`;
    } else {
      imgEl.src =
        "https://ui-avatars.com/api/?name=Tung+Sahur&background=0b0c10&color=ffffff&size=512&bold=true";
    }
  });
}
attachImageFallback(coverFallback);
attachImageFallback(lightboxFallback);

// Mở phóng to khi nhấn vào vòng tròn avatar trên video
document.getElementById("cover-zoom-btn").addEventListener("click", () => {
  lightbox.classList.add("open");
  if (hasCoverVideo) {
    lightboxVideo.currentTime = coverVideo.currentTime || 0;
    lightboxVideo.play().catch(() => {});
  }
});

function closeLightbox() {
  lightbox.classList.remove("open");
  lightboxVideo.pause();
  lightboxVideo.muted = true;
  lightboxMuteBtn.innerHTML = '<i class="fa-solid fa-volume-xmark"></i> Tiếng';
}

document.getElementById("lightbox-close").addEventListener("click", closeLightbox);
lightbox.addEventListener("click", (e) => {
  if (e.target === lightbox) closeLightbox();
});

lightboxMuteBtn.addEventListener("click", () => {
  lightboxVideo.muted = !lightboxVideo.muted;
  lightboxMuteBtn.innerHTML = lightboxVideo.muted
    ? '<i class="fa-solid fa-volume-xmark"></i> Tiếng'
    : '<i class="fa-solid fa-volume-high"></i> Tắt tiếng';
});

// ==========================================
// 2. ĐỒNG HỒ GIỜ VIỆT NAM
// ==========================================
function updateClock() {
  const now = new Date();
  document.getElementById("live-clock").textContent = now.toLocaleTimeString("vi-VN", {
    timeZone: "Asia/Ho_Chi_Minh",
    hour12: false,
    hour: "2-digit",
    minute: "2-digit",
  });
}
updateClock();
setInterval(updateClock, 10000);

// ==========================================
// 3. ĐẾM LƯỢT XEM GỐC 8203 + CHECK IP
// ==========================================
const BASE_VIEWS = 8203;
const COUNTER_NAMESPACE = "rio-profile-rioysl";
const COUNTER_KEY = "unique-ip-views";
let currentIpStatus = "Đang xác thực IP...";
let targetViews = BASE_VIEWS;
let introFinished = !document.body.classList.contains("intro-active");
let viewsReady = false;

function animateCount(el, start, end, duration = 1000) {
  const t0 = performance.now();
  function tick(now) {
    const p = Math.min((now - t0) / duration, 1);
    const eased = 1 - Math.pow(1 - p, 3);
    el.textContent = Math.floor(start + (end - start) * eased).toLocaleString("vi-VN");
    if (p < 1) requestAnimationFrame(tick);
  }
  requestAnimationFrame(tick);
}

function tryPlayViewAnimation() {
  if (!introFinished || !viewsReady) return;
  animateCount(document.getElementById("view-count"), BASE_VIEWS, targetViews);
}

window.addEventListener("profile:intro-done", () => {
  introFinished = true;
  tryPlayViewAnimation();
  if (hasCoverVideo) coverVideo.play().catch(() => {});
});

async function initIpViewCounter() {
  let ip = "unknown";
  try {
    const res = await fetch("https://api.ipify.org?format=json");
    const data = await res.json();
    ip = data.ip || "unknown";
  } catch {
    ip = "fallback-client";
  }

  const countedIps = JSON.parse(localStorage.getItem("rio_counted_ips") || "[]");
  const isNewIp = !countedIps.includes(ip);
  let dynamicViews = Number(localStorage.getItem("rio_cached_views") || 0);

  try {
    const url = isNewIp
      ? `https://api.counterapi.dev/v1/${COUNTER_NAMESPACE}/${COUNTER_KEY}/up`
      : `https://api.counterapi.dev/v1/${COUNTER_NAMESPACE}/${COUNTER_KEY}`;
    const res = await fetch(url);
    if (res.ok) {
      const json = await res.json();
      if (typeof json.count === "number") dynamicViews = json.count;
      if (isNewIp) {
        countedIps.push(ip);
        localStorage.setItem("rio_counted_ips", JSON.stringify(countedIps));
      }
      localStorage.setItem("rio_cached_views", String(dynamicViews));
    }
  } catch {
    if (isNewIp) {
      dynamicViews += 1;
      countedIps.push(ip);
      localStorage.setItem("rio_counted_ips", JSON.stringify(countedIps));
      localStorage.setItem("rio_cached_views", String(dynamicViews));
    }
  }

  targetViews = BASE_VIEWS + dynamicViews;
  viewsReady = true;

  const masked = ip.includes(".")
    ? ip.split(".").slice(0, 2).join(".") + ".***.***"
    : "Đã xác thực";
  currentIpStatus = isNewIp ? `IP ${masked} • +1 lượt mới` : `IP ${masked} • Đã ghi nhận`;

  tryPlayViewAnimation();
}
initIpViewCounter();

// ==========================================
// 4. TOAST, COPY HANDLE, CHIA SẺ & XEM IP
// ==========================================
let toastTimer;
function showToast(msg) {
  const toast = document.getElementById("toast");
  toast.textContent = msg;
  toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("show"), 2300);
}

async function copyTelegramHandle() {
  try {
    await navigator.clipboard.writeText(TELEGRAM_HANDLE);
    showToast(`Đã sao chép ${TELEGRAM_HANDLE}`);
  } catch {
    showToast(TELEGRAM_HANDLE);
  }
}

document.getElementById("copy-handle-btn").addEventListener("click", copyTelegramHandle);
document.getElementById("hotspot-copy-btn").addEventListener("click", copyTelegramHandle);

document.getElementById("share-btn").addEventListener("click", async () => {
  const url = window.location.href;
  if (navigator.share) {
    try {
      await navigator.share({ title: "Tung $𝓪𝓱𝓾𝓻 • Official Profile", url });
      return;
    } catch {}
  }
  try {
    await navigator.clipboard.writeText(url);
    showToast("Đã sao chép liên kết trang");
  } catch {
    showToast(url);
  }
});

document.getElementById("ip-info-btn").addEventListener("click", () => {
  showToast(currentIpStatus);
});

// ==========================================
// 5. TRÌNH PHÁT NHẠC CỔ ĐIỂN
// ==========================================
const audio = document.getElementById("bg-music");
const playBtn = document.getElementById("play-btn");
const playIcon = document.getElementById("play-icon");
const muteBtn = document.getElementById("mute-btn");
const muteIcon = document.getElementById("mute-icon");
const seekBar = document.getElementById("seek-bar");
const currentTimeEl = document.getElementById("current-time");
const durationTimeEl = document.getElementById("duration-time");
const soundBars = document.getElementById("sound-bars");

function formatTime(sec) {
  if (!isFinite(sec)) return "0:00";
  const m = Math.floor(sec / 60);
  const s = Math.floor(sec % 60);
  return `${m}:${s < 10 ? "0" : ""}${s}`;
}

audio.addEventListener("loadedmetadata", () => {
  durationTimeEl.textContent = formatTime(audio.duration);
});

audio.addEventListener("timeupdate", () => {
  if (!audio.duration) return;
  seekBar.value = (audio.currentTime / audio.duration) * 100;
  currentTimeEl.textContent = formatTime(audio.currentTime);
});

seekBar.addEventListener("input", () => {
  if (!audio.duration) return;
  audio.currentTime = (seekBar.value / 100) * audio.duration;
});

playBtn.addEventListener("click", async () => {
  if (audio.paused) {
    try {
      await audio.play();
      playIcon.className = "fa-solid fa-pause";
      soundBars.classList.add("playing");
    } catch {
      showToast("Up thêm file music.mp3 lên repo để phát nhạc");
    }
  } else {
    audio.pause();
    playIcon.className = "fa-solid fa-play";
    soundBars.classList.remove("playing");
  }
});

muteBtn.addEventListener("click", () => {
  audio.muted = !audio.muted;
  muteIcon.className = audio.muted
    ? "fa-solid fa-volume-xmark"
    : "fa-solid fa-volume-high";
});

document.getElementById("prev-btn").addEventListener("click", () => {
  audio.currentTime = 0;
});

document.getElementById("next-btn").addEventListener("click", () => {
  if (audio.duration) {
    audio.currentTime = Math.min(audio.duration - 1, audio.currentTime + 10);
  }
});

// ==========================================
// 6. HIỆU ỨNG TUYẾT / SAO RƠI NHẸ TRÊN NỀN ĐEN
// ==========================================
const canvas = document.getElementById("starfield-canvas");
const ctx = canvas.getContext("2d");
const stars = [];

function resizeCanvas() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
}
resizeCanvas();
window.addEventListener("resize", resizeCanvas);

for (let i = 0; i < 70; i++) {
  stars.push({
    x: Math.random() * canvas.width,
    y: Math.random() * canvas.height,
    r: Math.random() * 1.55 + 0.35,
    vy: Math.random() * 0.36 + 0.08,
    vx: (Math.random() - 0.5) * 0.18,
    alpha: Math.random() * 0.78 + 0.16,
  });
}

function drawStars() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  for (const s of stars) {
    s.y += s.vy;
    s.x += s.vx;
    if (s.y > canvas.height + 6) {
      s.y = -6;
      s.x = Math.random() * canvas.width;
    }
    if (s.x < -6) s.x = canvas.width + 6;
    if (s.x > canvas.width + 6) s.x = -6;

    ctx.beginPath();
    ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
    ctx.fillStyle = `rgba(255, 255, 255, ${s.alpha})`;
    ctx.fill();
  }
  requestAnimationFrame(drawStars);
}
drawStars();