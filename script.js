(() => {
  /* =========================================================
     1. CẤU HÌNH DỰ ÁN & FALLBACK VIDEO -> ẢNH DRIVE
     ========================================================= */
  const CONFIG = {
    PROFILE_URL: "https://long2010-dotcom.github.io/RioProfile/",
    FALLBACK_IMG: "https://lh3.googleusercontent.com/d/1Zs2eR28v1IDJj8Kw4o53a9gPk97prnTp=s800",
    BASE_VIEWS: 8203,
    COUNTER_ENDPOINT: "https://api.counterapi.dev/v1/rio-profile-rioysl/unique-ip-views",
    STORAGE_IPS_KEY: "rio_counted_ips",
    STORAGE_VIEWS_KEY: "rio_cached_views",
    GALLERY_VIDEOS: ["img1.mp4", "img2.mp4", "img3.mp4", "img4.mp4", "img5.mp4"]
  };

  // Tự động thay video bằng ảnh dự phòng Drive nếu thiếu file .mp4
  function replaceVideoWithFallback(videoEl) {
    if (!videoEl || !videoEl.parentNode) return;
    const img = document.createElement("img");
    img.src = videoEl.dataset.fallback || CONFIG.FALLBACK_IMG;
    img.alt = videoEl.getAttribute("aria-label") || "";
    img.className = videoEl.className.replace("auto-loop-video", "").trim();
    videoEl.parentNode.replaceChild(img, videoEl);
  }

  function bindVideoFallbacks(root = document) {
    root.querySelectorAll("video.auto-loop-video").forEach((video) => {
      if (video.dataset.fallbackBound) return;
      video.dataset.fallbackBound = "1";
      video.muted = true;
      video.addEventListener("error", () => replaceVideoWithFallback(video));
    });
  }

  function resumeAllLoopVideos() {
    document.querySelectorAll("video.auto-loop-video").forEach((video) => {
      video.muted = true;
      if (video.paused) {
        video.play().catch(() => {});
      }
    });
  }

  bindVideoFallbacks();
  resumeAllLoopVideos();
  window.addEventListener("profile:intro-done", resumeAllLoopVideos);
  window.addEventListener("pointerdown", resumeAllLoopVideos, { once: true });

  /* =========================================================
     2. TOAST THÔNG BÁO
     ========================================================= */
  const toastEl = document.getElementById("toast");
  let toastTimer = null;

  function showToast(message) {
    if (!toastEl) return;
    toastEl.textContent = message;
    toastEl.classList.add("is-visible");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toastEl.classList.remove("is-visible");
    }, 2400);
  }

  /* =========================================================
     3. 5 BẢNG MÀU LOANG XEN KẼ TỰ ĐỘNG MỖI 4.5 GIÂY
     ========================================================= */
  const AURA_PALETTES = [
    {
      name: "Bạc Bạch Kim",
      aura1: "rgba(218, 226, 238, 0.22)",
      aura2: "rgba(146, 156, 174, 0.16)",
      aura3: "rgba(244, 247, 252, 0.12)",
      rim: "rgba(226, 232, 242, 0.34)"
    },
    {
      name: "Xanh Đêm Băng",
      aura1: "rgba(110, 168, 230, 0.22)",
      aura2: "rgba(56, 98, 162, 0.18)",
      aura3: "rgba(182, 218, 252, 0.12)",
      rim: "rgba(154, 198, 244, 0.34)"
    },
    {
      name: "Tím Khói",
      aura1: "rgba(164, 134, 214, 0.22)",
      aura2: "rgba(102, 78, 148, 0.18)",
      aura3: "rgba(210, 194, 240, 0.11)",
      rim: "rgba(192, 172, 232, 0.32)"
    },
    {
      name: "Đỏ Rượu Sương",
      aura1: "rgba(186, 86, 108, 0.22)",
      aura2: "rgba(124, 48, 66, 0.18)",
      aura3: "rgba(224, 152, 168, 0.11)",
      rim: "rgba(214, 136, 154, 0.32)"
    },
    {
      name: "Ngọc Lục Bảo Mờ",
      aura1: "rgba(86, 174, 146, 0.21)",
      aura2: "rgba(44, 114, 96, 0.17)",
      aura3: "rgba(162, 224, 204, 0.11)",
      rim: "rgba(138, 208, 186, 0.32)"
    }
  ];

  let currentPaletteIndex = 0;
  let paletteInterval = null;

  function applyPalette(index, notify = false) {
    const p = AURA_PALETTES[index % AURA_PALETTES.length];
    const rootStyle = document.documentElement.style;
    rootStyle.setProperty("--aura-1", p.aura1);
    rootStyle.setProperty("--aura-2", p.aura2);
    rootStyle.setProperty("--aura-3", p.aura3);
    rootStyle.setProperty("--rim-tint", p.rim);
    if (notify) {
      showToast(`Bảng màu: ${p.name}`);
    }
  }

  function startAutoPalette() {
    clearInterval(paletteInterval);
    paletteInterval = setInterval(() => {
      currentPaletteIndex = (currentPaletteIndex + 1) % AURA_PALETTES.length;
      applyPalette(currentPaletteIndex, false);
    }, 4500);
  }

  applyPalette(0, false);
  startAutoPalette();

  const dockThemeBtn = document.getElementById("dockThemeBtn");
  if (dockThemeBtn) {
    dockThemeBtn.addEventListener("click", () => {
      currentPaletteIndex = (currentPaletteIndex + 1) % AURA_PALETTES.length;
      applyPalette(currentPaletteIndex, true);
      startAutoPalette();
    });
  }

  /* =========================================================
     4. ĐỒNG HỒ GIỜ VIỆT NAM (Asia/Ho_Chi_Minh)
     ========================================================= */
  const vnClockEl = document.getElementById("vnClock");
  const vnFormatter = new Intl.DateTimeFormat("vi-VN", {
    timeZone: "Asia/Ho_Chi_Minh",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hour12: false
  });

  function updateClock() {
    if (vnClockEl) {
      vnClockEl.textContent = vnFormatter.format(new Date());
    }
  }
  updateClock();
  setInterval(updateClock, 1000);

  /* =========================================================
     5. COPY TELEGRAM & CHIA SẺ LINK
     ========================================================= */
  async function copyText(text) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      await navigator.clipboard.writeText(text);
    } else {
      const ta = document.createElement("textarea");
      ta.value = text;
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      ta.remove();
    }
  }

  const copyTelegramBtn = document.getElementById("copyTelegramBtn");
  if (copyTelegramBtn) {
    copyTelegramBtn.addEventListener("click", async () => {
      const handle = copyTelegramBtn.dataset.copy || "@tung_tungsahurrr";
      try {
        await copyText(handle);
        showToast(`Đã sao chép ${handle}`);
      } catch {
        showToast("Không thể sao chép tự động");
      }
    });
  }

  const dockShareBtn = document.getElementById("dockShareBtn");
  if (dockShareBtn) {
    dockShareBtn.addEventListener("click", async () => {
      if (navigator.share) {
        try {
          await navigator.share({
            title: "Tung $𝓪𝓱𝓾𝓻 | Admin Telegram",
            text: "Xem trang cá nhân của Tung $𝓪𝓱𝓾𝓻",
            url: CONFIG.PROFILE_URL
          });
          return;
        } catch (_) {}
      }
      try {
        await copyText(CONFIG.PROFILE_URL);
        showToast("Đã sao chép link trang cá nhân");
      } catch {
        showToast(CONFIG.PROFILE_URL);
      }
    });
  }

  /* =========================================================
     6. BỘ ĐẾM LƯỢT XEM THEO IP + TRẠNG THÁI IP
     ========================================================= */
  const viewCountEl = document.getElementById("viewCount");
  const ipStatusBtn = document.getElementById("ipStatusBtn");
  const ipDrawer = document.getElementById("ipInfoDrawer");
  const ipAddressText = document.getElementById("ipAddressText");
  const ipCountStatus = document.getElementById("ipCountStatus");

  let targetViews = CONFIG.BASE_VIEWS;
  let viewsReady = false;
  let introDone = Boolean(window.__RIO_INTRO_DONE__);
  let countAnimated = false;

  if (ipStatusBtn && ipDrawer) {
    ipStatusBtn.addEventListener("click", () => {
      const isHidden = ipDrawer.hasAttribute("hidden");
      if (isHidden) {
        ipDrawer.removeAttribute("hidden");
        ipStatusBtn.setAttribute("aria-expanded", "true");
      } else {
        ipDrawer.setAttribute("hidden", "");
        ipStatusBtn.setAttribute("aria-expanded", "false");
      }
    });
  }

  function formatNumber(n) {
    return Number(n).toLocaleString("en-US");
  }

  function animateViewsCount(finalValue) {
    if (!viewCountEl || countAnimated) return;
    countAnimated = true;

    const startValue = Math.max(CONFIG.BASE_VIEWS - 180, finalValue - 180);
    const duration = 1200;
    const startTime = performance.now();

    function step(now) {
      const progress = Math.min((now - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = Math.round(startValue + (finalValue - startValue) * eased);
      viewCountEl.textContent = formatNumber(current);
      if (progress < 1) {
        requestAnimationFrame(step);
      } else {
        viewCountEl.textContent = formatNumber(finalValue);
      }
    }

    requestAnimationFrame(step);
  }

  function tryRunViewAnimation() {
    if (introDone && viewsReady) {
      animateViewsCount(targetViews);
    }
  }

  window.addEventListener("profile:intro-done", () => {
    introDone = true;
    tryRunViewAnimation();
  });

  async function syncUniqueIpViews() {
    const cachedViews = parseInt(localStorage.getItem(CONFIG.STORAGE_VIEWS_KEY) || "0", 10);
    let countedIps = [];
    try {
      const parsed = JSON.parse(localStorage.getItem(CONFIG.STORAGE_IPS_KEY) || "[]");
      if (Array.isArray(parsed)) countedIps = parsed;
    } catch {
      countedIps = [];
    }

    let visitorIp = "";
    try {
      const ipRes = await fetch("https://api.ipify.org?format=json", { cache: "no-store" });
      if (ipRes.ok) {
        const ipData = await ipRes.json();
        visitorIp = ipData.ip || "";
      }
    } catch (_) {}

    if (ipAddressText) {
      ipAddressText.textContent = visitorIp || "Ẩn danh / Đã chặn";
    }

    const alreadyCounted = visitorIp ? countedIps.includes(visitorIp) : false;

    try {
      const url = alreadyCounted
        ? `${CONFIG.COUNTER_ENDPOINT}/`
        : `${CONFIG.COUNTER_ENDPOINT}/up`;

      const res = await fetch(url, { cache: "no-store" });
      if (!res.ok) throw new Error("CounterAPI error");
      const data = await res.json();
      const apiCount = typeof data.count === "number" ? data.count : 0;

      targetViews = CONFIG.BASE_VIEWS + apiCount;
      localStorage.setItem(CONFIG.STORAGE_VIEWS_KEY, String(targetViews));

      if (visitorIp && !alreadyCounted) {
        countedIps.push(visitorIp);
        if (countedIps.length > 50) countedIps = countedIps.slice(-50);
        localStorage.setItem(CONFIG.STORAGE_IPS_KEY, JSON.stringify(countedIps));
      }

      if (ipCountStatus) {
        ipCountStatus.textContent = alreadyCounted
          ? "IP này đã ghi nhận (chống F5)"
          : "Đã ghi nhận lượt xem mới";
      }
    } catch (_) {
      targetViews = cachedViews >= CONFIG.BASE_VIEWS ? cachedViews : CONFIG.BASE_VIEWS;
      if (ipCountStatus) {
        ipCountStatus.textContent = "Đang dùng bộ nhớ tạm";
      }
    } finally {
      viewsReady = true;
      tryRunViewAnimation();
    }
  }

  syncUniqueIpViews();

  /* =========================================================
     7. NHẠC NỀN WEB AUDIO API BEAT-REACTIVE
     ========================================================= */
  const audioEl = document.getElementById("bgMusic");
  const musicPillBtn = document.getElementById("musicPillBtn");
  const musicPillIcon = document.getElementById("musicPillIcon");
  const musicTimeEl = document.getElementById("musicTime");
  const dockMusicBtn = document.getElementById("dockMusicBtn");
  const dockMusicIcon = document.getElementById("dockMusicIcon");
  const eqBars = document.getElementById("eqBars");

  let audioCtx = null;
  let analyser = null;
  let freqData = null;
  let audioSourceConnected = false;

  function formatTime(sec) {
    if (!Number.isFinite(sec) || sec < 0) return "00:00";
    const m = Math.floor(sec / 60);
    const s = Math.floor(sec % 60);
    return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
  }

  function updateMusicTime() {
    if (!audioEl || !musicTimeEl) return;
    const cur = formatTime(audioEl.currentTime);
    const dur = formatTime(audioEl.duration);
    musicTimeEl.textContent = `${cur} / ${dur}`;
  }

  function updateMusicButtons(isPlaying) {
    const icon = isPlaying ? "❚❚" : "▶";
    if (musicPillIcon) musicPillIcon.textContent = icon;
    if (dockMusicIcon) dockMusicIcon.textContent = icon;
    if (eqBars) eqBars.classList.toggle("is-playing", isPlaying);
  }

  function setupAudioAnalyser() {
    if (audioSourceConnected || !audioEl) return;
    const AudioContextClass = window.AudioContext || window.webkitAudioContext;
    if (!AudioContextClass) return;

    try {
      audioCtx = new AudioContextClass();
      analyser = audioCtx.createAnalyser();
      analyser.fftSize = 256;
      analyser.smoothingTimeConstant = 0.82;

      const source = audioCtx.createMediaElementSource(audioEl);
      source.connect(analyser);
      analyser.connect(audioCtx.destination);

      freqData = new Uint8Array(analyser.frequencyBinCount);
      audioSourceConnected = true;
    } catch (_) {
      analyser = null;
    }
  }

  async function toggleMusic() {
    if (!audioEl) return;

    if (audioEl.paused) {
      setupAudioAnalyser();
      if (audioCtx && audioCtx.state === "suspended") {
        await audioCtx.resume().catch(() => {});
      }
      try {
        await audioEl.play();
        updateMusicButtons(true);
      } catch (_) {
        showToast("Chưa tìm thấy file music.mp3");
      }
    } else {
      audioEl.pause();
      updateMusicButtons(false);
    }
  }

  if (musicPillBtn) musicPillBtn.addEventListener("click", toggleMusic);
  if (dockMusicBtn) dockMusicBtn.addEventListener("click", toggleMusic);

  if (audioEl) {
    audioEl.addEventListener("loadedmetadata", updateMusicTime);
    audioEl.addEventListener("timeupdate", updateMusicTime);
    audioEl.addEventListener("ended", () => updateMusicButtons(false));
    audioEl.addEventListener("pause", () => updateMusicButtons(false));
    audioEl.addEventListener("play", () => updateMusicButtons(true));
  }

  // Vòng lặp đọc dải bass (~1.2% card, ~3.2% khung media) + nhịp thở êm khi tắt nhạc
  let smoothBass = 0;
  function runBeatLoop(now) {
    const rootStyle = document.documentElement.style;

    if (audioEl && !audioEl.paused && analyser && freqData) {
      analyser.getByteFrequencyData(freqData);
      let sum = 0;
      const bassBins = 10;
      for (let i = 0; i < bassBins; i++) {
        sum += freqData[i];
      }
      const rawBass = sum / (bassBins * 255);
      smoothBass += (rawBass - smoothBass) * 0.22;

      const cardScale = 1 + smoothBass * 0.012;
      const artScale = 1 + smoothBass * 0.032;
      const glow = Math.min(1, smoothBass * 1.35);

      rootStyle.setProperty("--beat-scale", cardScale.toFixed(4));
      rootStyle.setProperty("--beat-art-scale", artScale.toFixed(4));
      rootStyle.setProperty("--beat-glow", glow.toFixed(3));
    } else {
      const breath = (Math.sin(now * 0.0014) + 1) * 0.5;
      const idleCard = 1 + breath * 0.003;
      const idleArt = 1 + breath * 0.01;
      const idleGlow = 0.14 + breath * 0.16;

      rootStyle.setProperty("--beat-scale", idleCard.toFixed(4));
      rootStyle.setProperty("--beat-art-scale", idleArt.toFixed(4));
      rootStyle.setProperty("--beat-glow", idleGlow.toFixed(3));
    }

    requestAnimationFrame(runBeatLoop);
  }
  requestAnimationFrame(runBeatLoop);

  /* =========================================================
     8. MODAL BỘ SƯU TẬP 5 VIDEO (.mp4)
     ========================================================= */
  const galleryModal = document.getElementById("galleryModal");
  const dockGalleryBtn = document.getElementById("dockGalleryBtn");
  const galleryCloseBtn = document.getElementById("galleryCloseBtn");
  const galleryPrevBtn = document.getElementById("galleryPrevBtn");
  const galleryNextBtn = document.getElementById("galleryNextBtn");
  const galleryMainVideo = document.getElementById("galleryMainVideo");
  const galleryFallbackImg = document.getElementById("galleryFallbackImg");
  const galleryCounter = document.getElementById("galleryCounter");
  const galleryThumbs = document.getElementById("galleryThumbs");

  let galleryIndex = 0;

  if (galleryMainVideo) {
    galleryMainVideo.addEventListener("error", () => {
      galleryMainVideo.hidden = true;
      if (galleryFallbackImg) galleryFallbackImg.hidden = false;
    });
  }

  function renderGalleryThumbs() {
    if (!galleryThumbs) return;
    galleryThumbs.innerHTML = "";
    CONFIG.GALLERY_VIDEOS.forEach((src, idx) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "gallery-thumb-btn";
      btn.setAttribute("aria-label", `Xem video ${idx + 1}`);

      const vid = document.createElement("video");
      vid.src = `${src}#t=0.1`;
      vid.muted = true;
      vid.playsInline = true;
      vid.preload = "metadata";
      vid.poster = CONFIG.FALLBACK_IMG;
      vid.addEventListener("error", () => {
        const fb = document.createElement("img");
        fb.src = CONFIG.FALLBACK_IMG;
        fb.alt = `Video ${idx + 1}`;
        btn.innerHTML = "";
        btn.appendChild(fb);
      });

      btn.appendChild(vid);
      btn.addEventListener("click", () => setGalleryIndex(idx));
      galleryThumbs.appendChild(btn);
    });
  }

  function setGalleryIndex(idx) {
    const total = CONFIG.GALLERY_VIDEOS.length;
    galleryIndex = (idx + total) % total;

    if (galleryMainVideo) {
      galleryMainVideo.hidden = false;
      if (galleryFallbackImg) galleryFallbackImg.hidden = true;
      galleryMainVideo.src = CONFIG.GALLERY_VIDEOS[galleryIndex];
      galleryMainVideo.muted = true;
      galleryMainVideo.load();
      galleryMainVideo.play().catch(() => {});
    }

    if (galleryCounter) {
      galleryCounter.textContent = `${galleryIndex + 1} / ${total}`;
    }

    if (galleryThumbs) {
      galleryThumbs.querySelectorAll(".gallery-thumb-btn").forEach((el, i) => {
        el.classList.toggle("is-active", i === galleryIndex);
      });
    }
  }

  function openGallery() {
    if (!galleryModal) return;
    galleryModal.removeAttribute("hidden");
    setGalleryIndex(galleryIndex);
  }

  function closeGallery() {
    if (!galleryModal) return;
    if (galleryMainVideo) {
      try {
        galleryMainVideo.pause();
      } catch (_) {}
    }
    galleryModal.setAttribute("hidden", "");
  }

  renderGalleryThumbs();

  if (dockGalleryBtn) dockGalleryBtn.addEventListener("click", openGallery);
  if (galleryCloseBtn) galleryCloseBtn.addEventListener("click", closeGallery);
  if (galleryPrevBtn) galleryPrevBtn.addEventListener("click", () => setGalleryIndex(galleryIndex - 1));
  if (galleryNextBtn) galleryNextBtn.addEventListener("click", () => setGalleryIndex(galleryIndex + 1));

  document.querySelectorAll("[data-close-gallery]").forEach((el) => {
    el.addEventListener("click", closeGallery);
  });

  window.addEventListener("keydown", (e) => {
    if (!galleryModal || galleryModal.hasAttribute("hidden")) return;
    if (e.key === "Escape") closeGallery();
    if (e.key === "ArrowLeft") setGalleryIndex(galleryIndex - 1);
    if (e.key === "ArrowRight") setGalleryIndex(galleryIndex + 1);
  });

  /* =========================================================
     9. HẠT SÁNG NỀN BẠC NHẸ
     ========================================================= */
  const canvas = document.getElementById("particleCanvas");
  if (canvas) {
    const ctx = canvas.getContext("2d");
    let width = 0;
    let height = 0;
    let particles = [];

    function resizeCanvas() {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const count = Math.min(42, Math.max(22, Math.floor((width * height) / 28000)));
      particles = Array.from({ length: count }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        r: Math.random() * 1.4 + 0.4,
        vx: (Math.random() - 0.5) * 0.18,
        vy: -(Math.random() * 0.24 + 0.08),
        a: Math.random() * 0.55 + 0.18
      }));
    }

    function drawParticles() {
      ctx.clearRect(0, 0, width, height);
      for (const p of particles) {
        p.x += p.vx;
        p.y += p.vy;

        if (p.y < -8) {
          p.y = height + 8;
          p.x = Math.random() * width;
        }
        if (p.x < -8) p.x = width + 8;
        if (p.x > width + 8) p.x = -8;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(232, 238, 248, ${p.a})`;
        ctx.fill();
      }
      requestAnimationFrame(drawParticles);
    }

    resizeCanvas();
    window.addEventListener("resize", resizeCanvas);
    requestAnimationFrame(drawParticles);
  }
})();