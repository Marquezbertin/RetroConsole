/* ==========================================================================
   RETRO SHOWCASE — boot cinematográfico, attract mode, capas procedurais
   e ritual de inserção do cartucho. Camada 100% visual/aditiva.
   ========================================================================== */

(function () {
    if (window.__retroShowcaseInstalled) return;
    window.__retroShowcaseInstalled = true;

    const AUTOMATED = !!(navigator.webdriver || /[?&]noattract=1/.test(location.search));
    const coverCache = new Map();

    /* ------------------------------- CSS -------------------------------- */
    const css = `
    .rs-boot { position:fixed; inset:0; z-index:10001; display:flex; flex-direction:column;
        align-items:center; justify-content:center; gap:18px; background:radial-gradient(circle at 50% 45%,#0d2340,#03050d 70%);
        font-family:Consolas,monospace; color:#e6f4ff; transition:opacity .6s; }
    .rs-boot.rs-hide { opacity:0; pointer-events:none; }
    .rs-boot-logo { font-size:clamp(34px,7vw,78px); font-weight:900; letter-spacing:6px;
        color:#00e5ff; text-shadow:0 0 22px #00e5ff,0 0 60px #0088ff; animation:rsFlicker .35s 3; }
    .rs-boot-logo span { color:#ff3d9a; text-shadow:0 0 22px #ff3d9a; }
    .rs-boot-sub { font-size:13px; letter-spacing:5px; color:#ffee00; }
    .rs-boot-bar { width:min(420px,70vw); height:8px; border-radius:5px; background:rgba(255,255,255,.12); overflow:hidden; }
    .rs-boot-bar i { display:block; height:100%; width:0; background:linear-gradient(90deg,#00e5ff,#ff3d9a,#ffee00);
        animation:rsLoad 2.7s ease-in-out forwards; }
    .rs-boot-hint { font-size:11px; color:#7f93ad; margin-top:8px; }
    @keyframes rsLoad { to { width:100%; } }
    @keyframes rsFlicker { 0%,100%{opacity:1} 50%{opacity:.35} }

    .rs-attract-ticker { position:absolute; left:0; right:0; bottom:0; z-index:40; padding:8px 14px;
        background:linear-gradient(90deg,rgba(4,8,20,.92),rgba(12,30,60,.92)); border-top:2px solid #00e5ff;
        font:12px Consolas,monospace; color:#dbe9ff; pointer-events:none; }
    .rs-attract-ticker b { color:#ffee00; text-shadow:0 0 10px #ffee00; }
    .rs-coin { display:inline-block; margin-left:14px; color:#00e676; font-weight:bold;
        animation:rsBlink 1s steps(2) infinite; }
    @keyframes rsBlink { 50%{opacity:.15} }

    .rs-cart { position:fixed; inset:0; z-index:10000; pointer-events:none; display:flex;
        align-items:center; justify-content:center; perspective:900px; }
    .rs-cart-shell { width:250px; height:150px; border-radius:12px 12px 4px 4px;
        background:linear-gradient(160deg,#2f3f5c,#111a2c); border:3px solid #7fd7ff;
        box-shadow:0 0 40px rgba(0,229,255,.5); display:flex; flex-direction:column;
        align-items:center; justify-content:center; gap:10px; animation:rsInsert .78s ease-in forwards; }
    .rs-cart-label { font:bold 13px Consolas,monospace; color:#ffee00; text-align:center; padding:0 12px; }
    .rs-cart-chip { width:74px; height:44px; border-radius:5px; background:linear-gradient(135deg,#d4af37,#8a6a12);
        box-shadow:inset 0 0 0 3px rgba(0,0,0,.25); }
    .rs-cart-flash { position:absolute; width:min(70vw,560px); height:6px; border-radius:6px;
        background:#ffffff; box-shadow:0 0 60px 24px rgba(255,255,255,.8); animation:rsFlash .78s ease-out forwards; }
    @keyframes rsInsert { 0%{transform:translateY(120%) rotateX(25deg);opacity:0}
        55%{transform:translateY(0) rotateX(0);opacity:1} 100%{transform:translateY(28%) scale(.85);opacity:0} }
    @keyframes rsFlash { 0%,55%{opacity:0} 70%{opacity:1} 100%{opacity:0} }

    .rs-cover { width:100%; height:62px; display:block; object-fit:cover; border-radius:5px 5px 0 0;
        margin:-2px 0 6px; background:#0b1020; }
    .rs-challenge { background:rgba(255,238,0,.08); border:1px solid rgba(255,238,0,.35);
        border-radius:9px; padding:9px 12px; margin-bottom:7px; font-size:12px; }
    .rs-challenge b { color:#ffee00; }
    .rs-challenge .rs-bar { height:6px; border-radius:3px; background:rgba(255,255,255,.12); margin-top:6px; overflow:hidden; }
    .rs-challenge .rs-bar i { display:block; height:100%; background:linear-gradient(90deg,#00e676,#ffee00); }
    `;
    const style = document.createElement('style');
    style.id = 'rsStyles';
    style.textContent = css;
    document.head.appendChild(style);

    /* --------------------------- boot cinematic -------------------------- */
    function boot(onDone) {
        if (AUTOMATED) { onDone(); return; }
        const el = document.createElement('div');
        el.id = 'rsBoot';
        el.className = 'rs-boot';
        el.innerHTML = '<div class="rs-boot-logo">RETRO<span>CONSOLE</span></div>' +
            '<div class="rs-boot-sub">SISTEMA 2026 • EDIÇÃO DEFINITIVA</div>' +
            '<div class="rs-boot-bar"><i></i></div>' +
            '<div class="rs-boot-hint">TECLA / CLIQUE PARA PULAR</div>';
        document.body.appendChild(el);
        let finished = false;
        const finish = () => {
            if (finished) return;
            finished = true;
            el.classList.add('rs-hide');
            setTimeout(() => { if (el.parentNode) el.parentNode.removeChild(el); onDone(); }, 420);
        };
        el.addEventListener('pointerdown', finish);
        window.addEventListener('keydown', finish, { once: true });
        setTimeout(finish, 3000);
    }

    /* --------------------------- attract mode ---------------------------- */
    const ATTRACT_GAMES = ['modern_soccer', 'modern_volley', 'modern_basket', 'pro_bomberman',
        'pro_racing', 'pro_pool', 'pro_buttonfootball', 'pacman', 'snes_super_salto', 'tetris'];

    const Showcase = {
        active: false,
        raf: 0,
        timer: 0,
        changeTimer: 0,
        ticker: null,
        app: null,
        input: {},

        start(app) {
            if (this.active || AUTOMATED || !app || app.pauseMenuOpen) return;
            this.app = app;
            this.active = true;
            const bezel = document.querySelector('.crt-bezel');
            if (bezel) {
                this.ticker = document.createElement('div');
                this.ticker.className = 'rs-attract-ticker';
                bezel.appendChild(this.ticker);
            }
            this.nextGame();
            this.changeTimer = setInterval(() => { if (this.active) this.nextGame(); }, 14000);
            this.drive();
            const exit = event => {
                if (!this.active) return;
                if (event && event.type === 'keydown') {
                    event.preventDefault();
                    event.stopImmediatePropagation();
                }
                this.stop();
            };
            window.addEventListener('keydown', exit, true);
            window.addEventListener('pointerdown', exit, true);
        },

        nextGame() {
            const app = this.app;
            if (!app) return;
            const ids = ATTRACT_GAMES.filter(id => window.RETRO_GAMES_DATABASE.some(g => g.id === id));
            const id = ids[Math.floor(Math.random() * ids.length)] || ids[0];
            if (!id) return;
            const game = window.RETRO_GAMES_DATABASE.find(g => g.id === id);
            app.selectGame(game);
            app.startSelectedGame();
            if (this.ticker) {
                const s = app.engine.proGames && app.engine.proGames.state;
                this.ticker.innerHTML = '<b>AGORA JOGANDO:</b> ' + game.title +
                    ' <span style="color:#7fd7ff">• ' + (game.badge || game.genre) + '</span>' +
                    (s && s.level ? ' <span style="color:#ff9100">• FASE ' + s.level + '/15</span>' : '') +
                    '<span class="rs-coin">● INSERT COIN / TECLA PARA JOGAR</span>';
            }
        },

        drive() {
            if (!this.active) return;
            const eng = this.app.engine;
            if (eng && !eng.gameOver) {
                const t = performance.now() / 1000;
                Object.keys(eng.keys).forEach(k => { eng.keys[k] = false; });
                const codes = ['ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown', 'Space', 'KeyX'];
                codes.forEach((code, i) => {
                    const wave = Math.sin(t * (1.3 + i * 0.31) + i * 2.1);
                    eng.keys[code] = wave > 0.42;
                });
            }
            const pads = typeof navigator.getGamepads === 'function' ? navigator.getGamepads() : [];
            if (Array.from(pads || []).some(p => p && p.buttons && p.buttons.some(b => b.pressed || b.value > 0.5))) {
                this.stop();
                return;
            }
            this.raf = requestAnimationFrame(() => this.drive());
        },

        stop() {
            if (!this.active) return;
            this.active = false;
            clearInterval(this.changeTimer);
            cancelAnimationFrame(this.raf);
            if (this.ticker && this.ticker.parentNode) this.ticker.parentNode.removeChild(this.ticker);
            this.ticker = null;
            const app = this.app;
            if (app) {
                app.stopCurrentSession();
                app.menuActive = true;
                app.engine.paused = true;
                if (typeof app.syncTheaterLayout === 'function') app.syncTheaterLayout();
                if (typeof app.showAttractScreen === 'function') app.showAttractScreen();
                app.renderGamesList();
                const marquee = document.getElementById('marqueeGameTitle');
                if (marquee) marquee.textContent = 'ESCOLHA UM JOGO';
            }
        }
    };
    window.retroShowcase = Showcase;

    /* ------------------------ ritual do cartucho ------------------------- */
    function cartridgeRitual(game) {
        if (AUTOMATED || !game) return;
        const el = document.createElement('div');
        el.className = 'rs-cart';
        el.innerHTML = '<div class="rs-cart-flash"></div><div class="rs-cart-shell">' +
            '<div class="rs-cart-chip"></div><div class="rs-cart-label">' +
            String(game.title || 'CARTUCHO').toUpperCase().slice(0, 34) + '</div></div>';
        document.body.appendChild(el);
        setTimeout(() => { if (el.parentNode) el.parentNode.removeChild(el); }, 820);
        if (window.retroAudio) {
            if (typeof window.retroAudio.playNav === 'function') window.retroAudio.playNav();
            setTimeout(() => {
                if (window.retroAudio && typeof window.retroAudio.playCard === 'function') window.retroAudio.playCard();
            }, 420);
        }
    }

    function wrap(target, name, handler) {
        if (!target || typeof target[name] !== 'function' || target[name].__rsWrapped) return;
        const original = target[name];
        const wrapped = function () {
            const result = original.apply(this, arguments);
            try { handler.call(this, result, Array.prototype.slice.call(arguments)); } catch (e) { /* isolado */ }
            return result;
        };
        wrapped.__rsWrapped = true;
        target[name] = wrapped;
    }

    /* --------------------------- capas procedurais ----------------------- */
    function coverFor(game) {
        if (coverCache.has(game.id)) return coverCache.get(game.id);
        const canvas = document.createElement('canvas');
        canvas.width = 240;
        canvas.height = 76;
        const c = canvas.getContext('2d');
        let h = 0;
        for (let i = 0; i < game.id.length; i++) h = (h * 31 + game.id.charCodeAt(i)) | 0;
        const color = game.color || '#00e5ff';
        const bg = c.createLinearGradient(0, 0, 240, 76);
        bg.addColorStop(0, '#050a18');
        bg.addColorStop(1, color);
        c.fillStyle = bg;
        c.fillRect(0, 0, 240, 76);
        c.globalAlpha = 0.22;
        for (let i = 0; i < 26; i++) {
            const x = (Math.abs(h) + i * 73) % 240;
            const y = (i * 29 + Math.abs(h >> 3)) % 76;
            c.fillStyle = i % 2 ? '#ffffff' : color;
            c.fillRect(x, y, 3 + (i % 5) * 3, 3);
        }
        c.globalAlpha = 1;
        const genre = String(game.genre || '').toLowerCase();
        const icon = /futebol|botão|vôlei|basquete/.test(genre) ? '●' :
            /xadrez|tabuleiro|estrat/.test(genre) ? '♞' :
                /corrida|velocidade/.test(genre) ? '▰' :
                    /cartas|paciência|solit/.test(genre) ? '♠' :
                        /ação|labirinto/.test(genre) ? '✸' :
                            /bilhar|precisão/.test(genre) ? '◉' : '▣';
        c.fillStyle = 'rgba(0,0,0,.45)';
        c.fillRect(150, 8, 80, 60);
        c.fillStyle = color;
        c.font = 'bold 44px Consolas,monospace';
        c.textAlign = 'center';
        c.fillText(icon, 190, 52);
        c.textAlign = 'left';
        c.fillStyle = '#ffffff';
        c.font = 'bold 12px Consolas,monospace';
        const title = String(game.title || '').toUpperCase();
        c.fillText(title.slice(0, 23), 8, 22);
        if (title.length > 23) c.fillText(title.slice(23, 46), 8, 38);
        c.fillStyle = color;
        c.font = '10px Consolas,monospace';
        c.fillText((game.badge || game.platform || '').toUpperCase().slice(0, 22), 8, 62);
        const url = canvas.toDataURL('image/png');
        coverCache.set(game.id, url);
        return url;
    }

    function installCovers(app) {
        const App = Object.getPrototypeOf(app);
        wrap(App, 'renderGamesList', function () {
            const cards = document.querySelectorAll('#gamesGrid .game-cartridge');
            const byTitle = new Map();
            window.RETRO_GAMES_DATABASE.forEach(g => byTitle.set(g.title, g));
            cards.forEach(card => {
                if (card.querySelector('.rs-cover')) return;
                const titleEl = card.querySelector('.cartridge-title');
                const game = titleEl && byTitle.get(titleEl.textContent.trim());
                if (!game) return;
                const img = document.createElement('img');
                img.className = 'rs-cover';
                img.alt = '';
                img.src = coverFor(game);
                card.insertBefore(img, card.firstChild);
            });
        });
    }

    /* ------------------------------- boot -------------------------------- */
    function onReady() {
        const app = window.retroApp;
        if (!app) return;
        const App = Object.getPrototypeOf(app);
        wrap(App, 'startSelectedGame', function () {
            cartridgeRitual(this.engine.currentGame);
        });
        installCovers(app);
        app.renderGamesList();
        boot(() => {
            setTimeout(() => Showcase.start(app), 2500);
        });
    }

    if (document.readyState === 'loading') {
        window.addEventListener('DOMContentLoaded', onReady, { once: true });
    } else {
        onReady();
    }
})();
