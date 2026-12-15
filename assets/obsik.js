(() => {
  const sprite = document.getElementById("obsik");
  const toggle = document.getElementById("obsik-toggle");
  const reduced = matchMedia("(prefers-reduced-motion: reduce)");
  const key = "riotmine.obsik";
  const clips = {
    idle: {row: 0, count: 6, interval: 180},
    right: {row: 1, count: 8, interval: 85},
    left: {row: 2, count: 8, interval: 85},
    wave: {row: 3, count: 4, interval: 150},
    jump: {row: 4, count: 5, interval: 135},
  };
  let x = 12;
  let phase = "idle";
  let direction = 1;
  let elapsed = 0;
  let previous = 0;
  let request = 0;
  let gesture = "jump";
  let finishedRun = false;
  let idleFor = 3500;

  try { toggle.checked = localStorage.getItem(key) !== "off"; } catch {}
  toggle.closest("label").hidden = false;

  function draw(clip, time = 0) {
    const frame = Math.floor(time / clip.interval) % clip.count;
    sprite.style.backgroundPosition = `${frame / 7 * 100}% ${clip.row / 10 * 100}%`;
    sprite.style.transform = `translateX(${Math.round(x)}px)`;
  }

  function loop(now) {
    const delta = previous ? Math.min(50, now - previous) : 0;
    previous = now;
    elapsed += delta;
    if (phase === "idle" && elapsed >= idleFor) {
      phase = finishedRun ? gesture : direction > 0 ? "right" : "left";
      elapsed = 0;
    }
    if (phase === "right" || phase === "left") {
      const end = Math.max(12, innerWidth - sprite.offsetWidth - 12);
      x = Math.max(12, Math.min(end, x + direction * delta * .19));
      if (x === (direction > 0 ? end : 12)) {
        direction *= -1;
        finishedRun = true;
        phase = "idle";
        idleFor = 1300;
        elapsed = 0;
      }
    } else if (phase === "jump" || phase === "wave") {
      if (elapsed >= clips[phase].count * clips[phase].interval) {
        gesture = phase === "jump" ? "wave" : "jump";
        finishedRun = false;
        phase = "idle";
        idleFor = 6500;
        elapsed = 0;
      }
    }
    draw(clips[phase], phase === "idle" ? Math.min(elapsed % 2200, 1000) : elapsed);
    request = requestAnimationFrame(loop);
  }

  function synchronize() {
    cancelAnimationFrame(request);
    previous = 0;
    const paused = document.hidden || Boolean(document.querySelector("dialog[open]"));
    sprite.hidden = !toggle.checked || paused;
    if (sprite.hidden) return;
    x = reduced.matches ? 12 : Math.min(x, Math.max(12, innerWidth - sprite.offsetWidth - 12));
    if (reduced.matches) draw(clips.idle);
    else request = requestAnimationFrame(loop);
  }

  toggle.addEventListener("change", () => {
    try { localStorage.setItem(key, toggle.checked ? "on" : "off"); } catch {}
    synchronize();
  });
  const observer = new MutationObserver(synchronize);
  for (const dialog of document.querySelectorAll("dialog")) observer.observe(dialog, {
    attributes: true, attributeFilter: ["open"]
  });
  document.addEventListener("visibilitychange", synchronize);
  reduced.addEventListener("change", synchronize);
  addEventListener("resize", synchronize);
  synchronize();
})();
