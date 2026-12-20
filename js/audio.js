// ============================================================
// AUDIO: 三级优先级防卡死音频引擎
// ① 清单内预生成 data/audio/{lexemeId}.mp3 → ② 可选在线发音 → ③ 本机 speechSynthesis (en-US / ms-MY)
// ============================================================
import { AUDIO_MANIFEST } from '../data/audio/manifest.js';

const AUDIO_MANIFEST_SET = new Set(AUDIO_MANIFEST);

class AudioManager {
  constructor() {
    this.ctx = null;
    this.activeAudio = null;
    this.voices = [];
    if ('speechSynthesis' in window) {
      const load = () => { this.voices = window.speechSynthesis.getVoices() || []; };
      load();
      window.speechSynthesis.onvoiceschanged = load;
    }
  }

  listVoices(lang) {
    const all = (window.speechSynthesis?.getVoices?.() || this.voices || []);
    if (lang === 'en') {
      const us = all.filter((v) => v.lang.toLowerCase().startsWith('en-us'));
      return us.length ? us : all.filter((v) => v.lang.toLowerCase().startsWith('en'));
    }
    const ms = all.filter((v) => v.lang.toLowerCase().startsWith('ms'));
    return ms.length ? ms : all.filter((v) => v.lang.toLowerCase().startsWith('id'));
  }

  stop() {
    if (this.activeAudio) {
      try { this.activeAudio.pause(); this.activeAudio.src = ''; } catch {}
      this.activeAudio = null;
    }
    try { window.speechSynthesis?.cancel(); } catch {}
  }

  playUrl(url, rate = 0.9, timeoutMs = 1500) {
    return new Promise((resolve) => {
      const audio = new Audio();
      this.activeAudio = audio;
      let settled = false;
      const done = (ok) => {
        if (settled) return;
        settled = true;
        clearTimeout(timer);
        resolve(ok);
      };
      const timer = setTimeout(() => { try { audio.pause(); } catch {} done(false); }, timeoutMs);
      audio.preload = 'auto';
      audio.playbackRate = rate;
      audio.oncanplaythrough = () => {
        clearTimeout(timer);
        audio.play().catch(() => done(false));
      };
      audio.onended = () => done(true);
      audio.onerror = () => done(false);
      audio.src = url;
    });
  }

  speakTTS(text, lang = 'en', settings = {}, rateOverride = null) {
    return new Promise((resolve) => {
      if (!('speechSynthesis' in window)) {
        const msg = '当前浏览器不支持语音合成';
        window.App?.toast?.(msg);
        return resolve({ ok: false, source: 'none', msg });
      }
      try { window.speechSynthesis.cancel(); } catch {}
      const utt = new SpeechSynthesisUtterance(text);
      const rate = rateOverride || settings.speechRate || 0.9;
      utt.rate = rate;
      utt.lang = lang === 'ms' ? 'ms-MY' : 'en-US';
      const preferredName = settings.voices?.[lang];
      const candidates = this.listVoices(lang);
      const picked = candidates.find((v) => v.name === preferredName) || candidates[0];
      if (picked) utt.voice = picked;

      let settled = false;
      const done = (ok, msg = '') => {
        if (!settled) { settled = true; clearTimeout(guard); resolve({ ok, source: 'tts', msg }); }
      };
      // 超时保护：返回 ok:false 并给出明确提示，不静默伪装成功
      const guard = setTimeout(() => {
        try { window.speechSynthesis.cancel(); } catch {}
        const msg = '语音播报超时，请在设置中更换本机语音或重试';
        window.App?.toast?.(msg);
        done(false, msg);
      }, Math.max(2200, text.length * 180));
      utt.onend = () => done(true);
      utt.onerror = () => {
        const msg = '本机语音播报失败，请在设置中检查语音包';
        window.App?.toast?.(msg);
        done(false, msg);
      };
      window.speechSynthesis.speak(utt);
    });
  }

  async play({ lexemeId = '', text = '', lang = 'en', settings = {}, rate = null }) {
    this.stop();
    const r = rate || settings.speechRate || 0.9;
    // ① 仅对清单内存在的 lexemeId 加载预生成 mp3，避免无效 404 请求
    if (lexemeId && AUDIO_MANIFEST_SET.has(lexemeId)) {
      const okLocal = await this.playUrl(`./data/audio/${lexemeId}.mp3`, r, 800);
      if (okLocal) return { ok: true, source: 'pregenerated' };
    }
    // ② 可选在线真人发音（超时快速跳过）
    if (settings.audioOnlineFallback && text && navigator.onLine) {
      const url = lang === 'en'
        ? `https://dict.youdao.com/dictvoice?audio=${encodeURIComponent(text)}&type=2`
        : `https://translate.google.com/translate_tts?ie=UTF-8&client=tw-ob&tl=ms&q=${encodeURIComponent(text)}`;
      const okOnline = await this.playUrl(url, r, 2200);
      if (okOnline) return { ok: true, source: 'online' };
    }
    // ③ 兜底本机 speechSynthesis
    return this.speakTTS(text, lang, settings, r);
  }

  chime(type = 'ok') {
    try {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return;
      if (!this.ctx) this.ctx = new AC();
      const now = this.ctx.currentTime;
      const freqs = type === 'win' ? [523, 659, 784, 1046] : type === 'ok' ? [587, 880] : [260, 200];
      freqs.forEach((f, i) => {
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        osc.type = type === 'bad' ? 'sawtooth' : 'sine';
        osc.frequency.value = f;
        gain.gain.setValueAtTime(0.08, now + i * 0.08);
        gain.gain.exponentialRampToValueAtTime(0.001, now + i * 0.08 + 0.16);
        osc.connect(gain).connect(this.ctx.destination);
        osc.start(now + i * 0.08);
        osc.stop(now + i * 0.08 + 0.17);
      });
    } catch {}
  }
}

export const AudioEngine = new AudioManager();