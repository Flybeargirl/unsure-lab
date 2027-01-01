/**
 * UNSURE LAB 7.2.1 · Pure-Frontend Zero-Backend Social Fission Engine
 * - Couple / Friend Mutual Quiz Editor (URL-encoded JSON with strict schema guard)
 * - Blind MBTI Friend Review (?mode=blind_mbti)
 * - Universal Dual Comparison URL codec (?q=...&v=...&n=...)
 */
(function () {
  function b64Encode(obj) {
    const json = JSON.stringify(obj);
    const bytes = new TextEncoder().encode(json);
    let bin = '';
    bytes.forEach(b => { bin += String.fromCharCode(b); });
    return btoa(bin).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
  }

  function b64Decode(str) {
    try {
      if (typeof str !== 'string' || !str || str.length > 16000) return null;
      const pad = str.replace(/-/g, '+').replace(/_/g, '/');
      const bin = atob(pad);
      const bytes = new Uint8Array(bin.length);
      for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
      return JSON.parse(new TextDecoder().decode(bytes));
    } catch (_) {
      return null;
    }
  }

  function cleanText(raw, maxLen, fallback) {
    const s = String(raw == null ? '' : raw)
      .replace(/<(script|style)[\s\S]*?<\/\1>/gi, '')
      .replace(/<[^>]*>/g, '')
      .replace(/[\x00-\x1F\x7F]/g, '')
      .trim()
      .slice(0, maxLen);
    return s || fallback;
  }

  function validateChallengePayload(payload) {
    if (!payload || typeof payload !== 'object' || Array.isArray(payload)) return null;
    if (!Array.isArray(payload.questions)) return null;
    if (payload.questions.length < 1 || payload.questions.length > 30) return null;

    const validQs = [];
    for (let i = 0; i < payload.questions.length; i++) {
      const item = payload.questions[i];
      if (!item || typeof item !== 'object' || Array.isArray(item)) return null;
      const qText = cleanText(item.q, 140, '');
      if (!qText) return null;
      if (!Array.isArray(item.opts) || item.opts.length < 2 || item.opts.length > 6) return null;
      const opts = [];
      for (let j = 0; j < item.opts.length; j++) {
        if (typeof item.opts[j] !== 'string') return null;
        const optText = cleanText(item.opts[j], 60, '');
        if (!optText) return null;
        opts.push(optText);
      }
      const ans = Number(item.ans);
      if (!Number.isInteger(ans) || ans < 0 || ans >= opts.length) return null;
      validQs.push({ q: qText, opts, ans });
    }

    return {
      title: cleanText(payload.title, 60, '好友默契大考'),
      author: cleanText(payload.author || payload.creator, 20, '好友'),
      questions: validQs
    };
  }

  function parseScores(raw, fallback) {
    if (typeof raw !== 'string' || !raw.trim()) return fallback.slice();
    const parts = raw.split(',').slice(0, 12).map(n => Number(n));
    if (!parts.length || parts.some(n => !Number.isFinite(n))) return fallback.slice();
    return parts.map(n => Math.max(0, Math.min(100, Math.round(n))));
  }

  window.SocialEngine = {
    encodePayload: b64Encode,
    decodePayload: b64Decode,
    validateChallengePayload,

    buildCompareUrl(quizId, scores, nick) {
      const base = location.href.split('?')[0].split('#')[0];
      const v = (scores || []).map(s => Math.round(s)).join(',');
      return `${base}?q=${encodeURIComponent(quizId)}&v=${encodeURIComponent(v)}&n=${encodeURIComponent(nick || 'Biubiu')}`;
    },

    buildChallengeUrl(challengeObj) {
      const base = location.href.split('?')[0].split('#')[0];
      return `${base}?mode=challenge&d=${encodeURIComponent(b64Encode(challengeObj))}`;
    },

    buildBlindMbtiUrl(nick, selfScores) {
      const base = location.href.split('?')[0].split('#')[0];
      const v = (selfScores || [28, 82, 24, 78, 72]).map(s => Math.round(s)).join(',');
      return `${base}?mode=blind_mbti&n=${encodeURIComponent(nick || 'Biubiu')}&v=${encodeURIComponent(v)}`;
    },

    parseUrlIntent() {
      const params = new URLSearchParams(location.search);
      const mode = params.get('mode');
      if (mode === 'challenge') {
        const rawD = params.get('d');
        if (!rawD) return { type: 'challenge_invalid' };
        const decoded = b64Decode(rawD);
        const valid = validateChallengePayload(decoded);
        if (valid) return { type: 'challenge', payload: valid };
        return { type: 'challenge_invalid' };
      }
      if (mode === 'blind_mbti') {
        const scores = parseScores(params.get('v'), [28, 82, 24, 78, 72]);
        return { type: 'blind_mbti', nick: cleanText(params.get('n'), 20, 'Biubiu'), selfScores: scores };
      }
      if (params.get('q') && params.get('v')) {
        return {
          type: 'compare',
          quizId: cleanText(params.get('q'), 64, ''),
          friendScores: parseScores(params.get('v'), [50, 50, 50]),
          friendNick: cleanText(params.get('n'), 20, '好友')
        };
      }
      return null;
    }
  };
})();
