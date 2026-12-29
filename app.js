(function initQrGenerator() {
  const inputEl = document.getElementById("qrInputText");
  const sizeEl = document.getElementById("qrSizeSelect");
  const eccEl = document.getElementById("qrEccSelect");
  const btnGen = document.getElementById("btnGenerateQr");
  const btnDl = document.getElementById("btnDownloadQr");
  const boxEl = document.getElementById("qrCanvasBox");
  const msgEl = document.getElementById("qrStatusMsg");

  if (!inputEl || !btnGen || !btnDl || !boxEl || !msgEl) return;

  function setMsg(text, type = "") {
    msgEl.textContent = text;
    msgEl.className = "qr-note" + (type ? " " + type : "");
  }

  function buildQr() {
    const text = inputEl.value.trim();
    if (!text) {
      boxEl.innerHTML = "";
      btnDl.disabled = true;
      setMsg("Isi teks atau URL terlebih dahulu.", "err");
      inputEl.focus();
      return;
    }

    if (typeof QRCode === "undefined") {
      setMsg("Library QRCode gagal dimuat. Periksa koneksi internet.", "err");
      return;
    }

    const size = Number(sizeEl.value || 256);
    const eccMap = {
      L: QRCode.CorrectLevel.L,
      M: QRCode.CorrectLevel.M,
      Q: QRCode.CorrectLevel.Q,
      H: QRCode.CorrectLevel.H
    };
    const level = eccMap[eccEl.value] ?? QRCode.CorrectLevel.H;

    boxEl.innerHTML = "";

    new QRCode(boxEl, {
      text,
      width: size,
      height: size,
      colorDark: "#000000",
      colorLight: "#ffffff",
      correctLevel: level
    });

    btnDl.disabled = false;
    setMsg(`QR valid (${size}×${size} px, ECC ${eccEl.value}) — siap di-scan.`, "ok");
  }

  function downloadQrPng() {
    const srcCanvas = boxEl.querySelector("canvas");
    const srcImg = boxEl.querySelector("img");
    const source = srcCanvas || srcImg;
    if (!source) return;

    const w = srcCanvas ? srcCanvas.width : srcImg.naturalWidth || 256;
    const h = srcCanvas ? srcCanvas.height : srcImg.naturalHeight || 256;
    const pad = Math.round(w * 0.1); // Quiet zone 10% di semua sisi

    const out = document.createElement("canvas");
    out.width = w + pad * 2;
    out.height = h + pad * 2;
    const ctx = out.getContext("2d");

    ctx.fillStyle = "#ffffff";
    ctx.fillRect(0, 0, out.width, out.height);
    ctx.drawImage(source, pad, pad, w, h);

    const a = document.createElement("a");
    a.href = out.toDataURL("image/png");
    a.download = "qr-hendri-lanova.png";
    a.click();
    setMsg("PNG berhasil diunduh lengkap dengan margin putih.", "ok");
  }

  btnGen.addEventListener("click", buildQr);
  btnDl.addEventListener("click", downloadQrPng);

  sizeEl.addEventListener("change", () => {
    if (inputEl.value.trim()) buildQr();
  });

  eccEl.addEventListener("change", () => {
    if (inputEl.value.trim()) buildQr();
  });

  inputEl.addEventListener("keydown", (e) => {
    if (e.key === "Enter") {
      e.preventDefault();
      buildQr();
    }
  });
})();
