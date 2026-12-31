/**
 * UNSURE LAB 4.0 · Pure-Frontend Zero-Backend Social Fission Engine
 * - Couple / Friend Mutual Quiz Editor (URL-encoded JSON)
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
      const pad = str.replace(/-/g, '+').replace(/_/g, '/');
      const bin = atob(pad);
      const bytes = new Uint8Array(bin.length);
      for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
      return JSON.parse(new TextDecoder().decode(bytes));
    } catch (_) {
      return null;
    }
  }

  window.SocialEngine = {
    encodePayload: b64Encode,
    decodePayload: b64Decode,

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
      if (mode === 'challenge' && params.get('d')) {
        const payload = b64Decode(params.get('d'));
        if (payload && payload.questions) return { type: 'challenge', payload };
      }
      if (mode === 'blind_mbti') {
        const scores = (params.get('v') || '28,82,24,78,72').split(',').map(Number);
        return { type: 'blind_mbti', nick: params.get('n') || 'Biubiu', selfScores: scores };
      }
      if (params.get('q') && params.get('v')) {
        return {
          type: 'compare',
          quizId: params.get('q'),
          friendScores: params.get('v').split(',').map(Number),
          friendNick: params.get('n') || '好友'
        };
      }
      return null;
    }
  };
})();
