const elements = {
  fileInput: document.getElementById('fileInput'),
  dropZone: document.getElementById('dropZone'),
  dropOverlay: document.getElementById('dropOverlay'),
  columnsRange: document.getElementById('columnsRange'),
  columnsValue: document.getElementById('columnsValue'),
  contrastRange: document.getElementById('contrastRange'),
  contrastValue: document.getElementById('contrastValue'),
  saturationRange: document.getElementById('saturationRange'),
  saturationValue: document.getElementById('saturationValue'),
  invertCheck: document.getElementById('invertCheck'),
  customChars: document.getElementById('customChars'),
  brightnessRamp: document.getElementById('brightnessRamp'),
  characterPresets: document.getElementById('characterPresets'),
  asciiCanvas: document.getElementById('asciiCanvas'),
  sourceCanvas: document.getElementById('sourceCanvas'),
  thumbCanvas: document.getElementById('thumbCanvas'),
  previewMeta: document.getElementById('previewMeta'),
  fileName: document.getElementById('fileName'),
  fileDetails: document.getElementById('fileDetails'),
  exportButton: document.getElementById('exportButton'),
  exportDialog: document.getElementById('exportDialog'),
  exportFormat: document.getElementById('exportFormat'),
  exportDescription: document.getElementById('exportDescription'),
  exportPreview: document.getElementById('exportPreview'),
  exportSize: document.getElementById('exportSize'),
  paletteRange: document.getElementById('paletteRange'),
  paletteValue: document.getElementById('paletteValue'),
  tmpSizeRange: document.getElementById('tmpSizeRange'),
  tmpSizeValue: document.getElementById('tmpSizeValue'),
  hintDuration: document.getElementById('hintDuration'),
  copyExportButton: document.getElementById('copyExportButton'),
  downloadExportButton: document.getElementById('downloadExportButton'),
  copyButton: document.getElementById('copyButton'),
  downloadTextButton: document.getElementById('downloadTextButton'),
  themeButton: document.getElementById('themeButton'),
  toast: document.getElementById('toast'),
};

const state = {
  image: null,
  fileName: 'color-study',
  text: '',
  cells: [],
  rows: 0,
  columns: 0,
  exportPayload: null,
  dragDepth: 0,
};

const sampleCanvas = document.createElement('canvas');
const sampleContext = sampleCanvas.getContext('2d', { willReadFrequently: true });
const asciiContext = elements.asciiCanvas.getContext('2d');
const sourceContext = elements.sourceCanvas.getContext('2d');
const thumbContext = elements.thumbCanvas.getContext('2d');

function clamp(value, min = 0, max = 255) {
  return Math.min(max, Math.max(min, value));
}

function adjustColor(red, green, blue, contrast, saturation) {
  const contrastFactor = contrast / 100;
  let r = (red - 128) * contrastFactor + 128;
  let g = (green - 128) * contrastFactor + 128;
  let b = (blue - 128) * contrastFactor + 128;
  const luminance = 0.2126 * r + 0.7152 * g + 0.0722 * b;
  const saturationFactor = saturation / 100;
  r = luminance + (r - luminance) * saturationFactor;
  g = luminance + (g - luminance) * saturationFactor;
  b = luminance + (b - luminance) * saturationFactor;
  return [clamp(r), clamp(g), clamp(b)];
}

function createSampleImage() {
  const canvas = document.createElement('canvas');
  canvas.width = 1100;
  canvas.height = 720;
  const context = canvas.getContext('2d');

  context.fillStyle = '#171c1d';
  context.fillRect(0, 0, canvas.width, canvas.height);

  const shapes = [
    ['#ec5636', 120, 45, 370, 290],
    ['#e5b64d', 530, 60, 390, 220],
    ['#337f77', 720, 340, 300, 280],
    ['#b84d78', 180, 390, 350, 240],
  ];
  shapes.forEach(([color, x, y, w, h]) => {
    context.fillStyle = color;
    context.beginPath();
    context.ellipse(x + w / 2, y + h / 2, w / 2, h / 2, -.25, 0, Math.PI * 2);
    context.fill();
  });

  context.globalCompositeOperation = 'screen';
  context.fillStyle = '#6b83d4';
  context.fillRect(410, 210, 350, 350);
  context.globalCompositeOperation = 'source-over';
  context.strokeStyle = 'rgba(255,255,255,.38)';
  context.lineWidth = 3;
  for (let i = -100; i < 1200; i += 38) {
    context.beginPath();
    context.moveTo(i, 720);
    context.lineTo(i + 360, 0);
    context.stroke();
  }
  context.fillStyle = '#f1ebdc';
  context.font = '600 126px Manrope, sans-serif';
  context.fillText('TYPE', 340, 435);

  const image = new Image();
  image.onload = () => {
    state.image = image;
    renderAll();
  };
  image.src = canvas.toDataURL('image/png');
}

function renderAll() {
  if (!state.image) return;
  renderSource();
  renderThumbnail();
  renderAscii();
}

function renderSource() {
  const maxSize = 1600;
  const scale = Math.min(1, maxSize / Math.max(state.image.naturalWidth, state.image.naturalHeight));
  elements.sourceCanvas.width = Math.round(state.image.naturalWidth * scale);
  elements.sourceCanvas.height = Math.round(state.image.naturalHeight * scale);
  sourceContext.clearRect(0, 0, elements.sourceCanvas.width, elements.sourceCanvas.height);
  sourceContext.drawImage(state.image, 0, 0, elements.sourceCanvas.width, elements.sourceCanvas.height);
}

function renderThumbnail() {
  const width = 84;
  const height = 62;
  elements.thumbCanvas.width = width;
  elements.thumbCanvas.height = height;
  const scale = Math.max(width / state.image.naturalWidth, height / state.image.naturalHeight);
  const drawWidth = state.image.naturalWidth * scale;
  const drawHeight = state.image.naturalHeight * scale;
  thumbContext.clearRect(0, 0, width, height);
  thumbContext.drawImage(state.image, (width - drawWidth) / 2, (height - drawHeight) / 2, drawWidth, drawHeight);
}

function renderAscii() {
  const columns = Number(elements.columnsRange.value);
  const chars = elements.customChars.value || '@%#*+=-:. ';
  const charAspect = 0.54;
  const rows = Math.max(1, Math.min(300, Math.round(columns * (state.image.naturalHeight / state.image.naturalWidth) * charAspect)));
  const cellWidth = 10;
  const cellHeight = 18;
  const contrast = Number(elements.contrastRange.value);
  const saturation = Number(elements.saturationRange.value);

  sampleCanvas.width = columns;
  sampleCanvas.height = rows;
  sampleContext.clearRect(0, 0, columns, rows);
  sampleContext.drawImage(state.image, 0, 0, columns, rows);
  const pixels = sampleContext.getImageData(0, 0, columns, rows).data;

  elements.asciiCanvas.width = columns * cellWidth;
  elements.asciiCanvas.height = rows * cellHeight;
  asciiContext.fillStyle = '#0b0d0a';
  asciiContext.fillRect(0, 0, elements.asciiCanvas.width, elements.asciiCanvas.height);
  asciiContext.font = `500 ${cellHeight}px "DM Mono", monospace`;
  asciiContext.textBaseline = 'top';
  asciiContext.textAlign = 'center';

  const textRows = [];
  const cellRows = [];
  for (let y = 0; y < rows; y += 1) {
    let textRow = '';
    const cellRow = [];
    for (let x = 0; x < columns; x += 1) {
      const index = (y * columns + x) * 4;
      const alpha = pixels[index + 3] / 255;
      const [r, g, b] = adjustColor(pixels[index], pixels[index + 1], pixels[index + 2], contrast, saturation);
      const luminance = ((0.2126 * r + 0.7152 * g + 0.0722 * b) / 255) * alpha;
      let charIndex = Math.round(luminance * (chars.length - 1));
      if (elements.invertCheck.checked) charIndex = chars.length - 1 - charIndex;
      const character = chars[clamp(charIndex, 0, chars.length - 1)] || ' ';
      textRow += character;
      cellRow.push({ character, r: Math.round(r), g: Math.round(g), b: Math.round(b) });
      if (character !== ' ') {
        asciiContext.fillStyle = `rgb(${Math.round(r)}, ${Math.round(g)}, ${Math.round(b)})`;
        asciiContext.fillText(character, x * cellWidth + cellWidth / 2, y * cellHeight);
      }
    }
    textRows.push(textRow);
    cellRows.push(cellRow);
  }

  state.text = textRows.join('\n');
  state.cells = cellRows;
  state.rows = rows;
  state.columns = columns;
  elements.columnsValue.value = `${columns} columns`;
  elements.previewMeta.textContent = `${columns} × ${rows} · COLOR`;
  elements.contrastValue.value = `${contrast}%`;
  elements.saturationValue.value = `${saturation}%`;
  elements.brightnessRamp.textContent = Array.from(chars).map((character) => character === ' ' ? '·' : character).join(' ');
}

function loadFile(file) {
  if (!file || !file.type.startsWith('image/')) {
    showToast('Choose a valid image file');
    return;
  }
  const reader = new FileReader();
  reader.onload = () => {
    const image = new Image();
    image.onload = () => {
      state.image = image;
      state.fileName = file.name.replace(/\.[^/.]+$/, '') || 'chromatype';
      elements.fileName.textContent = file.name.toUpperCase();
      elements.fileDetails.textContent = `${image.naturalWidth} × ${image.naturalHeight} PX · READY`;
      renderAll();
    };
    image.onerror = () => showToast('That image could not be opened');
    image.src = reader.result;
  };
  reader.readAsDataURL(file);
}

function setView(view) {
  const showText = view === 'text';
  elements.asciiCanvas.classList.toggle('hidden', !showText);
  elements.sourceCanvas.classList.toggle('hidden', showText);
  document.querySelectorAll('.view-button').forEach((button) => {
    const active = button.dataset.view === view;
    button.classList.toggle('active', active);
    button.setAttribute('aria-pressed', String(active));
  });
}

function showToast(message) {
  elements.toast.textContent = message;
  elements.toast.classList.add('show');
  clearTimeout(showToast.timer);
  showToast.timer = setTimeout(() => elements.toast.classList.remove('show'), 1800);
}

function downloadBlob(blob, fileName) {
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement('a');
  anchor.href = url;
  anchor.download = fileName;
  anchor.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

async function copyToClipboard(text) {
  try {
    await navigator.clipboard.writeText(text);
  } catch {
    const textarea = document.createElement('textarea');
    textarea.value = text;
    document.body.appendChild(textarea);
    textarea.select();
    document.execCommand('copy');
    textarea.remove();
  }
}

function escapeTmp(character) {
  return character
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;');
}

function componentToHex(value) {
  return clamp(Math.round(value)).toString(16).padStart(2, '0').toUpperCase();
}

function quantizeComponent(value, steps) {
  return Math.round(Math.round((value / 255) * (steps - 1)) * (255 / (steps - 1)));
}

function buildTmpMarkup() {
  const steps = Number(elements.paletteRange.value);
  const size = Number(elements.tmpSizeRange.value);
  const markupRows = state.cells.map((row) => {
    const runs = [];
    let runColor = '';
    let runText = '';

    row.forEach((cell) => {
      const r = quantizeComponent(cell.r, steps);
      const g = quantizeComponent(cell.g, steps);
      const b = quantizeComponent(cell.b, steps);
      const color = `${componentToHex(r)}${componentToHex(g)}${componentToHex(b)}`;
      const character = escapeTmp(cell.character);
      if (color !== runColor && runText) {
        runs.push(`<color=#${runColor}>${runText}</color>`);
        runText = '';
      }
      runColor = color;
      runText += character;
    });

    if (runText) runs.push(`<color=#${runColor}>${runText}</color>`);
    return runs.join('');
  });

  return `<align=center><size=${size}%><line-height=55%><mspace=0.55em>\n${markupRows.join('\n')}\n</mspace></line-height></size></align>`;
}

function buildHintCode(framework) {
  const markup = buildTmpMarkup().replaceAll('"', '""');
  const duration = clamp(Number(elements.hintDuration.value) || 8, 1, 120);
  const method = framework === 'labapi' ? 'SendHint' : 'ShowHint';
  const namespace = framework === 'labapi' ? 'LabAPI Player wrapper' : 'EXILED Player wrapper';
  return `// ${namespace}\nvar chromatypeArt = @"${markup}";\nplayer.${method}(chromatypeArt, ${duration}f);`;
}

function updateExportPreview() {
  const format = elements.exportFormat.value;
  const steps = Number(elements.paletteRange.value);
  elements.paletteValue.value = `${steps ** 3} colors`;
  elements.tmpSizeValue.value = `${elements.tmpSizeRange.value}%`;
  document.querySelectorAll('.color-field, .size-field').forEach((field) => field.classList.toggle('hidden', !['tmp', 'labapi', 'exiled'].includes(format)));
  document.querySelector('.duration-field').classList.toggle('hidden', !['labapi', 'exiled'].includes(format));

  const descriptions = {
    png: 'A lossless image of the colored character canvas.',
    text: 'Plain monochrome characters with line breaks, ready for terminals and text files.',
    tmp: 'Color-quantized TextMeshPro rich text with fixed-width and line-height tags.',
    labapi: 'A ready-to-paste C# snippet using the official LabAPI Player.SendHint method.',
    exiled: 'A ready-to-paste C# snippet using EXILED Player.ShowHint.',
  };

  const payloads = {
    text: { content: state.text, extension: 'txt', mime: 'text/plain;charset=utf-8', label: 'PLAIN TEXT' },
    tmp: { content: buildTmpMarkup(), extension: 'tmp.txt', mime: 'text/plain;charset=utf-8', label: 'TMP RICH TEXT' },
    labapi: { content: buildHintCode('labapi'), extension: 'labapi.cs', mime: 'text/plain;charset=utf-8', label: 'LABAPI C#' },
    exiled: { content: buildHintCode('exiled'), extension: 'exiled.cs', mime: 'text/plain;charset=utf-8', label: 'EXILED C#' },
  };

  elements.exportDescription.textContent = descriptions[format];
  if (format === 'png') {
    state.exportPayload = { isPng: true, extension: 'png', label: 'PNG' };
    elements.exportPreview.value = `Colored character canvas\n${elements.asciiCanvas.width} × ${elements.asciiCanvas.height} px\n${state.columns} columns × ${state.rows} rows`;
    elements.exportSize.textContent = 'PNG · CURRENT CANVAS';
    elements.copyExportButton.disabled = true;
  } else {
    state.exportPayload = payloads[format];
    elements.exportPreview.value = state.exportPayload.content;
    const bytes = new Blob([state.exportPayload.content]).size;
    elements.exportSize.textContent = `${state.exportPayload.label} · ${(bytes / 1024).toFixed(1)} KB`;
    elements.copyExportButton.disabled = false;
  }
}

function handleDragEnter(event) {
  event.preventDefault();
  state.dragDepth += 1;
  elements.dropZone.classList.add('dragging');
  elements.dropOverlay.classList.add('visible');
}

function handleDragLeave(event) {
  event.preventDefault();
  state.dragDepth = Math.max(0, state.dragDepth - 1);
  if (state.dragDepth === 0) {
    elements.dropZone.classList.remove('dragging');
    elements.dropOverlay.classList.remove('visible');
  }
}

function handleDrop(event) {
  event.preventDefault();
  state.dragDepth = 0;
  elements.dropZone.classList.remove('dragging');
  elements.dropOverlay.classList.remove('visible');
  loadFile(event.dataTransfer.files[0]);
}

elements.fileInput.addEventListener('change', (event) => loadFile(event.target.files[0]));
document.addEventListener('dragenter', handleDragEnter);
document.addEventListener('dragover', (event) => event.preventDefault());
document.addEventListener('dragleave', handleDragLeave);
document.addEventListener('drop', handleDrop);

elements.columnsRange.addEventListener('input', renderAscii);
elements.contrastRange.addEventListener('input', renderAscii);
elements.saturationRange.addEventListener('input', renderAscii);
elements.invertCheck.addEventListener('change', renderAscii);
elements.customChars.addEventListener('input', () => {
  document.querySelectorAll('.segment').forEach((button) => {
    const active = button.dataset.chars === elements.customChars.value;
    button.classList.toggle('active', active);
    button.setAttribute('aria-pressed', String(active));
  });
  renderAscii();
});

elements.characterPresets.addEventListener('click', (event) => {
  const button = event.target.closest('.segment');
  if (!button) return;
  elements.customChars.value = button.dataset.chars;
  document.querySelectorAll('.segment').forEach((item) => {
    const active = item === button;
    item.classList.toggle('active', active);
    item.setAttribute('aria-pressed', String(active));
  });
  renderAscii();
});

document.querySelectorAll('.view-button').forEach((button) => {
  button.addEventListener('click', () => setView(button.dataset.view));
});

elements.exportButton.addEventListener('click', () => {
  updateExportPreview();
  elements.exportDialog.showModal();
});

elements.exportFormat.addEventListener('change', updateExportPreview);
elements.paletteRange.addEventListener('input', updateExportPreview);
elements.tmpSizeRange.addEventListener('input', updateExportPreview);
elements.hintDuration.addEventListener('input', updateExportPreview);

elements.copyExportButton.addEventListener('click', async () => {
  if (!state.exportPayload || state.exportPayload.isPng) return;
  await copyToClipboard(state.exportPayload.content);
  showToast(`${state.exportPayload.label} copied`);
});

elements.downloadExportButton.addEventListener('click', () => {
  const payload = state.exportPayload;
  if (!payload) return;
  if (payload.isPng) {
    elements.asciiCanvas.toBlob((blob) => {
      if (blob) downloadBlob(blob, `${state.fileName}-chromatype.png`);
    }, 'image/png');
  } else {
    downloadBlob(new Blob([payload.content], { type: payload.mime }), `${state.fileName}-chromatype.${payload.extension}`);
  }
  showToast(`${payload.label} exported`);
});

elements.downloadTextButton.addEventListener('click', () => {
  downloadBlob(new Blob([state.text], { type: 'text/plain;charset=utf-8' }), `${state.fileName}-chromatype.txt`);
  showToast('Text file downloaded');
});

elements.copyButton.addEventListener('click', async () => {
  await copyToClipboard(state.text);
  showToast('Copied to clipboard');
});

elements.themeButton.addEventListener('click', () => {
  const root = document.documentElement;
  root.dataset.theme = root.dataset.theme === 'dark' ? 'light' : 'dark';
});

window.addEventListener('paste', (event) => {
  const file = Array.from(event.clipboardData?.files || []).find((item) => item.type.startsWith('image/'));
  if (file) {
    loadFile(file);
    showToast('Pasted image loaded');
  }
});

createSampleImage();
