const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const bar = document.querySelector<HTMLElement>(".scroll-progress");
const updateScroll = () => {
  const max = document.documentElement.scrollHeight - window.innerHeight;
  const ratio = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
  if (bar) bar.style.transform = `scaleX(${ratio})`;
};
updateScroll();
window.addEventListener("scroll", updateScroll, { passive: true });
window.addEventListener("resize", updateScroll);

const pad = document.querySelector<HTMLElement>(".loop-pad");
if (!pad) throw new Error("Missing loop pad");
const colors = ["yellow", "red", "green"];
let nextColor = Math.floor(Math.random() * colors.length);
const cycleColor = () => {
  pad.style.setProperty("--face", `url("/media/loop-pad.svg#${colors[nextColor]}")`);
  nextColor = (nextColor + 1) % colors.length;
};
cycleColor();
window.addEventListener("click", (event) => {
  if (event.target instanceof Element && event.target.closest("a, button, input, textarea, select")) return;
  cycleColor();
});
if (!reduced) {

  // One 3 + 3 + 5 loop lasts approximately 4.714 seconds.
  const beatsPerLoop = 11;
  const beatMs = 60000 / 140;
  const start = performance.now();
  const tick = () => {
    const elapsed = performance.now() - start;
    const beat = Math.floor(elapsed / beatMs) % beatsPerLoop;
    pad.style.setProperty("--loop-progress", `${290 * (beat + 1) / beatsPerLoop}deg`);
    window.setTimeout(tick, Math.ceil(beatMs - elapsed % beatMs));
  };
  tick();

  const release = () => pad.classList.remove("is-pressed");
  window.addEventListener("pointerdown", (event) => {
    if (event.pointerType === "mouse" && event.button === 0) pad.classList.add("is-pressed");
  });
  window.addEventListener("pointerup", release);
  window.addEventListener("pointercancel", release);
  window.addEventListener("blur", release);
  document.documentElement.addEventListener("pointerleave", release);

  window.addEventListener(
    "pointermove",
    (event) => {
      document.documentElement.style.setProperty("--mx", `${Math.round(event.clientX)}px`);
      document.documentElement.style.setProperty("--my", `${Math.round(event.clientY)}px`);
    },
    { passive: true },
  );

  document.querySelectorAll<HTMLElement>(".frame:not(.media-card .frame)").forEach((frame) => {
    frame.addEventListener("pointermove", (event) => {
      const rect = frame.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      const px = (event.clientX - rect.left) / rect.width - 0.5;
      const py = (event.clientY - rect.top) / rect.height - 0.5;
      frame.style.setProperty("--rx", `${(-py * 6).toFixed(2)}deg`);
      frame.style.setProperty("--ry", `${(px * 8).toFixed(2)}deg`);
      frame.style.setProperty("--gx", `${Math.round((px + 0.5) * 100)}%`);
      frame.style.setProperty("--gy", `${Math.round((py + 0.5) * 100)}%`);
    });
    frame.addEventListener("pointerleave", () => {
      frame.style.setProperty("--rx", "0deg");
      frame.style.setProperty("--ry", "0deg");
    });
  });
}
