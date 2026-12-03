/* ==========================================================================
   RETRO PRO ARCADE — 8 jogos profissionais, 15 fases cada
   Nucleo: graficos, objetivos, dificuldade progressiva e persistencia.
   ========================================================================== */

const PRO_MAX_LEVEL = 15;
const PRO_GAME_KEYS = ['pool', 'chess', 'racing', 'buttonfootball', 'solitaire', 'domino', 'resta1', 'bomberman'];

const PRO_GAME_INFO = {
    pool: { name: 'SINUCA PRO', objective: 'Encaiste todas as bolas' },
    chess: { name: 'XADREZ PRO', objective: 'Dê xeque-mate no computador' },
    racing: { name: 'TURBO PRO', objective: 'Complete as voltas no tempo' },
    buttonfootball: { name: 'BOTÃO PRO', objective: 'Marque gols antes do apito' },
    solitaire: { name: 'PACIÊNCIA PRO', objective: 'Leve 52 cartas às fundações' },
    domino: { name: 'DOMINÓ PRO', objective: 'Esvazie sua mão primeiro' },
    resta1: { name: 'RESTA 1 PRO', objective: 'Vença o adversário na contagem' },
    bomberman: { name: 'BOMBER PRO', objective: 'Destrua blocos e ache a saída' }
};

class ProProgress {
    constructor() {
        this.key = 'retro_pro_progress_v1';
        this.data = this.load();
    }
    load() {
        try {
            const raw = localStorage.getItem(this.key);
            const parsed = raw ? JSON.parse(raw) : {};
            return parsed && typeof parsed === 'object' ? parsed : {};
        } catch (error) { return {}; }
    }
    save() {
        try { localStorage.setItem(this.key, JSON.stringify(this.data)); } catch (error) { /* segue sem salvar */ }
    }
    getLevel(gameKey) {
        const value = Number(this.data[gameKey]);
        return Number.isFinite(value) && value >= 1 ? Math.min(PRO_MAX_LEVEL, value) : 1;
    }
    setLevel(gameKey, level) {
        this.data[gameKey] = Math.max(this.getLevel(gameKey), Math.min(PRO_MAX_LEVEL, level));
        this.save();
    }
    reset(gameKey) {
        if (gameKey) delete this.data[gameKey]; else this.data = {};
        this.save();
    }
}

class ProGraphics {
    constructor(ctx) {
        this.ctx = ctx;
        this.particles = [];
        this.shake = 0;
    }

    update(dt) {
        for (let i = this.particles.length - 1; i >= 0; i--) {
            const p = this.particles[i];
            p.life -= dt;
            if (p.life <= 0) { this.particles.splice(i, 1); continue; }
            p.x += p.vx * dt;
            p.y += p.vy * dt;
            p.vx *= 0.96;
            p.vy *= 0.96;
        }
        this.shake = Math.max(0, this.shake - dt * 22);
    }

    spark(x, y, color, count, speed) {
        const n = count || 12;
        const sp = speed || 90;
        for (let i = 0; i < n; i++) {
            const a = Math.random() * Math.PI * 2;
            const v = sp * (0.35 + Math.random() * 0.65);
            this.particles.push({
                x: x, y: y, vx: Math.cos(a) * v, vy: Math.sin(a) * v,
                life: 0.35 + Math.random() * 0.5, max: 0.85,
                color: color, size: 1.5 + Math.random() * 3
            });
        }
        if (this.particles.length > 260) this.particles.splice(0, this.particles.length - 260);
    }

    begin() {
        const c = this.ctx;
        c.save();
        if (this.shake > 0.2) {
            c.translate((Math.random() - 0.5) * this.shake, (Math.random() - 0.5) * this.shake);
        }
    }

    end() {
        const c = this.ctx;
        for (const p of this.particles) {
            const alpha = Math.max(0, Math.min(1, p.life / p.max));
            c.globalAlpha = alpha;
            c.fillStyle = p.color;
            c.beginPath();
            c.arc(p.x, p.y, p.size, 0, Math.PI * 2);
            c.fill();
        }
        c.globalAlpha = 1;
        c.restore();
    }

    background(top, bottom) {
        const c = this.ctx;
        const g = c.createLinearGradient(0, 0, 0, 480);
        g.addColorStop(0, top);
        g.addColorStop(1, bottom);
        c.fillStyle = g;
        c.fillRect(-20, -20, 700, 540);
    }

    roundRect(x, y, w, h, r, fill, stroke) {
        const c = this.ctx;
        if (!(w > 0 && h > 0)) return;
        const rr = Math.max(0, Math.min(r || 0, w / 2, h / 2));
        c.beginPath();
        c.moveTo(x + rr, y);
        c.arcTo(x + w, y, x + w, y + h, rr);
        c.arcTo(x + w, y + h, x, y + h, rr);
        c.arcTo(x, y + h, x, y, rr);
        c.arcTo(x, y, x + w, y, rr);
        c.closePath();
        if (fill) { c.fillStyle = fill; c.fill(); }
        if (stroke) { c.strokeStyle = stroke; c.lineWidth = 2; c.stroke(); }
    }

    panel(x, y, w, h, title, accent) {
        const c = this.ctx;
        c.save();
        c.shadowColor = 'rgba(0,0,0,0.55)';
        c.shadowBlur = 16;
        c.shadowOffsetY = 6;
        this.roundRect(x, y, w, h, 10, 'rgba(10,14,28,0.9)', accent || 'rgba(120,180,255,0.45)');
        c.restore();
        if (title) {
            c.fillStyle = accent || '#00e5ff';
            c.font = 'bold 12px Consolas, monospace';
            c.textAlign = 'left';
            c.fillText(title, x + 12, y + 18);
        }
    }

    glowText(text, x, y, size, color, align, weight) {
        const c = this.ctx;
        c.save();
        c.font = `${weight || 'bold'} ${size}px Consolas, monospace`;
        c.textAlign = align || 'center';
        c.shadowColor = color;
        c.shadowBlur = 12;
        c.fillStyle = color;
        c.fillText(text, x, y);
        c.restore();
    }

    text(text, x, y, size, color, align) {
        const c = this.ctx;
        c.font = `${size}px Consolas, monospace`;
        c.textAlign = align || 'left';
        c.fillStyle = color || '#e6edf3';
        c.fillText(text, x, y);
        c.textAlign = 'left';
    }

    bar(x, y, w, h, pct, color, label) {
        const c = this.ctx;
        const p = Math.max(0, Math.min(1, pct));
        this.roundRect(x, y, w, h, h / 2, 'rgba(255,255,255,0.12)');
        if (p > 0) {
            const g = c.createLinearGradient(x, 0, x + w, 0);
            g.addColorStop(0, color);
            g.addColorStop(1, '#ffffff');
            this.roundRect(x, y, Math.max(h, w * p), h, h / 2, g);
        }
        if (label) this.text(label, x + w / 2, y + h - 1, 10, '#ffffff', 'center');
    }

    star(x, y, radius, points, fill, stroke) {
        const c = this.ctx;
        c.beginPath();
        for (let i = 0; i < points * 2; i++) {
            const a = (i * Math.PI) / points - Math.PI / 2;
            const r = i % 2 === 0 ? radius : radius * 0.45;
            const px = x + Math.cos(a) * r;
            const py = y + Math.sin(a) * r;
            if (i === 0) c.moveTo(px, py); else c.lineTo(px, py);
        }
        c.closePath();
        if (fill) { c.fillStyle = fill; c.fill(); }
        if (stroke) { c.strokeStyle = stroke; c.stroke(); }
    }
}

class RetroProGames {
    constructor(engine) {
        this.engine = engine;
        this.ctx = engine.ctx;
        this.gfx = new ProGraphics(engine.ctx);
        this.progress = new ProProgress();
        this.key = null;
        this.state = {};
        this.lastTime = 0;
    }

    init(gameKey) {
        this.key = PRO_GAME_KEYS.includes(gameKey) ? gameKey : 'pool';
        const e = this.engine;
        const saved = this.progress.getLevel(this.key);
        if (saved > 1) e.level = saved;
        if (e.level > PRO_MAX_LEVEL) e.level = PRO_MAX_LEVEL;
        this.gfx.particles = [];
        this.gfx.shake = 0;
        this.state = {
            level: e.level,
            time: 0,
            score: 0,
            objective: '',
            status: 'play',
            hud: ''
        };
        this.cfg = this.levelConfig(this.key, e.level);
        const setup = {
            pool: 'initPool', chess: 'initChess', racing: 'initRacing',
            buttonfootball: 'initButtonFootball', solitaire: 'initSolitaire',
            domino: 'initDomino', resta1: 'initResta1', bomberman: 'initBomberman'
        }[this.key];
        if (typeof this[setup] === 'function') this[setup]();
        this.lastTime = 0;
    }

    /* Curva de dificuldade: tudo fica mais curto, mais rapido e mais exigente. */
    levelConfig(gameKey, level) {
        const t = (level - 1) / (PRO_MAX_LEVEL - 1);
        const diff = (window.RetroDifficulty && window.RetroDifficulty.factor()) || { ai: 1, time: 1 };
        return {
            level: level,
            t: t,
            difficulty: 1 + t * 3,
            speed: (1 + t * 0.85) * diff.ai,
            aiSkill: Math.max(0.05, Math.min(0.98, (0.15 + t * 0.82) * diff.ai)),
            time: Math.max(45, Math.round((180 - t * 85) * diff.time)),
            shots: Math.max(3, 10 - Math.floor(level / 2)),
            target: 2 + Math.floor(level / 4),
            enemies: 1 + Math.floor(level / 3)
        };
    }

    completeObjective(points) {
        const e = this.engine;
        e.addScore(points || 500);
        this.gfx.spark(320, 240, '#00e676', 36, 160);
        if (e.level >= PRO_MAX_LEVEL) {
            /* Zerou o jogo: libera um novo ciclo a partir da fase 1.
               Sem isto o progresso salvo prendia o jogador na fase 15. */
            this.progress.reset(this.key);
            this.state.status = 'done';
            this.state.hud = 'CICLO COMPLETO — RECOMEÇANDO NA FASE 1';
            e.triggerVictory();
            return;
        }
        this.progress.setLevel(this.key, e.level + 1);
        e.advanceLevel();
        this.init(this.key);
    }

    failObjective(message) {
        const e = this.engine;
        this.gfx.spark(320, 240, '#ff5252', 26, 130);
        this.state.hud = message || 'OBJETIVO FALHADO';
        if (e.loseLife()) {
            this.init(this.key);
        }
    }

    update(dt) {
        this.gfx.update(dt);
        this.lastTime += dt;
        const fn = {
            pool: 'updatePool', chess: 'updateChess', racing: 'updateRacing',
            buttonfootball: 'updateButtonFootball', solitaire: 'updateSolitaire',
            domino: 'updateDomino', resta1: 'updateResta1', bomberman: 'updateBomberman'
        }[this.key];
        if (typeof this[fn] === 'function') this[fn](dt);
    }

    render() {
        this.gfx.begin();
        const fn = {
            pool: 'renderPool', chess: 'renderChess', racing: 'renderRacing',
            buttonfootball: 'renderButtonFootball', solitaire: 'renderSolitaire',
            domino: 'renderDomino', resta1: 'renderResta1', bomberman: 'renderBomberman'
        }[this.key];
        if (typeof this[fn] === 'function') this[fn]();
        this.gfx.end();
        this.drawHUD();
    }

    keyDown(code) { return !!this.engine.keys[code]; }
    keyPress(code) { return !!this.engine.keys[code] && !this.engine.prevKeys[code]; }

    /* HUD unico com fase, objetivo e tempo. */
    drawHUD() {
        const c = this.ctx;
        const s = this.state;
        const info = PRO_GAME_INFO[this.key] || { name: 'PRO', objective: '' };
        c.save();
        c.fillStyle = 'rgba(4,7,18,0.92)';
        c.fillRect(0, 0, 640, 44);
        const g = c.createLinearGradient(0, 0, 640, 0);
        g.addColorStop(0, '#00e5ff');
        g.addColorStop(1, '#7c4dff');
        c.fillStyle = g;
        c.fillRect(0, 42, 640, 2);
        this.gfx.text(`${info.name}  •  FASE ${this.engine.level}/15`, 12, 18, 13, '#00e5ff');
        this.gfx.text(s.objective || info.objective, 12, 35, 11, '#cfd8e3');
        if (s.time > 0) {
            const secs = Math.max(0, Math.ceil(s.time));
            const col = secs <= 15 ? '#ff5252' : '#ffee00';
            this.gfx.glowText(`${String(Math.floor(secs / 60)).padStart(2, '0')}:${String(secs % 60).padStart(2, '0')}`,
                620, 27, 15, col, 'right');
        }
        if (s.hud) this.gfx.text(s.hud, 320, 62, 11, '#ffee00', 'center');
        c.restore();
    }
}

if (typeof window !== 'undefined') window.RetroProGames = RetroProGames;
