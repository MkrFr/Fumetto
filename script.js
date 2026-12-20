const chapters = [
  {
    num: "01",
    pages: "Pagg. 1–5",
    title: "Venerdì, 17:42",
    desc: "Una telefonata interrompe la fine di un corso all’EUR. Ampera Energia è sotto attacco: quindici monitor rossi e una nota che parla del firmware della serie R-40."
  },
  {
    num: "02",
    pages: "Pagg. 6–10",
    title: "La scena del crimine è fatta di log",
    desc: "Nella war room alle sette del mattino Marco e Leo ricostruiscono la timeline. Scoprono che l’intrusione non è iniziata ieri: dura da undici mesi."
  },
  {
    num: "03",
    pages: "Pagg. 11–15",
    title: "Il clic delle 18:00",
    desc: "Una mail su misura arrivata un venerdì sera. Non si cerca un colpevole, ma un testimone: lo spear phishing colpisce il momento di stanchezza."
  },
  {
    num: "04",
    pages: "Pagg. 16–20",
    title: "Il relè che rispondeva da solo",
    desc: "Tra profili pubblici e Shodan emerge un dispositivo esposto nella valle dell’Aniene. La data della prima apparizione coincide con gli accessi."
  },
  {
    num: "05",
    pages: "Pagg. 21–25",
    title: "Il falso mito della password",
    desc: "Porte interne spalancate, buffer overflow e credenziali di alto livello usate in piena notte. Qualcuno sta depistando l’indagine?"
  },
  {
    num: "06",
    pages: "Pagg. 26–30",
    title: "Quello che il dispositivo si porta dentro",
    desc: "Sul bancone del laboratorio un relè R-40 viene aperto: porte JTAG scoperte, password hardcoded e una firma autentica alle 03:14."
  },
  {
    num: "07",
    pages: "Pagg. 31–35",
    title: "La lista degli ingredienti",
    desc: "Entra in gioco la SBOM della R-40: una libreria vulnerabile nota da tempo era stata rinviata perché considerata solo «rischio medio»."
  },
  {
    num: "08",
    pages: "Pagg. 36–40",
    title: "Il numero che inganna",
    desc: "CVSS v4.0 e la metrica Safety: la differenza tra una serratura rotta su un ripostiglio e la stessa serratura sulla gabbia di una tigre."
  },
  {
    num: "09",
    pages: "Pagg. 41–44",
    title: "Il rumore che copre",
    desc: "Il ransomware è solo un diversivo. Una visita alla centrale idroelettrica sull’Aniene e un’analisi dei backup portano alla svolta."
  },
  {
    num: "10",
    pages: "Pagg. 45–50",
    title: "Safety requires Security",
    desc: "Il confronto finale nella war room vuota e la scelta dell’azienda. Perché dietro ogni riga di codice, al Livello Zero, c’è sempre qualcuno."
  }
];

const characters = [
  {
    name: "Marco",
    role: "Consulente & Investigatore",
    img: "Personaggio Marco.jpeg",
    bio: "Cinquant’anni, sguardo calmo e ironia asciutta. Formatore di cybersecurity industriale, guida l’indagine con un pennarello in mano e una regola ferrea: prima osservare, poi decidere."
  },
  {
    name: "Leo",
    role: "Giovane Analista",
    img: "Personaggio Leo.jpeg",
    bio: "Ventiquattro anni, capelli ribelli, zaino pieno di cavi e tanta voglia di dimostrare il proprio valore. È la voce curiosa del lettore e scopre sul campo il peso di ogni gesto."
  },
  {
    name: "Elena Vasari",
    role: "CISO di Ampera Energia",
    img: "Personaggio Elena Vasari.jpeg",
    bio: "Responsabile della sicurezza informatica. È lei a fare la telefonata delle 17:42 e ad avere il coraggio di non staccare la corrente mentre l’azienda è nel panico."
  },
  {
    name: "Sara Nkemba",
    role: "Responsabile Conformità",
    img: "Personaggio Sara Nkemba.jpeg",
    bio: "Precisa e determinata. Mesi prima dell’attacco aveva insistito per centralizzare i log e compilare la SBOM della serie R-40. La sua cartellina cambia il corso della storia."
  },
  {
    name: "Renzo Baldi",
    role: "Architetto Firmware",
    img: "Personaggio Renzo Baldi Mautentore.jpeg",
    bio: "In azienda da vent’anni, ha scritto metà del codice di Ampera. Disincantato, protettivo verso i suoi dispositivi e molto più attento ai dettagli di quanto voglia far credere."
  },
  {
    name: "Matteo Baldi",
    role: "Tecnico sul campo",
    img: "Personaggio Matteo Baldi.jpeg",
    bio: "Giovane tecnico dal sorriso aperto e dalla tuta blu con la targhetta «M. BALDI». Figlio di Renzo, incarna il lato umano e concreto degli impianti reali."
  },
  {
    name: "Ingegner Craveri",
    role: "Amministratore Delegato",
    img: "Personaggio Ingegner Craveri.jpeg",
    bio: "Alla guida di Ampera Energia, stretto tra costi, scadenze e responsabilità. Di fronte al rapporto finale di Marco dovrà decidere da che parte stare."
  },
  {
    name: "Studentessa in prima fila",
    role: "Allieva del corso · Epilogo",
    img: "Personaggio Studentessa in prima fila.jpeg",
    bio: "Alza la mano in una nuova aula all’EUR e pone la domanda che accende l’epilogo: «Ingegnere, ma non è tutta teoria? Chi vuole entrare entra comunque.»"
  }
];

const galleryItems = [
  {
    src: "Output/pag_02.jpg",
    caption: "Pag. 02 — Cap. 1: La corsa verso Ampera Energia e la differenza tra IT e OT."
  },
  {
    src: "Output/pag_04.jpg",
    caption: "Pag. 04 — Cap. 1: La linea di collaudo della serie R-40 e la nota di riscatto."
  },
  {
    src: "Output/pag_05.jpg",
    caption: "Pag. 05 — Cap. 1: «Nessuno spenga niente!» Inizia la notte della war room."
  }
];

// Render Capitoli
const chaptersGrid = document.getElementById("chaptersGrid");
chaptersGrid.innerHTML = chapters.map(ch => `
  <article class="chapter-card">
    <div class="chapter-num mono">${ch.num}</div>
    <div>
      <div class="chapter-meta mono">${ch.pages}</div>
      <h3>${ch.title}</h3>
      <p>${ch.desc}</p>
    </div>
  </article>
`).join("");

// Render Personaggi
const charactersGrid = document.getElementById("charactersGrid");
charactersGrid.innerHTML = characters.map(c => `
  <article class="char-card">
    <div class="char-img-wrap">
      <img src="${c.img}" alt="${c.name} — ${c.role}" loading="lazy" />
    </div>
    <div class="char-body">
      <span class="char-role mono">${c.role}</span>
      <h3>${c.name}</h3>
      <p>${c.bio}</p>
    </div>
  </article>
`).join("");

// Header scroll effect
const header = document.getElementById("header");
window.addEventListener("scroll", () => {
  header.classList.toggle("scrolled", window.scrollY > 40);
}, { passive: true });

// Mobile navigation
const navToggle = document.getElementById("navToggle");
const navLinks = document.getElementById("navLinks");
navToggle.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("open");
  navToggle.setAttribute("aria-expanded", String(isOpen));
});
navLinks.querySelectorAll("a").forEach(link => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("open");
    navToggle.setAttribute("aria-expanded", "false");
  });
});

// Lightbox
const lightbox = document.getElementById("lightbox");
const lightboxImg = document.getElementById("lightboxImg");
const lightboxCaption = document.getElementById("lightboxCaption");
let currentIndex = 0;

function openLightbox(index) {
  currentIndex = index;
  const item = galleryItems[currentIndex];
  lightboxImg.src = item.src;
  lightboxImg.alt = item.caption;
  lightboxCaption.textContent = item.caption;
  lightbox.classList.add("open");
  lightbox.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
}

function closeLightbox() {
  lightbox.classList.remove("open");
  lightbox.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
}

function showRelative(delta) {
  currentIndex = (currentIndex + delta + galleryItems.length) % galleryItems.length;
  openLightbox(currentIndex);
}

document.querySelectorAll(".gallery-card").forEach(card => {
  card.addEventListener("click", () => {
    openLightbox(Number(card.dataset.index));
  });
});

document.getElementById("lightboxClose").addEventListener("click", closeLightbox);
document.getElementById("lightboxPrev").addEventListener("click", () => showRelative(-1));
document.getElementById("lightboxNext").addEventListener("click", () => showRelative(1));
lightbox.addEventListener("click", e => {
  if (e.target === lightbox) closeLightbox();
});
document.addEventListener("keydown", e => {
  if (!lightbox.classList.contains("open")) return;
  if (e.key === "Escape") closeLightbox();
  if (e.key === "ArrowLeft") showRelative(-1);
  if (e.key === "ArrowRight") showRelative(1);
});

// Newsletter form (solo lato client)
const form = document.getElementById("newsletterForm");
const emailInput = document.getElementById("emailInput");
const formFeedback = document.getElementById("formFeedback");

form.addEventListener("submit", e => {
  e.preventDefault();
  const email = emailInput.value.trim();
  if (!email) return;
  formFeedback.textContent = `Grazie! Ti avviseremo all’indirizzo ${email} non appena usciranno nuove tavole.`;
  form.reset();
});
