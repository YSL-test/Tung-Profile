(() => {
  const overlay = document.getElementById("introOverlay");
  const video = document.getElementById("introVideo");
  const soundBtn = document.getElementById("introSoundBtn");
  const soundLabel = document.getElementById("introSoundLabel");
  const soundIcon = soundBtn ? soundBtn.querySelector(".intro-sound-icon") : null;
  const skipBtn = document.getElementById("introSkipBtn");

  let finished = false;
  let fallbackTimer = null;

  function finishIntro() {
    if (finished) return;
    finished = true;
    clearTimeout(fallbackTimer);

    if (video) {
      try {
        video.pause();
      } catch (_) {}
    }

    if (overlay) {
      overlay.classList.add("is-hidden");
      setTimeout(() => {
        overlay.remove();
      }, 700);
    }

    document.body.classList.remove("intro-active");
    window.__RIO_INTRO_DONE__ = true;
    window.dispatchEvent(new Event("profile:intro-done"));
  }

  if (!overlay || !video) {
    finishIntro();
    return;
  }

  function updateSoundUI() {
    const isMuted = video.muted;
    if (soundIcon) soundIcon.textContent = isMuted ? "🔇" : "🔊";
    if (soundLabel) soundLabel.textContent = isMuted ? "Bật tiếng" : "Tắt tiếng";
  }

  if (soundBtn) {
    soundBtn.addEventListener("click", () => {
      video.muted = !video.muted;
      if (!video.muted) {
        video.volume = 0.85;
      }
      video.play().catch(() => {});
      updateSoundUI();
    });
  }

  if (skipBtn) {
    skipBtn.addEventListener("click", finishIntro);
  }

  video.addEventListener("ended", finishIntro);
  video.addEventListener("error", () => {
    // Nếu chưa upload intro.mp4 hoặc lỗi codec -> tự mở trang chính ngay
    finishIntro();
  });

  // Phòng trường hợp trình duyệt chặn autoplay hoàn toàn
  fallbackTimer = setTimeout(() => {
    if (video.paused && video.currentTime === 0) {
      finishIntro();
    }
  }, 4500);

  // Thử tự phát muted
  video.muted = true;
  updateSoundUI();
  const playPromise = video.play();
  if (playPromise && typeof playPromise.catch === "function") {
    playPromise.catch(() => {
      // Nếu không thể tự phát, thoát gọn sau 1.2s để không kẹt màn đen
      setTimeout(() => {
        if (video.paused && !finished) finishIntro();
      }, 1200);
    });
  }
})();