(() => {
  /* =========================================================
     1. CẤU HÌNH DỰ ÁN & DANH MỤC CUNG CẤP (DỄ CHỈNH SỬA)
     ========================================================= */
  const CONFIG = {
    PROFILE_URL: "https://long2010-dotcom.github.io/RioProfile/",
    TELEGRAM_DM_URL: "https://t.me/tung_tungsahurrr",
    TELEGRAM_HANDLE: "@tung_tungsahurrr",
    FALLBACK_IMG: "https://lh3.googleusercontent.com/d/1Zs2eR28v1IDJj8Kw4o53a9gPk97prnTp=s800",
    BASE_VIEWS: 8203,
    COUNTER_ENDPOINT: "https://api.counterapi.dev/v1/rio-profile-rioysl/unique-ip-views",
    STORAGE_IPS_KEY: "rio_counted_ips",
    STORAGE_VIEWS_KEY: "rio_cached_views",
    GALLERY_VIDEOS: ["img1.mp4", "img2.mp4", "img3.mp4", "img4.mp4", "img5.mp4"]
  };

  // Chỉnh sửa trực tiếp 4 mục cung cấp tại đây
  const CATALOG_ITEMS = [
    {
      id: "vip-access",
      category: "service",
      icon: "✦",
      badge: "Phổ biến",
      name: "Hỗ trợ Cộng Đồng Vip",
      short: "Tư vấn tham gia, quyền lợi nhóm & cập nhật ưu tiên.",
      price: "Liên hệ trực tiếp",
      desc: "Kết nối trực tiếp với Admin để được hướng dẫn chi tiết quyền lợi thành viên và nhận hỗ trợ nhanh nhất trong Cộng Đồng Vip.",
      perks: [
        "Hỗ trợ trực tiếp 1-1 qua Telegram / Zalo",
        "Cập nhật thông tin & ưu tiên sớm",
        "Giải đáp nhanh trong khung giờ hoạt động"
      ],
      orderMessage: "Chào Admin Tung $ahur, mình cần tư vấn mục Hỗ trợ Cộng Đồng Vip."
    },
    {
      id: "supply-pack",
      category: "supply",
      icon: "◈",
      badge: "Sẵn hàng",
      name: "Cung cấp theo nhu cầu",
      short: "Đặt nhanh đúng yêu cầu, bàn giao rõ ràng & gọn gàng.",
      price: "Báo giá theo yêu cầu",
      desc: "Tiếp nhận yêu cầu cụ thể từ khách hàng, kiểm tra kỹ trước khi bàn giao và hỗ trợ xử lý phát sinh minh bạch.",
      perks: [
        "Kiểm tra đầy đủ trước khi bàn giao",
        "Tốc độ xử lý nhanh, báo tiến độ rõ",
        "Hỗ trợ sau bàn giao chu đáo"
      ],
      orderMessage: "Chào Admin Tung $ahur, mình cần đặt mục Cung cấp theo nhu cầu."
    },
    {
      id: "setup-design",
      category: "service",
      icon: "❖",
      badge: "Mới",
      name: "Cung Cấp Cheat FF & Menu",
      short: "Hỗ Trợ Mọi Loại Menu-Ipa,Tipa Bá Nhất Hiện Nay Trên Mobile.",
      price: "Thỏa thuận",
      desc: "Dựng trang giới thiệu cá nhân hoặc tối ưu kênh hiển thị theo phong cách tối giản, chạy nhẹ trên cả iPhone lẫn Android.",
      perks: [
        "Tùy chỉnh phong cách riêng theo yêu cầu",
        "Tối ưu tốc độ tải cho điện thoại đời thấp",
        "Hướng dẫn tự chỉnh sửa dễ dàng"
      ],
      orderMessage: "Chào Admin Tung $ahur, mình muốn tư vấn dịch vụ Setup Profile & Kênh."
    },
    {
      id: "direct-collab",
      category: "supply",
      icon: "⚡",
      badge: "24/7",
      name: "Hợp tác & Giao dịch riêng",
      short: "Trao đổi công việc, kết nối cộng tác và hỗ trợ ưu tiên.",
      price: "Trao đổi trực tiếp",
      desc: "Dành cho đối tác hoặc khách quen cần trao đổi nhanh, làm việc trực tiếp không qua trung gian.",
      perks: [
        "Làm việc trực tiếp với Admin",
        "Thông tin bảo mật & rõ ràng",
        "Phản hồi ưu tiên qua Telegram / Zalo / Facebook"
      ],
      orderMessage: "Chào Admin Tung $ahur, mình muốn trao đổi mục Hợp tác & Giao dịch riêng."
    }
  ];

  /* =========================================================
     2. NHẬN DIỆN THIẾT BỊ ĐỜI THẤP (IPHONE / ANDROID) -> PERF-LITE
     ========================================================= */
  function detectLowEndDevice() {
    const ua = navigator.userAgent || "";
    const isMobile = /Android|iPhone|iPad|iPod/i.test(ua);
    const cores = navigator.hardwareConcurrency || 4;
    const memory = navigator.deviceMemory || 0;
    const saveData = Boolean(navigator.connection && navigator.connection.saveData);
    const reducedMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const isSmallOrOlderIOS = /iPhone/i.test(ua) && (window.screen.height <= 736 || /OS 1[0-5]_/i.test(ua));
    const isLowSpecAndroid = /Android/i.test(ua) && ((memory > 0 && memory <= 4) || cores <= 4);

    return saveData || reducedMotion || isSmallOrOlderIOS || isLowSpecAndroid || (isMobile && cores <= 4);
  }

  const IS_PERF_LITE = detectLowEndDevice();
  if (IS_PERF_LITE) {
    document.documentElement.classList.add("perf-lite");
  }

  const perfModeText = document.getElementById("perfModeText");
  if (perfModeText) {
    perfModeText.textContent = IS_PERF_LITE ? "Tối ưu mượt (Lite)" : "Tiêu chuẩn (Full)";
  }

  /* =========================================================
     3. QUẢN LÝ VIDEO MƯỢT (LAZY PLAY + FALLBACK DRIVE)
     ========================================================= */
  function replaceVideoWithFallback(videoEl) {
    if (!videoEl || !videoEl.parentNode) return;
    const img = document.createElement("img");
    img.src = videoEl.dataset.fallback || CONFIG.FALLBACK_IMG;
    img.alt = videoEl.getAttribute("aria-label") || "";
    img.className = videoEl.className.replace("auto-loop-video", "").trim();
    videoEl.parentNode.replaceChild(img, videoEl);
  }

  const loopVideos = Array.from(document.querySelectorAll("video.auto-loop-video"));

  loopVideos.forEach((video) => {
    video.muted = true;
    video.addEventListener("error", () => replaceVideoWithFallback(video));

    if (IS_PERF_LITE && video.dataset.bgVideo === "1") {
      video.removeAttribute("autoplay");
      video.pause();
    }
  });

  if ("IntersectionObserver" in window) {
    const videoObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const v = entry.target;
          if (IS_PERF_LITE && v.dataset.bgVideo === "1") return;
          if (entry.isIntersecting && !document.hidden) {
            v.muted = true;
            v.play().catch(() => {});
          } else {
            v.pause();
          }
        });
      },
      { threshold: 0.15 }
    );
    loopVideos.forEach((v) => videoObserver.observe(v));
  }

  function resumeVisibleLoopVideos() {
    if (document.hidden) return;
    loopVideos.forEach((v) => {
      if (IS_PERF_LITE && v.dataset.bgVideo === "1") return;
      const rect = v.getBoundingClientRect();
      const inView = rect.bottom > 0 && rect.top < window.innerHeight;
      if (inView && v.paused) {
        v.muted = true;
        v.play().catch(() => {});
      }
    });
  }

  document.addEventListener("visibilitychange", () => {
    if (document.hidden) {
      loopVideos.forEach((v) => v.pause());
    } else {
      resumeVisibleLoopVideos();
    }
  });

  window.addEventListener("pointerdown", resumeVisibleLoopVideos, { once: true });

  /* =========================================================
     4. HIỆU ỨNG HIỆN KHỐI TUẦN TỰ SAU INTRO (BLUR-TO-SHARP)
     ========================================================= */
  const revealItems = document.querySelectorAll(".reveal-item");
  let pageRevealed = false;

  function revealPage() {
    if (pageRevealed) return;
    pageRevealed = true;
    revealItems.forEach((el) => el.classList.add("is-revealed"));
    resumeVisibleLoopVideos();
  }

  if (window.__RIO_INTRO_DONE__) {
    revealPage();
  } else {
    window.addEventListener("profile:intro-done", revealPage);
    setTimeout(() => {
      if (!document.body.classList.contains("intro-active")) {
        revealPage();
      }
    }, 1500);
  }

  /* =========================================================
     5. TOAST THÔNG BÁO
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
     6. 5 BẢNG MÀU LOANG XEN KẼ TỰ ĐỘNG MỖI 4.5 GIÂY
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
      if (document.hidden) return;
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
     7. ĐỒNG HỒ GIỜ VIỆT NAM & TRẠNG THÁI NHẬN ĐƠN
     ========================================================= */
  const vnClockEl = document.getElementById("vnClock");
  const workStatusText = document.getElementById("workStatusText");
  const workStatusDot = document.getElementById("workStatusDot");

  const vnTimeFmt = new Intl.DateTimeFormat("vi-VN", {
    timeZone: "Asia/Ho_Chi_Minh",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hour12: false
  });

  const vnHourFmt = new Intl.DateTimeFormat("en-GB", {
    timeZone: "Asia/Ho_Chi_Minh",
    hour: "2-digit",
    hour12: false
  });

  function updateClock() {
    const now = new Date();
    if (vnClockEl) {
      vnClockEl.textContent = vnTimeFmt.format(now);
    }
    const vnHour = parseInt(vnHourFmt.format(now), 10);
    const isActiveHours = vnHour >= 8 && vnHour < 23;
    if (workStatusText) {
      workStatusText.textContent = isActiveHours ? "Nhận đơn" : "Nhắn tin";
    }
    if (workStatusDot) {
      workStatusDot.classList.toggle("is-night", !isActiveHours);
    }
  }
  updateClock();
  setInterval(updateClock, 1000);

  /* =========================================================
     8. DANH MỤC CUNG CẤP 2x2 + TAB TRƯỢT + BOTTOM SHEET CHỐT ĐƠN
     ========================================================= */
  const catalogGrid = document.getElementById("catalogGrid");
  const filterTabsWrap = document.getElementById("catalogFilterTabs");
  const filterSlider = document.getElementById("filterSlider");
  const itemSheet = document.getElementById("itemSheet");
  const sheetBadge = document.getElementById("sheetBadge");
  const sheetTitle = document.getElementById("sheetTitle");
  const sheetPrice = document.getElementById("sheetPrice");
  const sheetDesc = document.getElementById("sheetDesc");
  const sheetPerks = document.getElementById("sheetPerks");
  const sheetOrderBtn = document.getElementById("sheetOrderBtn");
  const sheetCopyMsgBtn = document.getElementById("sheetCopyMsgBtn");
  const sheetCloseBtn = document.getElementById("sheetCloseBtn");

  let activeCatalogItem = null;

  function moveFilterSlider(activeBtn) {
    if (!filterSlider || !activeBtn) return;
    filterSlider.style.width = `${activeBtn.offsetWidth}px`;
    filterSlider.style.transform = `translate3d(${activeBtn.offsetLeft - 4}px, 0, 0)`;
  }

  function renderCatalog(filter = "all") {
    if (!catalogGrid) return;
    const filtered = filter === "all"
      ? CATALOG_ITEMS
      : CATALOG_ITEMS.filter((item) => item.category === filter);

    catalogGrid.innerHTML = "";
    filtered.forEach((item) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "catalog-item";
      btn.innerHTML = `
        <div>
          <div class="catalog-item-top">
            <span class="catalog-item-icon" aria-hidden="true">${item.icon}</span>
            <span class="catalog-badge">${item.badge}</span>
          </div>
          <div class="catalog-item-name" style="margin-top:9px;">${item.name}</div>
          <p class="catalog-item-short">${item.short}</p>
        </div>
        <div class="catalog-item-foot">
          <span>Chi tiết</span>
          <span aria-hidden="true">↗</span>
        </div>
      `;
      btn.addEventListener("click", () => openItemSheet(item));
      catalogGrid.appendChild(btn);
    });
  }

  if (filterTabsWrap) {
    const tabButtons = filterTabsWrap.querySelectorAll(".filter-tab");
    tabButtons.forEach((btn) => {
      btn.addEventListener("click", () => {
        tabButtons.forEach((b) => {
          b.classList.remove("is-active");
          b.setAttribute("aria-selected", "false");
        });
        btn.classList.add("is-active");
        btn.setAttribute("aria-selected", "true");
        moveFilterSlider(btn);
        renderCatalog(btn.dataset.filter || "all");
      });
    });

    const initialTab = filterTabsWrap.querySelector(".filter-tab.is-active");
    requestAnimationFrame(() => moveFilterSlider(initialTab));
    window.addEventListener("resize", () => {
      const current = filterTabsWrap.querySelector(".filter-tab.is-active");
      moveFilterSlider(current);
    });
  }

  renderCatalog("all");

  function openItemSheet(item) {
    if (!itemSheet) return;
    activeCatalogItem = item;
    if (sheetBadge) sheetBadge.textContent = item.badge;
    if (sheetTitle) sheetTitle.textContent = item.name;
    if (sheetPrice) sheetPrice.textContent = item.price;
    if (sheetDesc) sheetDesc.textContent = item.desc;
    if (sheetPerks) {
      sheetPerks.innerHTML = item.perks.map((p) => `<li>${p}</li>`).join("");
    }

    itemSheet.removeAttribute("hidden");
    document.body.classList.add("modal-open");
    requestAnimationFrame(() => {
      itemSheet.classList.add("is-open");
    });
  }

  function closeItemSheet() {
    if (!itemSheet || itemSheet.hasAttribute("hidden")) return;
    itemSheet.classList.remove("is-open");
    document.body.classList.remove("modal-open");
    setTimeout(() => {
      itemSheet.setAttribute("hidden", "");
    }, 300);
  }

  if (sheetCloseBtn) sheetCloseBtn.addEventListener("click", closeItemSheet);
  document.querySelectorAll("[data-close-sheet]").forEach((el) => {
    el.addEventListener("click", closeItemSheet);
  });

  /* =========================================================
     9. MODAL MÃ QR ZALO (zalo.png)
     ========================================================= */
  const zaloModal = document.getElementById("zaloModal");
  const zaloCloseBtn = document.getElementById("zaloCloseBtn");
  const zaloQrImg = document.getElementById("zaloQrImg");
  const zaloQrMissing = document.getElementById("zaloQrMissing");
  const zaloDownloadBtn = document.getElementById("zaloDownloadBtn");

  if (zaloQrImg) {
    zaloQrImg.addEventListener("error", () => {
      zaloQrImg.hidden = true;
      if (zaloQrMissing) zaloQrMissing.hidden = false;
      if (zaloDownloadBtn) zaloDownloadBtn.hidden = true;
    });
    zaloQrImg.addEventListener("load", () => {
      zaloQrImg.hidden = false;
      if (zaloQrMissing) zaloQrMissing.hidden = true;
      if (zaloDownloadBtn) zaloDownloadBtn.hidden = false;
    });
  }

  function openZaloModal() {
    if (!zaloModal) return;
    zaloModal.removeAttribute("hidden");
    document.body.classList.add("modal-open");
    requestAnimationFrame(() => {
      zaloModal.classList.add("is-open");
    });
  }

  function closeZaloModal() {
    if (!zaloModal || zaloModal.hasAttribute("hidden")) return;
    zaloModal.classList.remove("is-open");
    document.body.classList.remove("modal-open");
    setTimeout(() => {
      zaloModal.setAttribute("hidden", "");
    }, 260);
  }

  document.querySelectorAll("[data-open-zalo]").forEach((el) => {
    el.addEventListener("click", openZaloModal);
  });

  if (zaloCloseBtn) zaloCloseBtn.addEventListener("click", closeZaloModal);
  document.querySelectorAll("[data-close-zalo]").forEach((el) => {
    el.addEventListener("click", closeZaloModal);
  });

  /* =========================================================
     10. COPY TELEGRAM, CHỐT ĐƠN 1 CHẠM & CHIA SẺ LINK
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

  if (sheetCopyMsgBtn) {
    sheetCopyMsgBtn.addEventListener("click", async () => {
      if (!activeCatalogItem) return;
      try {
        await copyText(activeCatalogItem.orderMessage);
        showToast("Đã sao chép mẫu tin nhắn đặt hàng");
      } catch {
        showToast("Không thể sao chép tự động");
      }
    });
  }

  if (sheetOrderBtn) {
    sheetOrderBtn.addEventListener("click", async () => {
      if (!activeCatalogItem) return;
      try {
        await copyText(activeCatalogItem.orderMessage);
        showToast("Đã copy mẫu tin — đang mở Telegram...");
      } catch (_) {}

      const encoded = encodeURIComponent(activeCatalogItem.orderMessage);
      const tgUrl = `${CONFIG.TELEGRAM_DM_URL}?text=${encoded}`;
      window.open(tgUrl, "_blank", "noopener,noreferrer");
    });
  }

  const copyTelegramBtn = document.getElementById("copyTelegramBtn");
  if (copyTelegramBtn) {
    copyTelegramBtn.addEventListener("click", async () => {
      const handle = copyTelegramBtn.dataset.copy || CONFIG.TELEGRAM_HANDLE;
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
            text: "Xem trang cá nhân & danh mục của Tung $𝓪𝓱𝓾𝓻",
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
     11. BỘ ĐẾM LƯỢT XEM THEO IP + TRẠNG THÁI IP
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
    const duration = IS_PERF_LITE ? 750 : 1200;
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
     12. NHẠC NỀN WEB AUDIO API BEAT-REACTIVE (TIẾT KIỆM CPU)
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
    musicTimeEl.textContent = `${formatTime(audioEl.currentTime)} / ${formatTime(audioEl.duration)}`;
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
      analyser.fftSize = IS_PERF_LITE ? 128 : 256;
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

  let smoothBass = 0;
  let lastBeatTick = 0;

  function runBeatLoop(now) {
    requestAnimationFrame(runBeatLoop);
    if (document.hidden) return;

    const minDelta = IS_PERF_LITE ? 36 : 16;
    if (now - lastBeatTick < minDelta) return;
    lastBeatTick = now;

    const rootStyle = document.documentElement.style;

    if (audioEl && !audioEl.paused && analyser && freqData) {
      analyser.getByteFrequencyData(freqData);
      let sum = 0;
      const bassBins = 8;
      for (let i = 0; i < bassBins; i++) {
        sum += freqData[i];
      }
      const rawBass = sum / (bassBins * 255);
      smoothBass += (rawBass - smoothBass) * 0.22;

      const cardScale = 1 + smoothBass * 0.012;
      const artScale = 1 + smoothBass * 0.032;
      rootStyle.setProperty("--beat-scale", cardScale.toFixed(4));
      rootStyle.setProperty("--beat-art-scale", artScale.toFixed(4));

      if (!IS_PERF_LITE) {
        const glow = Math.min(1, smoothBass * 1.35);
        rootStyle.setProperty("--beat-glow", glow.toFixed(3));
      }
    } else if (!IS_PERF_LITE) {
      const breath = (Math.sin(now * 0.0014) + 1) * 0.5;
      rootStyle.setProperty("--beat-scale", (1 + breath * 0.003).toFixed(4));
      rootStyle.setProperty("--beat-art-scale", (1 + breath * 0.01).toFixed(4));
      rootStyle.setProperty("--beat-glow", (0.14 + breath * 0.16).toFixed(3));
    } else {
      rootStyle.setProperty("--beat-scale", "1");
      rootStyle.setProperty("--beat-art-scale", "1");
    }
  }
  requestAnimationFrame(runBeatLoop);

  /* =========================================================
     13. MODAL BỘ SƯU TẬP 5 VIDEO (.mp4)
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
    document.body.classList.add("modal-open");
    setGalleryIndex(galleryIndex);
  }

  function closeGallery() {
    if (!galleryModal || galleryModal.hasAttribute("hidden")) return;
    if (galleryMainVideo) {
      try {
        galleryMainVideo.pause();
      } catch (_) {}
    }
    galleryModal.setAttribute("hidden", "");
    document.body.classList.remove("modal-open");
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
    if (e.key === "Escape") {
      closeItemSheet();
      closeZaloModal();
      closeGallery();
    }
    if (!galleryModal || galleryModal.hasAttribute("hidden")) return;
    if (e.key === "ArrowLeft") setGalleryIndex(galleryIndex - 1);
    if (e.key === "ArrowRight") setGalleryIndex(galleryIndex + 1);
  });

  /* =========================================================
     14. HẠT SÁNG NỀN BẠC NHẸ (TỰ GIẢM TẢI CHO MÁY ĐỜI THẤP)
     ========================================================= */
  const canvas = document.getElementById("particleCanvas");
  if (canvas) {
    const ctx = canvas.getContext("2d");
    let width = 0;
    let height = 0;
    let particles = [];
    let lastDraw = 0;

    function resizeCanvas() {
      const dpr = IS_PERF_LITE ? 1 : Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const maxCount = IS_PERF_LITE ? 14 : 38;
      const count = Math.min(maxCount, Math.max(12, Math.floor((width * height) / 32000)));
      particles = Array.from({ length: count }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        r: Math.random() * 1.3 + 0.4,
        vx: (Math.random() - 0.5) * 0.16,
        vy: -(Math.random() * 0.22 + 0.08),
        a: Math.random() * 0.5 + 0.18
      }));
    }

    function drawParticles(now) {
      requestAnimationFrame(drawParticles);
      if (document.hidden || document.body.classList.contains("modal-open")) return;

      const interval = IS_PERF_LITE ? 40 : 16;
      if (now - lastDraw < interval) return;
      lastDraw = now;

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
    }

    resizeCanvas();
    window.addEventListener("resize", resizeCanvas);
    requestAnimationFrame(drawParticles);
  }
})();