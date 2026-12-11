/* Server-rendered pages do not run the Vue auth client. */
fetch('/api/auth/check', {
  credentials: 'same-origin',
  headers: { 'X-XLearning-Visitor': '1' }
}).catch(() => {
  // The page remains usable when the identity check is unavailable.
});
