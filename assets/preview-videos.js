const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

for (const preview of document.querySelectorAll(".video-preview")) {
  const video = preview.querySelector("video");
  let hovering = false;

  function updatePlayback() {
    if (!reducedMotion.matches && (hovering || preview.matches(":focus-visible"))) {
      video.play().catch(() => {});
      return;
    }

    video.pause();
    video.currentTime = 0;
    preview.classList.remove("is-playing");
  }

  preview.addEventListener("pointerenter", (event) => {
    if (event.pointerType !== "touch") {
      hovering = true;
      updatePlayback();
    }
  });

  preview.addEventListener("pointerleave", () => {
    hovering = false;
    updatePlayback();
  });

  preview.addEventListener("focus", updatePlayback);
  preview.addEventListener("blur", updatePlayback);
  reducedMotion.addEventListener("change", updatePlayback);

  video.addEventListener("playing", () => {
    if (!video.paused) {
      preview.classList.add("is-playing");
    }
  });
  video.addEventListener("pause", () => preview.classList.remove("is-playing"));
}
