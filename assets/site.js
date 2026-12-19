// Paste the App Store link here when the app is live, for example "https://apps.apple.com/app/id123456789".
// Until then the buttons say "coming soon".
const APP_STORE_URL = "";

if (APP_STORE_URL) {
  document.querySelectorAll("[data-store]").forEach((el) => {
    const a = document.createElement("a");
    a.className = el.className;
    a.href = APP_STORE_URL;
    a.textContent = el.dataset.store;
    el.replaceWith(a);
  });
}

// The working home screen on the front page. All times are examples.
const phone = document.querySelector(".phone");
if (phone) {
  const t = JSON.parse(document.getElementById("words").textContent);
  const $ = (s) => phone.querySelector(s);
  const still = matchMedia("(prefers-reduced-motion: reduce)");
  const dur = (m) => (m >= 60 ? Math.floor(m / 60) + " " + t.h + " " : "") + (m % 60) + " min";
  const day = [
    { next: "12:20–12:50", awake: 65, from: "12:31", len: 42, slept: 90, times: ["8:05", "10:20", "12:20", "~14:50", "~17:05", "19:00"] },
    { next: "14:30–15:00", awake: 5, from: "14:40", len: 45, slept: 132, times: ["8:05", "10:20", "12:31", "14:30", "~17:00", "19:00"] },
    { next: "16:40–17:10", awake: 5, from: "16:50", len: 35, slept: 177, times: ["8:05", "10:20", "12:31", "14:40", "16:40", "19:00"] },
    { next: "19:00–19:30", awake: 5, from: "19:10", len: 0, slept: 212, times: ["8:05", "10:20", "12:31", "14:40", "16:50", "19:00"] },
  ];
  let i = 0, asleep = false, frame = 0;

  function draw(min = 0) {
    const d = day[i], now = i + 2, night = i === 3;
    document.body.classList.toggle("night", asleep);
    $(".a").textContent = asleep ? t.asleep : night ? t.bed : t.next;
    $(".b").textContent = asleep ? (night ? t.goodnight : min + " min") : d.next;
    $(".c").textContent = asleep ? t.since + " " + d.from : t.awake + " " + dur(d.awake);
    phone.querySelectorAll(".beads li").forEach((li, n) => {
      li.className = n < now ? "done" : n === now ? "now" : "";
      li.querySelector("i").style.setProperty("--f", n === now && asleep ? (night ? 1 : min / d.len) : 0);
      li.querySelector("span").textContent = n === now && asleep ? d.from : d.times[n];
    });
    const left = 3 - i - (asleep && !night ? 1 : 0);
    $(".slept").textContent = dur(d.slept + min);
    $(".left").textContent = left + " " + (left === 1 ? t.nap : t.naps);
    $(".play").textContent = asleep ? t.playing : t.starts;
    $("button").textContent = asleep ? (night ? t.again : t.woke) : t.fell;
  }

  $("button").addEventListener("click", () => {
    cancelAnimationFrame(frame);
    if (asleep) {
      asleep = false;
      i = (i + 1) % 4;
      return draw();
    }
    asleep = true;
    const { len } = day[i];
    if (still.matches || !len) return draw(len);
    const start = performance.now();
    const tick = (time) => {
      const p = Math.min(1, Math.max(0, time - start) / 4500);
      draw(Math.round(p * len));
      if (p < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
  });
}
