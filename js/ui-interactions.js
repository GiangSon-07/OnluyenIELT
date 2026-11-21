/* Stable skill navigation: show a clear chooser, then delegate selected skill to the course library. */
(function () {
  'use strict';

  const skills = [
    { id: 'listening', title: 'Listening', description: 'Luyện nghe hội thoại và bài nói ngắn.', icon: '🎧' },
    { id: 'speaking', title: 'Speaking', description: 'Luyện nói, ghi âm và tự đánh giá.', icon: '🎙️' },
    { id: 'reading', title: 'Reading', description: 'Đọc hiểu bài viết theo cấp độ.', icon: '📖' },
    { id: 'writing', title: 'Writing', description: 'Luyện viết đoạn văn và bài luận.', icon: '✍️' }
  ];

  function openSkillChooser() {
    const content = document.querySelector('#pageContent');
    if (!content) return;

    content.innerHTML = `
      <div class="page-heading">
        <div><div class="eyebrow">LUYỆN TẬP</div><h1>Luyện 4 kỹ năng</h1><p>Chọn kỹ năng bạn muốn luyện. Bài học được phân theo cấp độ và có thể mở bất cứ lúc nào.</p></div>
      </div>
      <div class="skill-picker" aria-label="Chọn kỹ năng">
        ${skills.map(skill => `
          <button type="button" class="skill-picker-card" data-open-skill="${skill.id}">
            <span class="skill-picker-icon" aria-hidden="true">${skill.icon}</span>
            <span><strong>${skill.title}</strong><small>${skill.description}</small></span>
            <span class="skill-picker-arrow" aria-hidden="true">→</span>
          </button>`).join('')}
      </div>`;

    document.querySelectorAll('.main-nav [data-page]').forEach(link => {
      link.classList.toggle('active', link.dataset.page === 'skills');
    });
    document.querySelector('#sidebar')?.classList.remove('open');
    content.focus({ preventScroll: true });
    content.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  function openSkill(id) {
    const link = document.querySelector(`.main-nav [data-page="${id}"]`);
    if (link) link.click();
  }

  document.addEventListener('click', function (event) {
    const skillCard = event.target.closest('[data-open-skill]');
    if (skillCard) {
      event.preventDefault();
      event.stopImmediatePropagation();
      openSkill(skillCard.dataset.openSkill);
      return;
    }

    const pageLink = event.target.closest('[data-page="skills"]');
    if (pageLink) {
      event.preventDefault();
      event.stopImmediatePropagation();
      openSkillChooser();
      return;
    }

    // Route dashboard links such as “Xem tất cả” through the same skill chooser.
    const action = event.target.closest('a, button, [role="button"]');
    if (!action || action.closest('[data-page]')) return;
    const label = (action.textContent || '').trim().toLocaleLowerCase('vi');
    if (/^(xem tất cả|luyện 4 kỹ năng|bắt đầu học|bắt đầu ngay)$/.test(label)) {
      event.preventDefault();
      event.stopImmediatePropagation();
      openSkillChooser();
    }
  }, true);
})();
