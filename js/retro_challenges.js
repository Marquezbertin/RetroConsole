/* ==========================================================================
   RETRO CHALLENGES — desafios diários e salão de recordes
   Observa eventos do motor e injeta uma seção no painel do Perfil.
   ========================================================================== */

(function () {
    if (window.__retroChallengesInstalled) return;
    window.__retroChallengesInstalled = true;

    const KEY = 'retro_challenges_v1';
    const POOL = [
        { id: 'score', label: 'Somar 1.500 pontos hoje', target: 1500, xp: 80 },
        { id: 'wins', label: 'Vencer 2 partidas hoje', target: 2, xp: 100 },
        { id: 'levels', label: 'Subir 3 fases hoje', target: 3, xp: 90 },
        { id: 'games', label: 'Jogar 4 jogos diferentes hoje', target: 4, xp: 70 },
        { id: 'goals', label: 'Marcar 3 gols hoje', target: 3, xp: 80 },
        { id: 'pro', label: 'Vencer 1 jogo PRO hoje', target: 1, xp: 120 },
        { id: 'score5k', label: 'Somar 5.000 pontos hoje', target: 5000, xp: 140 }
    ];

    function today() {
        const d = new Date();
        return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' +
            String(d.getDate()).padStart(2, '0');
    }

    function dayNumber() {
        const d = new Date();
        return Math.floor(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / 86400000);
    }

    class RetroChallenges {
        constructor() {
            this.data = this.load();
            this.daily = this.pick();
        }

        load() {
            try {
                const raw = localStorage.getItem(KEY);
                const parsed = raw ? JSON.parse(raw) : {};
                return parsed && typeof parsed === 'object' ? parsed : {};
            } catch (error) { return {}; }
        }

        save() {
            try { localStorage.setItem(KEY, JSON.stringify(this.data)); } catch (error) { /* segue */ }
        }

        pick() {
            const n = dayNumber();
            const chosen = [];
            for (let i = 0; i < 3; i++) chosen.push(POOL[(n * 7 + i * 3 + Math.floor(n / 9)) % POOL.length]);
            return chosen;
        }

        state() {
            const day = today();
            if (!this.data[day]) {
                this.data[day] = { score: 0, wins: 0, levels: 0, games: [], goals: 0, pro: 0, claimed: [] };
                this.save();
            }
            return this.data[day];
        }

        track(type, amount) {
            const s = this.state();
            if (type === 'games') {
                const id = amount;
                if (id && !s.games.includes(id)) s.games.push(id);
            } else if (type === 'score') {
                s.score += Math.max(0, Number(amount) || 0);
            } else if (type === 'goals') {
                s.goals += Math.max(0, Number(amount) || 0);
            } else {
                s[type] = (s[type] || 0) + Math.max(1, Number(amount) || 1);
            }
            this.check();
        }

        valueFor(challenge) {
            const s = this.state();
            if (challenge.id === 'games') return s.games.length;
            if (challenge.id === 'score' || challenge.id === 'score5k') return s.score;
            return s[challenge.id] || 0;
        }

        check() {
            const s = this.state();
            this.daily.forEach(ch => {
                if (s.claimed.includes(ch.id)) return;
                if (this.valueFor(ch) >= ch.target) {
                    s.claimed.push(ch.id);
                    if (window.retroProfile) window.retroProfile.addXP(ch.xp);
                    if (window.retroAudio && window.retroAudio.playSuccess) window.retroAudio.playSuccess();
                }
            });
            this.save();
        }

        html() {
            const s = this.state();
            const rows = this.daily.map(ch => {
                const value = Math.min(ch.target, this.valueFor(ch));
                const pct = Math.min(100, (value / ch.target) * 100);
                const done = s.claimed.includes(ch.id);
                return `<div class="rs-challenge"><b>${done ? '★ ' : '☆ '}${ch.label}</b>` +
                    `<span style="float:right;color:${done ? '#00e676' : '#9fb3c8'}">${Math.floor(value)}/${ch.target} · +${ch.xp} XP</span>` +
                    `<div class="rs-bar"><i style="width:${pct}%"></i></div></div>`;
            }).join('');
            const records = this.records();
            const recHTML = records.length
                ? records.map(r => `<div style="display:flex;justify-content:space-between;font-size:11px;padding:3px 0;border-bottom:1px solid rgba(255,255,255,.08)">` +
                    `<span>${r.title}</span><b style="color:#ffee00">${r.score.toLocaleString('pt-BR')}</b></div>`).join('')
                : '<div style="font-size:11px;color:#7f93ad">Nenhum recorde ainda — jogue e conquiste o topo.</div>';
            return '<div class="rp-section">DESAFIOS DE HOJE • ' + today() + '</div>' + rows +
                '<div class="rp-section">SALÃO DE RECORDES</div>' + recHTML;
        }

        records() {
            const out = [];
            try {
                const db = window.RETRO_GAMES_DATABASE || [];
                const byId = new Map(db.map(g => [g.id, g.title]));
                for (let i = 0; i < localStorage.length; i++) {
                    const key = localStorage.key(i);
                    if (!key || key.indexOf('retro_hs_') !== 0) continue;
                    const value = Number(localStorage.getItem(key));
                    if (!Number.isFinite(value) || value <= 0) continue;
                    const id = key.slice('retro_hs_'.length);
                    out.push({ title: byId.get(id) || id, score: value });
                }
            } catch (error) { /* segue */ }
            return out.sort((a, b) => b.score - a.score).slice(0, 5);
        }
    }

    window.retroChallenges = new RetroChallenges();

    function wrap(target, name, handler) {
        if (!target || typeof target[name] !== 'function' || target[name].__rcWrapped) return;
        const original = target[name];
        const wrapped = function () {
            const result = original.apply(this, arguments);
            try { handler.call(this, result, Array.prototype.slice.call(arguments)); } catch (e) { /* isolado */ }
            return result;
        };
        wrapped.__rcWrapped = true;
        target[name] = wrapped;
    }

    const C = window.retroChallenges;
    const E = window.ArcadeEngine;
    if (E) {
        wrap(E.prototype, 'addScore', function (r, args) { C.track('score', args[0]); });
        wrap(E.prototype, 'triggerVictory', function () { C.track('wins', 1); });
        wrap(E.prototype, 'advanceLevel', function () { C.track('levels', 1); });
        wrap(E.prototype, 'loadGame', function (r, args) {
            if (args[0] && args[0].id) C.track('games', args[0].id);
        });
    }
    const Modern = window.RetroModernGames;
    if (Modern) {
        wrap(Modern.prototype, 'champEndMatch', function (r, args) {
            if (args[0] === 'soccer') C.track('goals', Number(args[1]) || 0);
        });
    }
    const Pro = window.RetroProGames;
    if (Pro) {
        wrap(Pro.prototype, 'completeObjective', function () { C.track('pro', 1); });
    }

    /* Injeta a seção no painel do Perfil sem alterar o método original. */
    const Profile = window.retroProfile && Object.getPrototypeOf(window.retroProfile);
    if (Profile) {
        wrap(Profile, 'render', function () {
            const content = document.getElementById('rpContent');
            if (!content) return;
            const section = document.createElement('div');
            section.className = 'rp-challenges';
            section.innerHTML = C.html();
            content.appendChild(section);
        });
    }
})();
