/* ==========================================================================
   PERFIL RETRO — progresso unificado de todo o console
   XP, conquistas, estatisticas e desbloqueios. Camada observadora: nao
   altera nenhuma mecanica dos jogos.
   ========================================================================== */

(function () {
    const KEY = 'retro_profile_v1';

    const ACHIEVEMENTS = [
        { id: 'first_game', name: 'Primeira Ficha', desc: 'Iniciar seu primeiro jogo', xp: 20, test: p => p.data.stats.plays >= 1 },
        { id: 'score_1k', name: 'Pontuador', desc: 'Somar 1.000 pontos no total', xp: 40, test: p => p.data.stats.totalScore >= 1000 },
        { id: 'score_10k', name: 'Máquina de Pontos', desc: 'Somar 10.000 pontos no total', xp: 80, test: p => p.data.stats.totalScore >= 10000 },
        { id: 'win_1', name: 'Primeira Vitória', desc: 'Vencer uma partida', xp: 50, test: p => p.data.stats.wins >= 1 },
        { id: 'win_10', name: 'Campeão Nato', desc: 'Vencer 10 partidas', xp: 100, test: p => p.data.stats.wins >= 10 },
        { id: 'win_50', name: 'Lenda do Console', desc: 'Vencer 50 partidas', xp: 250, test: p => p.data.stats.wins >= 50 },
        { id: 'level_5', name: 'Em Ascensão', desc: 'Alcançar a fase 5 em qualquer jogo', xp: 40, test: p => p.data.stats.maxLevel >= 5 },
        { id: 'level_10', name: 'Veterano', desc: 'Alcançar a fase 10', xp: 90, test: p => p.data.stats.maxLevel >= 10 },
        { id: 'level_15', name: 'Zerou Tudo', desc: 'Chegar à fase 15 de um jogo PRO', xp: 200, test: p => p.data.stats.maxLevel >= 15 },
        { id: 'goal_1', name: 'Gol de Placa', desc: 'Marcar um gol no futebol', xp: 40, test: p => p.data.stats.goals >= 1 },
        { id: 'goal_10', name: 'Artilheiro', desc: 'Marcar 10 gols', xp: 90, test: p => p.data.stats.goals >= 10 },
        { id: 'pool_10', name: 'Mestre do Taco', desc: 'Encaixar 10 bolas na sinuca', xp: 70, test: p => p.data.stats.potted >= 10 },
        { id: 'checkmate', name: 'Grande Mestre', desc: 'Dar xeque-mate no xadrez PRO', xp: 100, test: p => !!p.data.stats.proWins.chess },
        { id: 'cards_52', name: 'Paciência de Santo', desc: 'Completar um Klondike', xp: 100, test: p => !!p.data.stats.proWins.solitaire },
        { id: 'domino_win', name: 'Rei do Dominó', desc: 'Zerar a mão primeiro', xp: 80, test: p => !!p.data.stats.proWins.domino },
        { id: 'bomb_master', name: 'Explosivo', desc: 'Escapar de um labirinto bomba', xp: 90, test: p => !!p.data.stats.proWins.bomberman },
        { id: 'racing_win', name: 'Volante de Ouro', desc: 'Vencer uma corrida PRO', xp: 80, test: p => !!p.data.stats.proWins.racing },
        { id: 'resta_win', name: 'Mente Ágil', desc: 'Vencer no Resta 1', xp: 70, test: p => !!p.data.stats.proWins.resta1 },
        { id: 'champion', name: 'Taça na Estante', desc: 'Vencer uma copa do campeonato', xp: 150, test: p => p.data.stats.championships >= 1 },
        { id: 'all_rounder', name: 'Onipresente', desc: 'Jogar os 8 jogos PRO', xp: 180, test: p => Object.keys(p.data.stats.proPlayed || {}).length >= 8 }
    ];

    const THEMES = [
        { id: 'classic', name: 'CLÁSSICO', desc: 'Visual original do console', level: 1, cls: '' },
        { id: 'amber', name: 'CRT ÂMBAR', desc: 'Monitor âmbar de arquivo', level: 2, cls: 'rp-amber' },
        { id: 'neon', name: 'NEON', desc: 'Gabinete ciano e magenta', level: 3, cls: 'rp-neon' },
        { id: 'matrix', name: 'MATRIX', desc: 'Terminal verde fosforescente', level: 5, cls: 'rp-matrix' },
        { id: 'sunset', name: 'SUNSET', desc: 'Arco-íris retrô', level: 8, cls: 'rp-sunset' }
    ];

    function xpNeeded(level) {
        return 120 + (level - 1) * 90;
    }

    class RetroProfile {
        constructor() {
            this.data = this.load();
            this.lastXP = 0;
        }

        load() {
            const fresh = {
                xp: 0, level: 1, theme: 'classic',
                unlocked: [], achievements: [],
                stats: {
                    plays: 0, totalScore: 0, wins: 0, maxLevel: 1,
                    goals: 0, potted: 0, championships: 0,
                    proWins: {}, proPlayed: {}, games: []
                }
            };
            try {
                const raw = localStorage.getItem(KEY);
                if (!raw) return fresh;
                const parsed = JSON.parse(raw);
                return {
                    xp: Number(parsed.xp) || 0,
                    level: Math.max(1, Number(parsed.level) || 1),
                    theme: parsed.theme || 'classic',
                    unlocked: Array.isArray(parsed.unlocked) ? parsed.unlocked : [],
                    achievements: Array.isArray(parsed.achievements) ? parsed.achievements : [],
                    stats: Object.assign(fresh.stats, parsed.stats || {})
                };
            } catch (error) { return fresh; }
        }

        save() {
            try { localStorage.setItem(KEY, JSON.stringify(this.data)); } catch (error) { /* segue */ }
        }

        addXP(amount) {
            const n = Math.max(0, Math.round(amount || 0));
            if (!n) return;
            this.data.xp += n;
            this.lastXP += n;
            while (this.data.xp >= xpNeeded(this.data.level)) {
                this.data.xp -= xpNeeded(this.data.level);
                this.data.level++;
            }
            this.checkUnlocks();
            this.checkAchievements();
            this.save();
        }

        checkUnlocks() {
            THEMES.forEach(theme => {
                if (this.data.level >= theme.level && !this.data.unlocked.includes(theme.id)) {
                    this.data.unlocked.push(theme.id);
                }
            });
        }

        checkAchievements() {
            ACHIEVEMENTS.forEach(ach => {
                if (this.data.achievements.includes(ach.id)) return;
                try {
                    if (ach.test(this)) {
                        this.data.achievements.push(ach.id);
                        this.data.xp += ach.xp;
                        this.lastXP += ach.xp;
                    }
                } catch (error) { /* ignora */ }
            });
            while (this.data.xp >= xpNeeded(this.data.level)) {
                this.data.xp -= xpNeeded(this.data.level);
                this.data.level++;
            }
            this.checkUnlocks();
        }

        bumpLevel(level) {
            const lv = Number(level) || 1;
            if (lv > this.data.stats.maxLevel) {
                this.data.stats.maxLevel = lv;
                this.checkAchievements();
                this.save();
            }
        }

        theme() {
            return THEMES.find(t => t.id === this.data.theme) || THEMES[0];
        }

        applyTheme() {
            document.body.classList.remove('rp-amber', 'rp-neon', 'rp-matrix', 'rp-sunset');
            const theme = this.theme();
            if (theme.cls) document.body.classList.add(theme.cls);
        }

        selectTheme(id) {
            if (!this.data.unlocked.includes(id)) return;
            this.data.theme = id;
            this.save();
            this.applyTheme();
            if (window.retroAudio) window.retroAudio.playNav();
            if (this.modalOpen) this.render();
        }

        reset() {
            localStorage.removeItem(KEY);
            this.data = this.load();
            this.applyTheme();
            if (this.modalOpen) this.render();
        }
    }

    window.retroProfile = new RetroProfile();
    window.retroProfile.applyTheme();

    /* ----------------------- observador de eventos ---------------------- */

    function wrap(target, name, handler) {
        if (!target || typeof target[name] !== 'function' || target[name].__rpWrapped) return;
        const original = target[name];
        const wrapped = function () {
            const result = original.apply(this, arguments);
            try { handler.call(this, result, Array.prototype.slice.call(arguments)); } catch (e) { /* isolado */ }
            return result;
        };
        wrapped.__rpWrapped = true;
        target[name] = wrapped;
    }

    const P = window.retroProfile;
    const E = window.ArcadeEngine;
    if (E) {
        wrap(E.prototype, 'loadGame', function (result, args) {
            const game = args[0];
            if (!game) return;
            const s = P.data.stats;
            s.plays++;
            if (!s.games.includes(game.id)) s.games.push(game.id);
            P.addXP(5);
        });
        wrap(E.prototype, 'addScore', function (result, args) {
            const pts = Math.max(0, Number(args[0]) || 0);
            P.data.stats.totalScore += pts;
            P.addXP(Math.max(1, Math.floor(pts / 50)));
        });
        wrap(E.prototype, 'advanceLevel', function () {
            P.bumpLevel(this.level);
            P.addXP(25);
        });
        wrap(E.prototype, 'triggerVictory', function () {
            P.data.stats.wins++;
            P.addXP(100);
        });
        wrap(E.prototype, 'loseLife', function (result, args) {
            if (result) P.addXP(2);
        });
    }

    const Pro = window.RetroProGames;
    if (Pro) {
        wrap(Pro.prototype, 'completeObjective', function (result, args) {
            const key = this.key;
            const s = P.data.stats;
            s.proPlayed[key] = true;
            s.proWins[key] = true;
            P.addXP(150);
            P.bumpLevel(this.engine.level);
        });
        wrap(Pro.prototype, 'init', function (result, args) {
            const key = this.key || args[0];
            if (key) {
                P.data.stats.proPlayed[key] = true;
                P.checkAchievements();
            }
        });
        wrap(Pro.prototype, 'updatePool', function () {
            const before = this.state && this.state.potted;
            if (before !== undefined) P.data.stats.potted = Math.max(P.data.stats.potted, before);
        });
    }

    const Modern = window.RetroModernGames;
    if (Modern) {
        wrap(Modern.prototype, 'champEndMatch', function (result, args) {
            const sport = args[0];
            const playerScore = Number(args[1]) || 0;
            if (sport === 'soccer') P.data.stats.goals += playerScore;
            if (result && result.outcome === 'win' && playerScore > 0) {
                P.data.stats.wins++;
                P.addXP(80);
            }
        });
        wrap(Modern.prototype, 'initSoccer', function () { P.addXP(3); });
        wrap(Modern.prototype, 'initVolley', function () { P.addXP(3); });
        wrap(Modern.prototype, 'initBasket', function () { P.addXP(3); });
    }

    if (window.retroChampionship) {
        wrap(Object.getPrototypeOf(window.retroChampionship), 'endMatch', function (result, args) {
            const cup = this.cups && this.cups[args[0]];
            if (cup && cup.champion) {
                P.data.stats.championships++;
                P.addXP(200);
            }
        });
    }

    /* ------------------------------- UI -------------------------------- */

    function injectStyles() {
        const css = `
        .rp-btn { cursor:pointer; user-select:none; }
        #rpModal { position:fixed; inset:0; z-index:9999; display:none; align-items:center;
            justify-content:center; background:rgba(3,6,16,.86); backdrop-filter:blur(4px);
            font-family:Consolas,monospace; color:#e6edf3; }
        #rpModal.rp-open { display:flex; }
        .rp-panel { width:min(880px,94vw); max-height:92vh; overflow:auto; padding:22px 26px;
            background:linear-gradient(160deg,#0c1830,#070b16); border:2px solid #00e5ff;
            border-radius:16px; box-shadow:0 0 45px rgba(0,229,255,.25); }
        .rp-head { display:flex; align-items:center; justify-content:space-between; gap:12px; }
        .rp-title { font-size:20px; font-weight:700; color:#00e5ff; text-shadow:0 0 14px #00e5ff; }
        .rp-close { background:#1b2d4d; color:#ffee00; border:1px solid #ffee00; border-radius:8px;
            padding:6px 14px; cursor:pointer; font:bold 13px Consolas,monospace; }
        .rp-level { font-size:38px; font-weight:700; color:#ffee00; text-shadow:0 0 16px #ffee00; }
        .rp-xpbar { height:12px; border-radius:6px; background:rgba(255,255,255,.12); overflow:hidden; margin:8px 0 14px; }
        .rp-xpfill { height:100%; background:linear-gradient(90deg,#00e5ff,#7c4dff); transition:width .3s; }
        .rp-stats { display:grid; grid-template-columns:repeat(auto-fit,minmax(120px,1fr)); gap:10px; margin-bottom:18px; }
        .rp-stat { background:rgba(255,255,255,.06); border:1px solid rgba(120,180,255,.25);
            border-radius:10px; padding:9px 12px; }
        .rp-stat b { display:block; font-size:20px; color:#00e676; }
        .rp-stat span { font-size:11px; color:#9fb3c8; }
        .rp-section { font-size:13px; color:#ffee00; margin:14px 0 8px; letter-spacing:1px; }
        .rp-grid { display:grid; grid-template-columns:repeat(auto-fit,minmax(200px,1fr)); gap:8px; }
        .rp-ach { display:flex; gap:10px; align-items:center; padding:8px 10px; border-radius:9px;
            background:rgba(255,255,255,.05); border:1px solid rgba(255,255,255,.1); }
        .rp-ach.rp-done { border-color:#00e676; background:rgba(0,230,118,.1); }
        .rp-icon { width:30px; height:30px; flex:none; display:grid; place-items:center; border-radius:50%;
            background:#22304a; color:#7d8da3; font-size:16px; }
        .rp-done .rp-icon { background:#00e676; color:#04140b; }
        .rp-ach b { font-size:12px; } .rp-ach small { display:block; color:#9fb3c8; font-size:10px; }
        .rp-theme { background:rgba(255,255,255,.06); border:1px solid rgba(255,255,255,.15);
            color:#e6edf3; border-radius:8px; padding:8px 12px; cursor:pointer; font:12px Consolas,monospace; }
        .rp-theme.rp-active { border-color:#00e5ff; color:#00e5ff; }
        .rp-theme:disabled { opacity:.4; cursor:not-allowed; }
        body.rp-amber .crt-bezel, body.rp-amber #gameCanvas { filter:sepia(.75) saturate(1.5) hue-rotate(-12deg) !important; }
        body.rp-neon .crt-bezel { box-shadow:0 0 42px rgba(0,229,255,.35), inset 0 0 28px rgba(255,0,200,.16) !important; }
        body.rp-matrix #gameCanvas { filter:grayscale(1) sepia(1) hue-rotate(70deg) saturate(2.2) !important; }
        body.rp-sunset .crt-bezel { background:linear-gradient(135deg,#2a1040,#122b4a) !important; }
        `;
        const style = document.createElement('style');
        style.id = 'rpStyles';
        style.textContent = css;
        document.head.appendChild(style);
    }

    RetroProfile.prototype.open = function () {
        if (!document.getElementById('rpStyles')) injectStyles();
        if (!document.getElementById('rpModal')) this.createUI();
        this.modalOpen = true;
        document.getElementById('rpModal').classList.add('rp-open');
        this.render();
        if (window.retroAudio) window.retroAudio.playNav();
    };

    RetroProfile.prototype.close = function () {
        this.modalOpen = false;
        const modal = document.getElementById('rpModal');
        if (modal) modal.classList.remove('rp-open');
    };

    RetroProfile.prototype.createUI = function () {
        const modal = document.createElement('div');
        modal.id = 'rpModal';
        modal.setAttribute('role', 'dialog');
        modal.setAttribute('aria-label', 'Perfil Retro');
        modal.innerHTML = '<div class="rp-panel" id="rpContent"></div>';
        modal.addEventListener('click', event => {
            if (event.target === modal) this.close();
        });
        document.body.appendChild(modal);
        document.addEventListener('keydown', event => {
            if (event.code === 'Escape' && this.modalOpen) this.close();
        });
    };

    RetroProfile.prototype.render = function () {
        const content = document.getElementById('rpContent');
        if (!content) return;
        const d = this.data;
        const need = xpNeeded(d.level);
        const pct = Math.max(0, Math.min(100, (d.xp / need) * 100));
        const s = d.stats;
        const stats = [
            ['PARTIDAS', s.plays], ['VITÓRIAS', s.wins], ['PONTOS', s.totalScore.toLocaleString('pt-BR')],
            ['FASE MÁX', s.maxLevel], ['GOLS', s.goals], ['BOLAS', s.potted],
            ['TROFÉUS', s.championships], ['CONQUISTAS', `${d.achievements.length}/${ACHIEVEMENTS.length}`]
        ];
        const achHTML = ACHIEVEMENTS.map(a => {
            const done = d.achievements.includes(a.id);
            return `<div class="rp-ach ${done ? 'rp-done' : ''}"><div class="rp-icon">${done ? '★' : '☆'}</div>` +
                `<div><b>${a.name}</b><small>${a.desc} · +${a.xp} XP</small></div></div>`;
        }).join('');
        const themeHTML = THEMES.map(t => {
            const unlocked = d.unlocked.includes(t.id);
            const active = d.theme === t.id;
            return `<button class="rp-theme ${active ? 'rp-active' : ''}" data-theme="${t.id}" ` +
                `${unlocked ? '' : 'disabled'}>${unlocked ? (active ? '● ' : '') : '🔒 '}${t.name} · ${unlocked ? 'NÍVEL ' + t.level : 'NÍVEL ' + t.level}</button>`;
        }).join('');
        content.innerHTML =
            `<div class="rp-head"><div class="rp-title">🏆 PERFIL RETRO</div>` +
            `<button class="rp-close" id="rpClose">FECHAR ✕</button></div>` +
            `<div class="rp-level">NÍVEL ${d.level} <span style="font-size:13px;color:#9fb3c8">${d.xp}/${need} XP</span></div>` +
            `<div class="rp-xpbar"><div class="rp-xpfill" style="width:${pct}%"></div></div>` +
            `<div class="rp-stats">${stats.map(x => `<div class="rp-stat"><b>${x[1]}</b><span>${x[0]}</span></div>`).join('')}</div>` +
            `<div class="rp-section">CONQUISTAS</div><div class="rp-grid">${achHTML}</div>` +
            `<div class="rp-section">TEMAS DESBLOQUEADOS</div><div class="rp-grid">${themeHTML}</div>`;
        document.getElementById('rpClose').addEventListener('click', () => this.close());
        content.querySelectorAll('[data-theme]').forEach(btn => {
            btn.addEventListener('click', () => this.selectTheme(btn.getAttribute('data-theme')));
        });
    };

    function injectButton() {
        if (document.getElementById('btnRetroProfile')) return;
        const actions = document.querySelector('.cabinet-actions');
        if (!actions) return;
        const btn = document.createElement('button');
        btn.id = 'btnRetroProfile';
        btn.className = 'arcade-btn rp-btn';
        btn.textContent = '🏆 PERFIL';
        btn.addEventListener('click', () => {
            if (window.retroProfile.modalOpen) window.retroProfile.close();
            else window.retroProfile.open();
        });
        actions.appendChild(btn);
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', injectButton);
    } else {
        injectButton();
    }
})();
