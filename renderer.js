// 탭 전환
document.querySelectorAll('.tab').forEach((tab) => {
  tab.addEventListener('click', () => {
    document.querySelectorAll('.tab').forEach((t) => t.classList.remove('active'));
    document.querySelectorAll('.view').forEach((v) => v.classList.remove('active'));
    tab.classList.add('active');
    document.getElementById(tab.dataset.tab).classList.add('active');
  });
});

// ===== 메모장 =====
const editor = document.getElementById('editor');
const fileName = document.getElementById('fileName');

document.getElementById('openBtn').addEventListener('click', async () => {
  const res = await window.api.openText();
  if (res) {
    editor.value = res.content;
    fileName.textContent = res.path;
  }
});

document.getElementById('saveTextBtn').addEventListener('click', async () => {
  const ok = await window.api.saveText(editor.value);
  if (ok) fileName.textContent = '저장 완료';
});

// ===== 그림판 =====
const canvas = document.getElementById('canvas');
const ctx = canvas.getContext('2d');
const colorInput = document.getElementById('color');
const sizeInput = document.getElementById('size');

// 흰 배경 채우기 (PNG 저장 시 투명 방지)
ctx.fillStyle = '#fff';
ctx.fillRect(0, 0, canvas.width, canvas.height);

let drawing = false;
let erasing = false;

function pos(e) {
  const rect = canvas.getBoundingClientRect();
  return { x: e.clientX - rect.left, y: e.clientY - rect.top };
}

canvas.addEventListener('mousedown', (e) => {
  drawing = true;
  const p = pos(e);
  ctx.beginPath();
  ctx.moveTo(p.x, p.y);
});

canvas.addEventListener('mousemove', (e) => {
  if (!drawing) return;
  const p = pos(e);
  ctx.lineCap = 'round';
  ctx.lineWidth = sizeInput.value;
  ctx.strokeStyle = erasing ? '#fff' : colorInput.value;
  ctx.lineTo(p.x, p.y);
  ctx.stroke();
});

window.addEventListener('mouseup', () => { drawing = false; });

document.getElementById('eraserBtn').addEventListener('click', (e) => {
  erasing = !erasing;
  e.target.style.background = erasing ? '#0078d4' : '';
  e.target.style.color = erasing ? '#fff' : '';
});

document.getElementById('clearBtn').addEventListener('click', () => {
  ctx.fillStyle = '#fff';
  ctx.fillRect(0, 0, canvas.width, canvas.height);
});

document.getElementById('saveImgBtn').addEventListener('click', async () => {
  await window.api.saveImage(canvas.toDataURL('image/png'));
});
