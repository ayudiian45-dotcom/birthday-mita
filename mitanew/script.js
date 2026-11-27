
/* =================================
   CONFIGURATION
================================= */

const CONFIG = {
  pengirim: "From Ayuee",

  wish: [
    "Dear Mita, happy 20th birthday! ♡",

    "Terima kasih udah mau jadi temanku, tempat curhat dan yapping ku. Semoga pertemanan kita juga bisa langgeng nantinya. Bahagia dan sehat selalu, kalau ada apa-apa ko bisa cerita ke aku.",

    "Aku harap aku bisa jadi tempat ceritamu sama kayak aku yang bisa cerita apapun ke ko. Jangan galau, jangan gamon mulu suatu saat pasti ko ketemu dengan lelaki yang lebih lebih baik dari sebelumnya dan laki-laki yang perasaannya lebih besar darimu, semoga one day ko bisa bertemu dengan lelaki seperti yang ko harapkan, svaha",
    
    "Hmm apalagii yaa, yuyurr gabisa merangkai kata-kata tapi aku berdoa yang terbaik untukmu. Semoga kuliah nya lancar dan kita bisa lulus tepat waktu atau bahkan lebih cepat astungkara",

    "Pokoknya makasih untuk semuanya, semoga walaupun ko berkelana diluar sana ko ga lupaa dengan akuu yachhh. Semoga kita bisa main lagi heheheh. Sorry ya kalo aku ada salah sama mu ataupun perkataan maupun perbuatan yang buat mu ga nyaman selama berteman sama aku",
    
    "Tapiii ak senang kok bisa punya teman kayak muuu, makasiii yachhhh.",
    
    "Sekalii lagii happy birthdayyy yang ke 20 tahunn yachhhhhhh. Semoga apapun keinginan mu bisa tuhan kabulkan di waktu yang tepattt. Fokus sama kuliahnya jangan mikirin cowo muluu, tetap jadi mita yang ceria dan mita yang aku kenall",

    "Semoga makin cantik, makin pinterr, makin baikk, sayang sama orang tua, semakin dekat dengan tuhan dan menjadi kebanggaan dikeluargamuu, astungkaraa",

    "Semoga di usia yang baru ini, selalu dikelilingi hal-hal yang baik yaaash."
  ],

    foto: [
  { src: "foto1.jpeg", caption: "♡" },
  { src: "foto2.jpeg", caption: "♡" },
  { src: "foto3.jpeg", caption: "♡" },
  { src: "foto4.jpeg", caption: "♡" },
  { src: "foto5.jpeg", caption: "♡" },
  { src: "foto6.jpeg", caption: "♡" },
  { src: "foto7.jpeg", caption: "♡" },
  { src: "foto8.jpeg", caption: "♡" },
  { src: "foto9.jpeg", caption: "♡" },
  { src: "foto10.jpeg", caption: "♡" }
]
};


/* =================================
   ELEMENTS & UTILITIES
================================= */

const $ = selector => document.querySelector(selector);

function countUp() {
  const ageNumber = $("#ageNumber");

  let currentNumber = 1;
  const targetNumber = 20;

  ageNumber.textContent = currentNumber;

  const counter = setInterval(() => {
    currentNumber++;

    ageNumber.textContent = currentNumber;

    if (currentNumber >= targetNumber) {
      clearInterval(counter);
      ageNumber.classList.add("finished");
    }
  }, 120);
}

const reduce = window.matchMedia(
  "(prefers-reduced-motion: reduce)"
).matches;

const intro = $("#intro");
const main = $("#mainContent");
const openBtn = $("#openBtn");

const audio = $("#bgm");
const musicBtn = $("#musicBtn");


/* =================================
   OPENING
================================= */

audio.volume = 0.5;

openBtn.addEventListener("click", () => {
  intro.classList.add("hide");

  setTimeout(() => {
    intro.hidden = true;
    main.classList.remove("hidden");

    countUp();

    musicBtn.classList.remove("hidden");

    audio.play().catch(() => {
      musicBtn.textContent = "♪";
    });

  }, 800);
});

/* =================================
   MUSIC CONTROL
================================= */

musicBtn.addEventListener("click", () => {
  if (audio.paused) {
    audio.play().catch(() => {});
  } else {
    audio.pause();
  }
});

audio.addEventListener("play", () => {
  musicBtn.textContent = "♫";
  musicBtn.title = "Pause music";
});

audio.addEventListener("pause", () => {
  musicBtn.textContent = "♪";
  musicBtn.title = "Play music";
});


/* =================================
   GALLERY
================================= */

const gallery = $("#gallery");

const rotations = [-3, 2, -2, 3];

gallery.innerHTML = CONFIG.foto.map((foto, index) => `
  <div class="photo-card"
       style="--rotate:${rotations[index % 4]}deg">

    <img
      src="${foto.src}"
      alt="${foto.caption}"
      loading="lazy"
    >

    <p>${foto.caption}</p>

  </div>
`).join("");


/* =================================
   LETTER CONTENT
================================= */

const letterContent = $("#letterContent");

const signature = $("#signature");
const closingName = $("#closingName");

signature.textContent = "With love, " + CONFIG.pengirim;
closingName.textContent = CONFIG.pengirim;


/* =================================
   TYPEWRITER EFFECT
================================= */

let hasTyped = false;
let skipTyping = false;

function showFullLetter() {
  letterContent.classList.remove("typing");
  letterContent.innerHTML = "";

  CONFIG.wish.forEach(text => {
    const p = document.createElement("p");
    p.textContent = text;
    letterContent.appendChild(p);
  });
}

async function typeLetter() {
  if (hasTyped) return;

  hasTyped = true;

  if (reduce) {
    showFullLetter();
    return;
  }

  letterContent.innerHTML = "";
  letterContent.classList.add("typing");

  for (const text of CONFIG.wish) {
    const p = document.createElement("p");

    letterContent.appendChild(p);

    for (const char of text) {
      if (skipTyping) {
        showFullLetter();
        return;
      }

      p.textContent += char;

      await new Promise(resolve =>
        setTimeout(resolve, 30)
      );
    }

    await new Promise(resolve =>
      setTimeout(resolve, 350)
    );
  }

  letterContent.classList.remove("typing");
}


/* Surat mulai mengetik saat terlihat */
const letter = $(".letter");

const letterObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      typeLetter();
      letterObserver.disconnect();
    }
  });
}, {
  threshold: 0.25
});

letterObserver.observe(letter);


/* Klik surat untuk menyelesaikan ketikan */
letter.addEventListener("click", () => {
  skipTyping = true;
  showFullLetter();
});


/* =================================
   SCROLL BUTTON
================================= */

document.querySelectorAll(".scroll-btn").forEach(button => {
  button.addEventListener("click", () => {
    const target = document.getElementById(
      button.dataset.target
    );

    if (target) {
      target.scrollIntoView({
        behavior: reduce ? "auto" : "smooth"
      });
    }
  });
});


/* =================================
   REVEAL ANIMATION
================================= */

const sections = document.querySelectorAll(".section");

if (!reduce) {
  const revealObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        revealObserver.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.12
  });

  sections.forEach(section => {
    section.classList.add("reveal");
    revealObserver.observe(section);
  });
}


/* =================================
   CURSOR SPARKLE
================================= */

let lastSpark = 0;

window.addEventListener("pointermove", e => {
  if (reduce || e.pointerType !== "mouse") return;

  const now = performance.now();

  if (now - lastSpark < 45) return;

  lastSpark = now;

  const spark = document.createElement("span");

  spark.className = "spark";

  spark.textContent =
    Math.random() > 0.5 ? "✦" : "♡";

  const colors = [
    "#d99aaa",
    "#e8b8c5",
    "#c5a2b1",
    "#ffffff"
  ];

  spark.style.left = `${e.clientX}px`;
  spark.style.top = `${e.clientY}px`;

  spark.style.color =
    colors[Math.floor(Math.random() * colors.length)];

  document.body.appendChild(spark);

  setTimeout(() => {
    spark.remove();
  }, 800);
});


/* =================================
   POINTER HOVER FEEDBACK
================================= */

document.querySelectorAll(
  "button, .photo-card, .intro-card, .letter"
).forEach(element => {

  element.addEventListener("pointerenter", () => {
    if (element.matches(":hover")) {
      element.style.cursor = "pointer";
    }
  });

});


/* =================================
   REVEAL CSS CLASS
================================= */

const revealStyle = document.createElement("style");

revealStyle.textContent = `
  .reveal {
    opacity: 0;
    transform: translateY(30px);
    transition:
      opacity .9s ease,
      transform .9s ease;
  }

  .reveal.visible {
    opacity: 1;
    transform: translateY(0);
  }

  @media (prefers-reduced-motion: reduce) {
    .reveal {
      opacity: 1;
      transform: none;
    }
  }
`;

document.head.appendChild(revealStyle);