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
  modeNote: document.getElementById('modeNote'),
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
  languageButton: document.getElementById('languageButton'),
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
  isSample: true,
  mode: 'ascii',
  language: localStorage.getItem('chromatype-language') || (navigator.language.toLowerCase().startsWith('zh') ? 'zh-CN' : 'en'),
  dragDepth: 0,
};

const translations = {
  en: {
    documentTitle: 'Chromatype — Image to colored text',
    brandHome: 'Chromatype home',
    topbarNote: 'Image → colored character study',
    themeLabel: 'Toggle color theme',
    languageLabel: 'Switch to Simplified Chinese',
    export: 'Export',
    conversionControls: 'Conversion controls',
    sourceSection: '01 / SOURCE',
    heroTitle: 'Turn pixels<br />into type.',
    introCopy: 'Drop in an image. Each sample becomes a character, colored from the original pixel.',
    dropTitle: 'Drop an image here',
    dropCaption: 'or click to browse · JPG, PNG, WEBP',
    densitySection: '02 / DENSITY',
    columns: '{count} columns',
    coarse: 'COARSE',
    fine: 'FINE',
    charactersSection: '03 / CHARACTERS',
    characterSet: 'Character set',
    classic: 'Classic',
    blocks: 'Blocks',
    binary: 'Binary',
    tofu: 'Tofu',
    customRamp: 'Custom ramp',
    darkToLight: 'dark → light',
    tofuExactNote: 'Tofu uses nearest-neighbor scaling and one exact-color square per sampled pixel.',
    brightnessRampLabel: 'Character brightness ramp',
    dark: 'DARK',
    light: 'LIGHT',
    tuningSection: '04 / TUNING',
    contrast: 'Contrast',
    saturation: 'Saturation',
    invertWeight: 'Invert character weight',
    artPreview: 'Character art preview',
    liveOutput: 'LIVE OUTPUT',
    color: 'COLOR',
    previewMode: 'Preview mode',
    textView: 'TEXT',
    sourceView: 'SOURCE',
    asciiCanvasLabel: 'Colored character rendering of the selected image',
    sourceCanvasLabel: 'Source image preview',
    releaseToRender: 'RELEASE TO RENDER',
    sampleName: 'COLOR STUDY',
    sampleDetails: 'GENERATED SAMPLE · READY',
    ready: 'READY',
    copyText: 'Copy text',
    exportStudy: 'EXPORT STUDY',
    chooseTarget: 'Choose a target.',
    closeExport: 'Close export dialog',
    format: 'Format',
    pngImage: 'PNG image',
    plainText: 'Plain text',
    tmpMarkup: 'Unity TextMeshPro markup',
    labapiHint: 'SCP:SL LabAPI hint C#',
    exiledHint: 'SCP:SL EXILED hint C#',
    colorPalette: 'Color palette',
    colors: '{count} colors',
    tmpSize: 'TMP size',
    hintDuration: 'Hint duration',
    seconds: 'SEC',
    outputPreview: 'OUTPUT PREVIEW',
    exportPreviewLabel: 'Export output preview',
    copyOutput: 'Copy output',
    download: 'Download',
    descPng: 'A lossless image of the colored character canvas.',
    descText: 'Plain monochrome characters with line breaks, ready for terminals and text files.',
    descTmp: 'Color-quantized TextMeshPro rich text with fixed-width and line-height tags.',
    descLabapi: 'A ready-to-paste C# snippet using the official LabAPI Player.SendHint method.',
    descExiled: 'A ready-to-paste C# snippet using EXILED Player.ShowHint.',
    coloredCanvas: 'Colored character canvas',
    currentCanvas: 'CURRENT CANVAS',
    rows: '{count} rows',
    invalidImage: 'Choose a valid image file',
    imageFailed: 'That image could not be opened',
    textDownloaded: 'Text file downloaded',
    copied: 'Copied to clipboard',
    pastedImage: 'Pasted image loaded',
    copiedLabel: '{label} copied',
    exportedLabel: '{label} exported',
  },
  'zh-CN': {
    documentTitle: 'Chromatype — 图像转彩色字符',
    brandHome: 'Chromatype 首页',
    topbarNote: '图像 → 彩色字符研究',
    themeLabel: '切换明暗主题',
    languageLabel: 'Switch to English',
    export: '导出',
    conversionControls: '转换控制',
    sourceSection: '01 / 图像',
    heroTitle: '将像素<br />化为字符。',
    introCopy: '放入一张图像。每个采样点都会变成一个字符，并保留原像素的颜色。',
    dropTitle: '将图像拖到这里',
    dropCaption: '或点击选择 · JPG、PNG、WEBP',
    densitySection: '02 / 密度',
    columns: '{count} 列',
    coarse: '粗略',
    fine: '精细',
    charactersSection: '03 / 字符',
    characterSet: '字符集',
    classic: '经典',
    blocks: '方块',
    binary: '二进制',
    tofu: '豆腐块',
    customRamp: '自定义字符梯度',
    darkToLight: '暗 → 亮',
    tofuExactNote: '豆腐块模式使用最近邻缩放，每个采样像素对应一个保留原色的实心方块。',
    brightnessRampLabel: '字符亮度梯度',
    dark: '暗',
    light: '亮',
    tuningSection: '04 / 调整',
    contrast: '对比度',
    saturation: '饱和度',
    invertWeight: '反转字符粗细',
    artPreview: '字符画预览',
    liveOutput: '实时输出',
    color: '彩色',
    previewMode: '预览模式',
    textView: '字符',
    sourceView: '原图',
    asciiCanvasLabel: '所选图像的彩色字符渲染',
    sourceCanvasLabel: '原图预览',
    releaseToRender: '松开即可渲染',
    sampleName: '色彩研究',
    sampleDetails: '内置示例 · 就绪',
    ready: '就绪',
    copyText: '复制文本',
    exportStudy: '导出作品',
    chooseTarget: '选择导出格式。',
    closeExport: '关闭导出窗口',
    format: '格式',
    pngImage: 'PNG 图像',
    plainText: '纯文本',
    tmpMarkup: 'Unity TextMeshPro 标记',
    labapiHint: 'SCP:SL LabAPI 提示 C#',
    exiledHint: 'SCP:SL EXILED 提示 C#',
    colorPalette: '调色板',
    colors: '{count} 色',
    tmpSize: 'TMP 字号',
    hintDuration: '提示时长',
    seconds: '秒',
    outputPreview: '输出预览',
    exportPreviewLabel: '导出内容预览',
    copyOutput: '复制输出',
    download: '下载',
    descPng: '导出彩色字符画画布的无损图像。',
    descText: '带换行的单色字符，适用于终端和文本文件。',
    descTmp: '经过颜色量化的 TextMeshPro 富文本，包含等宽和行高标记。',
    descLabapi: '可直接粘贴的 C# 片段，使用官方 LabAPI Player.SendHint 方法。',
    descExiled: '可直接粘贴的 C# 片段，使用 EXILED Player.ShowHint。',
    coloredCanvas: '彩色字符画画布',
    currentCanvas: '当前画布',
    rows: '{count} 行',
    invalidImage: '请选择有效的图像文件',
    imageFailed: '无法打开该图像',
    textDownloaded: '文本文件已下载',
    copied: '已复制到剪贴板',
    pastedImage: '已载入粘贴的图像',
    copiedLabel: '已复制 {label}',
    exportedLabel: '已导出 {label}',
  },
};

function t(key, variables = {}) {
  const dictionary = translations[state.language] || translations.en;
  const template = dictionary[key] || translations.en[key] || key;
  return Object.entries(variables).reduce((value, [name, replacement]) => value.replaceAll(`{${name}}`, replacement), template);
}

function applyLanguage(language) {
  state.language = language;
  localStorage.setItem('chromatype-language', language);
  document.documentElement.lang = language;
  document.title = t('documentTitle');

  document.querySelectorAll('[data-i18n]').forEach((element) => {
    element.textContent = t(element.dataset.i18n);
  });
  document.querySelectorAll('[data-i18n-html]').forEach((element) => {
    element.innerHTML = t(element.dataset.i18nHtml);
  });
  document.querySelectorAll('[data-i18n-aria-label]').forEach((element) => {
    element.setAttribute('aria-label', t(element.dataset.i18nAriaLabel));
  });
  document.querySelectorAll('[data-i18n-title]').forEach((element) => {
    element.setAttribute('title', t(element.dataset.i18nTitle));
  });

  elements.languageButton.textContent = language === 'en' ? '中文' : 'EN';
  elements.languageButton.setAttribute('aria-label', t('languageLabel'));
  if (state.isSample) {
    elements.fileName.textContent = t('sampleName');
    elements.fileDetails.textContent = t('sampleDetails');
  }
  if (state.image) renderAscii();
  if (elements.exportDialog.open) updateExportPreview();
}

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
  const isTofu = state.mode === 'tofu';
  const chars = isTofu ? '■' : (elements.customChars.value || ' .:-=+*#%@');
  const charAspect = isTofu ? 1 : 0.54;
  const rows = Math.max(1, Math.min(300, Math.round(columns * (state.image.naturalHeight / state.image.naturalWidth) * charAspect)));
  const cellWidth = 10;
  const cellHeight = isTofu ? 10 : 18;
  const contrast = Number(elements.contrastRange.value);
  const saturation = Number(elements.saturationRange.value);

  sampleCanvas.width = columns;
  sampleCanvas.height = rows;
  sampleContext.clearRect(0, 0, columns, rows);
  sampleContext.imageSmoothingEnabled = !isTofu;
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
      const alphaByte = pixels[index + 3];
      const alpha = alphaByte / 255;
      const sourceColor = [pixels[index], pixels[index + 1], pixels[index + 2]];
      const [r, g, b] = isTofu ? sourceColor : adjustColor(...sourceColor, contrast, saturation);
      const luminance = ((0.2126 * r + 0.7152 * g + 0.0722 * b) / 255) * alpha;
      let character = '■';
      if (isTofu) {
        if (alphaByte === 0) character = ' ';
      } else {
        let charIndex = Math.round(luminance * (chars.length - 1));
        if (elements.invertCheck.checked) charIndex = chars.length - 1 - charIndex;
        character = chars[clamp(charIndex, 0, chars.length - 1)] || ' ';
      }
      textRow += character;
      cellRow.push({ character, r: Math.round(r), g: Math.round(g), b: Math.round(b), a: alphaByte });
      if (character !== ' ') {
        asciiContext.fillStyle = `rgba(${Math.round(r)}, ${Math.round(g)}, ${Math.round(b)}, ${alpha})`;
        if (isTofu) {
          asciiContext.fillRect(x * cellWidth, y * cellHeight, cellWidth, cellHeight);
        } else {
          asciiContext.fillText(character, x * cellWidth + cellWidth / 2, y * cellHeight);
        }
      }
    }
    textRows.push(textRow);
    cellRows.push(cellRow);
  }

  state.text = textRows.join('\n');
  state.cells = cellRows;
  state.rows = rows;
  state.columns = columns;
  elements.columnsValue.value = t('columns', { count: columns });
  elements.previewMeta.textContent = `${columns} × ${rows} · ${t('color')}`;
  elements.contrastValue.value = `${contrast}%`;
  elements.saturationValue.value = `${saturation}%`;
  elements.brightnessRamp.textContent = Array.from(chars).map((character) => character === ' ' ? '·' : character).join(' ');
}

function updateModeControls() {
  const isTofu = state.mode === 'tofu';
  elements.contrastRange.disabled = isTofu;
  elements.saturationRange.disabled = isTofu;
  elements.invertCheck.disabled = isTofu;
  elements.customChars.disabled = isTofu;
  elements.modeNote.classList.toggle('hidden', !isTofu);
}

function loadFile(file) {
  if (!file || !file.type.startsWith('image/')) {
    showToast(t('invalidImage'));
    return;
  }
  const reader = new FileReader();
  reader.onload = () => {
    const image = new Image();
    image.onload = () => {
      state.image = image;
      state.fileName = file.name.replace(/\.[^/.]+$/, '') || 'chromatype';
      state.isSample = false;
      elements.fileName.textContent = file.name.toUpperCase();
      elements.fileDetails.textContent = `${image.naturalWidth} × ${image.naturalHeight} PX · ${t('ready')}`;
      renderAll();
    };
    image.onerror = () => showToast(t('imageFailed'));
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
  const isTofu = state.mode === 'tofu';
  const markupRows = state.cells.map((row) => {
    const runs = [];
    let runColor = '';
    let runText = '';

    row.forEach((cell) => {
      const r = isTofu ? cell.r : quantizeComponent(cell.r, steps);
      const g = isTofu ? cell.g : quantizeComponent(cell.g, steps);
      const b = isTofu ? cell.b : quantizeComponent(cell.b, steps);
      const alpha = isTofu && cell.a < 255 ? componentToHex(cell.a) : '';
      const color = `${componentToHex(r)}${componentToHex(g)}${componentToHex(b)}${alpha}`;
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

  const lineHeight = isTofu ? 100 : 55;
  const spacing = isTofu ? '1em' : '0.55em';
  return `<align=center><size=${size}%><line-height=${lineHeight}%><mspace=${spacing}>\n${markupRows.join('\n')}\n</mspace></line-height></size></align>`;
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
  const isRichText = ['tmp', 'labapi', 'exiled'].includes(format);
  elements.paletteValue.value = t('colors', { count: steps ** 3 });
  elements.tmpSizeValue.value = `${elements.tmpSizeRange.value}%`;
  document.querySelector('.color-field').classList.toggle('hidden', !isRichText || state.mode === 'tofu');
  document.querySelector('.size-field').classList.toggle('hidden', !isRichText);
  document.querySelector('.duration-field').classList.toggle('hidden', !['labapi', 'exiled'].includes(format));

  const descriptions = {
    png: t('descPng'),
    text: t('descText'),
    tmp: t('descTmp'),
    labapi: t('descLabapi'),
    exiled: t('descExiled'),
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
    elements.exportPreview.value = `${t('coloredCanvas')}\n${elements.asciiCanvas.width} × ${elements.asciiCanvas.height} px\n${t('columns', { count: state.columns })} × ${t('rows', { count: state.rows })}`;
    elements.exportSize.textContent = `PNG · ${t('currentCanvas')}`;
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
  state.mode = 'ascii';
  updateModeControls();
  document.querySelectorAll('.segment').forEach((button) => {
    const active = button.dataset.mode === 'ascii' && button.dataset.chars === elements.customChars.value;
    button.classList.toggle('active', active);
    button.setAttribute('aria-pressed', String(active));
  });
  renderAscii();
});

elements.characterPresets.addEventListener('click', (event) => {
  const button = event.target.closest('.segment');
  if (!button) return;
  state.mode = button.dataset.mode || 'ascii';
  elements.customChars.value = button.dataset.chars;
  updateModeControls();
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
  showToast(t('copiedLabel', { label: state.exportPayload.label }));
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
  showToast(t('exportedLabel', { label: payload.label }));
});

elements.downloadTextButton.addEventListener('click', () => {
  downloadBlob(new Blob([state.text], { type: 'text/plain;charset=utf-8' }), `${state.fileName}-chromatype.txt`);
  showToast(t('textDownloaded'));
});

elements.copyButton.addEventListener('click', async () => {
  await copyToClipboard(state.text);
  showToast(t('copied'));
});

elements.languageButton.addEventListener('click', () => {
  applyLanguage(state.language === 'en' ? 'zh-CN' : 'en');
});

elements.themeButton.addEventListener('click', () => {
  const root = document.documentElement;
  root.dataset.theme = root.dataset.theme === 'dark' ? 'light' : 'dark';
});

window.addEventListener('paste', (event) => {
  const file = Array.from(event.clipboardData?.files || []).find((item) => item.type.startsWith('image/'));
  if (file) {
    loadFile(file);
    showToast(t('pastedImage'));
  }
});

updateModeControls();
applyLanguage(state.language);
createSampleImage();
