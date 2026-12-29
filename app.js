(() => {
  const PIN_KEY = "hl_pin_v1";
  const NOTES_KEY = "hl_notes_v1";
  const ALARMS_KEY = "hl_alarms_v1";
  const CHECKINS_KEY = "hl_checkins_v1";
  const FOCUS_KEY = "hl_focus_v1";
  const FB_KEY = "hl_fb_cfg_v1";

  const $ = (s) => document.querySelector(s);
  const toast = (msg) => {
    const el = $("#toast");
    if (!el) return;
    el.textContent = msg;
    el.classList.add("show");
    setTimeout(() => el.classList.remove("show"), 1800);
  };

  window.fallbackBox = (label) => {
    const div = document.createElement("div");
    div.style.cssText = "height:130px;display:grid;place-items:center;background:#e2e8f0;font-weight:700;";
    div.textContent = label;
    return div;
  };

  // Lock Screen
  $("#lockForm")?.addEventListener("submit", (e) => {
    e.preventDefault();
    const savedPin = localStorage.getItem(PIN_KEY) || "1402";
    const input = $("#lockPin").value.trim();
    if (input === savedPin) {
      document.body.classList.remove("locked");
      $("#lockError").textContent = "";
      $("#lockPin").value = "";
    } else {
      $("#lockError").textContent = "PIN salah.";
    }
  });
  $("#lockBtn")?.addEventListener("click", () => document.body.classList.add("locked"));

  // Tabs
  document.querySelectorAll(".nav-tab").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".nav-tab").forEach((b) => b.classList.remove("active"));
      document.querySelectorAll(".view").forEach((v) => v.classList.remove("active"));
      btn.classList.add("active");
      $(`#view-${btn.dataset.tab}`)?.classList.add("active");
    });
  });

  // Profile modal
  $("#openProfileBtn")?.addEventListener("click", () => $("#profileModal")?.classList.add("open"));
  $("#closeProfileBtn")?.addEventListener("click", () => $("#profileModal")?.classList.remove("open"));
  $("#floatingScore")?.addEventListener("click", () => {
    document.querySelector('.nav-tab[data-tab="beranda"]')?.click();
  });

  // Clock
  const updateClock = () => {
    const now = new Date().toLocaleTimeString("id-ID", { timeZone: "Asia/Jakarta", hour12: false });
    if ($("#heroClock")) $("#heroClock").textContent = `${now} WIB`;
  };
  updateClock();
  setInterval(updateClock, 1000);

  // Harian check-in
  let checkins = JSON.parse(localStorage.getItem(CHECKINS_KEY) || "[]");
  const todayKey = () => new Date().toISOString().slice(0, 10);
  const renderCalendar = () => {
    const grid = $("#calendarGrid");
    if (!grid) return;
    grid.innerHTML = "";
    for (let i = 6; i >= 0; i--) {
      const d = new Date(Date.now() - i * 86400000);
      const key = d.toISOString().slice(0, 10);
      const el = document.createElement("div");
      el.className = "cal-day" + (checkins.includes(key) ? " done" : "");
      el.textContent = d.getDate();
      grid.appendChild(el);
    }
    if ($("#streakBadge")) $("#streakBadge").textContent = `Streak: ${checkins.length} hari`;
  };
  $("#checkinTodayBtn")?.addEventListener("click", () => {
    const k = todayKey();
    if (!checkins.includes(k)) {
      checkins.push(k);
      localStorage.setItem(CHECKINS_KEY, JSON.stringify(checkins));
      renderCalendar();
      toast("Check-in tersimpan");
    }
  });
  $("#saveFocusBtn")?.addEventListener("click", () => {
    const v = $("#dailyFocusInput").value.trim();
    localStorage.setItem(FOCUS_KEY, v);
    if ($("#dailyFocusPreview")) $("#dailyFocusPreview").textContent = v ? `Fokus: ${v}` : "";
    toast("Fokus disimpan");
  });
  if ($("#dailyFocusPreview")) {
    const f = localStorage.getItem(FOCUS_KEY) || "";
    if (f) $("#dailyFocusPreview").textContent = `Fokus: ${f}`;
  }
  renderCalendar();

  // Catatan
  let notes = JSON.parse(localStorage.getItem(NOTES_KEY) || "[]");
  const renderNotes = () => {
    const box = $("#noteList");
    if (!box) return;
    box.innerHTML = notes.map((n, i) => `
      <div class="match-box">
        <div class="card-head"><strong>${n.title}</strong><button type="button" class="btn-ghost" data-del="${i}">Hapus</button></div>
        <p class="muted">${n.body}</p>
        ${n.img ? `<img src="${n.img}" alt="" style="max-width:180px;border-radius:8px;margin-top:6px;">` : ""}
      </div>`).join("");
    box.querySelectorAll("[data-del]").forEach((b) => {
      b.onclick = () => {
        notes.splice(Number(b.dataset.del), 1);
        localStorage.setItem(NOTES_KEY, JSON.stringify(notes));
        renderNotes();
      };
    });
  };
  $("#noteForm")?.addEventListener("submit", (e) => {
    e.preventDefault();
    const title = $("#noteTitle").value.trim();
    const body = $("#noteBody").value.trim();
    const file = $("#noteUpload").files?.[0];
    const pushNote = (img = "") => {
      notes.unshift({ title, body, img });
      localStorage.setItem(NOTES_KEY, JSON.stringify(notes));
      renderNotes();
      e.target.reset();
      toast("Catatan disimpan");
    };
    if (file) {
      const r = new FileReader();
      r.onload = () => pushNote(r.result);
      r.readAsDataURL(file);
    } else {
      pushNote("");
    }
  });
  renderNotes();

  // Alarm
  let alarms = JSON.parse(localStorage.getItem(ALARMS_KEY) || "[]");
  const renderAlarms = () => {
    const box = $("#alarmList");
    if (!box) return;
    box.innerHTML = alarms.map((a, i) => `
      <div class="match-box card-head">
        <span><strong>${a.time}</strong> · ${a.label || "Alarm"} (${a.sound})</span>
        <button type="button" class="btn-ghost" data-adel="${i}">Hapus</button>
      </div>`).join("");
    box.querySelectorAll("[data-adel]").forEach((b) => {
      b.onclick = () => {
        alarms.splice(Number(b.dataset.adel), 1);
        localStorage.setItem(ALARMS_KEY, JSON.stringify(alarms));
        renderAlarms();
      };
    });
  };
  $("#alarmForm")?.addEventListener("submit", (e) => {
    e.preventDefault();
    alarms.push({ time: $("#alarmTime").value, label: $("#alarmLabel").value.trim(), sound: $("#alarmSound").value });
    localStorage.setItem(ALARMS_KEY, JSON.stringify(alarms));
    renderAlarms();
    e.target.reset();
    toast("Alarm ditambahkan");
  });
  renderAlarms();

  // Firebase config holder
  if ($("#firebaseConfigInput")) $("#firebaseConfigInput").value = localStorage.getItem(FB_KEY) || "";
  $("#saveFirebaseBtn")?.addEventListener("click", () => {
    localStorage.setItem(FB_KEY, $("#firebaseConfigInput").value.trim());
    if ($("#syncStatus")) $("#syncStatus").textContent = "Config Firebase tersimpan";
    toast("Config disimpan");
  });
  $("#clearFirebaseBtn")?.addEventListener("click", () => {
    localStorage.removeItem(FB_KEY);
    if ($("#firebaseConfigInput")) $("#firebaseConfigInput").value = "";
    if ($("#syncStatus")) $("#syncStatus").textContent = "Lokal (siap Firebase)";
    toast("Config direset");
  });

  // QR Generator (ISO-18004 + Quiet Zone + PNG export)
  const qrInput = $("#qrInputText");
  const qrSize = $("#qrSizeSelect");
  const qrEcc = $("#qrEccSelect");
  const qrBox = $("#qrCanvasBox");
  const qrMsg = $("#qrStatusMsg");
  const btnGen = $("#btnGenerateQr");
  const btnDl = $("#btnDownloadQr");

  const setQrMsg = (txt, cls = "") => {
    if (!qrMsg) return;
    qrMsg.textContent = txt;
    qrMsg.className = "qr-note" + (cls ? ` ${cls}` : "");
  };

  const buildQr = () => {
    const text = qrInput?.value.trim() || "";
    if (!text) {
      if (qrBox) qrBox.innerHTML = "";
      if (btnDl) btnDl.disabled = true;
      setQrMsg("Isi teks atau URL terlebih dahulu.", "err");
      return;
    }
    if (typeof QRCode === "undefined") {
      setQrMsg("Library QRCode gagal dimuat. Cek koneksi internet.", "err");
      return;
    }
    const size = Number(qrSize?.value || 256);
    const eccMap = { M: QRCode.CorrectLevel.M, Q: QRCode.CorrectLevel.Q, H: QRCode.CorrectLevel.H };
    qrBox.innerHTML = "";
    new QRCode(qrBox, {
      text,
      width: size,
      height: size,
      colorDark: "#000000",
      colorLight: "#ffffff",
      correctLevel: eccMap[qrEcc?.value] ?? QRCode.CorrectLevel.H
    });
    if (btnDl) btnDl.disabled = false;
    setQrMsg(`QR valid (${size}×${size} px) — siap di-scan.`, "ok");
  };

  btnGen?.addEventListener("click", buildQr);
  qrInput?.addEventListener("keydown", (e) => {
    if (e.key === "Enter") { e.preventDefault(); buildQr(); }
  });
  btnDl?.addEventListener("click", () => {
    const src = qrBox?.querySelector("canvas") || qrBox?.querySelector("img");
    if (!src) return;
    const w = src.width || src.naturalWidth || 256;
    const h = src.height || src.naturalHeight || 256;
    const pad = Math.round(w * 0.1);
    const out = document.createElement("canvas");
    out.width = w + pad * 2;
    out.height = h + pad * 2;
    const ctx = out.getContext("2d");
    ctx.fillStyle = "#ffffff";
    ctx.fillRect(0, 0, out.width, out.height);
    ctx.drawImage(src, pad, pad, w, h);
    const a = document.createElement("a");
    a.href = out.toDataURL("image/png");
    a.download = "qr-hendri-lanova.png";
    a.click();
    setQrMsg("PNG berhasil diunduh dengan quiet zone putih.", "ok");
  });
})();
