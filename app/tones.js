// Hebrew has no tones. The engine's tone tools (from the Thai course) stay switched off: check()
// never finds a tone, so no tone breakdown is shown. Stress and sound-pair drills come in Phase 4.
(function () {
  const api = {
    check: () => null,
    CONTRASTS: [], SOUNDS: [],
    CHART: { rows: {}, cols: [] },
    SIGN_NAMES: {}, CLASS_NAMES: {}, MARK_NAMES: {},
  };
  if (typeof window !== 'undefined') window.TONES = api;
  if (typeof module !== 'undefined') module.exports = api;
})();
