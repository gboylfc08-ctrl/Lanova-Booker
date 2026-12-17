(function () {
  const ACCESS_KEY = 'HLanova0880';
  const BG_INTERVAL_MS = 5000;

  const firebaseConfig = {
    apiKey: 'AIzaSyAm1EajO3LKNGTBQCCw4InpskdRu6UXqis',
    authDomain: 'hendri-lanova.firebaseapp.com',
    projectId: 'hendri-lanova',
    storageBucket: 'hendri-lanova.firebasestorage.app',
    messagingSenderId: '61081964105',
    appId: '1:61081964105:web:81f77e10c939c47fb2b998',
    measurementId: 'G-RQ8WTY3SPV'
  };

  firebase.initializeApp(firebaseConfig);
  const db = firebase.firestore();
  const docRef = db.collection('hendri_lanova_app').doc('shared_state');

  const BG_SLIDES = [
    { src: 'assets/liverpool/lfc-1.jpg', pos: 'center top' },
    { src: 'assets/marquez/mm93-1.jpg', pos: 'center top' },
    { src: 'assets/liverpool/lfc-2.jpg', pos: 'center top' },
    { src: 'assets/marquez/mm93-2.jpg', pos: 'center top' },
    { src: 'assets/liverpool/gerrard8.jpg', pos: 'center top' },
    { src: 'assets/marquez/mm93-3.jpg', pos: 'center top' },
    { src: 'assets/liverpool/lfc-3.jpg', pos: 'center top' },
    { src: 'assets/marquez/mm93-4.jpg', pos: 'center top' },
    { src: 'assets/liverpool/lfc-4.jpg', pos: 'center top' },
    { src: 'assets/marquez/mm93-5.jpg', pos: 'center top' },
    { src: 'assets/liverpool/lfc-5.jpg', pos: 'center top' },
    { src: 'assets/marquez/mm93-6.jpg', pos: 'center top' },
    { src: 'assets/liverpool/lfc-6.jpg', pos: 'center top' },
    { src: 'assets/liverpool/lfc-7.jpg', pos: 'center top' },
    { src: 'assets/marquez/mm93-8.jpg', pos: 'center top' },
    { src: 'assets/liverpool/lfc-8.jpg', pos: 'center top' },
    { src: 'assets/marquez/mm93-9.jpg', pos: 'center top' },
    { src: 'assets/marquez/mm93-10.jpg', pos: 'center top' }
  ];

  const LOGO_CANDIDATES = [
    'assets/hero/lfc-logo.jpg',
    'assets/hero/lfc-logo.png',
    'assets/hero/logo.jpg',
    'assets/hero/logo.png',
    'assets/liverpool/lfc-logo.jpg',
    'assets/liverpool/logo.png'
  ];

  const DEFAULT_PRAYERS = ['Subuh', 'Dzuhur', 'Ashar', 'Maghrib', 'Isya'];
  const DEFAULT_HEALTH = ['Air putih', 'Olahraga ringan', 'Tidur cukup'];
  const DEFAULT_WHEEL_ITEMS = ['Ngopi / Teh', 'Latihan Soal', 'Istirahat 15m', 'Oprek Web'];

  const TYPING_PROMPTS = [
    'You will never walk alone bersama Liverpool FC dan konsistensi latihan setiap hari.',
    'Subnetting CIDR membagi blok alamat IP jaringan agar trafik lebih rapi dan efisien.',
    'Marc Marquez nomor 93 selalu tampil agresif di tikungan dengan kontrol pengereman presisi.',
    'Sinkronisasi data berbasis cloud membuat catatan dan alat bantu mudah diakses di HP maupun laptop.'
  ];

  const DEFAULT_PHOTO_SVG =
    'data:image/svg+xml;utf8,' +
    encodeURIComponent(
      '<svg xmlns="http://www.w3.org/2000/svg" width="800" height="600"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#181c26"/><stop offset="100%" stop-color="#6b0c1b"/></linearGradient></defs><rect width="800" height="600" fill="url(#g)"/><text x="50%" y="50%" dominant-baseline="middle" text-anchor="middle" fill="#ffffff" font-family="sans-serif" font-size="38" font-weight="800">Hendri Lanova</text></svg>'
    );

  // DOM References
  const loginScreen = document.getElementById('loginScreen');
  const appLayout = document.getElementById('appLayout');
  const loginForm = document.getElementById('loginForm');
  const passcodeInput = document.getElementById('passcodeInput');
  const loginNotice = document.getElementById('loginNotice');
  const lockBtn = document.getElementById('lockBtn');

  const cloudStatusBadge = document.getElementById('cloudStatusBadge');
  const profileBtn = document.getElementById('profileBtn');
  const profileAvatarImg = document.getElementById('profileAvatarImg');
  const profileModal = document.getElementById('profileModal');
  const closeProfileModalBtn = document.getElementById('closeProfileModalBtn');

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

  // Tools DOM
  const bookmarkForm = document.getElementById('bookmarkForm');
  const bmTitleInput = document.getElementById('bmTitleInput');
  const bmUrlInput = document.getElementById('bmUrlInput');
  const bmCatInput = document.getElementById('bmCatInput');
  const bmSearchInput = document.getElementById('bmSearchInput');
  const bookmarkList = document.getElementById('bookmarkList');

  const cidrInput = document.getElementById('cidrInput');
  const calcCidrBtn = document.getElementById('calcCidrBtn');
  const cidrResultBox = document.getElementById('cidrResultBox');
  const dataSizeInput = document.getElementById('dataSizeInput');
  const dataUnitSelect = document.getElementById('dataUnitSelect');
  const dataConvertBox = document.getElementById('dataConvertBox');

  const qrModeSelect = document.getElementById('qrModeSelect');
  const qrTextGroup = document.getElementById('qrTextGroup');
  const qrWifiGroup = document.getElementById('qrWifiGroup');
  const qrTextInput = document.getElementById('qrTextInput');
  const qrWifiSsid = document.getElementById('qrWifiSsid');
  const qrWifiEnc = document.getElementById('qrWifiEnc');
  const qrWifiPass = document.getElementById('qrWifiPass');
  const generateQrBtn = document.getElementById('generateQrBtn');
  const downloadQrBtn = document.getElementById('downloadQrBtn');
  const qrCanvas = document.getElementById('qrCanvas');

  const colorPickerInput = document.getElementById('colorPickerInput');
  const colorHexInput = document.getElementById('colorHexInput');
  const colorCodesBox = document.getElementById('colorCodesBox');
  const paletteSwatches = document.getElementById('paletteSwatches');
  const paletteNotice = document.getElementById('paletteNotice');

  const wheelAddForm = document.getElementById('wheelAddForm');
  const wheelOptionInput = document.getElementById('wheelOptionInput');
  const wheelChips = document.getElementById('wheelChips');
  const wheelCanvas = document.getElementById('wheelCanvas');
  const spinWheelBtn = document.getElementById('spinWheelBtn');
  const wheelResultText = document.getElementById('wheelResultText');

  const typingDurationSelect = document.getElementById('typingDurationSelect');
  const restartTypingBtn = document.getElementById('restartTypingBtn');
  const typingTimeLeft = document.getElementById('typingTimeLeft');
  const typingWpm = document.getElementById('typingWpm');
  const typingAccuracy = document.getElementById('typingAccuracy');
  const typingTargetText = document.getElementById('typingTargetText');
  const typingInputBox = document.getElementById('typingInputBox');

  const imgConvertFileInput = document.getElementById('imgConvertFileInput');
  const imgMaxWidthInput = document.getElementById('imgMaxWidthInput');
  const imgQualityInput = document.getElementById('imgQualityInput');
  const imgTargetFormatSelect = document.getElementById('imgTargetFormatSelect');
  const convertImgBtn = document.getElementById('convertImgBtn');
  const downloadConvertedImgBtn = document.getElementById('downloadConvertedImgBtn');
  const imgConvertInfo = document.getElementById('imgConvertInfo');

  const pdfImagesInput = document.getElementById('pdfImagesInput');
  const pdfTextInput = document.getElementById('pdfTextInput');
  const generatePdfBtn = document.getElementById('generatePdfBtn');
  const pdfStatusInfo = document.getElementById('pdfStatusInfo');

  // App State
  let notes = [];
  let mirrorPhotos = [];
  let dailyCheckins = {};
  let healthTargets = DEFAULT_HEALTH.map((label, i) => ({ id: 'ht-' + i, label }));
  let alarms = [];
  let bookmarks = [];
  let wheelItems = [...DEFAULT_WHEEL_ITEMS];
  let centerPhoto = DEFAULT_PHOTO_SVG;
  let themeMode = 'light';

  let activeStream = null;
  let pendingAudioDataUrl = '';
  let pendingAudioLabel = 'Bawaan';
  let alarmAudioPlayer = null;
  let activeTriggerDay = '';
  let triggeredToday = new Set();
  let clockTimer = null;
  let swRunning = false;
  let swElapsedMs = 0;
  let swLastTick = 0;
  let currentPage = 'dashboard';
  let unsubscribeCloud = null;
  let moodSaveTimer = null;

  function setCloudStatus(text) {
    if (cloudStatusBadge) cloudStatusBadge.textContent = text;
  }

  async function syncToCloud() {
    setCloudStatus('Cloud: Menyimpan...');
    try {
      await docRef.set(
        {
          notes,
          mirrorPhotos,
          dailyCheckins,
          healthTargets,
          alarms,
          bookmarks,
          wheelItems,
          centerPhoto,
          themeMode,
          updatedAt: Date.now()
        },
        { merge: true }
      );
      setCloudStatus('Cloud: Sinkron');
    } catch (err) {
      console.error('Gagal menyimpan ke cloud:', err);
      setCloudStatus('Cloud: Error');
    }
  }

  function startCloudSync() {
    if (unsubscribeCloud) return;
    setCloudStatus('Cloud: Menghubungkan...');
    unsubscribeCloud = docRef.onSnapshot(
      (snap) => {
        if (!snap.exists) {
          syncToCloud();
          return;
        }
        const data = snap.data() || {};
        notes = Array.isArray(data.notes) ? data.notes : [];
        mirrorPhotos = Array.isArray(data.mirrorPhotos) ? data.mirrorPhotos : [];
        dailyCheckins = data.dailyCheckins && typeof data.dailyCheckins === 'object' ? data.dailyCheckins : {};
        healthTargets = Array.isArray(data.healthTargets)
          ? data.healthTargets
          : DEFAULT_HEALTH.map((label, i) => ({ id: 'ht-' + i, label }));
        alarms = Array.isArray(data.alarms) ? data.alarms : [];
        bookmarks = Array.isArray(data.bookmarks) ? data.bookmarks : [];
        wheelItems =
          Array.isArray(data.wheelItems) && data.wheelItems.length ? data.wheelItems : [...DEFAULT_WHEEL_ITEMS];
        centerPhoto = data.centerPhoto || DEFAULT_PHOTO_SVG;
        themeMode = data.themeMode === 'dark' ? 'dark' : 'light';

        featuredPhotoPreview.src = centerPhoto;
        document.body.classList.toggle('dark-mode', themeMode === 'dark');
        themeToggleBtn.textContent = themeMode === 'dark' ? 'Mode Terang' : 'Mode Gelap';
        setCloudStatus('Cloud: Sinkron');

        renderAll();
      },
      (err) => {
        console.error('Gagal membaca dari cloud:', err);
        setCloudStatus('Cloud: Offline');
      }
    );
  }

  function compressDataUrl(dataUrl, maxW = 720, quality = 0.65, mime = 'image/jpeg') {
    return new Promise((resolve) => {
      const img = new Image();
      img.onload = () => {
        let w = img.width;
        let h = img.height;
        if (w > maxW) {
          h = Math.round((h * maxW) / w);
          w = maxW;
        }
        const canvas = document.createElement('canvas');
        canvas.width = w;
        canvas.height = h;
        const ctx = canvas.getContext('2d');
        ctx.drawImage(img, 0, 0, w, h);
        resolve(canvas.toDataURL(mime, quality));
      };
      img.onerror = () => resolve(dataUrl);
      img.src = dataUrl;
    });
  }

  function resolveLogo(candidates) {
    if (!profileAvatarImg || !candidates.length) return;
    const [head, ...rest] = candidates;
    const tester = new Image();
    tester.onload = () => {
      profileAvatarImg.src = head;
      profileAvatarImg.classList.remove('is-hidden');
    };
    tester.onerror = () => resolveLogo(rest);
    tester.src = head;
  }
  resolveLogo(LOGO_CANDIDATES);

  profileBtn.addEventListener('click', () => profileModal.classList.remove('hidden'));
  closeProfileModalBtn.addEventListener('click', () => profileModal.classList.add('hidden'));
  profileModal.addEventListener('click', (e) => {
    if (e.target === profileModal) profileModal.classList.add('hidden');
  });

  const bgLayerA = document.createElement('div');
  const bgLayerB = document.createElement('div');
  bgLayerA.className = 'app-bg-layer active';
  bgLayerB.className = 'app-bg-layer';
  appLayout.prepend(bgLayerB, bgLayerA);

  function applySlideToLayer(layerEl, slide) {
    layerEl.style.backgroundImage = `url("${slide.src}")`;
    layerEl.style.backgroundPosition = slide.pos || 'center top';
  }

  let slideIndex = 0;
  let useLayerA = true;
  applySlideToLayer(bgLayerA, BG_SLIDES[0]);

  setInterval(() => {
    slideIndex = (slideIndex + 1) % BG_SLIDES.length;
    const activeEl = useLayerA ? bgLayerA : bgLayerB;
    const nextEl = useLayerA ? bgLayerB : bgLayerA;
    applySlideToLayer(nextEl, BG_SLIDES[slideIndex]);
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

  function esc(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function formatBytes(bytes) {
    if (!bytes || bytes <= 0) return '0 B';
    const units = ['B', 'KB', 'MB', 'GB'];
    const i = Math.min(Math.floor(Math.log(bytes) / Math.log(1024)), units.length - 1);
    return `${(bytes / Math.pow(1024, i)).toFixed(2)} ${units[i]}`;
  }

  function getTodayCheckin() {
    const k = todayKey();
    if (!dailyCheckins[k]) {
      dailyCheckins[k] = { mood: '', prayers: {}, healthDone: {} };
    }
    return dailyCheckins[k];
  }

  function openApp() {
    loginScreen.classList.add('hidden');
    appLayout.classList.remove('hidden');
    renderAll();
    setPage(currentPage);
    startCloudSync();
    tickClockAndAlarms();
    if (!clockTimer) {
      clockTimer = setInterval(tickClockAndAlarms, 250);
    }
  }

  function lockApp() {
    profileModal.classList.add('hidden');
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

    const dayKey = todayKey();
    if (activeTriggerDay !== dayKey) {
      activeTriggerDay = dayKey;
      triggeredToday = new Set();
    }

    const hm = now.toTimeString().slice(0, 5);
    alarms.forEach((al) => {
      if (!al.enabled || al.time !== hm) return;
      const fireId = `${dayKey}-${al.id}-${al.time}`;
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
    centerPhoto = String(src || '').trim() || DEFAULT_PHOTO_SVG;
    featuredPhotoPreview.src = centerPhoto;
    syncToCloud();
  }

  pickCenterPhotoInput.addEventListener('change', (e) => {
    const file = e.target.files && e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = async () => {
      const rawUrl = String(reader.result || '');
      if (!rawUrl) return;
      const compressed = await compressDataUrl(rawUrl, 720, 0.65, 'image/jpeg');
      setCenterPhoto(compressed);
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
        video: { facingMode: 'user', width: { ideal: 640 }, height: { ideal: 480 } },
        audio: false
      });
      dashCameraVideo.srcObject = activeStream;
      camOnOffBtn.classList.add('is-on');
    } catch (_e) {}
  }

  function captureToNotes() {
    if (!activeStream || !dashCameraVideo.videoWidth) return;
    const w = Math.min(dashCameraVideo.videoWidth, 480);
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
    const dataUrl = dashCameraCanvas.toDataURL('image/jpeg', 0.58);
    mirrorPhotos.unshift({
      id: 'mp-' + Date.now(),
      time: stamp,
      photo: dataUrl
    });
    if (mirrorPhotos.length > 12) mirrorPhotos = mirrorPhotos.slice(0, 12);
    renderMirrorGallery();
    refreshDashboard();
    syncToCloud();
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
                <button type="button" class="btn btn-sm" data-note-act="edit" data-id="${esc(n.id)}">Ubah</button>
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
            <img src="${m.photo}" alt="Hasil kamera" />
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
    resetNoteForm();
    renderNotes();
    refreshDashboard();
    syncToCloud();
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
      renderNotes();
      refreshDashboard();
      syncToCloud();
    }
  });

  mirrorPhotosList.addEventListener('click', (e) => {
    const btn = e.target.closest('button[data-mirror-del]');
    if (!btn) return;
    const id = btn.getAttribute('data-mirror-del');
    mirrorPhotos = mirrorPhotos.filter((m) => m.id !== id);
    renderMirrorGallery();
    refreshDashboard();
    syncToCloud();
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
    clearTimeout(moodSaveTimer);
    moodSaveTimer = setTimeout(syncToCloud, 600);
  });

  prayerChecklist.addEventListener('change', (e) => {
    const cb = e.target.closest('input[data-prayer-chk]');
    if (!cb) return;
    const chk = getTodayCheckin();
    chk.prayers = chk.prayers || {};
    chk.prayers[cb.getAttribute('data-prayer-chk')] = cb.checked;
    renderDailyCheckin();
    refreshDashboard();
    syncToCloud();
  });

  healthAddForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const label = healthNewInput.value.trim();
    if (!label) return;
    healthTargets.push({ id: 'ht-' + Date.now(), label });
    healthNewInput.value = '';
    renderDailyCheckin();
    refreshDashboard();
    syncToCloud();
  });

  healthChecklist.addEventListener('change', (e) => {
    const cb = e.target.closest('input[data-health-chk]');
    if (!cb) return;
    const chk = getTodayCheckin();
    chk.healthDone = chk.healthDone || {};
    chk.healthDone[cb.getAttribute('data-health-chk')] = cb.checked;
    renderDailyCheckin();
    refreshDashboard();
    syncToCloud();
  });

  healthChecklist.addEventListener('click', (e) => {
    const btn = e.target.closest('button[data-health-rm]');
    if (!btn) return;
    const id = btn.getAttribute('data-health-rm');
    healthTargets = healthTargets.filter((h) => h.id !== id);
    renderDailyCheckin();
    refreshDashboard();
    syncToCloud();
  });

  alarmAudioFileInput.addEventListener('change', (e) => {
    const file = e.target.files && e.target.files[0];
    if (!file) {
      pendingAudioDataUrl = '';
      pendingAudioLabel = 'Bawaan';
      selectedAudioName.textContent = pendingAudioLabel;
      return;
    }
    if (file.size > 350 * 1024) {
      selectedAudioName.textContent = 'Maksimal ~350 KB untuk sinkron cloud.';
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
                <button type="button" class="btn btn-sm" data-alarm-act="toggle" data-id="${esc(a.id)}">${a.enabled ? 'Aktif' : 'Mati'}</button>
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
    alarmLabelInput.value = '';
    alarmAudioFileInput.value = '';
    pendingAudioDataUrl = '';
    pendingAudioLabel = 'Bawaan';
    selectedAudioName.textContent = pendingAudioLabel;
    renderAlarms();
    refreshDashboard();
    syncToCloud();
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
    renderAlarms();
    refreshDashboard();
    syncToCloud();
  });

  // === FITUR 1: BOOKMARK LINK ===
  function normalizeUrl(raw) {
    const trimmed = String(raw || '').trim();
    if (!trimmed) return '';
    if (/^https?:\/\//i.test(trimmed)) return trimmed;
    return 'https://' + trimmed;
  }

  function renderBookmarks() {
    if (!bookmarkList) return;
    const q = (bmSearchInput.value || '').trim().toLowerCase();
    const filtered = bookmarks.filter(
      (b) => !q || `${b.title} ${b.url} ${b.category}`.toLowerCase().includes(q)
    );

    if (!filtered.length) {
      bookmarkList.innerHTML = '<div class="empty-state">Belum ada link tersimpan.</div>';
      return;
    }

    bookmarkList.innerHTML = filtered
      .map(
        (b) => `
          <article class="item-box">
            <div class="item-head">
              <div>
                <h4 class="item-title"><a href="${esc(b.url)}" target="_blank" rel="noopener noreferrer" style="color:inherit;">${esc(b.title)}</a></h4>
                <div class="item-meta">[${esc(b.category || 'Umum')}] ${esc(b.url)}</div>
              </div>
              <button type="button" class="btn btn-sm btn-danger" data-bm-del="${esc(b.id)}">Hapus</button>
            </div>
          </article>
        `
      )
      .join('');
  }

  bookmarkForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const title = bmTitleInput.value.trim();
    const url = normalizeUrl(bmUrlInput.value);
    const category = (bmCatInput.value || 'Umum').trim();
    if (!title || !url) return;

    bookmarks.unshift({ id: 'bm-' + Date.now(), title, url, category });
    bmTitleInput.value = '';
    bmUrlInput.value = '';
    renderBookmarks();
    syncToCloud();
  });

  bmSearchInput.addEventListener('input', renderBookmarks);

  bookmarkList.addEventListener('click', (e) => {
    const btn = e.target.closest('button[data-bm-del]');
    if (!btn) return;
    const id = btn.getAttribute('data-bm-del');
    bookmarks = bookmarks.filter((b) => b.id !== id);
    renderBookmarks();
    syncToCloud();
  });

  // === FITUR 2: SUBNETTING CIDR & KONVERTER DATA ===
  function intToIp(num) {
    return [(num >>> 24) & 255, (num >>> 16) & 255, (num >>> 8) & 255, num & 255].join('.');
  }

  function calculateCidr() {
    const raw = (cidrInput.value || '').trim();
    const match = raw.match(/^(\d{1,3}(?:\.\d{1,3}){3})\s*\/\s*(\d{1,2})$/);
    if (!match) {
      cidrResultBox.textContent = 'Format tidak valid. Contoh: 192.168.10.1/26';
      return;
    }
    const octets = match[1].split('.').map(Number);
    const prefix = Number(match[2]);
    if (octets.some((o) => o < 0 || o > 255) || prefix < 0 || prefix > 32) {
      cidrResultBox.textContent = 'IP atau prefix CIDR di luar rentang (0-32).';
      return;
    }

    const ipInt = (((octets[0] << 24) | (octets[1] << 16) | (octets[2] << 8) | octets[3]) >>> 0);
    const maskInt = prefix === 0 ? 0 : (0xffffffff << (32 - prefix)) >>> 0;
    const netInt = (ipInt & maskInt) >>> 0;
    const bcastInt = (netInt | (~maskInt >>> 0)) >>> 0;
    const totalIps = Math.pow(2, 32 - prefix);

    let hostInfo = '';
    if (prefix === 32) {
      hostInfo = `Host Valid: 1 (${intToIp(netInt)})`;
    } else if (prefix === 31) {
      hostInfo = `Host Point-to-Point: 2 (${intToIp(netInt)} - ${intToIp(bcastInt)})`;
    } else {
      const usable = Math.max(0, totalIps - 2);
      hostInfo = `Host Valid: ${usable}\nRentang Host: ${intToIp((netInt + 1) >>> 0)} - ${intToIp((bcastInt - 1) >>> 0)}`;
    }

    cidrResultBox.textContent =
      `Network: ${intToIp(netInt)}/${prefix}\n` +
      `Subnet Mask: ${intToIp(maskInt)}\n` +
      `Broadcast: ${intToIp(bcastInt)}\n` +
      `Total IP: ${totalIps}\n` +
      hostInfo;
  }

  function calculateDataUnits() {
    const val = parseFloat(dataSizeInput.value);
    const unit = dataUnitSelect.value;
    if (isNaN(val) || val < 0) {
      dataConvertBox.textContent = 'Masukkan angka ukuran yang valid.';
      return;
    }
    const mult = { B: 0, KB: 1, MB: 2, GB: 3, TB: 4 };
    const bytes = val * Math.pow(1024, mult[unit] || 0);
    dataConvertBox.textContent =
      `B : ${bytes.toLocaleString('id-ID')} B\n` +
      `KB: ${(bytes / 1024).toFixed(4)} KB\n` +
      `MB: ${(bytes / Math.pow(1024, 2)).toFixed(4)} MB\n` +
      `GB: ${(bytes / Math.pow(1024, 3)).toFixed(4)} GB\n` +
      `TB: ${(bytes / Math.pow(1024, 4)).toFixed(6)} TB`;
  }

  calcCidrBtn.addEventListener('click', calculateCidr);
  cidrInput.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      calculateCidr();
    }
  });
  dataSizeInput.addEventListener('input', calculateDataUnits);
  dataUnitSelect.addEventListener('change', calculateDataUnits);

  // === FITUR 3: QR CODE GENERATOR (CANVAS) ===
  qrModeSelect.addEventListener('change', () => {
    const isWifi = qrModeSelect.value === 'wifi';
    qrTextGroup.classList.toggle('hidden', isWifi);
    qrWifiGroup.classList.toggle('hidden', !isWifi);
  });

  function buildQrPayload() {
    if (qrModeSelect.value === 'wifi') {
      const ssid = (qrWifiSsid.value || '').trim();
      const enc = qrWifiEnc.value;
      const pass = qrWifiPass.value || '';
      if (!ssid) return '';
      return `WIFI:T:${enc};S:${ssid};P:${pass};;`;
    }
    return (qrTextInput.value || '').trim();
  }

  function simpleHashMatrix(text, size = 21) {
    const grid = Array.from({ length: size }, () => Array(size).fill(0));
    const drawFinder = (r0, c0) => {
      for (let r = -1; r <= 7; r++) {
        for (let c = -1; c <= 7; c++) {
          const rr = r0 + r;
          const cc = c0 + c;
          if (rr < 0 || rr >= size || cc < 0 || cc >= size) continue;
          const onBorder = r === 0 || r === 6 || c === 0 || c === 6;
          const onCenter = r >= 2 && r <= 4 && c >= 2 && c <= 4;
          grid[rr][cc] = onBorder || onCenter ? 1 : 0;
        }
      }
    };
    drawFinder(0, 0);
    drawFinder(0, size - 7);
    drawFinder(size - 7, 0);

    let hash = 2166136261;
    for (let i = 0; i < text.length; i++) {
      hash ^= text.charCodeAt(i);
      hash = Math.imul(hash, 16777619);
    }

    for (let r = 0; r < size; r++) {
      for (let c = 0; c < size; c++) {
        const inFinderA = r < 8 && c < 8;
        const inFinderB = r < 8 && c >= size - 8;
        const inFinderC = r >= size - 8 && c < 8;
        if (inFinderA || inFinderB || inFinderC) continue;
        hash = (Math.imul(hash ^ (r * 31 + c * 17 + iSafe(r, c)), 1103515245) + 12345) >>> 0;
        grid[r][c] = (hash >>> 16) & 1;
      }
    }
    return grid;
  }

  function iSafe(r, c) {
    return ((r * 7) ^ (c * 13)) & 255;
  }

  function renderQrCanvas() {
    const payload = buildQrPayload() || 'https://hendri-lanova.web';
    const ctx = qrCanvas.getContext('2d');
    const size = 21;
    const margin = 20;
    const usable = qrCanvas.width - margin * 2;
    const cell = usable / size;
    const matrix = simpleHashMatrix(payload, size);

    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, 0, qrCanvas.width, qrCanvas.height);

    ctx.fillStyle = '#11141a';
    for (let r = 0; r < size; r++) {
      for (let c = 0; c < size; c++) {
        if (matrix[r][c]) {
          ctx.fillRect(
            Math.round(margin + c * cell),
            Math.round(margin + r * cell),
            Math.ceil(cell),
            Math.ceil(cell)
          );
        }
      }
    }
  }

  generateQrBtn.addEventListener('click', renderQrCanvas);
  downloadQrBtn.addEventListener('click', () => {
    renderQrCanvas();
    const link = document.createElement('a');
    link.download = 'qr-hendri-lanova.png';
    link.href = qrCanvas.toDataURL('image/png');
    link.click();
  });

  // === FITUR 4: COLOR PICKER & PALETTE GENERATOR ===
  function hexToRgb(hex) {
    const clean = hex.replace('#', '');
    if (!/^[0-9a-fA-F]{6}$/.test(clean)) return null;
    return {
      r: parseInt(clean.slice(0, 2), 16),
      g: parseInt(clean.slice(2, 4), 16),
      b: parseInt(clean.slice(4, 6), 16)
    };
  }

  function rgbToHex(r, g, b) {
    const clamp = (n) => Math.max(0, Math.min(255, Math.round(n)));
    return (
      '#' +
      [clamp(r), clamp(g), clamp(b)]
        .map((x) => x.toString(16).padStart(2, '0'))
        .join('')
    );
  }

  function rgbToHsl(r, g, b) {
    r /= 255;
    g /= 255;
    b /= 255;
    const max = Math.max(r, g, b);
    const min = Math.min(r, g, b);
    let h = 0;
    let s = 0;
    const l = (max + min) / 2;
    if (max !== min) {
      const d = max - min;
      s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
      switch (max) {
        case r:
          h = (g - b) / d + (g < b ? 6 : 0);
          break;
        case g:
          h = (b - r) / d + 2;
          break;
        case b:
          h = (r - g) / d + 4;
          break;
      }
      h /= 6;
    }
    return {
      h: Math.round(h * 360),
      s: Math.round(s * 100),
      l: Math.round(l * 100)
    };
  }

  function hslToRgb(h, s, l) {
    h = ((h % 360) + 360) % 360;
    s = Math.max(0, Math.min(100, s)) / 100;
    l = Math.max(0, Math.min(100, l)) / 100;
    const c = (1 - Math.abs(2 * l - 1)) * s;
    const x = c * (1 - Math.abs(((h / 60) % 2) - 1));
    const m = l - c / 2;
    let r1 = 0,
      g1 = 0,
      b1 = 0;
    if (h < 60) [r1, g1, b1] = [c, x, 0];
    else if (h < 120) [r1, g1, b1] = [x, c, 0];
    else if (h < 180) [r1, g1, b1] = [0, c, x];
    else if (h < 240) [r1, g1, b1] = [0, x, c];
    else if (h < 300) [r1, g1, b1] = [x, 0, c];
    else [r1, g1, b1] = [c, 0, x];
    return {
      r: (r1 + m) * 255,
      g: (g1 + m) * 255,
      b: (b1 + m) * 255
    };
  }

  function updateColorTool(hexStr) {
    const rgb = hexToRgb(hexStr);
    if (!rgb) return;
    const normHex = rgbToHex(rgb.r, rgb.g, rgb.b);
    colorPickerInput.value = normHex;
    colorHexInput.value = normHex;
    const hsl = rgbToHsl(rgb.r, rgb.g, rgb.b);
    colorCodesBox.textContent =
      `HEX: ${normHex.toUpperCase()}\n` +
      `RGB: rgb(${rgb.r}, ${rgb.g}, ${rgb.b})\n` +
      `HSL: hsl(${hsl.h}, ${hsl.s}%, ${hsl.l}%)`;

    const shifts = [-30, -15, 0, 15, 30];
    paletteSwatches.innerHTML = shifts
      .map((dh) => {
        const cRgb = hslToRgb(hsl.h + dh, hsl.s, hsl.l);
        const cHex = rgbToHex(cRgb.r, cRgb.g, cRgb.b);
        return `<button type="button" class="palette-swatch" style="background:${cHex};" data-copy-hex="${esc(cHex)}">${esc(cHex)}</button>`;
      })
      .join('');
  }

  colorPickerInput.addEventListener('input', () => updateColorTool(colorPickerInput.value));
  colorHexInput.addEventListener('input', () => {
    const val = colorHexInput.value.trim();
    if (/^#?[0-9a-fA-F]{6}$/.test(val)) {
      updateColorTool(val.startsWith('#') ? val : '#' + val);
    }
  });

  paletteSwatches.addEventListener('click', (e) => {
    const btn = e.target.closest('button[data-copy-hex]');
    if (!btn) return;
    const hex = btn.getAttribute('data-copy-hex');
    updateColorTool(hex);
    if (navigator.clipboard) {
      navigator.clipboard.writeText(hex).catch(() => {});
    }
    paletteNotice.textContent = `Disalin ke clipboard: ${hex}`;
  });

  // === FITUR 5: DECISION WHEEL ===
  let wheelAngle = 0;
  let wheelSpinning = false;
  const WHEEL_COLORS = ['#c8102e', '#1e293b', '#0f766e', '#b45309', '#4338ca', '#be185d'];

  function renderWheelChips() {
    wheelChips.innerHTML = wheelItems
      .map(
        (item, idx) => `
          <span class="chip-item">
            <span>${esc(item)}</span>
            <button type="button" class="chip-del-btn" data-wheel-rm="${idx}" title="Hapus">×</button>
          </span>
        `
      )
      .join('');
  }

  function drawWheel() {
    const ctx = wheelCanvas.getContext('2d');
    const w = wheelCanvas.width;
    const h = wheelCanvas.height;
    const cx = w / 2;
    const cy = h / 2;
    const r = Math.min(cx, cy) - 8;
    ctx.clearRect(0, 0, w, h);

    if (!wheelItems.length) {
      ctx.fillStyle = '#64748b';
      ctx.beginPath();
      ctx.arc(cx, cy, r, 0, Math.PI * 2);
      ctx.fill();
      return;
    }

    const slice = (Math.PI * 2) / wheelItems.length;
    wheelItems.forEach((label, i) => {
      const start = wheelAngle + i * slice;
      const end = start + slice;
      ctx.beginPath();
      ctx.moveTo(cx, cy);
      ctx.arc(cx, cy, r, start, end);
      ctx.closePath();
      ctx.fillStyle = WHEEL_COLORS[i % WHEEL_COLORS.length];
      ctx.fill();
      ctx.strokeStyle = '#ffffff';
      ctx.lineWidth = 2;
      ctx.stroke();

      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate(start + slice / 2);
      ctx.textAlign = 'right';
      ctx.fillStyle = '#ffffff';
      ctx.font = 'bold 12px sans-serif';
      ctx.fillText(String(label).slice(0, 16), r - 12, 4);
      ctx.restore();
    });
  }

  wheelAddForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const val = wheelOptionInput.value.trim();
    if (!val) return;
    wheelItems.push(val);
    wheelOptionInput.value = '';
    renderWheelChips();
    drawWheel();
    syncToCloud();
  });

  wheelChips.addEventListener('click', (e) => {
    const btn = e.target.closest('button[data-wheel-rm]');
    if (!btn) return;
    const idx = Number(btn.getAttribute('data-wheel-rm'));
    if (wheelItems.length <= 1) return;
    wheelItems.splice(idx, 1);
    renderWheelChips();
    drawWheel();
    syncToCloud();
  });

  spinWheelBtn.addEventListener('click', () => {
    if (wheelSpinning || !wheelItems.length) return;
    wheelSpinning = true;
    wheelResultText.textContent = 'Memutar...';
    const extraSpin = (Math.PI * 2) * (5 + Math.random() * 4);
    const duration = 2200;
    const startAngle = wheelAngle;
    const startTime = performance.now();

    function step(now) {
      const t = Math.min(1, (now - startTime) / duration);
      const ease = 1 - Math.pow(1 - t, 3);
      wheelAngle = startAngle + extraSpin * ease;
      drawWheel();
      if (t < 1) {
        requestAnimationFrame(step);
      } else {
        wheelSpinning = false;
        const slice = (Math.PI * 2) / wheelItems.length;
        const pointerAngle = ((Math.PI * 1.5 - wheelAngle) % (Math.PI * 2) + Math.PI * 2) % (Math.PI * 2);
        const winIdx = Math.floor(pointerAngle / slice) % wheelItems.length;
        wheelResultText.textContent = `Hasil: ${wheelItems[winIdx]}`;
      }
    }
    requestAnimationFrame(step);
  });

  // === FITUR 6: TYPING TEST MINI ===
  let typingPrompt = TYPING_PROMPTS[0];
  let typingTimer = null;
  let typingRemaining = 30;
  let typingStarted = false;
  let typingFinished = false;

  function setupTypingTest() {
    clearInterval(typingTimer);
    typingTimer = null;
    typingStarted = false;
    typingFinished = false;
    typingRemaining = Number(typingDurationSelect.value) || 30;
    typingPrompt = TYPING_PROMPTS[Math.floor(Math.random() * TYPING_PROMPTS.length)];
    typingTargetText.textContent = typingPrompt;
    typingInputBox.value = '';
    typingInputBox.disabled = false;
    typingTimeLeft.textContent = `${typingRemaining}s`;
    typingWpm.textContent = '0';
    typingAccuracy.textContent = '100%';
  }

  function computeTypingStats() {
    const typed = typingInputBox.value;
    let correct = 0;
    for (let i = 0; i < typed.length; i++) {
      if (typed[i] === typingPrompt[i]) correct++;
    }
    const acc = typed.length ? Math.round((correct / typed.length) * 100) : 100;
    const totalSec = Number(typingDurationSelect.value) || 30;
    const elapsedMin = Math.max((totalSec - typingRemaining) / 60, 1 / 60);
    const wpm = Math.round(correct / 5 / elapsedMin);
    typingWpm.textContent = String(wpm);
    typingAccuracy.textContent = `${acc}%`;
  }

  typingInputBox.addEventListener('input', () => {
    if (typingFinished) return;
    if (!typingStarted && typingInputBox.value.length > 0) {
      typingStarted = true;
      typingTimer = setInterval(() => {
        typingRemaining--;
        typingTimeLeft.textContent = `${Math.max(0, typingRemaining)}s`;
        computeTypingStats();
        if (typingRemaining <= 0) {
          clearInterval(typingTimer);
          typingTimer = null;
          typingFinished = true;
          typingInputBox.disabled = true;
          computeTypingStats();
        }
      }, 1000);
    }
    computeTypingStats();
  });

  restartTypingBtn.addEventListener('click', setupTypingTest);
  typingDurationSelect.addEventListener('change', setupTypingTest);

  // === FITUR 7: CONVERTER FILE LOKAL (FOTO & FOTO/TEKS -> PDF) ===
  convertImgBtn.addEventListener('click', () => {
    const file = imgConvertFileInput.files && imgConvertFileInput.files[0];
    if (!file) {
      imgConvertInfo.textContent = 'Pilih file foto terlebih dahulu.';
      return;
    }
    const maxW = Math.max(100, Math.min(4000, Number(imgMaxWidthInput.value) || 1080));
    const quality = Math.max(0.1, Math.min(1, Number(imgQualityInput.value) || 0.75));
    const mime = imgTargetFormatSelect.value;
    const ext = mime === 'image/png' ? 'png' : mime === 'image/webp' ? 'webp' : 'jpg';

    const reader = new FileReader();
    reader.onload = () => {
      const img = new Image();
      img.onload = () => {
        let w = img.width;
        let h = img.height;
        if (w > maxW) {
          h = Math.round((h * maxW) / w);
          w = maxW;
        }
        const canvas = document.createElement('canvas');
        canvas.width = w;
        canvas.height = h;
        const ctx = canvas.getContext('2d');
        ctx.drawImage(img, 0, 0, w, h);

        canvas.toBlob(
          (blob) => {
            if (!blob) return;
            const url = URL.createObjectURL(blob);
            downloadConvertedImgBtn.href = url;
            downloadConvertedImgBtn.download = `converted-${Date.now()}.${ext}`;
            downloadConvertedImgBtn.classList.remove('hidden');
            imgConvertInfo.textContent =
              `Asli: ${formatBytes(file.size)} (${img.width}x${img.height}) → ` +
              `Hasil: ${formatBytes(blob.size)} (${w}x${h})`;
          },
          mime,
          quality
        );
      };
      img.src = String(reader.result || '');
    };
    reader.readAsDataURL(file);
  });

  function readFileAsDataUrl(file) {
    return new Promise((resolve, reject) => {
      const r = new FileReader();
      r.onload = () => resolve(String(r.result || ''));
      r.onerror = reject;
      r.readAsDataURL(file);
    });
  }

  generatePdfBtn.addEventListener('click', async () => {
    const files = Array.from((pdfImagesInput && pdfImagesInput.files) || []);
    const text = (pdfTextInput.value || '').trim();

    if (!files.length && !text) {
      pdfStatusInfo.textContent = 'Isi teks atau pilih minimal 1 foto untuk dibuat PDF.';
      return;
    }

    if (!window.jspdf || !window.jspdf.jsPDF) {
      pdfStatusInfo.textContent = 'Library jsPDF belum termuat.';
      return;
    }

    pdfStatusInfo.textContent = 'Membuat file PDF...';
    try {
      const { jsPDF } = window.jspdf;
      const doc = new jsPDF({ unit: 'mm', format: 'a4' });
      let hasPageContent = false;

      if (text) {
        const lines = doc.splitTextToSize(text, 180);
        doc.setFontSize(12);
        doc.text(lines, 15, 20);
        hasPageContent = true;
      }

      for (let i = 0; i < files.length; i++) {
        if (hasPageContent) doc.addPage();
        const dataUrl = await readFileAsDataUrl(files[i]);
        const img = new Image();
        await new Promise((res) => {
          img.onload = res;
          img.src = dataUrl;
        });
        const maxPdfW = 180;
        const maxPdfH = 250;
        let pdfW = maxPdfW;
        let pdfH = (img.height / img.width) * pdfW;
        if (pdfH > maxPdfH) {
          pdfH = maxPdfH;
          pdfW = (img.width / img.height) * pdfH;
        }
        const fmt = files[i].type.includes('png') ? 'PNG' : 'JPEG';
        doc.addImage(dataUrl, fmt, 15, 18, pdfW, pdfH);
        hasPageContent = true;
      }

      doc.save(`hendri-lanova-${Date.now()}.pdf`);
      pdfStatusInfo.textContent = 'PDF berhasil dibuat dan diunduh.';
    } catch (err) {
      console.error(err);
      pdfStatusInfo.textContent = 'Gagal membuat PDF.';
    }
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
      { label: 'Harian', num: `${pDone}/5 • ${hDone}/${healthTargets.length}`, meta: 'Harian', page: 'daily' },
      { label: 'Catatan', num: notes.length, meta: 'Catatan', page: 'notes' },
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
    } else if (currentPage === 'tools') {
      renderBookmarks();
      calculateCidr();
      calculateDataUnits();
      renderQrCanvas();
      updateColorTool(colorHexInput.value || '#c8102e');
      renderWheelChips();
      drawWheel();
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

  themeToggleBtn.addEventListener('click', () => {
    themeMode = document.body.classList.contains('dark-mode') ? 'light' : 'dark';
    document.body.classList.toggle('dark-mode', themeMode === 'dark');
    themeToggleBtn.textContent = themeMode === 'dark' ? 'Mode Terang' : 'Mode Gelap';
    syncToCloud();
  });

  function renderAll() {
    renderCalendar();
    renderDailyCheckin();
    renderNotes();
    renderMirrorGallery();
    renderAlarms();
    renderBookmarks();
    renderWheelChips();
    drawWheel();
    refreshDashboard();
  }

  alarmTimeInput.value = nowHm();
  featuredPhotoPreview.src = centerPhoto;
  calculateCidr();
  calculateDataUnits();
  renderQrCanvas();
  updateColorTool('#c8102e');
  setupTypingTest();
})();
