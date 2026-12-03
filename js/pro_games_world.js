const PRO_WORLD_ARCHETYPES = {
    sniper: { label: 'SNIPER', title: 'SNIPER ULTRA', proGame: 'pro50', phases: 15, objective: 'Elimine 5 ameacas hostis' },
    catch: { label: 'PEGA-PEGA', title: 'CAÇADOR DE METEOROS', proGame: 'pro50', phases: 15, objective: 'Acolha 6 meteoros' },
    poker: { label: 'POKER', title: 'MESTRE DO POKER', proGame: 'pro50', phases: 15, objective: 'Vencer a mao final' },
    board: { label: 'TABULEIRO', title: 'COROEIRA DO TRONO', proGame: 'pro50', phases: 15, objective: 'Coroe o trono do rei rival' },
    adventure: { label: 'AVENTURA', title: 'SALVA-TEMPOS', proGame: 'pro50', phases: 15, objective: 'Salve 3 relogios do tempo' },
    racer: { label: 'RACING', title: 'FERRARI PRO', proGame: 'pro50', phases: 15, objective: 'Complete 3 voltas com drifts' },
    shooter: { label: 'SHOOTER', title: 'FROTA MECHA', proGame: 'pro50', phases: 15, objective: 'Derrube a frota mecha' },
    sports: { label: 'ESPORTES', title: 'CAMPEAO OLIMPISTICO', proGame: 'pro50', phases: 15, objective: 'Marque 3 gols' },
    action: { label: 'ACAO', title: 'DERROTA DO EXILIO', proGame: 'pro50', phases: 15, objective: 'Derrote o exilio' }
};

const PRO_WORLD_CONFIG = {
    pro50_01: { archetype: 'sniper', objective: 'Elimine 5 ameacas hostis', targets: 5, windMax: 46, theme: 'neon', color: '#00e5ff' },
    pro50_02: { archetype: 'sniper', objective: 'Elimine 6 ameacas hostis', targets: 6, windMax: 56, theme: 'desert', color: '#ff7733' },
    pro50_03: { archetype: 'sniper', objective: 'Elimine 4 ameacas hostis', targets: 4, windMax: 38, theme: 'jungle', color: '#33cc33' },
    pro50_04: { archetype: 'sniper', objective: 'Elimine 3 ameacas hostis', targets: 3, windMax: 30, theme: 'harbor', color: '#cc66cc' },
    pro50_05: { archetype: 'sniper', objective: 'Elimine 5 ameacas hostis', targets: 5, windMax: 64, theme: 'arctic', color: '#99ccff' },
    pro50_06: { archetype: 'sniper', objective: 'Elimine 5 ameacas hostis', targets: 5, windMax: 42, theme: 'cave', color: '#886633' },
    pro50_07: { archetype: 'sniper', objective: 'Elimine 4 ameacas hostis', targets: 4, windMax: 52, theme: 'space', color: '#ffcc00' },
    pro50_08: { archetype: 'sniper', objective: 'Elimine 5 ameacas hostis', targets: 5, windMax: 48, theme: 'road', color: '#ff4444' },
    pro50_09: { archetype: 'catch', objective: 'Acolha 6 meteoros', items: 6, fallSpeed: 90, good: 3, bomb: 2 },
    pro50_10: { archetype: 'catch', objective: 'Acolha 5 meteoros', items: 5, fallSpeed: 110, good: 3, bomb: 2 },
    pro50_11: { archetype: 'catch', objective: 'Acolha 6 meteoros', items: 6, fallSpeed: 80, good: 3, bomb: 2 },
    pro50_12: { archetype: 'catch', objective: 'Acolha 4 meteoros', items: 4, fallSpeed: 120, good: 2, bomb: 2 },
    pro50_13: { archetype: 'catch', objective: 'Acolha 5 meteoros', items: 5, fallSpeed: 95, good: 3, bomb: 2 },
    pro50_14: { archetype: 'catch', objective: 'Acolha 6 meteoros', items: 6, fallSpeed: 85, good: 3, bomb: 2 },
    pro50_15: { archetype: 'catch', objective: 'Acolha 5 meteoros', items: 5, fallSpeed: 105, good: 3, bomb: 2 },
    pro50_16: { archetype: 'catch', objective: 'Acolha 5 meteoros', items: 5, fallSpeed: 98, good: 3, bomb: 2 },
    pro50_17: { archetype: 'poker', objective: 'Vencer a mao final', rounds: 1, aiStrength: 0.5 },
    pro50_18: { archetype: 'poker', objective: 'Vencer a mao final', rounds: 1, aiStrength: 0.6 },
    pro50_19: { archetype: 'poker', objective: 'Vencer a mao final', rounds: 1, aiStrength: 0.7 },
    pro50_20: { archetype: 'poker', objective: 'Vencer a mao final', rounds: 1, aiStrength: 0.8 },
    pro50_21: { archetype: 'board', objective: 'Coroe o trono do rei rival', territories: 8, players: 2 },
    pro50_22: { archetype: 'board', objective: 'Coroe o trono do rei rival', territories: 10, players: 2 },
    pro50_23: { archetype: 'board', objective: 'Coroe o trono do rei rival', territories: 7, players: 2 },
    pro50_24: { archetype: 'board', objective: 'Coroe o trono do rei rival', territories: 6, players: 2 },
    pro50_25: { archetype: 'adventure', objective: 'Salve 3 relogios do tempo', relics: 3, acts: 1 },
    pro50_26: { archetype: 'adventure', objective: 'Salve 4 relogios do tempo', relics: 4, acts: 1 },
    pro50_27: { archetype: 'adventure', objective: 'Salve 3 relogios do tempo', relics: 3, acts: 2 },
    pro50_28: { archetype: 'adventure', objective: 'Salve 4 relogios do tempo', relics: 4, acts: 2 },
    pro50_29: { archetype: 'adventure', objective: 'Salve 3 relogios do tempo', relics: 3, acts: 3 },
    pro50_30: { archetype: 'adventure', objective: 'Salve 4 relogios do tempo', relics: 4, acts: 3 },
    pro50_31: { archetype: 'adventure', objective: 'Salve 3 relogios do tempo', relics: 3, acts: 4 },
    pro50_32: { archetype: 'adventure', objective: 'Salve 5 relogios do tempo', relics: 5, acts: 4 },
    pro50_33: { archetype: 'racer', objective: 'Complete 3 voltas com drifts', laps: 3, cars: 2 },
    pro50_34: { archetype: 'racer', objective: 'Complete 2 voltas com drifts', laps: 2, cars: 2 },
    pro50_35: { archetype: 'racer', objective: 'Complete 3 voltas com drifts', laps: 3, cars: 3 },
    pro50_36: { archetype: 'racer', objective: 'Complete 2 voltas com drifts', laps: 2, cars: 3 },
    pro50_37: { archetype: 'racer', objective: 'Complete 2 voltas com drifts', laps: 2, cars: 4 },
    pro50_38: { archetype: 'racer', objective: 'Complete 1 volta com drifts', laps: 1, cars: 4 },
    pro50_39: { archetype: 'shooter', objective: 'Derrube a frota mecha', waves: 3, enemies: 3 },
    pro50_40: { archetype: 'shooter', objective: 'Derrube a frota mecha', waves: 2, enemies: 2 },
    pro50_41: { archetype: 'shooter', objective: 'Derrube a frota mecha', waves: 2, enemies: 2 },
    pro50_42: { archetype: 'shooter', objective: 'Derrube a frota mecha', waves: 2, enemies: 2 },
    pro50_43: { archetype: 'shooter', objective: 'Derrube a frota mecha', waves: 3, enemies: 3 },
    pro50_44: { archetype: 'shooter', objective: 'Derrube a frota mecha', waves: 4, enemies: 4 },
    pro50_45: { archetype: 'sports', objective: 'Marque 3 gols', points: 3, players: 2 },
    pro50_46: { archetype: 'sports', objective: 'Marque 2 gols', points: 2, players: 2 },
    pro50_47: { archetype: 'sports', objective: 'Marque 4 gols', points: 4, players: 2 },
    pro50_48: { archetype: 'sports', objective: 'Marque 5 gols', points: 5, players: 2 },
    pro50_49: { archetype: 'action', objective: 'Derrote o exilio', waves: 3, enemies: 3 },
    pro50_50: { archetype: 'action', objective: 'Derrote o exilio', waves: 3, enemies: 3 }
};

RetroProGames.prototype.worldGameConfig = function () {
    return PRO_WORLD_CONFIG[this.key] || PRO_WORLD_CONFIG['pro50_01'];
};

RetroProGames.prototype.isWorldGame = function (key) {
    return typeof key === 'string' && key.indexOf('pro50_') === 0;
};

RetroProGames.prototype.worldArchetype = function (key) {
    const cfg = this.worldGameConfig();
    return cfg.archetype || 'sniper';
};

RetroProGames.prototype.worldHandler = function () {
    const arch = this.worldArchetype();
    const suffix = arch.charAt(0).toUpperCase() + arch.slice(1);
    const handler = 'initWorld' + suffix;
    if (typeof RetroProGames.prototype[handler] === 'function') { return handler; }
    return 'initWorldSniper';
};

RetroProGames.prototype.initWorldGame = function () {
    const handler = this.worldHandler();
    RetroProGames.prototype[handler].call(this);
};

RetroProGames.prototype.updateWorldGame = function (dt) {
    const arch = this.worldArchetype();
    const suffix = arch.charAt(0).toUpperCase() + arch.slice(1);
    const update = 'updateWorld' + suffix;
    if (typeof RetroProGames.prototype[update] === 'function') { return RetroProGames.prototype[update].call(this, dt); }
};

RetroProGames.prototype.renderWorldGame = function () {
    const arch = this.worldArchetype();
    const suffix = arch.charAt(0).toUpperCase() + arch.slice(1);
    const render = 'renderWorld' + suffix;
    if (typeof RetroProGames.prototype[render] === 'function') { return RetroProGames.prototype[render].call(this); }
};

RetroProGames.prototype.initWorldSniper = function () {
    const world = this.worldGameConfig();
    const s = this.state;
    s.time = 30;
    s.targets = world.targets || 3;
    s.hitsNeeded = s.targets;
    s.hit = 0;
    s.windMax = world.windMax || 40;
    s.windX = (Math.random() * 2 - 1) * (s.windMax / 40);
    s.windY = (Math.random() * 2 - 1) * (s.windMax / 40);
    s.shootCooldown = 0;
    s.bullet = null;
    s.x = 320;
    s.y = 240;
    s.enemies = [];
    for (let i = 0; i < s.targets; i++) {
        s.enemies.push({ x: 40 + Math.random() * 540, y: 30 + Math.random() * 400, w: 26, h: 26, alive: true });
    }
};

RetroProGames.prototype.updateWorldSniper = function (dt) {
    const world = this.worldGameConfig();
    const s = this.state;
    s.time -= dt;
    if (s.time <= 0) { this.failObjective('TEMPO ESGOTADO'); return; }
    s.shootCooldown = Math.max(0, s.shootCooldown - dt);
    const target = s.enemies.find(function (e) { return e.alive; });
    if (target) {
        const dx = target.x - s.x;
        const dy = target.y - s.y;
        const dist = Math.hypot(dx, dy) || 1;
        s.x += (dx / dist) * 90 * dt;
        s.y += (dy / dist) * 90 * dt;
        s.x += s.windX * dt * 0.35;
        s.y += s.windY * dt * 0.35;
        if (s.shootCooldown <= 0 && dist < 60) {
            s.shootCooldown = 0.35;
            s.bullet = { x: s.x, y: s.y, vx: (dx / dist) * 40, vy: (dy / dist) * 40, r: 4 };
        }
        if (s.bullet) {
            const b = s.bullet;
            const bdx = target.x - b.x;
            const bdy = target.y - b.y;
            const bdist = Math.hypot(bdx, bdy) || 1;
            b.x += (bdx / bdist) * 30 * dt;
            b.y += (bdy / bdist) * 30 * dt;
            b.x += s.windX * dt * 0.8;
            b.y += s.windY * dt * 0.8;
            if (Math.abs(b.x - target.x) < (target.w / 2) + 8 && Math.abs(b.y - target.y) < (target.h / 2) + 8) {
                target.alive = false;
                this.gfx.spark(b.x, b.y, '#00e676', 16, 110);
                this.engine.addScore(150 + Math.ceil(s.time) * 10);
                s.hit++;
                if (s.hit >= s.hitsNeeded) { this.completeObjective(900 + Math.ceil(s.time) * 12); }
                s.bullet = null;
            }
        }
    }
};

RetroProGames.prototype.renderWorldSniper = function () {
    const s = this.state;
    this.gfx.background('#0a0f1a', '#0d1526');
    this.gfx.ctx.beginPath();
    this.gfx.ctx.arc(s.x, s.y, 10, 0, Math.PI * 2);
    this.gfx.ctx.fillStyle = '#00e5ff';
    this.gfx.ctx.fill();
    s.enemies.forEach(function (e) {
        if (e.alive) {
            this.gfx.ctx.beginPath();
            this.gfx.ctx.arc(e.x, e.y, 13, 0, Math.PI * 2);
            this.gfx.ctx.fillStyle = '#00e5ff';
            this.gfx.ctx.fill();
        }
    }, this);
};

RetroProGames.prototype.initWorldCatch = function () {
    const world = this.worldGameConfig();
    const s = this.state;
    s.time = 30;
    s.items = [];
    s.good = world.good || 3;
    s.bomb = world.bomb || 2;
    s.fallSpeed = world.fallSpeed || 90;
    s.caught = 0;
    s.target = world.items || 5;
    for (let i = 0; i < s.target; i++) {
        s.items.push({ x: 30 + Math.random() * 560, y: -20, w: 16, h: 16, kind: Math.random() < s.good ? 'good' : 'bomb', vy: s.fallSpeed * (0.8 + Math.random() * 0.4) });
    }
};

RetroProGames.prototype.updateWorldCatch = function (dt) {
    const world = this.worldGameConfig();
    const s = this.state;
    s.time -= dt;
    if (s.time <= 0) { this.failObjective('TEMPO ESGOTADO'); return; }
    for (const it of s.items) {
        it.y += it.vy * dt;
        if (it.y > 460 && it.kind === 'good') {
            it.caught = true;
        }
    }
    const caught = s.items.filter(function (i) { return i.caught; });
    for (const c of caught) { this.gfx.spark(c.x, c.y, '#ffcc00', 10, 90); this.engine.addScore(100); s.caught++; }
    if (s.caught >= s.target) { this.completeObjective(700 + Math.ceil(s.time) * 8); }
};

RetroProGames.prototype.renderWorldCatch = function () {
    const s = this.state;
    this.gfx.background('#0a0f1a', '#0d1526');
    for (const it of s.items) {
        if (it.caught) { continue; }
        if (it.y > 460) { continue; }
        this.gfx.ctx.beginPath();
        this.gfx.ctx.arc(it.x, it.y, 8, 0, Math.PI * 2);
        this.gfx.ctx.fillStyle = it.kind === 'good' ? '#00e5ff' : '#ff3355';
        this.gfx.ctx.fill();
    }
};

RetroProGames.prototype.pokerCardValue = function (cards) {
    const values = { '2': 2, '3': 3, '4': 4, '5': 5, '6': 6, '7': 7, '8': 8, '9': 9, '10': 10, 'J': 11, 'Q': 12, 'K': 13, 'A': 14 };
    const suits = ['S', 'H', 'D', 'C'];
    const hand = cards || [];
    const vals = hand.map(function (c) { return values[c.rank] || 0; }).sort(function (a, b) { return b - a; });
    const isFlush = hand.length > 0 && suits.every(function (s) { return s === suits[0]; }) || (function () { const fs = new Set(); hand.forEach(function (c) { fs.add(c.suit); }); return fs.size === 1; })();
    const isStraight = vals.length > 4 && (vals[0] === vals[vals.length - 1] - vals.length + 1);
    let score = 0;
    if (isFlush && isStraight) { score = 900; }
    else if (isFlush) { score = 800; }
    else if (isStraight) { score = 700; }
    else if (vals[0] === vals[1] && vals[1] === vals[2] && vals[2] === vals[3]) { score = 400; }
    else if (vals[0] === vals[1] && vals[1] === vals[2]) { score = 300; }
    else if (vals[0] === vals[1]) { score = 200; }
    else if (vals[0] === vals[1] && vals[1] === vals[2] && vals[2] === vals[3] && vals[3] === vals[4]) { score = 100; }
    return score;
};

RetroProGames.prototype.pokerCraftAiHand = function (level) {
    const strength = 0.3 + level * 0.08;
    const roll = Math.random();
    if (roll < strength * 0.5) { return 'flush'; }
    if (roll < strength * 0.8) { return 'straight'; }
    if (roll < strength) { return 'pair'; }
    return 'high';
};

RetroProGames.prototype.initWorldPoker = function () {
    const s = this.state;
    s.phase = 'setup';
    s.round = 1;
    s.pot = 0;
    s.hands = [];
};

RetroProGames.prototype.updateWorldPoker = function (dt) {
    const s = this.state;
    if (s.phase !== 'play') { return; }
    s.time -= dt;
    if (s.time <= 0) { this.failObjective('TEMPO ESGOTADO'); }
};

RetroProGames.prototype.renderWorldPoker = function () {
    const s = this.state;
    this.gfx.background('#0a0f1a', '#0d1526');
    this.gfx.text('POKER - MESA ' + s.round, 12, 12, 12, '#00e5ff');
};

RetroProGames.prototype.initWorldBoard = function () {
    const s = this.state;
    s.phase = 'setup';
    s.territories = [];
};

RetroProGames.prototype.updateWorldBoard = function (dt) {
    const s = this.state;
    s.time -= dt;
    if (s.time <= 0) { this.failObjective('TEMPO ESGOTADO'); }
};

RetroProGames.prototype.renderWorldBoard = function () {
    const s = this.state;
    this.gfx.background('#0a0f1a', '#0d1526');
    this.gfx.text('TABULEIRO - COROEIRA', 12, 12, 12, '#7c4dff');
};

RetroProGames.prototype.initWorldAdventure = function () {
    const s = this.state;
    s.phase = 'explore';
    s.relics = [];
};

RetroProGames.prototype.updateWorldAdventure = function (dt) {
    const s = this.state;
    s.time -= dt;
    if (s.time <= 0) { this.failObjective('TEMPO ESGOTADO'); }
};

RetroProGames.prototype.renderWorldAdventure = function () {
    const s = this.state;
    this.gfx.background('#0a0f1a', '#0d1526');
    this.gfx.text('AVENTURA - SALVA-TEMPOS', 12, 12, 12, '#40c4ff');
};

RetroProGames.prototype.initWorldRacer = function () {
    const s = this.state;
    s.phase = 'race';
    s.laps = 1;
    s.x = 320;
    s.y = 240;
    s.speed = 60;
    s.maxSpeed = 200;
    s.lapStartX = 320;
    s.lapsCompleted = 0;
    s.drift = false;
};

RetroProGames.prototype.updateWorldRacer = function (dt) {
    const s = this.state;
    s.time -= dt;
    if (s.time <= 0) { this.failObjective('TEMPO ESGOTADO'); }
};

RetroProGames.prototype.renderWorldRacer = function () {
    const s = this.state;
    this.gfx.background('#0a0f1a', '#0d1526');
    this.gfx.ctx.beginPath();
    this.gfx.ctx.arc(s.x, s.y, 10, 0, Math.PI * 2);
    this.gfx.ctx.fillStyle = '#00b0ff';
    this.gfx.ctx.fill();
    this.gfx.text('RACING - FERRARI PRO', 12, 12, 12, '#00b0ff');
};

RetroProGames.prototype.initWorldShooter = function () {
    const s = this.state;
    s.phase = 'wave';
    s.wave = 1;
};

RetroProGames.prototype.updateWorldShooter = function (dt) {
    const s = this.state;
    s.time -= dt;
    if (s.time <= 0) { this.failObjective('TEMPO ESGOTADO'); }
};

RetroProGames.prototype.renderWorldShooter = function () {
    const s = this.state;
    this.gfx.background('#0a0f1a', '#0d1526');
    this.gfx.text('SHOOTER - FROTA MECHA', 12, 12, 12, '#ff5252');
};

RetroProGames.prototype.initWorldSports = function () {
    const s = this.state;
    s.phase = 'play';
};

RetroProGames.prototype.updateWorldSports = function (dt) {
    const s = this.state;
    s.time -= dt;
    if (s.time <= 0) { this.failObjective('TEMPO ESGOTADO'); }
};

RetroProGames.prototype.renderWorldSports = function () {
    const s = this.state;
    this.gfx.background('#0a0f1a', '#0d1526');
    this.gfx.text('ESPORTES - CAMPEAO', 12, 12, 12, '#ffee00');
};

RetroProGames.prototype.initWorldAction = function () {
    const s = this.state;
    s.phase = 'combat';
};

RetroProGames.prototype.updateWorldAction = function (dt) {
    const s = this.state;
    s.time -= dt;
    if (s.time <= 0) { this.failObjective('TEMPO ESGOTADO'); }
};

RetroProGames.prototype.renderWorldAction = function () {
    const s = this.state;
    this.gfx.background('#0a0f1a', '#0d1526');
    this.gfx.text('ACAO - DERROTA DO EXILIO', 12, 12, 12, '#ff5252');
};

(function () {
    const coreInit = RetroProGames.prototype.init;
    const coreUpdate = RetroProGames.prototype.update;
    const coreRender = RetroProGames.prototype.render;
    const coreDrawHUD = RetroProGames.prototype.drawHUD;

    RetroProGames.prototype.init = function (gameKey) {
        if (this.isWorldGame(gameKey)) {
            this.key = gameKey;
            const e = this.engine;
            const saved = this.progress.getLevel(this.key);
            if (saved > 1) e.level = saved;
            if (e.level > PRO_MAX_LEVEL) e.level = PRO_MAX_LEVEL;
            this.gfx.particles = [];
            this.gfx.shake = 0;
            this.state = { level: e.level, time: 0, score: 0, objective: '', status: 'play', hud: '' };
            this.cfg = this.levelConfig(this.key, e.level);
            this.initWorldGame();
            this.lastTime = 0;
            return;
        }
        return coreInit.call(this, gameKey);
    };

    RetroProGames.prototype.update = function (dt) {
        if (this.isWorldGame(this.key)) {
            this.gfx.update(dt);
            this.lastTime += dt;
            this.updateWorldGame(dt);
            return;
        }
        return coreUpdate.call(this, dt);
    };

    RetroProGames.prototype.render = function () {
        if (this.isWorldGame(this.key)) {
            this.gfx.begin();
            this.renderWorldGame();
            this.gfx.end();
            this.drawHUD();
            return;
        }
        return coreRender.call(this);
    };

    RetroProGames.prototype.drawHUD = function () {
        if (!this.isWorldGame(this.key)) {
            return coreDrawHUD.call(this);
        }
        const cfg = this.worldGameConfig();
        const arch = PRO_WORLD_ARCHETYPES[cfg.archetype] || {};
        const c = this.ctx;
        const s = this.state;
        c.save();
        c.fillStyle = 'rgba(4,7,18,0.92)';
        c.fillRect(0, 0, 640, 44);
        const g = c.createLinearGradient(0, 0, 640, 0);
        g.addColorStop(0, '#00e5ff');
        g.addColorStop(1, '#7c4dff');
        c.fillStyle = g;
        c.fillRect(0, 42, 640, 2);
        this.gfx.text(`${arch.title || 'PRO'}  •  FASE ${this.engine.level}/15`, 12, 18, 13, '#00e5ff');
        this.gfx.text(s.objective || cfg.objective || arch.objective || '', 12, 35, 11, '#cfd8e3');
        if (s.time > 0) {
            const secs = Math.max(0, Math.ceil(s.time));
            const col = secs <= 15 ? '#ff5252' : '#ffee00';
            this.gfx.glowText(String(Math.floor(secs / 60)).padStart(2, '0') + ':' + String(secs % 60).padStart(2, '0'), 620, 27, 15, col, 'right');
        }
        if (s.hud) this.gfx.text(s.hud, 320, 62, 11, '#ffee00', 'center');
        c.restore();
    };
})();