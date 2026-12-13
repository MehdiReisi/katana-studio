(function (root, factory) {
  const api = factory();
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  if (root) root.KatanaPortfolioProtection = api;
})(typeof globalThis !== "undefined" ? globalThis : this, function () {
  "use strict";
  const MAX_SOURCE_BYTES = 25 * 1024 * 1024;
  const SUPPORTED_TYPES = new Set(["image/jpeg", "image/png", "image/webp"]);

  function validateSourceFile(file) {
    if (!file || !SUPPORTED_TYPES.has(file.type)) {
      throw new Error("For protected portfolio uploads, choose a static JPG, PNG or WEBP image.");
    }
    if (!Number.isFinite(file.size) || file.size <= 0 || file.size > MAX_SOURCE_BYTES) {
      throw new Error("Each original image must be larger than 0 bytes and no more than 25 MB.");
    }
    return true;
  }

  function watermarkLabel(identifier) {
    const suffix = String(identifier || "PORTFOLIO PREVIEW").replace(/[^a-zA-Z0-9-]/g, "").slice(0, 12);
    return "KATANA STUDIO · " + (suffix || "PORTFOLIO PREVIEW");
  }

  function createPreviewIdentifier() {
    try {
      if (typeof crypto !== "undefined" && typeof crypto.randomUUID === "function") return crypto.randomUUID().slice(0, 8).toUpperCase();
    } catch (_) {}
    return Math.random().toString(36).slice(2, 10).toUpperCase();
  }

  async function createWatermarkedBlob(file, label) {
    validateSourceFile(file);
    if (typeof createImageBitmap !== "function" || typeof document === "undefined") {
      throw new Error("This browser cannot prepare a protected preview. Please use an updated browser.");
    }
    const bitmap = await createImageBitmap(file);
    try {
      const scale = Math.min(1, 2400 / Math.max(bitmap.width, bitmap.height));
      const canvas = document.createElement("canvas");
      canvas.width = Math.max(1, Math.round(bitmap.width * scale));
      canvas.height = Math.max(1, Math.round(bitmap.height * scale));
      const ctx = canvas.getContext("2d", { alpha: false });
      if (!ctx) throw new Error("Could not prepare the protected preview image.");
      ctx.fillStyle = "#111";
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      ctx.drawImage(bitmap, 0, 0, canvas.width, canvas.height);
      const mark = String(label || "KATANA STUDIO").slice(0, 64);
      const fontSize = Math.max(18, Math.round(canvas.width / 34));
      ctx.save();
      ctx.translate(canvas.width / 2, canvas.height / 2);
      ctx.rotate(-Math.PI / 6);
      ctx.font = "800 " + fontSize + "px Arial, sans-serif";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.lineWidth = Math.max(2, fontSize / 12);
      ctx.strokeStyle = "rgba(0,0,0,.32)";
      ctx.fillStyle = "rgba(255,255,255,.30)";
      const stepX = Math.max(300, fontSize * 11);
      const stepY = Math.max(150, fontSize * 5);
      for (let y = -canvas.width; y <= canvas.width; y += stepY) {
        for (let x = -canvas.width; x <= canvas.width; x += stepX) {
          ctx.strokeText(mark, x, y);
          ctx.fillText(mark, x, y);
        }
      }
      ctx.restore();
      const blob = await new Promise((resolve, reject) => canvas.toBlob(result => result ? resolve(result) : reject(new Error("Could not encode the protected preview.")), "image/webp", 0.86));
      return blob;
    } finally {
      if (typeof bitmap.close === "function") bitmap.close();
    }
  }

  function installOverlay(options) {
    if (typeof document === "undefined" || typeof MutationObserver === "undefined") return { setEnabled() {}, disconnect() {} };
    const settings = options || {};
    const identifier = settings.identifier || createPreviewIdentifier();
    let enabled = settings.enabled !== false;
    const selector = ".project-image, .project-detail-gallery img, .project-detail-related-item img";
    const wrap = image => {
      if (!(image instanceof Element) || image.dataset.katanaProtectedWrapped === "1") return;
      image.dataset.katanaProtectedWrapped = "1";
      const parent = image.parentElement;
      if (!parent) return;
      const shell = document.createElement("span");
      shell.className = "katana-protected-image-wrap";
      shell.dataset.watermark = watermarkLabel(identifier);
      parent.insertBefore(shell, image);
      shell.appendChild(image);
    };
    const scan = node => {
      if (!(node instanceof Element || node instanceof Document)) return;
      if (node instanceof Element && node.matches(selector)) wrap(node);
      node.querySelectorAll?.(selector).forEach(wrap);
    };
    scan(document);
    const observer = new MutationObserver(records => records.forEach(record => record.addedNodes.forEach(scan)));
    observer.observe(document.documentElement, { childList: true, subtree: true });
    const setEnabled = value => {
      enabled = !!value;
      document.documentElement.classList.toggle("katana-protection-overlay", enabled);
    };
    setEnabled(enabled);
    const protectActions = event => {
      if (event.target?.closest?.(".katana-protected-image-wrap")) event.preventDefault();
    };
    document.addEventListener("contextmenu", protectActions);
    document.addEventListener("dragstart", protectActions);
    return {
      identifier,
      setEnabled,
      disconnect() {
        observer.disconnect();
        document.removeEventListener("contextmenu", protectActions);
        document.removeEventListener("dragstart", protectActions);
        document.documentElement.classList.remove("katana-protection-overlay");
      }
    };
  }

  return { MAX_SOURCE_BYTES, validateSourceFile, watermarkLabel, createPreviewIdentifier, createWatermarkedBlob, installOverlay };
});
