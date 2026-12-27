/* =====================================================
   EDIT EVERYTHING HERE
   Keep the quotes and commas. Use \n for a new line.
   Photos go in the "images" folder, music in "music".
   File names are case-sensitive on GitHub.
   ===================================================== */
const CONFIG = {
  heading: "To Our Beautiful and Loving Lovely Agnes",
  greeting: "Happy Birthday! ❤️",
  motherName: "Agnes",
  music: "music/birthday.mp3",

  // Seven letters. "photo" is optional: e.g. "images/letter1.jpg" or ""
  letters: [
    { from: "Amani", photo: "", message: "You carried so much and still found room to smile for us. I see it now, and I am grateful. Have the most beautiful birthday." },
    { from: "Shishi", photo: "", message: "Aunty Sister Doctor, thank you for playing so many roles in my life. I am truly blessed to have you. You rock. Happy Birthday. May you live LONG" },
    { from: "Pauline", photo: "", message: "Happy Birthday to the most amazing, loving, diligent, smart, sister that God blessed me with ❤️." },
    { from: "Shosho", photo: "", message: "Thank you for your patience, your wisdom and your open arms. Home is wherever you are." },
    { from: "Manasseh", photo: "", message: "You have a way of knowing when we need you before we say a word. Today, let us take care of you." },
    { from: "Favour", photo: "", message: "Happy Birthday to the best aunt. Hope your day is as bright and special as you are." }
  ],

  // Add or remove lines as you like
  photos: [ 
    { src: "D:\ Users\ PC\ Downloads\ Mummy photo website stuff\ Photo 5.jpeg", caption: ""},
    { src: "D:\ Users\ PC\ Downloads\ Mummy photo website stuff\ Photo 1.jpeg", caption: "" },
    { src: "D:\ Users\ PC\ Downloads\ Mummy photo website stuff\ Photo 2.jpeg", caption: "" },
    { src: "D:\ Users\ PC\ Downloads\ Mummy photo website stuff\ Photo 3.jpeg", caption: "" },
    { src: "D:\ Users\ PC\ Downloads\ Mummy photo website stuff\ Photo 4.jpeg", caption: "" },
    { src: "D:\ Users\ PC\ Downloads\ Mummy photo website stuff\ Photo 5.jpeg", caption: ""},
    { src: "D:\ Users\ PC\ Downloads\ Mummy photo website stuff\ Photo 6.jpeg", caption: ""},
    { src: , caption: ""}  
  ],

  reasons: [
    ["Your unconditional love", "You love us on our good days and our hard ones, without keeping score."],
    ["Your strength and sacrifices", "You gave up more than we will ever know so that we could have more."],
    ["The warmth you bring", "A room feels like home the moment you walk into it."],
    ["Your beautiful heart", "Your kindness teaches us how to treat the world."],
    ["How you make us special", "In countless small ways, you hold our family together."]
  ],

  tribute: "Dear Agnes,You are the garden we grew up in. You gave us roots when we needed to feel safe and sunlight when we needed to grow. Today we celebrate you: your heart, your strength and every year of your wonderful life.",
  signoff: "We love you, always. Your whole family ❤️"
};

/* ===== Site code (no need to edit below) ===== */
const $ = id => document.getElementById(id);
const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
const make = (tag, cls, text) => {
  const el = document.createElement(tag);
  if (cls) el.className = cls;
  if (text) el.textContent = text;
  return el;
};

// A photo that falls back to a soft placeholder if the file is missing
function photo(src, alt) {
  const fallback = () => make("span", "placeholder", "🌷 A memory will bloom here");
  if (!src) return fallback();
  const img = make("img");
  img.alt = alt;
  img.onerror = () => img.replaceWith(fallback());
  img.src = src;
  return img;
}

$("heading").textContent = CONFIG.heading;
$("greeting").textContent = CONFIG.greeting;
$("tribute").textContent = CONFIG.tribute;
$("signoff").textContent = CONFIG.signoff;

// Flowers drawn in SVG
const flower = color => `<svg viewBox="0 0 60 110"><path d="M30 40V110M30 85q-18-2-20-18q17 0 20 18" stroke="#7d9b76" stroke-width="3" fill="#9cb894"/>${[0,60,120,180,240,300].map(a => `<ellipse cx="30" cy="17" rx="10" ry="16" fill="${color}" transform="rotate(${a} 30 30)"/>`).join("")}<circle cx="30" cy="30" r="8" fill="#c9a45c"/></svg>`;
document.querySelectorAll(".garden").forEach(g => {
  g.innerHTML = ["#e98ba8","#b9a3e3","#f4b6c2","#c4567a","#f4b6c2","#b9a3e3","#e98ba8"].map(flower).join("");
});

// Petals, sparkles and butterflies
function scatter(count, cls, text) {
  for (let i = 0; i < count; i++) {
    const el = make("span", cls, cls === "fly" ? "" : text);
    if (cls === "fly") el.append(make("i", "", "🦋"));
    el.style.left = Math.random() * 90 + "%";
    if (cls !== "petal") el.style.top = Math.random() * 85 + "%";
    el.style.animationDelay = -Math.random() * 15 + "s";
    if (cls === "petal") el.style.animationDuration = 9 + Math.random() * 9 + "s";
    $("sky").append(el);
  }
}
if (!calm) { scatter(14, "petal"); scatter(16, "spark", "✦"); scatter(4, "fly"); }

$("begin").onclick = () => $("letters").scrollIntoView();

// Envelopes and letters
CONFIG.letters.forEach(letter => {
  const env = make("button", "envelope");
  env.setAttribute("aria-label", "Open the letter from " + letter.from);
  env.append(make("span", "flap"), make("span", "seal", "♥"), make("span", "name", letter.from));
  env.onclick = () => {
    if (env.classList.contains("open")) return;
    env.classList.add("open");
    setTimeout(() => {
      $("letterPhoto").replaceChildren(...(letter.photo ? [photo(letter.photo, "Photo from " + letter.from)] : []));
      $("letterTo").textContent = "Dear " + CONFIG.motherName + ",";
      $("letterText").textContent = letter.message;
      $("letterFrom").textContent = "With love, " + letter.from;
      $("letter").showModal();
    }, calm ? 0 : 700);
  };
  $("envelopes").append(env);
});
$("letter").addEventListener("close", () => document.querySelectorAll(".open").forEach(e => e.classList.remove("open")));

// Gallery and large view (buttons, arrow keys or swipe)
let current = 0;
function show(i) {
  current = (i + CONFIG.photos.length) % CONFIG.photos.length;
  const p = CONFIG.photos[current];
  $("viewerPhoto").replaceChildren(photo(p.src, p.caption || "Family photograph"));
  $("viewerCaption").textContent = p.caption || "";
  if (!calm) $("viewerPhoto").animate([{ opacity: 0 }, { opacity: 1 }], 500);
}
CONFIG.photos.forEach((p, i) => {
  const card = make("button", "polaroid");
  const frame = make("span", "frame");
  frame.append(photo(p.src, p.caption || "Family photograph"));
  card.append(frame, make("span", "", p.caption));
  card.onclick = () => { show(i); $("viewer").showModal(); };
  $("gallery").append(card);
});
$("prev").onclick = () => show(current - 1);
$("next").onclick = () => show(current + 1);
$("viewer").addEventListener("keydown", e => {
  if (e.key === "ArrowLeft") show(current - 1);
  if (e.key === "ArrowRight") show(current + 1);
});
let startX = 0;
$("viewer").addEventListener("touchstart", e => startX = e.touches[0].clientX, { passive: true });
$("viewer").addEventListener("touchend", e => {
  const moved = e.changedTouches[0].clientX - startX;
  if (Math.abs(moved) > 50) show(current + (moved < 0 ? 1 : -1));
});

// Close buttons and tapping outside
document.querySelectorAll("dialog").forEach(d => {
  d.querySelector(".close").onclick = () => d.close();
  d.addEventListener("click", e => {
    const r = d.getBoundingClientRect();
    if (e.target === d && (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom)) d.close();
  });
});

// Gratitude cards
CONFIG.reasons.forEach(([title, text]) => {
  const card = make("button", "reason");
  const bud = make("b", "", "🌷");
  const message = make("span", "", text);
  message.hidden = true;
  card.setAttribute("aria-expanded", "false");
  card.append(bud, make("span", "", title), message);
  card.onclick = () => {
    message.hidden = !message.hidden;
    bud.textContent = message.hidden ? "🌷" : "🌸";
    card.setAttribute("aria-expanded", String(!message.hidden));
  };
  $("reasons").append(card);
});

// Confetti
function confetti() {
  if (calm) return;
  const colors = ["#c4567a", "#c9a45c", "#b9a3e3", "#f4b6c2", "#fff"];
  for (let i = 0; i < 90; i++) {
    const c = make("span", "confetti");
    c.style.left = Math.random() * 100 + "%";
    c.style.background = colors[i % colors.length];
    c.style.animationDelay = Math.random() * 1.5 + "s";
    c.onanimationend = () => c.remove();
    $("sky").append(c);
  }
}
$("celebrate").onclick = confetti;
if ("IntersectionObserver" in window) {
  new IntersectionObserver((entries, watcher) => {
    if (entries[0].isIntersecting) { confetti(); watcher.disconnect(); }
  }, { threshold: 0.4 }).observe($("finale"));
}
$("revisit").onclick = () => {
  document.querySelectorAll('.reason[aria-expanded="true"]').forEach(c => c.click());
  $("top").scrollIntoView();
};

// Music: only starts when the button is tapped
const audio = new Audio();
audio.preload = "none";
audio.loop = true;
audio.src = CONFIG.music;
audio.volume = 0.5;
const label = () => {
  $("play").textContent = audio.paused ? "▶ Music" : "❚❚ Pause";
  $("play").setAttribute("aria-pressed", String(!audio.paused));
};
audio.onplay = audio.onpause = label;
$("play").onclick = () => {
  $("musicNote").textContent = "";
  if (!audio.paused) return audio.pause();
  audio.play().catch(() => {
    label();
    $("musicNote").textContent = "Music isn’t available yet.";
    audio.load();
  });
};
$("volume").oninput = e => audio.volume = e.target.value;
