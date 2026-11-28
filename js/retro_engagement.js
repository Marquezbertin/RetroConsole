/* ==========================================================================
   RETRO ENGAGEMENT — ganchos de permanência:
   auto-próxima, combo de sessão, quase-vitória, barra "quase lá",
   cartucho misterioso e rivais com memória.
   Nenhuma mecânica dos jogos é alterada.
   ========================================================================== */

(function () {
    if (window.__retroEngagementInstalled) return;
    window.__retroEngagementInstalled = true;

    const AUTOMATED = !!(navigator.webdriver || /[?&]noengage=1/.test(location.search));
    const RIVAL_KEY = 'retro_rivals_v1';
    const COMBO_KEY = 'retro_combo_v1';

    const THEME_STEPS = [[2, 'CRT ÂMBAR'], [3, 'NEON'], [5, 'MATRIX'], [8, 'SUNSET']];
    const REWARDS = [
        { name: 'XP DOBRADO', xp: 60, coins: 0 },
        { name: 'MOEDA BÔNUS', xp: 0, coins: 5 },
        { name: 'CAIXA FORTE', xp: 120, coins: 3 },
        { name: 'TURBO DE COMBO', xp: 30, coins: 2 },
        { name: 'PISTA SECRETA', xp: 45, coins: 1 }
    ];

    function read(key, fallback) {
        try {
            const raw = localStorage.getItem(key);
            return raw ? JSON.parse(raw) : fallback;
        } catch (e) { return fallback; }
    }
    function write(key, value) {
        try { localStorage.setItem(key, JSON.stringify(value)); } catch (e) { /* segue */ }
    }

    const state = {
        combo: Number(read(COMBO_KEY, 0)) || 0,
        rivals: read(RIVAL_KEY, {}),
        countdown: null,
        bannerTimer: null
    };

    /* ------------------------------- CSS -------------------------------- */
    const css = `
    .re-badge { position:absolute; top:52px; right:12px; z-index:35; pointer-events:none;
        font:bold 15px Consolas,monospace; color:#ffee00; text-shadow:0 0 12px #ff9100; }
    .re-bar { position:absolute; left:0; right:0; bottom:34px; z-index:34; pointer-events:none;
        font:11px Consolas,monospace; color:#9fb3c8; text-align:center; }
    .re-bar i { display:inline-block; height:5px; width:110px; border-radius:4px; overflow:hidden;
        background:rgba(255,255,255,.14); vertical-align:middle; margin:0 6px; }
    .re-bar i b { display:block; height:100%; background:linear-gradient(90deg,#00e5ff,#ff3d9a); }
    .re-next { position:absolute; left:0; right:0; top:46%; z-index:60; pointer-events:none;
        text-align:center; font:bold 22px Consolas,monospace; color:#00e5ff;
        text-shadow:0 0 18px #00e5ff; }
    .re-toast { position:absolute; left:0; right:0; top:38%; z-index:61; pointer-events:none;
        text-align:center; font:bold 18px Consolas,monospace; color:#ffee00;
        text-shadow:0 0 16px #ff9100; animation:rePop 2.4s ease-out forwards; }
    .re-gift { position:absolute; inset:0; z-index:62; pointer-events:none; display:flex;
        align-items:center; justify-content:center; flex-direction:column; gap:8px;
        background:radial-gradient(circle,rgba(0,0,0,.7),transparent 70%); }
    .re-gift-box { width:130px; height:100px; border-radius:10px; border:3px solid #ffee00;
        background:linear-gradient(135deg,#ff3d9a,#7c4dff); box-shadow:0 0 42px #ff3d9a;
        animation:reOpen 2.2s ease-out forwards; display:grid; place-items:center;
        font:bold 15px Consolas,monospace; color:#fff; }
    @keyframes rePop { 0%{opacity:0;transform:scale(.7)} 15%{opacity:1;transform:scale(1)} 80%{opacity:1} 100%{opacity:0} }
    @keyframes reOpen { 0%{transform:scale(.4) rotate(-12deg);opacity:0} 25%{transform:scale(1) rotate(0);opacity:1}
        70%{transform:scale(1.12)} 100%{transform:scale(.8);opacity:0} }
    `;
    const style = document.createElement('style');
    style.id = 'reStyles';
    style.textContent = css;
    document.head.appendChild(style);

    function bezel() { return document.querySelector('.crt-bezel'); }

    function overlay(className, html, ms) {
        const host = bezel();
        if (!host) return null;
        const el = document.createElement('div');
        el.className = className;
        el.innerHTML = html;
        host.appendChild(el);
        setTimeout(() => { if (el.parentNode) el.parentNode.removeChild(el); }, ms || 2400);
        return el;
    }

    function toast(text, color) {
        overlay('re-toast', `<span style="color:${color || '#ffee00'}">${text}</span>`, 2500);
    }

    function addCoins(n) {
        const el = document.getElementById('coinsCounter');
        if (!el) return;
        const current = Number(String(el.textContent).replace(/[^0-9]/g, '')) || 0;
        el.textContent = String(current + Math.max(0, n | 0));
    }

    function setCombo(value) {
        state.combo = Math.max(0, value);
        write(COMBO_KEY, state.combo);
        const host = bezel();
        if (!host) return;
        let badge = host.querySelector('.re-badge');
        if (state.combo <= 1) {
            if (badge) badge.remove();
            return;
        }
        if (!badge) {
            badge = document.createElement('div');
            badge.className = 're-badge';
            host.appendChild(badge);
        }
        const mult = Math.min(4, 1 + Math.floor(state.combo / 2) * 0.5);
        badge.textContent = `🔥 COMBO x${state.combo}  •  ${mult.toFixed(1)}× XP`;
    }

    function updateBar() {
        const P = window.retroProfile;
        if (!P) return;
        const host = bezel();
        if (!host) return;
        let bar = host.querySelector('.re-bar');
        if (!bar) {
            bar = document.createElement('div');
            bar.className = 're-bar';
            host.appendChild(bar);
        }
        const level = P.data.level;
        const need = 120 + (level - 1) * 90;
        const xp = P.data.xp;
        const pct = Math.max(0, Math.min(100, (xp / need) * 100));
        const next = THEME_STEPS.find(t => t[0] > level);
        const hint = next ? `FALTAM ${need - xp} XP PARA O TEMA ${next[1]}` : 'TODOS OS TEMAS DESBLOQUEADOS';
        bar.innerHTML = `NÍVEL ${level} • ${xp}/${need} XP <i><b style="width:${pct}%"></b></i> ${hint}`;
    }

    function mysteryGift(engine) {
        if (AUTOMATED) return;
        const reward = REWARDS[Math.floor(Math.random() * REWARDS.length)];
        overlay('re-gift',
            '<div class="re-gift-box">🎁<br><span style="font-size:12px">CARTUCHO MISTERIOSO</span></div>' +
            `<div style="font:bold 16px Consolas,monospace;color:#00e676">${reward.name}</div>`, 2600);
        if (window.retroProfile) window.retroProfile.addXP(reward.xp);
        addCoins(reward.coins);
        if (reward.name === 'TURBO DE COMBO') setCombo(state.combo + 1);
    }

    function autoNext(engine) {
        if (AUTOMATED) return;
        const game = engine.currentGame;
        if (!game || engine.paused) return;
        if (state.countdown) clearInterval(state.countdown);
        let seconds = 3;
        const el = overlay('re-next', `PRÓXIMA PARTIDA EM ${seconds}...`, 3400);
        const cancel = event => {
            if (!el || !el.parentNode) return;
            el.remove();
            if (state.countdown) clearInterval(state.countdown);
            state.countdown = null;
            window.removeEventListener('keydown', cancel, true);
        };
        window.addEventListener('keydown', cancel, true);
        state.countdown = setInterval(() => {
            seconds--;
            if (el && el.parentNode) el.textContent = seconds > 0 ? `PRÓXIMA PARTIDA EM ${seconds}...` : 'PARTINDO!';
            if (seconds <= 0) {
                clearInterval(state.countdown);
                state.countdown = null;
                window.removeEventListener('keydown', cancel, true);
                if (engine.currentGame === game && !engine.paused && !window.retroApp.pauseMenuOpen) {
                    engine.restart();
                }
            }
        }, 1000);
    }

    function noteRival(name, outcome) {
        if (!name) return;
        if (!state.rivals[name]) state.rivals[name] = { wins: 0, losses: 0 };
        state.rivals[name][outcome === 'win' ? 'wins' : 'losses']++;
        write(RIVAL_KEY, state.rivals);
    }

    function rivalTaunt(name) {
        const r = state.rivals[name];
        if (!r || r.losses < 2) return;
        toast(`VINGANÇA! ${name} TE VENCEU ${r.losses}×`, '#ff5252');
    }

    /* --------------------------- wraps ---------------------------------- */
    function wrap(target, name, handler) {
        if (!target || typeof target[name] !== 'function' || target[name].__reWrapped) return;
        const original = target[name];
        const wrapped = function () {
            const result = original.apply(this, arguments);
            try { handler.call(this, result, Array.prototype.slice.call(arguments)); } catch (e) { /* isolado */ }
            return result;
        };
        wrapped.__reWrapped = true;
        target[name] = wrapped;
    }

    function wrapBefore(target, name, handler) {
        if (!target || typeof target[name] !== 'function' || target[name].__reBefore) return;
        const original = target[name];
        const wrapped = function () {
            const args = Array.prototype.slice.call(arguments);
            try { handler.call(this, args); } catch (e) { /* isolado */ }
            return original.apply(this, args);
        };
        wrapped.__reBefore = true;
        target[name] = wrapped;
    }

    const E = window.ArcadeEngine;
    if (E) {
        wrap(E.prototype, 'triggerVictory', function () {
            setCombo(state.combo + 1);
            addCoins(2 + Math.min(6, state.combo));
            mysteryGift(this);
            autoNext(this);
        });
        wrap(E.prototype, 'triggerGameOver', function () {
            setCombo(0);
            autoNext(this);
        });
    }

    const P = window.retroProfile && Object.getPrototypeOf(window.retroProfile);
    if (P) {
        wrapBefore(P, 'addXP', function (args) {
            if (state.combo > 1) {
                const mult = Math.min(4, 1 + Math.floor(state.combo / 2) * 0.5);
                args[0] = Math.ceil((Number(args[0]) || 0) * mult);
            }
        });
    }

    const Modern = window.RetroModernGames;
    if (Modern) {
        wrap(Modern.prototype, 'champEndMatch', function (result, args) {
            const sport = args[0];
            const mine = Number(args[1]) || 0;
            const theirs = Number(args[2]) || 0;
            const name = typeof args[3] === 'string' ? args[3] : (args[3] && args[3].opponentName);
            const outcome = mine > theirs ? 'win' : (mine < theirs ? 'loss' : 'draw');
            noteRival(name, outcome);
            if (outcome === 'loss' && Math.abs(mine - theirs) <= 1 && window.retroProfile) {
                window.retroProfile.addXP(60);
                toast('FOI POR POUCO! +60 XP', '#00e676');
            }
        });
    }

    const Pro = window.RetroProGames;
    if (Pro) {
        wrap(Pro.prototype, 'failObjective', function () {
            const s = this.state || {};
            const mine = s.scoreP !== undefined ? s.scoreP : s.scorePlayer;
            const theirs = s.scoreA !== undefined ? s.scoreA : s.scoreRival;
            if (mine !== undefined && theirs !== undefined && Math.abs(mine - theirs) <= 1 && window.retroProfile) {
                window.retroProfile.addXP(60);
                toast('FOI POR POUCO! +60 XP', '#00e676');
            }
        });
    }

    if (window.retroChampionship) {
        const Ch = Object.getPrototypeOf(window.retroChampionship);
        wrap(Ch, 'beginMatch', function (result) {
            if (result && result.opponentName) rivalTaunt(result.opponentName);
        });
    }

    setInterval(updateBar, 1200);
    updateBar();
    setCombo(state.combo);

    window.retroEngagement = {
        get combo() { return state.combo; },
        get rivals() { return state.rivals; },
        setCombo: setCombo,
        toast: toast
    };
})();
