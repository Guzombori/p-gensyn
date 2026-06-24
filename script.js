// ============================================================
//  INDSTILLINGER — her kan du ændre kode og tilføje hilsner
// ============================================================

const PASSWORD = "venner2024";   // ← Skift til din ønskede kode

const GREETINGS = [
  {
    text: "Det her er bare begyndelsen på noget stort. Vi er stolte af dig og glæder os til at følge din rejse.",
    from: "— Fra os alle"
  },
  {
    text: "Du har altid vist os, at man kan nå langt med hårdt arbejde og et godt grin. Nu er det din tur til at skinne et nyt sted.",
    from: "— Dine kolleger"
  },
  {
    text: "Tak for alle de gange du troede på os. Nu tror vi på dig — hele vejen.",
    from: "— Teamet"
  }
  // ← TILFØJ FLERE HILSNER HER (kopier blokken ovenfor)
  // Eksempel:
  // ,{
  //   text: "Din nye hilsen her.",
  //   from: "— Fra X"
  // }
];

// ============================================================
//  DANISH UGEDAGE & MÅNEDER
// ============================================================
const WEEKDAYS = ["Søndag","Mandag","Tirsdag","Onsdag","Torsdag","Fredag","Lørdag"];
const MONTHS   = ["januar","februar","marts","april","maj","juni","juli","august","september","oktober","november","december"];

// ============================================================
//  LOGIN
// ============================================================
function checkPassword() {
  const input = document.getElementById("password-input").value;
  if (input === PASSWORD) {
    document.getElementById("login-screen").classList.add("hidden");
    document.getElementById("main-page").classList.remove("hidden");
    startPage();
  } else {
    document.getElementById("login-error").textContent = "Forkert kode — prøv igen.";
    document.getElementById("password-input").value = "";
    document.getElementById("password-input").focus();
  }
}

// Tillad Enter-tast i password-feltet
document.getElementById("password-input").addEventListener("keydown", function(e) {
  if (e.key === "Enter") checkPassword();
});

// ============================================================
//  START SIDE EFTER LOGIN
// ============================================================
function startPage() {
  showDate();
  showGreeting(0);
  startMusic();
}

// ============================================================
//  DATO
// ============================================================
function showDate() {
  const now = new Date();
  const weekday = WEEKDAYS[now.getDay()];
  const day     = now.getDate();
  const month   = MONTHS[now.getMonth()];
  const year    = now.getFullYear();

  document.getElementById("weekday").textContent = weekday;
  document.getElementById("date").textContent    = `${day}. ${month} ${year}`;
}

// Opdater dato ved midnat
function scheduleNextDay() {
  const now   = new Date();
  const msTo  = new Date(now.getFullYear(), now.getMonth(), now.getDate() + 1) - now;
  setTimeout(() => { showDate(); scheduleNextDay(); }, msTo);
}
scheduleNextDay();

// ============================================================
//  HILSNER
// ============================================================
let currentGreeting = 0;

function showGreeting(index) {
  currentGreeting = ((index % GREETINGS.length) + GREETINGS.length) % GREETINGS.length;
  const g = GREETINGS[currentGreeting];

  const textEl = document.getElementById("greeting-text");
  const fromEl = document.getElementById("greeting-from");

  textEl.style.opacity = 0;
  fromEl.style.opacity = 0;

  setTimeout(() => {
    textEl.textContent = g.text;
    fromEl.textContent = g.from;
    textEl.style.opacity = 1;
    fromEl.style.opacity = 1;
  }, 200);

  document.getElementById("greeting-counter").textContent =
    `${currentGreeting + 1} / ${GREETINGS.length}`;
}

function nextGreeting() { showGreeting(currentGreeting + 1); }
function prevGreeting() { showGreeting(currentGreeting - 1); }

// ============================================================
//  MUSIK
// ============================================================
let musicPlaying = false;

function startMusic() {
  const audio = document.getElementById("bg-music");
  // Forsøg autoplay; browsere blokerer det sommetider
  const playPromise = audio.play();
  if (playPromise !== undefined) {
    playPromise.then(() => {
      musicPlaying = true;
      updateMusicBtn();
    }).catch(() => {
      // Autoplay blokeret — vis knap så brugeren kan starte manuelt
      musicPlaying = false;
      document.getElementById("music-label").textContent = "Tryk for at afspille musik";
      document.getElementById("music-icon").textContent = "🎵";
    });
  }
}

function toggleMusic() {
  const audio = document.getElementById("bg-music");
  if (musicPlaying) {
    audio.pause();
    musicPlaying = false;
  } else {
    audio.play();
    musicPlaying = true;
  }
  updateMusicBtn();
}

function updateMusicBtn() {
  document.getElementById("music-icon").textContent  = musicPlaying ? "🎵" : "🔇";
  document.getElementById("music-label").textContent = musicPlaying ? "Spiller musik..." : "Musik er sat på pause";
}
