(function () {
  const ACCESS_KEY = 'HLanova0880';

  const KEYS = {
    notes: 'hl_v3_notes',
    mirror: 'hl_v3_mirror',
    dailyCheckins: 'hl_v3_daily_checkins',
    healthTargets: 'hl_v3_health_targets',
    alarms: 'hl_v3_alarms',
    photo: 'hl_v3_photo',
    theme: 'hl_v3_theme',
    profile: 'hl_v3_profile'
  };

  const DEFAULT_PRAYERS = ['Subuh', 'Dzuhur', 'Ashar', 'Maghrib', 'Isya'];
  const DEFAULT_HEALTH = [
    'Minum air putih cukup',
    'Olahraga / peregangan ringan',
    'Tidur tepat waktu'
  ];

  const FALLBACK_LFC =
    'data:image/svg+xml;utf8,' +
    encodeURIComponent(
      '<svg xmlns="http://www.w3.org/2000/svg" width="120" height="120"><rect width="120" height="120" fill="#c8102e"/><text x="50%" y="56%" dominant-baseline="middle" text-anchor="middle" fill="#ffffff" font-family="sans-serif" font-size="38" font-weight="800">LFC</text></svg>'
    );

  const FALLBACK_HERO =
    'data:image/svg+xml;utf8,' +
    encodeURIComponent(
      '<svg xmlns="http://www.w3.org/2000/svg" width="800" height="500"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#1b1f2a"/><stop offset="100%" stop-color="#5c0916"/></linearGradient></defs><rect width="800" height="500" fill="url(#g)"/><text x="50%" y="46%" dominant-baseline="middle" text-anchor="middle" fill="#ffffff" font-family="sans-serif" font-size="40" font-weight="800">Hendri Lanova</text><text x="50%" y="56%" dominant-baseline="middle" text-anchor="middle" fill="#facc15" font-family="sans-serif" font-size="22" font-weight="700">YNWA • #93</text></svg>'
    );

  const loginScreen = document.getElementById('loginScreen');
  const appLayout = document.getElementById('appLayout');
  const loginForm = document.getElementById('loginForm');
  const passcodeInput = document.getElementById('passcodeInput');
  const loginNotice = document.getElementById('loginNotice');
  const lockBtn = document.getElementById('lockBtn');

  const lfcLogoImg = document.getElementById('lfcLogoImg');
  const profileBtn = document.getElementById('profileBtn');
  const profileModal = document.getElementById('profileModal');
  const closeProfileModalBtn = document.getElementById('closeProfileModalBtn');
  const profileForm = document.getElementById('profileForm');
  const profileNameInput = document.getElementById('profileNameInput');
  const profileBioInput = document.getElementById('profileBioInput');
  const topbarProfileName = document.getElementById('topbarProfileName');
  const heroCenterName = document.getElementById('heroCenterName');
  const profileDisplayName = document.getElementById('profileDisplayName');
  const profileDisplayRole = document.getElementById('profileDisplayRole');

  const topbarClock = document.getElementById('topbarClock');
  const todayDate = document.getElementById('todayDate');
  const bigDeviceClock = document.getElementById('bigDeviceClock');
  const bigDeviceDate = document.getElementById('bigDeviceDate');
  const themeToggleBtn = document.getElementById('themeToggleBtn');
  const exportJsonBtn = document.getElementById('exportJsonBtn');
  const importJsonInput = document.getElementById('importJsonInput');

  const featuredPhotoPreview = document.getElementById('featuredPhotoPreview');
  const chipBtns = document.querySelectorAll('.chip-btn');

  // Dashboard camera
  const dashStartCamBtn = document.getElementById('dashStartCamBtn');
  const dashCaptureBtn = document.getElementById('dashCaptureBtn');
  const dashStopCamBtn = document.getElementById('dashStopCamBtn');
  const dashCamCaption = document.getElementById('dashCamCaption');
  const dashCameraVideo = document.getElementById('dashCameraVideo');
  const dashCameraCanvas = document.getElementById('dashCameraCanvas');
  const dashCameraPlaceholder = document.getElementById('dashCameraPlaceholder');
  const dashCameraStatus = document.getElementById('dashCameraStatus');

  // Camera page
  const absenNoteInput = document.getElementById('absenNoteInput');
  const cameraVideo = document.getElementById('cameraVideo');
  const cameraCanvas = document.getElementById('cameraCanvas');
  const cameraPlaceholder = document.getElementById('cameraPlaceholder');
  const startCameraBtn = document.getElementById('startCameraBtn');
  const capturePhotoBtn = document.getElementById('capturePhotoBtn');
  const stopCameraBtn = document.getElementById('stopCameraBtn');
  const cameraStatus = document.getElementById('cameraStatus');

  // Notes & Mirror Gallery
  const noteForm = document.getElementById('noteForm');
  const noteEditId = document.getElementById('noteEditId');
  const noteTitle = document.getElementById('noteTitle');
  const noteCategory = document.getElementById('noteCategory');
  const noteContent = document.getElementById('noteContent');
  const cancelNoteEditBtn = document.getElementById('cancelNoteEditBtn');
  const noteSearch = document.getElementById('noteSearch');
  const noteFilterCategory = document.getElementById('noteFilterCategory');
  const notesList = document.getElementById('notesList');
  const mirrorPhotosList = document.getElementById('mirrorPhotosList');

  // Daily
  const calendarMonthTitle = document.getElementById('calendarMonthTitle');
  const checkinDayLabel = document.getElementById('checkinDayLabel');
  const calendarGrid = document.getElementById('calendarGrid');
  const dailyMoodInput = document.getElementById('dailyMoodInput');
  const prayerChecklist = document.getElementById('prayerChecklist');
  const healthAddForm = document.getElementById('healthAddForm');
  const healthNewInput = document.getElementById('healthNewInput');
  const healthChecklist = document.getElementById('healthChecklist');

  // Alarm & Stopwatch
  const alarmForm = document.getElementById('alarmForm');
  const alarmTimeInput = document.getElementById('alarmTimeInput');
  const alarmLabelInput = document.getElementById('alarmLabelInput');
  const alarmAudioFileInput = document.getElementById('alarmAudioFileInput');
  const selectedAudioName = document.getElementById('selectedAudioName');
  const testSoundBtn = document.getElementById('testSoundBtn');
  const stopTestSoundBtn = document.getElementById('stopTestSoundBtn');
  const alarmList = document.getElementById('alarmList');
  const alarmBanner = document.getElementById('alarmBanner');
  const alarmBannerTitle = document.getElementById('alarmBannerTitle');
  const alarmBannerTime = document.getElementById('alarmBannerTime');
  const dismissAlarmBtn = document.getElementById('dismissAlarmBtn');
  const stopwatchDisplay = document.getElementById('stopwatchDisplay');
  const swStartBtn = document.getElementById('swStartBtn');
  const swResetBtn = document.getElementById('swResetBtn');

  let notes = loadJson(KEYS.notes, []);
  let mirrorPhotos = loadJson(KEYS.mirror, []);
  let dailyCheckins = loadJson(KEYS.dailyCheckins, {});
  let healthTargets = loadJson(
    KEYS.healthTargets,
    DEFAULT_HEALTH.map((label, i) => ({ id: 'ht-' + i, label }))
  );
  let alarms = loadJson(KEYS.alarms, []);
  let profileData = loadJson(KEYS.profile, {
    name: 'Hendri Lanova',
    bio: 'TKJ • Marc Márquez (#93) & Liverpool FC'
  });

  let activeStream = null;
  let activeVideoEl = null;
  let pendingAudioDataUrl = '';
  let pendingAudioLabel = 'Nada default: Beep bawaan';
  let alarmAudioPlayer = null;
  let triggeredToday = new Set();
  let clockTimer = null;
  let swRunning = false;
  let swElapsedMs = 0;
  let swLastTick = 0;
  let currentPage = 'dashboard';

  function todayKey() {
    const now = new Date();
    const off = now.getTimezoneOffset() * 60000;
    return new Date(now.getTime() - off).toISOString().slice(0, 10);
  }

  function nowHm() {
    return new Date().toTimeString().slice(0, 5);
  }

  function loadJson(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch (_e) {
      return fallback;
    }
  }

  function saveJson(key, val) {
    localStorage.setItem(key, JSON.stringify(val));
  }

  function esc(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function getTodayCheckin() {
    const k = todayKey();
    if (!dailyCheckins[k]) {
      dailyCheckins[k] = { mood: '', prayers: {}, healthDone: {} };
    }
    return dailyCheckins[k];
  }

  function applyProfileUI() {
    const n = (profileData.name || 'Hendri Lanova').trim();
    const b = (profileData.bio || 'TKJ • Marc Márquez (#93) & Liverpool FC').trim();
    if (topbarProfileName) topbarProfileName.textContent = n;
    if (heroCenterName) heroCenterName.textContent = n;
    if (profileDisplayName) profileDisplayName.textContent = n;
    if (profileDisplayRole) profileDisplayRole.textContent = b;
    if (profileNameInput) profileNameInput.value = n;
    if (profileBioInput) profileBioInput.value = b;
  }

  if (lfcLogoImg) {
    lfcLogoImg.addEventListener('error', () => {
      lfcLogoImg.src = FALLBACK_LFC;
    });
  }

  profileBtn.addEventListener('click', () => {
    applyProfileUI();
    profileModal.classList.remove('hidden');
  });

  closeProfileModalBtn.addEventListener('click', () => {
    profileModal.classList.add('hidden');
  });

  profileForm.addEventListener('submit', (e) => {
    e.preventDefault();
    profileData = {
      name: profileNameInput.value.trim() || 'Hendri Lanova',
      bio: profileBioInput.value.trim()
    };
    saveJson(KEYS.profile, profileData);
    applyProfileUI();
    profileModal.classList.add('hidden');
  });

  /* LOGIN */
  function openApp() {
    loginScreen.classList.add('hidden');
    appLayout.classList.remove('hidden');
    applyProfileUI();
    renderAll();
    setPage(currentPage);
    tickClockAndAlarms();
    if (!clockTimer) {
      clockTimer = setInterval(tickClockAndAlarms, 250);
    }
  }

  function lockApp() {
    stopCamera();
    stopAlarmAudio();
    passcodeInput.value = '';
    loginNotice.textContent = '';
    appLayout.classList.add('hidden');
    loginScreen.classList.remove('hidden');
  }

  loginForm.addEventListener('submit', (e) => {
    e.preventDefault();
    if (passcodeInput.value === ACCESS_KEY) {
      loginNotice.textContent = '';
      openApp();
    } else {
      loginNotice.textContent = 'Kunci akses salah.';
    }
  });

  lockBtn.addEventListener('click', lockApp);

  /* CLOCK & STOPWATCH & ALARM CHECK */
  function formatStopwatch(ms) {
    const totalTenths = Math.floor(ms / 100);
    const tenths = totalTenths % 10;
    const totalSec = Math.floor(totalTenths / 10);
    const sec = totalSec % 60;
    const min = Math.floor(totalSec / 60);
    return `${String(min).padStart(2, '0')}:${String(sec).padStart(2, '0')}.${tenths}`;
  }

  function stopAlarmAudio() {
    if (alarmAudioPlayer) {
      alarmAudioPlayer.pause();
      alarmAudioPlayer.currentTime = 0;
      alarmAudioPlayer = null;
    }
  }

  function playBeepFallback() {
    try {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return;
      const ctx = new AudioCtx();
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(880, ctx.currentTime);
      gain.gain.setValueAtTime(0.16, ctx.currentTime);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start();
      osc.stop(ctx.currentTime + 0.5);
    } catch (_e) {}
  }

  function triggerAlarmSound(audioDataUrl) {
    stopAlarmAudio();
    if (audioDataUrl) {
      try {
        alarmAudioPlayer = new Audio(audioDataUrl);
        alarmAudioPlayer.loop = true;
        alarmAudioPlayer.play().catch(() => playBeepFallback());
        return;
      } catch (_e) {}
    }
    playBeepFallback();
  }

  function tickClockAndAlarms() {
    const now = new Date();
    const timeStr = now.toLocaleTimeString('id-ID', { hour12: false });
    const dateShort = now
      .toLocaleDateString('id-ID', { weekday: 'short', day: '2-digit', month: 'short', year: 'numeric' })
      .toUpperCase();
    const dateFull = now.toLocaleDateString('id-ID', {
      weekday: 'long',
      day: 'numeric',
      month: 'long',
      year: 'numeric'
    });

    if (topbarClock) topbarClock.textContent = 'Jam: ' + timeStr;
    if (todayDate) todayDate.textContent = dateShort;
    if (bigDeviceClock) bigDeviceClock.textContent = timeStr;
    if (bigDeviceDate) bigDeviceDate.textContent = dateFull;

    if (swRunning) {
      const delta = now.getTime() - swLastTick;
      swLastTick = now.getTime();
      swElapsedMs += delta;
      if (stopwatchDisplay) stopwatchDisplay.textContent = formatStopwatch(swElapsedMs);
    }

    const hm = now.toTimeString().slice(0, 5);
    const prefix = todayKey() + '-';
    alarms.forEach((al) => {
      if (!al.enabled || al.time !== hm) return;
      const fireId = prefix + al.id;
      if (triggeredToday.has(fireId)) return;
      triggeredToday.add(fireId);
      triggerAlarmSound(al.audioUrl || '');
      if (alarmBanner) {
        alarmBannerTitle.textContent = 'ALARM: ' + (al.label || 'Pengingat');
        alarmBannerTime.textContent = ' (' + al.time + ')';
        alarmBanner.classList.remove('hidden');
      }
    });
  }

  swStartBtn.addEventListener('click', () => {
    if (!swRunning) {
      swRunning = true;
      swLastTick = Date.now();
      swStartBtn.textContent = 'Jeda';
    } else {
      swRunning = false;
      swStartBtn.textContent = 'Mulai';
    }
  });

  swResetBtn.addEventListener('click', () => {
    swRunning = false;
    swElapsedMs = 0;
    swStartBtn.textContent = 'Mulai';
    if (stopwatchDisplay) stopwatchDisplay.textContent = '00:00.0';
  });

  dismissAlarmBtn.addEventListener('click', () => {
    stopAlarmAudio();
    alarmBanner.classList.add('hidden');
  });

  /* HEADER PHOTO */
  function setHeaderPhoto(src) {
    const clean = String(src || '').trim() || 'assets/marquez/mm93-1.jpg';
    localStorage.setItem(KEYS.photo, clean);
    featuredPhotoPreview.onerror = () => {
      featuredPhotoPreview.onerror = null;
      featuredPhotoPreview.src = FALLBACK_HERO;
    };
    featuredPhotoPreview.src = clean;
    chipBtns.forEach((b) => b.classList.toggle('active', b.getAttribute('data-photo') === clean));
  }

  chipBtns.forEach((b) => b.addEventListener('click', () => setHeaderPhoto(b.getAttribute('data-photo'))));

  /* CAMERA MIRROR (DASHBOARD & CAMERA PAGE) */
  function stopCamera() {
    if (activeStream) {
      activeStream.getTracks().forEach((t) => t.stop());
      activeStream = null;
    }
    if (activeVideoEl) {
      activeVideoEl.srcObject = null;
      activeVideoEl = null;
    }
    dashCaptureBtn.disabled = true;
    dashStopCamBtn.disabled = true;
    dashCameraPlaceholder.classList.remove('hidden');
    capturePhotoBtn.disabled = true;
    stopCameraBtn.disabled = true;
    cameraPlaceholder.classList.remove('hidden');
  }

  async function startMirrorCamera(targetVideo, placeholderEl, captureBtn, stopBtn, statusEl) {
    try {
      if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
        statusEl.textContent = 'Browser tidak mendukung kamera.';
        return;
      }
      stopCamera();
      activeStream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: 'user' },
        audio: false
      });
      activeVideoEl = targetVideo;
      targetVideo.srcObject = activeStream;
      placeholderEl.classList.add('hidden');
      captureBtn.disabled = false;
      stopBtn.disabled = false;
      statusEl.textContent = 'Kamera mirror aktif.';
    } catch (_e) {
      statusEl.textContent = 'Izin kamera ditolak atau kamera tidak tersedia.';
    }
  }

  function captureMirrorPhoto(sourceVideo, canvasEl, captionText, statusEl) {
    if (!activeStream || !sourceVideo.videoWidth) return;
    const w = Math.min(sourceVideo.videoWidth, 640);
    const h = Math.round((sourceVideo.videoHeight / sourceVideo.videoWidth) * w) || 360;
    canvasEl.width = w;
    canvasEl.height = h;
    const ctx = canvasEl.getContext('2d');
    // Flip horizontal agar hasil jepretan sesuai tampilan mirror
    ctx.save();
    ctx.translate(w, 0);
    ctx.scale(-1, 1);
    ctx.drawImage(sourceVideo, 0, 0, w, h);
    ctx.restore();

    const stamp = new Date().toLocaleString('id-ID', { hour12: false });
    const label = (captionText || '').trim() || 'Foto Mirror';
    ctx.fillStyle = 'rgba(0,0,0,0.65)';
    ctx.fillRect(0, h - 32, w, 32);
    ctx.fillStyle = '#ffffff';
    ctx.font = '12px sans-serif';
    ctx.fillText(`${label} • ${stamp}`, 10, h - 11);

    const dataUrl = canvasEl.toDataURL('image/jpeg', 0.78);
    mirrorPhotos.unshift({
      id: 'mp-' + Date.now(),
      label,
      time: stamp,
      photo: dataUrl
    });
    saveJson(KEYS.mirror, mirrorPhotos);
    statusEl.textContent = 'Foto mirror tersimpan di bagian bawah Notes.';
    renderMirrorGallery();
    refreshDashboard();
  }

  dashStartCamBtn.addEventListener('click', () =>
    startMirrorCamera(dashCameraVideo, dashCameraPlaceholder, dashCaptureBtn, dashStopCamBtn, dashCameraStatus)
  );
  dashStopCamBtn.addEventListener('click', () => {
    stopCamera();
    dashCameraStatus.textContent = 'Kamera dimatikan.';
  });
  dashCaptureBtn.addEventListener('click', () => {
    captureMirrorPhoto(dashCameraVideo, dashCameraCanvas, dashCamCaption.value, dashCameraStatus);
    dashCamCaption.value = '';
  });

  startCameraBtn.addEventListener('click', () =>
    startMirrorCamera(cameraVideo, cameraPlaceholder, capturePhotoBtn, stopCameraBtn, cameraStatus)
  );
  stopCameraBtn.addEventListener('click', () => {
    stopCamera();
    cameraStatus.textContent = 'Kamera dimatikan.';
  });
  capturePhotoBtn.addEventListener('click', () => {
    captureMirrorPhoto(cameraVideo, cameraCanvas, absenNoteInput.value, cameraStatus);
    absenNoteInput.value = '';
  });

  /* NOTES & MIRROR GALLERY */
  function resetNoteForm() {
    noteEditId.value = '';
    noteTitle.value = '';
    noteCategory.value = 'Harian';
    noteContent.value = '';
    cancelNoteEditBtn.classList.add('hidden');
  }

  function renderNotes() {
    const q = (noteSearch.value || '').trim().toLowerCase();
    const cat = noteFilterCategory.value || 'ALL';
    const filtered = notes.filter(
      (n) => (cat === 'ALL' || n.category === cat) && (!q || `${n.title} ${n.content} ${n.category}`.toLowerCase().includes(q))
    );

    if (!filtered.length) {
      notesList.innerHTML = '<div class="empty-state">Belum ada catatan.</div>';
      return;
    }

    notesList.innerHTML = filtered
      .map(
        (n) => `
          <article class="item-box" data-tag="${esc(n.category)}">
            <div class="item-head">
              <div>
                <h4 class="item-title">${esc(n.title)}</h4>
                <div class="item-meta">${esc(n.category)} • ${esc(n.updatedAt)}</div>
              </div>
              <div class="item-actions">
                <button type="button" class="btn btn-sm" data-note-act="edit" data-id="${esc(n.id)}">Edit</button>
                <button type="button" class="btn btn-sm btn-danger" data-note-act="del" data-id="${esc(n.id)}">Hapus</button>
              </div>
            </div>
            <p class="item-body">${esc(n.content)}</p>
          </article>
        `
      )
      .join('');
  }

  function renderMirrorGallery() {
    if (!mirrorPhotos.length) {
      mirrorPhotosList.innerHTML = '<div class="empty-state">Belum ada hasil gambar mirror.</div>';
      return;
    }

    mirrorPhotosList.innerHTML = mirrorPhotos
      .map(
        (m) => `
          <div class="mirror-card">
            <img src="${m.photo}" alt="${esc(m.label)}" />
            <div class="mirror-card-body">
              <div class="item-title" style="font-size:13.5px;">${esc(m.label)}</div>
              <div class="item-meta">${esc(m.time)}</div>
              <button type="button" class="btn btn-sm btn-danger" style="margin-top:8px;" data-mirror-del="${esc(m.id)}">Hapus</button>
            </div>
          </div>
        `
      )
      .join('');
  }

  noteForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const title = noteTitle.value.trim();
    const category = noteCategory.value;
    const content = noteContent.value.trim();
    if (!title || !content) return;

    const stamp = new Date().toLocaleString('id-ID', { hour12: false });
    if (noteEditId.value) {
      notes = notes.map((n) => (n.id === noteEditId.value ? { ...n, title, category, content, updatedAt: stamp } : n));
    } else {
      notes.unshift({ id: 'nt-' + Date.now(), title, category, content, updatedAt: stamp });
    }
    saveJson(KEYS.notes, notes);
    resetNoteForm();
    renderNotes();
    refreshDashboard();
  });

  cancelNoteEditBtn.addEventListener('click', resetNoteForm);
  noteSearch.addEventListener('input', renderNotes);
  noteFilterCategory.addEventListener('change', renderNotes);

  notesList.addEventListener('click', (e) => {
    const btn = e.target.closest('button[data-note-act]');
    if (!btn) return;
    const act = btn.getAttribute('data-note-act');
    const id = btn.getAttribute('data-id');
    const target = notes.find((n) => n.id === id);
    if (!target) return;

    if (act === 'edit') {
      noteEditId.value = target.id;
      noteTitle.value = target.title;
      noteCategory.value = target.category || 'Harian';
      noteContent.value = target.content;
      cancelNoteEditBtn.classList.remove('hidden');
    } else if (act === 'del') {
      notes = notes.filter((n) => n.id !== id);
      saveJson(KEYS.notes, notes);
      renderNotes();
      refreshDashboard();
    }
  });

  mirrorPhotosList.addEventListener('click', (e) => {
    const btn = e.target.closest('button[data-mirror-del]');
    if (!btn) return;
    const id = btn.getAttribute('data-mirror-del');
    mirrorPhotos = mirrorPhotos.filter((m) => m.id !== id);
    saveJson(KEYS.mirror, mirrorPhotos);
    renderMirrorGallery();
    refreshDashboard();
  });

  /* DAILY CALENDAR & CHECK-IN */
  function renderCalendar() {
    const now = new Date();
    const year = now.getFullYear();
    const month = now.getMonth();
    const todayNum = now.getDate();

    if (calendarMonthTitle) {
      calendarMonthTitle.textContent = now.toLocaleDateString('id-ID', { month: 'long', year: 'numeric' });
    }
    if (checkinDayLabel) {
      checkinDayLabel.textContent = 'Check-in: ' + todayKey();
    }

    const firstDay = new Date(year, month, 1).getDay();
    const daysInMonth = new Date(year, month + 1, 0).getDate();
    const dows = ['Min', 'Sen', 'Sel', 'Rab', 'Kam', 'Jum', 'Sab'];

    let html = dows.map((d) => `<div class="cal-dow">${d}</div>`).join('');
    for (let i = 0; i < firstDay; i++) {
      html += '<div></div>';
    }
    for (let day = 1; day <= daysInMonth; day++) {
      const isToday = day === todayNum;
      html += `<div class="cal-day ${isToday ? 'today' : ''}">${day}</div>`;
    }
    calendarGrid.innerHTML = html;
  }

  function renderDailyCheckin() {
    const chk = getTodayCheckin();
    dailyMoodInput.value = chk.mood || '';

    prayerChecklist.innerHTML = DEFAULT_PRAYERS.map((p) => {
      const checked = Boolean(chk.prayers && chk.prayers[p]);
      return `
        <div class="check-row">
          <div class="check-left">
            <input type="checkbox" data-prayer-chk="${esc(p)}" ${checked ? 'checked' : ''} />
            <span class="${checked ? 'done-text' : ''}"><strong>${esc(p)}</strong></span>
          </div>
          <span class="item-meta">${checked ? 'Selesai' : 'Belum'}</span>
        </div>
      `;
    }).join('');

    healthChecklist.innerHTML = healthTargets
      .map((h) => {
        const checked = Boolean(chk.healthDone && chk.healthDone[h.id]);
        return `
          <div class="check-row">
            <div class="check-left">
              <input type="checkbox" data-health-chk="${esc(h.id)}" ${checked ? 'checked' : ''} />
              <span class="${checked ? 'done-text' : ''}">${esc(h.label)}</span>
            </div>
            <button type="button" class="btn btn-sm btn-danger" data-health-rm="${esc(h.id)}">Hapus</button>
          </div>
        `;
      })
      .join('');
  }

  dailyMoodInput.addEventListener('input', () => {
    const chk = getTodayCheckin();
    chk.mood = dailyMoodInput.value;
    saveJson(KEYS.dailyCheckins, dailyCheckins);
  });

  prayerChecklist.addEventListener('change', (e) => {
    const cb = e.target.closest('input[data-prayer-chk]');
    if (!cb) return;
    const chk = getTodayCheckin();
    chk.prayers = chk.prayers || {};
    chk.prayers[cb.getAttribute('data-prayer-chk')] = cb.checked;
    saveJson(KEYS.dailyCheckins, dailyCheckins);
    renderDailyCheckin();
    refreshDashboard();
  });

  healthAddForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const label = healthNewInput.value.trim();
    if (!label) return;
    healthTargets.push({ id: 'ht-' + Date.now(), label });
    saveJson(KEYS.healthTargets, healthTargets);
    healthNewInput.value = '';
    renderDailyCheckin();
    refreshDashboard();
  });

  healthChecklist.addEventListener('change', (e) => {
    const cb = e.target.closest('input[data-health-chk]');
    if (!cb) return;
    const chk = getTodayCheckin();
    chk.healthDone = chk.healthDone || {};
    chk.healthDone[cb.getAttribute('data-health-chk')] = cb.checked;
    saveJson(KEYS.dailyCheckins, dailyCheckins);
    renderDailyCheckin();
    refreshDashboard();
  });

  healthChecklist.addEventListener('click', (e) => {
    const btn = e.target.closest('button[data-health-rm]');
    if (!btn) return;
    const id = btn.getAttribute('data-health-rm');
    healthTargets = healthTargets.filter((h) => h.id !== id);
    saveJson(KEYS.healthTargets, healthTargets);
    renderDailyCheckin();
    refreshDashboard();
  });

  /* ALARM & MEDIA AUDIO */
  alarmAudioFileInput.addEventListener('change', (e) => {
    const file = e.target.files && e.target.files[0];
    if (!file) {
      pendingAudioDataUrl = '';
      pendingAudioLabel = 'Nada default: Beep bawaan';
      selectedAudioName.textContent = pendingAudioLabel;
      return;
    }
    if (file.size > 3.5 * 1024 * 1024) {
      selectedAudioName.textContent = 'File terlalu besar (maksimal ~3.5 MB agar aman disimpan).';
      alarmAudioFileInput.value = '';
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      pendingAudioDataUrl = String(reader.result || '');
      pendingAudioLabel = 'Audio medsos: ' + file.name;
      selectedAudioName.textContent = pendingAudioLabel;
    };
    reader.readAsDataURL(file);
  });

  testSoundBtn.addEventListener('click', () => {
    triggerAlarmSound(pendingAudioDataUrl);
  });

  stopTestSoundBtn.addEventListener('click', () => {
    stopAlarmAudio();
  });

  function renderAlarms() {
    if (!alarms.length) {
      alarmList.innerHTML = '<div class="empty-state">Belum ada alarm.</div>';
      return;
    }
    alarmList.innerHTML = alarms
      .map(
        (a) => `
          <article class="item-box">
            <div class="item-head">
              <div>
                <h4 class="item-title">${esc(a.time)} — ${esc(a.label)}</h4>
                <div class="item-meta">${a.enabled ? 'Aktif' : 'Nonaktif'} • ${esc(a.audioLabel || 'Beep bawaan')}</div>
              </div>
              <div class="item-actions">
                <button type="button" class="btn btn-sm" data-alarm-act="toggle" data-id="${esc(a.id)}">${a.enabled ? 'Matikan' : 'Aktifkan'}</button>
                <button type="button" class="btn btn-sm btn-danger" data-alarm-act="del" data-id="${esc(a.id)}">Hapus</button>
              </div>
            </div>
          </article>
        `
      )
      .join('');
  }

  alarmForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const time = alarmTimeInput.value;
    const label = alarmLabelInput.value.trim();
    if (!time || !label) return;

    alarms.push({
      id: 'al-' + Date.now(),
      time,
      label,
      audioUrl: pendingAudioDataUrl,
      audioLabel: pendingAudioLabel,
      enabled: true
    });
    saveJson(KEYS.alarms, alarms);
    alarmLabelInput.value = '';
    alarmAudioFileInput.value = '';
    pendingAudioDataUrl = '';
    pendingAudioLabel = 'Nada default: Beep bawaan';
    selectedAudioName.textContent = pendingAudioLabel;
    renderAlarms();
    refreshDashboard();
  });

  alarmList.addEventListener('click', (e) => {
    const btn = e.target.closest('button[data-alarm-act]');
    if (!btn) return;
    const act = btn.getAttribute('data-alarm-act');
    const id = btn.getAttribute('data-id');
    if (act === 'toggle') {
      alarms = alarms.map((a) => (a.id === id ? { ...a, enabled: !a.enabled } : a));
    } else if (act === 'del') {
      alarms = alarms.filter((a) => a.id !== id);
    }
    saveJson(KEYS.alarms, alarms);
    renderAlarms();
    refreshDashboard();
  });

  /* DASHBOARD STATS & NAVIGATION */
  function refreshDashboard() {
    document.getElementById('badgeDaily').textContent = DEFAULT_PRAYERS.length + healthTargets.length;
    document.getElementById('badgeCamera').textContent = mirrorPhotos.length;
    document.getElementById('badgeVault').textContent = notes.length;
    document.getElementById('badgeAlarm').textContent = alarms.filter((a) => a.enabled).length;

    const chk = getTodayCheckin();
    const pDone = DEFAULT_PRAYERS.filter((p) => Boolean(chk.prayers && chk.prayers[p])).length;
    const hDone = healthTargets.filter((h) => Boolean(chk.healthDone && chk.healthDone[h.id])).length;

    const grid = document.getElementById('dashboardStatsGrid');
    grid.innerHTML = [
      { label: 'Daily Check-in', num: `${pDone}/5 • ${hDone}/${healthTargets.length}`, meta: 'Buka Daily', page: 'daily' },
      { label: 'Notes', num: notes.length, meta: 'Buka Vault', page: 'vault' },
      { label: 'Mirror Photos', num: mirrorPhotos.length, meta: 'Lihat di Vault', page: 'vault' },
      { label: 'Active Alarms', num: alarms.filter((a) => a.enabled).length, meta: 'Buka Alarm', page: 'alarm' }
    ]
      .map(
        (c) => `
          <button type="button" class="stat-card" data-jump="${c.page}">
            <div class="stat-label">${esc(c.label)}</div>
            <div class="stat-num">${esc(c.num)}</div>
            <div class="stat-meta">${esc(c.meta)}</div>
          </button>
        `
      )
      .join('');
  }

  function setPage(page) {
    currentPage = page || 'dashboard';
    if (currentPage !== 'dashboard' && currentPage !== 'camera') {
      stopCamera();
    }
    document.querySelectorAll('.page-section').forEach((s) => {
      s.classList.toggle('active', s.id === 'page-' + currentPage);
    });
    document.querySelectorAll('.nav-pill').forEach((n) => {
      n.classList.toggle('active', n.getAttribute('data-page') === currentPage);
    });
    if (currentPage === 'daily') {
      renderCalendar();
      renderDailyCheckin();
    }
    refreshDashboard();
  }

  document.querySelectorAll('.nav-pill').forEach((btn) => {
    btn.addEventListener('click', () => setPage(btn.getAttribute('data-page')));
  });

  document.getElementById('dashboardStatsGrid').addEventListener('click', (e) => {
    const card = e.target.closest('button[data-jump]');
    if (card) setPage(card.getAttribute('data-jump'));
  });

  /* EXPORT / IMPORT JSON & THEME */
  exportJsonBtn.addEventListener('click', () => {
    const payload = {
      profileData,
      notes,
      mirrorPhotos,
      dailyCheckins,
      healthTargets,
      alarms
    };
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `hendri-lanova-${todayKey()}.json`;
    a.click();
    URL.revokeObjectURL(url);
  });

  importJsonInput.addEventListener('change', (e) => {
    const file = e.target.files && e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const d = JSON.parse(String(reader.result || '{}'));
        if (d.profileData) { profileData = d.profileData; saveJson(KEYS.profile, profileData); }
        if (Array.isArray(d.notes)) { notes = d.notes; saveJson(KEYS.notes, notes); }
        if (Array.isArray(d.mirrorPhotos)) { mirrorPhotos = d.mirrorPhotos; saveJson(KEYS.mirror, mirrorPhotos); }
        if (d.dailyCheckins && typeof d.dailyCheckins === 'object') { dailyCheckins = d.dailyCheckins; saveJson(KEYS.dailyCheckins, dailyCheckins); }
        if (Array.isArray(d.healthTargets)) { healthTargets = d.healthTargets; saveJson(KEYS.healthTargets, healthTargets); }
        if (Array.isArray(d.alarms)) { alarms = d.alarms; saveJson(KEYS.alarms, alarms); }
        applyProfileUI();
        renderAll();
      } catch (_err) {}
      importJsonInput.value = '';
    };
    reader.readAsText(file);
  });

  function applyTheme(dark) {
    document.body.classList.toggle('dark-mode', dark);
    themeToggleBtn.textContent = dark ? 'Mode Terang' : 'Mode Gelap';
    saveJson(KEYS.theme, dark ? 'dark' : 'light');
  }

  themeToggleBtn.addEventListener('click', () => {
    applyTheme(!document.body.classList.contains('dark-mode'));
  });

  function renderAll() {
    renderCalendar();
    renderDailyCheckin();
    renderNotes();
    renderMirrorGallery();
    renderAlarms();
    refreshDashboard();
  }

  alarmTimeInput.value = nowHm();
  applyTheme(loadJson(KEYS.theme, 'light') === 'dark');
  setHeaderPhoto(localStorage.getItem(KEYS.photo) || 'assets/marquez/mm93-1.jpg');
})();