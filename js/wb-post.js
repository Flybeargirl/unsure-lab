/* UNSURE LAB 5.1 · Post-hook for WorkBuddy Pure-Data Pack Merge (Strict CSP External Script) */
(function () {
  const wbRaw = window.UNSURE_QUIZZES || [];
  window.UNSURE_QUIZZES = window._LUMI_NATIVE_Q || [];
  if (typeof window.mergeWorkBuddyPack === 'function') {
    window.mergeWorkBuddyPack(wbRaw);
  }
})();
