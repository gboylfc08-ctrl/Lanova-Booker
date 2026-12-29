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

  let db = null;
  let docRef = null;
  try {
    if (window.firebase && window.firebase.apps && !window.firebase.apps.length) {
      window.firebase.initializeApp(firebaseConfig);
    }
    if (window.firebase && typeof window.firebase.firestore === 'function') {
      db = window.firebase.firestore();
      docRef = db.collection('hendri_lanova_app').doc('shared_state');
    }
  } catch (err) {
    console.warn('Firebase init skip:', err);
  }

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
    { src: 'assets/marquez/mm93-7.jpg', pos: 'center top' },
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

  const RAW_SVG =
    '<svg xmlns="http://www.w3.org/2000/svg" width="800" height="600">' +
    '<defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1">' +
    '<stop offset="0%" stop-color="#181c26"/><stop offset="100%" stop-color="#6b0c1b"/>' +
    '</linearGradient></defs>' +
    '<rect width="800" height="600" fill="url(#g)"/>' +
    '<text x="50%" y="50%" dominant-baseline="middle" text-anchor="middle" fill="#ffffff" font-family="sans-serif" font-size="38" font-weight="800">Hendri Lanova</text>' +
    '</svg>';

  const DEFAULT_PHOTO_SVG =
    'data:image/svg+xml;base64,' + btoa(unescape(encodeURIComponent(RAW_SVG)));

  const $ = (id) => document.getElementById(id);

  // DOM References
  const loginScreen = $('loginScreen');
  const appLayout = $('appLayout');
  const loginForm = $('loginForm');
  const passcodeInput = $('passcodeInput');
  const loginNotice = $('loginNotice');
  const lockBtn = $('lockBtn');

  const profileBtn = $('profileBtn');
  const profileAvatarImg = $('profileAvatarImg');
  const profileModal = $('profileModal');
  const closeProfileModalBtn = $('closeProfileModalBtn');

  const topbarClock = $('topbarClock');
  const todayDate = $('todayDate');
  const bigDeviceClock = $('bigDeviceClock');
  const bigDeviceDate = $('bigDeviceDate');
  const themeToggleBtn = $('themeToggleBtn');

  const centerPhotoFrame = $('centerPhotoFrame');
  const featuredPhotoPreview = $('featuredPhotoPreview');
  const pickCenterPhotoInput = $('pickCenterPhotoInput');
  const photoCropControls = $('photoCropControls');
  const cropZoomSlider = $('cropZoomSlider');
  const cropZoomVal = $('cropZoomVal');
  const cropFlipBtn = $('cropFlipBtn');
  const cropResetBtn = $('cropResetBtn');
  const cropCancelBtn = $('cropCancelBtn');
  const cropSaveBtn = $('cropSaveBtn');

  const camIconTriggerBtn = $('camIconTriggerBtn');
  const camOnOffBtn = $('camOnOffBtn');
  const dashCamPanel = $('dashCamPanel');
  const dashCameraVideo = $('dashCameraVideo');
  const dashCameraCanvas = $('dashCameraCanvas');

  const noteForm = $('noteForm');
  const noteEditId = $('noteEditId');
  const noteTitle = $('noteTitle');
  const noteContent = $('noteContent');
  const cancelNoteEditBtn = $('cancelNoteEditBtn');
  const noteSearch = $('noteSearch');
  const notesList = $('notesList');
  const mirrorPhotosList = $('mirrorPhotosList');

  const calendarMonthTitle = $('calendarMonthTitle');
  const checkinDayLabel = $('checkinDayLabel');
  const calendarGrid = $('calendarGrid');
  const dailyMoodInput = $('dailyMoodInput');
  const prayerChecklist = $('prayerChecklist');
  const healthAddForm = $('healthAddForm');
  const healthNewInput = $('healthNewInput');
  const healthChecklist = $('healthChecklist');

  const alarmForm = $('alarmForm');
  const alarmTimeInput = $('alarmTimeInput');
  const alarmLabelInput = $('alarmLabelInput');
  const alarmAudioFileInput = $('alarmAudioFileInput');
  const selectedAudioName = $('selectedAudioName');
  const testSoundBtn = $('testSoundBtn');
  const stopTestSoundBtn = $('stopTestSoundBtn');
  const alarmList = $('alarmList');
  const alarmBanner = $('alarmBanner');
  const alarmBannerTitle = $('alarmBannerTitle');
  const alarmBannerTime = $('alarmBannerTime');
  const dismissAlarmBtn = $('dismissAlarmBtn');
  const stopwatchDisplay = $('stopwatchDisplay');
  const swStartBtn = $('swStartBtn');
  const swResetBtn = $('swResetBtn');

  // Tools DOM
  const bookmarkForm = $('bookmarkForm');
  const bmTitleInput = $('bmTitleInput');
  const bmUrlInput = $('bmUrlInput');
  const bmCatInput = $('bmCatInput');
  const bmSearchInput = $('bmSearchInput');
  const bookmarkList = $('bookmarkList');

  const cidrInput = $('cidrInput');
  const calcCidrBtn = $('calcCidrBtn');
  const cidrResultBox = $('cidrResultBox');
  const dataSizeInput = $('dataSizeInput');
  const dataUnitSelect = $('dataUnitSelect');
  const dataConvertBox = $('dataConvertBox');

  const qrModeSelect = $('qrModeSelect');
  const qrTextGroup = $('qrTextGroup');
  const qrWifiGroup = $('qrWifiGroup');
  const qrTextInput = $('qrTextInput');
  const qrWifiSsid = $('qrWifiSsid');
  const qrWifiEnc = $('qrWifiEnc');
  const qrWifiPass = $('qrWifiPass');
  const generateQrBtn = $('generateQrBtn');
  const downloadQrBtn = $('downloadQrBtn');
  const qrCanvas = $('qrCanvas');

  const colorPickerInput = $('colorPickerInput');
  const colorHexInput = $('colorHexInput');
  const colorCodesBox = $('colorCodesBox');
  const paletteSwatches = $('paletteSwatches');
  const paletteNotice = $('paletteNotice');

  const wheelAddForm = $('wheelAddForm');
  const wheelOptionInput = $('wheelOptionInput');
  const wheelChips = $('wheelChips');
  const wheelCanvas = $('wheelCanvas');
  const spinWheelBtn = $('spinWheelBtn');
  const wheelResultText = $('wheelResultText');

  const typingDurationSelect = $('typingDurationSelect');
  const restartTypingBtn = $('restartTypingBtn');
  const typingTimeLeft = $('typingTimeLeft');
  const typingWpm = $('typingWpm');
  const typingAccuracy = $('typingAccuracy');
  const typingTargetText = $('typingTargetText');
  const typingInputBox = $('typingInputBox');

  const imgConvertFileInput = $('imgConvertFileInput');
  const imgMaxWidthInput = $('imgMaxWidthInput');
  const imgQualityInput = $('imgQualityInput');
  const imgTargetFormatSelect = $('imgTargetFormatSelect');
  const convertImgBtn = $('convertImgBtn');
  const downloadConvertedImgBtn = $('downloadConvertedImgBtn');
  const imgConvertInfo = $('imgConvertInfo');

  const pdfImagesInput = $('pdfImagesInput');
  const pdfTextInput = $('pdfTextInput');
  const generatePdfBtn = $('generatePdfBtn');
  const pdfStatusInfo = $('pdfStatusInfo');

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

  // Crop State
  let isCropping = false;
  let draftPhotoUrl = '';
  let cropScale = 1;
  let cropFlipX = false;
  let cropOffsetX = 0;
  let cropOffsetY = 0;
  let dragStartX = 0;
  let dragStartY = 0;
  let dragOriginX = 0;
  let dragOriginY = 0;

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

  function isValidPhotoSrc(val) {
    if (typeof val !== 'string') return false;
    const s = val.trim();
    return s.startsWith('data:image/') || s.startsWith('http://') || s.startsWith('https://') || s.startsWith('assets/');
  }

  function applyCenterPhotoSrc(srcVal) {
    if (!featuredPhotoPreview) return;
    featuredPhotoPreview.src = isValidPhotoSrc(srcVal) ? srcVal.trim() : DEFAULT_PHOTO_SVG;
  }

  if (featuredPhotoPreview) {
    featuredPhotoPreview.addEventListener('error', () => {
      featuredPhotoPreview.src = DEFAULT_PHOTO_SVG;
    });
  }

  async function syncToCloud() {
    if (!docRef) return;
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
    } catch (err) {
      console.error('Gagal menyimpan:', err);
    }
  }

  function startCloudSync() {
    if (!docRef || unsubscribeCloud) return;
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
        centerPhoto = isValidPhotoSrc(data.centerPhoto) ? data.centerPhoto.trim() : DEFAULT_PHOTO_SVG;
        themeMode = data.themeMode === 'dark' ? 'dark' : 'light';

        if (!isCropping) {
          applyCenterPhotoSrc(centerPhoto);
        }
        document.body.classList.toggle('dark-mode', themeMode === 'dark');
        if (themeToggleBtn) {
          themeToggleBtn.textContent = themeMode === 'dark' ? 'Mode Terang' : 'Mode Gelap';
        }

        renderAll();
      },
      (err) => {
        console.error('Gagal membaca data:', err);
      }
    );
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

  if (profileBtn && profileModal) {
    profileBtn.addEventListener('click', () => profileModal.classList.remove('hidden'));
  }
  if (closeProfileModalBtn && profileModal) {
    closeProfileModalBtn.addEventListener('click', () => profileModal.classList.add('hidden'));
  }
  if (profileModal) {
    profileModal.addEventListener('click', (e) => {
      if (e.target === profileModal) profileModal.classList.add('hidden');
    });
  }

  const bgLayerA = document.createElement('div');
  const bgLayerB = document.createElement('div');
  bgLayerA.className = 'app-bg-layer active';
  bgLayerB.className = 'app-bg-layer';
  if (appLayout) appLayout.prepend(bgLayerB, bgLayerA);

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
    if (loginScreen) loginScreen.classList.add('hidden');
    if (appLayout) appLayout.classList.remove('hidden');
    renderAll();
    setPage(currentPage);
    startCloudSync();
    tickClockAndAlarms();
    if (!clockTimer) {
      clockTimer = setInterval(tickClockAndAlarms, 250);
    }
  }

  function lockApp() {
    exitCropMode(false);
    if (profileModal) profileModal.classList.add('hidden');
    turnCameraOff();
    stopAlarmAudio();
    if (passcodeInput) passcodeInput.value = '';
    if (loginNotice) loginNotice.textContent = '';
    if (appLayout) appLayout.classList.add('hidden');
    if (loginScreen) loginScreen.classList.remove('hidden');
  }

  if (loginForm) {
    loginForm.addEventListener('submit', (e) => {
      e.preventDefault();
      if (passcodeInput && passcodeInput.value === ACCESS_KEY) {
        if (loginNotice) loginNotice.textContent = '';
        openApp();
      } else if (loginNotice) {
        loginNotice.textContent = 'Kunci salah.';
      }
    });
  }

  if (lockBtn) lockBtn.addEventListener('click', lockApp);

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
      if (alarmBanner && alarmBannerTitle && alarmBannerTime) {
        alarmBannerTitle.textContent = al.label || 'ALARM';
        alarmBannerTime.textContent = ' • ' + al.time;
        alarmBanner.classList.remove('hidden');
      }
    });
  }

  if (swStartBtn) {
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
  }

  if (swResetBtn) {
    swResetBtn.addEventListener('click', () => {
      swRunning = false;
      swElapsedMs = 0;
      if (swStartBtn) swStartBtn.textContent = 'Mulai';
      if (stopwatchDisplay) stopwatchDisplay.textContent = '00:00.0';
    });
  }

  if (dismissAlarmBtn) {
    dismissAlarmBtn.addEventListener('click', () => {
      stopAlarmAudio();
      if (alarmBanner) alarmBanner.classList.add('hidden');
    });
  }

  // === ATUR POSISI FOTO SEBELUM DISIMPAN ===
  function clampCropOffsets() {
    if (!centerPhotoFrame) return;
    const rect = centerPhotoFrame.getBoundingClientRect();
    const maxX = Math.max(0, ((cropScale - 1) * rect.width) / 2 + rect.width * 0.35);
    const maxY = Math.max(0, ((cropScale - 1) * rect.height) / 2 + rect.height * 0.35);
    cropOffsetX = Math.max(-maxX, Math.min(maxX, cropOffsetX));
    cropOffsetY = Math.max(-maxY, Math.min(maxY, cropOffsetY));
  }

  function applyCropPreviewTransform() {
    if (!featuredPhotoPreview) return;
    clampCropOffsets();
    const flipVal = cropFlipX ? -1 : 1;
    featuredPhotoPreview.style.transform =
      `translate(${cropOffsetX.toFixed(1)}px, ${cropOffsetY.toFixed(1)}px) scale(${(cropScale * flipVal).toFixed(3)}, ${cropScale.toFixed(3)})`;
    if (cropZoomVal) {
      cropZoomVal.textContent = `${cropScale.toFixed(1)}x`;
    }
  }

  function resetCropValues() {
    cropScale = 1;
    cropFlipX = false;
    cropOffsetX = 0;
    cropOffsetY = 0;
    if (cropZoomSlider) cropZoomSlider.value = '1';
    applyCropPreviewTransform();
  }

  function enterCropMode(dataUrl) {
    if (!featuredPhotoPreview || !centerPhotoFrame || !photoCropControls) return;
    draftPhotoUrl = dataUrl;
    isCropping = true;
    resetCropValues();
    featuredPhotoPreview.src = draftPhotoUrl;
    centerPhotoFrame.classList.add('is-cropping');
    photoCropControls.classList.remove('hidden');
  }

  function exitCropMode(restoreSaved = true) {
    isCropping = false;
    draftPhotoUrl = '';
    if (featuredPhotoPreview) featuredPhotoPreview.style.transform = '';
    if (centerPhotoFrame) centerPhotoFrame.classList.remove('is-cropping');
    if (photoCropControls) photoCropControls.classList.add('hidden');
    if (restoreSaved) {
      applyCenterPhotoSrc(centerPhoto);
    }
  }

  if (pickCenterPhotoInput) {
    pickCenterPhotoInput.addEventListener('change', (e) => {
      const file = e.target.files && e.target.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => {
        const rawUrl = String(reader.result || '');
        if (!rawUrl) return;
        enterCropMode(rawUrl);
      };
      reader.readAsDataURL(file);
      pickCenterPhotoInput.value = '';
    });
  }

  if (cropZoomSlider) {
    cropZoomSlider.addEventListener('input', () => {
      cropScale = parseFloat(cropZoomSlider.value) || 1;
      applyCropPreviewTransform();
    });
  }

  if (cropFlipBtn) {
    cropFlipBtn.addEventListener('click', () => {
      cropFlipX = !cropFlipX;
      applyCropPreviewTransform();
    });
  }

  if (cropResetBtn) cropResetBtn.addEventListener('click', resetCropValues);
  if (cropCancelBtn) cropCancelBtn.addEventListener('click', () => exitCropMode(true));

  if (centerPhotoFrame) {
    centerPhotoFrame.addEventListener('pointerdown', (e) => {
      if (!isCropping) return;
      e.preventDefault();
      centerPhotoFrame.setPointerCapture(e.pointerId);
      dragStartX = e.clientX;
      dragStartY = e.clientY;
      dragOriginX = cropOffsetX;
      dragOriginY = cropOffsetY;
    });

    centerPhotoFrame.addEventListener('pointermove', (e) => {
      if (!isCropping || !centerPhotoFrame.hasPointerCapture(e.pointerId)) return;
      cropOffsetX = dragOriginX + (e.clientX - dragStartX);
      cropOffsetY = dragOriginY + (e.clientY - dragStartY);
      applyCropPreviewTransform();
    });

    centerPhotoFrame.addEventListener('pointerup', (e) => {
      if (centerPhotoFrame.hasPointerCapture(e.pointerId)) {
        centerPhotoFrame.releasePointerCapture(e.pointerId);
      }
    });
  }

  if (cropSaveBtn) {
    cropSaveBtn.addEventListener('click', () => {
      if (!isCropping || !draftPhotoUrl || !centerPhotoFrame) return;
      const frameRect = centerPhotoFrame.getBoundingClientRect();
      const outW = 720;
      const outH = 540;
      const ratioX = outW / Math.max(1, frameRect.width);
      const ratioY = outH / Math.max(1, frameRect.height);

      const img = new Image();
      img.onload = () => {
        const canvas = document.createElement('canvas');
        canvas.width = outW;
        canvas.height = outH;
        const ctx = canvas.getContext('2d');

        const imgRatio = img.width / img.height;
        const frameRatio = outW / outH;
        let baseW = outW;
        let baseH = outH;
        if (imgRatio > frameRatio) {
          baseH = outH;
          baseW = outH * imgRatio;
        } else {
          baseW = outW;
          baseH = outW / imgRatio;
        }

        ctx.save();
        ctx.translate(outW / 2 + cropOffsetX * ratioX, outH / 2 + cropOffsetY * ratioY);
        ctx.scale(cropFlipX ? -cropScale : cropScale, cropScale);
        ctx.drawImage(img, -baseW / 2, -baseH / 2, baseW, baseH);
        ctx.restore();

        const croppedDataUrl = canvas.toDataURL('image/jpeg', 0.72);
        centerPhoto = croppedDataUrl;
        exitCropMode(false);
        applyCenterPhotoSrc(centerPhoto);
        syncToCloud();
      };
      img.src = draftPhotoUrl;
    });
  }

  function turnCameraOff() {
    if (activeStream) {
      activeStream.getTracks().forEach((t) => t.stop());
      activeStream = null;
    }
    if (dashCameraVideo) dashCameraVideo.srcObject = null;
    if (dashCamPanel) dashCamPanel.classList.add('hidden');
    if (camOnOffBtn) camOnOffBtn.classList.remove('is-on');
  }

  async function turnCameraOn() {
    try {
      if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) return;
      exitCropMode(true);
      turnCameraOff();
      if (dashCamPanel) dashCamPanel.classList.remove('hidden');
      activeStream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: 'user', width: { ideal: 640 }, height: { ideal: 480 } },
        audio: false
      });
      if (dashCameraVideo) dashCameraVideo.srcObject = activeStream;
      if (camOnOffBtn) camOnOffBtn.classList.add('is-on');
    } catch (_e) {}
  }

  function captureToNotes() {
    if (!activeStream || !dashCameraVideo || !dashCameraVideo.videoWidth || !dashCameraCanvas) return;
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

  if (camIconTriggerBtn) {
    camIconTriggerBtn.addEventListener('click', async () => {
      if (!activeStream) {
        await turnCameraOn();
      } else {
        captureToNotes();
      }
    });
  }

  if (camOnOffBtn) {
    camOnOffBtn.addEventListener('click', async () => {
      if (activeStream) {
        turnCameraOff();
      } else {
        await turnCameraOn();
      }
    });
  }

  function resetNoteForm() {
    if (noteEditId) noteEditId.value = '';
    if (noteTitle) noteTitle.value = '';
    if (noteContent) noteContent.value = '';
    if (cancelNoteEditBtn) cancelNoteEditBtn.classList.add('hidden');
  }

  function renderNotes() {
    if (!notesList) return;
    const q = ((noteSearch && noteSearch.value) || '').trim().toLowerCase();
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
    if (!mirrorPhotosList) return;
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

  if (noteForm) {
    noteForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const title = ((noteTitle && noteTitle.value) || '').trim();
      const content = ((noteContent && noteContent.value) || '').trim();
      if (!title || !content) return;

      const stamp = new Date().toLocaleString('id-ID', { hour12: false });
      if (noteEditId && noteEditId.value) {
        notes = notes.map((n) => (n.id === noteEditId.value ? { ...n, title, content, updatedAt: stamp } : n));
      } else {
        notes.unshift({ id: 'nt-' + Date.now(), title, content, updatedAt: stamp });
      }
      resetNoteForm();
      renderNotes();
      refreshDashboard();
      syncToCloud();
    });
  }

  if (cancelNoteEditBtn) cancelNoteEditBtn.addEventListener('click', resetNoteForm);
  if (noteSearch) noteSearch.addEventListener('input', renderNotes);

  if (notesList) {
    notesList.addEventListener('click', (e) => {
      const btn = e.target.closest('button[data-note-act]');
      if (!btn) return;
      const act = btn.getAttribute('data-note-act');
      const id = btn.getAttribute('data-id');
      const target = notes.find((n) => n.id === id);
      if (!target) return;

      if (act === 'edit') {
        if (noteEditId) noteEditId.value = target.id;
        if (noteTitle) noteTitle.value = target.title;
        if (noteContent) noteContent.value = target.content;
        if (cancelNoteEditBtn) cancelNoteEditBtn.classList.remove('hidden');
      } else if (act === 'del') {
        notes = notes.filter((n) => n.id !== id);
        renderNotes();
        refreshDashboard();
        syncToCloud();
      }
    });
  }

  if (mirrorPhotosList) {
    mirrorPhotosList.addEventListener('click', (e) => {
      const btn = e.target.closest('button[data-mirror-del]');
      if (!btn) return;
      const id = btn.getAttribute('data-mirror-del');
      mirrorPhotos = mirrorPhotos.filter((m) => m.id !== id);
      renderMirrorGallery();
      refreshDashboard();
      syncToCloud();
    });
  }

  function renderCalendar() {
    if (!calendarGrid) return;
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
    if (!prayerChecklist || !healthChecklist) return;
    const chk = getTodayCheckin();
    if (dailyMoodInput) dailyMoodInput.value = chk.mood || '';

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

  if (dailyMoodInput) {
    dailyMoodInput.addEventListener('input', () => {
      const chk = getTodayCheckin();
      chk.mood = dailyMoodInput.value;
      clearTimeout(moodSaveTimer);
      moodSaveTimer = setTimeout(syncToCloud, 600);
    });
  }

  if (prayerChecklist) {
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
  }

  if (healthAddForm) {
    healthAddForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const label = ((healthNewInput && healthNewInput.value) || '').trim();
      if (!label) return;
      healthTargets.push({ id: 'ht-' + Date.now(), label });
      if (healthNewInput) healthNewInput.value = '';
      renderDailyCheckin();
      refreshDashboard();
      syncToCloud();
    });
  }

  if (healthChecklist) {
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
  }

  if (alarmAudioFileInput) {
    alarmAudioFileInput.addEventListener('change', (e) => {
      const file = e.target.files && e.target.files[0];
      if (!file) {
        pendingAudioDataUrl = '';
        pendingAudioLabel = 'Bawaan';
        if (selectedAudioName) selectedAudioName.textContent = pendingAudioLabel;
        return;
      }
      if (file.size > 350 * 1024) {
        if (selectedAudioName) selectedAudioName.textContent = 'Maksimal ~350 KB untuk sinkron cloud.';
        alarmAudioFileInput.value = '';
        return;
      }
      const reader = new FileReader();
      reader.onload = () => {
        pendingAudioDataUrl = String(reader.result || '');
        pendingAudioLabel = file.name;
        if (selectedAudioName) selectedAudioName.textContent = pendingAudioLabel;
      };
      reader.readAsDataURL(file);
    });
  }

  if (testSoundBtn) testSoundBtn.addEventListener('click', () => triggerAlarmSound(pendingAudioDataUrl));
  if (stopTestSoundBtn) stopTestSoundBtn.addEventListener('click', () => stopAlarmAudio());

  function renderAlarms() {
    if (!alarmList) return;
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

  if (alarmForm) {
    alarmForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const time = alarmTimeInput && alarmTimeInput.value;
      const label = ((alarmLabelInput && alarmLabelInput.value) || '').trim();
      if (!time || !label) return;

      alarms.push({
        id: 'al-' + Date.now(),
        time,
        label,
        audioUrl: pendingAudioDataUrl,
        audioLabel: pendingAudioLabel,
        enabled: true
      });
      if (alarmLabelInput) alarmLabelInput.value = '';
      if (alarmAudioFileInput) alarmAudioFileInput.value = '';
      pendingAudioDataUrl = '';
      pendingAudioLabel = 'Bawaan';
      if (selectedAudioName) selectedAudioName.textContent = pendingAudioLabel;
      renderAlarms();
      refreshDashboard();
      syncToCloud();
    });
  }

  if (alarmList) {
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
  }

  // === FITUR 1: BOOKMARK LINK ===
  function normalizeUrl(raw) {
    const trimmed = String(raw || '').trim();
    if (!trimmed) return '';
    if (/^https?:\/\//i.test(trimmed)) return trimmed;
    return 'https://' + trimmed;
  }

  function renderBookmarks() {
    if (!bookmarkList) return;
    const q = ((bmSearchInput && bmSearchInput.value) || '').trim().toLowerCase();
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

  if (bookmarkForm) {
    bookmarkForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const title = ((bmTitleInput && bmTitleInput.value) || '').trim();
      const url = normalizeUrl(bmUrlInput && bmUrlInput.value);
      const category = (((bmCatInput && bmCatInput.value) || 'Umum')).trim();
      if (!title || !url) return;

      bookmarks.unshift({ id: 'bm-' + Date.now(), title, url, category });
      if (bmTitleInput) bmTitleInput.value = '';
      if (bmUrlInput) bmUrlInput.value = '';
      renderBookmarks();
      syncToCloud();
    });
  }

  if (bmSearchInput) bmSearchInput.addEventListener('input', renderBookmarks);

  if (bookmarkList) {
    bookmarkList.addEventListener('click', (e) => {
      const btn = e.target.closest('button[data-bm-del]');
      if (!btn) return;
      const id = btn.getAttribute('data-bm-del');
      bookmarks = bookmarks.filter((b) => b.id !== id);
      renderBookmarks();
      syncToCloud();
    });
  }

  // === FITUR 2: SUBNETTING CIDR & KONVERTER DATA ===
  function intToIp(num) {
    return [(num >>> 24) & 255, (num >>> 16) & 255, (num >>> 8) & 255, num & 255].join('.');
  }

  function calculateCidr() {
    if (!cidrInput || !cidrResultBox) return;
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
    if (!dataSizeInput || !dataUnitSelect || !dataConvertBox) return;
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

  if (calcCidrBtn) calcCidrBtn.addEventListener('click', calculateCidr);
  if (cidrInput) {
    cidrInput.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') {
        e.preventDefault();
        calculateCidr();
      }
    });
  }
  if (dataSizeInput) dataSizeInput.addEventListener('input', calculateDataUnits);
  if (dataUnitSelect) dataUnitSelect.addEventListener('change', calculateDataUnits);

  // === FITUR 3: QR CODE GENERATOR ===
  if (qrModeSelect && qrTextGroup && qrWifiGroup) {
    qrModeSelect.addEventListener('change', () => {
      const isWifi = qrModeSelect.value === 'wifi';
      qrTextGroup.classList.toggle('hidden', isWifi);
      qrWifiGroup.classList.toggle('hidden', !isWifi);
    });
  }

  function buildQrPayload() {
    if (qrModeSelect && qrModeSelect.value === 'wifi') {
      const ssid = ((qrWifiSsid && qrWifiSsid.value) || '').trim();
      const enc = (qrWifiEnc && qrWifiEnc.value) || 'WPA';
      const pass = (qrWifiPass && qrWifiPass.value) || '';
      if (!ssid) return '';
      return `WIFI:T:${enc};S:${ssid};P:${pass};;`;
    }
    return ((qrTextInput && qrTextInput.value) || '').trim();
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
        hash = (Math.imul(hash ^ ((r * 31) + (c * 17)), 1103515245) + 12345) >>> 0;
        grid[r][c] = (hash >>> 16) & 1;
      }
    }
    return grid;
  }

  function renderQrCanvas() {
    if (!qrCanvas) return;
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

  if (generateQrBtn) generateQrBtn.addEventListener('click', renderQrCanvas);
  if (downloadQrBtn && qrCanvas) {
    downloadQrBtn.addEventListener('click', () => {
      renderQrCanvas();
      const link = document.createElement('a');
      link.download = 'qr-hendri-lanova.png';
      link.href = qrCanvas.toDataURL('image/png');
      link.click();
    });
  }

  // === FITUR 4: COLOR PICKER & PALETTE GENERATOR ===
  function hexToRgb(hex) {
    const clean = String(hex || '').replace('#', '');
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
    if (colorPickerInput) colorPickerInput.value = normHex;
    if (colorHexInput) colorHexInput.value = normHex;
    const hsl = rgbToHsl(rgb.r, rgb.g, rgb.b);
    if (colorCodesBox) {
      colorCodesBox.textContent =
        `HEX: ${normHex.toUpperCase()}\n` +
        `RGB: rgb(${rgb.r}, ${rgb.g}, ${rgb.b})\n` +
        `HSL: hsl(${hsl.h}, ${hsl.s}%, ${hsl.l}%)`;
    }

    if (paletteSwatches) {
      const shifts = [-30, -15, 0, 15, 30];
      paletteSwatches.innerHTML = shifts
        .map((dh) => {
          const cRgb = hslToRgb(hsl.h + dh, hsl.s, hsl.l);
          const cHex = rgbToHex(cRgb.r, cRgb.g, cRgb.b);
          return `<button type="button" class="palette-swatch" style="background:${cHex};" data-copy-hex="${esc(cHex)}">${esc(cHex)}</button>`;
        })
        .join('');
    }
  }

  if (colorPickerInput) {
    colorPickerInput.addEventListener('input', () => updateColorTool(colorPickerInput.value));
  }
  if (colorHexInput) {
    colorHexInput.addEventListener('input', () => {
      const val = colorHexInput.value.trim();
      if (/^#?[0-9a-fA-F]{6}$/.test(val)) {
        updateColorTool(val.startsWith('#') ? val : '#' + val);
      }
    });
  }
  if (paletteSwatches) {
    paletteSwatches.addEventListener('click', (e) => {
      const btn = e.target.closest('button[data-copy-hex]');
      if (!btn) return;
      const hex = btn.getAttribute('data-copy-hex');
      updateColorTool(hex);
      if (navigator.clipboard) {
        navigator.clipboard.writeText(hex).catch(() => {});
      }
      if (paletteNotice) paletteNotice.textContent = `Disalin ke clipboard: ${hex}`;
    });
  }

  // === FITUR 5: DECISION WHEEL ===
  let wheelAngle = 0;
  let wheelSpinning = false;
  const WHEEL_COLORS = ['#c8102e', '#1e293b', '#0f766e', '#b45309', '#4338ca', '#be185d'];

  function renderWheelChips() {
    if (!wheelChips) return;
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
    if (!wheelCanvas) return;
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

  if (wheelAddForm) {
    wheelAddForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const val = ((wheelOptionInput && wheelOptionInput.value) || '').trim();
      if (!val) return;
      wheelItems.push(val);
      if (wheelOptionInput) wheelOptionInput.value = '';
      renderWheelChips();
      drawWheel();
      syncToCloud();
    });
  }

  if (wheelChips) {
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
  }

  if (spinWheelBtn) {
    spinWheelBtn.addEventListener('click', () => {
      if (wheelSpinning || !wheelItems.length) return;
      wheelSpinning = true;
      if (wheelResultText) wheelResultText.textContent = 'Memutar...';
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
          if (wheelResultText) wheelResultText.textContent = `Hasil: ${wheelItems[winIdx]}`;
        }
      }
      requestAnimationFrame(step);
    });
  }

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
    typingRemaining = (typingDurationSelect && Number(typingDurationSelect.value)) || 30;
    typingPrompt = TYPING_PROMPTS[Math.floor(Math.random() * TYPING_PROMPTS.length)];
    if (typingTargetText) typingTargetText.textContent = typingPrompt;
    if (typingInputBox) {
      typingInputBox.value = '';
      typingInputBox.disabled = false;
    }
    if (typingTimeLeft) typingTimeLeft.textContent = `${typingRemaining}s`;
    if (typingWpm) typingWpm.textContent = '0';
    if (typingAccuracy) typingAccuracy.textContent = '100%';
  }

  function computeTypingStats() {
    if (!typingInputBox) return;
    const typed = typingInputBox.value;
    let correct = 0;
    for (let i = 0; i < typed.length; i++) {
      if (typed[i] === typingPrompt[i]) correct++;
    }
    const acc = typed.length ? Math.round((correct / typed.length) * 100) : 100;
    const totalSec = (typingDurationSelect && Number(typingDurationSelect.value)) || 30;
    const elapsedMin = Math.max((totalSec - typingRemaining) / 60, 1 / 60);
    const wpm = Math.round(correct / 5 / elapsedMin);
    if (typingWpm) typingWpm.textContent = String(wpm);
    if (typingAccuracy) typingAccuracy.textContent = `${acc}%`;
  }

  if (typingInputBox) {
    typingInputBox.addEventListener('input', () => {
      if (typingFinished) return;
      if (!typingStarted && typingInputBox.value.length > 0) {
        typingStarted = true;
        typingTimer = setInterval(() => {
          typingRemaining--;
          if (typingTimeLeft) typingTimeLeft.textContent = `${Math.max(0, typingRemaining)}s`;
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
  }

  if (restartTypingBtn) restartTypingBtn.addEventListener('click', setupTypingTest);
  if (typingDurationSelect) typingDurationSelect.addEventListener('change', setupTypingTest);

  // === FITUR 7: CONVERTER FILE LOKAL ===
  if (convertImgBtn) {
    convertImgBtn.addEventListener('click', () => {
      const file = imgConvertFileInput && imgConvertFileInput.files && imgConvertFileInput.files[0];
      if (!file) {
        if (imgConvertInfo) imgConvertInfo.textContent = 'Pilih file foto terlebih dahulu.';
        return;
      }
      const maxW = Math.max(100, Math.min(4000, Number(imgMaxWidthInput && imgMaxWidthInput.value) || 1080));
      const quality = Math.max(0.1, Math.min(1, Number(imgQualityInput && imgQualityInput.value) || 0.75));
      const mime = (imgTargetFormatSelect && imgTargetFormatSelect.value) || 'image/jpeg';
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
              if (!blob || !downloadConvertedImgBtn) return;
              const url = URL.createObjectURL(blob);
              downloadConvertedImgBtn.href = url;
              downloadConvertedImgBtn.download = `converted-${Date.now()}.${ext}`;
              downloadConvertedImgBtn.classList.remove('hidden');
              if (imgConvertInfo) {
                imgConvertInfo.textContent =
                  `Asli: ${formatBytes(file.size)} (${img.width}x${img.height}) → ` +
                  `Hasil: ${formatBytes(blob.size)} (${w}x${h})`;
              }
            },
            mime,
            quality
          );
        };
        img.src = String(reader.result || '');
      };
      reader.readAsDataURL(file);
    });
  }

  function readFileAsDataUrl(file) {
    return new Promise((resolve, reject) => {
      const r = new FileReader();
      r.onload = () => resolve(String(r.result || ''));
      r.onerror = reject;
      r.readAsDataURL(file);
    });
  }

  if (generatePdfBtn) {
    generatePdfBtn.addEventListener('click', async () => {
      const files = Array.from((pdfImagesInput && pdfImagesInput.files) || []);
      const text = ((pdfTextInput && pdfTextInput.value) || '').trim();

      if (!files.length && !text) {
        if (pdfStatusInfo) pdfStatusInfo.textContent = 'Isi teks atau pilih minimal 1 foto untuk dibuat PDF.';
        return;
      }

      if (!window.jspdf || !window.jspdf.jsPDF) {
        if (pdfStatusInfo) pdfStatusInfo.textContent = 'Library jsPDF belum termuat.';
        return;
      }

      if (pdfStatusInfo) pdfStatusInfo.textContent = 'Membuat file PDF...';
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
        if (pdfStatusInfo) pdfStatusInfo.textContent = 'PDF berhasil dibuat dan diunduh.';
      } catch (err) {
        console.error(err);
        if (pdfStatusInfo) pdfStatusInfo.textContent = 'Gagal membuat PDF.';
      }
    });
  }

  // === LIVERPOOL FC HUB (2026/27) + ROLLING MATCHES + AUTO NEWS + FLOATING BALL + POP-OUT ===
  const LFC_PROFILE_DATA = [
    ['Nama Klub', 'Liverpool Football Club', 'Berdiri 3 Juni 1892 dengan moto You\'ll Never Walk Alone.'],
    ['Manajer / Head Coach', 'Andoni Iraola', 'Menjabat sejak Juni 2026 melanjutkan era musim 2026/27.'],
    ['Kapten Tim', 'Virgil van Dijk', 'Bek tengah & pemimpin lini belakang The Reds.'],
    ['Stadion', 'Anfield (Liverpool)', 'Markas kandang Liverpool di kota Liverpool, Inggris.'],
    ['Kepemilikan', 'FSG (62%) & 1892 Holdings (38%)', 'Struktur kepemilikan klub di musim 2026/27.']
  ];

  const LFC_TROPHIES_DATA = [
    ['Liga Inggris (Top Flight)', '20', 'Gelar juara liga tertinggi Inggris.'],
    ['UEFA Champions League', '6', 'Juara Eropa: 1977, 1978, 1981, 1984, 2005, 2019.'],
    ['UEFA Europa League / UEFA Cup', '3', 'Juara 1973, 1976, 2001.'],
    ['FA Cup', '8', 'Piala tertua di Inggris.'],
    ['EFL Cup / League Cup', '10', 'Rekor gelar terbanyak di kompetisi ini.'],
    ['FIFA Club World Cup', '1', 'Juara dunia antarklub edisi 2019.']
  ];

  const UPCOMING_QUEUE_POOL = [
    {
      id: 'm-1',
      kickoffMs: Date.parse('2026-12-20T00:30:00+07:00'),
      date: 'Min, 20 Des 2026 • 00:30 WIB',
      comp: 'Premier League',
      match: 'Liverpool F.C. vs Tottenham Hotspur F.C.',
      short: 'LIV vs TOT',
      scoreOrTime: '00:30 WIB',
      status: 'Akan Datang',
      type: 'upcoming',
      venue: 'Anfield, Liverpool',
      simScore: '2 - 1 (FT)',
      simShort: 'LIV 2-1 TOT',
      simLeague: 'pl'
    },
    {
      id: 'm-2',
      kickoffMs: Date.parse('2026-12-27T00:30:00+07:00'),
      date: 'Min, 27 Des 2026 • 00:30 WIB',
      comp: 'Premier League',
      match: 'Hull City A.F.C. vs Liverpool F.C.',
      short: 'HUL vs LIV',
      scoreOrTime: '00:30 WIB',
      status: 'Akan Datang',
      type: 'upcoming',
      venue: 'MKM Stadium, Kingston upon Hull',
      simScore: '0 - 2 (FT)',
      simShort: 'HUL 0-2 LIV',
      simLeague: 'pl'
    },
    {
      id: 'm-3',
      kickoffMs: Date.parse('2026-12-31T03:15:00+07:00'),
      date: 'Kam, 31 Des 2026 • 03:15 WIB',
      comp: 'Premier League',
      match: 'Aston Villa F.C. vs Liverpool F.C.',
      short: 'AVL vs LIV',
      scoreOrTime: '03:15 WIB',
      status: 'Akan Datang',
      type: 'upcoming',
      venue: 'Villa Park, Birmingham',
      simScore: '1 - 1 (FT)',
      simShort: 'AVL 1-1 LIV',
      simLeague: 'pl'
    },
    {
      id: 'm-4',
      kickoffMs: Date.parse('2027-01-02T22:00:00+07:00'),
      date: 'Sab, 2 Jan 2027 • 22:00 WIB',
      comp: 'Premier League',
      match: 'Liverpool F.C. vs Coventry City F.C.',
      short: 'LIV vs COV',
      scoreOrTime: '22:00 WIB',
      status: 'Akan Datang',
      type: 'upcoming',
      venue: 'Anfield, Liverpool',
      simScore: '3 - 0 (FT)',
      simShort: 'LIV 3-0 COV',
      simLeague: 'pl'
    },
    {
      id: 'm-5',
      kickoffMs: Date.parse('2027-01-06T03:15:00+07:00'),
      date: 'Rab, 6 Jan 2027 • 03:15 WIB',
      comp: 'Premier League',
      match: 'Sunderland A.F.C. vs Liverpool F.C.',
      short: 'SUN vs LIV',
      scoreOrTime: '03:15 WIB',
      status: 'Akan Datang',
      type: 'upcoming',
      venue: 'Stadium of Light, Sunderland',
      simScore: '1 - 2 (FT)',
      simShort: 'SUN 1-2 LIV',
      simLeague: 'pl'
    },
    {
      id: 'm-6',
      kickoffMs: Date.parse('2027-01-16T22:00:00+07:00'),
      date: 'Sab, 16 Jan 2027 • 22:00 WIB',
      comp: 'Premier League',
      match: 'Liverpool F.C. vs Crystal Palace F.C.',
      short: 'LIV vs CRY',
      scoreOrTime: '22:00 WIB',
      status: 'Akan Datang',
      type: 'upcoming',
      venue: 'Anfield, Liverpool',
      simScore: '2 - 0 (FT)',
      simShort: 'LIV 2-0 CRY',
      simLeague: 'pl'
    },
    {
      id: 'm-7',
      kickoffMs: Date.parse('2027-01-20T03:00:00+07:00'),
      date: 'Rab, 20 Jan 2027 • 03:00 WIB',
      comp: 'Liga Champions UEFA',
      match: 'Inter Milan vs Liverpool F.C.',
      short: 'INT vs LIV',
      scoreOrTime: '03:00 WIB',
      status: 'Akan Datang',
      type: 'upcoming',
      venue: 'San Siro, Milan',
      simScore: '1 - 2 (FT)',
      simShort: 'INT 1-2 LIV',
      simLeague: 'ucl'
    },
    {
      id: 'm-8',
      kickoffMs: Date.parse('2027-01-24T23:30:00+07:00'),
      date: 'Min, 24 Jan 2027 • 23:30 WIB',
      comp: 'Premier League',
      match: 'Manchester United F.C. vs Liverpool F.C.',
      short: 'MUN vs LIV',
      scoreOrTime: '23:30 WIB',
      status: 'Akan Datang',
      type: 'upcoming',
      venue: 'Old Trafford, Manchester',
      simScore: '1 - 3 (FT)',
      simShort: 'MUN 1-3 LIV',
      simLeague: 'pl'
    }
  ];

  let activeMatchesList = [
    ...UPCOMING_QUEUE_POOL.slice(0, 3),
    {
      id: 'm-done-1',
      kickoffMs: Date.parse('2026-12-17T03:00:00+07:00'),
      date: 'Kam, 17 Des 2026 • 03:00 WIB',
      comp: 'Piala EFL',
      match: 'Liverpool F.C. vs AFC Bournemouth',
      short: 'LIV 4-2 BOU',
      scoreOrTime: '4 - 2 (FT)',
      status: 'Selesai',
      type: 'done',
      venue: 'Anfield, Liverpool'
    },
    {
      id: 'm-done-2',
      kickoffMs: Date.parse('2026-12-12T22:00:00+07:00'),
      date: 'Sab, 12 Des 2026 • 22:00 WIB',
      comp: 'Premier League',
      match: 'Liverpool F.C. vs Leeds United F.C.',
      short: 'LIV 0-0 LEE',
      scoreOrTime: '0 - 0 (FT)',
      status: 'Selesai',
      type: 'done',
      venue: 'Anfield, Liverpool'
    },
    {
      id: 'm-done-3',
      kickoffMs: Date.parse('2026-12-10T03:00:00+07:00'),
      date: 'Kam, 10 Des 2026 • 03:00 WIB',
      comp: 'Liga Champions UEFA',
      match: 'Liverpool F.C. vs FC Porto',
      short: 'LIV 1-2 POR',
      scoreOrTime: '1 - 2 (FT)',
      status: 'Selesai',
      type: 'done',
      venue: 'Anfield, Liverpool'
    }
  ];

  let queueCursor = 3;

  const INITIAL_PL_TABLE = [
    { pos: 1, team: 'Arsenal F.C.', p: 15, w: 10, d: 4, l: 1, gf: 25, ga: 12, gd: 13, pts: 34 },
    { pos: 2, team: 'Manchester City F.C.', p: 15, w: 8, d: 4, l: 3, gf: 30, ga: 20, gd: 10, pts: 28 },
    { pos: 3, team: 'Brighton & Hove Albion F.C.', p: 15, w: 8, d: 3, l: 4, gf: 28, ga: 11, gd: 17, pts: 27 },
    { pos: 4, team: 'Liverpool F.C.', p: 15, w: 7, d: 5, l: 3, gf: 21, ga: 15, gd: 6, pts: 26, isLfc: true },
    { pos: 5, team: 'Brentford F.C.', p: 15, w: 6, d: 7, l: 2, gf: 28, ga: 13, gd: 15, pts: 25 },
    { pos: 6, team: 'Hull City A.F.C.', p: 15, w: 6, d: 6, l: 3, gf: 21, ga: 14, gd: 7, pts: 24 },
    { pos: 7, team: 'Leeds United F.C.', p: 15, w: 6, d: 6, l: 3, gf: 19, ga: 12, gd: 7, pts: 24 },
    { pos: 8, team: 'Chelsea F.C.', p: 15, w: 7, d: 2, l: 6, gf: 30, ga: 27, gd: 3, pts: 23 }
  ];

  const INITIAL_UCL_TABLE = [
    { pos: 1, team: 'Real Madrid', p: 6, w: 6, d: 0, l: 0, gf: 18, ga: 6, gd: 12, pts: 18 },
    { pos: 2, team: 'Barcelona', p: 6, w: 5, d: 0, l: 1, gf: 21, ga: 7, gd: 14, pts: 15 },
    { pos: 3, team: 'Paris', p: 6, w: 4, d: 2, l: 0, gf: 18, ga: 3, gd: 15, pts: 14 },
    { pos: 4, team: 'Como', p: 6, w: 4, d: 1, l: 1, gf: 16, ga: 2, gd: 14, pts: 13 },
    { pos: 5, team: 'Real Betis', p: 6, w: 4, d: 1, l: 1, gf: 11, ga: 7, gd: 4, pts: 13 },
    { pos: 6, team: 'B. Dortmund', p: 6, w: 4, d: 1, l: 1, gf: 10, ga: 7, gd: 3, pts: 13 },
    { pos: 7, team: 'Liverpool', p: 6, w: 4, d: 0, l: 2, gf: 12, ga: 6, gd: 6, pts: 12, isLfc: true },
    { pos: 8, team: 'Sporting CP', p: 6, w: 3, d: 2, l: 1, gf: 10, ga: 6, gd: 4, pts: 11 }
  ];

  const LFC_SQUAD_2627 = {
    '4-3-3': {
      line1: [
        { no: 29, name: 'Barcola', pos: 'Penyerang Sayap Kiri (LW)' },
        { no: 9, name: 'Isak', pos: 'Penyerang Tengah (CF)' },
        { no: 14, name: 'Chiesa', pos: 'Penyerang Sayap Kanan (RW)' }
      ],
      line2: [
        { no: 10, name: 'Mac Allister', pos: 'Gelandang Tengah (CM)' },
        { no: 38, name: 'Gravenberch', pos: 'Gelandang Bertahan (DM)' },
        { no: 8, name: 'Szoboszlai', pos: 'Gelandang Serang / Tengah' }
      ],
      line3: [
        { no: 6, name: 'Kerkez', pos: 'Bek Kiri (LB)' },
        { no: 4, name: 'Van Dijk (C)', pos: 'Bek Tengah (CB)' },
        { no: 5, name: 'Jacquet', pos: 'Bek Tengah (CB)' },
        { no: 30, name: 'Frimpong', pos: 'Bek Kanan / Wingback (RB/RWB)' }
      ],
      gk: [{ no: 1, name: 'Alisson', pos: 'Penjaga Gawang (GK)', isGk: true }]
    },
    '4-2-3-1': {
      line1: [{ no: 9, name: 'Isak', pos: 'Penyerang Utama (ST)' }],
      line2: [
        { no: 18, name: 'Gakpo', pos: 'Sayap Kiri (LW)' },
        { no: 7, name: 'Wirtz', pos: 'Gelandang Serang (AM)' },
        { no: 14, name: 'Chiesa', pos: 'Sayap Kanan (RW)' }
      ],
      line3: [
        { no: 10, name: 'Mac Allister', pos: 'Gelandang Bertahan / Tengah' },
        { no: 38, name: 'Gravenberch', pos: 'Gelandang Bertahan (DM)' }
      ],
      gk: [{ no: 25, name: 'Mamardashvili', pos: 'Penjaga Gawang (GK)', isGk: true }]
    }
  };

  const AUTO_NEWS_POOL = [
    {
      cat: 'Klub',
      title: 'Pantauan Rutin Anfield & Skuad 2026/27',
      desc: 'Pembaruan otomatis status sesi latihan, kesiapan pemain, dan fokus persiapan laga Liverpool FC berikutnya.'
    },
    {
      cat: 'Pertandingan',
      title: 'Hitung Mundur & Kesiapan Laga Berikutnya',
      desc: 'Jadwal dan status pertandingan Liverpool FC diperbarui otomatis berdasarkan waktu berjalan dan antrean laga.'
    },
    {
      cat: 'Skuad',
      title: 'Rotasi & Kedalaman Skuad The Reds',
      desc: 'Pembaruan info rotasi lini depan, tengah, belakang, dan penjaga gawang Liverpool FC musim 2026/27.'
    }
  ];

  let plSimTable = INITIAL_PL_TABLE.map((x) => ({ ...x }));
  let uclSimTable = INITIAL_UCL_TABLE.map((x) => ({ ...x }));
  let activeSchedFilter = 'all';
  let activeLeagueView = 'both';
  let activeFormation = '4-3-3';
  let activeNewsCat = 'all';
  let compactMode = false;
  let pipWindowRef = null;
  let autoNewsCursor = 0;

  let lfcNewsFeed = [
    {
      id: 'n-1',
      cat: 'Pertandingan',
      time: '17 Des 2026',
      title: 'Liverpool Menang 4-2 atas Bournemouth di Piala EFL',
      desc: 'Liverpool memastikan langkah di Piala EFL setelah menang 4-2 atas AFC Bournemouth di Anfield, sebelum bersiap menjamu Tottenham Hotspur di Premier League.'
    },
    {
      id: 'n-2',
      cat: 'Klub',
      time: 'Des 2026',
      title: 'Era Andoni Iraola & Komposisi Skuad 2026/27',
      desc: 'Di bawah arahan pelatih kepala Andoni Iraola dan kapten Virgil van Dijk, Liverpool menempati posisi ke-4 Premier League serta 7 besar fase liga UCL.'
    },
    {
      id: 'n-3',
      cat: 'Skuad',
      time: 'Des 2026',
      title: 'Kedalaman Skuad Lini Depan & Tengah The Reds',
      desc: 'Opsi penyerang seperti Alexander Isak, Cody Gakpo, Federico Chiesa, dan Bradley Barcola berpadu dengan lini tengah Mac Allister, Gravenberch, Szoboszlai, dan Wirtz.'
    }
  ];

  function enqueueNextUpcomingMatch() {
    if (!UPCOMING_QUEUE_POOL.length) return;
    const template = UPCOMING_QUEUE_POOL[queueCursor % UPCOMING_QUEUE_POOL.length];
    queueCursor += 1;
    const weeksAhead = Math.floor((queueCursor - 1) / UPCOMING_QUEUE_POOL.length);
    const shiftedKickoff = template.kickoffMs ? template.kickoffMs + weeksAhead * 7 * 86400000 : Date.now() + 86400000;
    const d = new Date(shiftedKickoff);
    const labelDate =
      d.toLocaleDateString('id-ID', {
        weekday: 'short',
        day: '2-digit',
        month: 'short',
        year: 'numeric'
      }) +
      ' • ' +
      d.toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit', hour12: false }) +
      ' WIB';

    activeMatchesList.unshift({
      ...template,
      id: `${template.id}-${queueCursor}-${Date.now()}`,
      kickoffMs: shiftedKickoff,
      date: labelDate,
      scoreOrTime: d.toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit', hour12: false }) + ' WIB',
      status: 'Akan Datang',
      type: 'upcoming'
    });
  }

  function pushAutoLfcNews(customItem = null) {
    const stamp = new Date().toLocaleTimeString('id-ID', { hour12: false });
    const item = customItem || (() => {
      const tpl = AUTO_NEWS_POOL[autoNewsCursor % AUTO_NEWS_POOL.length];
      autoNewsCursor += 1;
      return {
        id: 'n-auto-' + Date.now() + '-' + autoNewsCursor,
        cat: tpl.cat,
        time: 'Auto ' + stamp,
        title: tpl.title,
        desc: tpl.desc
      };
    })();

    const isDuplicate = lfcNewsFeed.some((n) => n.title === item.title && n.time === item.time);
    if (isDuplicate) return;

    lfcNewsFeed.unshift(item);
    if (lfcNewsFeed.length > 20) {
      lfcNewsFeed = lfcNewsFeed.slice(0, 20);
    }
    renderLfcNewsTab();
  }

  function completeMatchAndRoll(matchId) {
    const idx = activeMatchesList.findIndex((m) => m.id === matchId && m.type === 'upcoming');
    if (idx === -1) return;

    const target = activeMatchesList[idx];
    target.type = 'done';
    target.status = 'Selesai';
    target.scoreOrTime = target.simScore || '2 - 1 (FT)';
    target.short = target.simShort || 'LIV 2-1 OPP';

    const targetTable = target.simLeague === 'ucl' ? uclSimTable : plSimTable;
    const lfcRow = targetTable.find((r) => r.isLfc);
    if (lfcRow) {
      lfcRow.p += 1;
      lfcRow.w += 1;
      lfcRow.pts += 3;
      lfcRow.gf += 2;
      lfcRow.ga += 1;
      lfcRow.gd = lfcRow.gf - lfcRow.ga;
    }

    pushAutoLfcNews({
      id: 'n-roll-' + Date.now(),
      cat: 'Pertandingan',
      time: 'Baru saja',
      title: `Selesai: ${target.match} (${target.scoreOrTime})`,
      desc: `Pertandingan ${target.comp} di ${target.venue} telah selesai. Jadwal mendatang baru otomatis masuk ke antrean.`
    });

    enqueueNextUpcomingMatch();

    renderLfcScheduleTab();
    renderLfcStandingsTab();
    renderLfcNewsTab();
    updateFloatingBallContent();
    showLfcAlert('Jadwal Ter-update Otomatis', `${target.match} selesai (${target.scoreOrTime}) • Laga mendatang baru aktif.`);
  }

  function refreshRollingMatches() {
    const now = Date.now();
    const durationMs = 2 * 60 * 60 * 1000;
    let changed = false;

    activeMatchesList.forEach((m) => {
      if (m.type === 'upcoming' && m.kickoffMs) {
        if (now >= m.kickoffMs + durationMs) {
          m.type = 'done';
          m.status = 'Selesai';
          m.scoreOrTime = m.simScore || 'Selesai (FT)';
          m.short = m.simShort || m.short;
          changed = true;
        } else if (now >= m.kickoffMs && now < m.kickoffMs + durationMs) {
          m.status = 'LIVE';
          m.scoreOrTime = 'LIVE • 1 - 0';
          m.short = 'LIVE 1-0';
          changed = true;
        }
      }
    });

    const upcomingCount = activeMatchesList.filter((m) => m.type === 'upcoming').length;
    if (upcomingCount < 3) {
      enqueueNextUpcomingMatch();
      changed = true;
    }

    if (changed) {
      renderLfcScheduleTab();
      updateFloatingBallContent();
    }
  }

  function runContinuousLfcSync() {
    refreshRollingMatches();
    pushAutoLfcNews();
    updateFloatingBallContent();
  }

  function getFloatingMatchSummary() {
    const upcoming = activeMatchesList.find((m) => m.type === 'upcoming');
    const latestDone = activeMatchesList.find((m) => m.type === 'done');
    if (upcoming) {
      return {
        title: upcoming.short,
        meta: `${upcoming.scoreOrTime} • ${upcoming.comp}`
      };
    }
    return {
      title: latestDone ? latestDone.short : 'Liverpool FC',
      meta: latestDone ? latestDone.date : '2026/27'
    };
  }

  function updateFloatingBallContent() {
    const info = getFloatingMatchSummary();
    const scoreEl = $('lfcBallScore');
    const metaEl = $('lfcBallMeta');
    if (scoreEl) scoreEl.textContent = info.title;
    if (metaEl) metaEl.textContent = info.meta;

    if (pipWindowRef && !pipWindowRef.closed) {
      const pipBody = pipWindowRef.document.getElementById('pipScoreContent');
      if (pipBody) {
        pipBody.innerHTML = `
          <div style="font-size:11px;font-weight:800;color:#fca5a5;">LIVERPOOL FC LIVE</div>
          <div style="font-size:18px;font-weight:800;margin:4px 0;">${esc(info.title)}</div>
          <div style="font-size:12px;color:#cbd5e1;">${esc(info.meta)}</div>
        `;
      }
    }
  }

  const floatingBall = $('lfcFloatingBall');
  if (floatingBall) {
    let draggingBall = false;
    let ballStartX = 0;
    let ballStartY = 0;
    let ballOrigLeft = 0;
    let ballOrigTop = 0;

    floatingBall.addEventListener('pointerdown', (e) => {
      if (e.target.closest('button')) return;
      draggingBall = true;
      floatingBall.setPointerCapture(e.pointerId);
      const rect = floatingBall.getBoundingClientRect();
      floatingBall.style.left = rect.left + 'px';
      floatingBall.style.top = rect.top + 'px';
      floatingBall.style.right = 'auto';
      floatingBall.style.bottom = 'auto';
      ballStartX = e.clientX;
      ballStartY = e.clientY;
      ballOrigLeft = rect.left;
      ballOrigTop = rect.top;
    });

    floatingBall.addEventListener('pointermove', (e) => {
      if (!draggingBall || !floatingBall.hasPointerCapture(e.pointerId)) return;
      const maxX = window.innerWidth - floatingBall.offsetWidth - 8;
      const maxY = window.innerHeight - floatingBall.offsetHeight - 8;
      const nx = Math.max(8, Math.min(maxX, ballOrigLeft + (e.clientX - ballStartX)));
      const ny = Math.max(8, Math.min(maxY, ballOrigTop + (e.clientY - ballStartY)));
      floatingBall.style.left = nx + 'px';
      floatingBall.style.top = ny + 'px';
    });

    floatingBall.addEventListener('pointerup', (e) => {
      if (floatingBall.hasPointerCapture(e.pointerId)) {
        floatingBall.releasePointerCapture(e.pointerId);
      }
      draggingBall = false;
    });
  }

  const ballToggleBtn = $('lfcBallToggleDetailBtn');
  if (ballToggleBtn && floatingBall) {
    ballToggleBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      floatingBall.classList.toggle('compact');
    });
  }

  const popoutBtn = $('lfcPopoutBtn');
  if (popoutBtn) {
    popoutBtn.addEventListener('click', async (e) => {
      e.stopPropagation();
      const info = getFloatingMatchSummary();
      if ('documentPictureInPicture' in window && window.documentPictureInPicture) {
        try {
          const w = await window.documentPictureInPicture.requestWindow({ width: 250, height: 120 });
          pipWindowRef = w;
          w.document.body.style.cssText =
            'margin:0;background:#12151c;color:#fff;font-family:system-ui,sans-serif;display:flex;align-items:center;justify-content:center;height:100vh;text-align:center;border-top:4px solid #c8102e;';
          w.document.body.innerHTML = `
            <div id="pipScoreContent">
              <div style="font-size:11px;font-weight:800;color:#fca5a5;">LIVERPOOL FC LIVE</div>
              <div style="font-size:18px;font-weight:800;margin:4px 0;">${esc(info.title)}</div>
              <div style="font-size:12px;color:#cbd5e1;">${esc(info.meta)}</div>
            </div>
          `;
          return;
        } catch (_err) {}
      }
      if (floatingBall) floatingBall.classList.toggle('compact');
    });
  }

  function renderLfcProfileTab() {
    const q = (($('lfcProfileSearch') && $('lfcProfileSearch').value) || '').trim().toLowerCase();
    const profRows = LFC_PROFILE_DATA.filter(([k, v, n]) => !q || `${k} ${v} ${n}`.toLowerCase().includes(q));
    const tropRows = LFC_TROPHIES_DATA.filter(([c, n, desc]) => !q || `${c} ${n} ${desc}`.toLowerCase().includes(q));

    const profBody = $('lfcProfileTableBody');
    if (profBody) {
      profBody.innerHTML = profRows
        .map(
          ([k, v, note]) =>
            `<tr class="lfc-clickable-row" data-highlight="${esc(k + ': ' + v + ' — ' + note)}"><td><strong>${esc(k)}</strong></td><td>${esc(v)}</td></tr>`
        )
        .join('');
    }

    const tropBody = $('lfcTrophiesTableBody');
    if (tropBody) {
      tropBody.innerHTML = tropRows
        .map(
          ([comp, count, desc]) =>
            `<tr class="lfc-clickable-row" data-highlight="${esc(comp + ' (' + count + ' trofi) — ' + desc)}"><td><strong>${esc(comp)}</strong></td><td><strong>${esc(count)}</strong></td><td>${esc(desc)}</td></tr>`
        )
        .join('');
    }

    document.querySelectorAll('#lfc-tab-profile table').forEach((tbl) => {
      tbl.style.fontSize = compactMode ? '12px' : '13px';
    });
  }

  function renderLfcScheduleTab() {
    const q = (($('lfcScheduleSearch') && $('lfcScheduleSearch').value) || '').trim().toLowerCase();
    const rows = activeMatchesList.filter((m) => {
      if (activeSchedFilter !== 'all' && m.type !== activeSchedFilter) return false;
      if (q && !`${m.match} ${m.comp} ${m.venue} ${m.date}`.toLowerCase().includes(q)) return false;
      return true;
    });

    const body = $('lfcScheduleTableBody');
    if (!body) return;
    body.innerHTML = rows
      .map(
        (m) => `
          <tr class="lfc-clickable-row" data-match-info="${esc(m.match + ' | ' + m.comp + ' | ' + m.venue + ' (' + m.date + ')')}">
            <td>${esc(m.date)}</td>
            <td>${esc(m.comp)}</td>
            <td><strong>${esc(m.match)}</strong></td>
            <td><strong>${esc(m.scoreOrTime)}</strong></td>
            <td>
              <span class="lfc-status-pill">${esc(m.status)}</span>
              ${m.type === 'upcoming' ? `<button type="button" class="lfc-sim-btn" style="margin-left:6px;" data-finish-match="${esc(m.id)}">Selesai</button>` : ''}
            </td>
          </tr>
        `
      )
      .join('');
  }

  function renderStandingsTable(tbodyId, rowsData, leagueKey) {
    const body = $(tbodyId);
    if (!body) return;
    const q = (($('lfcStandingsSearch') && $('lfcStandingsSearch').value) || '').trim().toLowerCase();
    const sorted = [...rowsData]
      .sort((a, b) => b.pts - a.pts || b.gd - a.gd || b.gf - a.gf)
      .filter((r) => !q || r.team.toLowerCase().includes(q));

    body.innerHTML = sorted
      .map(
        (r, idx) => `
          <tr class="${r.isLfc ? 'lfc-highlight-row' : ''}">
            <td>${idx + 1}</td>
            <td>${esc(r.team)}</td>
            <td>${r.p}</td>
            <td>${r.w}</td>
            <td>${r.d}</td>
            <td>${r.l}</td>
            <td>${r.gf}</td>
            <td>${r.ga}</td>
            <td>${r.gd > 0 ? '+' + r.gd : r.gd}</td>
            <td><strong>${r.pts}</strong></td>
            <td>
              <button type="button" class="lfc-sim-btn" data-sim-league="${leagueKey}" data-sim-team="${esc(r.team)}" data-sim-pts="3">+3</button>
              <button type="button" class="lfc-sim-btn" data-sim-league="${leagueKey}" data-sim-team="${esc(r.team)}" data-sim-pts="1">+1</button>
            </td>
          </tr>
        `
      )
      .join('');
  }

  function renderLfcStandingsTab() {
    const plBlock = $('lfcPlBlock');
    const uclBlock = $('lfcUclBlock');
    if (plBlock) plBlock.classList.toggle('hidden', activeLeagueView === 'ucl');
    if (uclBlock) uclBlock.classList.toggle('hidden', activeLeagueView === 'pl');

    renderStandingsTable('lfcPlStandingsBody', plSimTable, 'pl');
    renderStandingsTable('lfcUclStandingsBody', uclSimTable, 'ucl');
  }

  function renderLfcPitch() {
    const f = LFC_SQUAD_2627[activeFormation] || LFC_SQUAD_2627['4-3-3'];
    const mapRow = (id, list) => {
      const el = $(id);
      if (!el) return;
      el.innerHTML = list
        .map(
          (p) => `
            <button type="button" class="pitch-player" data-p-no="${p.no}" data-p-name="${esc(p.name)}" data-p-pos="${esc(p.pos)}">
              <span class="player-jersey ${p.isGk ? 'is-gk' : ''}">${p.no}</span>
              <span class="player-name-tag">${esc(p.name)}</span>
            </button>
          `
        )
        .join('');
    };
    mapRow('pitchRowLine1', f.line1);
    mapRow('pitchRowLine2', f.line2);
    mapRow('pitchRowLine3', f.line3);
    mapRow('pitchRowGk', f.gk);
  }

  function renderLfcNewsTab() {
    const listEl = $('lfcNewsList');
    if (!listEl) return;
    const filtered = lfcNewsFeed.filter((n) => activeNewsCat === 'all' || n.cat === activeNewsCat);
    listEl.innerHTML = filtered
      .map(
        (n) => `
          <article class="item-box">
            <div class="item-head">
              <div>
                <h4 class="item-title">${esc(n.title)}</h4>
                <div class="item-meta">[${esc(n.cat)}] • ${esc(n.time)}</div>
              </div>
            </div>
            <p class="item-body">${esc(n.desc)}</p>
          </article>
        `
      )
      .join('');
    const badge = $('badgeLfc');
    if (badge) badge.textContent = String(lfcNewsFeed.length);
  }

  function renderLfcHub() {
    renderLfcProfileTab();
    renderLfcScheduleTab();
    renderLfcStandingsTab();
    renderLfcPitch();
    renderLfcNewsTab();
    updateFloatingBallContent();
  }

  document.querySelectorAll('.sub-nav-pill').forEach((btn) => {
    btn.addEventListener('click', () => {
      const target = btn.getAttribute('data-lfc-tab');
      document.querySelectorAll('.sub-nav-pill').forEach((b) => b.classList.toggle('active', b === btn));
      document.querySelectorAll('.lfc-subpanel').forEach((p) => p.classList.toggle('active', p.id === 'lfc-tab-' + target));
    });
  });

  if ($('lfcProfileSearch')) $('lfcProfileSearch').addEventListener('input', renderLfcProfileTab);
  if ($('lfcCompactTableBtn')) {
    $('lfcCompactTableBtn').addEventListener('click', () => {
      compactMode = !compactMode;
      renderLfcProfileTab();
    });
  }
  if ($('lfc-tab-profile')) {
    $('lfc-tab-profile').addEventListener('click', (e) => {
      const tr = e.target.closest('tr[data-highlight]');
      if (!tr) return;
      const box = $('lfcHighlightBox');
      if (box) box.textContent = tr.getAttribute('data-highlight');
    });
  }

  document.querySelectorAll('.lfc-sched-filter').forEach((btn) => {
    btn.addEventListener('click', () => {
      activeSchedFilter = btn.getAttribute('data-sched-filter');
      document.querySelectorAll('.lfc-sched-filter').forEach((b) => {
        b.classList.toggle('btn-primary', b === btn);
        b.classList.toggle('btn-outline', b !== btn);
      });
      renderLfcScheduleTab();
    });
  });
  if ($('lfcScheduleSearch')) $('lfcScheduleSearch').addEventListener('input', renderLfcScheduleTab);
  if ($('lfcScheduleTableBody')) {
    $('lfcScheduleTableBody').addEventListener('click', (e) => {
      const finishBtn = e.target.closest('button[data-finish-match]');
      if (finishBtn) {
        e.stopPropagation();
        completeMatchAndRoll(finishBtn.getAttribute('data-finish-match'));
        return;
      }
      const tr = e.target.closest('tr[data-match-info]');
      if (!tr) return;
      const box = $('lfcMatchDetailBox');
      if (box) box.textContent = tr.getAttribute('data-match-info');
    });
  }

  document.querySelectorAll('.lfc-league-filter').forEach((btn) => {
    btn.addEventListener('click', () => {
      activeLeagueView = btn.getAttribute('data-league-view');
      document.querySelectorAll('.lfc-league-filter').forEach((b) => {
        b.classList.toggle('btn-primary', b === btn);
        b.classList.toggle('btn-outline', b !== btn);
      });
      renderLfcStandingsTab();
    });
  });
  if ($('lfcStandingsSearch')) $('lfcStandingsSearch').addEventListener('input', renderLfcStandingsTab);
  if ($('lfcResetStandingsBtn')) {
    $('lfcResetStandingsBtn').addEventListener('click', () => {
      plSimTable = INITIAL_PL_TABLE.map((x) => ({ ...x }));
      uclSimTable = INITIAL_UCL_TABLE.map((x) => ({ ...x }));
      renderLfcStandingsTab();
    });
  }
  if ($('page-lfc')) {
    $('page-lfc').addEventListener('click', (e) => {
      const simBtn = e.target.closest('button[data-sim-league]');
      if (!simBtn) return;
      const lg = simBtn.getAttribute('data-sim-league');
      const tm = simBtn.getAttribute('data-sim-team');
      const addPts = Number(simBtn.getAttribute('data-sim-pts')) || 0;
      const arr = lg === 'ucl' ? uclSimTable : plSimTable;
      const row = arr.find((item) => item.team === tm);
      if (row) {
        row.p += 1;
        row.pts += addPts;
        if (addPts === 3) row.w += 1;
        if (addPts === 1) row.d += 1;
        renderLfcStandingsTab();
      }
    });
  }

  document.querySelectorAll('.lfc-form-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      activeFormation = btn.getAttribute('data-formation');
      document.querySelectorAll('.lfc-form-btn').forEach((b) => {
        b.classList.toggle('btn-primary', b === btn);
        b.classList.toggle('btn-outline', b !== btn);
      });
      renderLfcPitch();
    });
  });

  if ($('lfcPitchBoard')) {
    $('lfcPitchBoard').addEventListener('click', (e) => {
      const pBtn = e.target.closest('button[data-p-name]');
      if (!pBtn) return;
      const detail = $('pitchPlayerDetail');
      if (detail) {
        detail.textContent = `#${pBtn.getAttribute('data-p-no')} — ${pBtn.getAttribute('data-p-name')}\nPosisi: ${pBtn.getAttribute('data-p-pos')} • Formasi ${activeFormation}`;
      }
    });
  }

  document.querySelectorAll('.lfc-news-filter').forEach((btn) => {
    btn.addEventListener('click', () => {
      activeNewsCat = btn.getAttribute('data-news-cat');
      document.querySelectorAll('.lfc-news-filter').forEach((b) => {
        b.classList.toggle('btn-primary', b === btn);
        b.classList.toggle('btn-outline', b !== btn);
      });
      renderLfcNewsTab();
    });
  });

  function showLfcAlert(title, body) {
    const banner = $('lfcNotifBanner');
    const tEl = $('lfcNotifTitle');
    const bEl = $('lfcNotifText');
    if (banner && tEl && bEl) {
      tEl.textContent = title;
      bEl.textContent = ' • ' + body;
      banner.classList.remove('hidden');
    }
    if ('Notification' in window && Notification.permission === 'granted') {
      try {
        new Notification(title, { body });
      } catch (_e) {}
    }
  }

  if ($('lfcNotifPermBtn')) {
    $('lfcNotifPermBtn').addEventListener('click', async () => {
      if (!('Notification' in window)) return;
      const perm = await Notification.requestPermission();
      const btn = $('lfcNotifPermBtn');
      if (btn) btn.textContent = perm === 'granted' ? 'Notif Aktif' : 'Aktifkan Notif';
      if (perm === 'granted') {
        showLfcAlert('Notifikasi Liverpool FC Aktif', 'Info & update Liverpool FC siap ditampilkan.');
      }
    });
  }

  if ($('lfcCheckUpdateBtn')) {
    $('lfcCheckUpdateBtn').addEventListener('click', () => {
      refreshRollingMatches();
      const upcoming = activeMatchesList.find((m) => m.type === 'upcoming');
      const stamp = new Date().toLocaleTimeString('id-ID', { hour12: false });
      const item = {
        id: 'n-' + Date.now(),
        cat: 'Pertandingan',
        time: 'Cek ' + stamp,
        title: 'Update Jadwal & Klasemen Liverpool FC',
        desc: upcoming
          ? `Laga berikutnya: ${upcoming.match} (${upcoming.date}, ${upcoming.comp}).`
          : 'Semua jadwal terbaru telah disinkronkan.'
      };
      pushAutoLfcNews(item);
      updateFloatingBallContent();
      showLfcAlert(item.title, item.desc);
    });
  }

  if ($('dismissLfcNotifBtn')) {
    $('dismissLfcNotifBtn').addEventListener('click', () => {
      if ($('lfcNotifBanner')) $('lfcNotifBanner').classList.add('hidden');
    });
  }

  function refreshDashboard() {
    if ($('badgeDaily')) $('badgeDaily').textContent = String(DEFAULT_PRAYERS.length + healthTargets.length);
    if ($('badgeNotes')) $('badgeNotes').textContent = String(notes.length + mirrorPhotos.length);
    if ($('badgeAlarm')) $('badgeAlarm').textContent = String(alarms.filter((a) => a.enabled).length);

    const chk = getTodayCheckin();
    const pDone = DEFAULT_PRAYERS.filter((p) => Boolean(chk.prayers && chk.prayers[p])).length;
    const hDone = healthTargets.filter((h) => Boolean(chk.healthDone && chk.healthDone[h.id])).length;

    const grid = $('dashboardStatsGrid');
    if (!grid) return;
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
      exitCropMode(true);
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
      updateColorTool((colorHexInput && colorHexInput.value) || '#c8102e');
      renderWheelChips();
      drawWheel();
    } else if (currentPage === 'lfc') {
      renderLfcHub();
    }
    refreshDashboard();
  }

  document.querySelectorAll('.nav-pill').forEach((btn) => {
    btn.addEventListener('click', () => setPage(btn.getAttribute('data-page')));
  });

  if ($('dashboardStatsGrid')) {
    $('dashboardStatsGrid').addEventListener('click', (e) => {
      const card = e.target.closest('button[data-jump]');
      if (card) setPage(card.getAttribute('data-jump'));
    });
  }

  if (themeToggleBtn) {
    themeToggleBtn.addEventListener('click', () => {
      themeMode = document.body.classList.contains('dark-mode') ? 'light' : 'dark';
      document.body.classList.toggle('dark-mode', themeMode === 'dark');
      themeToggleBtn.textContent = themeMode === 'dark' ? 'Mode Terang' : 'Mode Gelap';
      syncToCloud();
    });
  }

  function renderAll() {
    renderCalendar();
    renderDailyCheckin();
    renderNotes();
    renderMirrorGallery();
    renderAlarms();
    renderBookmarks();
    renderWheelChips();
    drawWheel();
    renderLfcHub();
    refreshDashboard();
  }

  if (alarmTimeInput) alarmTimeInput.value = nowHm();
  applyCenterPhotoSrc(centerPhoto);
  calculateCidr();
  calculateDataUnits();
  renderQrCanvas();
  updateColorTool('#c8102e');
  setupTypingTest();
  runContinuousLfcSync();
  renderLfcHub();
  setInterval(runContinuousLfcSync, 30000);
})();
