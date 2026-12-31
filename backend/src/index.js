/**
 * UNSURE LAB 4.0 · Cloudflare Workers API (Optional Enhancement)
 * Endpoints:
 *  POST /api/events        -> record anonymous completion
 *  GET  /api/norms/:quizId -> fetch anonymous population averages
 *  POST /api/share         -> create short share code
 *  GET  /api/s/:code       -> resolve short share code
 */
const CORS = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
  'Access-Control-Allow-Headers': 'Content-Type'
};

function json(data, status = 200) {
  return new Response(JSON.stringify(data), {
    status,
    headers: { 'Content-Type': 'application/json; charset=utf-8', ...CORS }
  });
}

export default {
  async fetch(request, env) {
    if (request.method === 'OPTIONS') return new Response(null, { headers: CORS });
    const url = new URL(request.url);

    if (request.method === 'POST' && url.pathname === '/api/events') {
      const body = await request.json().catch(() => ({}));
      if (!body.quizId || !Array.isArray(body.scores)) return json({ error: 'invalid payload' }, 400);
      await env.DB.prepare('INSERT INTO quiz_completions (quiz_id, result_key, scores_json) VALUES (?, ?, ?)')
        .bind(String(body.quizId), String(body.resultKey || ''), JSON.stringify(body.scores))
        .run();
      return json({ ok: true });
    }

    if (request.method === 'GET' && url.pathname.startsWith('/api/norms/')) {
      const quizId = decodeURIComponent(url.pathname.slice('/api/norms/'.length));
      const { results } = await env.DB.prepare('SELECT scores_json FROM quiz_completions WHERE quiz_id = ? ORDER BY id DESC LIMIT 500')
        .bind(quizId)
        .all();
      return json({ quizId, sampleCount: results.length });
    }

    if (request.method === 'POST' && url.pathname === '/api/share') {
      const body = await request.json().catch(() => ({}));
      const code = Math.random().toString(36).slice(2, 9);
      await env.DB.prepare('INSERT INTO short_shares (code, payload_json) VALUES (?, ?)')
        .bind(code, JSON.stringify(body))
        .run();
      return json({ code });
    }

    if (request.method === 'GET' && url.pathname.startsWith('/api/s/')) {
      const code = url.pathname.slice('/api/s/'.length);
      const row = await env.DB.prepare('SELECT payload_json FROM short_shares WHERE code = ?').bind(code).first();
      if (!row) return json({ error: 'not found' }, 404);
      return json(JSON.parse(row.payload_json));
    }

    return json({ service: 'UNSURE LAB 4.0 API', status: 'online' });
  }
};
