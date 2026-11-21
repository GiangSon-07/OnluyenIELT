/* Interactive, varied learning activities: matching rounds and sentence-by-sentence dictation. */
(function () {
  'use strict';

  const data = window.IELTData || {};
  const content = () => document.querySelector('#pageContent');
  const escapeHtml = value => String(value ?? '').replace(/[&<>"']/g, ch => ({ '&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;' }[ch]));
  const shuffle = list => {
    const result = list.slice();
    for (let i = result.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [result[i], result[j]] = [result[j], result[i]];
    }
    return result;
  };
  let game = { round: 0, score: 0, streak: 0, pool: [], batch: [], selectedWord: null, matched: new Set(), locked: false, hint: '' };
  let dictation = { index: 0, score: 0, hints: 0, checked: false, order: [] };

  const dictationSentences = [
    'A short walk every day can improve your mood and help you sleep better.',
    'The local library offers free conversation classes every Wednesday.',
    'Many students use short breaks to stay focused while they study.',
    'Cycling to work can save money and reduce air pollution.',
    'Our community garden grows fresh vegetables for local families.',
    'A reliable source helps readers check important information.',
    'Good communication makes teamwork easier and more effective.',
    'The museum will open a new exhibition about local history.',
    'Drinking enough water is a simple part of a healthy routine.',
    'Online tools allow learners to practise English at their own pace.',
    'Public transport is convenient when roads are busy.',
    'Small changes can contribute to a cleaner neighbourhood.'
  ];

  function vocabularyPool() {
    const source = Array.isArray(data.vocabulary) ? data.vocabulary : [];
    const seen = new Set();
    return source.filter(item => {
      if (!item || !item.word || !item.meaning) return false;
      const key = String(item.word).toLowerCase();
      if (seen.has(key)) return false;
      seen.add(key);
      return true;
    }).map(item => ({ word: String(item.word), meaning: String(item.meaning), topic: item.topic || 'Vocabulary' }));
  }

  function beginRound() {
    let source = game.pool.filter(item => !game.batch.some(old => old.word === item.word));
    if (source.length < 4) {
      source = game.pool.slice();
      if (game.batch.length && source.length > 4) source = source.filter(item => !game.batch.some(old => old.word === item.word));
    }
    if (source.length < 4) source = game.pool.slice();
    game.batch = shuffle(source).slice(0, Math.min(4, source.length));
    game.selectedWord = null;
    game.matched = new Set();
    game.locked = false;
    game.hint = '';
    game.round++;
    renderGame();
  }

  function tileHint(item, side) {
    if (side === 'word') return `Từ này có ${item.word.trim().split(/\s+/).length} phần${item.topic ? ` · chủ đề ${item.topic}` : ''}.`;
    const first = item.meaning.trim().charAt(0).toLocaleLowerCase('vi');
    return `Nghĩa bắt đầu bằng “${first}” và có ${item.meaning.trim().split(/\s+/).length} từ.`;
  }

  function renderGame() {
    const root = content();
    if (!root) return;
    if (!game.pool.length) game.pool = vocabularyPool();
    if (game.batch.length < 4 && game.pool.length >= 4) {
      const source = shuffle(game.pool).slice(0, 4);
      game.batch = source;
    }
    const definitions = shuffle(game.batch.map((item, index) => ({ item, index })));
    root.innerHTML = `
      <div class="page-heading"><div><div class="eyebrow">GAME CENTER · VOCABULARY</div><h1>Nối từ — thử thách theo lượt</h1><p>Nối 4 cặp đúng để mở lượt mới. Chọn nút gợi ý khi cần trợ giúp; mỗi lượt sẽ xáo trộn từ và nghĩa.</p></div></div>
      <section class="card activity-card matching-game" aria-labelledby="matchingTitle">
        <div class="activity-topline"><div><span class="badge">🎮 Lượt ${game.round || 1}</span><h2 id="matchingTitle">Ghép nghĩa chính xác</h2></div><div class="game-score"><span>⭐ Điểm</span><strong id="matchScore">${game.score}</strong><span>🔥 Chuỗi ${game.streak}</span></div></div>
        <div class="match-progress" aria-label="Tiến độ lượt"><span style="width:${game.matched.size * 25}%"></span></div>
        <p class="tiny muted">Đã ghép ${game.matched.size}/4 · Mẹo: ghép từ Anh với nghĩa tiếng Việt tương ứng.</p>
        <div class="match-columns">
          <div class="match-column" aria-label="Các từ tiếng Anh">${game.batch.map((item, index) => `<div class="match-option-row ${game.matched.has(index) ? 'is-matched' : ''}"><button type="button" class="match-tile ${game.selectedWord === index ? 'selected' : ''} ${game.matched.has(index) ? 'done' : ''}" data-match-word="${index}" ${game.matched.has(index) || game.locked ? 'disabled' : ''}>${escapeHtml(item.word)}<small>${escapeHtml(item.topic)}</small></button><button type="button" class="match-hint" data-match-hint="word:${index}" aria-label="Gợi ý cho từ ${escapeHtml(item.word)}">?</button></div>`).join('')}</div>
          <div class="match-column" aria-label="Các nghĩa tiếng Việt">${definitions.map(({ item, index }) => `<div class="match-option-row ${game.matched.has(index) ? 'is-matched' : ''}"><button type="button" class="match-tile ${game.matched.has(index) ? 'done' : ''}" data-match-meaning="${index}" ${game.matched.has(index) || game.locked ? 'disabled' : ''}>${escapeHtml(item.meaning)}</button><button type="button" class="match-hint" data-match-hint="meaning:${index}" aria-label="Gợi ý cho nghĩa ${escapeHtml(item.meaning)}">?</button></div>`).join('')}</div>
        </div>
        <div id="matchFeedback" class="activity-feedback ${game.hint ? 'is-visible' : ''}" aria-live="polite">${game.hint || 'Chọn một từ, rồi chọn nghĩa phù hợp.'}</div>
        <div class="activity-actions"><button type="button" class="button secondary" data-match-action="restart">🔀 Đổi bộ từ</button><button type="button" class="button" data-match-action="next" ${game.matched.size < 4 ? 'disabled' : ''}>Lượt tiếp theo →</button></div>
      </section>`;
    root.querySelector('.main-nav [data-page="games"]')?.classList.add('active');
  }

  function matchChoice(side, index) {
    if (game.locked || game.matched.has(index)) return;
    if (side === 'word') {
      game.selectedWord = index;
      game.hint = `Đã chọn “${game.batch[index].word}”. Tiếp theo, chọn nghĩa tiếng Việt.`;
      renderGame();
      return;
    }
    if (game.selectedWord === null) {
      game.hint = 'Hãy chọn một từ tiếng Anh trước khi chọn nghĩa.';
      renderGame();
      return;
    }
    const wordIndex = game.selectedWord;
    const word = game.batch[wordIndex];
    const meaning = game.batch[index];
    if (wordIndex === index) {
      game.matched.add(index);
      game.score += 10;
      game.streak++;
      game.hint = `✅ Chính xác! “${word.word}” nghĩa là “${word.meaning}”. +10 điểm.`;
      game.selectedWord = null;
      if (game.matched.size === 4) {
        game.score += 20;
        game.hint = `🎉 Hoàn thành lượt! Bạn ghép đúng cả 4 cặp và nhận thêm 20 điểm thưởng.`;
        game.locked = true;
      }
    } else {
      game.streak = 0;
      const first = word.meaning.trim().charAt(0).toLocaleLowerCase('vi');
      game.hint = `Chưa khớp. Gợi ý: nghĩa của “${word.word}” bắt đầu bằng chữ “${first}”. Hãy thử lựa chọn khác hoặc dùng nút ? để xem gợi ý từng ô.`;
      game.selectedWord = null;
    }
    renderGame();
  }

  function showTileHint(token) {
    const [side, rawIndex] = token.split(':');
    const index = Number(rawIndex);
    const item = game.batch[index];
    if (!item) return;
    game.hint = `💡 ${side === 'word' ? item.word : item.meaning}: ${tileHint(item, side)} ${side === 'word' ? `Nghĩa tiếng Việt là “${item.meaning}”.` : `Từ tiếng Anh tương ứng bắt đầu bằng “${item.word.charAt(0).toUpperCase()}”.`}`;
    renderGame();
  }

  function normalise(text) {
    return String(text || '').toLocaleLowerCase('en').replace(/[’']/g, "'").replace(/[^\p{L}\p{N}'\s]/gu, ' ').replace(/\s+/g, ' ').trim();
  }

  function startDictation() {
    const root = content();
    if (!root) return;
    if (!dictation.order.length) dictation.order = shuffle(dictationSentences.map((_, index) => index));
    renderDictation();
  }

  function currentSentence() {
    if (!dictation.order.length) dictation.order = shuffle(dictationSentences.map((_, index) => index));
    return dictationSentences[dictation.order[dictation.index % dictation.order.length]];
  }

  function renderDictation() {
    const root = content();
    if (!root) return;
    const sentence = currentSentence();
    const words = sentence.split(/\s+/);
    const hint = dictation.hints === 0
      ? ''
      : dictation.hints === 1
        ? `Câu có ${words.length} từ. Từ đầu tiên bắt đầu bằng “${words[0].charAt(0)}”.`
        : `Gợi ý nâng cao: ${words[0]} ${words.length > 1 ? words[1] : ''} … (${words.length} từ tất cả).`;
    root.innerHTML = `
      <div class="page-heading"><div><div class="eyebrow">LISTENING · DICTATION</div><h1>Nghe và chép — câu tiếp nối</h1><p>Nghe từng câu, nhập lại chính tả rồi mở gợi ý từng bước nếu cần.</p></div></div>
      <section class="card activity-card dictation-game" aria-labelledby="dictationTitle">
        <div class="activity-topline"><div><span class="badge">🎧 Câu ${dictation.index + 1}</span><h2 id="dictationTitle">${escapeHtml('Nghe kỹ từng từ')}</h2></div><div class="game-score"><span>⭐ Điểm</span><strong>${dictation.score}</strong><span>Gợi ý ${dictation.hints}/2</span></div></div>
        <div class="dictation-player"><div class="audio-orb" aria-hidden="true">🔊</div><div><strong>Nghe câu tiếng Anh</strong><small>Âm thanh được đọc bằng giọng tổng hợp của trình duyệt.</small></div><button type="button" class="button" data-dictation-action="play">▶ Nghe câu</button></div>
        <label class="form-label" for="dictationAnswer">Bạn nghe được gì?</label>
        <textarea id="dictationAnswer" class="form-control writing-area" rows="3" placeholder="Nhập nguyên câu tiếng Anh ở đây…" ${dictation.checked ? 'disabled' : ''}></textarea>
        <div class="dictation-hints" aria-live="polite">${hint ? `<span>💡 ${escapeHtml(hint)}</span>` : '<span>Chưa dùng gợi ý — bạn có thể nghe lại trước khi trả lời.</span>'}</div>
        <div id="dictationFeedback" class="activity-feedback ${dictation.checked ? 'is-visible' : ''}" aria-live="polite">${dictation.checked ? 'Câu đã được kiểm tra. Xem phản hồi rồi tiếp tục.' : 'Mỗi câu đúng được 15 điểm. Thử nghe lại trước khi mở gợi ý nhé!'}</div>
        <div class="activity-actions"><button type="button" class="button secondary" data-dictation-action="hint" ${dictation.hints >= 2 || dictation.checked ? 'disabled' : ''}>💡 Gợi ý (${dictation.hints}/2)</button><button type="button" class="button" data-dictation-action="check" ${dictation.checked ? 'disabled' : ''}>Kiểm tra câu ✓</button><button type="button" class="button secondary" data-dictation-action="next" ${dictation.checked ? '' : 'disabled'}>Câu tiếp theo →</button></div>
      </section>`;
    root.querySelector('.main-nav [data-page="dictation"]')?.classList.add('active');
  }

  function playSentence() {
    if (!('speechSynthesis' in window)) {
      setDictationFeedback('Trình duyệt này chưa hỗ trợ phát giọng nói. Bạn vẫn có thể thử nhập câu.', '');
      return;
    }
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(currentSentence());
    utterance.lang = 'en-US';
    utterance.rate = 0.88;
    window.speechSynthesis.speak(utterance);
  }

  function setDictationFeedback(message, state) {
    const el = document.querySelector('#dictationFeedback');
    if (!el) return;
    el.textContent = message;
    el.className = `activity-feedback is-visible ${state || ''}`;
  }

  function checkDictation() {
    const field = document.querySelector('#dictationAnswer');
    if (!field) return;
    const expected = currentSentence();
    const answer = field.value;
    dictation.checked = true;
    renderDictation();
    const expectedNormal = normalise(expected);
    const answerNormal = normalise(answer);
    if (answerNormal === expectedNormal) {
      dictation.score += Math.max(5, 15 - dictation.hints * 3);
      setDictationFeedback(`✅ Tuyệt vời! Bạn chép chính xác: “${expected}”${dictation.hints ? ` · Điểm câu này: ${15 - dictation.hints * 3}` : ' · +15 điểm'}.`, 'is-correct');
    } else {
      const expectedWords = expectedNormal.split(' ');
      const givenWords = answerNormal.split(' ');
      let correctPrefix = 0;
      while (correctPrefix < Math.min(expectedWords.length, givenWords.length) && expectedWords[correctPrefix] === givenWords[correctPrefix]) correctPrefix++;
      const nextWord = expectedWords[correctPrefix] || expectedWords[expectedWords.length - 1] || '';
      setDictationFeedback(`Gần đúng! Bạn viết đúng ${correctPrefix}/${expectedWords.length} từ đầu câu. Nghe lại và thử câu này lần nữa. Gợi ý: từ tiếp theo bắt đầu bằng “${nextWord.charAt(0)}”.`, 'is-try-again');
      dictation.checked = false;
      const answerField = document.querySelector('#dictationAnswer');
      if (answerField) answerField.value = answer;
      document.querySelector('[data-dictation-action="check"]')?.removeAttribute('disabled');
      document.querySelector('[data-dictation-action="next"]')?.setAttribute('disabled', '');
    }
  }

  function route(id) {
    const root = content();
    if (!root) return;
    document.querySelectorAll('.main-nav [data-page]').forEach(link => link.classList.toggle('active', link.dataset.page === id));
    document.querySelector('#sidebar')?.classList.remove('open');
    if (id === 'games') {
      game = { round: 0, score: 0, streak: 0, pool: vocabularyPool(), batch: [], selectedWord: null, matched: new Set(), locked: false, hint: '' };
      beginRound();
    } else {
      dictation = { index: 0, score: 0, hints: 0, checked: false, order: shuffle(dictationSentences.map((_, index) => index)) };
      renderDictation();
    }
    root.focus({ preventScroll: true });
    root.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  document.addEventListener('click', function (event) {
    const nav = event.target.closest('.main-nav [data-page="games"], .main-nav [data-page="dictation"]');
    if (nav) {
      event.preventDefault();
      event.stopImmediatePropagation();
      route(nav.dataset.page);
      return;
    }
    const word = event.target.closest('[data-match-word]');
    if (word) { event.preventDefault(); matchChoice('word', Number(word.dataset.matchWord)); return; }
    const meaning = event.target.closest('[data-match-meaning]');
    if (meaning) { event.preventDefault(); matchChoice('meaning', Number(meaning.dataset.matchMeaning)); return; }
    const hint = event.target.closest('[data-match-hint]');
    if (hint) { event.preventDefault(); showTileHint(hint.dataset.matchHint); return; }
    const gameAction = event.target.closest('[data-match-action]');
    if (gameAction) {
      event.preventDefault();
      if (gameAction.dataset.matchAction === 'restart') beginRound();
      if (gameAction.dataset.matchAction === 'next' && game.matched.size === 4) beginRound();
      return;
    }
    const action = event.target.closest('[data-dictation-action]');
    if (!action) return;
    event.preventDefault();
    switch (action.dataset.dictationAction) {
      case 'play': playSentence(); break;
      case 'hint':
        if (dictation.hints < 2 && !dictation.checked) { dictation.hints++; renderDictation(); }
        break;
      case 'check': checkDictation(); break;
      case 'next':
        if (dictation.checked) { dictation.index++; dictation.hints = 0; dictation.checked = false; renderDictation(); }
        break;
    }
  }, true);

  document.addEventListener('keydown', function (event) {
    if (event.key !== 'Enter' || event.target.id !== 'dictationAnswer' || event.shiftKey) return;
    event.preventDefault();
    document.querySelector('[data-dictation-action="check"]')?.click();
  }, true);

  // Use the site's existing activity routes without modifying its core app renderer.
  document.addEventListener('click', function (event) {
    const link = event.target.closest('[data-page="games"], [data-page="dictation"]');
    if (!link || link.closest('.main-nav')) return;
    event.preventDefault();
    event.stopImmediatePropagation();
    route(link.dataset.page);
  }, true);
})();
