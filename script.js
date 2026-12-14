<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <!-- CUSTOMIZE: Update your page title and description -->
  <title>Alex Chen — Developer Portfolio</title>
  <meta name="description" content="Software Engineering Student & Full-Stack Developer Portfolio" />

  <!-- Google Fonts: Inter & JetBrains Mono -->
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500;600;700&display=swap" rel="stylesheet" />

  // =========================================
// 1. THEME TOGGLE & MOBILE NAVIGATION
// =========================================
const htmlEl = document.documentElement;
const themeToggle = document.getElementById("themeToggle");
const themeIcon = document.getElementById("themeIcon");
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

const savedTheme = localStorage.getItem("portfolio-theme") || "dark";
applyTheme(savedTheme);

function applyTheme(theme) {
  htmlEl.setAttribute("data-theme", theme);
  themeIcon.textContent = theme === "dark" ? "☀️" : "🌙";
  localStorage.setItem("portfolio-theme", theme);
}

themeToggle.addEventListener("click", () => {
  const nextTheme = htmlEl.getAttribute("data-theme") === "dark" ? "light" : "dark";
  applyTheme(nextTheme);
});

menuToggle.addEventListener("click", () => {
  navLinks.classList.toggle("open");
});

navLinks.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => navLinks.classList.remove("open"));
});

document.getElementById("year").textContent = new Date().getFullYear();

// =========================================
// 2. PROJECTS DATA, FILTERING & MODAL
// =========================================
// CUSTOMIZE: Add or edit your own projects here
const PROJECTS = [
  {
    id: 1,
    title: "Pulse Analytics Dashboard",
    category: "Full-Stack",
    icon: "📊",
    gradient: "linear-gradient(135deg, #6366f1, #06b6d4)",
    summary: "Real-time SaaS metrics dashboard with custom chart builders and team workspaces.",
    challenge: "Legacy reporting took 15+ seconds to load complex SQL aggregations on mobile.",
    solution: "Implemented incremental caching, virtualized tables, and WebSocket live metrics.",
    stack: ["React", "TypeScript", "Node.js", "PostgreSQL"],
    liveUrl: "https://example.com",
    repoUrl: "https://github.com",
  },
  {
    id: 2,
    title: "Kinetix Design System",
    category: "UI/UX",
    icon: "🎨",
    gradient: "linear-gradient(135deg, #ec4899, #8b5cf6)",
    summary: "Accessible component library and Figma token pipeline for multi-brand web apps.",
    challenge: "Four product teams were shipping inconsistent buttons, modals, and color contrast.",
    solution: "Built 40+ WCAG AA primitives synced directly from Figma variables to CSS tokens.",
    stack: ["Figma", "CSS Variables", "Storybook", "Accessibility"],
    liveUrl: "https://example.com",
    repoUrl: "https://github.com",
  },
  {
    id: 3,
    title: "Soundscape Studio",
    category: "Frontend",
    icon: "🎧",
    gradient: "linear-gradient(135deg, #10b981, #0ea5e9)",
    summary: "Browser-based ambient audio mixer and Pomodoro workspace for deep focus.",
    challenge: "Users needed zero-latency audio layering that works offline without heavy downloads.",
    solution: "Leveraged the Web Audio API and Service Workers for smooth looping and presets.",
    stack: ["JavaScript", "Web Audio API", "PWA", "CSS Grid"],
    liveUrl: "https://example.com",
    repoUrl: "https://github.com",
  },
];

const projectsGrid = document.getElementById("projectsGrid");
const filterBtns = document.querySelectorAll(".filter-btn");

function renderProjects(filter = "all") {
  const filtered =
    filter === "all" ? PROJECTS : PROJECTS.filter((p) => p.category === filter);

  projectsGrid.innerHTML = filtered
    .map(
      (project) => `
      <article class="card project-card" data-id="${project.id}" tabindex="0">
        <div class="project-preview" style="background: ${project.gradient}">
          <span>${project.icon}</span>
        </div>
        <div class="project-body">
          <span class="badge">${project.category}</span>
          <h3>${project.title}</h3>
          <p>${project.summary}</p>
          <div class="pill-list">
            ${project.stack.map((tech) => `<span class="pill">${tech}</span>`).join("")}
          </div>
        </div>
      </article>
    `
    )
    .join("");
}

filterBtns.forEach((btn) => {
  btn.addEventListener("click", () => {
    filterBtns.forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    renderProjects(btn.dataset.filter);
  });
});

// Modal logic
const modal = document.getElementById("projectModal");
const closeModalBtn = document.getElementById("closeModal");

function openModal(projectId) {
  const project = PROJECTS.find((p) => p.id === Number(projectId));
  if (!project) return;

  const banner = document.getElementById("modalBanner");
  banner.style.background = project.gradient;
  banner.textContent = project.icon;

  document.getElementById("modalCategory").textContent = project.category;
  document.getElementById("modalTitle").textContent = project.title;
  document.getElementById("modalDescription").textContent = project.summary;
  document.getElementById("modalChallenge").textContent = project.challenge;
  document.getElementById("modalSolution").textContent = project.solution;
  document.getElementById("modalLive").href = project.liveUrl;
  document.getElementById("modalRepo").href = project.repoUrl;
  document.getElementById("modalStack").innerHTML = project.stack
    .map((tech) => `<span class="pill">${tech}</span>`)
    .join("");

  modal.classList.remove("hidden");
  modal.setAttribute("aria-hidden", "false");
}

function closeModal() {
  modal.classList.add("hidden");
  modal.setAttribute("aria-hidden", "true");
}

projectsGrid.addEventListener("click", (e) => {
  const card = e.target.closest(".project-card");
  if (card) openModal(card.dataset.id);
});

projectsGrid.addEventListener("keydown", (e) => {
  if (e.key === "Enter") {
    const card = e.target.closest(".project-card");
    if (card) openModal(card.dataset.id);
  }
});

closeModalBtn.addEventListener("click", closeModal);
modal.addEventListener("click", (e) => {
  if (e.target === modal) closeModal();
});
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") closeModal();
});

renderProjects();

// =========================================
// 3. CONTACT FORM VALIDATION
// =========================================
const contactForm = document.getElementById("contactForm");

contactForm.addEventListener("submit", (e) => {
  e.preventDefault();

  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const message = document.getElementById("message").value.trim();

  const nameError = document.getElementById("nameError");
  const emailError = document.getElementById("emailError");
  const messageError = document.getElementById("messageError");
  const formSuccess = document.getElementById("formSuccess");

  nameError.textContent = "";
  emailError.textContent = "";
  messageError.textContent = "";
  formSuccess.classList.add("hidden");

  let isValid = true;
  if (name.length < 2) {
    nameError.textContent = "Please enter your name.";
    isValid = false;
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    emailError.textContent = "Please enter a valid email address.";
    isValid = false;
  }
  if (message.length < 10) {
    messageError.textContent = "Message should be at least 10 characters.";
    isValid = false;
  }

  if (isValid) {
    contactForm.reset();
    formSuccess.classList.remove("hidden");
  }
});

// =========================================
// 4. FLOATING MUSIC PLAYER
// =========================================
// CUSTOMIZE: Add your own MP3 paths in `src` (e.g., "music/song1.mp3").
// Leave `src: ""` to use the built-in ambient Web Audio synth fallback.
const PLAYLIST = [
  {
    title: "Midnight Focus",
    artist: "Lo-Fi Portfolio Beats",
    src: "",
    duration: 120,
    chords: [
      [261.63, 329.63, 392.0, 493.88], // Cmaj7
      [220.0, 261.63, 329.63, 392.0],  // Am7
      [174.61, 220.0, 261.63, 329.63], // Fmaj7
      [196.0, 246.94, 293.66, 392.0],  // G6
    ],
  },
  {
    title: "Neon Rain",
    artist: "Ambient Synth",
    src: "",
    duration: 135,
    chords: [
      [293.66, 349.23, 440.0, 523.25], // Dm7
      [246.94, 293.66, 392.0, 493.88], // G/B
      [261.63, 329.63, 392.0, 493.88], // Cmaj7
      [220.0, 261.63, 329.63, 440.0],  // Am
    ],
  },
  {
    title: "Morning Coffee Code",
    artist: "Chill Hop",
    src: "",
    duration: 110,
    chords: [
      [329.63, 392.0, 493.88, 587.33], // Em7
      [261.63, 329.63, 392.0, 493.88], // Cmaj7
      [220.0, 261.63, 329.63, 392.0],  // Am7
      [246.94, 293.66, 369.99, 440.0], // Bm7
    ],
  },
];

const musicPlayer = document.getElementById("musicPlayer");
const collapsePlayerBtn = document.getElementById("collapsePlayerBtn");
const trackTitleEl = document.getElementById("trackTitle");
const trackArtistEl = document.getElementById("trackArtist");
const equalizerEl = document.getElementById("equalizer");
const playPauseBtn = document.getElementById("playPauseBtn");
const prevBtn = document.getElementById("prevBtn");
const nextBtn = document.getElementById("nextBtn");
const progressBar = document.getElementById("progressBar");
const currentTimeEl = document.getElementById("currentTime");
const durationTimeEl = document.getElementById("durationTime");
const volumeSlider = document.getElementById("volumeSlider");

let currentTrackIdx = 0;
let isPlaying = false;

// Real HTML5 Audio element (used when track.src is provided)
const audioEl = new Audio();
audioEl.volume = Number(volumeSlider.value);

// Web Audio Synth fallback state (used when track.src is empty)
let audioCtx = null;
let masterGain = null;
let synthTimer = null;
let progressTimer = null;
let synthElapsed = 0;
let chordStep = 0;

function formatTime(seconds) {
  const mins = Math.floor(seconds / 60);
  const secs = Math.floor(seconds % 60);
  return `${mins}:${secs < 10 ? "0" : ""}${secs}`;
}

function loadTrack(index) {
  stopPlayback();
  currentTrackIdx = (index + PLAYLIST.length) % PLAYLIST.length;
  const track = PLAYLIST[currentTrackIdx];

  trackTitleEl.textContent = track.title;
  trackArtistEl.textContent = track.artist;
  synthElapsed = 0;
  chordStep = 0;
  progressBar.value = 0;
  currentTimeEl.textContent = "0:00";

  if (track.src) {
    audioEl.src = track.src;
    audioEl.load();
  } else {
    audioEl.removeAttribute("src");
    durationTimeEl.textContent = formatTime(track.duration);
  }
}

function playSynthChord(frequencies) {
  if (!audioCtx) {
    audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    masterGain = audioCtx.createGain();
    masterGain.gain.value = Number(volumeSlider.value) * 0.18;
    masterGain.connect(audioCtx.destination);
  }
  if (audioCtx.state === "suspended") audioCtx.resume();

  const now = audioCtx.currentTime;
  frequencies.forEach((freq) => {
    const osc = audioCtx.createOscillator();
    const noteGain = audioCtx.createGain();
    osc.type = "triangle";
    osc.frequency.setValueAtTime(freq, now);

    noteGain.gain.setValueAtTime(0.001, now);
    noteGain.gain.exponentialRampToValueAtTime(0.25, now + 0.35);
    noteGain.gain.exponentialRampToValueAtTime(0.001, now + 2.3);

    osc.connect(noteGain);
    noteGain.connect(masterGain);

    osc.start(now);
    osc.stop(now + 2.4);
  });
}

function startPlayback() {
  const track = PLAYLIST[currentTrackIdx];
  isPlaying = true;
  playPauseBtn.textContent = "⏸";
  equalizerEl.classList.add("playing");

  if (track.src) {
    audioEl.play();
  } else {
    playSynthChord(track.chords[chordStep % track.chords.length]);
    chordStep++;
    synthTimer = setInterval(() => {
      playSynthChord(track.chords[chordStep % track.chords.length]);
      chordStep++;
    }, 2400);

    progressTimer = setInterval(() => {
      synthElapsed++;
      if (synthElapsed >= track.duration) {
        loadTrack(currentTrackIdx + 1);
        startPlayback();
        return;
      }
      progressBar.value = (synthElapsed / track.duration) * 100;
      currentTimeEl.textContent = formatTime(synthElapsed);
    }, 1000);
  }
}

function stopPlayback() {
  isPlaying = false;
  playPauseBtn.textContent = "▶";
  equalizerEl.classList.remove("playing");
  audioEl.pause();
  clearInterval(synthTimer);
  clearInterval(progressTimer);
}

playPauseBtn.addEventListener("click", () => {
  if (isPlaying) stopPlayback();
  else startPlayback();
});

prevBtn.addEventListener("click", () => {
  const wasPlaying = isPlaying;
  loadTrack(currentTrackIdx - 1);
  if (wasPlaying) startPlayback();
});

nextBtn.addEventListener("click", () => {
  const wasPlaying = isPlaying;
  loadTrack(currentTrackIdx + 1);
  if (wasPlaying) startPlayback();
});

progressBar.addEventListener("input", () => {
  const track = PLAYLIST[currentTrackIdx];
  const pct = Number(progressBar.value) / 100;

  if (track.src && audioEl.duration) {
    audioEl.currentTime = pct * audioEl.duration;
  } else {
    synthElapsed = Math.floor(pct * track.duration);
    currentTimeEl.textContent = formatTime(synthElapsed);
  }
});

volumeSlider.addEventListener("input", () => {
  const vol = Number(volumeSlider.value);
  audioEl.volume = vol;
  if (masterGain) masterGain.gain.value = vol * 0.18;
});

audioEl.addEventListener("loadedmetadata", () => {
  durationTimeEl.textContent = formatTime(audioEl.duration || 0);
});

audioEl.addEventListener("timeupdate", () => {
  if (!audioEl.duration) return;
  progressBar.value = (audioEl.currentTime / audioEl.duration) * 100;
  currentTimeEl.textContent = formatTime(audioEl.currentTime);
});

audioEl.addEventListener("ended", () => {
  loadTrack(currentTrackIdx + 1);
  startPlayback();
});

collapsePlayerBtn.addEventListener("click", () => {
  const minimized = musicPlayer.classList.toggle("minimized");
  collapsePlayerBtn.textContent = minimized ? "▴" : "▾";
});

loadTrack(0);
          </button>
        </div>

        <div class="scrubber-wrap">
          <input id="music-scrubber" class="scrubber" type="range" min="0" max="24" step="0.1" value="0" aria-label="Track progress" />
          <div class="time-row">
            <span id="time-elapsed">0:00</span>
            <span id="time-total">0:24</span>
          </div>
        </div>
      </div>
    </section>

    <!-- =========================================================
         4. PROJECTS SECTION
         ========================================================= -->
    <section id="projects" aria-labelledby="projects-heading">
      <div class="section-header">
        <h2 id="projects-heading" class="section-title">Projects</h2>
      </div>
      <div id="projects-grid" class="projects-grid"></div>
    </section>

    <!-- =========================================================
         5. INTERACTIVE BUILD TIMELINE SECTION
         ========================================================= -->
    <section id="timeline" aria-labelledby="timeline-heading">
      <div class="section-header">
        <h2 id="timeline-heading" class="section-title">Build Timeline</h2>
      </div>

      <!-- Interactive Project Switcher Tabs -->
      <div id="timeline-tabs" class="timeline-tabs" role="tablist" aria-label="Select project timeline"></div>

      <!-- Impact Snapshot Panel -->
      <div id="impact-snapshot" class="card impact-card" aria-live="polite"></div>

      <!-- Chronological Vertical Build Timeline -->
      <div id="timeline-rail" class="timeline-rail"></div>
    </section>

    <!-- =========================================================
         6. HOBBIES SECTION (Hidden in Recruiter Mode)
         ========================================================= -->
    <section id="hobbies" class="recruiter-hide" aria-labelledby="hobbies-heading">
      <div class="section-header">
        <h2 id="hobbies-heading" class="section-title">Hobbies</h2>
      </div>

      <div class="hobbies-grid">
        <!-- Hobby 1: Drawing (CUSTOMIZE: Swap SVG for an <img> tag if desired) -->
        <article class="card hobby-card">
          <div class="hobby-art">
            <svg width="52" height="52" viewBox="0 0 24 24" fill="none" stroke="#10b981" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
              <path d="M12 19l7-7 3 3-7 7-3-3z"/>
              <path d="M18 13l-1.5-7.5L2 2l3.5 14.5L13 18l5-5z"/>
              <path d="M2 2l7.586 7.586"/>
              <circle cx="11" cy="11" r="2"/>
            </svg>
          </div>
          <div class="hobby-body">
            <h3 class="hobby-title">Drawing</h3>
            <p class="hobby-caption">Sketching character concepts and minimal geometric line art when away from the keyboard.</p>
          </div>
        </article>

        <!-- Hobby 2: Football -->
        <article class="card hobby-card">
          <div class="hobby-art">
            <svg width="52" height="52" viewBox="0 0 24 24" fill="none" stroke="#22d3ee" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
              <circle cx="12" cy="12" r="10"/>
              <polygon points="12 7 16.5 10.2 14.8 15.5 9.2 15.5 7.5 10.2"/>
              <path d="M12 2v5M21.5 9l-5 1.2M18 20l-3.2-4.5M6 20l3.2-4.5M2.5 9l5 1.2"/>
            </svg>
          </div>
          <div class="hobby-body">
            <h3 class="hobby-title">Football</h3>
            <p class="hobby-caption">Weekend 5-a-side matches with friends—great for clearing the head after debugging sessions.</p>
          </div>
        </article>

        <!-- Hobby 3: Hiking -->
        <article class="card hobby-card">
          <div class="hobby-art">
            <svg width="52" height="52" viewBox="0 0 24 24" fill="none" stroke="#a78bfa" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
              <path d="M3 20h18L14 6l-4 7-3-4-4 11z"/>
              <circle cx="17.5" cy="5.5" r="1.5"/>
            </svg>
          </div>
          <div class="hobby-body">
            <h3 class="hobby-title">Hiking</h3>
            <p class="hobby-caption">Exploring ridge trails and chasing sunrise views whenever a long weekend opens up.</p>
          </div>
        </article>
      </div>
    </section>

    <!-- =========================================================
         7. SOCIAL LINKS & TERMINAL RESUME FOOTER
         ========================================================= -->
    <footer id="contact" class="footer-section">
      <!-- Social Links Row -->
      <div class="social-row">
        <a id="social-github" href="https://github.com/yourusername" target="_blank" rel="noopener noreferrer" class="social-btn">
          <svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
            <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"/>
          </svg>
          <span>GitHub</span>
        </a>

        <a id="social-telegram" href="https://t.me/yourusername" target="_blank" rel="noopener noreferrer" class="social-btn">
          <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <path d="M22 2L11 13"/>
            <path d="M22 2l-7 20-4-9-9-4 20-7z"/>
          </svg>
          <span>Telegram</span>
        </a>

        <button id="social-email-btn" type="button" class="social-btn" onclick="copyEmail()">
          <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <rect x="2" y="4" width="20" height="16" rx="2"/>
            <path d="M22 6l-10 7L2 6"/>
          </svg>
          <span>Gmail</span>
          <span class="kbd-badge">Copy</span>
        </button>
      </div>

      <!-- Terminal Resume Download Card -->
      <div class="card terminal-card">
        <div class="terminal-topbar">
          <div class="window-dots" aria-hidden="true">
            <span class="window-dot dot-red"></span>
            <span class="window-dot dot-yellow"></span>
            <span class="window-dot dot-green"></span>
          </div>
          <span class="terminal-title">bash — resume</span>
          <div style="width:42px;"></div>
        </div>

        <div class="terminal-body">
          <div>
            <div class="terminal-cmd">
              <span class="prompt-sign">$</span>./download_resume.sh<span class="cursor-block"></span>
            </div>
            <p class="terminal-helper">Click to download my resume.</p>
          </div>

          <button type="button" class="primary-btn" onclick="triggerResumeDownload()">
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
              <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/>
              <polyline points="7 10 12 15 17 10"/>
              <line x1="12" y1="15" x2="12" y2="3"/>
            </svg>
            <span>Download Resume</span>
          </button>

          <div id="terminal-log" class="terminal-log" role="status" aria-live="polite"></div>
        </div>
      </div>

      <p class="site-copyright">
        &copy; <span id="year"></span> <span id="footer-name">Alex Chen</span> • Hosted on GitHub Pages
      </p>
    </footer>

  </main>

  <!-- =========================================================
       2. INTERACTIVE COMMAND PALETTE MODAL (Ctrl/Cmd + K)
       ========================================================= -->
  <div id="cmd-backdrop" class="cmd-backdrop" role="dialog" aria-modal="true" aria-label="Command Palette">
    <div class="cmd-dialog">
      <div class="cmd-input-wrap">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#71717a" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
          <circle cx="11" cy="11" r="8"/>
          <line x1="21" y1="21" x2="16.65" y2="16.65"/>
        </svg>
        <input id="cmd-input" class="cmd-input" type="text" placeholder="Type a command or search..." autocomplete="off" />
      </div>
      <div id="cmd-list" class="cmd-list" role="listbox"></div>
      <div class="cmd-footer">
        Ctrl/Cmd + K to open • ↑ ↓ to navigate • Enter to run • Esc to close
      </div>
    </div>
  </div>

  <!-- Toast Feedback -->
  <div id="toast" class="toast" role="status" aria-live="polite"></div>

  <!-- =========================================================
       JAVASCRIPT: CONFIG, RENDERING, COMMAND PALETTE & WEB AUDIO
       ========================================================= -->
  <script>
    /**
     * =========================================================
     * CUSTOMIZE YOUR PORTFOLIO HERE
     * Edit this single object to personalize your GitHub Pages site.
     * =========================================================
     */
    const PORTFOLIO_CONFIG = {
      name: 'Alex Chen',
      subtitle: 'Software Engineering Student, Your University.',
      bio: 'Building fast web applications, student tools, and network utilities. Focused on clean architecture and practical impact.',
      gpa: '3.9 GPA',
      email: 'alex.chen@example.com',
      githubUrl: 'https://github.com/yourusername',
      telegramUrl: 'https://t.me/yourusername',
      // Place a 'resume.pdf' in the same folder as index.html on GitHub Pages
      resumePath: 'resume.pdf',
      techStack: ['JavaScript', 'Python', 'React', 'Node.js', 'Firebase', 'C++', 'Bash', 'Linux'],

      projects: [
        {
          id: 'archive',
          name: 'Archive',
          description: 'A student-run digital library of textbooks, lecture notes, and past exams with instant client-side search.',
          tags: ['React', 'Firebase', 'JavaScript'],
          githubUrl: 'https://github.com/yourusername/archive',
          bannerBg: 'linear-gradient(135deg, rgba(16,185,129,0.16), rgba(9,9,11,0.95))',
          bannerSvg: `
            <svg width="44" height="44" viewBox="0 0 24 24" fill="none" stroke="#10b981" stroke-width="1.5">
              <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/>
              <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/>
            </svg>`,
          impact: {
            summary: 'Eliminated fragmented group-chat file hunting by centralizing 500+ course resources into a fast, searchable hub.',
            highlights: ['Fast search experience', 'Community submissions', 'Accessible from any device'],
            nextSteps: [
              'Add PDF full-text indexing for instant keyword lookup inside exams',
              'Introduce moderator approval queues for student uploads',
              'Build offline-first PWA caching for low-connectivity lecture halls'
            ]
          },
          milestones: [
            { title: 'MVP Launch', date: 'Oct 2024', desc: 'Shipped initial catalog with semester filters and instant search.' },
            { title: 'Community Contributions', date: 'Jan 2025', desc: 'Added authenticated student upload flow and course tagging.' }
          ]
        },
        {
          id: 'campus-social',
          name: 'Campus Social',
          description: 'An in-campus social platform for clubs, events, and study groups—currently rebuilding v2 with real-time feeds.',
          tags: ['React', 'Node.js', 'Firebase'],
          githubUrl: 'https://github.com/yourusername/campus-social',
          bannerBg: 'linear-gradient(135deg, rgba(34,211,238,0.16), rgba(9,9,11,0.95))',
          bannerSvg: `
            <svg width="44" height="44" viewBox="0 0 24 24" fill="none" stroke="#22d3ee" stroke-width="1.5">
              <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/>
              <circle cx="9" cy="7" r="4"/>
              <path d="M23 21v-2a4 4 0 0 0-3-3.87"/>
              <path d="M16 3.13a4 4 0 0 1 0 7.75"/>
            </svg>`,
          impact: {
            summary: 'Connected students across departments through verified campus spaces, event RSVPs, and lightweight club channels.',
            highlights: ['University email verification', 'Real-time event feed', 'Mobile-first UI'],
            nextSteps: [
              'Migrate backend to WebSockets for live study-room chat',
              'Add push notifications for club announcements and deadlines',
              'Implement role-based permissions for student society admins'
            ]
          },
          milestones: [
            { title: 'Initial Version', date: 'Mar 2025', desc: 'Released v1 prototype with campus auth and club announcement boards.' },
            { title: 'Version 2 Planning', date: 'Aug 2025', desc: 'Redesigned data schema and UI for real-time feeds and direct messaging.' }
          ]
        },
        {
          id: 'netguard',
          name: 'NetGuard Suite',
          description: 'A Python network security learning toolkit featuring packet inspection, port auditing, and local lab utilities.',
          tags: ['Python', 'Linux', 'Bash'],
          githubUrl: 'https://github.com/yourusername/netguard-suite',
          bannerBg: 'linear-gradient(135deg, rgba(167,139,250,0.16), rgba(9,9,11,0.95))',
          bannerSvg: `
            <svg width="44" height="44" viewBox="0 0 24 24" fill="none" stroke="#a78bfa" stroke-width="1.5">
              <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
              <path d="M9 12l2 2 4-4"/>
            </svg>`,
          impact: {
            summary: 'Built to make networking fundamentals tangible through clean CLI diagnostics and safe local-lab traffic analysis.',
            highlights: ['Modular Python CLI', 'Safe local-lab testing', 'Clear packet summaries'],
            nextSteps: [
              'Add asynchronous port scanning with configurable rate limits',
              'Export audit reports to structured JSON and Markdown',
              'Bundle Dockerized practice targets for hands-on workshops'
            ]
          },
          milestones: [
            { title: 'Core Toolkit', date: 'Nov 2025', desc: 'Implemented TCP/UDP socket scanner and basic packet sniffer CLI.' },
            { title: 'Learning Focus', date: 'Feb 2026', desc: 'Added verbose educational flags explaining handshake states and headers.' }
          ]
        }
      ]
    };

    // =========================================================
    // STATE
    // =========================================================
    let activeProjectId = PORTFOLIO_CONFIG.projects[0].id;
    let isRecruiterMode = false;
    let toastTimer = null;

    // =========================================================
    // INITIALIZATION
    // =========================================================
    document.addEventListener('DOMContentLoaded', () => {
      hydrateProfile();
      renderProjects();
      renderTimelineTabs();
      renderImpactSnapshot();
      renderTimelineRail();
      initRecruiterMode();
      initCommandPalette();
      initMusicPlayer();

      document.getElementById('year').textContent = new Date().getFullYear();

      // Platform-aware shortcut hint
      const isMac = /Mac|iPod|iPhone|iPad/.test(navigator.platform);
      document.getElementById('kbd-shortcut').textContent = isMac ? '⌘K' : 'Ctrl+K';
    });

    function hydrateProfile() {
      document.getElementById('hero-name').textContent = PORTFOLIO_CONFIG.name;
      document.getElementById('hero-subtitle').textContent = PORTFOLIO_CONFIG.subtitle;
      document.getElementById('hero-bio').textContent = PORTFOLIO_CONFIG.bio;
      document.getElementById('hero-gpa').textContent = PORTFOLIO_CONFIG.gpa;
      document.getElementById('footer-name').textContent = PORTFOLIO_CONFIG.name;

      document.getElementById('recruiter-name').textContent = PORTFOLIO_CONFIG.name;
      document.getElementById('recruiter-role').textContent = PORTFOLIO_CONFIG.subtitle.replace(/\.$/, '');
      document.getElementById('recruiter-gpa').textContent = PORTFOLIO_CONFIG.gpa;
      document.getElementById('recruiter-stack').textContent = PORTFOLIO_CONFIG.techStack.slice(0, 5).join(', ');

      document.getElementById('social-github').href = PORTFOLIO_CONFIG.githubUrl;
      document.getElementById('social-telegram').href = PORTFOLIO_CONFIG.telegramUrl;

      const stackEl = document.getElementById('tech-stack');
      stackEl.innerHTML = PORTFOLIO_CONFIG.techStack
        .map(tech => `<span class="pill">${tech}</span>`)
        .join('');
    }

    // =========================================================
    // RENDER PROJECTS
    // =========================================================
    function renderProjects() {
      const grid = document.getElementById('projects-grid');
      grid.innerHTML = PORTFOLIO_CONFIG.projects.map(p => `
        <article class="card project-card">
          <div class="project-banner" style="background: ${p.bannerBg};">
            ${p.bannerSvg}
          </div>
          <div class="project-body">
            <h3 class="project-title">${p.name}</h3>
            <p class="project-desc">${p.description}</p>
            <div class="project-tags">
              ${p.tags.map(t => `<span class="tag-sm">${t}</span>`).join('')}
            </div>
            <a href="${p.githubUrl}" target="_blank" rel="noopener noreferrer" class="project-link">
              <span>Visit GitHub</span>
              <span aria-hidden="true">↗</span>
            </a>
          </div>
        </article>
      `).join('');
    }

    // =========================================================
    // RENDER BUILD TIMELINE & IMPACT SNAPSHOT
    // =========================================================
    function renderTimelineTabs() {
      const tabsEl = document.getElementById('timeline-tabs');
      tabsEl.innerHTML = PORTFOLIO_CONFIG.projects.map(p => `
        <button
          type="button"
          role="tab"
          aria-selected="${p.id === activeProjectId}"
          class="tab-btn ${p.id === activeProjectId ? 'active' : ''}"
          onclick="selectTimelineProject('${p.id}')"
        >
          ${p.name}
        </button>
      `).join('');
    }

    function selectTimelineProject(projectId) {
      activeProjectId = projectId;
      renderTimelineTabs();
      renderImpactSnapshot();
      renderTimelineRail();
    }

    function renderImpactSnapshot() {
      const project = PORTFOLIO_CONFIG.projects.find(p => p.id === activeProjectId);
      if (!project) return;

      const el = document.getElementById('impact-snapshot');
      el.innerHTML = `
        <div>
          <span class="impact-badge">Impact Snapshot</span>
          <h3 class="impact-title">${project.name} Impact Snapshot</h3>
          <p class="impact-desc">${project.impact.summary}</p>
          <div class="impact-pills">
            ${project.impact.highlights.map(h => `<span class="impact-pill">${h}</span>`).join('')}
          </div>
        </div>
        <div class="next-box">
          <div class="next-box-title">
            <span style="color: var(--accent);">&gt;_</span> What I'd Build Next
          </div>
          <ul class="next-list">
            ${project.impact.nextSteps.map(step => `<li>${step}</li>`).join('')}
          </ul>
        </div>
      `;
    }

    function renderTimelineRail() {
      const rail = document.getElementById('timeline-rail');
      const allMilestones = [];
      PORTFOLIO_CONFIG.projects.forEach(p => {
        p.milestones.forEach(m => {
          allMilestones.push({ ...m, projectId: p.id, projectName: p.name });
        });
      });

      rail.innerHTML = allMilestones.map(m => {
        const isMatch = m.projectId === activeProjectId;
        return `
          <div class="milestone-item ${isMatch ? 'highlighted' : 'dimmed'}">
            <span class="milestone-dot" aria-hidden="true"></span>
            <div class="milestone-top">
              <div class="milestone-title">
                <span>${m.title}</span>
                <span class="milestone-project-tag">${m.projectName}</span>
              </div>
              <span class="milestone-date">${m.date}</span>
            </div>
            <p class="milestone-desc">${m.desc}</p>
          </div>
        `;
      }).join('');
    }

    // =========================================================
    // RECRUITER MODE TOGGLE
    // =========================================================
    function initRecruiterMode() {
      const btn = document.getElementById('recruiter-toggle');
      btn.addEventListener('click', toggleRecruiterMode);
    }

    function toggleRecruiterMode() {
      isRecruiterMode = !isRecruiterMode;
      document.body.classList.toggle('recruiter-mode', isRecruiterMode);

      const btn = document.getElementById('recruiter-toggle');
      const stateText = document.getElementById('recruiter-state');
      btn.classList.toggle('recruiter-active', isRecruiterMode);
      btn.setAttribute('aria-pressed', String(isRecruiterMode));
      stateText.textContent = isRecruiterMode ? 'On' : 'Off';

      // Pause music if Recruiter Mode is enabled
      if (isRecruiterMode && musicState.playing) {
        toggleMusic();
      }

      showToast(isRecruiterMode ? 'Recruiter Mode enabled' : 'Recruiter Mode disabled');
    }

    // =========================================================
    // COMMAND PALETTE (Ctrl/Cmd + K)
    // =========================================================
    const COMMANDS = [
      { id: 'hero', label: 'Jump to Hero / About', hint: 'Section', action: () => scrollToSection('#hero') },
      { id: 'projects', label: 'Jump to Projects', hint: 'Section', action: () => scrollToSection('#projects') },
      { id: 'timeline', label: 'Jump to Build Timeline', hint: 'Section', action: () => scrollToSection('#timeline') },
      { id: 'hobbies', label: 'Jump to Hobbies', hint: 'Section', action: () => { if (isRecruiterMode) toggleRecruiterMode(); scrollToSection('#hobbies'); } },
      { id: 'recruiter', label: 'Toggle Recruiter Mode', hint: 'View', action: () => toggleRecruiterMode() },
      { id: 'music', label: 'Play / Pause Music (Für Elise)', hint: 'Audio', action: () => toggleMusic() },
      { id: 'resume', label: 'Download Resume', hint: 'PDF', action: () => triggerResumeDownload() },
      { id: 'email', label: 'Copy Email to Clipboard', hint: PORTFOLIO_CONFIG.email, action: () => copyEmail() },
      { id: 'github', label: 'Open GitHub Profile', hint: 'External ↗', action: () => window.open(PORTFOLIO_CONFIG.githubUrl, '_blank', 'noopener') }
    ];

    let filteredCommands = [...COMMANDS];
    let selectedCmdIndex = 0;

    function initCommandPalette() {
      const backdrop = document.getElementById('cmd-backdrop');
      const input = document.getElementById('cmd-input');
      const trigger = document.getElementById('cmd-trigger');

      trigger.addEventListener('click', openCommandPalette);

      backdrop.addEventListener('click', (e) => {
        if (e.target === backdrop) closeCommandPalette();
      });

      input.addEventListener('input', () => {
        const q = input.value.trim().toLowerCase();
        filteredCommands = COMMANDS.filter(c =>
          c.label.toLowerCase().includes(q) || c.hint.toLowerCase().includes(q)
        );
        selectedCmdIndex = 0;
        renderCommandList();
      });

      document.addEventListener('keydown', (e) => {
        // Open with Ctrl+K or Cmd+K
        if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
          e.preventDefault();
          if (backdrop.classList.contains('open')) {
            closeCommandPalette();
          } else {
            openCommandPalette();
          }
          return;
        }

        if (!backdrop.classList.contains('open')) return;

        if (e.key === 'Escape') {
          e.preventDefault();
          closeCommandPalette();
        } else if (e.key === 'ArrowDown') {
          e.preventDefault();
          if (filteredCommands.length) {
            selectedCmdIndex = (selectedCmdIndex + 1) % filteredCommands.length;
            renderCommandList();
          }
        } else if (e.key === 'ArrowUp') {
          e.preventDefault();
          if (filteredCommands.length) {
            selectedCmdIndex = (selectedCmdIndex - 1 + filteredCommands.length) % filteredCommands.length;
            renderCommandList();
          }
        } else if (e.key === 'Enter') {
          e.preventDefault();
          const cmd = filteredCommands[selectedCmdIndex];
          if (cmd) {
            closeCommandPalette();
            cmd.action();
          }
        }
      });
    }

    function openCommandPalette() {
      const backdrop = document.getElementById('cmd-backdrop');
      const input = document.getElementById('cmd-input');
      filteredCommands = [...COMMANDS];
      selectedCmdIndex = 0;
      input.value = '';
      renderCommandList();
      backdrop.classList.add('open');
      document.body.classList.add('modal-open');
      setTimeout(() => input.focus(), 10);
    }

    function closeCommandPalette() {
      document.getElementById('cmd-backdrop').classList.remove('open');
      document.body.classList.remove('modal-open');
    }

    function renderCommandList() {
      const list = document.getElementById('cmd-list');
      if (!filteredCommands.length) {
        list.innerHTML = `<div class="cmd-item" style="justify-content:center; color:var(--text-muted);">No matching commands</div>`;
        return;
      }

      list.innerHTML = filteredCommands.map((cmd, idx) => `
        <button
          type="button"
          role="option"
          aria-selected="${idx === selectedCmdIndex}"
          class="cmd-item ${idx === selectedCmdIndex ? 'selected' : ''}"
          data-idx="${idx}"
        >
          <span class="cmd-item-left">${cmd.label}</span>
          <span class="cmd-item-hint">${cmd.hint}</span>
        </button>
      `).join('');

      list.querySelectorAll('.cmd-item[data-idx]').forEach(btn => {
        btn.addEventListener('click', () => {
          const cmd = filteredCommands[Number(btn.dataset.idx)];
          if (cmd) {
            closeCommandPalette();
            cmd.action();
          }
        });
      });
    }

    function scrollToSection(selector) {
      const target = document.querySelector(selector);
      if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }

    // =========================================================
    // COPY EMAIL & RESUME DOWNLOAD
    // =========================================================
    function copyEmail() {
      const email = PORTFOLIO_CONFIG.email;
      const textarea = document.createElement('textarea');
      textarea.value = email;
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      try {
        document.execCommand('copy');
        showToast(`Copied ${email}`);
      } catch (e) {
        showToast(`Email: ${email}`);
      }
      document.body.removeChild(textarea);
    }

    function triggerResumeDownload() {
      const log = document.getElementById('terminal-log');
      log.classList.add('visible');
      log.textContent = `> Fetching ${PORTFOLIO_CONFIG.resumePath}...`;

      // Attempt to fetch resume.pdf if hosted in the repo; fallback to a clean toast
      fetch(PORTFOLIO_CONFIG.resumePath, { method: 'HEAD' })
        .then(res => {
          if (res.ok) {
            log.textContent = `> Fetching ${PORTFOLIO_CONFIG.resumePath}... Ready. Starting download.`;
            const a = document.createElement('a');
            a.href = PORTFOLIO_CONFIG.resumePath;
            a.download = PORTFOLIO_CONFIG.resumePath;
            document.body.appendChild(a);
            a.click();
            document.body.removeChild(a);
            showToast('Downloading resume.pdf');
          } else {
            throw new Error('Not found');
          }
        })
        .catch(() => {
          log.textContent = `> Ready. (Tip: Drop your resume.pdf in the same repo folder to enable direct PDF download.)`;
          showToast('Add resume.pdf to your repo to enable direct download');
        });
    }

    function showToast(message) {
      const toast = document.getElementById('toast');
      toast.textContent = message;
      toast.classList.add('show');
      clearTimeout(toastTimer);
      toastTimer = setTimeout(() => toast.classList.remove('show'), 2600);
    }

    // =========================================================
    // MINI MUSIC PLAYER: WEB AUDIO API "FÜR ELISE" SYNTHESIZER
    // (Works 100% offline on GitHub Pages. To use a local .mp3 instead,
    //  replace this with `new Audio('fur-elise.mp3')`.)
    // =========================================================
    const FUR_ELISE_NOTES = [
      // [frequency in Hz, duration in seconds]
      [659.25, 0.30], [622.25, 0.30], [659.25, 0.30], [622.25, 0.30], [659.25, 0.30],
      [493.88, 0.30], [587.33, 0.30], [523.25, 0.30], [440.00, 0.75],
      [261.63, 0.30], [329.63, 0.30], [440.00, 0.30], [493.88, 0.75],
      [329.63, 0.30], [415.30, 0.30], [493.88, 0.30], [523.25, 0.75],
      [329.63, 0.30],
      [659.25, 0.30], [622.25, 0.30], [659.25, 0.30], [622.25, 0.30], [659.25, 0.30],
      [493.88, 0.30], [587.33, 0.30], [523.25, 0.30], [440.00, 0.75],
      [261.63, 0.30], [329.63, 0.30], [440.00, 0.30], [493.88, 0.75],
      [329.63, 0.30], [523.25, 0.30], [493.88, 0.30], [440.00, 1.00]
    ];

    const TOTAL_TRACK_DURATION = FUR_ELISE_NOTES.reduce((acc, n) => acc + n[1], 0);

    const musicState = {
      playing: false,
      audioCtx: null,
      elapsed: 0,
      noteIndex: 0,
      nextNoteTime: 0,
      rafId: null,
      lastFrame: 0
    };

    function initMusicPlayer() {
      const scrubber = document.getElementById('music-scrubber');
      scrubber.max = TOTAL_TRACK_DURATION.toFixed(1);
      document.getElementById('time-total').textContent = formatTime(TOTAL_TRACK_DURATION);

      document.getElementById('play-pause-btn').addEventListener('click', toggleMusic);

      scrubber.addEventListener('input', (e) => {
        seekMusic(parseFloat(e.target.value));
      });
    }

    function toggleMusic() {
      const card = document.getElementById('music-card');
      const playIcon = document.getElementById('play-icon');
      const pauseIcon = document.getElementById('pause-icon');

      if (!musicState.playing) {
        if (!musicState.audioCtx) {
          const AudioCtx = window.AudioContext || window.webkitAudioContext;
          musicState.audioCtx = new AudioCtx();
        }
        if (musicState.audioCtx.state === 'suspended') {
          musicState.audioCtx.resume();
        }
        if (musicState.elapsed >= TOTAL_TRACK_DURATION - 0.1) {
          seekMusic(0);
        }
        musicState.playing = true;
        musicState.lastFrame = performance.now();
        musicState.nextNoteTime = musicState.audioCtx.currentTime + 0.05;

        card.classList.add('playing');
        playIcon.style.display = 'none';
        pauseIcon.style.display = 'block';
        musicLoop();
      } else {
        musicState.playing = false;
        cancelAnimationFrame(musicState.rafId);
        card.classList.remove('playing');
        playIcon.style.display = 'block';
        pauseIcon.style.display = 'none';
      }
    }

    function seekMusic(seconds) {
      musicState.elapsed = Math.max(0, Math.min(seconds, TOTAL_TRACK_DURATION));
      let acc = 0;
      let idx = 0;
      for (let i = 0; i < FUR_ELISE_NOTES.length; i++) {
        if (acc + FUR_ELISE_NOTES[i][1] >= musicState.elapsed) {
          idx = i;
          break;
        }
        acc += FUR_ELISE_NOTES[i][1];
      }
      musicState.noteIndex = idx;
      if (musicState.audioCtx) {
        musicState.nextNoteTime = musicState.audioCtx.currentTime + 0.05;
      }
      updateMusicUI();
    }

    function playSoftPianoNote(freq, startTime, duration) {
      const ctx = musicState.audioCtx;
      if (!ctx) return;

      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(freq, startTime);

      gain.gain.setValueAtTime(0.0001, startTime);
      gain.gain.exponentialRampToValueAtTime(0.14, startTime + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.0001, startTime + duration * 0.95);

      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(startTime);
      osc.stop(startTime + duration);
    }

    function musicLoop() {
      if (!musicState.playing) return;

      const now = performance.now();
      const dt = (now - musicState.lastFrame) / 1000;
      musicState.lastFrame = now;
      musicState.elapsed += dt;

      // Schedule upcoming notes
      while (
        musicState.noteIndex < FUR_ELISE_NOTES.length &&
        musicState.nextNoteTime < musicState.audioCtx.currentTime + 0.15
      ) {
        const [freq, dur] = FUR_ELISE_NOTES[musicState.noteIndex];
        playSoftPianoNote(freq, musicState.nextNoteTime, dur);
        musicState.nextNoteTime += dur;
        musicState.noteIndex++;
      }

      if (musicState.elapsed >= TOTAL_TRACK_DURATION) {
        // Loop cleanly
        seekMusic(0);
      }

      updateMusicUI();
      musicState.rafId = requestAnimationFrame(musicLoop);
    }

    function updateMusicUI() {
      document.getElementById('music-scrubber').value = musicState.elapsed.toFixed(1);
      document.getElementById('time-elapsed').textContent = formatTime(musicState.elapsed);
    }

    function formatTime(sec) {
      const m = Math.floor(sec / 60);
      const s = Math.floor(sec % 60);
      return `${m}:${s < 10 ? '0' : ''}${s}`;
    }
  </script>
</body>
</html>