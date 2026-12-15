const navButtons = document.querySelectorAll('.nav-item');
const views = {
  dashboard: document.getElementById('dashboard-view'),
  analyzer: document.getElementById('analyzer-view'),
  history: document.getElementById('history-view')
};
const pageTitle = document.getElementById('page-title');
const fileInput = document.getElementById('audio-file');
const dropZone = document.getElementById('drop-zone');
const prepareBtn = document.getElementById('prepare-btn');
const audioPlayer = document.getElementById('audio-player');
const waveform = document.getElementById('waveform');
const ctx = waveform.getContext('2d');
let currentFile = null;
let currentObjectUrl = null;
let historyItems = [];

function showView(name) {
  Object.entries(views).forEach(([key, view]) => view.classList.toggle('hidden', key !== name));
  navButtons.forEach(btn => btn.classList.toggle('active', btn.dataset.view === name));
  pageTitle.textContent = name === 'dashboard' ? 'Overview' : name === 'analyzer' ? 'Sound Analyzer' : 'Analysis History';
}
navButtons.forEach(btn => btn.addEventListener('click', () => showView(btn.dataset.view)));
document.getElementById('start-analysis').addEventListener('click', () => showView('analyzer'));
document.getElementById('history-analyze').addEventListener('click', () => showView('analyzer'));

fileInput.addEventListener('change', e => {
  if (e.target.files && e.target.files[0]) loadFile(e.target.files[0]);
});
['dragenter','dragover'].forEach(evt => dropZone.addEventListener(evt, e => {
  e.preventDefault(); dropZone.classList.add('dragging');
}));
['dragleave','drop'].forEach(evt => dropZone.addEventListener(evt, e => {
  e.preventDefault(); dropZone.classList.remove('dragging');
}));
dropZone.addEventListener('drop', e => {
  const file = e.dataTransfer.files && e.dataTransfer.files[0];
  if (file && (file.type.startsWith('audio/') || file.name.toLowerCase().endsWith('.wav'))) loadFile(file);
  else if (file) alert('Please select an audio file, preferably WAV.');
});

function formatBytes(bytes) {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024*1024) return `${(bytes/1024).toFixed(1)} KB`;
  return `${(bytes/(1024*1024)).toFixed(2)} MB`;
}
function formatTime(seconds) {
  if (!Number.isFinite(seconds)) return '--:--';
  const m = Math.floor(seconds/60), s = Math.floor(seconds%60);
  return `${String(m).padStart(2,'0')}:${String(s).padStart(2,'0')}`;
}
function loadFile(file) {
  if (!file.type.startsWith('audio/') && !file.name.toLowerCase().endsWith('.wav')) {
    alert('Please select an audio file, preferably WAV.'); return;
  }
  currentFile = file;
  if (currentObjectUrl) URL.revokeObjectURL(currentObjectUrl);
  currentObjectUrl = URL.createObjectURL(file);
  audioPlayer.src = currentObjectUrl;
  document.getElementById('file-name').textContent = file.name;
  document.getElementById('file-size').textContent = formatBytes(file.size);
  document.getElementById('size-label').textContent = formatBytes(file.size);
  document.getElementById('format-label').textContent = file.name.split('.').pop().toUpperCase() + ' / Audio';
  document.getElementById('file-details').classList.remove('hidden');
  document.getElementById('empty-preview').classList.add('hidden');
  document.getElementById('audio-preview').classList.remove('hidden');
  document.getElementById('prepared-result').classList.add('hidden');
  prepareBtn.disabled = false;
  drawPlaceholderWaveform();
  audioPlayer.onloadedmetadata = () => {
    document.getElementById('duration-label').textContent = formatTime(audioPlayer.duration);
  };
  audioPlayer.onerror = () => {
    document.getElementById('duration-label').textContent = 'Preview unavailable';
  };
}
function drawPlaceholderWaveform() {
  const dpr = window.devicePixelRatio || 1;
  const rect = waveform.getBoundingClientRect();
  waveform.width = Math.max(300, rect.width * dpr);
  waveform.height = 150 * dpr;
  ctx.setTransform(dpr,0,0,dpr,0,0);
  const w = waveform.width / dpr, h = 150;
  ctx.clearRect(0,0,w,h);
  ctx.strokeStyle = '#d9e9e3'; ctx.lineWidth = 1;
  for (let y=25; y<h; y+=25) { ctx.beginPath(); ctx.moveTo(0,y); ctx.lineTo(w,y); ctx.stroke(); }
  ctx.beginPath(); ctx.strokeStyle = '#42a88e'; ctx.lineWidth = 1.7;
  for (let x=0; x<w; x+=2) {
    const amplitude = 8 + Math.abs(Math.sin(x*.055)*19) + Math.abs(Math.sin(x*.018)*13);
    const y = h/2 + Math.sin(x*.12)*amplitude;
    if (x===0) ctx.moveTo(x,y); else ctx.lineTo(x,y);
  }
  ctx.stroke();
  ctx.fillStyle = '#8aa9a0'; ctx.font = '9px DM Sans'; ctx.fillText('VISUAL PREVIEW · illustrative waveform', 10, 14);
}
document.getElementById('remove-file').addEventListener('click', () => {
  currentFile = null; fileInput.value = ''; audioPlayer.pause(); audioPlayer.removeAttribute('src'); audioPlayer.load();
  document.getElementById('file-details').classList.add('hidden');
  document.getElementById('audio-preview').classList.add('hidden');
  document.getElementById('empty-preview').classList.remove('hidden');
  document.getElementById('prepared-result').classList.add('hidden');
  prepareBtn.disabled = true;
});
prepareBtn.addEventListener('click', () => {
  if (!currentFile) return;
  const typeSelect = document.getElementById('sound-type');
  const location = document.getElementById('recording-location').value || 'Not specified';
  const type = typeSelect.options[typeSelect.selectedIndex].text;
  const item = {name: currentFile.name, type, location, size: formatBytes(currentFile.size)};
  historyItems.unshift(item);
  renderHistory();
  document.getElementById('prepared-summary').textContent = `${item.name} (${item.size}) · ${type} · Location: ${location}. This file is prepared for backend model integration.`;
  document.getElementById('prepared-result').classList.remove('hidden');
  document.getElementById('prepared-result').scrollIntoView({behavior:'smooth',block:'nearest'});
});
function renderHistory() {
  document.getElementById('history-count').textContent = `${historyItems.length} recording${historyItems.length===1?'':'s'}`;
  document.getElementById('history-empty').classList.toggle('hidden', historyItems.length > 0);
  document.getElementById('history-table-wrap').classList.toggle('hidden', historyItems.length === 0);
  document.getElementById('history-table').innerHTML = historyItems.map(item =>
    `<tr><td>${escapeHtml(item.name)}</td><td>${escapeHtml(item.type)}</td><td>${escapeHtml(item.location)}</td><td><span class="status-tag">Awaiting model</span></td></tr>`
  ).join('');
}
function escapeHtml(str) {
  return String(str).replace(/[&<>"']/g, ch => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[ch]));
}
document.getElementById('clear-history').addEventListener('click', () => { historyItems = []; renderHistory(); });
window.addEventListener('resize', () => { if (currentFile) drawPlaceholderWaveform(); });
