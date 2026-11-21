/* Reliable fallback routing for prominent home-page lesson calls to action. */
(function () {
  'use strict';

  function routeButton(button) {
    const text = (button.textContent || '').trim().toLocaleLowerCase('vi');
    const card = button.closest('.skill-card');
    let page = '';

    if (card && /bắt đầu|luyện tập|học ngay/.test(text)) {
      const skill = (card.querySelector('h3')?.textContent || '').trim().toLowerCase();
      page = ({ listening: 'listening', speaking: 'speaking', reading: 'reading', writing: 'writing' })[skill] || '';
    } else if (/luyện\s*4\s*kỹ\s*năng|xem tất cả/.test(text)) {
      page = 'skills';
    } else if (/bắt đầu học|bắt đầu ngay|bắt đầu/.test(text)) {
      page = 'skills';
    }

    if (!page) return false;
    const destination = document.querySelector(`[data-page="${page}"]`);
    if (!destination || destination === button) return false;
    destination.click();
    return true;
  }

  document.addEventListener('click', function (event) {
    const button = event.target.closest('button, a, [role="button"]');
    if (!button || button.closest('[data-page]') || button.matches('[data-page]')) return;
    if (!routeButton(button)) return;
    event.preventDefault();
    event.stopImmediatePropagation();
  }, true);
})();
