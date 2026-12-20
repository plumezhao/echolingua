# 预生成音频目录（最高播放优先级）

将离线真人或高质量 TTS 音频文件放入本目录，按 `{lexemeId}.mp3` 命名，同形异读词因 ID 独立故无冲突：
- `en_bath.mp3` / `en_bathe.mp3`
- `en_present_n.mp3`（名词礼物 /ˈprɛzənt/）
- `en_present_v.mp3`（动词展示 /prɪˈzɛnt/）
- `en_water.mp3`（美式 t 闪音 /ˈwɔːɾɚ/）
- `bm_membeli.mp3`

播放优先级：① 本目录 `data/audio/{lexemeId}.mp3` → ② 可选在线真人发音（超时跳过）→ ③ 本机 `speechSynthesis`（默认 en-US / ms-MY，语速 0.9）。