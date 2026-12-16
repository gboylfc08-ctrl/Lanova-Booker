(function () {
  const ACCESS_KEY = 'HLanova0880';

  const KEYS = {
    diary: 'hl_hub_diary_v2',
    absen: 'hl_hub_absen_v2',
    vault: 'hl_hub_vault_v2',
    prayers: 'hl_hub_prayers_v2',
    health: 'hl_hub_health_v2',
    alarms: 'hl_hub_alarms_v2',
    photo: 'hl_hub_photo_v2',
    theme: 'hl_hub_theme_v2'
  };

  const DEFAULT_PRAYERS = ['Fajr', 'Dhuhr', 'Asr', 'Maghrib', 'Isha'];
  const DEFAULT_HEALTH = [
    'Drink enough water today',
    'Workout / light stretching',
    'Sleep on time'
  ];

  const PAGE_NAMES = {
    dashboard: 'Dashboard',
    daily: 'Daily',
    camera: 'Camera',
    vault: 'Vault',
    alarm: 'Alarm'
  };

  const loginScreen = document.getElementById('loginScreen');
  const appLayout = document.getElementById('appLayout');
  const loginForm = document.getElementById('loginForm');
  const passcodeInput = document.getElementById('passcodeInput');
  const loginNotice = document.getElementById('loginNotice');
  const lockBtn = document.getElementById('lockBtn');

  const topbarClock = document.getElementById('topbarClock');
  const todayDate = document.getElementById('todayDate');
  const themeToggleBtn = document.getElementById('themeToggleBtn');
  const exportJsonBtn = document.getElementById('exportJsonBtn');
  const importJsonInput = document.getElementById('importJsonInput');

  const featuredPhotoPreview = document.getElementById('featuredPhotoPreview');
  const customPhotoPath = document.getElementById('customPhotoPath');
  const applyPhotoBtn = document.getElementById('applyPhotoBtn');
  const chipBtns = document.querySelectorAll('.chip-btn');

  const diaryForm = document.getElementById('diaryForm');
  const diaryFormHeading = document.getElementById('diaryFormHeading');
  const diaryEditId = document.getElementById('diaryEditId');
  const diaryTitle = document.getElementById('diaryTitle');
  const diaryDate = document.getElementById('diaryDate');
  const diaryTag = document.getElementById('diaryTag');
  const diaryPhoto = document.getElementById('diaryPhoto');
  const diaryContent = document.getElementById('diaryContent');
  const cancelDiaryEditBtn = document.getElementById('cancelDiaryEditBtn');
  const diarySearch = document.getElementById('diarySearch');
  const diaryFilterTag = document.getElementById('diaryFilterTag');
  const diaryList = document.getElementById('diaryList');

  const absenNoteInput = document.getElementById('absenNoteInput');
  const cameraVideo = document.getElementById('cameraVideo');
  const cameraCanvas = document.getElementById('cameraCanvas');
  const cameraPlaceholder = document.getElementById('cameraPlaceholder');
  const startCameraBtn = document.getElementById('startCameraBtn');
  const capturePhotoBtn = document.getElementById('capturePhotoBtn');
  const stopCameraBtn = document.getElementById('stopCameraBtn');
  const cameraStatus = document.getElementById('cameraStatus');
  const attendanceList = document.getElementById('attendanceList');

  const vaultForm = document.getElementById('vaultForm');
  const vaultTitle = document.getElementById('vaultTitle');
  const vaultCategory = document.getElementById('vaultCategory');
  const vaultStatus = document.getElementById('vaultStatus');
  const vaultSecret = document.getElementById('vaultSecret');
  const vaultSearch = document.getElementById('vaultSearch');
  const vaultFilterStatus = document.getElementById('vaultFilterStatus');
  const vaultList = document.getElementById('vaultList');

  const prayerChecklist = document.getElementById('prayerChecklist');
  const healthAddForm = document.getElementById('healthAddForm');
  const healthNewInput = document.getElementById('healthNewInput');
  const healthChecklist = document.getElementById('healthChecklist');
  const alarmForm = document.getElementById('alarmForm');
  const alarmTimeInput = document.getElementById('alarmTimeInput');
  const alarmLabelInput = document.getElementById('alarmLabelInput');
  const alarmList = document.getElementById('alarmList');
  const alarmBanner = document.getElementById('alarmBanner');
  const alarmBannerTitle = document.getElementById('alarmBannerTitle');
  const alarmBannerTime = document.getElementById('alarmBannerTime');
  const dismissAlarmBtn = document.getElementById('dismissAlarmBtn');

  let diaryEntries = loadJson(KEYS.diary, []);
  let absenLogs = loadJson(KEYS.absen, []);
  let vaultItems = loadJson(KEYS.vault, []);
  let prayerDone = loadJson(KEYS.prayers, {});
  let healthItems = loadJson(KEYS.health, DEFAULT_HEALTH.map((t, i) => ({ id: 'h-' + i, label: t, done: false })));
  let alarms = loadJson(KEYS.alarms, []);
  let revealedVaultIds = new Set();
  let cameraStream = null;
  let triggeredToday = new Set();
  let alarmInterval = null;
  let currentPage = 'dashboard';

  function todayIso() {
    const now = new Date();
    const off = now.getTimezoneOffset() * 60000;
    return new Date(now.getTime() - off).toISOString().slice(0, 10);
  }

  function nowClockHm() {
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

  function updateClock() {
    const now = new Date();
    if (todayDate) {
      todayDate.textContent = now.toLocaleDateString('en-US', {
        weekday: 'short',
        day: '2-digit',
        month: 'short',
        year: 'numeric'
      }).toUpperCase();
    }
    if (topbarClock) {
      topbarClock.textContent = 'Time: ' + now.toLocaleTimeString('en-GB', { hour12: false });
    }
    checkAlarms(now);
  }

  function playAlarmBeep() {
    try {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return;
      const ctx = new AudioCtx();
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(880, ctx.currentTime);
      gain.gain.setValueAtTime(0.15, ctx.currentTime);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start();
      osc.stop(ctx.currentTime + 0.45);
    } catch (_e) {}
  }

  function checkAlarms(now) {
    const hm = now.toTimeString().slice(0, 5);
    const keyPrefix = todayIso() + '-';
    alarms.forEach((al) => {
      if (!al.enabled || al.time !== hm) return;
      const fireKey = keyPrefix + al.id;
      if (triggeredToday.has(fireKey)) return;
      triggeredToday.add(fireKey);
      playAlarmBeep();
      if (alarmBanner && alarmBannerTitle && alarmBannerTime) {
        alarmBannerTitle.textContent = 'ALARM: ' + (al.label || 'Reminder');
        alarmBannerTime.textContent = ' (' + al.time + ')';
        alarmBanner.classList.remove('hidden');
      }
    });
  }

  if (dismissAlarmBtn) {
    dismissAlarmBtn.addEventListener('click', () => alarmBanner.classList.add('hidden'));
  }

  function refreshBadgesAndDashboard() {
    const bDaily = document.getElementById('badgeDaily');
    const bCam = document.getElementById('badgeCamera');
    const bVault = document.getElementById('badgeVault');
    const bAlarm = document.getElementById('badgeAlarm');
    if (bDaily) bDaily.textContent = diaryEntries.length;
    if (bCam) bCam.textContent = absenLogs.length;
    if (bVault) bVault.textContent = vaultItems.length;
    if (bAlarm) bAlarm.textContent = alarms.filter((a) => a.enabled).length;

    const grid = document.getElementById('dashboardStatsGrid');
    if (!grid) return;

    const prayerCount = DEFAULT_PRAYERS.filter((p) => Boolean(prayerDone[p])).length;
    const healthCount = healthItems.filter((h) => Boolean(h.done)).length;

    grid.innerHTML = [
      { label: 'Daily Notes', num: diaryEntries.length, meta: 'Open Daily', page: 'daily' },
      { label: 'Attendance', num: absenLogs.length, meta: 'Open Camera', page: 'camera' },
      { label: 'Vault & Archive', num: vaultItems.length, meta: 'Open Vault', page: 'vault' },
      { label: 'Prayer & Health', num: `${prayerCount}/5 • ${healthCount}/${healthItems.length}`, meta: 'Open Alarm', page: 'alarm' }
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
    currentPage = PAGE_NAMES[page] ? page : 'dashboard';
    document.querySelectorAll('.page-section').forEach((s) => {
      s.classList.toggle('active', s.id === 'page-' + currentPage);
    });
    document.querySelectorAll('.nav-pill').forEach((n) => {
      n.classList.toggle('active', n.getAttribute('data-page') === currentPage);
    });
    refreshBadgesAndDashboard();
  }

  function stopCameraStream() {
    if (cameraStream) {
      cameraStream.getTracks().forEach((t) => t.stop());
      cameraStream = null;
    }
    cameraVideo.srcObject = null;
    capturePhotoBtn.disabled = true;
    stopCameraBtn.disabled = true;
    cameraPlaceholder.classList.remove('hidden');
  }

  function openApp() {
    loginScreen.classList.add('hidden');
    appLayout.classList.remove('hidden');
    renderAll();
    setPage(currentPage);
    updateClock();
    if (!alarmInterval) {
      alarmInterval = setInterval(updateClock, 1000);
    }
  }

  function lockApp() {
    stopCameraStream();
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
      loginNotice.textContent = 'Invalid access key.';
    }
  });

  lockBtn.addEventListener('click', lockApp);

  function applyTheme(dark) {
    document.body.classList.toggle('dark-mode', dark);
    themeToggleBtn.textContent = dark ? 'Light Mode' : 'Dark Mode';
    saveJson(KEYS.theme, dark ? 'dark' : 'light');
  }

  themeToggleBtn.addEventListener('click', () => {
    applyTheme(!document.body.classList.contains('dark-mode'));
  });

  function setHeaderPhoto(src) {
    const clean = String(src || '').trim() || 'assets/marquez/mm93-1.jpg';
    localStorage.setItem(KEYS.photo, clean);
    featuredPhotoPreview.src = clean;
    customPhotoPath.value = clean;
    chipBtns.forEach((b) => b.classList.toggle('active', b.getAttribute('data-photo') === clean));
  }

  chipBtns.forEach((b) => b.addEventListener('click', () => setHeaderPhoto(b.getAttribute('data-photo'))));
  applyPhotoBtn.addEventListener('click', () => setHeaderPhoto(customPhotoPath.value));

  /* DAILY NOTES */
  function resetDiaryForm() {
    diaryEditId.value = '';
    diaryTitle.value = '';
    diaryDate.value = todayIso();
    diaryTag.value = 'Daily';
    diaryPhoto.value = '';
    diaryContent.value = '';
    diaryFormHeading.textContent = 'New Daily Note';
    cancelDiaryEditBtn.classList.add('hidden');
  }

  function renderDiary() {
    const q = (diarySearch.value || '').trim().toLowerCase();
    const tag = diaryFilterTag.value || 'ALL';
    const items = diaryEntries
      .slice()
      .sort((a, b) => String(b.date).localeCompare(String(a.date)))
      .filter((it) => (tag === 'ALL' || it.tag === tag) && (!q || `${it.title} ${it.content} ${it.tag}`.toLowerCase().includes(q)));

    if (!items.length) {
      diaryList.innerHTML = '<div class="empty-state">No daily notes yet.</div>';
      return;
    }

    diaryList.innerHTML = items
      .map(
        (it) => `
          <article class="item-box" data-tag="${esc(it.tag)}">
            <div class="item-head">
              <div>
                <h4 class="item-title">${esc(it.title)}</h4>
                <div class="item-meta">${esc(it.date)} • ${esc(it.tag)}</div>
              </div>
              <div class="item-actions">
                <button type="button" class="btn btn-sm" data-diary-act="edit" data-id="${esc(it.id)}">Edit</button>
                <button type="button" class="btn btn-sm btn-danger" data-diary-act="del" data-id="${esc(it.id)}">Delete</button>
              </div>
            </div>
            ${it.photo ? `<img src="${esc(it.photo)}" alt="${esc(it.title)}" class="item-photo" />` : ''}
            <p class="item-body">${esc(it.content)}</p>
          </article>
        `
      )
      .join('');
  }

  diaryForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const title = diaryTitle.value.trim();
    const date = diaryDate.value || todayIso();
    const tag = diaryTag.value || 'Daily';
    const photo = diaryPhoto.value.trim();
    const content = diaryContent.value.trim();
    if (!title || !content) return;

    if (diaryEditId.value) {
      diaryEntries = diaryEntries.map((x) => (x.id === diaryEditId.value ? { ...x, title, date, tag, photo, content } : x));
    } else {
      diaryEntries.push({ id: 'd-' + Date.now(), title, date, tag, photo, content });
    }
    saveJson(KEYS.diary, diaryEntries);
    resetDiaryForm();
    renderDiary();
    refreshBadgesAndDashboard();
  });

  cancelDiaryEditBtn.addEventListener('click', resetDiaryForm);
  diarySearch.addEventListener('input', renderDiary);
  diaryFilterTag.addEventListener('change', renderDiary);

  diaryList.addEventListener('click', (e) => {
    const btn = e.target.closest('button[data-diary-act]');
    if (!btn) return;
    const act = btn.getAttribute('data-diary-act');
    const id = btn.getAttribute('data-id');
    const target = diaryEntries.find((x) => x.id === id);
    if (!target) return;

    if (act === 'edit') {
      diaryEditId.value = target.id;
      diaryTitle.value = target.title;
      diaryDate.value = target.date || todayIso();
      diaryTag.value = target.tag || 'Daily';
      diaryPhoto.value = target.photo || '';
      diaryContent.value = target.content;
      diaryFormHeading.textContent = 'Edit Daily Note';
      cancelDiaryEditBtn.classList.remove('hidden');
    } else if (act === 'del') {
      diaryEntries = diaryEntries.filter((x) => x.id !== id);
      saveJson(KEYS.diary, diaryEntries);
      renderDiary();
      refreshBadgesAndDashboard();
    }
  });

  /* CAMERA */
  startCameraBtn.addEventListener('click', async () => {
    try {
      if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
        cameraStatus.textContent = 'Camera API is not supported in this browser.';
        return;
      }
      stopCameraStream();
      cameraStream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: 'user' }, audio: false });
      cameraVideo.srcObject = cameraStream;
      cameraPlaceholder.classList.add('hidden');
      capturePhotoBtn.disabled = false;
      stopCameraBtn.disabled = false;
      cameraStatus.textContent = 'Camera active.';
    } catch (_err) {
      cameraStatus.textContent = 'Camera permission denied or unavailable.';
    }
  });

  stopCameraBtn.addEventListener('click', () => {
    stopCameraStream();
    cameraStatus.textContent = 'Camera stopped.';
  });

  capturePhotoBtn.addEventListener('click', () => {
    if (!cameraStream || !cameraVideo.videoWidth) return;
    const w = Math.min(cameraVideo.videoWidth, 640);
    const h = Math.round((cameraVideo.videoHeight / cameraVideo.videoWidth) * w) || 360;
    cameraCanvas.width = w;
    cameraCanvas.height = h;
    const ctx = cameraCanvas.getContext('2d');
    ctx.drawImage(cameraVideo, 0, 0, w, h);

    const stamp = new Date().toLocaleString('en-GB', { hour12: false });
    const note = (absenNoteInput.value || '').trim() || 'Attendance';
    ctx.fillStyle = 'rgba(0,0,0,0.65)';
    ctx.fillRect(0, h - 34, w, 34);
    ctx.fillStyle = '#ffffff';
    ctx.font = '13px sans-serif';
    ctx.fillText(`${note} • ${stamp}`, 10, h - 12);

    const dataUrl = cameraCanvas.toDataURL('image/jpeg', 0.78);
    absenLogs.unshift({
      id: 'abs-' + Date.now(),
      note,
      time: stamp,
      photo: dataUrl
    });
    saveJson(KEYS.absen, absenLogs);
    absenNoteInput.value = '';
    cameraStatus.textContent = 'Attendance photo saved.';
    renderAttendance();
    refreshBadgesAndDashboard();
  });

  function renderAttendance() {
    if (!absenLogs.length) {
      attendanceList.innerHTML = '<div class="empty-state">No attendance photos yet.</div>';
      return;
    }
    attendanceList.innerHTML = absenLogs
      .map(
        (a) => `
          <article class="item-box">
            <div class="item-head">
              <div>
                <h4 class="item-title">${esc(a.note)}</h4>
                <div class="item-meta">${esc(a.time)}</div>
              </div>
              <button type="button" class="btn btn-sm btn-danger" data-abs-del="${esc(a.id)}">Delete</button>
            </div>
            <img src="${a.photo}" alt="${esc(a.note)}" class="absen-thumb" />
          </article>
        `
      )
      .join('');
  }

  attendanceList.addEventListener('click', (e) => {
    const btn = e.target.closest('button[data-abs-del]');
    if (!btn) return;
    const id = btn.getAttribute('data-abs-del');
    absenLogs = absenLogs.filter((x) => x.id !== id);
    saveJson(KEYS.absen, absenLogs);
    renderAttendance();
    refreshBadgesAndDashboard();
  });

  /* VAULT */
  function renderVault() {
    const q = (vaultSearch.value || '').trim().toLowerCase();
    const st = vaultFilterStatus.value || 'ALL';
    const list = vaultItems.filter(
      (v) => (st === 'ALL' || v.status === st) && (!q || `${v.title} ${v.category} ${v.status}`.toLowerCase().includes(q))
    );

    if (!list.length) {
      vaultList.innerHTML = '<div class="empty-state">Vault is empty.</div>';
      return;
    }

    vaultList.innerHTML = list
      .map((v) => {
        const shown = revealedVaultIds.has(v.id);
        return `
          <article class="item-box">
            <div class="item-head">
              <div>
                <h4 class="item-title">${esc(v.title)}</h4>
                <div class="item-meta">${esc(v.category)} • ${esc(v.status)} • ${esc(v.updatedAt)}</div>
              </div>
              <div class="item-actions">
                <button type="button" class="btn btn-sm" data-vault-act="toggle" data-id="${esc(v.id)}">${shown ? 'Hide' : 'Show'}</button>
                <button type="button" class="btn btn-sm" data-vault-act="flip" data-id="${esc(v.id)}">${v.status === 'Vault' ? 'Archive' : 'Move to Vault'}</button>
                <button type="button" class="btn btn-sm btn-danger" data-vault-act="del" data-id="${esc(v.id)}">Delete</button>
              </div>
            </div>
            <p class="item-body">${shown ? esc(v.secret) : '••••••••••••'}</p>
          </article>
        `;
      })
      .join('');
  }

  vaultForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const title = vaultTitle.value.trim();
    const category = vaultCategory.value;
    const status = vaultStatus.value;
    const secret = vaultSecret.value.trim();
    if (!title || !secret) return;

    vaultItems.unshift({
      id: 'v-' + Date.now(),
      title,
      category,
      status,
      secret,
      updatedAt: new Date().toLocaleString('en-GB', { hour12: false })
    });
    saveJson(KEYS.vault, vaultItems);
    vaultTitle.value = '';
    vaultSecret.value = '';
    renderVault();
    refreshBadgesAndDashboard();
  });

  vaultSearch.addEventListener('input', renderVault);
  vaultFilterStatus.addEventListener('change', renderVault);

  vaultList.addEventListener('click', (e) => {
    const btn = e.target.closest('button[data-vault-act]');
    if (!btn) return;
    const act = btn.getAttribute('data-vault-act');
    const id = btn.getAttribute('data-id');
    if (act === 'toggle') {
      if (revealedVaultIds.has(id)) revealedVaultIds.delete(id);
      else revealedVaultIds.add(id);
      renderVault();
    } else if (act === 'flip') {
      vaultItems = vaultItems.map((v) =>
        v.id === id ? { ...v, status: v.status === 'Vault' ? 'Archived' : 'Vault' } : v
      );
      saveJson(KEYS.vault, vaultItems);
      renderVault();
    } else if (act === 'del') {
      revealedVaultIds.delete(id);
      vaultItems = vaultItems.filter((v) => v.id !== id);
      saveJson(KEYS.vault, vaultItems);
      renderVault();
      refreshBadgesAndDashboard();
    }
  });

  /* PRAYER, HEALTH & ALARM */
  function renderPrayers() {
    prayerChecklist.innerHTML = DEFAULT_PRAYERS.map((p) => {
      const checked = Boolean(prayerDone[p]);
      return `
        <div class="check-row">
          <div class="check-left">
            <input type="checkbox" data-prayer="${esc(p)}" ${checked ? 'checked' : ''} />
            <span class="${checked ? 'done-text' : ''}"><strong>${esc(p)}</strong></span>
          </div>
          <span class="item-meta">${checked ? 'Done' : 'Pending'}</span>
        </div>
      `;
    }).join('');
  }

  prayerChecklist.addEventListener('change', (e) => {
    const cb = e.target.closest('input[data-prayer]');
    if (!cb) return;
    prayerDone[cb.getAttribute('data-prayer')] = cb.checked;
    saveJson(KEYS.prayers, prayerDone);
    renderPrayers();
    refreshBadgesAndDashboard();
  });

  function renderHealth() {
    healthChecklist.innerHTML = healthItems
      .map(
        (h) => `
          <div class="check-row">
            <div class="check-left">
              <input type="checkbox" data-health-id="${esc(h.id)}" ${h.done ? 'checked' : ''} />
              <span class="${h.done ? 'done-text' : ''}">${esc(h.label)}</span>
            </div>
            <button type="button" class="btn btn-sm btn-danger" data-health-del="${esc(h.id)}">Delete</button>
          </div>
        `
      )
      .join('');
  }

  healthAddForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const label = healthNewInput.value.trim();
    if (!label) return;
    healthItems.push({ id: 'h-' + Date.now(), label, done: false });
    saveJson(KEYS.health, healthItems);
    healthNewInput.value = '';
    renderHealth();
    refreshBadgesAndDashboard();
  });

  healthChecklist.addEventListener('change', (e) => {
    const cb = e.target.closest('input[data-health-id]');
    if (!cb) return;
    const id = cb.getAttribute('data-health-id');
    healthItems = healthItems.map((h) => (h.id === id ? { ...h, done: cb.checked } : h));
    saveJson(KEYS.health, healthItems);
    renderHealth();
    refreshBadgesAndDashboard();
  });

  healthChecklist.addEventListener('click', (e) => {
    const btn = e.target.closest('button[data-health-del]');
    if (!btn) return;
    const id = btn.getAttribute('data-health-del');
    healthItems = healthItems.filter((h) => h.id !== id);
    saveJson(KEYS.health, healthItems);
    renderHealth();
    refreshBadgesAndDashboard();
  });

  function renderAlarms() {
    if (!alarms.length) {
      alarmList.innerHTML = '<div class="empty-state">No alarms set yet.</div>';
      return;
    }
    alarmList.innerHTML = alarms
      .map(
        (a) => `
          <article class="item-box">
            <div class="item-head">
              <div>
                <h4 class="item-title">${esc(a.time)} — ${esc(a.label)}</h4>
                <div class="item-meta">${a.enabled ? 'Active' : 'Off'}</div>
              </div>
              <div class="item-actions">
                <button type="button" class="btn btn-sm" data-alarm-act="toggle" data-id="${esc(a.id)}">${a.enabled ? 'Turn Off' : 'Turn On'}</button>
                <button type="button" class="btn btn-sm btn-danger" data-alarm-act="del" data-id="${esc(a.id)}">Delete</button>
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
    alarms.push({ id: 'al-' + Date.now(), time, label, enabled: true });
    saveJson(KEYS.alarms, alarms);
    alarmLabelInput.value = '';
    renderAlarms();
    refreshBadgesAndDashboard();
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
    refreshBadgesAndDashboard();
  });

  /* EXPORT / IMPORT JSON */
  exportJsonBtn.addEventListener('click', () => {
    const bundle = {
      diaryEntries,
      absenLogs,
      vaultItems,
      prayerDone,
      healthItems,
      alarms
    };
    const blob = new Blob([JSON.stringify(bundle, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `hendri-lanova-backup-${todayIso()}.json`;
    a.click();
    URL.revokeObjectURL(url);
  });

  importJsonInput.addEventListener('change', (e) => {
    const file = e.target.files && e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const data = JSON.parse(String(reader.result || '{}'));
        if (Array.isArray(data.diaryEntries)) { diaryEntries = data.diaryEntries; saveJson(KEYS.diary, diaryEntries); }
        if (Array.isArray(data.absenLogs)) { absenLogs = data.absenLogs; saveJson(KEYS.absen, absenLogs); }
        if (Array.isArray(data.vaultItems)) { vaultItems = data.vaultItems; saveJson(KEYS.vault, vaultItems); }
        if (data.prayerDone && typeof data.prayerDone === 'object') { prayerDone = data.prayerDone; saveJson(KEYS.prayers, prayerDone); }
        if (Array.isArray(data.healthItems)) { healthItems = data.healthItems; saveJson(KEYS.health, healthItems); }
        if (Array.isArray(data.alarms)) { alarms = data.alarms; saveJson(KEYS.alarms, alarms); }
        renderAll();
      } catch (_err) {}
      importJsonInput.value = '';
    };
    reader.readAsText(file);
  });

  function renderAll() {
    renderDiary();
    renderAttendance();
    renderVault();
    renderPrayers();
    renderHealth();
    renderAlarms();
    refreshBadgesAndDashboard();
  }

  document.querySelectorAll('.nav-pill').forEach((btn) => {
    btn.addEventListener('click', () => setPage(btn.getAttribute('data-page')));
  });

  document.getElementById('dashboardStatsGrid').addEventListener('click', (e) => {
    const card = e.target.closest('button[data-jump]');
    if (card) setPage(card.getAttribute('data-jump'));
  });

  diaryDate.value = todayIso();
  alarmTimeInput.value = nowClockHm();
  applyTheme(loadJson(KEYS.theme, 'light') === 'dark');
  setHeaderPhoto(localStorage.getItem(KEYS.photo) || 'assets/marquez/mm93-1.jpg');
})();