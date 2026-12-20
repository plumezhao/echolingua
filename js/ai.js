// ============================================================
// AI: Gemini API 封装（支持内容/输入哈希缓存、超时控制与自动重试）
// 兼容原有 callGemini({ prompt, mode, cacheNamespace, retries, timeoutMs }) 调用
// 兼容 Interactions API (outputs) 与 generateContent (candidates)，自动跳过思考片段
// ============================================================
import { DB, getApiKey } from './storage.js';

export function hashText(str = '') {
  const s = String(str || '');
  let h = 2166136261;
  for (let i = 0; i < s.length; i++) {
    h ^= s.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return `h_${(h >>> 0).toString(16)}`;
}

export function getAiCache(cacheNamespace, cacheKeyInput) {
  const cacheKey = `${cacheNamespace}:${hashText(cacheKeyInput)}`;
  return DB.state.aiCache?.[cacheKey] || null;
}

function extractGeminiText(data) {
  if (!data || typeof data !== 'object') return '';

  // 1. Interactions API: data.outputs（优先取 type === 'text'，跳过 thought 思考片段）
  if (Array.isArray(data.outputs) && data.outputs.length) {
    const typedTexts = data.outputs
      .filter((o) => o && o.type === 'text' && typeof o.text === 'string' && o.text.trim())
      .map((o) => o.text);
    if (typedTexts.length) return typedTexts.join('\n').trim();

    const nonThoughtTexts = [];
    for (const o of data.outputs) {
      if (!o || o.type === 'thought') continue;
      if (typeof o.text === 'string' && o.text.trim()) {
        nonThoughtTexts.push(o.text);
      } else if (Array.isArray(o.content)) {
        for (const c of o.content) {
          if (c && c.type !== 'thought' && typeof c.text === 'string' && c.text.trim()) {
            nonThoughtTexts.push(c.text);
          }
        }
      }
    }
    if (nonThoughtTexts.length) return nonThoughtTexts.join('\n').trim();

    // 兜底：从后往前找最后一个含 text 的 output
    for (let i = data.outputs.length - 1; i >= 0; i--) {
      const t = data.outputs[i]?.text;
      if (typeof t === 'string' && t.trim()) return t.trim();
    }
  }

  // 2. generateContent API: data.candidates（跳过 thought 思考 part）
  const parts = data.candidates?.[0]?.content?.parts;
  if (Array.isArray(parts) && parts.length) {
    const normalParts = parts
      .filter((p) => p && !p.thought && typeof p.text === 'string' && p.text.trim())
      .map((p) => p.text);
    if (normalParts.length) return normalParts.join('\n').trim();

    const anyParts = parts
      .filter((p) => p && typeof p.text === 'string' && p.text.trim())
      .map((p) => p.text);
    if (anyParts.length) return anyParts.join('\n').trim();
  }

  return '';
}

export async function callGemini({
  prompt,
  mode = 'realtime',
  cacheNamespace = 'gen',
  cacheKeyInput = null,
  forceRefresh = false,
  retries = 1,
  timeoutMs = 20000
}) {
  const useCache = mode === 'content' || mode === 'hash';
  const hashBasis = cacheKeyInput !== null ? String(cacheKeyInput) : String(prompt || '');
  const cacheKey = `${cacheNamespace}:${hashText(hashBasis)}`;

  // 命中缓存时即使离线也能直接返回历史批改/生成结果
  if (useCache && !forceRefresh && DB.state.aiCache?.[cacheKey]) {
    return { text: DB.state.aiCache[cacheKey].data, cached: true, cacheKey };
  }

  const key = getApiKey();
  if (!key) throw new Error('尚未填写 Gemini API Key，请先在右上角 ⚙️ 设置中填写。');
  if (!navigator.onLine) throw new Error('当前处于离线状态，无法调用 Gemini AI（已缓存内容仍可离线查看）。');

  const { geminiModel, geminiEndpoint } = DB.state.settings;
  const endpoint = String(geminiEndpoint || '');
  let lastErr = null;

  for (let attempt = 0; attempt <= retries; attempt++) {
    const ctrl = new AbortController();
    const timer = setTimeout(() => ctrl.abort(), timeoutMs);
    try {
      const isInteractions = endpoint.includes('/interactions');
      const body = isInteractions
        ? { model: geminiModel, input: prompt }
        : { contents: [{ parts: [{ text: prompt }] }] };
      const url = isInteractions
        ? endpoint
        : `https://generativelanguage.googleapis.com/v1beta/models/${geminiModel}:generateContent`;

      const res = await fetch(url, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'x-goog-api-key': key },
        body: JSON.stringify(body),
        signal: ctrl.signal
      });
      clearTimeout(timer);

      if (!res.ok) {
        if (res.status === 401 || res.status === 403) {
          const authErr = new Error(`HTTP ${res.status}：API Key 无效或无权限，请在 ⚙️ 设置中检查。`);
          authErr.noRetry = true;
          throw authErr;
        }
        if (res.status === 429) {
          throw new Error('HTTP 429：请求过于频繁或额度不足，请稍后重试。');
        }
        throw new Error(`HTTP ${res.status}：请检查 API Key、模型名（${geminiModel}）或接口地址。`);
      }

      const data = await res.json();
      const text = extractGeminiText(data);
      if (!text) {
        throw new Error('AI 未返回有效文本内容，请点击重试。');
      }

      if (useCache) {
        DB.state.aiCache[cacheKey] = { data: text, at: Date.now() };
        await DB.save();
      }
      return { text, cached: false, cacheKey };
    } catch (err) {
      clearTimeout(timer);
      if (err?.noRetry) throw err;
      const isTimeout = err?.name === 'AbortError';
      lastErr = isTimeout
        ? new Error(`AI 请求超时（单次等待 ${Math.round(timeoutMs / 1000)} 秒），请检查网络后点击重试。`)
        : err;
      if (attempt < retries) {
        await new Promise((r) => setTimeout(r, 600 * (attempt + 1)));
      }
    }
  }
  throw lastErr;
}