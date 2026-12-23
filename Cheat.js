// ===== GÜRTEL-JAGD CHEAT v7 – ECHTES FLIEGEN =====
(function(){
  if(window.__cheatV7){ console.log('v7 bereits geladen'); return; }
  window.__cheatV7 = true;
  const log = (...a) => console.log('%c[CHEAT]', 'color:#ffd23f;font-weight:bold', ...a);

  const S = window.__cheat = {
    fly: false, flyY: 2.2,
    speed: 1, speedOn: false,
    god: false, invincible: false,
    infAmmo: false, infTP: false, freezeTime: false, noStun: false,
    magnet: false, freezeEnemy: false, instaKill: false,
    rapidFire: false, longRange: false, ghost: false,
    autoAim: false, bigHand: false, horrorLight: false, noFog: false,
    noclip: false
  };

  const enemyPos = () => { if(typeof role === 'undefined') return null; const e = role === 'm' ? z : m; return e && e.g ? e.g.position : null; };
  const isInput = () => /^(INPUT|TEXTAREA)$/.test(document.activeElement?.tagName || '');

  // ================= FLY + SPEED + ALLES =================
  let lastPx = null, lastPz = null;
  let savedSolids = null;

  function cheatTick(){
    try {
      if(typeof running !== 'undefined' && running && typeof P !== 'undefined'){
        // ---- SPEED ----
        if(S.speedOn && S.speed !== 1 && lastPx !== null){
          const dx = P.x - lastPx, dz = P.z - lastPz;
          if(Math.hypot(dx, dz) < 3){
            P.x = lastPx + dx * S.speed;
            P.z = lastPz + dz * S.speed;
          }
        }
        // ---- FLY: Q hoch, E runter ----
        if(S.fly){
          if(!isInput()){
            if(keys['KeyQ']) S.flyY = Math.min(40, S.flyY + 0.15);
            if(keys['KeyE']) S.flyY = Math.max(0.5, S.flyY - 0.15);
          }
          // P.y = Flughöhe, keine Schwerkraft
          P.y = S.flyY;
          vy = 0;
          onGround = false;
          // Noclip: Kollisionen temporär entfernen
          if(S.noclip && typeof solids !== 'undefined'){
            if(!savedSolids){ savedSolids = solids.slice(); solids.length = 0; }
          }
          // Weltgrenze
          P.x = Math.max(-200, Math.min(200, P.x));
          P.z = Math.max(-200, Math.min(200, P.z));
        } else if(savedSolids){
          // Fly aus → Kollisionen wiederherstellen
          solids.push(...savedSolids); savedSolids = null;
        }
        // ---- Unendlich Ammo/TP ----
        if(S.infAmmo && typeof ammo !== 'undefined') ammo = 999;
        if(S.infTP && typeof tps !== 'undefined') tps = 999;
        // ---- No Stun ----
        if(S.noStun && typeof stun !== 'undefined'){ stun = 0; safe = 0; }
        // ---- Zeit einfrieren ----
        if(S.freezeTime && typeof time !== 'undefined') time = Math.max(time, 1);
        // ---- God / Invincible ----
        if((S.god || S.invincible) && typeof hits !== 'undefined' && role === 'z') hits = 0;
        // ---- InstaKill ----
        if(S.instaKill && typeof hits !== 'undefined' && role === 'm') hits = 2;
        // ---- Rapid Fire ----
        if(S.rapidFire && typeof cool !== 'undefined') cool = 0;
        // ---- Long Range ----
        if(S.longRange && typeof W !== 'undefined') W.forEach(w => w.range = 100);
        // ---- Magnet ----
        if(S.magnet){
          const e = enemyPos();
          if(e){ const dx = P.x - e.x, dz = P.z - e.z, d = Math.hypot(dx, dz); if(d > 2 && d < 30){ e.x += dx / d * 0.15; e.z += dz / d * 0.15; } }
        }
        // ---- Big Hand ----
        if(typeof hand !== 'undefined') hand.scale.setScalar(S.bigHand ? 3 : 1);
        // ---- Horror-Licht ----
        if(S.horrorLight && typeof bulbM !== 'undefined' && bulbM) bulbM.color.setRGB(1,1,0.7);
        // ---- Freeze Enemy ----
        if(S.freezeEnemy){
          const e = enemyPos();
          if(e && typeof bot !== 'undefined'){ bot.x = e.x; bot.z = e.z; bot.cool = 999; }
        }
        // ---- Auto Aim ----
        if(S.autoAim && role === 'm'){
          const e = enemyPos();
          if(e){ const dx = e.x - P.x, dz = e.z - P.z; yaw = Math.atan2(-dx, -dz); }
        }
      }
    } catch(e){}
    lastPx = typeof P !== 'undefined' ? P.x : null;
    lastPz = typeof P !== 'undefined' ? P.z : null;
    requestAnimationFrame(cheatTick);
  }
  requestAnimationFrame(cheatTick);

  // ================= TELEPORT =================
  window.cheatTP = (x, z) => { if(typeof P !== 'undefined'){ P.x = x; P.z = z; log('TP', x, z); } };
  window.cheatTPToEnemy = () => { const e = enemyPos(); if(!e || typeof P === 'undefined') return; P.x = e.x; P.z = e.z; log('TP Gegner'); };
  window.cheatTPRandom = () => { const s = [-44,-22,0,22,44]; if(typeof P !== 'undefined'){ P.x = s[Math.floor(Math.random()*5)]; P.z = s[Math.floor(Math.random()*5)]; log('TP zufällig', P.x, P.z); } };
  window.cheatTPFar = () => { if(typeof P !== 'undefined'){ P.x = 44; P.z = 44; } };
  window.cheatTPHigh = () => { if(typeof P !== 'undefined'){ P.y = 30; vy = 0; onGround = false; log('TP hoch'); } };

  // ================= PUNKTE / SIEG =================
  window.cheatPoint = () => { if(typeof total !== 'undefined' && typeof chaser === 'function'){ total[chaser()]++; if(typeof showScore === 'function') showScore(); } };
  window.cheatWin = () => { if(typeof total !== 'undefined' && typeof idx !== 'undefined'){ total[idx] = 99; total[1-idx] = 0; if(typeof showScore === 'function') showScore(); } };
  window.cheatLose = () => { if(typeof total !== 'undefined' && typeof idx !== 'undefined'){ total[idx] = 0; total[1-idx] = 99; if(typeof showScore === 'function') showScore(); } };
  window.cheatResetScore = () => { if(typeof total !== 'undefined'){ total = [0,0]; if(typeof showScore === 'function') showScore(); } };

  // ================= ZEIT / LEBEN =================
  window.cheatTime = (sec) => { if(typeof time !== 'undefined'){ time = sec; if(typeof $ === 'function') $('time').textContent = Math.ceil(time); } };
  window.cheatHeal = () => { if(typeof hits !== 'undefined'){ hits = 0; if(typeof showHp === 'function') showHp(); } };
  window.cheatStunEnemy = () => { if(typeof stun !== 'undefined' && role === 'm'){ stun = 5; safe = 5; } else if(role === 'z' && typeof zStam !== 'undefined'){ zStam = 0; zTired = true; } };
  window.cheatAmmo = (n) => { if(typeof ammo !== 'undefined'){ ammo = n; if(typeof $ === 'function') $('ammo').textContent = n; } };
  window.cheatSetWeapon = (i) => { if(typeof equip === 'function') equip(Math.max(0, Math.min(3, i))); };

  // ================= CHAT =================
  const chatBox = document.createElement('div');
  chatBox.id = 'cheatChat';
  chatBox.style.cssText = `position:fixed;bottom:12px;left:12px;z-index:99998;width:320px;max-height:200px;display:flex;flex-direction:column;background:#1d2440cc;border:2px solid #ffd23f;border-radius:10px;font:12px system-ui;color:#fff;backdrop-filter:blur(6px);`;
  chatBox.innerHTML = `
    <div id="chatLog" style="flex:1;overflow-y:auto;padding:6px;min-height:80px;max-height:150px;line-height:1.4;"></div>
    <div style="display:flex;border-top:1px solid #2a3355;">
      <input id="chatInput" placeholder="Nachricht… (Enter)" style="flex:1;padding:6px;border:0;background:#0f1530;color:#fff;font:12px system-ui;outline:none;border-radius:0 0 0 10px;">
      <button id="chatSend" style="padding:6px 10px;border:0;background:#ffd23f;color:#1d2440;font-weight:700;cursor:pointer;border-radius:0 0 10px 0;">Send</button>
    </div>`;
  document.body.appendChild(chatBox);
  const chatLog = chatBox.querySelector('#chatLog'), chatInput = chatBox.querySelector('#chatInput'), chatSend = chatBox.querySelector('#chatSend');
  function addChat(name, text, color){
    const line = document.createElement('div');
    line.style.cssText = `color:${color || '#fff'};word-break:break-word;`;
    line.innerHTML = `<b style="color:#ffd23f">${name}:</b> ${text.replace(/</g,'&lt;')}`;
    chatLog.appendChild(line); chatLog.scrollTop = chatLog.scrollHeight;
    while(chatLog.children.length > 50) chatLog.removeChild(chatLog.firstChild);
  }
  function sendChat(){
    const text = chatInput.value.trim(); if(!text) return; chatInput.value = '';
    const myName = (typeof names !== 'undefined' && names[idx]) || 'Du';
    addChat(myName, text, '#9fb0d8');
    if(typeof net !== 'undefined' && net && typeof F !== 'undefined' && typeof db !== 'undefined'){
      F.push(F.ref(db, `rooms/${net.id}/chat`), { n: myName, t: text, ts: Date.now() });
    } else {
      setTimeout(() => { const r = ['Haha!','Interessant…','Wirklich?','Okay.','Ich bin schneller!','Du kriegst mich nicht!']; addChat('Computer', r[Math.floor(Math.random()*r.length)], '#4ade80'); }, 600 + Math.random()*800);
    }
  }
  chatSend.onclick = sendChat;
  chatInput.addEventListener('keydown', e => { if(e.key === 'Enter'){ e.preventDefault(); sendChat(); } e.stopPropagation(); });
  addEventListener('keydown', e => { if(e.code === 'KeyC' && !isInput()){ e.preventDefault(); chatInput.focus(); } });

  // ================= UI =================
  const panel = document.createElement('div');
  panel.id = 'cheatPanel';
  panel.style.cssText = `position:fixed;top:12px;left:12px;z-index:99999;background:#1d2440ee;color:#fff;border:2px solid #ffd23f;border-radius:12px;padding:10px;font:12px system-ui;width:260px;max-height:90vh;overflow-y:auto;box-shadow:0 8px 24px #0008;user-select:none;backdrop-filter:blur(6px);`;
  panel.innerHTML = `
    <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px;">
      <b style="color:#ffd23f;font-size:14px;">⚡ CHEATS v7</b>
      <span id="cheatToggle" style="cursor:pointer;font-size:18px;">▾</span>
    </div>
    <div id="cheatBody">
      <div style="font-size:10px;color:#9fb0d8;margin-bottom:6px;">FLY: F an/aus · Q hoch · E runter · WASD bewegen<br>Speed: +/− · Chat: C · TP: T · God: G · Heal: H</div>
      <div id="cheatStatus" style="font-size:10px;color:#9fb0d8;line-height:1.6;margin-bottom:6px;"></div>
      <div style="display:grid;grid-template-columns:1fr 1fr;gap:4px;">
        <button data-cmd="fly">F Fly</button>
        <button data-cmd="noclip">Noclip</button>
        <button data-cmd="speed">Speed an/aus</button>
        <button data-cmd="speeddown">− Speed</button>
        <button data-cmd="speedup">+ Speed</button>
        <button data-cmd="god">G God</button>
        <button data-cmd="invincible">Invincible</button>
        <button data-cmd="tpenemy">T TP Gegner</button>
        <button data-cmd="tprand">Y TP Zufall</button>
        <button data-cmd="tpfar">TP Far</button>
        <button data-cmd="tphigh">TP Hoch</button>
        <button data-cmd="heal">H Heal</button>
        <button data-cmd="ammo">J ∞Ammo</button>
        <button data-cmd="tp">K ∞TP</button>
        <button data-cmd="time">L Zeit frieren</button>
        <button data-cmd="nostun">N NoStun</button>
        <button data-cmd="point">+1 Punkt</button>
        <button data-cmd="win">O Sieg</button>
        <button data-cmd="lose">Lose</button>
        <button data-cmd="reset">Score Reset</button>
        <button data-cmd="magnet">M Magnet</button>
        <button data-cmd="freeze">V Freeze</button>
        <button data-cmd="instakill">X InstaKill</button>
        <button data-cmd="rapid">R Rapid</button>
        <button data-cmd="longrange">Long Range</button>
        <button data-cmd="stunenemy">Stun Gegner</button>
        <button data-cmd="horrorlight">Horror Licht</button>
        <button data-cmd="bighand">Big Hand</button>
        <button data-cmd="info">ℹ Info</button>
      </div>
    </div>`;
  const st = document.createElement('style');
  st.textContent = `#cheatPanel button{padding:5px;border:0;border-radius:5px;background:#2a3355;color:#fff;cursor:pointer;font:11px system-ui}#cheatPanel button:hover{background:#3a4570}#cheatPanel button.on{background:#ffd23f;color:#1d2440;font-weight:700}`;
  document.head.appendChild(st); document.body.appendChild(panel);
  const body = panel.querySelector('#cheatBody'), toggle = panel.querySelector('#cheatToggle');
  toggle.onclick = () => { const h = body.style.display === 'none'; body.style.display = h ? '' : 'none'; toggle.textContent = h ? '▾' : '▸'; };

  function updateUI(){
    const s = panel.querySelector('#cheatStatus'); if(!s) return;
    const on = v => v ? '<span style="color:#4ade80">ON</span>' : '<span style="color:#f87171">OFF</span>';
    s.innerHTML = `Fly:${on(S.fly)} Y=${S.flyY.toFixed(1)} Noclip:${on(S.noclip)}<br>Speed:${on(S.speedOn)} ×${S.speed.toFixed(2)}<br>God:${on(S.god)} Inv:${on(S.invincible)} ∞Ammo:${on(S.infAmmo)} ∞TP:${on(S.infTP)}<br>Zeit:${on(S.freezeTime)} NoStun:${on(S.noStun)} Magnet:${on(S.magnet)}<br>Freeze:${on(S.freezeEnemy)} Insta:${on(S.instaKill)} Rapid:${on(S.rapidFire)} Long:${on(S.longRange)}`;
    panel.querySelectorAll('button[data-cmd]').forEach(b => {
      const c = b.dataset.cmd;
      const map = { fly: S.fly, noclip: S.noclip, speed: S.speedOn, god: S.god, invincible: S.invincible, ammo: S.infAmmo, tp: S.infTP, time: S.freezeTime, nostun: S.noStun, magnet: S.magnet, freeze: S.freezeEnemy, instakill: S.instaKill, rapid: S.rapidFire, longrange: S.longRange, horrorlight: S.horrorLight, bighand: S.bigHand };
      if(c in map) b.classList.toggle('on', !!map[c]);
    });
  }
  updateUI(); setInterval(updateUI, 400);

  panel.addEventListener('click', e => {
    const b = e.target.closest('button[data-cmd]'); if(!b) return;
    const c = b.dataset.cmd;
    switch(c){
      case 'fly': S.fly = !S.fly; break;
      case 'noclip': S.noclip = !S.noclip; break;
      case 'speed': S.speedOn = !S.speedOn; break;
      case 'speeddown': S.speed = Math.max(0.25, S.speed - 0.25); break;
      case 'speedup': S.speed = Math.min(8, S.speed + 0.25); break;
      case 'god': S.god = !S.god; break;
      case 'invincible': S.invincible = !S.invincible; break;
      case 'tpenemy': cheatTPToEnemy(); break;
      case 'tprand': cheatTPRandom(); break;
      case 'tpfar': cheatTPFar(); break;
      case 'tphigh': cheatTPHigh(); break;
      case 'heal': cheatHeal(); break;
      case 'ammo': S.infAmmo = !S.infAmmo; break;
      case 'tp': S.infTP = !S.infTP; break;
      case 'time': S.freezeTime = !S.freezeTime; break;
      case 'nostun': S.noStun = !S.noStun; break;
      case 'point': cheatPoint(); break;
      case 'win': cheatWin(); break;
      case 'lose': cheatLose(); break;
      case 'reset': cheatResetScore(); break;
      case 'magnet': S.magnet = !S.magnet; break;
      case 'freeze': S.freezeEnemy = !S.freezeEnemy; break;
      case 'instakill': S.instaKill = !S.instaKill; break;
      case 'rapid': S.rapidFire = !S.rapidFire; break;
      case 'longrange': S.longRange = !S.longRange; break;
      case 'stunenemy': cheatStunEnemy(); break;
      case 'horrorlight': S.horrorLight = !S.horrorLight; break;
      case 'bighand': S.bigHand = !S.bigHand; break;
      case 'info': cheatInfo(); break;
    }
    updateUI();
  });

  // ================= SHORTCUTS =================
  addEventListener('keydown', e => {
    if(e.repeat || isInput()) return;
    switch(e.code){
      case 'KeyF': S.fly = !S.fly; updateUI(); e.preventDefault(); break;
      case 'KeyT': cheatTPToEnemy(); e.preventDefault(); break;
      case 'KeyY': cheatTPRandom(); e.preventDefault(); break;
      case 'KeyG': S.god = !S.god; updateUI(); e.preventDefault(); break;
      case 'KeyH': cheatHeal(); e.preventDefault(); break;
      case 'KeyJ': S.infAmmo = !S.infAmmo; updateUI(); e.preventDefault(); break;
      case 'KeyK': S.infTP = !S.infTP; updateUI(); e.preventDefault(); break;
      case 'KeyL': S.freezeTime = !S.freezeTime; updateUI(); e.preventDefault(); break;
      case 'KeyN': S.noStun = !S.noStun; updateUI(); e.preventDefault(); break;
      case 'KeyP': cheatPoint(); e.preventDefault(); break;
      case 'KeyO': cheatWin(); e.preventDefault(); break;
      case 'KeyM': S.magnet = !S.magnet; updateUI(); e.preventDefault(); break;
      case 'KeyR': S.rapidFire = !S.rapidFire; updateUI(); e.preventDefault(); break;
      case 'KeyV': S.freezeEnemy = !S.freezeEnemy; updateUI(); e.preventDefault(); break;
      case 'KeyX': S.instaKill = !S.instaKill; updateUI(); e.preventDefault(); break;
      case 'Equal': case 'NumpadAdd': S.speed = Math.min(8, S.speed + 0.25); S.speedOn = true; updateUI(); e.preventDefault(); break;
      case 'Minus': case 'NumpadSubtract': S.speed = Math.max(0.25, S.speed - 0.25); S.speedOn = true; updateUI(); e.preventDefault(); break;
    }
  });

  window.cheatInfo = () => {
    const o = {};
    try { o.running = running; o.role = role; o.hits = hits; o.time = Math.round(time); o.tps = tps; o.ammo = ammo; o.stamina = +stamina.toFixed(2); o['P.x'] = +P.x.toFixed(1); o['P.z'] = +P.z.toFixed(1); o['P.y'] = +(P.y||0).toFixed(2); o.yaw = +yaw.toFixed(2); o.score = total.join(':'); o.round = round+1; o.online = online; o.horror = horror; o.coop = coop; } catch(e){}
    o.fly = S.fly; o.flyY = S.flyY; o.noclip = S.noclip; o.speed = S.speed; o.speedOn = S.speedOn;
    console.table(o);
  };

  log('Cheat v7 geladen! F = Fly (Q hoch, E runter, WASD), +/− = Speed, C = Chat, T = TP, G = God');
})();
