/**
 * Spotify Web Player UI Clone - script.js
 * InternSpark Frontend Developer Internship - Task 4 Challenge
 * Complete Frontend Music Player Logic & Interactive Interactions
 */

// ==========================================
// 1. TRACK DATABASE (Royalty-free SoundHelix audio links)
// ==========================================
const trackCatalog = [
  {
    id: 0,
    title: "Neon Horizon",
    artist: "RetroWave Collective",
    album: "Neon Horizon EP",
    coverUrl: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=400&q=80",
    audioUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3",
    duration: "6:12",
    durationSec: 372,
    color: "#e61c5d", // Neon Magenta
    releaseDate: "2024-03-12",
    synthPreset: "synthwave"
  },
  {
    id: 1,
    title: "Midnight Drive",
    artist: "Lofi Dreamer",
    album: "Lo-fi Highways",
    coverUrl: "https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?w=400&q=80",
    audioUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3",
    duration: "7:05",
    durationSec: 425,
    color: "#1c5de6", // Neon Cyan
    releaseDate: "2023-11-20",
    synthPreset: "lofi"
  },
  {
    id: 2,
    title: "Summer Breeze",
    artist: "Ocean Breeze acoustic",
    album: "Coastal Chords",
    coverUrl: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=400&q=80",
    audioUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3",
    duration: "5:44",
    durationSec: 344,
    color: "#e6a31c", // Warm Gold
    releaseDate: "2024-05-01",
    synthPreset: "acoustic"
  },
  {
    id: 3,
    title: "Quantum Pulse",
    artist: "Digital Glitch",
    album: "Techno Grid",
    coverUrl: "https://images.unsplash.com/photo-1508700115892-45ecd05ae2ad?w=400&q=80",
    audioUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-4.mp3",
    duration: "5:02",
    durationSec: 302,
    color: "#5d1ce6", // Electric Purple
    releaseDate: "2024-02-14",
    synthPreset: "techno"
  },
  {
    id: 4,
    title: "Retro Dreams",
    artist: "GridRider",
    album: "80s Arcade Memories",
    coverUrl: "https://images.unsplash.com/photo-1550745165-9bc0b252726f?w=400&q=80",
    audioUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-5.mp3",
    duration: "6:02",
    durationSec: 362,
    color: "#1ce668", // Retro Green
    releaseDate: "2023-08-10",
    synthPreset: "synthwave"
  },
  {
    id: 5,
    title: "Ethereal Echoes",
    artist: "Nebula Sounds",
    album: "Cinematic Vistas",
    coverUrl: "https://images.unsplash.com/photo-1465847899084-d164df4dedc6?w=400&q=80",
    audioUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-6.mp3",
    duration: "5:40",
    durationSec: 340,
    color: "#383844", // Slate Gray
    releaseDate: "2024-01-05",
    synthPreset: "ambient"
  },
  {
    id: 6,
    title: "Acoustic Chill",
    artist: "Folk & Forest",
    album: "Cabin Sessions",
    coverUrl: "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=400&q=80",
    audioUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-7.mp3",
    duration: "5:38",
    durationSec: 338,
    color: "#a46342", // Wood Brown
    releaseDate: "2023-04-18",
    synthPreset: "acoustic"
  },
  {
    id: 7,
    title: "Lo-Fi Study",
    artist: "Quiet Corner",
    album: "Focus Loop Cafe",
    coverUrl: "https://images.unsplash.com/photo-1518609878373-06d740f60d8b?w=400&q=80",
    audioUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-8.mp3",
    duration: "5:18",
    durationSec: 318,
    color: "#4e705b", // Sage Green
    releaseDate: "2023-07-22",
    synthPreset: "lofi"
  },
  {
    id: 8,
    title: "Gym Hype",
    artist: "Beast Mode Fitness",
    album: "Workout Power Hour",
    coverUrl: "https://images.unsplash.com/photo-1517838277536-f5f99be501cd?w=400&q=80",
    audioUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-9.mp3",
    duration: "5:42",
    durationSec: 342,
    color: "#e61c1c", // High-voltage Red
    releaseDate: "2024-06-01",
    synthPreset: "techno"
  },
  {
    id: 9,
    title: "Jazz Cafe",
    artist: "The Miles Trio",
    album: "Midnight Sessions Live",
    coverUrl: "https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=400&q=80",
    audioUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-10.mp3",
    duration: "5:02",
    durationSec: 302,
    color: "#6d523c", // Cafe Brown
    releaseDate: "2022-09-15",
    synthPreset: "ambient"
  },
  {
    id: 10,
    title: "Festival Grooves",
    artist: "Electric Pulse Crew",
    album: "Tomorrowland Beats",
    coverUrl: "https://images.unsplash.com/photo-1506157786151-b8491531f063?w=400&q=80",
    audioUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-11.mp3",
    duration: "6:24",
    durationSec: 384,
    color: "#e61cd0", // Festival Hot Pink
    releaseDate: "2024-07-20",
    synthPreset: "techno"
  },
  {
    id: 11,
    title: "Sunset Session",
    artist: "Deep House Sunset",
    album: "Ibiza Summer Chillout",
    coverUrl: "https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=400&q=80",
    audioUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-12.mp3",
    duration: "7:02",
    durationSec: 422,
    color: "#e6411c", // Sunset Orange
    releaseDate: "2024-08-01",
    synthPreset: "synthwave"
  }
];

// ==========================================
// 2. STATE MANAGER Variables
// ==========================================
let currentTrackIndex = 0;
let isPlaying = false;
let isMuted = false;
let isShuffle = false;
let isRepeat = false;
let currentVolume = 0.7; // default 70%
let likedTracks = new Set(); // holds track IDs
let userPlaylists = ["Chill Lo-fi Vibes", "Coding Focus Beats", "90s Rock Classics", "Acoustic Morning", "Deep Tech House", "Workout Fuel", "Ambient Space Scapes", "Jazz Bar Classics"];

// Core Audio element
const audioPlayer = new Audio();
audioPlayer.volume = currentVolume;

// Web Audio API Synthesizer Fallback Engine (Offline Mode / CORS backup)
let audioContext = null;
let synthTimer = null;
let currentSynthBeat = 0;
let isSynthActive = false;

// DOM Elements
const elTrackArt = document.getElementById("player-track-art");
const elTrackTitle = document.getElementById("player-track-title");
const elTrackArtist = document.getElementById("player-track-artist");
const elLikeToggle = document.getElementById("player-like-toggle");
const elLikeIcon = document.getElementById("player-like-icon");

const elBtnPlay = document.getElementById("ctrl-play-pause");
const elPlayIcon = document.getElementById("ctrl-play-icon");
const elBtnPrev = document.getElementById("ctrl-prev");
const elBtnNext = document.getElementById("ctrl-next");
const elBtnShuffle = document.getElementById("ctrl-shuffle");
const elBtnRepeat = document.getElementById("ctrl-repeat");

const elProgressSlider = document.getElementById("progress-slider");
const elProgressFill = document.getElementById("progress-slider-fill");
const elTimeCurrent = document.getElementById("track-time-current");
const elTimeTotal = document.getElementById("track-time-total");

const elVolumeMute = document.getElementById("ctrl-volume-mute");
const elVolumeMuteIcon = document.getElementById("volume-mute-icon");
const elVolumeSlider = document.getElementById("volume-slider");
const elVolumeFill = document.getElementById("volume-slider-fill");

const elSearchInput = document.getElementById("search-input");
const elClearSearch = document.getElementById("clear-search");
const elSearchFallback = document.getElementById("search-fallback");
const elSearchQueryHighlight = document.getElementById("search-query-highlight");
const elSearchClearBtn = document.getElementById("search-fallback-clear-btn");

const elAmbientOverlay = document.getElementById("ambient-overlay");
const elHeroBanner = document.getElementById("hero-banner");
const elHeroArt = document.getElementById("hero-album-art");
const elHeroTitle = document.getElementById("hero-title-text");
const elHeroDesc = document.getElementById("hero-desc-text");
const elHeroPlayBtn = document.getElementById("hero-play-btn");
const elHeroLikeBtn = document.getElementById("hero-like-btn");
const elDashboardGreeting = document.getElementById("dashboard-greeting");

const elProfileToggle = document.getElementById("profile-dropdown-toggle");
const elProfileMenu = document.getElementById("profile-dropdown-menu");

const elSidebarPlaylists = document.getElementById("sidebar-playlists");
const elCreatePlaylistBtn = document.getElementById("create-playlist-btn");
const elLibraryCreateBtn = document.getElementById("library-create-btn");

const elMainScrollContent = document.getElementById("main-scrollable-content");

// ==========================================
// 3. INITIALIZATION
// ==========================================
document.addEventListener("DOMContentLoaded", () => {
  loadStateFromLocalStorage();
  setupDynamicGreeting();
  populateSidebarPlaylists();
  setupTracklistSection();
  loadTrack(currentTrackIndex, false);
  registerEvents();
  syncVolumeUI(currentVolume);
});

// Load persistent data
function loadStateFromLocalStorage() {
  const savedIndex = localStorage.getItem("spotify_clone_track_index");
  if (savedIndex !== null) {
    currentTrackIndex = parseInt(savedIndex, 10);
  }
  const savedVolume = localStorage.getItem("spotify_clone_volume");
  if (savedVolume !== null) {
    currentVolume = parseFloat(savedVolume);
    audioPlayer.volume = currentVolume;
  }
  const savedLikes = localStorage.getItem("spotify_clone_likes");
  if (savedLikes !== null) {
    likedTracks = new Set(JSON.parse(savedLikes));
  }
  const savedPlaylists = localStorage.getItem("spotify_clone_playlists");
  if (savedPlaylists !== null) {
    userPlaylists = JSON.parse(savedPlaylists);
  }
}

// Save persistent data
function saveStateToLocalStorage() {
  localStorage.setItem("spotify_clone_track_index", currentTrackIndex);
  localStorage.setItem("spotify_clone_volume", currentVolume);
  localStorage.setItem("spotify_clone_likes", JSON.stringify(Array.from(likedTracks)));
  localStorage.setItem("spotify_clone_playlists", JSON.stringify(userPlaylists));
}

// Greeting depending on current time of the day
function setupDynamicGreeting() {
  const hours = new Date().getHours();
  let greetingText = "Good morning";
  if (hours >= 12 && hours < 17) {
    greetingText = "Good afternoon";
  } else if (hours >= 17 || hours < 5) {
    greetingText = "Good evening";
  }
  if (elDashboardGreeting) {
    elDashboardGreeting.textContent = greetingText;
  }
}

// Populate playlist list in sidebar
function populateSidebarPlaylists() {
  if (!elSidebarPlaylists) return;
  elSidebarPlaylists.innerHTML = "";
  userPlaylists.forEach(playlist => {
    const a = document.createElement("a");
    a.href = "#";
    a.className = "playlist-link-item";
    a.role = "listitem";
    a.textContent = playlist;
    a.addEventListener("click", (e) => {
      e.preventDefault();
      filterBySearchQuery(playlist);
      elSearchInput.value = playlist;
      elClearSearch.classList.remove("d-none");
    });
    elSidebarPlaylists.appendChild(a);
  });
}

// ==========================================
// 4. MUSIC PLAYER CORE CONTROLS
// ==========================================

// Load song data into variables and elements
function loadTrack(index, autoplay = true) {
  if (index < 0 || index >= trackCatalog.length) return;
  currentTrackIndex = index;
  const track = trackCatalog[currentTrackIndex];
  
  // Update Player controls (left pane)
  elTrackArt.src = track.coverUrl;
  elTrackArt.alt = `${track.title} cover`;
  elTrackTitle.textContent = track.title;
  elTrackArtist.textContent = track.artist;
  
  // Update Like states
  syncLikeStateUI(track.id);
  
  // Set Dynamic background color
  document.documentElement.style.setProperty("--ambient-color", track.color);
  if (elAmbientOverlay) {
    elAmbientOverlay.style.background = `linear-gradient(to bottom, ${track.color} 0%, rgba(12, 12, 14, 0) 100%)`;
  }
  
  // Update hero banner with current selection
  updateHeroBanner(track);
  
  // Audio configuration
  audioPlayer.src = track.audioUrl;
  audioPlayer.load();
  
  // UI timers reset
  elTimeCurrent.textContent = "0:00";
  elTimeTotal.textContent = track.duration;
  elProgressSlider.value = 0;
  updateSliderFill(elProgressSlider, elProgressFill);
  
  // Active row highlight
  highlightActiveTrackRow(currentTrackIndex);
  
  if (autoplay) {
    playTrack();
  } else {
    pauseTrack();
  }
  
  saveStateToLocalStorage();
}

// Play track handler
function playTrack() {
  isPlaying = true;
  
  // Try HTML5 Audio playback
  const playPromise = audioPlayer.play();
  
  if (playPromise !== undefined) {
    playPromise.then(() => {
      // Audio started playing normally
      stopSynthFallback();
    }).catch(error => {
      console.warn("HTML5 audio playback issue, initiating synth generator fallback:", error);
      startSynthFallback();
    });
  }
  
  // Update UI play states
  elPlayIcon.className = "bi bi-pause-fill";
  elBtnPlay.setAttribute("aria-label", "Pause track");
  elBtnPlay.setAttribute("title", "Pause");
  
  // Update individual play icons on cards
  syncCardPlayIcons(true);
}

// Pause track handler
function pauseTrack() {
  isPlaying = false;
  audioPlayer.pause();
  stopSynthFallback();
  
  // Update UI play states
  elPlayIcon.className = "bi bi-play-fill";
  elBtnPlay.setAttribute("aria-label", "Play track");
  elBtnPlay.setAttribute("title", "Play");
  
  // Update card icons
  syncCardPlayIcons(false);
}

// Toggle play/pause
function togglePlayPause() {
  if (isPlaying) {
    pauseTrack();
  } else {
    playTrack();
  }
}

// Next track selection logic
function playNextTrack() {
  if (isRepeat) {
    loadTrack(currentTrackIndex);
    return;
  }
  
  let nextIndex = currentTrackIndex + 1;
  if (isShuffle) {
    nextIndex = Math.floor(Math.random() * trackCatalog.length);
  } else if (nextIndex >= trackCatalog.length) {
    nextIndex = 0;
  }
  
  loadTrack(nextIndex);
}

// Previous track selection logic
function playPrevTrack() {
  // If track played > 3s, restart track instead of moving previous
  if (audioPlayer.currentTime > 3) {
    audioPlayer.currentTime = 0;
    if (isSynthActive) currentSynthBeat = 0;
    return;
  }
  
  let prevIndex = currentTrackIndex - 1;
  if (isShuffle) {
    prevIndex = Math.floor(Math.random() * trackCatalog.length);
  } else if (prevIndex < 0) {
    prevIndex = trackCatalog.length - 1;
  }
  
  loadTrack(prevIndex);
}

// Update UI heart states for Likes
function syncLikeStateUI(trackId) {
  const isLiked = likedTracks.has(trackId);
  if (isLiked) {
    elLikeIcon.className = "bi bi-heart-fill";
    elLikeToggle.classList.add("liked");
    elLikeToggle.setAttribute("aria-label", "Remove from Library");
  } else {
    elLikeIcon.className = "bi bi-heart";
    elLikeToggle.classList.remove("liked");
    elLikeToggle.setAttribute("aria-label", "Add to Library");
  }
  
  // Sync row heart icon
  document.querySelectorAll(".row-like-btn").forEach(btn => {
    const row = btn.closest(".track-row");
    if (row && parseInt(row.getAttribute("data-track-id"), 10) === trackId) {
      if (isLiked) {
        btn.classList.add("liked");
        btn.querySelector("i").className = "bi bi-heart-fill";
      } else {
        btn.classList.remove("liked");
        btn.querySelector("i").className = "bi bi-heart";
      }
    }
  });
  
  // Sync hero heart icon if matching
  const heroId = parseInt(elHeroPlayBtn.closest(".hero-section").getAttribute("data-track-id") || "-1", 10);
  if (heroId === trackId) {
    if (isLiked) {
      elHeroLikeBtn.classList.add("liked");
      elHeroLikeBtn.querySelector("i").className = "bi bi-heart-fill";
    } else {
      elHeroLikeBtn.classList.remove("liked");
      elHeroLikeBtn.querySelector("i").className = "bi bi-heart";
    }
  }
}

// Toggling Liked Songs state
function toggleLikeTrack(trackId) {
  if (likedTracks.has(trackId)) {
    likedTracks.delete(trackId);
  } else {
    likedTracks.add(trackId);
  }
  syncLikeStateUI(trackId);
  saveStateToLocalStorage();
}

// ==========================================
// 5. WEB AUDIO SYNTHESIZER FALLBACK
// ==========================================
// Plays simple procedurally generated melodies if offline or CORS-blocked.
function initAudioContext() {
  if (!audioContext) {
    audioContext = new (window.AudioContext || window.webkitAudioContext)();
  }
  if (audioContext.state === "suspended") {
    audioContext.resume();
  }
}

function startSynthFallback() {
  initAudioContext();
  if (isSynthActive) return;
  isSynthActive = true;
  currentSynthBeat = 0;
  
  // Synthesizer scheduler loop (BPM = 120, each step = 0.25 seconds)
  const stepDuration = 0.25;
  
  function scheduleNextNote() {
    if (!isSynthActive) return;
    
    // Check if browser audio state is matching play state
    const track = trackCatalog[currentTrackIndex];
    playSynthBeat(track.synthPreset, currentSynthBeat);
    
    currentSynthBeat++;
    
    // Simulate audio tick progress manually
    const elapsed = currentSynthBeat * stepDuration;
    if (elapsed <= track.durationSec) {
      // Sync progress bars
      const pct = (elapsed / track.durationSec) * 100;
      elProgressSlider.value = pct;
      updateSliderFill(elProgressSlider, elProgressFill);
      elTimeCurrent.textContent = formatTime(elapsed);
    } else {
      // Track finished, loop or next
      playNextTrack();
      return;
    }
    
    // Timeout loop
    synthTimer = setTimeout(scheduleNextNote, stepDuration * 1000);
  }
  
  scheduleNextNote();
}

function stopSynthFallback() {
  isSynthActive = false;
  if (synthTimer) {
    clearTimeout(synthTimer);
    synthTimer = null;
  }
}

// Procedural Beat Generator based on genre presets
function playSynthBeat(preset, beatIndex) {
  if (!audioContext || audioContext.state === "suspended") return;
  
  const time = audioContext.currentTime;
  const masterVolume = audioContext.createGain();
  // Sync to master player volume slider
  masterVolume.gain.setValueAtTime(isMuted ? 0 : currentVolume * 0.15, time);
  masterVolume.connect(audioContext.destination);
  
  // Simple beat patterns (looping index)
  const index8 = beatIndex % 8;
  const index16 = beatIndex % 16;
  
  // Presets mapping
  if (preset === "techno") {
    // 4-on-the-floor Bass Drum (low sine decay)
    if (index8 % 4 === 0) {
      triggerDrum(55, 0.15, 0.1, masterVolume, time);
    }
    // High-hat (white noise pluck) on offbeat
    if (index8 % 4 === 2) {
      triggerNoise(0.04, masterVolume, time);
    }
    // Repeating bass arpeggio
    const bassline = [36, 36, 43, 36, 39, 39, 41, 41]; // Midi notes
    const note = bassline[index8];
    triggerSynthNote(midiToFreq(note), "sawtooth", 0.18, 0.05, masterVolume, time);
  }
  else if (preset === "synthwave") {
    // Retrowave arpeggio beat
    if (index8 % 4 === 0) {
      triggerDrum(60, 0.2, 0.12, masterVolume, time);
    }
    // Arpeggios
    const notes = [48, 55, 51, 55, 53, 60, 56, 60, 48, 55, 51, 55, 58, 65, 62, 65];
    const note = notes[index16];
    triggerSynthNote(midiToFreq(note), "triangle", 0.2, 0.15, masterVolume, time);
    // Lead pad echo
    if (index16 === 0 || index16 === 8) {
      triggerSynthNote(midiToFreq(note + 12), "sawtooth", 0.5, 0.2, masterVolume, time);
    }
  }
  else if (preset === "lofi") {
    // Warm retro chords with vinyl crackle simulated
    if (index16 === 0) {
      // Play 4 chord keys slowly
      [48, 52, 55, 59].forEach(n => triggerSynthNote(midiToFreq(n), "triangle", 1.8, 0.08, masterVolume, time));
    } else if (index16 === 8) {
      [45, 48, 52, 55].forEach(n => triggerSynthNote(midiToFreq(n), "triangle", 1.8, 0.08, masterVolume, time));
    }
    // Crackle noise pluck
    if (Math.random() > 0.6) {
      triggerNoise(0.01, masterVolume, time);
    }
  }
  else if (preset === "acoustic") {
    // Ambient pluck strings
    const guitarScale = [57, 60, 64, 67, 69, 72, 76, 79]; // pentatonic
    if (index8 % 3 === 0) {
      const idx = (index8 + Math.floor(beatIndex / 8)) % guitarScale.length;
      triggerSynthNote(midiToFreq(guitarScale[idx]), "sine", 0.4, 0.05, masterVolume, time);
    }
  }
  else {
    // Ambient atmospheric soundscape
    if (index16 === 0) {
      // Long sweeping pads
      triggerSynthNote(midiToFreq(48), "sine", 3.0, 0.8, masterVolume, time);
      triggerSynthNote(midiToFreq(55), "sine", 3.0, 0.8, masterVolume, time);
      triggerSynthNote(midiToFreq(62), "sine", 3.0, 0.8, masterVolume, time);
    }
  }
}

// Sound synthesize utilities
function midiToFreq(note) {
  return 440 * Math.pow(2, (note - 69) / 12);
}

function triggerSynthNote(freq, type, duration, volume, destination, time) {
  const ctx = audioContext;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  
  osc.type = type;
  osc.frequency.setValueAtTime(freq, time);
  
  gain.gain.setValueAtTime(0, time);
  gain.gain.linearRampToValueAtTime(volume, time + 0.03);
  gain.gain.exponentialRampToValueAtTime(0.0001, time + duration);
  
  osc.connect(gain);
  gain.connect(destination);
  
  osc.start(time);
  osc.stop(time + duration);
}

function triggerDrum(freq, duration, volume, destination, time) {
  const ctx = audioContext;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  
  osc.frequency.setValueAtTime(freq, time);
  osc.frequency.exponentialRampToValueAtTime(0.01, time + duration);
  
  gain.gain.setValueAtTime(volume, time);
  gain.gain.exponentialRampToValueAtTime(0.0001, time + duration);
  
  osc.connect(gain);
  gain.connect(destination);
  
  osc.start(time);
  osc.stop(time + duration);
}

function triggerNoise(duration, destination, time) {
  const ctx = audioContext;
  const bufferSize = ctx.sampleRate * duration;
  const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
  const data = buffer.getChannelData(0);
  
  for (let i = 0; i < bufferSize; i++) {
    data[i] = Math.random() * 2 - 1;
  }
  
  const noiseNode = ctx.createBufferSource();
  noiseNode.buffer = buffer;
  
  const gain = ctx.createGain();
  gain.gain.setValueAtTime(0.08, time);
  gain.gain.exponentialRampToValueAtTime(0.0001, time + duration);
  
  noiseNode.connect(gain);
  gain.connect(destination);
  
  noiseNode.start(time);
}

// ==========================================
// 6. LAYOUT CARD & ROW GENERATORS
// ==========================================
function setupTracklistSection() {
  const container = document.getElementById("tracklist-body-container");
  if (!container) return;
  container.innerHTML = "";
  
  trackCatalog.forEach((track, index) => {
    const row = document.createElement("div");
    row.className = "track-row";
    row.setAttribute("data-track-id", track.id);
    row.setAttribute("tabindex", "0");
    row.setAttribute("role", "button");
    
    const isLiked = likedTracks.has(track.id);
    
    row.innerHTML = `
      <div class="track-col-num text-muted">${index + 1}</div>
      <div class="track-col-info">
        <img src="${track.coverUrl}" alt="${track.title} cover" class="track-row-art">
        <div class="track-meta">
          <span class="track-row-title text-white">${track.title}</span>
          <span class="track-row-artist text-muted">${track.artist}</span>
        </div>
      </div>
      <div class="track-col-album text-muted">${track.album}</div>
      <div class="track-col-date text-muted">${track.releaseDate}</div>
      <div class="track-col-duration text-muted">
        <button class="row-like-btn ${isLiked ? 'liked' : ''}" aria-label="Like ${track.title}">
          <i class="bi ${isLiked ? 'bi-heart-fill' : 'bi-heart'}"></i>
        </button>
        <span class="row-duration-text">${track.duration}</span>
      </div>
    `;
    
    // Play row on double click or Enter keypress
    row.addEventListener("click", (e) => {
      // If heart button was clicked, don't play song
      if (e.target.closest(".row-like-btn")) {
        e.stopPropagation();
        toggleLikeTrack(track.id);
        return;
      }
      
      initAudioContext();
      loadTrack(index);
    });
    
    row.addEventListener("keydown", (e) => {
      if (e.key === "Enter") {
        initAudioContext();
        loadTrack(index);
      }
    });
    
    container.appendChild(row);
  });
}

function updateHeroBanner(track) {
  if (elHeroArt) elHeroArt.src = track.coverUrl;
  if (elHeroTitle) elHeroTitle.textContent = track.title;
  if (elHeroDesc) elHeroDesc.textContent = `A featured masterpiece titled "${track.title}" from the album "${track.album}", performed beautifully by ${track.artist}. Now loading dynamic presets.`;
  if (elHeroBanner) elHeroBanner.setAttribute("data-track-id", track.id);
  
  // Sync hero heart button
  if (elHeroLikeBtn) {
    const isLiked = likedTracks.has(track.id);
    if (isLiked) {
      elHeroLikeBtn.classList.add("liked");
      elHeroLikeBtn.querySelector("i").className = "bi bi-heart-fill";
    } else {
      elHeroLikeBtn.classList.remove("liked");
      elHeroLikeBtn.querySelector("i").className = "bi bi-heart";
    }
  }
}

// Highlight the active playing row in track list
function highlightActiveTrackRow(index) {
  document.querySelectorAll(".track-row").forEach(row => {
    row.classList.remove("active");
    const id = parseInt(row.getAttribute("data-track-id"), 10);
    if (id === index) {
      row.classList.add("active");
      
      // Update numbers to equalizer bars
      const numCol = row.querySelector(".track-col-num");
      if (numCol) {
        if (isPlaying) {
          numCol.innerHTML = '<i class="bi bi-soundwave text-success"></i>';
        } else {
          numCol.textContent = id + 1;
        }
      }
    } else {
      const numCol = row.querySelector(".track-col-num");
      if (numCol) {
        numCol.textContent = id + 1;
      }
    }
  });
}

// Sync visual play/pause states of floating icons
function syncCardPlayIcons(playing) {
  // Sync player bottom control
  if (playing) {
    elPlayIcon.className = "bi bi-pause-fill";
  } else {
    elPlayIcon.className = "bi bi-play-fill";
  }
  
  // Highlight row sound waves
  highlightActiveTrackRow(currentTrackIndex);
  
  // Sync Quick Cards and Music Cards
  const playClass = playing ? "bi-pause-fill" : "bi-play-fill";
  
  document.querySelectorAll(".quick-card-item, .music-card-item").forEach(card => {
    const trackId = parseInt(card.getAttribute("data-track-id"), 10);
    const playBtn = card.querySelector(".quick-play-btn i, .card-play-btn i");
    
    if (playBtn) {
      if (trackId === currentTrackIndex) {
        playBtn.className = `bi ${playClass}`;
        card.style.borderColor = "var(--spotify-green)";
      } else {
        playBtn.className = "bi bi-play-fill";
        card.style.borderColor = "rgba(255, 255, 255, 0.02)";
      }
    }
  });
  
  // Sync Hero Button
  const heroPlayIcon = elHeroPlayBtn.querySelector("i");
  if (heroPlayIcon) {
    if (playing) {
      heroPlayIcon.className = "bi bi-pause-fill play-icon-large";
    } else {
      heroPlayIcon.className = "bi bi-play-fill play-icon-large";
    }
  }
}

// ==========================================
// 7. INPUT SLIDERS GRAPHIC UTILS
// ==========================================
function updateSliderFill(slider, fillElement) {
  if (!slider || !fillElement) return;
  const pct = ((slider.value - slider.min) / (slider.max - slider.min)) * 100;
  fillElement.style.width = `${pct}%`;
}

function syncVolumeUI(volume) {
  elVolumeSlider.value = volume * 100;
  updateSliderFill(elVolumeSlider, elVolumeFill);
  
  if (volume === 0 || isMuted) {
    elVolumeMuteIcon.className = "bi bi-volume-mute-fill text-danger";
  } else if (volume < 0.3) {
    elVolumeMuteIcon.className = "bi bi-volume-off-fill";
  } else if (volume < 0.7) {
    elVolumeMuteIcon.className = "bi bi-volume-down-fill";
  } else {
    elVolumeMuteIcon.className = "bi bi-volume-up-fill";
  }
}

// Formatting seconds to MM:SS
function formatTime(seconds) {
  if (isNaN(seconds)) return "0:00";
  const mins = Math.floor(seconds / 60);
  const secs = Math.floor(seconds % 60);
  return `${mins}:${secs < 10 ? '0' : ''}${secs}`;
}

// ==========================================
// 8. SEARCH & FILTERING FUNCTIONS
// ==========================================
function filterBySearchQuery(query) {
  const cleanQuery = query.toLowerCase().trim();
  let matchCount = 0;
  
  // Hides/Shows primary sections depending on cards visibility
  const quickCards = document.querySelectorAll(".quick-card-item");
  const musicCards = document.querySelectorAll(".music-card-item");
  const trackRows = document.querySelectorAll(".track-row");
  
  // Filter Quick cards
  quickCards.forEach(card => {
    const title = card.querySelector(".quick-card-title").textContent.toLowerCase();
    const trackId = parseInt(card.getAttribute("data-track-id"), 10);
    const artist = trackCatalog[trackId] ? trackCatalog[trackId].artist.toLowerCase() : "";
    
    if (title.includes(cleanQuery) || artist.includes(cleanQuery)) {
      card.style.setProperty("display", "flex", "important");
      matchCount++;
    } else {
      card.style.setProperty("display", "none", "important");
    }
  });
  
  // Filter Music Grid cards
  musicCards.forEach(card => {
    const title = card.querySelector(".card-title").textContent.toLowerCase();
    const desc = card.querySelector(".card-description").textContent.toLowerCase();
    
    if (title.includes(cleanQuery) || desc.includes(cleanQuery)) {
      card.style.setProperty("display", "block", "important");
      matchCount++;
    } else {
      card.style.setProperty("display", "none", "important");
    }
  });
  
  // Filter Detail List Rows
  trackRows.forEach(row => {
    const title = row.querySelector(".track-row-title").textContent.toLowerCase();
    const artist = row.querySelector(".track-row-artist").textContent.toLowerCase();
    const album = row.querySelector(".track-col-album").textContent.toLowerCase();
    
    if (title.includes(cleanQuery) || artist.includes(cleanQuery) || album.includes(cleanQuery)) {
      row.style.setProperty("display", "grid", "important");
      matchCount++;
    } else {
      row.style.setProperty("display", "none", "important");
    }
  });
  
  // Hiding sections if empty
  const sections = document.querySelectorAll(".content-section, .quick-access-section, .hero-section, .greeting-container");
  
  if (cleanQuery === "") {
    // Restore all sections' visibility classes
    sections.forEach(sec => sec.classList.remove("d-none"));
    if (elHeroBanner) elHeroBanner.classList.remove("d-none");
    
    // Reset individual card inline display overrides
    document.querySelectorAll(".quick-card-item").forEach(c => c.style.removeProperty("display"));
    document.querySelectorAll(".music-card-item").forEach(c => c.style.removeProperty("display"));
    document.querySelectorAll(".track-row").forEach(c => c.style.removeProperty("display"));
    
    elSearchFallback.classList.add("d-none");
    elClearSearch.classList.add("d-none");
  } else {
    // Hide large hero banner to focus on filtered list
    if (elHeroBanner) elHeroBanner.classList.add("d-none");
    if (elDashboardGreeting) elDashboardGreeting.closest(".greeting-container").classList.add("d-none");
    
    // Hide standard category containers if no child matches
    document.querySelectorAll(".content-section").forEach(sec => {
      const grid = sec.querySelector(".cards-grid, .tracklist-container");
      let visibleChild = false;
      if (grid) {
        grid.querySelectorAll(".music-card-item, .track-row").forEach(c => {
          if (c.style.display !== "none") visibleChild = true;
        });
      }
      if (visibleChild) {
        sec.classList.remove("d-none");
      } else {
        sec.classList.add("d-none");
      }
    });
    
    // Check Quick access grid
    const quickSec = document.querySelector(".quick-access-section");
    if (quickSec) {
      let visibleQuick = false;
      quickSec.querySelectorAll(".quick-card-item").forEach(qc => {
        if (qc.style.display !== "none") visibleQuick = true;
      });
      if (visibleQuick) {
        quickSec.classList.remove("d-none");
      } else {
        quickSec.classList.add("d-none");
      }
    }
    
    // Render fallback panel if no results
    if (matchCount === 0) {
      elSearchFallback.classList.remove("d-none");
      elSearchQueryHighlight.textContent = query;
    } else {
      elSearchFallback.classList.add("d-none");
    }
  }
}


// ==========================================
// 9. EVENT LISTENERS
// ==========================================
function registerEvents() {
  
  // Audio Player Listeners
  audioPlayer.addEventListener("timeupdate", () => {
    if (isSynthActive) return; // synth updates itself
    const currentTime = audioPlayer.currentTime;
    const duration = audioPlayer.duration || 0;
    
    if (duration > 0) {
      const pct = (currentTime / duration) * 100;
      elProgressSlider.value = pct;
      updateSliderFill(elProgressSlider, elProgressFill);
      elTimeCurrent.textContent = formatTime(currentTime);
    }
  });
  
  audioPlayer.addEventListener("loadedmetadata", () => {
    elTimeTotal.textContent = formatTime(audioPlayer.duration);
  });
  
  audioPlayer.addEventListener("ended", () => {
    playNextTrack();
  });
  
  // Play Pause controls clicks
  elBtnPlay.addEventListener("click", () => {
    initAudioContext();
    togglePlayPause();
  });
  
  elHeroPlayBtn.addEventListener("click", () => {
    initAudioContext();
    const heroId = parseInt(elHeroBanner.getAttribute("data-track-id"), 10);
    if (heroId === currentTrackIndex) {
      togglePlayPause();
    } else {
      loadTrack(heroId);
    }
  });
  
  // Music cards & quick access items clicks
  document.querySelectorAll(".quick-card-item").forEach(card => {
    card.addEventListener("click", (e) => {
      initAudioContext();
      const trackId = parseInt(card.getAttribute("data-track-id"), 10);
      if (trackId === currentTrackIndex) {
        togglePlayPause();
      } else {
        loadTrack(trackId);
      }
    });
  });
  
  document.querySelectorAll(".music-card-item").forEach(card => {
    card.addEventListener("click", (e) => {
      // Stop bubbling if click is from play button to prevent playing twice
      if (e.target.closest(".card-play-btn")) {
        e.stopPropagation();
      }
      initAudioContext();
      const trackId = parseInt(card.getAttribute("data-track-id"), 10);
      if (trackId === currentTrackIndex && e.target.closest(".card-play-btn")) {
        togglePlayPause();
      } else {
        loadTrack(trackId);
      }
    });
    
    card.addEventListener("keydown", (e) => {
      if (e.key === "Enter") {
        initAudioContext();
        const trackId = parseInt(card.getAttribute("data-track-id"), 10);
        loadTrack(trackId);
      }
    });
  });
  
  // Next/Prev Buttons
  elBtnNext.addEventListener("click", () => {
    initAudioContext();
    playNextTrack();
  });
  
  elBtnPrev.addEventListener("click", () => {
    initAudioContext();
    playPrevTrack();
  });
  
  // Shuffle/Repeat Modes Toggles
  elBtnShuffle.addEventListener("click", () => {
    isShuffle = !isShuffle;
    elBtnShuffle.classList.toggle("active", isShuffle);
    elBtnShuffle.setAttribute("aria-checked", isShuffle);
  });
  
  elBtnRepeat.addEventListener("click", () => {
    isRepeat = !isRepeat;
    elBtnRepeat.classList.toggle("active", isRepeat);
    elBtnRepeat.setAttribute("aria-checked", isRepeat);
  });
  
  // Heart Likes triggers
  elLikeToggle.addEventListener("click", () => {
    toggleLikeTrack(trackCatalog[currentTrackIndex].id);
  });
  
  elHeroLikeBtn.addEventListener("click", () => {
    const heroId = parseInt(elHeroBanner.getAttribute("data-track-id"), 10);
    toggleLikeTrack(heroId);
  });
  
  // Seek bar manual adjustments
  elProgressSlider.addEventListener("input", () => {
    updateSliderFill(elProgressSlider, elProgressFill);
  });
  
  elProgressSlider.addEventListener("change", () => {
    initAudioContext();
    const duration = isSynthActive ? trackCatalog[currentTrackIndex].durationSec : (audioPlayer.duration || 0);
    const newTime = (elProgressSlider.value / 100) * duration;
    
    if (isSynthActive) {
      currentSynthBeat = Math.floor(newTime / 0.25);
    } else {
      audioPlayer.currentTime = newTime;
    }
  });
  
  // Volume Slider trigger
  elVolumeSlider.addEventListener("input", () => {
    currentVolume = elVolumeSlider.value / 100;
    audioPlayer.volume = currentVolume;
    isMuted = currentVolume === 0;
    
    syncVolumeUI(currentVolume);
    saveStateToLocalStorage();
  });
  
  // Volume mute button toggle
  elVolumeMute.addEventListener("click", () => {
    initAudioContext();
    isMuted = !isMuted;
    
    if (isMuted) {
      audioPlayer.volume = 0;
      syncVolumeUI(0);
    } else {
      audioPlayer.volume = currentVolume;
      syncVolumeUI(currentVolume);
    }
  });
  
  // Search text input triggers
  elSearchInput.addEventListener("input", () => {
    const val = elSearchInput.value;
    filterBySearchQuery(val);
    
    if (val.trim() !== "") {
      elClearSearch.classList.remove("d-none");
    } else {
      elClearSearch.classList.add("d-none");
    }
  });
  
  elClearSearch.addEventListener("click", () => {
    elSearchInput.value = "";
    filterBySearchQuery("");
  });
  
  elSearchClearBtn.addEventListener("click", () => {
    elSearchInput.value = "";
    filterBySearchQuery("");
  });
  
  // Header User dropdown
  elProfileToggle.addEventListener("click", (e) => {
    e.stopPropagation();
    const open = elProfileMenu.classList.toggle("show");
    elProfileToggle.setAttribute("aria-expanded", open);
  });
  
  // Close profiles dropdown when clicking outside
  document.addEventListener("click", (e) => {
    if (!elProfileToggle.contains(e.target) && !elProfileMenu.contains(e.target)) {
      elProfileMenu.classList.remove("show");
      elProfileToggle.setAttribute("aria-expanded", false);
    }
  });
  
  // Sidebar Playlist Creator simulation
  const addPlaylistAction = () => {
    const name = prompt("Enter a name for your new playlist:");
    if (name && name.trim() !== "") {
      userPlaylists.push(name.trim());
      populateSidebarPlaylists();
      saveStateToLocalStorage();
    }
  };
  
  if (elCreatePlaylistBtn) elCreatePlaylistBtn.addEventListener("click", addPlaylistAction);
  if (elLibraryCreateBtn) elLibraryCreateBtn.addEventListener("click", addPlaylistAction);
  
  // Sidebar navigation panel highlight toggles
  document.querySelectorAll(".nav-item").forEach(item => {
    item.addEventListener("click", (e) => {
      document.querySelectorAll(".nav-item").forEach(btn => btn.classList.remove("active"));
      item.classList.add("active");
      
      const targetId = item.id;
      if (targetId === "nav-home-btn") {
        elSearchInput.value = "";
        filterBySearchQuery("");
        elMainScrollContent.scrollTo({ top: 0, behavior: "smooth" });
      } else if (targetId === "nav-search-btn") {
        elSearchInput.focus();
        elMainScrollContent.scrollTo({ top: 0, behavior: "smooth" });
      }
    });
  });
  
  // Mobile Nav Click Triggers
  document.querySelectorAll(".mobile-nav-item").forEach(item => {
    item.addEventListener("click", (e) => {
      e.preventDefault();
      document.querySelectorAll(".mobile-nav-item").forEach(btn => btn.classList.remove("active"));
      item.classList.add("active");
      
      const targetId = item.id;
      if (targetId === "mobile-home-btn") {
        elSearchInput.value = "";
        filterBySearchQuery("");
        elMainScrollContent.scrollTo({ top: 0, behavior: "smooth" });
      } else if (targetId === "mobile-search-btn") {
        elSearchInput.focus();
        elMainScrollContent.scrollTo({ top: 0, behavior: "smooth" });
      } else if (targetId === "mobile-library-btn") {
        addPlaylistAction();
      }
    });
  });
  
  // Fullscreen visual mockup toggle
  const elFullscreenBtn = document.getElementById("ctrl-fullscreen");
  if (elFullscreenBtn) {
    elFullscreenBtn.addEventListener("click", () => {
      if (!document.fullscreenElement) {
        document.documentElement.requestFullscreen().catch(err => {
          alert(`Error trying to enable fullscreen: ${err.message}`);
        });
      } else {
        document.exitFullscreen();
      }
    });
  }
  
  // Keyboard Shortcuts navigation
  document.addEventListener("keydown", (e) => {
    // Avoid interfering with typing in input fields
    if (document.activeElement.tagName === "INPUT" || document.activeElement.tagName === "TEXTAREA") {
      return;
    }
    
    switch (e.code) {
      case "Space":
        e.preventDefault();
        initAudioContext();
        togglePlayPause();
        break;
      case "ArrowRight":
        // Skip 5 seconds
        e.preventDefault();
        initAudioContext();
        if (isSynthActive) {
          currentSynthBeat = Math.min(
            Math.floor(trackCatalog[currentTrackIndex].durationSec / 0.25),
            currentSynthBeat + 20
          );
        } else {
          audioPlayer.currentTime = Math.min(audioPlayer.duration || 0, audioPlayer.currentTime + 5);
        }
        break;
      case "ArrowLeft":
        // Rewind 5 seconds
        e.preventDefault();
        initAudioContext();
        if (isSynthActive) {
          currentSynthBeat = Math.max(0, currentSynthBeat - 20);
        } else {
          audioPlayer.currentTime = Math.max(0, audioPlayer.currentTime - 5);
        }
        break;
      case "ArrowUp":
        // Volume up 5%
        e.preventDefault();
        currentVolume = Math.min(1.0, currentVolume + 0.05);
        audioPlayer.volume = currentVolume;
        isMuted = false;
        syncVolumeUI(currentVolume);
        saveStateToLocalStorage();
        break;
      case "ArrowDown":
        // Volume down 5%
        e.preventDefault();
        currentVolume = Math.max(0.0, currentVolume - 0.05);
        audioPlayer.volume = currentVolume;
        isMuted = currentVolume === 0;
        syncVolumeUI(currentVolume);
        saveStateToLocalStorage();
        break;
      case "KeyM":
        // Mute toggle
        e.preventDefault();
        initAudioContext();
        isMuted = !isMuted;
        audioPlayer.volume = isMuted ? 0 : currentVolume;
        syncVolumeUI(isMuted ? 0 : currentVolume);
        break;
      case "KeyN":
        // Play Next
        e.preventDefault();
        initAudioContext();
        playNextTrack();
        break;
      case "KeyP":
        // Play Prev
        e.preventDefault();
        initAudioContext();
        playPrevTrack();
        break;
    }
  });
}
