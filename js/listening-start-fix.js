/* Listening-specific start flow. Captures Listening CTAs before generic SPA routing can replace the library screen. */
(function () {
  'use strict';

  const LEVELS = ['A1', 'A2', 'B1', 'B2', 'C1', 'C2'];
  const ICONS = { listening: '🎧' };
  let activeLevel = 'all';
  let activeLessonId = null;
  let chosen = {};

  const $ = selector => document.querySelector(selector);
  const esc = value => String(value ?? '').replace(/[&<>"']/g, ch => ({ '&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;' }[ch]));

  function lessonList() {
    const listening = window.IELTData?.listening;
    return listening?.lessons || (listening ? [listening] : []);
  }

  function userLevel() {
    const level = window.IELTStorage?.get?.()?.user?.level;
    return LEVELS.includes(level) ? level : 'all';
  }

  function lessonsForView() {
    const lessons = lessonList();
    const filtered = activeLevel === 'all' ? lessons : lessons.filter(lesson => lesson.level === activeLevel);
    // If the learner's profile level has no matching content, keep the library usable.
    return filtered;
  }

  function renderLibrary() {
    const root = $('#pageContent');
    if (!root) return;
    const lessons = lessonsForView();
    root.innerHTML = `
      <div class="page-heading"><div><div class="eyebrow">COURSE LIBRARY · LISTENING</div><h1>Kho bài Listening</h1><p>Chọn level để xem bài nghe phù hợp, rồi nhấn “Bắt đầu bài học”.</p></div></div>
      <div class="listen-level-toolbar" role="group" aria-label="Lọc bài nghe theo level">
        <button type="button" class="listen-level-pill ${activeLevel === 'all' ? 'active' : ''}" data-listen-level="all">Tất cả</button>
        ${LEVELS.map(level => `<button type="button" class="listen-level-pill ${activeLevel === level ? 'active' : ''}" data-listen-level="${level}">${level}</button>`).join('')}
      </div>
      <div class="listen-library-grid">
        ${lessons.length ? lessons.map(lesson => `
          <article class="listen-library-card">
            <div class="listen-library-cover">${lesson.image ? `<img src="${esc(lesson.image)}" alt="Minh họa ${esc(lesson.title)}" loading="lazy">` : `<span>${ICONS.listening}</span>`}<span class="listen-level-badge">${esc(lesson.level || 'A2')}</span></div>
            <div class="listen-library-body"><small>${esc(lesson.topic || 'Listening')} · ${esc(lesson.duration || '5 min')}</small><h2>${esc(lesson.title || 'Listening practice')}</h2><p>${esc(lesson.transcript || '').slice(0, 115)}${(lesson.transcript || '').length > 115 ? '…' : ''}</p><button type="button" class="button listen-start-button" data-listen-lesson="${esc(lesson.id || lesson.title)}">Bắt đầu bài học →</button></div>
          </article>`).join('') : `<div class="listen-empty"><strong>Chưa có bài nghe ở level ${esc(activeLevel)}.</strong><p>Hãy chọn “Tất cả” hoặc level khác để xem các bài hiện có.</p><button type="button" class="button secondary" data-listen-level="all">Xem tất cả bài nghe</button></div>`}
      </div>`;
    document.querySelectorAll('.main-nav [data-page]').forEach(link => link.classList.toggle('active', link.dataset.page === 'listening'));
    $('#sidebar')?.classList.remove('open');
  }

  function renderLesson(id) {
    const root = $('#pageContent');
    const lesson = lessonList().find(item => String(item.id || item.title) === String(id));
    if (!root || !lesson) { renderLibrary(); return; }
    activeLessonId = String(lesson.id || lesson.title);
    chosen = {};
    const questions = Array.isArray(lesson.questions) ? lesson.questions : [];
    root.innerHTML = `
      <button type="button" class="button secondary listen-back-button" data-listen-back>← Quay lại kho Listening</button>
      <div class="page-heading listen-detail-heading"><div><div class="eyebrow">LISTENING · ${esc(lesson.level || 'A2')} · ${esc(lesson.topic || 'Practice')}</div><h1>${esc(lesson.title || 'Bài nghe')}</h1><p>Nghe bài, trả lời câu hỏi và kiểm tra kết quả.</p></div></div>
      <div class="listen-detail-grid">
        <article class="card listen-detail-card"><img class="listen-detail-cover" src="${esc(lesson.image || 'assets/images/listening.svg')}" alt="Minh họa ${esc(lesson.title)}"><h2>${esc(lesson.title)}</h2><p class="muted">${esc(lesson.duration || '5 min')} · ${esc(lesson.topic || 'Listening')}</p><div class="listen-player"><button type="button" class="button" data-listen-play>▶ Nghe bài</button><button type="button" class="button secondary" data-listen-stop>Dừng</button><label class="listen-rate-label">Tốc độ <select id="listenSpeechRate" class="form-control"><option value="0.8">0.8×</option><option value="1" selected>1×</option><option value="1.2">1.2×</option></select></label></div><label class="listen-transcript-toggle"><input type="checkbox" id="listenTranscriptToggle"> Hiện transcript</label><div class="listen-transcript hidden" id="listenTranscript">${esc(lesson.transcript || '')}</div></article>
        <article class="card listen-detail-card"><h2>Câu hỏi kiểm tra</h2>${questions.length ? questions.map((question, index) => `<div class="listen-question"><strong>${index + 1}. ${esc(question.q)}</strong><div class="listen-options">${(question.options || []).map((option, optionIndex) => `<button type="button" class="answer-option" data-listen-answer="${index}:${optionIndex}">${esc(option)}</button>`).join('')}</div></div>`).join('') : '<p class="muted">Bài này chưa có câu hỏi trắc nghiệm. Hãy nghe transcript và luyện ghi chú.</p>'}<button type="button" class="button" data-listen-check>Kiểm tra đáp án</button><div class="listen-feedback" id="listenFeedback" aria-live="polite"></div></article>
      </div>`;
  }

  function markCompleted(skill) {
    const storage = window.IELTStorage;
    if (!storage?.update) return;
    storage.update(state => {
      state.lessonProgress = state.lessonProgress || {};
      const key = 'Listening';
      const completedIds = state.completedLessons || (state.completedLessons = {});
      completedIds[key] = completedIds[key] || [];
      if (!completedIds[key].includes(activeLessonId)) completedIds[key].push(activeLessonId);
      state.lessonProgress[key] = completedIds[key].length;
      state.activity = state.activity || [];
      state.xp = (state.xp || 0) + 5;
      state.activity.push({ date: new Date().toISOString().slice(0, 10), at: Date.now(), kind: 'listening', xp: 5, minutes: 1 });
    });
  }

  function checkAnswers() {
    const lesson = lessonList().find(item => String(item.id || item.title) === activeLessonId);
    const questions = lesson?.questions || [];
    const feedback = $('#listenFeedback');
    if (!feedback) return;
    const correct = questions.reduce((count, question, index) => count + (Number(chosen[index]) === Number(question.answer) ? 1 : 0), 0);
    const explanations = questions.map((question, index) => `<br>${index + 1}. ${esc(question.why || '')}`).join('');
    feedback.className = 'listen-feedback visible';
    feedback.innerHTML = `<strong>${correct}/${questions.length} câu đúng</strong>${explanations}`;
    if (questions.length && correct === questions.length) {
      markCompleted('listening');
      feedback.innerHTML += '<br><strong>🎉 Tuyệt vời! Bài nghe đã hoàn thành. +5 XP</strong>';
    }
  }

  function speakCurrent(rate) {
    const lesson = lessonList().find(item => String(item.id || item.title) === activeLessonId);
    if (!lesson?.transcript) return;
    if (!('speechSynthesis' in window)) {
      const feedback = $('#listenFeedback');
      if (feedback) { feedback.className = 'listen-feedback visible'; feedback.textContent = 'Trình duyệt chưa hỗ trợ phát giọng nói. Bạn vẫn có thể đọc transcript và làm bài.'; }
      return;
    }
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(lesson.transcript);
    utterance.lang = 'en-US';
    utterance.rate = Number(rate) || 1;
    window.speechSynthesis.speak(utterance);
  }

  document.addEventListener('click', function (event) {
    const direct = event.target.closest('[data-page="listening"]');
    if (direct) {
      event.preventDefault();
      event.stopImmediatePropagation();
      activeLevel = userLevel();
      if (activeLevel !== 'all' && !lessonList().some(item => item.level === activeLevel)) activeLevel = 'all';
      renderLibrary();
      return;
    }
    const skillCard = event.target.closest('[data-open-skill="listening"]');
    if (skillCard) {
      event.preventDefault();
      event.stopImmediatePropagation();
      activeLevel = userLevel();
      if (activeLevel !== 'all' && !lessonList().some(item => item.level === activeLevel)) activeLevel = 'all';
      renderLibrary();
      return;
    }
    const level = event.target.closest('[data-listen-level]');
    if (level) { event.preventDefault(); activeLevel = level.dataset.listenLevel; renderLibrary(); return; }
    const open = event.target.closest('[data-listen-lesson]');
    if (open) { event.preventDefault(); renderLesson(open.dataset.listenLesson); return; }
    if (event.target.closest('[data-listen-back]')) { event.preventDefault(); renderLibrary(); return; }
    if (event.target.closest('[data-listen-play]')) { event.preventDefault(); speakCurrent($('#listenSpeechRate')?.value); return; }
    if (event.target.closest('[data-listen-stop]')) { event.preventDefault(); window.speechSynthesis?.cancel(); return; }
    if (event.target.id === 'listenTranscriptToggle') { $('#listenTranscript')?.classList.toggle('hidden', !event.target.checked); return; }
    const answer = event.target.closest('[data-listen-answer]');
    if (answer) {
      event.preventDefault();
      const [question] = answer.dataset.listenAnswer.split(':');
      document.querySelectorAll(`[data-listen-answer^="${question}:"]`).forEach(option => option.classList.remove('selected'));
      answer.classList.add('selected');
      chosen[question] = answer.dataset.listenAnswer.split(':')[1];
      return;
    }
    if (event.target.closest('[data-listen-check]')) { event.preventDefault(); checkAnswers(); }
  }, true);

  // Home dashboard CTAs without data-page attributes use the same direct course-library flow.
  document.addEventListener('click', function (event) {
    const button = event.target.closest('.skill-card button, .continue-card button');
    if (!button || button.matches('[data-page]')) return;
    const label = (button.textContent || '').trim().toLocaleLowerCase('vi');
    const skill = button.closest('.skill-card')?.querySelector('h3')?.textContent.trim().toLowerCase();
    if (skill !== 'listening' || !/bắt đầu|học ngay|tiếp tục/.test(label)) return;
    event.preventDefault();
    event.stopImmediatePropagation();
    activeLevel = userLevel();
    if (activeLevel !== 'all' && !lessonList().some(item => item.level === activeLevel)) activeLevel = 'all';
    renderLibrary();
  }, true);
})();
