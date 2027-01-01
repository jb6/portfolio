// The calm breaks: each one has its own small scene, which shows the movement and its rhythm.
// The pictures are the ones of the first version of the game, now they move.
const BREAK_SCENES = {
  Statue: `<b class="z-spin">🗿</b><i class="z-floor"></i>`,
  "Flower and candle": `<b class="z-smell">🌸</b><b class="z-candle"><svg viewBox="0 0 60 130" aria-hidden="true"><path class="z-fl" d="M30 4c12 18 15 26 15 35a15 15 0 0 1-30 0C15 30 24 22 30 4z" fill="#ffb52e"/><path class="z-fl" d="M30 24c6 8 7 12 7 17a7 7 0 0 1-14 0c0-5 4-9 7-17z" fill="#fff1b8"/><path d="M30 52v12" stroke="#5a3a1a" stroke-width="3"/><rect x="12" y="62" width="36" height="66" rx="6" fill="#f6efe0" stroke="#d9c9a3" stroke-width="3"/></svg></b><em class="z-in">Breathe in</em><em class="z-out">Breathe out</em>`,
  "Squeeze and let go": `<b class="z-fist">✊</b><b class="z-open">🖐️</b><em class="z-in">Squeeze</em><em class="z-out">Let go</em>`,
  "Tall tree": `<b class="z-sway">🌳</b><i class="z-floor"></i>`,
  Turtle: `<b class="z-shell">🐢</b><i class="z-floor"></i>`,
  "Wall push": `<b class="z-push">🤚</b><b class="z-wall">🧱<br>🧱<br>🧱</b>`,
  "Cat stretch": `<svg class="z-cat" viewBox="0 0 220 150" aria-hidden="true"><g fill="none" stroke="#3b2f63" stroke-width="17" stroke-linecap="round"><path class="z-back" d="M52 74Q110 74 168 74"/><path d="M56 78v52M76 78v52M148 78v52M168 78v52"/><path class="z-tail" d="M170 72q34-8 26-46"/></g><g class="z-head"><circle cx="38" cy="62" r="25" fill="#3b2f63"/><path d="M17 48l2-26 18 16zM59 48l-2-26-18 16z" fill="#3b2f63"/><circle cx="29" cy="60" r="4" fill="#ffe07a"/><circle cx="46" cy="60" r="4" fill="#ffe07a"/></g></svg>`,
  "Wet dog": `<b class="z-shake">🐶</b><u class="d1">💧</u><u class="d2">💧</u><u class="d3">💧</u><u class="d4">💧</u>`,
  "Balloon belly": `<b class="z-blow">🎈</b><em class="z-in">Breathe in</em><em class="z-out">Breathe out</em>`,
  "Spy eyes": `<b class="z-look">👀</b><u class="s1">📘</u><u class="s2">🐳</u><u class="s3">🧢</u>`,
  "Rabbit, turtle, snail": `<b class="z-run r1">🐇</b><b class="z-run r2">🐢</b><b class="z-run r3">🐌</b>`,
  "Moving day": `<b class="z-carry"><span>📚</span>🧍</b><i class="z-floor"></i>`,
  Burrito: `<b class="z-roll">🌯</b><i class="z-floor"></i>`,
  "Melting ice cube": `<u class="z-sun">☀️</u><b class="z-melt">🧊</b><i class="z-pool"></i>`,
  "Slow drum": `<b class="z-drum">🥁</b><u class="n1">🎵</u><u class="n2">🎵</u><u class="n3">🎵</u>`,
};
const breakScene = (name) => BREAK_SCENES[name] || `<img src="img/h_${H}.webp" alt="">`;
