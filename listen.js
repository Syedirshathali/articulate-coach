/* Listen: "Srinu's Table": two recorded series. No `series` = the singles party (15); `series: 'nye'` = coming alone to make friends (12, Srinu with the user's kind of work and hobbies). Data: podcasts.js (generated). Audio: audio/<id>.mp3.
   While Srinu speaks, the framework move he is using appears as the teaching point. No Gemini calls. */
const POD_MOODS = { solo: '🎙️ Srinu alone', interested: '😊 Interested', polite: '🙂 Reserved', uninterested: '😐 Not interested' };
/* Original drawing: dark skin, round face, acne marks, receding hairline, good shirt */
const srinuFace = size => `<svg viewBox="0 0 120 120" width="${size}" height="${size}" role="img" aria-label="Drawing of Srinu" style="flex:none;border-radius:50%;background:#27485a">
<path d="M8 124c2-26 22-34 52-34s50 8 52 34z" fill="#b8433a"/><path d="M46 88l14 14 14-14-3-10H49z" fill="#4d2e1f"/><path d="M44 90l16 14-8 8-14-19zM76 90l-16 14 8 8 14-19z" fill="#d2584d"/>
<ellipse cx="24" cy="58" rx="5" ry="8" fill="#5a3726"/><ellipse cx="96" cy="58" rx="5" ry="8" fill="#5a3726"/>
<path d="M24 52c0-26 15-38 36-38s36 12 36 38c0 28-15 40-36 40S24 80 24 52z" fill="#65402c"/>
<path d="M23 54c-2-20 4-32 16-38-4 8-8 14-9 24-1 6-3 10-7 14zM97 54c2-20-4-32-16-38 4 8 8 14 9 24 1 6 3 10 7 14z" fill="#17110f"/><path d="M38 17c8-8 36-8 44 0-8-2-13-1-17 4-3-3-8-3-11 0-4-4-9-5-16-4z" fill="#17110f"/>
<path d="M37 46q8-5 15-1M68 45q8-4 15 1" stroke="#17110f" stroke-width="3" fill="none" stroke-linecap="round"/><ellipse cx="45" cy="54" rx="5" ry="4" fill="#fff"/><ellipse cx="75" cy="54" rx="5" ry="4" fill="#fff"/><circle cx="45.5" cy="54" r="2.7" fill="#1b100b"/><circle cx="75.5" cy="54" r="2.7" fill="#1b100b"/>
<path d="M60 54c-1 6-6 9-5 12 2 3 8 3 10 0 1-3-4-6-5-12z" fill="#573524"/><path d="M45 73q15 12 30 0-3 12-15 12T45 73z" fill="#fff"/><path d="M43 72q17 13 34 0" stroke="#2d1911" stroke-width="2.5" fill="none" stroke-linecap="round"/>
<g fill="#8a4436"><circle cx="35" cy="66" r="2"/><circle cx="40" cy="71" r="1.5"/><circle cx="33" cy="73" r="1.3"/><circle cx="85" cy="65" r="2"/><circle cx="81" cy="70" r="1.4"/><circle cx="87" cy="72" r="1.5"/><circle cx="66" cy="34" r="1.5"/><circle cx="52" cy="31" r="1.3"/></g></svg>`;
const podDone = () => (S.podcasts ||= {});

function viewListen(id) {
  const ep = PODCASTS.find(e => e.id === id); if (ep) return podPlayer(ep);
  const done = podDone(), first = PODCASTS.filter(e => !e.series), nye = PODCASTS.filter(e => e.series === 'nye'), mins = a => Math.round(a.reduce((t, e) => t + e.secs, 0) / 60);
  const card = (e, tag) => `<div class="card tap ${done[e.id] ? 'done' : ''}" onclick="location.hash='#/listen/${e.id}'"><div class="ic">${done[e.id] ? '✓' : '▶'}</div><div class="grow"><div class="title">${esc(e.title)}</div><div class="mut small">${e.who ? 'With ' + esc(e.who) + ' · ' : ''}${esc(e.place)} · ${mmss(e.secs)}${tag ? '<br>' + POD_MOODS[e.mood] : ''}</div></div><div class="chev">›</div></div>`;
  M().innerHTML = `<h1>🎧 Srinu's Table</h1><div class="card" style="display:flex;gap:14px;align-items:center">${srinuFace(84)}<div class="grow"><div class="title">Srinu, 29, from Guntur</div><div class="mut small">Round, acne, hairline on its way out. Good company because he is curious, not because he has a trick.</div></div></div>
    <p class="mut small">When he speaks, you see which framework he is using and why. Written examples with AI voices; plays without Gemini.</p>
    <h2>🌍 Alone on New Year's Eve, making friends</h2><p class="mut small">${nye.length} conversations, ${mins(nye)} minutes. Here Srinu has a life like yours: a doctorate in medical technology, robots, photography, the gym. He arrives alone at a language café and a countdown on a bridge. Listen in order; it is one night.</p>${nye.map(e => card(e, 1)).join('')}
    <h2>💘 The singles party</h2><p class="mut small">${first.length} conversations, ${mins(first)} minutes. Here Srinu tests train brakes.</p>
    ${['solo', 'interested', 'polite', 'uninterested'].map(m => `<h3>${POD_MOODS[m]}</h3>${first.filter(e => e.mood === m).map(e => card(e)).join('')}`).join('')}`;
}
function podPlayer(ep) {
  const next = PODCASTS.slice(PODCASTS.indexOf(ep) + 1).find(e => e.series === ep.series), says = l => l.n || ep.who;
  M().innerHTML = `<p><a href="#/listen" class="mut">‹ All conversations</a></p><h1>${esc(ep.title)}</h1><p class="mut small">${esc(ep.place)}${ep.who ? ` · with ${esc(ep.who)} · ${POD_MOODS[ep.mood]}` : ''}</p>
    <div class="podtop"><div class="card teach" aria-live="polite"><div style="display:flex;gap:12px;align-items:center">${srinuFace(52)}<div class="grow"><div class="tag tf">Teaching point</div><div class="title tm">Press play</div><div class="small mut tw">The framework he uses appears here.</div></div></div></div>
    <div class="row"><button class="btn pl" style="flex:2" disabled>Loading…</button><button class="btn sec bk" aria-label="Previous line">⏮</button><button class="btn sec sp" aria-label="Playback speed">1×</button></div>
    <div class="bar" style="margin-top:8px"><i class="pb" style="width:0"></i></div></div>
    <label style="color:var(--fg)"><input type="checkbox" class="yt" style="width:auto"> Your turn first: pause before each of his lines so I can answer</label>
    <div class="pod">${ep.lines.map((l, i) => `<div class="msg ${l.f ? 'me' : 'ai'} pl-line" data-i="${i}" role="button" tabindex="0">${l.f ? `<span class="pfw">${esc(l.f)} · ${esc(l.s)}</span>` : `<span class="pfw mut">${esc(says(l))}</span>`}${esc(l.x)}</div>`).join('')}</div>
    <div class="card fb"><div class="tag">Take away</div><p>${esc(ep.lesson)}</p><p class="small"><b>How it ended:</b> ${esc(ep.outcome)}</p><p class="small"><b>Try it:</b> ${esc(ep.tryit)}</p></div>
    <div class="row">${next ? `<button class="btn sec nx">Next: ${esc(next.title)}</button>` : ''}<button class="btn sec" onclick="location.hash='#/${ep.series === 'nye' ? 'coach' : 'speed'}'">${ep.series === 'nye' ? '🎙️ Practise in Social Mixer' : '💘 Practise it live'}</button></div>`;
  const au = new Audio(), els = [...M().querySelectorAll('.pl-line')], pl = $('.pl'); let cur = -1, url = null, raf = null, gone = false, asked = -1;
  const show = i => {
    if (i === cur) return; cur = i; els.forEach((e, k) => e.classList.toggle('now', k === i)); const l = ep.lines[i]; if (!l) return;
    if (l.f) { $('.tf').textContent = l.f; $('.tm').textContent = l.s; $('.tw').textContent = l.w; } else { $('.tf').textContent = 'Listen for the hook'; $('.tm').textContent = `${says(l)} is speaking`; $('.tw').textContent = 'Which word would you pick up?'; }
    $('.teach').classList.toggle('on', !!l.f); els[i].scrollIntoView({ block: 'center', behavior: matchMedia('(prefers-reduced-motion:reduce)').matches ? 'auto' : 'smooth' });
  };
  const at = t => { let i = 0; while (i + 1 < ep.lines.length && ep.lines[i + 1].t <= t + .02) i++; return i; };
  const label = () => { pl.textContent = au.paused ? '▶ Play' : '⏸ Pause'; };
  const tick = () => {
    if (gone || au.paused) return; const i = at(au.currentTime);
    if (i !== cur && $('.yt').checked && ep.lines[i].f && i > 0 && asked !== i) { asked = i; au.pause(); au.currentTime = ep.lines[i].t; $('.tf').textContent = 'Your turn'; $('.tm').textContent = 'What would you say?'; $('.tw').textContent = `Hint: ${ep.lines[i].f}, ${ep.lines[i].s}. Say it out loud, then press play to hear Srinu.`; $('.teach').classList.add('on'); return; }
    show(i); $('.pb').style.width = au.currentTime / ep.secs * 100 + '%'; raf = setTimeout(tick, 100);
  };
  const play = () => au.play().then(() => { clearTimeout(raf); tick(); }).catch(() => toast('Tap play again'));
  const seek = i => { asked = i; au.currentTime = ep.lines[i].t; cur = -1; show(i); play(); };
  au.onplay = au.onpause = label;
  au.onended = () => { if (!podDone()[ep.id]) { podDone()[ep.id] = Date.now(); save(); } $('.pb').style.width = '100%'; $('.tf').textContent = 'Take away'; $('.tm').textContent = ep.outcome; $('.tw').textContent = ep.lesson; };
  const load = async () => { try { pl.disabled = true; pl.textContent = 'Loading…'; const r = await fetch(`audio/${ep.id}.mp3`); if (!r.ok) throw 0; const b = await r.blob(); if (gone) return; url = URL.createObjectURL(b); au.src = url; pl.disabled = false; label(); pl.onclick = () => au.paused ? play() : au.pause(); } catch { if (!gone) { pl.disabled = false; pl.textContent = '↻ Could not load. Retry'; pl.onclick = load; } } };
  load();
  $('.bk').onclick = () => { if (url) seek(Math.max(0, at(au.currentTime) - 1)); };
  const rates = [1, 1.15, .85]; $('.sp').onclick = () => { au.playbackRate = rates[(rates.indexOf(au.playbackRate) + 1) % 3]; $('.sp').textContent = au.playbackRate + '×'; };
  els.forEach((e, i) => { e.onclick = () => { if (url) seek(i); }; e.onkeydown = k => { if (k.key === 'Enter') e.click(); }; });
  const nx = $('.nx'); if (nx) nx.onclick = () => go('listen/' + next.id);
  window.addEventListener('hashchange', () => { gone = true; clearTimeout(raf); au.pause(); if (url) URL.revokeObjectURL(url); }, { once: true });
}
