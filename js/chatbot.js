/* Preserve the existing demo chatbot configuration and lazily start the PUPPY widget. */
(function () {
  'use strict';

  window.IELTData = window.IELTData || {};
  window.IELTData.chatbot = window.IELTData.chatbot || {
    demo: true,
    notice: 'Trợ lý hiện đang ở chế độ demo. Để dùng AI thật, cần triển khai API backend an toàn; không đặt API key trong trình duyệt.'
  };

  // This is a progressive enhancement: the existing learning app remains usable
  // even when Three.js or the PUPPY module cannot be fetched.
  const startPuppy = () => import('./main.js').catch((error) => {
    console.error('[PUPPY AI] Không thể khởi động tiện ích:', error);
  });

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', startPuppy, { once: true });
  } else {
    startPuppy();
  }
})();
