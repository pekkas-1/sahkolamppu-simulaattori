const DEFAULT_THRESHOLDS = {
  low: 5.0,
  high: 15.0
};

const STORAGE_KEY = 'porssisahko_bulb_thresholds_v1';

const COLOR_PALETTE = {
  cheap: {
    key: 'green',
    hex: '#22C55E',
    rgb: [34, 197, 94],
    glow: 'rgba(34, 197, 94, 0.55)',
    label: 'Halpa sähkö – hyvä hetki lämmittää/ladata'
  },
  moderate: {
    key: 'yellow',
    hex: '#EAB308',
    rgb: [234, 179, 8],
    glow: 'rgba(234, 179, 8, 0.55)',
    label: 'Kohtuullinen hinta – normaali kulutus'
  },
  expensive: {
    key: 'red',
    hex: '#EF4444',
    rgb: [239, 68, 68],
    glow: 'rgba(239, 68, 68, 0.6)',
    label: 'Kallis sähkö – vältä suurta kulutusta'
  }
};

/**
 * Muuntaa sähkön hinnan ja hintarajat lampun väri- ja tilatiedoiksi.
 * @param {number} price - Sähkön hinta (snt/kWh)
 * @param {number} lowThreshold - Alempi raja (alle tämän = vihreä)
 * @param {number} highThreshold - Ylempi raja (yli tämän = punainen)
 * @returns {{ key: string, hex: string, rgb: number[], rgbText: string, glow: string, label: string }}
 */
function getBulbState(price, lowThreshold = DEFAULT_THRESHOLDS.low, highThreshold = DEFAULT_THRESHOLDS.high) {
  let state;

  if (price < lowThreshold) {
    state = COLOR_PALETTE.cheap;
  } else if (price > highThreshold) {
    state = COLOR_PALETTE.expensive;
  } else {
    state = COLOR_PALETTE.moderate;
  }

  return {
    key: state.key,
    hex: state.hex,
    rgb: state.rgb,
    rgbText: `RGB(${state.rgb[0]}, ${state.rgb[1]}, ${state.rgb[2]})`,
    glow: state.glow,
    label: state.label
  };
}

function loadThresholds() {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return { ...DEFAULT_THRESHOLDS };
    const parsed = JSON.parse(raw);
    const low = Number(parsed.low);
    const high = Number(parsed.high);
    if (Number.isFinite(low) && Number.isFinite(high)) {
      return { low, high };
    }
  } catch (_err) {
    // Jos localStorage ei ole käytettävissä, käytetään oletuksia
  }
  return { ...DEFAULT_THRESHOLDS };
}

function saveThresholds(low, high) {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify({ low, high }));
  } catch (_err) {
    // Ohitetaan tallennusvirhe hiljaisesti
  }
}

function initApp() {
  const priceSlider = document.getElementById('price-slider');
  const priceInput = document.getElementById('price-input');
  const lowInput = document.getElementById('low-threshold');
  const highInput = document.getElementById('high-threshold');
  const statusText = document.getElementById('status-text');
  const hexCode = document.getElementById('hex-code');
  const rgbCode = document.getElementById('rgb-code');
  const warningText = document.getElementById('threshold-warning');

  const saved = loadThresholds();
  lowInput.value = saved.low.toFixed(1);
  highInput.value = saved.high.toFixed(1);

  function render() {
    const price = Number(priceInput.value);
    const low = Number(lowInput.value);
    const high = Number(highInput.value);

    warningText.hidden = low <= high;

    const state = getBulbState(price, low, high);
    document.documentElement.style.setProperty('--bulb-color', state.hex);
    document.documentElement.style.setProperty('--bulb-glow', state.glow);

    statusText.textContent = state.label;
    hexCode.textContent = state.hex;
    rgbCode.textContent = state.rgbText;
  }

  priceSlider.addEventListener('input', () => {
    priceInput.value = priceSlider.value;
    render();
  });

  priceInput.addEventListener('input', () => {
    const val = Number(priceInput.value);
    if (Number.isFinite(val)) {
      const clamped = Math.min(50, Math.max(-5, val));
      priceSlider.value = String(clamped);
      render();
    }
  });

  function onThresholdChange() {
    const low = Number(lowInput.value);
    const high = Number(highInput.value);
    if (Number.isFinite(low) && Number.isFinite(high)) {
      saveThresholds(low, high);
      render();
    }
  }

  lowInput.addEventListener('input', onThresholdChange);
  highInput.addEventListener('input', onThresholdChange);

  render();
}

if (typeof document !== 'undefined') {
  document.addEventListener('DOMContentLoaded', initApp);
}

if (typeof module !== 'undefined' && module.exports) {
  module.exports = { getBulbState, DEFAULT_THRESHOLDS };
}
