/* ========================================
   Colorfly Studio - Palette Generator
   Application Logic
   ======================================== */

(function () {
  'use strict';

  const PALETTE_SIZE = 5;
  const FEEDBACK_DURATION = 2500;

  const paletteEl = document.getElementById('palette');
  const generateBtn = document.getElementById('generate-btn');
  const copyPaletteBtn = document.getElementById('copy-palette-btn');
  const feedbackEl = document.getElementById('feedback');

  let feedbackTimeout = null;
  let currentPalette = [];

  // ── Color Generation ──────────────────────────────────────────

  function randomHex() {
    const value = Math.floor(Math.random() * 0xffffff);
    return '#' + value.toString(16).padStart(6, '0').toUpperCase();
  }

  function generatePalette() {
    const palette = [];
    for (let i = 0; i < PALETTE_SIZE; i++) {
      palette.push(randomHex());
    }
    return palette;
  }

  // ── Contrast Calculation ──────────────────────────────────────

  function hexToRgb(hex) {
    const r = parseInt(hex.slice(1, 3), 16);
    const g = parseInt(hex.slice(3, 5), 16);
    const b = parseInt(hex.slice(5, 7), 16);
    return { r, g, b };
  }

  function relativeLuminance({ r, g, b }) {
    const [rs, gs, bs] = [r, g, b].map((c) => {
      const sRGB = c / 255;
      return sRGB <= 0.03928 ? sRGB / 12.92 : Math.pow((sRGB + 0.055) / 1.055, 2.4);
    });
    return 0.2126 * rs + 0.7152 * gs + 0.0722 * bs;
  }

  function contrastRatio(hex1, hex2) {
    const l1 = relativeLuminance(hexToRgb(hex1));
    const l2 = relativeLuminance(hexToRgb(hex2));
    const lighter = Math.max(l1, l2);
    const darker = Math.min(l1, l2);
    return (lighter + 0.05) / (darker + 0.05);
  }

  function bestTextColor(bgHex) {
    const whiteRatio = contrastRatio(bgHex, '#FFFFFF');
    const blackRatio = contrastRatio(bgHex, '#000000');
    return whiteRatio >= blackRatio ? '#FFFFFF' : '#000000';
  }

  // ── Feedback ──────────────────────────────────────────────────

  function showFeedback(message) {
    if (feedbackTimeout) {
      clearTimeout(feedbackTimeout);
    }
    feedbackEl.textContent = message;
    feedbackEl.classList.add('visible');
    feedbackTimeout = setTimeout(() => {
      feedbackEl.classList.remove('visible');
      feedbackTimeout = null;
    }, FEEDBACK_DURATION);
  }

  // ── Clipboard ─────────────────────────────────────────────────

  function clipboardSupported() {
    return navigator.clipboard && typeof navigator.clipboard.writeText === 'function';
  }

  async function copyToClipboard(text) {
    if (clipboardSupported()) {
      await navigator.clipboard.writeText(text);
      return true;
    }

    // Fallback: temporary textarea
    try {
      const textarea = document.createElement('textarea');
      textarea.value = text;
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      const success = document.execCommand('copy');
      document.body.removeChild(textarea);
      return success;
    } catch {
      return false;
    }
  }

  // ── Render Palette ────────────────────────────────────────────

  function createColorCard(hex, index) {
    const card = document.createElement('button');
    card.type = 'button';
    card.className = 'color-card';
    card.style.backgroundColor = hex;
    card.style.animationDelay = (index * 60) + 'ms';
    card.setAttribute('aria-label', 'Color ' + hex + '. Pulsa para copiar al portapapeles.');

    const label = document.createElement('span');
    label.className = 'color-card__label';
    label.style.color = bestTextColor(hex);
    label.textContent = hex;

    const srText = document.createElement('span');
    srText.className = 'color-card__sr-text';
    srText.textContent = 'Pulsa Enter o espacio para copiar ' + hex;

    card.appendChild(srText);
    card.appendChild(label);

    card.addEventListener('click', async () => {
      const ok = await copyToClipboard(hex);
      if (ok) {
        showFeedback('✓ ' + hex + ' copiado al portapapeles');
      } else {
        showFeedback('No se pudo copiar. Copia manualmente: ' + hex);
      }
    });

    return card;
  }

  function renderPalette(palette) {
    paletteEl.innerHTML = '';
    palette.forEach((hex, i) => {
      paletteEl.appendChild(createColorCard(hex, i));
    });
  }

  // ── Actions ───────────────────────────────────────────────────

  function handleGenerate() {
    currentPalette = generatePalette();
    renderPalette(currentPalette);
  }

  async function handleCopyPalette() {
    const text = currentPalette.join('\n');
    const ok = await copyToClipboard(text);
    if (ok) {
      showFeedback('✓ Paleta copiada al portapapeles');
    } else {
      showFeedback('No se pudo copiar la paleta.');
    }
  }

  // ── Init ──────────────────────────────────────────────────────

  generateBtn.addEventListener('click', handleGenerate);
  copyPaletteBtn.addEventListener('click', handleCopyPalette);

  // Generate first palette on load
  handleGenerate();
})();
