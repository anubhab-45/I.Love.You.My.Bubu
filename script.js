/* =====================================================
   CONFIG — সব লেখা আর ফাইলের নাম শুধু এখানেই বদলাও।
   ✏️ চিহ্ন দেওয়া জায়গাগুলো নিজের কথায় লেখো।
   GitHub-এ ফাইলের নাম case-sensitive!
   ===================================================== */
const CONFIG = {
  files: {
    video:  "BUBU sorry.mp4",
    poster: "photo.1.jpeg",
    song:   "sorry bubu gaan.mp4",
    voice:  "voice .mp3",
    music:  "tum_se_hi_flute.mp3"
  },
  intro: { line: "বুবু, একটু সময় দেবে?", button: "ভেতরে এসো" },
  apology: {
    title: "আমি সরি, বুবু",
    lines: [                      // ✏️ ঠিক কী ভুল করেছিলে সেটা লেখো
      "ভুলটা আমার। পুরোটাই আমার।",
      "আমার ব্যবহারে তুমি কষ্ট পেয়েছ, এটা ভাবলেই খারাপ লাগছে।",
      "তোমার মন খারাপ করাটা একদম স্বাভাবিক।",
      "আমি শুধু মুখে না, কাজে ঠিক করতে চাই।"
    ]
  },
  timeline: {
    title: "আমাদের গল্প",
    items: [                      // ✏️ ছবি আর ক্যাপশন
      { src: "photo.1.jpeg", caption: "যেদিন সব শুরু হল" },
      { src: "photo.2.jpeg", caption: "তোমার এই হাসিটা" }
    ]
  },
  video: { title: "তোমাকে কিছু বলার ছিল", missing: "ভিডিওটা পাওয়া যায়নি।" },
  song:  { title: "এই গানটা তোমার জন্য", missing: "গানের ভিডিওটা পাওয়া যায়নি।" },
  voice: { title: "আমার গলায় শোনো", label: "হেডফোন লাগিয়ে শোনো", missing: "ভয়েস নোটটা পাওয়া যায়নি।" },
  reasons: {
    title: "তুমি কেন এত স্পেশাল",
    hint: "কার্ডগুলোতে টোকা দাও",
    items: [                      // ✏️ ৬টা সত্যিকারের কারণ
      "আমি চুপ থাকলেও তুমি বুঝে যাও কিছু একটা হয়েছে।",
      "তোমার সাথে কথা বললে সারাদিনের ক্লান্তি কমে যায়।",
      "ছোট ছোট জিনিসে তুমি যে খুশি হও, ওটা দেখতে ভালো লাগে।",
      "আমার ভুল হলে তুমি সোজাসুজি বলো।",
      "আমার স্বপ্নগুলো তুমি মন দিয়ে শোনো।",
      "তোমার কাছে আমি যেমন, তেমনই থাকতে পারি।"
    ]
  },
  promises: {
    title: "আমি কথা দিচ্ছি",
    items: [                      // ✏️ যেটা রাখতে পারবে সেটাই লেখো
      "রাগ হলেও তোমার কথা আগে পুরোটা শুনব।",
      "ভুল করলে অজুহাত না দিয়ে মেনে নেব।",
      "ব্যস্ত থাকলে আগে থেকে জানিয়ে দেব।",
      "তোমার খারাপ লাগাকে ছোট করে দেখব না।"
    ]
  },
  finale: {
    question: "এবার বলো, মাফ করবে?",
    yes: "মাফ করলাম",
    no: "মাফ করব না",
    teases: ["আরে, ধরতে পারলে না!", "আরেকবার ভেবে দেখো না...", "ওই বড় বোতামটা কিন্তু ডাকছে", "বোতামটাও চায় না তুমি রাগ করে থাকো"],
    later: "আমার আরেকটু সময় লাগবে",
    laterMsg: "ঠিক আছে বুবু। যত সময় লাগে নাও, আমি আছি।",
    message: "থ্যাঙ্ক ইউ বুবু। তোমাকে খুব ভালোবাসি। কথাগুলো আমি রাখব।",
    dateTitle: "এবার একটা ডেট পাওনা",
    datePlan: "তোমার পছন্দের জায়গায়, তোমার পছন্দের খাবার। দিনটা তুমি ঠিক করবে।"  // ✏️
  },
  music: { play: "♪ গান চালাও", pause: "❚❚ গান থামাও" }
};

/* ---------- helpers ---------- */
const $ = id => document.getElementById(id);
const el = (tag, cls, text) => {
  const node = document.createElement(tag);
  if (cls) node.className = cls;
  if (text) node.textContent = text;
  return node;
};
const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
const url = path => encodeURI(path);   // নামে space থাকলেও চলবে

document.querySelectorAll("[data-t]").forEach(node => {
  node.textContent = node.dataset.t.split(".").reduce((obj, key) => obj[key], CONFIG);
});

/* ---------- content ---------- */
CONFIG.apology.lines.forEach(line => $("apologyLines").append(el("p", "", line)));

CONFIG.timeline.items.forEach(item => {
  const li = el("li", "reveal"), fig = el("figure", "photo"), img = el("img");
  img.loading = "lazy";
  img.alt = "আমাদের ছবি: " + item.caption;
  img.src = url(item.src);
  fig.append(img, el("figcaption", "", item.caption));
  li.append(fig);
  $("timeline").append(li);
});

CONFIG.reasons.items.forEach((reason, i) => {
  const card = el("button", "card"), inner = el("span", "inner");
  const front = el("span", "face front", (i + 1).toLocaleString("bn-BD"));
  const back = el("span", "face back", reason);
  back.setAttribute("aria-hidden", "true");
  inner.append(front, back);
  card.append(inner);
  card.onclick = () => {
    const open = card.classList.toggle("flipped");
    front.setAttribute("aria-hidden", open);
    back.setAttribute("aria-hidden", !open);
  };
  $("cards").append(card);
});

/* ---------- hearts ---------- */
function hearts(x, y, count, spread) {
  if (calm) return;
  for (let i = 0; i < count; i++) {
    const h = el("span", "heart", "♥");
    h.style.cssText = `left:${x}px;top:${y}px;font-size:${12 + Math.random() * 20}px;
      --x:${(Math.random() - .5) * spread}px;--y:${-Math.random() * spread - 40}px;--time:${1 + Math.random() * 1.5}s`;
    h.setAttribute("aria-hidden", "true");
    document.body.append(h);
    setTimeout(() => h.remove(), 2600);
  }
}

CONFIG.promises.items.forEach(text => {
  const li = el("li"), label = el("label"), box = el("input");
  box.type = "checkbox";
  box.onchange = () => {
    if (!box.checked) return;
    const r = box.getBoundingClientRect();
    hearts(r.left, r.top, 7, 120);
  };
  label.append(box, el("span", "", text));
  li.append(label);
  $("promises").append(li);
});

/* ---------- intro, scroll reveal, parallax ---------- */
$("story").inert = true;
$("enter").onclick = () => {
  $("intro").classList.add("gone");
  document.body.classList.remove("locked");
  $("story").inert = false;
  $("musicBtn").hidden = false;
  scrollTo(0, 0);
};

if ("IntersectionObserver" in window) {
  document.documentElement.classList.add("js");
  const watcher = new IntersectionObserver(entries => entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("show");
      watcher.unobserve(entry.target);
    }
  }), { threshold: 0.05 });
  document.querySelectorAll(".reveal").forEach(node => watcher.observe(node));
}

if (!calm) addEventListener("scroll", () => requestAnimationFrame(() => {
  document.querySelector(".glow").style.setProperty("--shift", scrollY * 0.04 + "px");
}), { passive: true });

/* ---------- media ---------- */
const video = $("video"), voice = $("voice"), bgm = $("bgm"), musicBtn = $("musicBtn");
video.poster = url(CONFIG.files.poster);
video.src = url(CONFIG.files.video);
voice.src = url(CONFIG.files.voice);
bgm.src = url(CONFIG.files.music);
bgm.volume = 0.35;

function showMissing(id, text) { $(id).textContent = text; $(id).hidden = false; }
const song = $("song");
song.onerror = () => showMissing("songMissing", CONFIG.song.missing);
song.src = url(CONFIG.files.song) + "#t=0.1";   // প্রথম ফ্রেমটাই কভার

// একটা কিছু চললে বাকি সব থেমে যাবে
document.addEventListener("play", e => {
  document.querySelectorAll("video, audio").forEach(m => { if (m !== e.target) m.pause(); });
}, true);
video.onerror = () => showMissing("videoMissing", CONFIG.video.missing);
voice.onerror = () => showMissing("voiceMissing", CONFIG.voice.missing);

const toggle = media => media.paused ? media.play().catch(() => {}) : media.pause();

$("videoPlay").onclick = () => { video.controls = true; toggle(video); };
video.onplay = () => { $("videoPlay").hidden = true; song.pause(); voice.pause(); bgm.pause(); };
video.onpause = video.onended = () => { $("videoPlay").hidden = false; };

for (let i = 0; i < 34; i++) {
  const bar = el("i");
  bar.style.setProperty("--h", 8 + Math.abs(Math.sin(i * 1.7)) * 32 + "px");
  bar.style.setProperty("--d", -(i % 7) * 0.13 + "s");
  $("wave").append(bar);
}
const clock = s => Math.floor(s / 60) + ":" + String(Math.floor(s % 60)).padStart(2, "0");
const voiceState = on => {
  $("voicePlay").classList.toggle("playing", on);
  $("voicePlay").setAttribute("aria-label", on ? "ভয়েস নোট থামাও" : "ভয়েস নোট চালাও");
  document.querySelector(".player").classList.toggle("on", on);
};
$("voicePlay").onclick = () => toggle(voice);
voice.onplay = () => { song.pause(); video.pause(); bgm.pause(); voiceState(true); };
voice.onpause = voice.onended = () => voiceState(false);
voice.ontimeupdate = () => {
  $("voiceTime").textContent = clock(voice.currentTime);
  if (voice.duration) $("seek").value = voice.currentTime / voice.duration * 100;
};
$("seek").oninput = e => { if (voice.duration) voice.currentTime = e.target.value / 100 * voice.duration; };

musicBtn.textContent = CONFIG.music.play;
musicBtn.onclick = () => {
  if (bgm.paused) { song.pause(); video.pause(); voice.pause(); }
  toggle(bgm);
};
const musicState = () => {
  musicBtn.textContent = bgm.paused ? CONFIG.music.play : CONFIG.music.pause;
  musicBtn.setAttribute("aria-pressed", !bgm.paused);
};
bgm.onplay = bgm.onpause = musicState;

/* ---------- finale ---------- */
const yes = $("yes"), no = $("no"), arena = $("arena");
let misses = 0, lastRun = 0;
let decisionNotificationSent = false;

// পাঠানো decision email — GitHub Pages-এর জন্য FormSubmit ব্যবহার করা হচ্ছে।
async function sendDecisionNotification(decision) {
  if (decisionNotificationSent) return;
  decisionNotificationSent = true;

  const submittedAt = new Date().toLocaleString("en-IN", {
    dateStyle: "medium",
    timeStyle: "short",
    timeZone: "Asia/Kolkata"
  });

  try {
    const response = await fetch("https://formsubmit.co/ajax/anubhabmgpt889@gmail.com", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Accept": "application/json"
      },
      body: JSON.stringify({
        name: "Bubu's decision",
        _subject: "Bubu has made a decision",
        decision,
        submitted_at: submittedAt,
        message: "Decision: " + decision + "\\nTime: " + submittedAt
      })
    });

    const data = await response.json().catch(() => ({}));
    if (String(data.success) !== "true") {
      decisionNotificationSent = false;
      console.warn("Decision email was not accepted:", data.message || response.status);
    }
  } catch (error) {
    decisionNotificationSent = false;
    console.warn("Could not send decision email:", error);
  }
}

function runAway(e) {
  e.preventDefault();
  if (Date.now() - lastRun < 300) return;   // এক টাচে একবারই
  lastRun = Date.now();
  misses++;
  const scale = Math.min(1 + misses * 0.1, 1.7);
  yes.style.transform = `scale(${scale})`;
  yes.style.left = "12%";
  yes.style.top = "40%";
  // "না" বোতাম উপরে বা নিচের ফাঁকা জায়গায় যায়, "হ্যাঁ"-কে ঢাকে না
  const maxX = arena.clientWidth - no.offsetWidth;
  const band = misses % 2 ? 0 : arena.clientHeight - no.offsetHeight - 24;
  no.style.left = Math.random() * maxX + "px";
  no.style.top = band + Math.random() * 24 + "px";
  const list = CONFIG.finale.teases;
  $("tease").textContent = list[(misses - 1) % list.length];
}
["pointerenter", "pointerdown", "click"].forEach(type => no.addEventListener(type, runAway));
no.addEventListener("touchstart", runAway, { passive: false });

yes.onclick = () => {
  sendDecisionNotification(CONFIG.finale.yes);
  arena.hidden = $("later").hidden = $("tease").hidden = $("laterMsg").hidden = true;
  $("after").hidden = false;
  $("after").focus();
  for (let i = 0; i < 5; i++) {
    setTimeout(() => hearts(innerWidth * Math.random(), innerHeight * 0.85, 18, 320), i * 350);
  }
};
$("later").onclick = () => {
  $("laterMsg").textContent = CONFIG.finale.laterMsg;
  sendDecisionNotification(CONFIG.finale.later);
};
