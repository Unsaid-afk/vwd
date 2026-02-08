
import './style.css'


// State
const STATE = {
  unlockedDays: [],
  visitedDays: JSON.parse(localStorage.getItem('visitedDays') || '[]'),
  devMode: false
};

// Utilities
const $ = (selector) => document.querySelector(selector);
const $$ = (selector) => document.querySelectorAll(selector);


// Spotify Tracks Map
const TRACKS = {
  0: '0tgVpDi06FyKpA1z0VMD4v', // Hub: Perfect - Ed Sheeran
  1: '1ccZZf0IQi5y0bHMl2aGDF', // Rose: Gulaabi Aankhen - Sanam
  2: '2rOnSn2piaqLAlYjtfUBlY', // Propose: Raataan Lambiyan - Jubin Nautiyal
  3: '1eZefeDb8uOsjvcbl1fJrG', // Chocolate: Main Rang Sharbaton Ka - Atif Aslam
  4: '6bdpj89aYEBjhpsenXAsmO', // Teddy: Enna Sona - Arijit Singh
  5: '5uCax9HTNlzGybIStD3vDh', // Promise: Say You Won't Let Go - James Arthur
  6: '3Fz278xH50yIByFzD4yNf9', // Hug: Lag Ja Gale - Lata Mangeshkar (Classic)
  7: '5bVmOD7UKfP2iLFUGMtdnS', // Kiss: Mast Magan - Arijit Singh
  8: '2plbrEY59IikOBgBGLjaoe', // Valentine: Die With A Smile - Lady Gaga & Bruno Mars
};

function updateSpotify(dayIndex) {
  const iframe = document.getElementById('spotify-player');
  if (!iframe) return;

  const trackId = TRACKS[dayIndex] || TRACKS[0];
  const newSrc = `https://open.spotify.com/embed/track/${trackId}?utm_source=generator&theme=0&autoplay=1`;

  // Only update if changed
  if (!iframe.src.includes(trackId)) {
    iframe.src = newSrc;
  }
}

// Music Toggle Function
function toggleMusic() {
  const iframe = $('#spotify-player');
  const btn = $('#music-toggle-btn');

  if (!iframe) return;

  // Check current state (default is visible)
  const isHidden = iframe.style.opacity === '0';

  if (isHidden) {
    // Show
    iframe.style.opacity = '1';
    iframe.style.height = '80px';
    iframe.style.pointerEvents = 'all';
    iframe.style.transform = 'translateY(0)';
    if (btn) btn.innerText = '🔽';
  } else {
    // Hide
    iframe.style.opacity = '0';
    iframe.style.height = '0px';
    iframe.style.pointerEvents = 'none';
    iframe.style.transform = 'translateY(20px)';
    if (btn) btn.innerText = '🎵';
  }
}




// Date Logic
function toggleTick(day) {
  if (STATE.visitedDays.includes(day)) {
    STATE.visitedDays = STATE.visitedDays.filter(d => d !== day);
  } else {
    STATE.visitedDays.push(day);
  }
  localStorage.setItem('visitedDays', JSON.stringify(STATE.visitedDays));
  checkDates();
}

function checkDates() {
  const now = new Date();

  $$('.day-tile').forEach(tile => {
    const day = parseInt(tile.dataset.day);
    const dateStr = tile.dataset.date;
    const unlockDate = new Date(dateStr + "T00:00:00");

    // Check if unlocked
    if (STATE.devMode || now >= unlockDate) {
      tile.classList.remove('locked');
      tile.onclick = () => openDay(day);

      // Dev Mode: Right click to toggle tick
      tile.oncontextmenu = (e) => {
        if (STATE.devMode) {
          e.preventDefault();
          toggleTick(day);
        }
      };

      // Check if visited
      if (STATE.visitedDays.includes(day)) {
        tile.classList.add('completed');
      } else {
        tile.classList.remove('completed');
      }
    } else {
      tile.classList.add('locked');
      tile.onclick = () => alert("Patience, my love! This day hasn't arrived yet. 💖");
      tile.oncontextmenu = null;
    }
  });
}

function openDay(day) {
  const modal = $(`#modal-${day}`);
  if (modal) {
    modal.classList.add('active');

    // Day 3, 4, 8: auto-complete on open or simple interaction, 
    // but others need specific actions.
    if (day === 8 && !STATE.visitedDays.includes(day)) {
      completeDay(day);
    }

    initDayLogic(day);
    updateSpotify(day); // specific song
  }
}

window.closeModal = () => {
  $$('.full-screen').forEach(m => m.classList.remove('active'));
  checkDates(); // Refresh UI state
  updateSpotify(0); // Back to Hub song
}

function completeDay(day) {
  if (!STATE.visitedDays.includes(day)) {
    STATE.visitedDays.push(day);
    localStorage.setItem('visitedDays', JSON.stringify(STATE.visitedDays));
    checkDates();
    // Celebrate!
    triggerConfetti();
  }
}

// Day Specific Logic Initialization
function initDayLogic(day) {
  switch (day) {
    case 1: initRoses(); break;
    case 2: initPropose(); break;
    case 3: initChoco(); break;
    case 4: initTeddy(); break;
    case 5: initPromise(); break;
    case 6: initHug(); break;
    case 7: initKiss(); break;
    case 8: initValentine(); break;
  }
}


// --- Day 1: Roses ---
function initRoses() {
  window.allowDrop = (ev) => ev.preventDefault();
  window.drag = (ev) => ev.dataTransfer.setData("text", ev.target.id);
  window.drop = (ev) => {
    ev.preventDefault();
    var data = ev.dataTransfer.getData("text");
    const original = document.getElementById(data);

    // Create container for rose to handle transform
    const wrapper = document.createElement('div');
    wrapper.style.position = 'absolute';
    wrapper.style.left = (ev.offsetX - 25) + 'px';
    wrapper.style.top = (ev.offsetY - 25) + 'px';
    wrapper.style.pointerEvents = 'none'; // Prevent interfering with subsequent drops

    const clone = original.cloneNode(true);
    clone.id = "";

    // Add random rotation and scale for natural look
    const rot = Math.random() * 60 - 30;
    const scale = Math.random() * 0.4 + 1.0;
    clone.style.transform = `rotate(${rot}deg) scale(${scale})`;

    wrapper.appendChild(clone);
    ev.target.appendChild(wrapper);

    // Add a sweet note (improved colors)
    const notes = ["Beautiful!", "Love!", "Forever!", "Mine!", "Perfect!"];
    const note = document.createElement('div');
    note.innerText = notes[Math.floor(Math.random() * notes.length)];
    note.className = 'floating';
    note.style.position = 'absolute';
    note.style.fontSize = '1.2rem';
    note.style.fontWeight = '800';
    note.style.color = '#ff4757';
    note.style.zIndex = '100';
    note.style.textShadow = '2px 2px 0px white';
    note.style.pointerEvents = 'none';
    note.style.left = (ev.offsetX) + 'px';
    note.style.top = (ev.offsetY - 50) + 'px';
    ev.target.appendChild(note);

    // Animate out note
    setTimeout(() => note.remove(), 2000);

    if (!STATE.visitedDays.includes(1)) {
      if (!$('#finish-bouquet')) {
        const btn = document.createElement('button');
        btn.id = 'finish-bouquet';
        btn.className = 'btn';
        btn.innerText = 'Finish My Bouquet 💐';
        btn.style.marginTop = '20px';
        btn.style.background = 'linear-gradient(45deg, #ff9ff3, #feca57)';
        btn.onclick = () => {
          completeDay(1);
          alert("Beautiful! Saved forever.");
          btn.remove();
        };
        // Append to modal-1 directly after container
        $('#bouquet-container').after(btn);
      }
    }
  };
}

// --- Day 2: Propose ---
function initPropose() {
  const btnNo = $('#no-btn');
  const btnYes = $('#yes-btn');
  const msg = $('#propose-message');

  if (btnNo) {
    btnNo.onmouseover = () => {
      const x = Math.random() * (window.innerWidth - 100);
      const y = Math.random() * (window.innerHeight - 100);
      btnNo.style.position = 'fixed';
      btnNo.style.left = x + 'px';
      btnNo.style.top = y + 'px';
    };
  }

  if (btnYes) {
    btnYes.onclick = () => {
      msg.style.display = 'block';
      completeDay(2);
    };
  }
}

// --- Day 3: Chocolate ---
function initChoco() {
  const grid = $('#chocolate-grid');
  if (grid.children.length === 0) {
    const memories = ["First Date", "First Kiss", "Late Night Talks", "Movie Marathon", "Cooking Fails", "Laughs"];
    memories.forEach(mem => {
      const c = document.createElement('div');
      c.className = 'chocolate';
      c.innerText = "?";
      c.onclick = () => {
        c.classList.add('unwrapped');
        c.innerText = mem;
        $('#choco-msg').innerText = "Sweet memory: " + mem;
        if (!STATE.visitedDays.includes(3)) completeDay(3);
      };
      grid.appendChild(c);
    });
  }
}

// --- Day 4: Teddy ---
function initTeddy() {
  const teddy = $('#teddy-bear');
  const msg = $('#teddy-msg');
  if (teddy) {
    teddy.onclick = () => {
      const msgs = ["Hug me!", "I'm soft!", "Love you!", "Cuddle time!"];
      msg.innerText = msgs[Math.floor(Math.random() * msgs.length)];
      teddy.style.transform = 'scale(1.2)';
      setTimeout(() => teddy.style.transform = 'scale(1)', 200);
      if (!STATE.visitedDays.includes(4)) completeDay(4);
    };
  }
}

// --- Day 5: Promise ---
function initPromise() {
  const canvas = $('#promise-canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  let painting = false;

  function startPosition(e) {
    painting = true;
    draw(e);
  }
  function finishedPosition() {
    painting = false;
    ctx.beginPath();
  }
  function draw(e) {
    if (!painting) return;
    const rect = canvas.getBoundingClientRect();
    ctx.lineWidth = 2;
    ctx.lineCap = 'round';
    ctx.strokeStyle = '#F7CAC9';

    ctx.lineTo(e.clientX - rect.left, e.clientY - rect.top);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(e.clientX - rect.left, e.clientY - rect.top);
  }

  canvas.addEventListener('mousedown', startPosition);
  canvas.addEventListener('mouseup', finishedPosition);
  canvas.addEventListener('mousemove', draw);

  $('#clear-sign').onclick = () => ctx.clearRect(0, 0, 300, 150);
  $('#save-sign').onclick = () => {
    alert("Promise Sealed! 🤞");
    completeDay(5);
  };
}

// --- Day 6: Hug ---
function initHug() {
  const btn = $('#hug-btn');
  const fill = $('#hug-meter-fill');
  let interval;
  let width = 0;

  btn.onmousedown = () => {
    width = 0;
    fill.style.width = '0%';
    interval = setInterval(() => {
      width += 5;
      fill.style.width = width + '%';
      if (width >= 100) {
        clearInterval(interval);
        completeDay(6);
        alert("HUG SENT! 🤗");
      }
    }, 100);
  };
  btn.onmouseup = () => {
    clearInterval(interval);
    if (width < 100) {
      width = 0;
      fill.style.width = '0%';
    }
  };
}

// --- Day 7: Kiss ---
function initKiss() {
  const canvas = $('#scratch-canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');

  // Fill with gray - overlay color
  const width = canvas.width;
  const height = canvas.height;

  ctx.fillStyle = '#ced6e0';
  ctx.fillRect(0, 0, width, height);

  // Add some text on top of the scratch layer
  ctx.fillStyle = '#747d8c';
  ctx.font = 'bold 16px Inter';
  ctx.textAlign = 'center';
  ctx.fillText("✨ SCRATCH GENTLY ✨", width / 2, height / 2);

  let isDrawing = false;

  const startScratch = () => isDrawing = true;
  const endScratch = () => {
    isDrawing = false;
    if (!STATE.visitedDays.includes(7)) completeDay(7);
  };
  const doScratch = (x, y) => {
    if (!isDrawing) return;
    ctx.globalCompositeOperation = 'destination-out';
    ctx.beginPath();
    ctx.arc(x, y, 30, 0, Math.PI * 2);
    ctx.fill();
  };

  // Mouse Events
  canvas.addEventListener('mousedown', startScratch);
  canvas.addEventListener('mouseup', endScratch);
  canvas.addEventListener('mousemove', (e) => {
    const rect = canvas.getBoundingClientRect();
    doScratch(e.clientX - rect.left, e.clientY - rect.top);
  });

  // Touch Events (for mobile)
  canvas.addEventListener('touchstart', (e) => {
    // e.preventDefault();
    startScratch();
  }, { passive: false });
  canvas.addEventListener('touchend', endScratch);
  canvas.addEventListener('touchmove', (e) => {
    // e.preventDefault();
    const rect = canvas.getBoundingClientRect();
    const touch = e.touches[0];
    doScratch(touch.clientX - rect.left, touch.clientY - rect.top);
  }, { passive: false });
}

// --- Day 8: Valentine ---
function initValentine() {
  if (!STATE.galleryInit) {
    STATE.galleryInit = true;
  }
}

// Global Confetti
function triggerConfetti() {
  if (window.confetti) {
    window.confetti({
      particleCount: 100,
      spread: 70,
      origin: { y: 0.6 }
    });
  }
}

// Initialize
document.addEventListener('DOMContentLoaded', () => {
  document.body.style.opacity = 1;
  checkDates();

  // Dev Mode Button (Password Protected)
  const devBtn = $('#dev-unlock-btn');
  if (devBtn) {
    devBtn.onclick = () => {
      if (STATE.devMode) {
        // If already on, turn off without password
        STATE.devMode = false;
        devBtn.innerText = "🔒 Developer Mode: Check All Pages";
        devBtn.style.background = "rgba(0,0,0,0.5)";
        checkDates();
      } else {
        // Ask for password to unlock
        const password = prompt("Enter Developer Password (hint: love):");
        if (password && password.toLowerCase() === "love") {
          STATE.devMode = true;
          devBtn.innerText = "🔓 Developer Mode: ON (All Unlocked)";
          devBtn.style.background = "#2ed573";
          checkDates();
        } else if (password !== null) {
          alert("Access Denied: Wrong Password 🚫");
        }
      }
    };
  }

  // Music Button
  const musicBtn = $('#music-toggle-btn');
  if (musicBtn) {
    musicBtn.onclick = toggleMusic;
  }
});
