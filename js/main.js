import { Puppy3D } from './puppy3d.js';
import { AnimationController } from './animation.js';
import { BehaviorController } from './behavior.js';
import { PuppyInteractions } from './interaction.js';

const style = document.createElement('link');
style.rel = 'stylesheet';
style.href = './css/puppy.css';
document.head.append(style);

const host = document.createElement('aside');
host.className = 'puppy-widget';
host.id = 'puppyWidget';
host.setAttribute('aria-label', 'PUPPY AI, trợ lý chó con 3D');
host.innerHTML = `
  <div class="puppy-stage" id="puppyStage"><canvas id="puppyCanvas" aria-label="Chó con 3D có thể tương tác"></canvas>
    <div class="puppy-tag"><span class="puppy-status-dot"></span><span id="puppyStatus">Đang thức</span></div>
    <div class="puppy-model-note" id="puppyModelNote">Đang tải mô hình…</div>
  </div>
  <div class="puppy-controls">
    <button type="button" class="puppy-control" id="puppyMotion" aria-label="Bật hoặc tắt chuyển động" title="Bật/tắt chuyển động">✦</button>
    <button type="button" class="puppy-control" id="puppyScaleDown" aria-label="Thu nhỏ">−</button>
    <button type="button" class="puppy-control" id="puppyScaleUp" aria-label="Phóng to">+</button>
    <button type="button" class="puppy-control puppy-hide" id="puppyHide" aria-label="Ẩn PUPPY">×</button>
  </div>
  <section class="puppy-chat" id="puppyChat" aria-label="Trò chuyện với PUPPY AI" hidden>
    <header class="puppy-chat-head"><div class="puppy-avatar">🐶</div><div><b>PUPPY AI</b><small>Trợ lý học tập · Chế độ demo</small></div><button id="puppyChatClose" aria-label="Đóng chat">×</button></header>
    <div class="puppy-messages" id="puppyMessages" aria-live="polite"><div class="puppy-message puppy-bot">Gâu gâu! Mình là PUPPY 🐾 Hiện mình đang ở chế độ demo — hãy thử hỏi về IELTS nhé!</div></div>
    <form class="puppy-form" id="puppyForm"><input id="puppyInput" autocomplete="off" placeholder="Nhắn tin cho PUPPY…" aria-label="Tin nhắn"><button type="submit" aria-label="Gửi tin nhắn">➤</button></form>
  </section>
  <button type="button" class="puppy-reopen" id="puppyReopen" aria-label="Mở lại PUPPY" hidden>🐶</button>`;
document.body.append(host);

const canvas = host.querySelector('#puppyCanvas');
const statusLabel = host.querySelector('#puppyStatus');
const modelNote = host.querySelector('#puppyModelNote');
const chat = host.querySelector('#puppyChat');
const messages = host.querySelector('#puppyMessages');
const input = host.querySelector('#puppyInput');
let scale = Number(localStorage.getItem('puppy-scale')) || 1;
const savedPosition = (() => { try { return JSON.parse(localStorage.getItem('puppy-position')); } catch { return null; } })();
if (savedPosition?.left && savedPosition?.top) {
  host.style.left = savedPosition.left;
  host.style.top = savedPosition.top;
  host.style.right = 'auto';
  host.style.bottom = 'auto';
}
host.style.setProperty('--puppy-scale', scale);

let puppy;
try {
  puppy = new Puppy3D(canvas, (kind, message) => {
    modelNote.textContent = message;
    modelNote.classList.toggle('is-prototype', kind === 'prototype');
  });
} catch (error) {
  console.error('[PUPPY AI] WebGL không khả dụng:', error);
  modelNote.textContent = 'Trình duyệt không hỗ trợ WebGL';
}
const animations = puppy ? new AnimationController(puppy) : null;
const behavior = puppy ? new BehaviorController(puppy, animations) : null;
const setStatus = (text, mood = 'idle') => {
  statusLabel.textContent = text;
  host.dataset.mood = mood;
};
const openChat = () => {
  chat.hidden = false;
  input.focus({ preventScroll: true });
};
if (puppy) new PuppyInteractions({ host, canvas, puppy, animations, behavior, openChat, setStatus });

host.querySelector('#puppyHide').addEventListener('click', () => {
  host.classList.add('puppy-hidden');
  host.querySelector('#puppyReopen').hidden = false;
  localStorage.setItem('puppy-hidden', 'true');
});
host.querySelector('#puppyReopen').addEventListener('click', () => {
  host.classList.remove('puppy-hidden');
  host.querySelector('#puppyReopen').hidden = true;
  localStorage.removeItem('puppy-hidden');
});
host.querySelector('#puppyChatClose').addEventListener('click', () => { chat.hidden = true; });
host.querySelector('#puppyMotion').addEventListener('click', (event) => {
  behavior.enabled = !behavior.enabled;
  event.currentTarget.classList.toggle('is-off', !behavior.enabled);
  event.currentTarget.setAttribute('aria-pressed', String(behavior.enabled));
  localStorage.setItem('puppy-motion', String(behavior.enabled));
});
for (const [id, change] of [['puppyScaleUp', 0.1], ['puppyScaleDown', -0.1]]) {
  host.querySelector(`#${id}`).addEventListener('click', () => {
    scale = Math.max(0.75, Math.min(1.35, scale + change));
    host.style.setProperty('--puppy-scale', scale);
    localStorage.setItem('puppy-scale', String(scale));
  });
}
if (localStorage.getItem('puppy-hidden') === 'true') {
  host.classList.add('puppy-hidden');
  host.querySelector('#puppyReopen').hidden = false;
}
if (localStorage.getItem('puppy-motion') === 'false' && behavior) {
  behavior.enabled = false;
  host.querySelector('#puppyMotion').classList.add('is-off');
}

const demoReply = (text) => {
  const q = text.toLowerCase();
  if (/hello|hi\b|xin chào|chào/.test(q)) return 'Xin chào! 🐾 Mình có thể cùng bạn luyện tiếng Anh và IELTS. Bạn muốn bắt đầu với kỹ năng nào?';
  if (/present perfect|hiện tại hoàn thành/.test(q)) return 'Thì hiện tại hoàn thành có cấu trúc have/has + past participle. Ví dụ: “I have studied English for two years.” Dùng cho trải nghiệm hoặc việc bắt đầu trong quá khứ còn liên quan đến hiện tại.';
  if (/ielts|writing|essay|viết/.test(q)) return 'Mẹo IELTS Writing: dành vài phút lập dàn ý, viết topic sentence rõ ràng cho mỗi đoạn và dùng ví dụ cụ thể để phát triển luận điểm. Đây là phản hồi demo, chưa kết nối AI.';
  if (/vocabulary|từ vựng|word/.test(q)) return 'Hãy học từ vựng theo cụm và ngữ cảnh, sau đó tự đặt câu. Ví dụ “make progress” (tiến bộ), thay vì chỉ học riêng từ “progress”.';
  return 'Mình đã nhận được câu hỏi! 🐶 Hiện câu trả lời đang chạy ở chế độ demo bằng quy tắc mẫu, chưa kết nối AI API. Bạn có thể hỏi mình về IELTS, từ vựng hoặc ngữ pháp.';
};
host.querySelector('#puppyForm').addEventListener('submit', (event) => {
  event.preventDefault();
  const text = input.value.trim();
  if (!text) return;
  const userMessage = document.createElement('div');
  userMessage.className = 'puppy-message puppy-user';
  userMessage.textContent = text;
  messages.append(userMessage);
  input.value = '';
  setStatus('Đang suy nghĩ…', 'thinking');
  puppy?.setExpression('thinking');
  animations?.transition('idle', 0.25);
  window.setTimeout(() => {
    const reply = document.createElement('div');
    reply.className = 'puppy-message puppy-bot';
    reply.textContent = demoReply(text);
    messages.append(reply);
    messages.scrollTop = messages.scrollHeight;
    setStatus('Đang lắng nghe', 'idle');
    puppy?.setExpression('idle');
    behavior?.pause(1500);
  }, 650);
  messages.scrollTop = messages.scrollHeight;
});

const idleLoop = () => {
  behavior?.update();
  window.setTimeout(idleLoop, 1000);
};
idleLoop();
