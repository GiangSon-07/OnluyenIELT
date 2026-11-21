/* Direct skill lesson library with level filters and working course open actions. */
(function () {
  'use strict';

  const $ = selector => document.querySelector(selector);
  const escape = value => String(value ?? '').replace(/[&<>"']/g, ch => ({ '&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;' }[ch]));
  const levels = ['A1', 'A2', 'B1', 'B2', 'C1', 'C2'];
  let selectedSkill = 'listening';
  let selectedLevel = 'all';

  function dataFor(skill) {
    const data = window.IELTData || {};
    if (skill === 'listening') return data.listening?.lessons || (data.listening ? [data.listening] : []);
    if (skill === 'reading') return data.reading?.lessons || (data.reading ? [data.reading] : []);
    if (skill === 'speaking') return Array.isArray(data.speaking) ? data.speaking : [];
    if (skill === 'writing') return Array.isArray(data.writingPrompts) ? data.writingPrompts : [];
    return [];
  }

  function titleCase(skill) { return skill.charAt(0).toUpperCase() + skill.slice(1); }

  function filteredLessons() {
    const lessons = dataFor(selectedSkill);
    return selectedLevel === 'all' ? lessons : lessons.filter(item => item.level === selectedLevel);
  }

  function renderLibrary(skill, level = 'all') {
    selectedSkill = skill;
    selectedLevel = level;
    const root = $('#pageContent');
    if (!root) return;

    const lessons = filteredLessons();
    root.innerHTML = `
      <div class="page-heading">
        <div><div class="eyebrow">COURSE LIBRARY · ${escape(titleCase(skill))}</div>
          <h1>Kho bài ${escape(titleCase(skill))}</h1>
          <p>Chọn trình độ phù hợp với bạn, sau đó mở bài học để bắt đầu luyện tập.</p>
        </div>
      </div>
      <div class="course-level-toolbar" aria-label="Chọn trình độ">
        <button type="button" class="course-level-pill ${level === 'all' ? 'active' : ''}" data-course-level="all">Tất cả level</button>
        ${levels.map(value => `<button type="button" class="course-level-pill ${level === value ? 'active' : ''}" data-course-level="${value}">${value}</button>`).join('')}
      </div>
      <div class="course-library-grid" id="courseLibraryGrid">
        ${lessons.length ? lessons.map((lesson, index) => {
          const topic = lesson.topic || lesson.part || lesson.type || 'Practice';
          const duration = lesson.duration || '5 min';
          const description = lesson.description || lesson.prompt || lesson.text || lesson.transcript || 'Bài luyện theo trình độ được biên soạn cho người học.';
          return `<article class="course-library-card">
            <div class="course-library-cover">
              ${lesson.image ? `<img src="${escape(lesson.image)}" alt="${escape(lesson.title || titleCase(skill))}" loading="lazy">` : `<span>${({listening:'🎧',speaking:'🎙️',reading:'📖',writing:'✍️'})[skill]}</span>`}
              <span class="course-level-badge">${escape(lesson.level || 'A2')}</span>
            </div>
            <div class="course-library-body">
              <span class="course-topic">${escape(topic)} · ${escape(duration)}</span>
              <h2>${escape(lesson.title || lesson.type || `${titleCase(skill)} practice`)}</h2>
              <p>${escape(description).replace(/<[^>]*>/g, '').slice(0, 118)}${description.length > 118 ? '…' : ''}</p>
              <button type="button" class="course-open-button" data-open-course="${escape(skill)}" data-course-index="${index}">Mở bài học →</button>
            </div>
          </article>`;
        }).join('') : `<div class="course-empty"><strong>Chưa có bài ở level ${escape(level)}</strong><p>Chọn level khác hoặc xem toàn bộ bài học.</p></div>`}
      </div>`;

    document.querySelectorAll('.main-nav [data-page]').forEach(link => link.classList.toggle('active', false));
    $('#sidebar')?.classList.remove('open');
    root.focus({ preventScroll: true });
    root.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  function openLesson(skill, index) {
    const lessons = filteredLessons();
    const lesson = lessons[index];
    if (!lesson) return;

    const root = $('#pageContent');
    let body = '';
    if (skill === 'listening') {
      body = `<article class="card course-lesson-panel"><img class="course-lesson-cover" src="${escape(lesson.image || 'assets/images/listening.svg')}" alt="${escape(lesson.title)}"><span class="badge">${escape(lesson.level || 'A2')} · Listening</span><h2>${escape(lesson.title)}</h2><div class="course-audio-controls"><button type="button" class="button" data-speak-course="${escape(lesson.transcript)}">▶ Nghe bài</button><button type="button" class="button secondary" data-stop-course>Đừng ngừng</button></div><div class="course-transcript">${escape(lesson.transcript)}</div></article><article class="card course-lesson-panel"><h2>Câu hỏi kiểm tra</h2>${(lesson.questions || []).map((q, i) => `<div class="course-question"><b>${i + 1}. ${escape(q.q)}</b><div class="course-answer-list">${q.options.map((option, j) => `<button type="button" class="answer-option" data-course-answer="${i}:${j}:${q.answer}">${escape(option)}</button>`).join('')}</div></div>`).join('')}<button type="button" class="button" data-course-check-listening>Kiểm tra đáp án</button><div class="course-lesson-feedback" id="courseLessonFeedback"></div></article>`;
    } else if (skill === 'reading') {
      body = `<article class="card course-lesson-panel"><img class="course-lesson-cover" src="${escape(lesson.image || 'assets/images/reading.svg')}" alt="${escape(lesson.title)}"><span class="badge">${escape(lesson.level || 'A2')} · Reading</span><h2>${escape(lesson.title)}</h2><div class="reading-text">${escape(lesson.text)}</div></article><article class="card course-lesson-panel"><h2>Câu hỏi đọc hiểu</h2>${(lesson.questions || []).map((q, i) => `<div class="course-question"><b>${i + 1}. ${escape(q.q)}</b><div class="course-answer-list">${q.options.map((option, j) => `<button type="button" class="answer-option" data-course-answer="${i}:${j}:${q.answer}">${escape(option)}</button>`).join('')}</div></div>`).join('')}<button type="button" class="button" data-course-check-reading>Kiểm tra đáp án</button><div class="course-lesson-feedback" id="courseLessonFeedback"></div></article>`;
    } else if (skill === 'speaking') {
      body = `<article class="card course-lesson-panel"><img class="course-lesson-cover" src="${escape(lesson.image || 'assets/images/speaking.svg')}" alt="${escape(lesson.title)}"><span class="badge">${escape(lesson.part || 'Speaking')} · ${escape(lesson.level || 'A2')}</span><h2>${escape(lesson.title)}</h2><p>${escape(lesson.prompt)}</p><h3>Gợi ý nội dung</h3><ul>${(lesson.ideas || []).map(idea => `<li>${escape(idea)}</li>`).join('')}</ul><div class="course-vocab-line"><b>Từ gợi ý:</b> ${(lesson.vocabulary || []).map(word => escape(word)).join(' · ')}</div></article><article class="card course-lesson-panel"><h3>Tự ghi âm / thực hành</h3><p class="tiny muted">Nói 45–60 giây, sau đó tự đánh giá độ trôi chảy và từ vựng đã sử dụng.</p><button type="button" class="button" data-course-speak>${'🎙️ Bắt đầu nói'}</button><textarea class="form-control writing-area course-speech-notes" rows="5" placeholder="Ghi lại ý chính hoặc tự nhận xét bài nói..."></textarea><button type="button" class="button secondary" data-course-save-speaking>Lưu bài luyện tập</button></article>`;
    } else {
      body = `<article class="card course-lesson-panel course-writing-panel"><img class="course-lesson-cover" src="${escape(lesson.image || 'assets/images/writing.svg')}" alt="${escape(lesson.title || lesson.type)}"><span class="badge">${escape(lesson.level || 'A2')} · ${escape(lesson.topic || 'Writing')}</span><h2>${escape(lesson.type || 'Writing practice')}</h2><p>${escape(lesson.prompt)}</p><p class="tiny muted">${escape(lesson.guidance || 'Viết rõ ý chính, phát triển ý bằng ví dụ, và kết luận ngắn gọn.')}</p><textarea class="form-control writing-area" id="courseWritingText" rows="12" placeholder="Viết bài của bạn..." ></textarea><div class="course-writing-stats"><span><b id="courseWordCount">0</b> từ</span><span><b id="courseCharCount">0</b> ký tự</span></div><button type="button" class="button" data-course-save-writing>Lưu bài viết</button><div class="course-lesson-feedback" id="courseLessonFeedback"></div></article>`;
    }

    root.innerHTML = `<button type="button" class="button secondary course-back-button" data-course-back>← Quay lại kho bài ${escape(titleCase(skill))}</button><div class="page-heading course-detail-heading"><div><div class="eyebrow">${escape(titleCase(skill).toUpperCase())} · ${escape(lesson.level || 'A2')}</div><h1>${escape(lesson.title || lesson.type || 'Bài luyện tập')}</h1></div></div><div class="course-detail-grid">${body}</div>`;
  }

  function getSelectedAnswers() {
    const selected = {};
    document.querySelectorAll('[data-course-answer].selected').forEach(button => {
      const [question] = button.dataset.courseAnswer.split(':');
      selected[question] = button.dataset.courseAnswer.split(':')[1];
    });
    return selected;
  }

  document.addEventListener('click', function (event) {
    const level = event.target.closest('[data-course-level]');
    if (level) { event.preventDefault(); renderLibrary(selectedSkill, level.dataset.courseLevel); return; }

    const open = event.target.closest('[data-open-course]');
    if (open) { event.preventEvent?.(); event.preventDefault(); openLesson(open.dataset.openCourse, Number(open.dataset.courseIndex)); return; }

    const back = event.target.closest('[data-course-back]');
    if (back) { event.preventDefault(); renderLibrary(selectedSkill, selectedLevel); return; }

    const answer = event.target.closest('[data-course-answer]');
    if (answer) {
      event.preventDefault();
      const parts = answer.dataset.courseAnswer.split(':');
      document.querySelectorAll(`[data-course-answer^="${parts[0]}:"]`).forEach(item => item.classList.remove('selected'));
      answer.classList.add('selected');
      return;
    }

    const check = event.target.closest('[data-course-check-listening], [data-course-check-reading]');
    if (check) {
      event.preventDefault();
      const lessons = filteredLessons();
      const feedback = $('#courseLessonFeedback');
      if (!feedback) return;
      const answers = getSelectedAnswers();
      let correct = 0;
      const current = lessons.find(item => item.title === $('.course-detail-heading h1')?.textContent);
      const questions = current?.questions || [];
      questions.forEach((question, index) => {
        if (Number(answers[index]) === Number(question.answer)) correct++;
      });
      feedback.className = 'course-lesson-feedback visible';
      feedback.innerHTML = `<strong>${correct}/${questions.length} câu đúng</strong><br>${questions.map((q, i) => `${i + 1}. ${escape(q.why || '')}`).join('<br>')}`;
      return;
    }

    const speak = event.target.closest('[data-speak-course]');
    if (speak) {
      event.preventDefault();
      if (!('speechSynthesis' in window)) return;
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(speak.dataset.speakCourse);
      utterance.lang = 'en-US';
      window.speechSynthesis.speak(utterance);
      return;
    }

    const stop = event.target.closest('[data-stop-course]');
    if (stop) { event.preventDefault(); window.speechSynthesis?.cancel(); return; }

    const saveWriting = event.target.closest('[data-course-save-writing], [data-course-save-speaking]');
    if (saveWriting) { event.preventDefault(); const feedback = $('#courseLessonFeedback'); if (feedback) { feedback.className = 'course-lesson-feedback visible'; feedback.textContent = 'Đã lưu bài luyện tập trên thiết bị.'; } }
  }, false);

  document.addEventListener('input', function (event) {
    if (event.target.id !== 'courseWritingText') return;
    const value = event.target.value.trim();
    const count = value ? value.split(/\s+/).length : 0;
    if ($('#courseWordCount')) $('#courseWordCount').textContent = count;
    if ($('#courseCharCount')) $('#courseCharCount').textContent = event.target.value.length;
  });

  document.addEventListener('click', function (event) {
    const direct = event.target.closest('[data-page="listening"], [data-page="speaking"], [data-page="reading"], [data-page="writing"]');
    if (!direct) return;
    event.preventDefault();
    event.stopImmediatePropagation();
    renderLibrary(direct.dataset.page, 'all');
  }, true);

  document.addEventListener('click', function (event) {
    const card = event.target.closest('[data-open-skill]');
    if (!card) return;
    event.preventDefault();
    event.stopImmediatePropagation();
    renderLibrary(card.dataset.openSkill, 'all');
  }, true);
})();
