(function () {
  const ACCESS_KEY = 'HLanova0880';
  const BG_INTERVAL_MS = 5000;

  const KEYS = {
    notes: 'hl_v9_notes',
    mirror: 'hl_v9_mirror',
    dailyCheckins: 'hl_v9_daily_checkins',
    healthTargets: 'hl_v9_health_targets',
    alarms: 'hl_v9_alarms',
    photo: 'hl_v9_photo',
    theme: 'hl_v9_theme',
    profile: 'hl_v9_profile'
  };

  const BG_SLIDES = [
    'assets/liverpool/lfc-1.jpg',
    'assets/marquez/mm93-1.jpg',
    'assets/liverpool/lfc-2.jpg',
    'assets/marquez/mm93-2.jpg',
    'assets/liverpool/gerrard8.jpg',
    'assets/marquez/mm93-3.jpg',
    'assets/liverpool/lfc-3.jpg',
    'assets/marquez/mm93-4.jpg',
    'assets/liverpool/lfc-4.jpg',
    'assets/marquez/mm93-5.jpg',
    'assets/liverpool/lfc-5.jpg',
    'assets/marquez/mm93-6.jpg',
    'assets/liverpool/lfc-6.jpg',
    'assets/marquez/mm93-7.jpg',
    'assets/liverpool/lfc-7.jpg',
    'assets/marquez/mm93-8.jpg',
    'assets/liverpool/lfc-8.jpg',
    'assets/marquez/mm93-9.jpg',
    'assets/marquez/mm93-10.jpg'
  ];

  const DEFAULT_PRAYERS = ['Subuh', 'Dzuhur', 'Ashar', 'Maghrib', 'Isya'];
  const DEFAULT_HEALTH = ['Air putih', 'Olahraga ringan', 'Tidur cukup'];

  const DEFAULT_PHOTO_SVG =
    'data:image/svg+xml;utf8,' +
    encodeURIComponent(
      '<svg xmlns="http://www.w3.org/2000/svg" width="800" height="500"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#181c26"/><stop offset="100%" stop-color="#6b0c1b"/></linearGradient></defs><rect width="800" height="500" fill="url(#g)"/><text x="50%" y="50%" dominant-baseline="middle" text-anchor="middle" fill="#ffffff" font-family="sans-serif" font-size="38" font-weight="800">Hendri Lanova</text></svg>'
    );

  const loginScreen = document.getElementById('loginScreen');
  const appLayout = document.getElementById('appLayout');
  const loginForm = document.getElementById('loginForm');
  const passcodeInput = document.getElementById('passcodeInput');
  const loginNotice = document.getElementById('loginNotice');
  const lockBtn = document.getElementById('lockBtn');

  const profileBtn = document.getElementById('profileBtn');
  const profileAvatarImg = document.getElementById('profileAvatarImg');
  const profileModal = document.getElementById('profileModal');
  const closeProfileModalBtn = document.getElementById('closeProfileModalBtn');
  const profileForm = document.getElementById('profileForm');
  const profileNameInput = document.getElementById('profileNameInput');
  const profileGoogleInput = document.getElementById('profileGoogleInput');
  const profilePhoneInput = document.getElementById('profilePhoneInput');
  const profileBioInput = document.getElementById('profileBioInput');
  const profileSavedLinks = document.getElementById('profileSavedLinks');
  const topbarProfileName = document.getElementById('topbarProfileName');
  const heroCenterName = document.getElementById('heroCenterName');

  const topbarClock = document.getElementById('topbarClock');
  const todayDate = document.getElementById('todayDate');
  const bigDeviceClock = document.getElementById('bigDeviceClock');
  const bigDeviceDate = document.getElementById('bigDeviceDate');
  const themeToggleBtn = document.getElementById('themeToggleBtn');

  const featuredPhotoPreview = document.getElementById('featuredPhotoPreview');
  const pickCenterPhotoInput = document.getElementById('pickCenterPhotoInput');

  const camIconTriggerBtn = document.getElementById('camIconTriggerBtn');
  const camOnOffBtn = document.getElementById('camOnOffBtn');
  const dashCamPanel = document.getElementById('dashCamPanel');
  const dashCameraVideo = document.getElementById('dashCameraVideo');
  const dashCameraCanvas = document.getElementById('dashCameraCanvas');

  const noteForm = document.getElementById('noteForm');
  const noteEditId = document.getElementById('noteEditId');
  const noteTitle = document.getElementById('noteTitle');
  const noteContent = document.getElementById('noteContent');
  const cancelNoteEditBtn = document.getElementById('cancelNoteEditBtn');
  const noteSearch = document.getElementById('noteSearch');
  const notesList = document.getElementById('notesList');
  const mirrorPhotosList = document.getElementById('mirrorPhotosList');

  const calendarMonthTitle = document.getElementById('calendarMonthTitle');
  const checkinDayLabel = document.getElementById('checkinDayLabel');
  const calendarGrid = document.getElementById('calendarGrid');
  const dailyMoodInput = document.getElementById('dailyMoodInput');
  const prayerChecklist = document.getElementById('prayerChecklist');
  const healthAddForm = document.getElementById('healthAddForm');
  const healthNewInput = document.getElementById('healthNewInput');
  const healthChecklist = document.getElementById('healthChecklist');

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
    google: '',
    phone: '',
    bio: ''
  });

  let activeStream = null;
  let pendingAudioDataUrl = '';
  let pendingAudioLabel = 'Bawaan';
  let alarmAudioPlayer = null;
  let triggeredToday = new Set();
  let clockTimer = null;
  let swRunning = false;
  let swElapsedMs = 0;
  let swLastTick = 0;
  let currentPage = 'dashboard';

  if (profileAvatarImg) {
    profileAvatarImg.addEventListener('error', () => {
      profileAvatarImg.classList.add('is-broken');
    });
  }

  // Animasi background isi web
  const bgLayerA = document.createElement('div');
  const bgLayerB = document.createElement('div');
  bgLayerA.className = 'app-bg-layer active';
  bgLayerB.className = 'app-bg-layer';
  appLayout.prepend(bgLayerB, bgLayerA);

  let slideIndex = 0;
  let useLayerA = true;
  bgLayerA.style.backgroundImage = `url("${BG_SLIDES[0]}")`;

  setInterval(() => {
    slideIndex = (slideIndex + 1) % BG_SLIDES.length;
    const activeEl = useLayerA ? bgLayerA : bgLayerB;
    const nextEl = useLayerA ? bgLayerB : bgLayerA;
    nextEl.style.backgroundImage = `url("${BG_SLIDES[slideIndex]}")`;
    nextEl.classList.add('active');
    activeEl.classList.remove('active');
    useLayerA = !useLayerA;
  }, BG_INTERVAL_MS);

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
    try {
      localStorage.setItem(key, JSON.stringify(val));
    } catch (_e) {}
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

  function renderProfileLinks() {
    if (!profileSavedLinks) return;
    const links = [];
    if (profileData.google) {
      links.push(
        `<a class="btn btn-outline btn-sm" href="mailto:${esc(profileData.google)}">${esc(profileData.google)}</a>`
      );
    }
    if (profileData.phone) {
      const cleanPhone = profileData.phone.replace(/[^+\d]/g, '');
      links.push(
        `<a class="btn btn-outline btn-sm" href="tel:${esc(cleanPhone)}">${esc(profileData.phone)}</a>`
      );
    }
    profileSavedLinks.innerHTML = links.join('');
  }

  function applyProfileUI() {
    const n = (profileData.name || 'Hendri Lanova').trim();
    if (topbarProfileName) topbarProfileName.textContent = n;
    if (heroCenterName) heroCenterName.textContent = n;
    if (profileNameInput) profileNameInput.value = n;
    if (profileGoogleInput) profileGoogleInput.value = profileData.google || '';
    if (profilePhoneInput) profilePhoneInput.value = profileData.phone || '';
    if (profileBioInput) profileBioInput.value = profileData.bio || '';
    renderProfileLinks();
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
      google: profileGoogleInput.value.trim(),
      phone: profilePhoneInput.value.trim(),
      bio: profileBioInput.value.trim()
    };
    saveJson(KEYS.profile, profileData);
    applyProfileUI();
    profileModal.classList.add('hidden');
  });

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
    turnCameraOff();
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
      loginNotice.textContent = 'Kunci salah.';
    }
  });

  lockBtn.addEventListener('click', lockApp);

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

    if (topbarClock) topbarClock.textContent = timeStr;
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
        alarmBannerTitle.textContent = al.label || 'ALARM';
        alarmBannerTime.textContent = ' • ' + al.time;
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

  function setCenterPhoto(src) {
    const clean = String(src || '').trim() || DEFAULT_PHOTO_SVG;
    try {
      localStorage.setItem(KEYS.photo, clean);
    } catch (_e) {}
    featuredPhotoPreview.src = clean;
  }

  pickCenterPhotoInput.addEventListener('change', (e) => {
    const file = e.target.files && e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const dataUrl = String(reader.result || '');
      if (dataUrl) setCenterPhoto(dataUrl);
    };
    reader.readAsDataURL(file);
    pickCenterPhotoInput.value = '';
  });

  function turnCameraOff() {
    if (activeStream) {
      activeStream.getTracks().forEach((t) => t.stop());
      activeStream = null;
    }
    dashCameraVideo.srcObject = null;
    dashCamPanel.classList.add('hidden');
    camOnOffBtn.classList.remove('is-on');
  }

  async function turnCameraOn() {
    try {
      if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) return;
      turnCameraOff();
      dashCamPanel.classList.remove('hidden');
      activeStream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: 'user' },
        audio: false
      });
      dashCameraVideo.srcObject = activeStream;
      camOnOffBtn.classList.add('is-on');
    } catch (_e) {}
  }

  function captureToNotes() {
    if (!activeStream || !dashCameraVideo.videoWidth) return;
    const w = Math.min(dashCameraVideo.videoWidth, 640);
    const h = Math.round((dashCameraVideo.videoHeight / dashCameraVideo.videoWidth) * w) || 360;
    dashCameraCanvas.width = w;
    dashCameraCanvas.height = h;
    const ctx = dashCameraCanvas.getContext('2d');
    ctx.save();
    ctx.translate(w, 0);
    ctx.scale(-1, 1);
    ctx.drawImage(dashCameraVideo, 0, 0, w, h);
    ctx.restore();

    const stamp = new Date().toLocaleString('id-ID', { hour12: false });
    const dataUrl = dashCameraCanvas.toDataURL('image/jpeg', 0.78);
    mirrorPhotos.unshift({
      id: 'mp-' + Date.now(),
      time: stamp,
      photo: dataUrl
    });
    saveJson(KEYS.mirror, mirrorPhotos);
    renderMirrorGallery();
    refreshDashboard();
  }

  camIconTriggerBtn.addEventListener('click', async () => {
    if (!activeStream) {
      await turnCameraOn();
    } else {
      captureToNotes();
    }
  });

  camOnOffBtn.addEventListener('click', async () => {
    if (activeStream) {
      turnCameraOff();
    } else {
      await turnCameraOn();
    }
  });

  function resetNoteForm() {
    noteEditId.value = '';
    noteTitle.value = '';
    noteContent.value = '';
    cancelNoteEditBtn.classList.add('hidden');
  }

  function renderNotes() {
    const q = (noteSearch.value || '').trim().toLowerCase();
    const filtered = notes.filter((n) => !q || `${n.title} ${n.content}`.toLowerCase().includes(q));

    if (!filtered.length) {
      notesList.innerHTML = '<div class="empty-state">Kosong.</div>';
      return;
    }

    notesList.innerHTML = filtered
      .map(
        (n) => `
          <article class="item-box">
            <div class="item-head">
              <div>
                <h4 class="item-title">${esc(n.title)}</h4>
                <div class="item-meta">${esc(n.updatedAt)}</div>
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
      mirrorPhotosList.innerHTML = '<div class="empty-state">Kosong.</div>';
      return;
    }

    mirrorPhotosList.innerHTML = mirrorPhotos
      .map(
        (m) => `
          <div class="mirror-card">
            <img src="${m.photo}" alt="" />
            <div class="mirror-card-body">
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
    const content = noteContent.value.trim();
    if (!title || !content) return;

    const stamp = new Date().toLocaleString('id-ID', { hour12: false });
    if (noteEditId.value) {
      notes = notes.map((n) => (n.id === noteEditId.value ? { ...n, title, content, updatedAt: stamp } : n));
    } else {
      notes.unshift({ id: 'nt-' + Date.now(), title, content, updatedAt: stamp });
    }
    saveJson(KEYS.notes, notes);
    resetNoteForm();
    renderNotes();
    refreshDashboard();
  });

  cancelNoteEditBtn.addEventListener('click', resetNoteForm);
  noteSearch.addEventListener('input', renderNotes);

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

  function renderCalendar() {
    const now = new Date();
    const year = now.getFullYear();
    const month = now.getMonth();
    const todayNum = now.getDate();

    if (calendarMonthTitle) {
      calendarMonthTitle.textContent = now.toLocaleDateString('id-ID', { month: 'long', year: 'numeric' });
    }
    if (checkinDayLabel) {
      checkinDayLabel.textContent = todayKey();
    }

    const firstDay = new Date(year, month, 1).getDay();
    const daysInMonth = new Date(year, month + 1, 0).getDate();
    const dows = ['Min', 'Sen', 'Sel', 'Rab', 'Kam', 'Jum', 'Sab'];

    let html = dows.map((d) => `<div class="cal-dow">${d}</div>`).join('');
    for (let i = 0; i < firstDay; i++) {
      html += '<div class="cal-day empty"></div>';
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
          <span class="item-meta">${checked ? 'OK' : '-'}</span>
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

  alarmAudioFileInput.addEventListener('change', (e) => {
    const file = e.target.files && e.target.files[0];
    if (!file) {
      pendingAudioDataUrl = '';
      pendingAudioLabel = 'Bawaan';
      selectedAudioName.textContent = pendingAudioLabel;
      return;
    }
    if (file.size > 3.5 * 1024 * 1024) {
      selectedAudioName.textContent = 'Maksimal ~3.5 MB.';
      alarmAudioFileInput.value = '';
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      pendingAudioDataUrl = String(reader.result || '');
      pendingAudioLabel = file.name;
      selectedAudioName.textContent = pendingAudioLabel;
    };
    reader.readAsDataURL(file);
  });

  testSoundBtn.addEventListener('click', () => triggerAlarmSound(pendingAudioDataUrl));
  stopTestSoundBtn.addEventListener('click', () => stopAlarmAudio());

  function renderAlarms() {
    if (!alarms.length) {
      alarmList.innerHTML = '<div class="empty-state">Kosong.</div>';
      return;
    }
    alarmList.innerHTML = alarms
      .map(
        (a) => `
          <article class="item-box">
            <div class="item-head">
              <div>
                <h4 class="item-title">${esc(a.time)} — ${esc(a.label)}</h4>
                <div class="item-meta">${esc(a.audioLabel || 'Bawaan')}</div>
              </div>
              <div class="item-actions">
                <button type="button" class="btn btn-sm" data-alarm-act="toggle" data-id="${esc(a.id)}">${a.enabled ? 'On' : 'Off'}</button>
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
    pendingAudioLabel = 'Bawaan';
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

  function refreshDashboard() {
    document.getElementById('badgeDaily').textContent = DEFAULT_PRAYERS.length + healthTargets.length;
    document.getElementById('badgeNotes').textContent = notes.length + mirrorPhotos.length;
    document.getElementById('badgeAlarm').textContent = alarms.filter((a) => a.enabled).length;

    const chk = getTodayCheckin();
    const pDone = DEFAULT_PRAYERS.filter((p) => Boolean(chk.prayers && chk.prayers[p])).length;
    const hDone = healthTargets.filter((h) => Boolean(chk.healthDone && chk.healthDone[h.id])).length;

    const grid = document.getElementById('dashboardStatsGrid');
    grid.innerHTML = [
      { label: 'Daily', num: `${pDone}/5 • ${hDone}/${healthTargets.length}`, meta: 'Daily', page: 'daily' },
      { label: 'Notes', num: notes.length, meta: 'Notes', page: 'notes' },
      { label: 'Hasil', num: mirrorPhotos.length, meta: 'Hasil', page: 'notes' },
      { label: 'Alarm', num: alarms.filter((a) => a.enabled).length, meta: 'Alarm', page: 'alarm' }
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
    if (currentPage !== 'dashboard') {
      turnCameraOff();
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
  setCenterPhoto(localStorage.getItem(KEYS.photo) || DEFAULT_PHOTO_SVG);
})();