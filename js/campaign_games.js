/* ==========================================================================
   CAMPANHAS RETRO MATRIX - 30 jogos originais com 10 fases cada
   Cada modo tem objetivo proprio, obstaculos e dificuldade progressiva.
   ========================================================================== */

class RetroCampaignGames {
    constructor(engine) {
        this.e = engine;
        this.c = engine.ctx;
        this.type = '';
        this.s = {};
        this.t = 0;
    }

    init(type) {
        this.type = type;
        this.t = 0;
        const map = {
            rescue: 'initRescue', cave: 'initCave', delivery: 'initDelivery',
            archaeology: 'initArchaeology', tower: 'initTower', trader: 'initTrader',
            drone: 'initDrone', stealth: 'initStealth', surgery: 'initSurgery',
            alchemy: 'initAlchemy', creature: 'initCreature', elevator: 'initElevator',
            cook: 'initCook', rhythm: 'initRhythm', farm: 'initFarm',
            ice: 'initIce', bridge: 'initBridge', signal: 'initSignal',
            mining: 'initMining', timeloop: 'initTimeloop', smuggle: 'initSmuggle',
            light: 'initLight', heli: 'initHeli', programmer: 'initProgrammer',
            train: 'initTrain', detective: 'initDetective', desert: 'initDesert',
            photo: 'initPhoto', repair: 'initRepair', glider: 'initGlider'
        };
        if (map[type]) this[map[type]]();
    }

    update(dt) {
        this.t += dt;
        const map = {
            rescue: 'updateRescue', cave: 'updateCave', delivery: 'updateDelivery',
            archaeology: 'updateArchaeology', tower: 'updateTower', trader: 'updateTrader',
            drone: 'updateDrone', stealth: 'updateStealth', surgery: 'updateSurgery',
            alchemy: 'updateAlchemy', creature: 'updateCreature', elevator: 'updateElevator',
            cook: 'updateCook', rhythm: 'updateRhythm', farm: 'updateFarm',
            ice: 'updateIce', bridge: 'updateBridge', signal: 'updateSignal',
            mining: 'updateMining', timeloop: 'updateTimeloop', smuggle: 'updateSmuggle',
            light: 'updateLight', heli: 'updateHeli', programmer: 'updateProgrammer',
            train: 'updateTrain', detective: 'updateDetective', desert: 'updateDesert',
            photo: 'updatePhoto', repair: 'updateRepair', glider: 'updateGlider'
        };
        if (map[this.type]) this[map[this.type]](dt);
    }

    render() {
        this.c.fillStyle = '#080b12';
        this.c.fillRect(0, 0, this.e.width, this.e.height);
        const map = {
            rescue: 'renderRescue', cave: 'renderCave', delivery: 'renderDelivery',
            archaeology: 'renderArchaeology', tower: 'renderTower', trader: 'renderTrader',
            drone: 'renderDrone', stealth: 'renderStealth', surgery: 'renderSurgery',
            alchemy: 'renderAlchemy', creature: 'renderCreature', elevator: 'renderElevator',
            cook: 'renderCook', rhythm: 'renderRhythm', farm: 'renderFarm',
            ice: 'renderIce', bridge: 'renderBridge', signal: 'renderSignal',
            mining: 'renderMining', timeloop: 'renderTimeloop', smuggle: 'renderSmuggle',
            light: 'renderLight', heli: 'renderHeli', programmer: 'renderProgrammer',
            train: 'renderTrain', detective: 'renderDetective', desert: 'renderDesert',
            photo: 'renderPhoto', repair: 'renderRepair', glider: 'renderGlider'
        };
        if (map[this.type]) this[map[this.type]]();
    }

    lv() { return this.e.level; }
    pressed(code) { return this.e.justPressed(code); }
    down(code) { return this.e.isPressed(code); }
    rnd(n) { return Math.floor(Math.random() * n); }
    pick(list) { return list[this.rnd(list.length)]; }
    clamp(v, a, b) { return Math.max(a, Math.min(b, v)); }

    text(value, x, y, size = 20, color = '#f4f4f4', align = 'left') {
        this.c.fillStyle = color;
        this.c.font = `${size}px Arial, sans-serif`;
        this.c.textAlign = align;
        this.c.fillText(String(value), x, y);
    }

    panel(title, hint) {
        this.text(title, 320, 27, 20, '#ffe85c', 'center');
        this.text(`FASE ${this.lv()}/10`, 18, 27, 15, '#52e5d2');
        this.text(hint, 320, 466, 13, '#d8ddec', 'center');
    }

    complete(points = 800) {
        if (this.e.gameOver) return;
        this.e.addScore(points + this.lv() * 50);
        if (this.lv() >= 10) { this.e.triggerVictory(); return; }
        this.e.advanceLevel();
        this.init(this.type);
    }

    fail() {
        if (this.e.gameOver) return;
        this.e.invulnerability = 0;
        this.e.loseLife();
        if (!this.e.gameOver) this.init(this.type);
    }

    frame() {
        this.c.fillStyle = '#080b12';
        this.c.fillRect(0, 0, 640, 480);
    }

    /* 1. RESGATE NO VULCAO ------------------------------------------------ */
    initRescue() {
        const cols = 12, rows = 8;
        const map = Array.from({ length: rows }, (_, r) =>
            Array.from({ length: cols }, (_, c) => (r === 0 || c === 0 || r === rows - 1 || c === cols - 1) ? '#' : '.'));
        const start = { r: 1, c: 1 }, exit = { r: rows - 2, c: cols - 2 };
        for (let i = 0; i < 3 + this.lv(); i++) {
            const r = 1 + this.rnd(rows - 2), c = 1 + this.rnd(cols - 2);
            if ((r === start.r && c === start.c) || (r === exit.r && c === exit.c)) continue;
            map[r][c] = '#';
        }
        const lava = new Set(), survivors = [];
        const total = 2 + Math.ceil(this.lv() / 2);
        let guard = 0;
        while (lava.size < 2 + Math.floor(this.lv() * 1.1) && guard++ < 300) {
            const r = 1 + this.rnd(rows - 2), c = 1 + this.rnd(cols - 2), key = r * cols + c;
            if (map[r][c] === '#' || (r === start.r && c === start.c) || (r === exit.r && c === exit.c)) continue;
            lava.add(key);
        }
        guard = 0;
        while (survivors.length < total && guard++ < 400) {
            const r = 1 + this.rnd(rows - 2), c = 1 + this.rnd(cols - 2);
            if (map[r][c] === '#' || lava.has(r * cols + c)) continue;
            if ((r === start.r && c === start.c) || (r === exit.r && c === exit.c)) continue;
            if (survivors.some(p => p.r === r && p.c === c)) continue;
            survivors.push({ r, c });
        }
        this.s = { cols, rows, map, lava, survivors, total, saved: 0, carrying: false, x: start.c, y: start.r, exit };
    }
    updateRescue() {
        const s = this.s;
        let nx = s.x, ny = s.y;
        if (this.pressed('ArrowUp') || this.pressed('KeyW')) ny--;
        if (this.pressed('ArrowDown') || this.pressed('KeyS')) ny++;
        if (this.pressed('ArrowLeft') || this.pressed('KeyA')) nx--;
        if (this.pressed('ArrowRight') || this.pressed('KeyD')) nx++;
        if (!s.map[ny] || s.map[ny][nx] === '#') { nx = s.x; ny = s.y; }
        s.x = nx; s.y = ny;
        if (s.lava.has(ny * s.cols + nx)) { this.fail(); return; }
        const idx = s.survivors.findIndex(p => p.r === ny && p.c === nx);
        if (!s.carrying && idx >= 0) { s.survivors.splice(idx, 1); s.carrying = true; this.e.addScore(40); }
        if (s.carrying && s.x === s.exit.c && s.y === s.exit.r) {
            s.carrying = false; s.saved++; this.e.addScore(120);
            if (s.saved >= s.total) this.complete(700);
        }
    }
    renderRescue() {
        this.frame();
        const s = this.s, size = 40, x0 = 80, y0 = 78;
        this.panel('RESGATE NO VULCAO', 'Setas movem - pise nos sobreviventes e leve-os ate a saida verde');
        for (let r = 0; r < s.rows; r++) for (let c = 0; c < s.cols; c++) {
            const x = x0 + c * size, y = y0 + r * size;
            this.c.fillStyle = s.map[r][c] === '#' ? '#3b2a4d' : '#172033';
            this.c.fillRect(x, y, size - 2, size - 2);
            if (s.lava.has(r * s.cols + c)) { this.c.fillStyle = '#d93a2b'; this.c.fillRect(x + 5, y + 5, size - 12, size - 12); }
        }
        this.c.strokeStyle = '#42f59e'; this.c.lineWidth = 3;
        this.c.strokeRect(x0 + s.exit.c * size + 4, y0 + s.exit.r * size + 4, size - 10, size - 10);
        s.survivors.forEach(p => this.text('+', x0 + p.c * size + size / 2, y0 + p.r * size + 27, 24, '#ffe85c', 'center'));
        this.c.fillStyle = s.carrying ? '#ffe85c' : '#54d4ba';
        this.c.beginPath(); this.c.arc(x0 + s.x * size + size / 2, y0 + s.y * size + size / 2, 13, 0, Math.PI * 2); this.c.fill();
        if (s.carrying) this.text('+', x0 + s.x * size + size / 2, y0 + s.y * size + 7, 16, '#ff6f61', 'center');
        this.text(`RESGATADOS ${s.saved}/${s.total}`, 20, 452, 16, '#ffe85c');
    }

    /* 2. EXPLORADOR DAS CAVERNAS ------------------------------------------ */
    initCave() {
        const cols = 16, rows = 10, tile = 40, x0 = 0, y0 = 50;
        const map = Array.from({ length: rows }, (_, r) =>
            Array.from({ length: cols }, (_, c) => (r === 0 || c === 0 || r === rows - 1 || c === cols - 1) ? '#' : '.'));
        for (let i = 0; i < 18 + this.lv() * 2; i++) {
            const r = 1 + this.rnd(rows - 2), c = 1 + this.rnd(cols - 2);
            if ((r === 1 && c === 1) || (r <= 2 && c <= 2)) continue;
            map[r][c] = '#';
        }
        const relics = [];
        const total = 2 + Math.ceil(this.lv() / 2);
        let guard = 0;
        while (relics.length < total && guard++ < 500) {
            const r = 1 + this.rnd(rows - 2), c = 1 + this.rnd(cols - 2);
            if (map[r][c] !== '.') continue;
            if (relics.some(p => p.r === r && p.c === c)) continue;
            relics.push({ r, c });
        }
        const bats = [];
        for (let i = 0; i < 1 + Math.floor(this.lv() / 3); i++) {
            const r = 1 + this.rnd(rows - 2), c = 1 + this.rnd(cols - 2);
            if (map[r][c] === '.') bats.push({ x: c * tile + 20, y: r * tile + 20, dx: this.pick([-1, 1]), dy: this.pick([-1, 1]), timer: 0.6 });
        }
        this.s = { cols, rows, tile, x0, y0, map, relics, bats, got: 0, total, x: 60, y: 110, start: { x: 60, y: 110 } };
    }
    caveBlocked(x, y) {
        const s = this.s;
        const c = Math.floor(x / s.tile), r = Math.floor((y - s.y0) / s.tile);
        return !s.map[r] || s.map[r][c] === '#';
    }
    updateCave(dt) {
        const s = this.s, speed = 120 + this.lv() * 8;
        let nx = s.x, ny = s.y;
        if (this.down('ArrowLeft') || this.down('KeyA')) nx -= speed * dt;
        if (this.down('ArrowRight') || this.down('KeyD')) nx += speed * dt;
        if (this.down('ArrowUp') || this.down('KeyW')) ny -= speed * dt;
        if (this.down('ArrowDown') || this.down('KeyS')) ny += speed * dt;
        nx = this.clamp(nx, 12, 628); ny = this.clamp(ny, s.y0 + 12, s.y0 + s.rows * s.tile - 12);
        if (!this.caveBlocked(nx, s.y)) s.x = nx;
        if (!this.caveBlocked(s.x, ny)) s.y = ny;
        s.relics = s.relics.filter(relic => {
            const rx = relic.c * s.tile + 20, ry = s.y0 + relic.r * s.tile + 20;
            if (Math.hypot(rx - s.x, ry - s.y) < 18) { s.got++; this.e.addScore(100); return false; }
            return true;
        });
        for (const bat of s.bats) {
            bat.timer -= dt;
            if (bat.timer <= 0) { bat.dx = this.pick([-1, 1]); bat.dy = this.pick([-1, 1]); bat.timer = 0.7; }
            const bx = bat.x + bat.dx * (55 + this.lv() * 5) * dt;
            const by = bat.y + bat.dy * (55 + this.lv() * 5) * dt;
            if (this.caveBlocked(bx, bat.y)) bat.dx *= -1; else bat.x = bx;
            if (this.caveBlocked(bat.x, by)) bat.dy *= -1; else bat.y = by;
            if (Math.hypot(bat.x - s.x, bat.y - s.y) < 16) { this.fail(); return; }
        }
        if (s.got >= s.total && Math.hypot(s.start.x - s.x, s.start.y - s.y) < 26) this.complete(900);
    }
    renderCave() {
        const s = this.s;
        this.frame();
        this.c.save();
        this.c.beginPath(); this.c.rect(0, s.y0, 640, s.rows * s.tile); this.c.clip();
        for (let r = 0; r < s.rows; r++) for (let c = 0; c < s.cols; c++) {
            const x = c * s.tile, y = s.y0 + r * s.tile;
            this.c.fillStyle = s.map[r][c] === '#' ? '#4a3d63' : '#10202a';
            this.c.fillRect(x, y, s.tile - 1, s.tile - 1);
        }
        s.relics.forEach(relic => this.text('◆', relic.c * s.tile + 20, s.y0 + relic.r * s.tile + 27, 20, '#ffe85c', 'center'));
        s.bats.forEach(bat => this.text('^', bat.x, bat.y + 6, 20, '#ff6f86', 'center'));
        this.c.fillStyle = '#54d4ba'; this.c.beginPath(); this.c.arc(s.x, s.y, 11, 0, Math.PI * 2); this.c.fill();
        const radius = Math.max(72, 155 - this.lv() * 7);
        const grad = this.c.createRadialGradient(s.x, s.y, 18, s.x, s.y, radius);
        grad.addColorStop(0, 'rgba(3,6,10,0)'); grad.addColorStop(1, 'rgba(3,6,10,0.98)');
        this.c.fillStyle = grad; this.c.fillRect(0, s.y0, 640, s.rows * s.tile);
        this.c.restore();
        this.panel('EXPLORADOR DAS CAVERNAS', 'Setas movem - colete todos os artefatos e volte ao inicio - cuidado com morcegos');
        this.text(`ARTEFATOS ${s.got}/${s.total}`, 20, 452, 16, '#ffe85c');
    }

    /* 3. ENTREGADOR COSMICO ----------------------------------------------- */
    initDelivery() {
        const target = 2 + Math.floor(this.lv() / 2);
        const stars = Array.from({ length: 70 }, () => ({ x: this.rnd(640), y: this.rnd(480), a: 0.3 + Math.random() * 0.7 }));
        this.s = {
            x: 320, y: 250, package: this.deliveryPoint(), targetLoc: null,
            asteroids: [], delivered: 0, target, timer: Math.max(13, 26 - this.lv()), stars,
            spawn: 0, message: 'Pegue o pacote amarelo'
        };
        for (let i = 0; i < 2 + this.lv(); i++) this.s.asteroids.push(this.deliveryAsteroid());
    }
    deliveryPoint() { return { x: 60 + Math.random() * 520, y: 90 + Math.random() * 340 }; }
    deliveryAsteroid() {
        return { x: Math.random() < 0.5 ? -20 : 660, y: 80 + Math.random() * 340, vx: (Math.random() < 0.5 ? 1 : -1) * (30 + this.lv() * 8), vy: (Math.random() - 0.5) * 40, r: 10 + this.rnd(10) };
    }
    updateDelivery(dt) {
        const s = this.s, speed = 165;
        if (this.down('ArrowLeft') || this.down('KeyA')) s.x -= speed * dt;
        if (this.down('ArrowRight') || this.down('KeyD')) s.x += speed * dt;
        if (this.down('ArrowUp') || this.down('KeyW')) s.y -= speed * dt;
        if (this.down('ArrowDown') || this.down('KeyS')) s.y += speed * dt;
        s.x = this.clamp(s.x, 20, 620); s.y = this.clamp(s.y, 70, 430);
        if (s.package && Math.hypot(s.package.x - s.x, s.package.y - s.y) < 24) {
            s.targetLoc = this.deliveryPoint(); s.package = null; s.message = 'Entregue no alvo rosa';
            this.e.addScore(50); s.timer = Math.max(12, 24 - this.lv());
        }
        if (!s.package && s.targetLoc && Math.hypot(s.targetLoc.x - s.x, s.targetLoc.y - s.y) < 25) {
            s.delivered++; s.message = 'Entrega concluida!'; this.e.addScore(150);
            if (s.delivered >= s.target) { this.complete(800); return; }
            s.package = this.deliveryPoint(); s.targetLoc = null; s.timer = Math.max(12, 24 - this.lv());
        }
        s.timer -= dt;
        if (s.timer <= 0) { this.fail(); return; }
        s.spawn -= dt;
        if (s.spawn <= 0 && s.asteroids.length < 7 + this.lv()) { s.asteroids.push(this.deliveryAsteroid()); s.spawn = 1.6; }
        s.asteroids.forEach(a => { a.x += a.vx * dt; a.y += a.vy * dt; if (a.y < 70 || a.y > 430) a.vy *= -1; });
        s.asteroids = s.asteroids.filter(a => a.x > -40 && a.x < 680);
        if (s.asteroids.some(a => Math.hypot(a.x - s.x, a.y - s.y) < a.r + 10)) this.fail();
    }
    renderDelivery() {
        const s = this.s;
        this.frame();
        s.stars.forEach(star => { this.c.fillStyle = `rgba(200,220,255,${star.a})`; this.c.fillRect(star.x, star.y, 2, 2); });
        this.panel('ENTREGADOR COSMICO', 'Setas movem - colete o pacote amarelo e leve ao alvo rosa - evite asteroides');
        s.asteroids.forEach(a => {
            this.c.fillStyle = '#72627f'; this.c.beginPath(); this.c.arc(a.x, a.y, a.r, 0, Math.PI * 2); this.c.fill();
            this.c.strokeStyle = '#b8a4c9'; this.c.stroke();
        });
        if (s.package) { this.c.fillStyle = '#ffe85c'; this.c.fillRect(s.package.x - 10, s.package.y - 10, 20, 20); }
        if (s.targetLoc) {
            this.c.strokeStyle = '#ff69b4'; this.c.lineWidth = 3;
            this.c.beginPath(); this.c.arc(s.targetLoc.x, s.targetLoc.y, 22, 0, Math.PI * 2); this.c.stroke();
            this.c.beginPath(); this.c.arc(s.targetLoc.x, s.targetLoc.y, 7, 0, Math.PI * 2); this.c.stroke();
        }
        this.c.fillStyle = '#54d4ba'; this.c.beginPath();
        this.c.moveTo(s.x, s.y - 14); this.c.lineTo(s.x - 11, s.y + 10); this.c.lineTo(s.x + 11, s.y + 10); this.c.closePath(); this.c.fill();
        this.text(`ENTREGAS ${s.delivered}/${s.target} - TEMPO ${Math.ceil(s.timer)}s`, 20, 452, 16, '#ffe85c');
        this.text(s.message, 320, 58, 14, '#9fe8ff', 'center');
    }

    /* 4. ARQUEOLOGO DAS AREIAS -------------------------------------------- */
    initArchaeology() {
        const cols = 10, rows = 7, total = 3 + Math.floor(this.lv() / 2);
        const relics = new Set(), traps = new Set();
        let guard = 0;
        while (relics.size < total && guard++ < 400) relics.add(this.rnd(cols * rows));
        guard = 0;
        while (traps.size < 2 + this.lv() && guard++ < 400) {
            const v = this.rnd(cols * rows);
            if (!relics.has(v)) traps.add(v);
        }
        this.s = { cols, rows, relics, traps, dug: new Set(), found: 0, total, row: 0, col: 0, oxygen: Math.max(16, 32 - this.lv() * 1.5) };
    }
    updateArchaeology(dt) {
        const s = this.s;
        if (this.pressed('ArrowUp') || this.pressed('KeyW')) s.row = (s.row + s.rows - 1) % s.rows;
        if (this.pressed('ArrowDown') || this.pressed('KeyS')) s.row = (s.row + 1) % s.rows;
        if (this.pressed('ArrowLeft') || this.pressed('KeyA')) s.col = (s.col + s.cols - 1) % s.cols;
        if (this.pressed('ArrowRight') || this.pressed('KeyD')) s.col = (s.col + 1) % s.cols;
        if (this.pressed('Space')) {
            const cell = s.row * s.cols + s.col;
            if (!s.dug.has(cell)) {
                s.dug.add(cell); s.oxygen = Math.max(0, s.oxygen - 0.7);
                if (s.relics.has(cell)) { s.found++; this.e.addScore(150); }
                else if (s.traps.has(cell)) { this.fail(); return; }
                if (s.found >= s.total) { this.complete(800); return; }
            }
        }
        s.oxygen -= dt;
        if (s.oxygen <= 0) this.fail();
    }
    renderArchaeology() {
        const s = this.s, size = 48, x0 = 80, y0 = 82;
        this.frame();
        this.panel('ARQUEOLOGO DAS AREIAS', 'Setas escolhem - A escava - encontre as reliquias sem cair nas armadilhas');
        for (let r = 0; r < s.rows; r++) for (let c = 0; c < s.cols; c++) {
            const x = x0 + c * size, y = y0 + r * size, cell = r * s.cols + c;
            this.c.fillStyle = s.dug.has(cell) ? '#8a6a43' : '#d8b16a';
            this.c.fillRect(x, y, size - 3, size - 3);
            if (s.relics.has(cell) && s.dug.has(cell)) this.text('◆', x + size / 2, y + 32, 22, '#fff3a0', 'center');
            if (s.traps.has(cell) && s.dug.has(cell)) this.text('X', x + size / 2, y + 32, 22, '#8c1c1c', 'center');
            if (s.row === r && s.col === c) { this.c.strokeStyle = '#00f0ff'; this.c.lineWidth = 3; this.c.strokeRect(x + 2, y + 2, size - 7, size - 7); }
        }
        this.text(`RELIQUIAS ${s.found}/${s.total} - OXIGENIO ${Math.ceil(s.oxygen)}s`, 20, 452, 16, '#ffe85c');
    }

    /* 5. GUARDIAO DA TORRE ------------------------------------------------ */
    initTower() {
        this.s = {
            path: [{ x: -20, y: 240 }, { x: 120, y: 240 }, { x: 120, y: 120 }, { x: 320, y: 120 }, { x: 320, y: 360 }, { x: 500, y: 360 }, { x: 500, y: 220 }, { x: 660, y: 220 }],
            spots: [{ x: 110, y: 180 }, { x: 280, y: 180 }, { x: 280, y: 300 }, { x: 460, y: 300 }, { x: 460, y: 160 }, { x: 600, y: 300 }],
            turrets: [], enemies: [], coins: 120 + this.lv() * 18, hp: 10,
            wave: 0, waves: 3 + this.lv(), toSpawn: 0, spawnTimer: 0, between: 2, spot: 0, beam: 0, beamX: 0, beamY: 0
        };
    }
    towerPos(progress) {
        const p = this.s.path;
        let total = 0;
        for (let i = 1; i < p.length; i++) total += Math.hypot(p[i].x - p[i - 1].x, p[i].y - p[i - 1].y);
        let d = progress * total;
        for (let i = 1; i < p.length; i++) {
            const len = Math.hypot(p[i].x - p[i - 1].x, p[i].y - p[i - 1].y);
            if (d <= len) { const t = d / len; return { x: p[i - 1].x + (p[i].x - p[i - 1].x) * t, y: p[i - 1].y + (p[i].y - p[i - 1].y) * t }; }
            d -= len;
        }
        return { x: 660, y: 220 };
    }
    updateTower(dt) {
        const s = this.s;
        if (this.pressed('ArrowLeft') || this.pressed('KeyA')) s.spot = (s.spot + s.spots.length - 1) % s.spots.length;
        if (this.pressed('ArrowRight') || this.pressed('KeyD')) s.spot = (s.spot + 1) % s.spots.length;
        if (this.pressed('Space')) {
            const spot = s.spots[s.spot];
            const existing = s.turrets.find(t => t.x === spot.x && t.y === spot.y);
            if (existing) {
                if (s.coins >= 50 && existing.damage < 8) {
                    existing.damage++; existing.range += 8; existing.rate *= 0.88; s.coins -= 50;
                }
            } else if (s.coins >= 60) {
                s.turrets.push({ x: spot.x, y: spot.y, damage: 1, range: 115, cooldown: 0, rate: 0.55 });
                s.coins -= 60;
            }
        }
        if (s.wave < s.waves && s.toSpawn === 0 && s.enemies.length === 0) {
            s.between -= dt;
            if (s.between <= 0) { s.wave++; s.toSpawn = 4 + s.wave + this.lv(); s.spawnTimer = 0; s.between = 2; }
        }
        if (s.toSpawn > 0) {
            s.spawnTimer -= dt;
            if (s.spawnTimer <= 0) {
                s.enemies.push({ p: 0, hp: 2 + this.lv() + s.wave, max: 2 + this.lv() + s.wave, speed: (26 + this.lv() * 4 + s.wave * 2) / 100, x: -20, y: 240 });
                s.toSpawn--; s.spawnTimer = Math.max(0.35, 0.9 - s.wave * 0.05);
            }
        }
        s.turrets.forEach(t => {
            t.cooldown -= dt;
            if (t.cooldown > 0) return;
            const target = s.enemies.filter(en => Math.hypot(en.x - t.x, en.y - t.y) < t.range).sort((a, b) => b.p - a.p)[0];
            if (target) {
                target.hp -= t.damage; t.cooldown = t.rate; s.beam = 0.08; s.beamX = target.x; s.beamY = target.y;
            }
        });
        s.beam = Math.max(0, s.beam - dt);
        s.enemies.forEach(en => {
            en.p += en.speed * dt;
            const pos = this.towerPos(en.p); en.x = pos.x; en.y = pos.y;
            if (en.hp <= 0) { s.coins += 12 + this.lv(); this.e.addScore(40); }
        });
        s.enemies = s.enemies.filter(en => {
            if (en.hp <= 0) return false;
            if (en.p >= 1) { s.hp--; return false; }
            return true;
        });
        if (s.hp <= 0) { this.fail(); return; }
        if (s.wave >= s.waves && s.toSpawn === 0 && s.enemies.length === 0) this.complete(1000);
    }
    renderTower() {
        const s = this.s;
        this.frame();
        this.panel('GUARDIAO DA TORRE', 'Esquerda/Direita escolhem a base - A constroi ou melhora torres');
        this.c.strokeStyle = '#41506a'; this.c.lineWidth = 34; this.c.lineJoin = 'round';
        this.c.beginPath(); s.path.forEach((p, i) => i ? this.c.lineTo(p.x, p.y) : this.c.moveTo(p.x, p.y)); this.c.stroke();
        this.c.strokeStyle = '#62728e'; this.c.lineWidth = 26; this.c.stroke();
        s.spots.forEach((spot, i) => {
            const t = s.turrets.find(t => t.x === spot.x && t.y === spot.y);
            this.c.fillStyle = t ? '#54d4ba' : (i === s.spot ? '#ffe85c' : '#2b3852');
            this.c.beginPath(); this.c.arc(spot.x, spot.y, 14, 0, Math.PI * 2); this.c.fill();
            if (t) this.text(String(t.damage), spot.x, spot.y + 5, 12, '#071018', 'center');
        });
        s.enemies.forEach(en => {
            this.c.fillStyle = '#ff6476'; this.c.beginPath(); this.c.arc(en.x, en.y, 9, 0, Math.PI * 2); this.c.fill();
            this.c.fillStyle = '#3a1118'; this.c.fillRect(en.x - 10, en.y - 15, 20 * Math.max(0, en.hp / en.max), 3);
        });
        if (s.beam > 0) {
            const t = s.spots[s.spot];
            this.c.strokeStyle = '#9ff9ff'; this.c.lineWidth = 2; this.c.beginPath(); this.c.moveTo(t.x, t.y); this.c.lineTo(s.beamX, s.beamY); this.c.stroke();
        }
        this.text(`BASE ${s.hp}/10 - MOEDAS ${s.coins} - ONDA ${s.wave}/${s.waves}`, 20, 452, 16, '#ffe85c');
        this.text('A: construir 60 / melhorar 50', 620, 452, 13, '#9fe8ff', 'right');
    }

    /* 6. MERCADOR DAS ESTRELAS -------------------------------------------- */
    initTrader() {
        const names = ['FERRO', 'AURORA', 'NEBULA', 'ORION', 'VEGA', 'SIRIUS'];
        const planets = names.map((name, i) => ({
            name, x: 90 + i * 92, y: i % 2 ? 300 : 170,
            buy: 8 + this.rnd(9), sell: 12 + this.rnd(15)
        }));
        this.s = { planets, current: 0, cursor: 0, credits: 90, cargo: 0, capacity: 10, fuel: 10 + this.lv(), target: 260 + this.lv() * 75, message: 'Compre barato e venda caro' };
    }
    updateTrader() {
        const s = this.s;
        if (this.pressed('ArrowLeft') || this.pressed('KeyA')) s.cursor = (s.cursor + s.planets.length - 1) % s.planets.length;
        if (this.pressed('ArrowRight') || this.pressed('KeyD')) s.cursor = (s.cursor + 1) % s.planets.length;
        if (this.pressed('Space')) {
            if (s.cursor !== s.current && s.fuel > 0) {
                s.fuel--; s.current = s.cursor; s.message = `Viajou para ${s.planets[s.current].name}`;
                s.planets.forEach(p => {
                    p.buy = this.clamp(p.buy + this.rnd(7) - 3, 5, 24);
                    p.sell = this.clamp(p.sell + this.rnd(9) - 4, 8, 34);
                });
            } else if (s.cursor === s.current) s.message = 'Escolha outro planeta para viajar';
            else s.message = 'Sem combustivel!';
        }
        if (this.pressed('ArrowUp') || this.pressed('KeyW')) {
            const p = s.planets[s.current];
            if (s.cargo >= s.capacity) s.message = 'Carga cheia';
            else if (s.credits < p.buy) s.message = 'Creditos insuficientes';
            else { s.credits -= p.buy; s.cargo++; s.message = 'Comprou 1 cristal'; }
        }
        if (this.pressed('ArrowDown') || this.pressed('KeyS')) {
            const p = s.planets[s.current];
            if (s.cargo <= 0) s.message = 'Sem carga para vender';
            else { s.credits += s.cargo * p.sell; this.e.addScore(s.cargo * p.sell); s.cargo = 0; s.message = 'Vendeu toda a carga'; }
        }
        if (s.credits >= s.target) this.complete(1100);
        else if (s.fuel <= 0 && s.cargo === 0) this.fail();
    }
    renderTrader() {
        const s = this.s;
        this.frame();
        this.panel('MERCADOR DAS ESTRELAS', 'Esquerda/Direita escolhem - A viaja - Cima compra - Baixo vende');
        s.planets.forEach((p, i) => {
            const active = i === s.current, selected = i === s.cursor;
            this.c.fillStyle = selected ? '#2f4764' : '#172033';
            this.c.beginPath(); this.c.arc(p.x, p.y, 30, 0, Math.PI * 2); this.c.fill();
            this.c.strokeStyle = active ? '#54d4ba' : selected ? '#ffe85c' : '#2c3b58'; this.c.lineWidth = active || selected ? 3 : 1; this.c.stroke();
            this.text(p.name, p.x, p.y - 42, 12, '#cfe0ff', 'center');
            this.text(`C ${p.buy}`, p.x, p.y + 6, 12, '#ffe85c', 'center');
            this.text(`V ${p.sell}`, p.x, p.y + 22, 12, '#7df5c8', 'center');
        });
        this.text(`CREDITOS ${s.credits} - CARGA ${s.cargo}/${s.capacity} - COMBUSTIVEL ${s.fuel}`, 20, 430, 16, '#ffe85c');
        this.text(`META ${s.target}`, 620, 430, 16, '#7df5c8', 'right');
        this.text(s.message, 320, 58, 14, '#9fe8ff', 'center');
        this.text('C = preco de compra - V = preco de venda', 320, 406, 13, '#9aa9c4', 'center');
    }

    /* 7. PILOTO DE DRONE --------------------------------------------------- */
    initDrone() {
        const targetDist = 1200 + this.lv() * 190;
        const batteries = [];
        for (let w = 320; w < targetDist - 100; w += 210 + this.rnd(160)) batteries.push({ w, y: 0, got: false });
        this.s = { x: 140, y: 245, scroll: 0, targetDist, batteries, collected: 0, required: 3 + Math.ceil(this.lv() / 2), rocks: [], rockSpawn: 1, gap: Math.max(120, 210 - this.lv() * 7) };
    }
    droneTop(w) { return 210 - this.s.gap / 2 + Math.sin(w / 95) * 24; }
    droneBottom(w) { return 210 + this.s.gap / 2 + Math.cos(w / 115) * 24; }
    updateDrone(dt) {
        const s = this.s;
        if (this.down('ArrowUp') || this.down('KeyW')) s.y -= 210 * dt;
        if (this.down('ArrowDown') || this.down('KeyS')) s.y += 210 * dt;
        s.scroll += (115 + this.lv() * 9) * dt;
        const wx = s.scroll + s.x;
        s.y = this.clamp(s.y, 70, 430);
        if (s.y < this.droneTop(wx) + 10 || s.y > this.droneBottom(wx) - 10) { this.fail(); return; }
        s.batteries.forEach(b => {
            if (b.got) return;
            const sx = b.w - s.scroll;
            if (b.y === 0) b.y = this.clamp(this.droneTop(b.w) + 30 + Math.random() * (this.droneBottom(b.w) - this.droneTop(b.w) - 60), 80, 420);
            if (Math.abs(sx - s.x) < 20 && Math.abs(b.y - s.y) < 22) { b.got = true; s.collected++; this.e.addScore(80); }
        });
        s.rockSpawn -= dt;
        if (s.rockSpawn <= 0) {
            const rw = s.scroll + 700;
            s.rocks.push({ w: rw, y: this.droneTop(rw) + 40 + Math.random() * Math.max(40, this.droneBottom(rw) - this.droneTop(rw) - 80), vy: (Math.random() - 0.5) * 60 });
            s.rockSpawn = Math.max(0.5, 1.4 - this.lv() * 0.07);
        }
        for (const r of s.rocks) {
            r.y += r.vy * dt;
            if (Math.abs(r.w - s.scroll - s.x) < 18 && Math.abs(r.y - s.y) < 18) { this.fail(); return; }
        }
        s.rocks = s.rocks.filter(r => r.w - s.scroll > -40 && r.w - s.scroll < 700);
        if (wx >= s.targetDist) {
            if (s.collected >= s.required) this.complete(900); else this.fail();
        }
    }
    renderDrone() {
        const s = this.s;
        this.frame();
        this.panel('PILOTO DE DRONE', 'Cima/Baixo controlam a altura - colete baterias e alcance a saida da caverna');
        for (let x = 0; x <= 640; x += 10) {
            const wx = s.scroll + x, top = this.droneTop(wx), bottom = this.droneBottom(wx);
            this.c.fillStyle = '#5a4b70'; this.c.fillRect(x, 50, 11, top - 50);
            this.c.fillStyle = '#5a4b70'; this.c.fillRect(x, bottom, 11, 430 - bottom);
        }
        s.batteries.forEach(b => {
            if (b.got) return;
            const sx = b.w - s.scroll;
            if (sx < -20 || sx > 660) return;
            if (b.y === 0) b.y = 210;
            this.c.fillStyle = '#ffe85c'; this.c.fillRect(sx - 7, b.y - 10, 14, 20);
            this.c.fillStyle = '#7a5b00'; this.c.fillRect(sx - 2, b.y - 14, 4, 4);
        });
        s.rocks.forEach(r => {
            const sx = r.w - s.scroll;
            if (sx < -20 || sx > 660) return;
            this.c.fillStyle = '#8a7d9c'; this.c.beginPath(); this.c.arc(sx, r.y, 10, 0, Math.PI * 2); this.c.fill();
        });
        this.c.fillStyle = '#54d4ba'; this.c.beginPath();
        this.c.moveTo(s.x + 15, s.y); this.c.lineTo(s.x - 10, s.y - 10); this.c.lineTo(s.x - 5, s.y); this.c.lineTo(s.x - 10, s.y + 10); this.c.closePath(); this.c.fill();
        this.text(`BATERIAS ${s.collected}/${s.required} - DISTANCIA ${Math.min(100, Math.floor((s.scroll + s.x) / s.targetDist * 100))}%`, 20, 452, 16, '#ffe85c');
    }

    /* 8. FUGA DO LABORATORIO ---------------------------------------------- */
    initStealth() {
        const cols = 14, rows = 9, size = 44, x0 = 24, y0 = 72;
        const map = Array.from({ length: rows }, (_, r) =>
            Array.from({ length: cols }, (_, c) => (r === 0 || c === 0 || r === rows - 1 || c === cols - 1) ? '#' : '.'));
        for (let i = 0; i < 8 + this.lv(); i++) {
            const r = 1 + this.rnd(rows - 2), c = 1 + this.rnd(cols - 2);
            if ((r === 1 && c === 1) || (r === rows - 2 && c === cols - 2)) continue;
            map[r][c] = '#';
        }
        const key = { r: 1 + this.rnd(rows - 2), c: 1 + this.rnd(cols - 2) };
        map[key.r][key.c] = '.';
        const exit = { r: rows - 2, c: cols - 2 };
        const guards = [];
        const total = 2 + Math.floor(this.lv() / 2);
        let guard = 0;
        while (guards.length < total && guard++ < 300) {
            const r = 1 + this.rnd(rows - 2), c = 1 + this.rnd(cols - 2);
            if (map[r][c] !== '.' || (r === 1 && c === 1) || Math.abs(r - 1) + Math.abs(c - 1) < 3) continue;
            if (guards.some(g => g.r === r && g.c === c)) continue;
            guards.push({ r, c, dir: this.pick([[0, 1], [0, -1], [1, 0], [-1, 0]]), timer: 0.4 });
        }
        this.s = { cols, rows, size, x0, y0, map, key, hasKey: false, exit, guards, x: 1, y: 1, vision: 4 + Math.floor(this.lv() / 3), speed: Math.max(0.28, 0.6 - this.lv() * 0.025) };
    }
    updateStealth(dt) {
        const s = this.s;
        let nx = s.x, ny = s.y;
        if (this.pressed('ArrowUp') || this.pressed('KeyW')) ny--;
        if (this.pressed('ArrowDown') || this.pressed('KeyS')) ny++;
        if (this.pressed('ArrowLeft') || this.pressed('KeyA')) nx--;
        if (this.pressed('ArrowRight') || this.pressed('KeyD')) nx++;
        if (s.map[ny] && s.map[ny][nx] !== '#') { s.x = nx; s.y = ny; }
        if (s.x === s.key.c && s.y === s.key.r) { s.hasKey = true; this.e.addScore(80); }
        for (const g of s.guards) {
            g.timer -= dt;
            if (g.timer <= 0) {
                const dirs = [[0, 1], [0, -1], [1, 0], [-1, 0]].filter(([dr, dc]) => s.map[g.r + dr] && s.map[g.r + dr][g.c + dc] === '.');
                if (dirs.length) {
                    const dir = this.pick(dirs);
                    g.r += dir[0]; g.c += dir[1]; g.dir = dir;
                }
                g.timer = s.speed + Math.random() * 0.15;
            }
            let r = g.r, c = g.c;
            for (let d = 1; d <= s.vision; d++) {
                r += g.dir[0]; c += g.dir[1];
                if (!s.map[r] || s.map[r][c] === '#') break;
                if (r === s.y && c === s.x) { this.fail(); return; }
            }
        }
        if (s.hasKey && s.x === s.exit.c && s.y === s.exit.r) this.complete(1000);
    }
    renderStealth() {
        const s = this.s;
        this.frame();
        this.panel('FUGA DO LABORATORIO', 'Setas movem - pegue o cartao e alcance a saida sem entrar na mira dos guardas');
        for (let r = 0; r < s.rows; r++) for (let c = 0; c < s.cols; c++) {
            const x = s.x0 + c * s.size, y = s.y0 + r * s.size;
            this.c.fillStyle = s.map[r][c] === '#' ? '#3d3154' : '#121c2c';
            this.c.fillRect(x, y, s.size - 2, s.size - 2);
        }
        this.c.strokeStyle = '#42f59e';
        this.c.strokeRect(s.x0 + s.exit.c * s.size + 8, s.y0 + s.exit.r * s.size + 8, s.size - 18, s.size - 18);
        if (!s.hasKey) this.text('K', s.x0 + s.key.c * s.size + s.size / 2, s.y0 + s.key.r * s.size + 29, 20, '#ffe85c', 'center');
        s.guards.forEach(g => {
            const gx = s.x0 + g.c * s.size + s.size / 2, gy = s.y0 + g.r * s.size + s.size / 2;
            this.c.strokeStyle = 'rgba(255,90,110,.5)'; this.c.lineWidth = 2;
            this.c.beginPath(); this.c.moveTo(gx, gy);
            this.c.lineTo(gx + g.dir[1] * s.vision * s.size, gy + g.dir[0] * s.vision * s.size); this.c.stroke();
            this.c.fillStyle = '#ff5a6e'; this.c.beginPath(); this.c.arc(gx, gy, 10, 0, Math.PI * 2); this.c.fill();
        });
        this.c.fillStyle = '#54d4ba'; this.c.beginPath(); this.c.arc(s.x0 + s.x * s.size + s.size / 2, s.y0 + s.y * s.size + s.size / 2, 11, 0, Math.PI * 2); this.c.fill();
        this.text(s.hasKey ? 'CARTAO OK - VA PARA A SAIDA' : 'ENCONTRE O CARTAO-CHAVE', 20, 452, 16, s.hasKey ? '#7df5c8' : '#ffe85c');
    }

    /* 9. CIRURGIAO ROBOTICO ----------------------------------------------- */
    initSurgery() {
        const cols = 12, rows = 8, size = 41, x0 = 60, y0 = 82;
        const walls = new Set(), targets = new Set(), sparks = [];
        let guard = 0;
        while (walls.size < 8 + this.lv() * 2 && guard++ < 400) {
            const v = this.rnd(cols * rows);
            if (v === 0) continue;
            walls.add(v);
        }
        guard = 0;
        while (targets.size < 3 + Math.floor(this.lv() / 2) && guard++ < 400) {
            const v = this.rnd(cols * rows);
            if (!walls.has(v) && v !== 0) targets.add(v);
        }
        for (let i = 0; i < 1 + Math.floor(this.lv() / 3); i++) {
            let r = 1 + this.rnd(rows - 2), c = 1 + this.rnd(cols - 2);
            if (walls.has(r * cols + c)) { r = 1; c = 1; }
            sparks.push({ r, c, timer: 0.4 });
        }
        this.s = { cols, rows, size, x0, y0, walls, targets, sparks, row: 0, col: 0, removed: 0, total: targets.size };
    }
    updateSurgery(dt) {
        const s = this.s;
        let nr = s.row, nc = s.col;
        if (this.pressed('ArrowUp') || this.pressed('KeyW')) nr--;
        if (this.pressed('ArrowDown') || this.pressed('KeyS')) nr++;
        if (this.pressed('ArrowLeft') || this.pressed('KeyA')) nc--;
        if (this.pressed('ArrowRight') || this.pressed('KeyD')) nc++;
        nr = this.clamp(nr, 0, s.rows - 1); nc = this.clamp(nc, 0, s.cols - 1);
        if (!s.walls.has(nr * s.cols + nc)) { s.row = nr; s.col = nc; }
        if (this.pressed('Space')) {
            const cell = s.row * s.cols + s.col;
            if (s.targets.has(cell)) { s.targets.delete(cell); s.removed++; this.e.addScore(160); }
        }
        for (const spark of s.sparks) {
            spark.timer -= dt;
            if (spark.timer <= 0) {
                const dir = this.pick([[0, 1], [0, -1], [1, 0], [-1, 0]]);
                const r = spark.r + dir[0], c = spark.c + dir[1];
                if (r >= 0 && r < s.rows && c >= 0 && c < s.cols && !s.walls.has(r * s.cols + c)) { spark.r = r; spark.c = c; }
                spark.timer = Math.max(0.3, 0.8 - this.lv() * 0.04);
            }
            if (spark.r === s.row && spark.c === s.col) { this.fail(); return; }
        }
        if (s.removed >= s.total) this.complete(1000);
    }
    renderSurgery() {
        const s = this.s;
        this.frame();
        this.panel('CIRURGIAO ROBOTICO', 'Setas movem - A extrai o tecido doente - evite as paredes e os pulsos');
        for (let r = 0; r < s.rows; r++) for (let c = 0; c < s.cols; c++) {
            const x = s.x0 + c * s.size, y = s.y0 + r * s.size, cell = r * s.cols + c;
            this.c.fillStyle = s.walls.has(cell) ? '#5a2337' : '#182333';
            this.c.fillRect(x, y, s.size - 2, s.size - 2);
            if (s.targets.has(cell)) { this.c.fillStyle = '#ff7d92'; this.c.beginPath(); this.c.arc(x + s.size / 2, y + s.size / 2, 11, 0, Math.PI * 2); this.c.fill(); }
            if (s.sparks.some(sp => sp.r === r && sp.c === c)) this.text('*', x + s.size / 2, y + s.size / 2 + 6, 18, '#ffe85c', 'center');
            if (s.row === r && s.col === c) { this.c.strokeStyle = '#00f0ff'; this.c.lineWidth = 3; this.c.strokeRect(x + 2, y + 2, s.size - 6, s.size - 6); }
        }
        this.text(`TECIDOS ${s.removed}/${s.total}`, 20, 452, 16, '#ffe85c');
    }

    /* 10. ALQUIMISTA QUANTICO --------------------------------------------- */
    initAlchemy() {
        const max = Math.min(7, 2 + Math.ceil(this.lv() / 2));
        const a = 1 + this.rnd(max), b = 1 + this.rnd(max), c = 1 + this.rnd(max);
        this.s = { max, a, b, c, current: [0, 0, 0], cursor: 0, moves: 10 + max * 3 };
    }
    updateAlchemy() {
        const s = this.s;
        if (this.pressed('ArrowLeft') || this.pressed('KeyA')) s.cursor = (s.cursor + 2) % 3;
        if (this.pressed('ArrowRight') || this.pressed('KeyD')) s.cursor = (s.cursor + 1) % 3;
        if (this.pressed('ArrowUp') || this.pressed('KeyW')) { s.current[s.cursor] = Math.min(s.max, s.current[s.cursor] + 1); s.moves--; }
        if (this.pressed('ArrowDown') || this.pressed('KeyS')) { s.current[s.cursor] = Math.max(0, s.current[s.cursor] - 1); s.moves--; }
        if (this.pressed('Space')) {
            if (s.current[0] === s.a && s.current[1] === s.b && s.current[2] === s.c) { this.complete(1100); return; }
            this.fail(); return;
        }
        if (s.moves <= 0) this.fail();
    }
    renderAlchemy() {
        const s = this.s;
        this.frame();
        this.panel('ALQUIMISTA QUANTICO', 'Esquerda/Direita escolhem - Cima/Baixo ajustam - A confirma a formula');
        this.text(`A + B = ${s.a + s.b}`, 320, 100, 24, '#ffe85c', 'center');
        this.text(`B + C = ${s.b + s.c}`, 320, 145, 24, '#ffe85c', 'center');
        this.text(`A + C = ${s.a + s.c}`, 320, 190, 24, '#ffe85c', 'center');
        const names = ['A', 'B', 'C'], colors = ['#54d4ba', '#ff7d92', '#7da7ff'];
        names.forEach((name, i) => {
            const x = 170 + i * 150;
            this.c.fillStyle = i === s.cursor ? '#2b4050' : '#162030';
            this.c.fillRect(x - 45, 260, 90, 120);
            this.c.strokeStyle = i === s.cursor ? '#00f0ff' : '#3b4b64'; this.c.lineWidth = i === s.cursor ? 3 : 1; this.c.strokeRect(x - 45, 260, 90, 120);
            this.text(name, x, 290, 22, colors[i], 'center');
            this.text(String(s.current[i]), x, 345, 36, '#fff', 'center');
        });
        this.text(`MOVIMENTOS ${s.moves} - VALORES DE 0 A ${s.max}`, 320, 430, 16, '#9fe8ff', 'center');
    }

    /* 11. DOMADOR DE CRIATURAS -------------------------------------------- */
    initCreature() {
        const total = 3 + Math.floor(this.lv() / 2);
        const creatures = [];
        for (let i = 0; i < total + 1; i++) {
            creatures.push({
                x: 100 + Math.random() * 440, y: 100 + Math.random() * 280,
                dx: this.pick([-1, 1]), dy: this.pick([-1, 1]),
                tamed: false, move: 0
            });
        }
        this.s = { creatures, total, tamed: 0, lure: null, lures: total + 2, x: 320, y: 400, message: 'Coloque iscas perto das criaturas' };
    }
    updateCreature(dt) {
        const s = this.s;
        if (this.down('ArrowLeft') || this.down('KeyA')) s.x -= 150 * dt;
        if (this.down('ArrowRight') || this.down('KeyD')) s.x += 150 * dt;
        if (this.down('ArrowUp') || this.down('KeyW')) s.y -= 150 * dt;
        if (this.down('ArrowDown') || this.down('KeyS')) s.y += 150 * dt;
        s.x = this.clamp(s.x, 20, 620); s.y = this.clamp(s.y, 70, 425);
        if (this.pressed('Space') && s.lures > 0) {
            s.lures--; s.lure = { x: s.x, y: s.y, life: 6 }; s.message = 'Isca colocada!';
        }
        if (s.lure) {
            s.lure.life -= dt;
            if (s.lure.life <= 0) s.lure = null;
        }
        for (const cr of s.creatures) {
            if (cr.tamed) continue;
            cr.move -= dt;
            if (cr.move <= 0) { cr.dx = this.pick([-1, 0, 1]); cr.dy = this.pick([-1, 0, 1]); cr.move = 0.45; }
            const speed = 34 + this.lv() * 4;
            if (s.lure) {
                const dx = s.lure.x - cr.x, dy = s.lure.y - cr.y, d = Math.hypot(dx, dy) || 1;
                cr.x += dx / d * (speed + 28) * dt; cr.y += dy / d * (speed + 28) * dt;
                if (d < 18) { cr.tamed = true; s.tamed++; s.lure = null; this.e.addScore(140); s.message = 'Criatura domada!'; }
            } else {
                cr.x += cr.dx * speed * dt; cr.y += cr.dy * speed * dt;
                if (cr.x < 20 || cr.x > 620) cr.dx *= -1;
                if (cr.y < 70 || cr.y > 425) cr.dy *= -1;
            }
            cr.x = this.clamp(cr.x, 20, 620); cr.y = this.clamp(cr.y, 70, 425);
            if (Math.hypot(cr.x - s.x, cr.y - s.y) < 16) { this.fail(); return; }
        }
        if (s.tamed >= s.total) this.complete(1000);
    }
    renderCreature() {
        const s = this.s;
        this.frame();
        this.panel('DOMADOR DE CRIATURAS', 'Setas movem - A coloca isca - doma todas as criaturas sem tocar nelas');
        s.creatures.forEach(cr => {
            if (cr.tamed) {
                this.c.fillStyle = '#4c8b72'; this.c.beginPath(); this.c.arc(cr.x, cr.y, 11, 0, Math.PI * 2); this.c.fill();
                this.text('+', cr.x, cr.y + 5, 14, '#b9ffe0', 'center');
            } else {
                this.c.fillStyle = '#ff8f5c'; this.c.beginPath(); this.c.arc(cr.x, cr.y, 13, 0, Math.PI * 2); this.c.fill();
                this.c.fillStyle = '#2a1010'; this.c.fillRect(cr.x - 6, cr.y - 4, 3, 3); this.c.fillRect(cr.x + 3, cr.y - 4, 3, 3);
            }
        });
        if (s.lure) { this.c.fillStyle = '#ffe85c'; this.c.beginPath(); this.c.arc(s.lure.x, s.lure.y, 9, 0, Math.PI * 2); this.c.fill(); }
        this.c.fillStyle = '#54d4ba'; this.c.beginPath(); this.c.arc(s.x, s.y, 12, 0, Math.PI * 2); this.c.fill();
        this.text(`DOMADAS ${s.tamed}/${s.total} - ISCAS ${s.lures}`, 20, 452, 16, '#ffe85c');
        this.text(s.message, 320, 58, 14, '#9fe8ff', 'center');
    }

    /* 12. CORRIDA DE ELEVADOR --------------------------------------------- */
    initElevator() {
        const total = 2 + Math.ceil(this.lv() / 2);
        const people = [];
        for (let i = 0; i < total; i++) {
            const from = this.rnd(8), to = (from + 2 + this.rnd(5)) % 8;
            people.push({ from, to, floor: from, state: 'waiting', patience: 16 + this.lv() * 2 });
        }
        this.s = { floor: 0, people, total, delivered: 0, doors: false, doorTimer: 0, time: Math.max(30, 60 - this.lv() * 2), message: 'Pegue passageiros e leve ao andar certo' };
    }
    elevatorFloorName(n) { return n === 0 ? 'TERREO' : `ANDAR ${n}`; }
    updateElevator(dt) {
        const s = this.s;
        s.time -= dt; s.doorTimer = Math.max(0, s.doorTimer - dt);
        if (this.pressed('ArrowUp') || this.pressed('KeyW')) { s.floor = Math.min(7, s.floor + 1); s.doors = false; }
        if (this.pressed('ArrowDown') || this.pressed('KeyS')) { s.floor = Math.max(0, s.floor - 1); s.doors = false; }
        if (this.pressed('Space')) { s.doors = !s.doors; s.doorTimer = 1.6; }
        const inside = s.people.filter(p => p.state === 'inside');
        if (s.doors) {
            s.people.forEach(p => {
                if (p.state === 'waiting' && p.from === s.floor && inside.length < 4) { p.state = 'inside'; this.e.addScore(30); }
            });
            s.people.filter(p => p.state === 'inside' && p.to === s.floor).forEach(p => {
                p.state = 'done'; s.delivered++; this.e.addScore(150);
            });
        }
        s.people.forEach(p => {
            if (p.state === 'waiting') { p.patience -= dt; }
        });
        if (s.people.some(p => p.state === 'waiting' && p.patience <= 0)) { this.fail(); return; }
        if (s.delivered >= s.total) this.complete(1100);
        else if (s.time <= 0) this.fail();
    }
    renderElevator() {
        const s = this.s;
        this.frame();
        this.panel('CORRIDA DE ELEVADOR', 'Cima/Baixo movem - A abre/fecha as portas - entregue todos antes do tempo');
        const x0 = 70, y0 = 74, fh = 42;
        this.c.strokeStyle = '#33425e'; this.c.lineWidth = 2;
        for (let f = 0; f < 8; f++) {
            const y = y0 + (7 - f) * fh;
            this.c.strokeRect(x0, y, 500, fh - 3);
            this.text(this.elevatorFloorName(f), x0 + 8, y + 26, 12, '#8fa5c7');
            s.people.filter(p => p.state === 'waiting' && p.from === f).forEach((p, i) => {
                this.c.fillStyle = '#ff8f5c'; this.c.beginPath(); this.c.arc(x0 + 230 + i * 22, y + 20, 8, 0, Math.PI * 2); this.c.fill();
            });
            s.people.filter(p => p.state === 'done' && p.to === f).forEach((p, i) => {
                this.c.fillStyle = '#54d4ba'; this.c.beginPath(); this.c.arc(x0 + 380 + i * 22, y + 20, 8, 0, Math.PI * 2); this.c.fill();
            });
        }
        const ey = y0 + (7 - s.floor) * fh;
        this.c.fillStyle = '#214066'; this.c.fillRect(x0 + 340, ey + 2, 55, fh - 7);
        this.c.strokeStyle = '#ffe85c'; this.c.lineWidth = 2; this.c.strokeRect(x0 + 340, ey + 2, 55, fh - 7);
        if (s.doors) { this.c.fillStyle = '#54d4ba'; this.c.fillRect(x0 + 340, ey + 2, 8, fh - 7); this.c.fillRect(x0 + 387, ey + 2, 8, fh - 7); }
        s.people.filter(p => p.state === 'inside').forEach((p, i) => {
            this.c.fillStyle = '#ffe85c'; this.c.beginPath();
            this.c.arc(x0 + 355 + (i % 2) * 16, ey + 14 + Math.floor(i / 2) * 14, 5, 0, Math.PI * 2); this.c.fill();
        });
        this.text(`ENTREGUES ${s.delivered}/${s.total} - TEMPO ${Math.ceil(s.time)}s`, 20, 452, 16, '#ffe85c');
        this.text(s.message, 320, 58, 14, '#9fe8ff', 'center');
    }

    /* 13. COZINHA TURBO ---------------------------------------------------- */
    initCook() {
        const recipes = [
            { name: 'SOPA', items: ['AGUA', 'LEGUME', 'SAL'] },
            { name: 'PIZZA', items: ['MASSA', 'QUEIJO', 'TOMATE'] },
            { name: 'SUCO', items: ['FRUTA', 'AGUA', 'ACUCAR'] },
            { name: 'OMELETE', items: ['OVO', 'QUEIJO', 'SAL'] },
            { name: 'BOLO', items: ['MASSA', 'OVO', 'ACUCAR'] },
            { name: 'SALADA', items: ['LEGUME', 'TOMATE', 'SAL'] }
        ];
        const orderCount = 3 + Math.floor(this.lv() / 3);
        const orders = [];
        for (let i = 0; i < orderCount; i++) {
            const recipe = this.pick(recipes);
            orders.push({ name: recipe.name, items: recipe.items.slice(), progress: 0 });
        }
        this.s = { orders, current: 0, cursor: 0, done: 0, time: Math.max(28, 55 - this.lv() * 2), message: 'Monte o pedido na ordem certa' };
    }
    updateCook(dt) {
        const s = this.s, order = s.orders[s.current];
        if (!order) return;
        if (this.pressed('ArrowLeft') || this.pressed('KeyA')) s.cursor = (s.cursor + 2) % 3;
        if (this.pressed('ArrowRight') || this.pressed('KeyD')) s.cursor = (s.cursor + 1) % 3;
        if (this.pressed('Space')) {
            if (order.items[order.progress] === ['AGUA', 'LEGUME', 'MASSA'][s.cursor] ||
                order.items[order.progress] === ['SAL', 'QUEIJO', 'TOMATE'][s.cursor] ||
                order.items[order.progress] === ['ACUCAR', 'OVO', 'FRUTA'][s.cursor]) {
                order.progress++; this.e.addScore(60);
                if (order.progress >= order.items.length) { s.done++; s.current++; s.cursor = 0; this.e.addScore(120); s.message = 'Pedido pronto!'; }
            } else { s.message = 'Ingrediente errado!'; this.fail(); return; }
        }
        s.time -= dt;
        if (s.done >= s.orders.length) this.complete(1100);
        else if (s.time <= 0) this.fail();
    }
    renderCook() {
        const s = this.s, order = s.orders[s.current];
        this.frame();
        this.panel('COZINHA TURBO', 'Esquerda/Direita escolhem - A adiciona o ingrediente - siga a receita');
        if (order) {
            this.text(`PEDIDO ${s.current + 1}/${s.orders.length}: ${order.name}`, 320, 82, 22, '#ffe85c', 'center');
            order.items.forEach((item, i) => {
                const x = 145 + i * 175;
                this.c.fillStyle = i < order.progress ? '#214a3c' : '#172033';
                this.c.fillRect(x - 60, 110, 120, 50);
                this.c.strokeStyle = '#3b4b64'; this.c.strokeRect(x - 60, 110, 120, 50);
                this.text(item, x, 142, 16, i < order.progress ? '#7df5c8' : '#c7d4ea', 'center');
            });
        }
        const options = [['AGUA', 'LEGUME', 'MASSA'], ['SAL', 'QUEIJO', 'TOMATE'], ['ACUCAR', 'OVO', 'FRUTA']];
        const names = ['LIQUIDO', 'TEMP', 'EXTRA'];
        names.forEach((group, g) => {
            const x = 160 + g * 170;
            this.c.fillStyle = g === s.cursor ? '#2b4050' : '#162030';
            this.c.fillRect(x - 55, 270, 110, 95);
            this.c.strokeStyle = g === s.cursor ? '#00f0ff' : '#3b4b64'; this.c.strokeRect(x - 55, 270, 110, 95);
            this.text(group, x, 297, 13, '#9fe8ff', 'center');
            options[g].forEach((item, i) => this.text(item, x, 323 + i * 19, 13, '#e7edfa', 'center'));
        });
        this.text(`PRONTOS ${s.done}/${s.orders.length} - TEMPO ${Math.ceil(s.time)}s`, 20, 452, 16, '#ffe85c');
        this.text(s.message, 320, 430, 14, '#9fe8ff', 'center');
    }

    /* 14. SINFONIA DOS CRISTAIS ------------------------------------------- */
    initRhythm() {
        const notes = [];
        const total = 8 + this.lv() * 2;
        const dirs = ['ArrowLeft', 'ArrowDown', 'ArrowUp', 'ArrowRight'];
        for (let i = 0; i < total; i++) notes.push({ beat: 1.2 + i * Math.max(0.48, 0.9 - this.lv() * 0.03), dir: this.pick(dirs), hit: false, missed: false });
        this.s = { notes, dirs, hits: 0, misses: 0, total, time: 0, message: 'Acerte as setas quando a nota chegar na linha' };
    }
    updateRhythm(dt) {
        const s = this.s;
        s.time += dt;
        const keys = { ArrowLeft: 'ArrowLeft', ArrowRight: 'ArrowRight', ArrowUp: 'ArrowUp', ArrowDown: 'ArrowDown' };
        Object.keys(keys).forEach(k => {
            if (!this.pressed(k)) return;
            let best = null, bestDiff = 999;
            s.notes.forEach(n => {
                if (n.hit || n.missed) return;
                const diff = Math.abs(n.beat - s.time);
                if (diff < bestDiff) { bestDiff = diff; best = n; }
            });
            if (best && best.dir === k && bestDiff < 0.24) { best.hit = true; s.hits++; this.e.addScore(80); }
            else { s.misses++; this.e.addScore(-20); }
        });
        s.notes.forEach(n => {
            if (!n.hit && !n.missed && s.time > n.beat + 0.28) { n.missed = true; s.misses++; }
        });
        if (s.misses >= 4) { this.fail(); return; }
        const done = s.notes.every(n => n.hit || n.missed);
        if (done && s.time > s.notes[s.notes.length - 1].beat + 1) {
            if (s.hits >= s.total - 3) this.complete(1200); else this.fail();
        }
    }
    renderRhythm() {
        const s = this.s;
        this.frame();
        this.panel('SINFONIA DOS CRISTAIS', 'Setas acertam as notas - erre no maximo 3 vezes');
        const lane = { ArrowLeft: 170, ArrowDown: 270, ArrowUp: 370, ArrowRight: 470 };
        const icons = { ArrowLeft: '<', ArrowRight: '>', ArrowUp: '^', ArrowDown: 'v' };
        Object.keys(lane).forEach(k => {
            this.c.fillStyle = '#132033'; this.c.fillRect(lane[k] - 45, 95, 90, 330);
            this.text(icons[k], lane[k], 140, 30, '#5e7b9d', 'center');
            this.c.strokeStyle = '#ffe85c'; this.c.lineWidth = 2; this.c.beginPath(); this.c.moveTo(lane[k] - 40, 390); this.c.lineTo(lane[k] + 40, 390); this.c.stroke();
        });
        s.notes.forEach(n => {
            if (n.hit || n.missed) return;
            const y = 390 - (n.beat - s.time) * 190;
            if (y < 80 || y > 430) return;
            this.c.fillStyle = '#54d4ba'; this.c.beginPath(); this.c.arc(lane[n.dir], y, 15, 0, Math.PI * 2); this.c.fill();
            this.text(icons[n.dir], lane[n.dir], y + 7, 18, '#071018', 'center');
        });
        this.text(`ACERTOS ${s.hits}/${s.total} - ERROS ${s.misses}/4`, 20, 452, 16, '#ffe85c');
        this.text(s.message, 320, 58, 14, '#9fe8ff', 'center');
    }

    /* 15. JARDIM LUNAR ----------------------------------------------------- */
    initFarm() {
        const cols = 8, rows = 5, size = 52, x0 = 105, y0 = 92;
        const plots = Array.from({ length: cols * rows }, () => ({ state: 0, growth: 0 }));
        this.s = { cols, rows, size, x0, y0, plots, row: 0, col: 0, harvested: 0, need: 5 + this.lv(), time: Math.max(34, 65 - this.lv() * 2), water: 6 + this.lv(), message: 'Plante, regue e colha' };
    }
    updateFarm(dt) {
        const s = this.s;
        if (this.pressed('ArrowUp') || this.pressed('KeyW')) s.row = (s.row + s.rows - 1) % s.rows;
        if (this.pressed('ArrowDown') || this.pressed('KeyS')) s.row = (s.row + 1) % s.rows;
        if (this.pressed('ArrowLeft') || this.pressed('KeyA')) s.col = (s.col + s.cols - 1) % s.cols;
        if (this.pressed('ArrowRight') || this.pressed('KeyD')) s.col = (s.col + 1) % s.cols;
        const plot = s.plots[s.row * s.cols + s.col];
        if (this.pressed('Space')) {
            if (plot.state === 0) { plot.state = 1; plot.growth = 0; s.message = 'Semente plantada'; }
            else if (plot.state === 1 && s.water > 0) { plot.state = 2; plot.growth = 0; s.water--; s.message = 'Planta regada'; }
            else if (plot.state === 3) { plot.state = 0; plot.growth = 0; s.harvested++; s.water++; this.e.addScore(140); s.message = 'Colheita feita!'; }
        }
        s.plots.forEach(p => {
            if (p.state === 2) { p.growth += dt * (1 + this.lv() * 0.08); if (p.growth > 3.2) p.state = 3; }
        });
        s.time -= dt;
        if (s.harvested >= s.need) this.complete(1100);
        else if (s.time <= 0) this.fail();
    }
    renderFarm() {
        const s = this.s;
        this.frame();
        this.panel('JARDIM LUNAR', 'Setas movem - A planta / rega / colhe - colha tudo antes do tempo');
        for (let r = 0; r < s.rows; r++) for (let c = 0; c < s.cols; c++) {
            const x = s.x0 + c * s.size, y = s.y0 + r * s.size, plot = s.plots[r * s.cols + c];
            this.c.fillStyle = plot.state === 0 ? '#272036' : '#2a2a1d';
            this.c.fillRect(x, y, s.size - 3, s.size - 3);
            if (plot.state === 1) this.text('.', x + s.size / 2, y + s.size / 2 + 8, 26, '#7df5c8', 'center');
            if (plot.state === 2) {
                const pct = Math.min(1, plot.growth / 3.2);
                this.c.fillStyle = '#3f7d54'; this.c.fillRect(x + 10, y + s.size - 12 - pct * 24, s.size - 23, 6 + pct * 24);
            }
            if (plot.state === 3) this.text('*', x + s.size / 2, y + s.size / 2 + 8, 28, '#ffe85c', 'center');
            if (s.row === r && s.col === c) { this.c.strokeStyle = '#00f0ff'; this.c.lineWidth = 3; this.c.strokeRect(x + 2, y + 2, s.size - 6, s.size - 6); }
        }
        this.text(`COLHIDO ${s.harvested}/${s.need} - AGUA ${s.water} - TEMPO ${Math.ceil(s.time)}s`, 20, 452, 16, '#ffe85c');
        this.text(s.message, 320, 73, 14, '#9fe8ff', 'center');
    }

    /* 16. SOCORRO POLAR ---------------------------------------------------- */
    initIce() {
        let total = 2 + Math.ceil(this.lv() / 2);
        const survivors = [];
        let guard = 0;
        while (survivors.length < total && guard++ < 500) {
            const p = { x: 120 + Math.random() * 420, y: 110 + Math.random() * 280, got: false };
            if (!survivors.some(q => Math.hypot(q.x - p.x, q.y - p.y) < 70)) survivors.push(p);
        }
        total = survivors.length;
        const ice = [];
        for (let i = 0; i < 4 + this.lv(); i++) ice.push({ x: 70 + Math.random() * 500, y: 90 + Math.random() * 330, w: 50 + Math.random() * 80, h: 28 + Math.random() * 30 });
        this.s = { x: 320, y: 410, vx: 0, vy: 0, survivors, total, saved: 0, ice, time: Math.max(32, 60 - this.lv() * 2), message: 'Leve os sobreviventes para a base amarela' };
    }
    updateIce(dt) {
        const s = this.s;
        if (this.down('ArrowLeft') || this.down('KeyA')) s.vx -= 180 * dt;
        if (this.down('ArrowRight') || this.down('KeyD')) s.vx += 180 * dt;
        if (this.down('ArrowUp') || this.down('KeyW')) s.vy -= 180 * dt;
        if (this.down('ArrowDown') || this.down('KeyS')) s.vy += 180 * dt;
        s.vx *= 0.985; s.vy *= 0.985;
        s.x = this.clamp(s.x + s.vx * dt, 20, 620); s.y = this.clamp(s.y + s.vy * dt, 80, 425);
        s.survivors.forEach(p => {
            if (!p.got && Math.hypot(p.x - s.x, p.y - s.y) < 22) { p.got = true; this.e.addScore(70); s.message = 'Sobrevivente resgatado'; }
        });
        if (s.survivors.every(p => p.got) && Math.hypot(320 - s.x, 425 - s.y) < 45) {
            s.saved = s.total; this.complete(1000); return;
        }
        s.time -= dt;
        if (s.time <= 0) this.fail();
    }
    renderIce() {
        const s = this.s;
        this.frame();
        this.panel('SOCORRO POLAR', 'Setas deslizam no gelo - recolha todos e volte para a base amarela');
        s.ice.forEach(b => { this.c.fillStyle = '#17344a'; this.c.fillRect(b.x, b.y, b.w, b.h); });
        this.c.fillStyle = '#ffe85c'; this.c.fillRect(285, 410, 70, 34);
        this.text('BASE', 320, 433, 12, '#0a1118', 'center');
        s.survivors.forEach(p => {
            if (p.got) return;
            this.c.fillStyle = '#ff8f5c'; this.c.beginPath(); this.c.arc(p.x, p.y, 10, 0, Math.PI * 2); this.c.fill();
        });
        this.c.fillStyle = '#54d4ba'; this.c.beginPath(); this.c.arc(s.x, s.y, 13, 0, Math.PI * 2); this.c.fill();
        this.text(`RESGATADOS ${s.survivors.filter(p => p.got).length}/${s.total} - TEMPO ${Math.ceil(s.time)}s`, 20, 452, 16, '#ffe85c');
        this.text(s.message, 320, 58, 14, '#9fe8ff', 'center');
    }

    /* 17. ENGENHEIRO DE PONTES -------------------------------------------- */
    initBridge() {
        const slots = 6;
        this.s = { slots, cursor: 0, built: Array(slots).fill(null), budget: 9 + this.lv(), target: 24 + this.lv() * 5, material: 0, strength: 0, message: 'Escolha madeira ou aco e construa uma ponte forte' };
    }
    updateBridge() {
        const s = this.s;
        if (this.pressed('ArrowLeft') || this.pressed('KeyA')) s.cursor = (s.cursor + s.slots - 1) % s.slots;
        if (this.pressed('ArrowRight') || this.pressed('KeyD')) s.cursor = (s.cursor + 1) % s.slots;
        if (this.pressed('ArrowUp') || this.pressed('KeyW') || this.pressed('ArrowDown') || this.pressed('KeyS')) s.material = 1 - s.material;
        if (this.pressed('Space')) {
            const cost = s.material === 0 ? 1 : 3, power = s.material === 0 ? 5 : 13;
            if (s.built[s.cursor]) {
                s.budget += s.built[s.cursor].cost;
                s.strength -= s.built[s.cursor].power;
                s.built[s.cursor] = null; s.message = 'Peca removida';
            } else if (s.budget >= cost) {
                s.built[s.cursor] = { cost, power }; s.budget -= cost; s.strength += power; s.message = 'Peca instalada';
            } else s.message = 'Orcamento insuficiente';
        }
        const all = s.built.every(Boolean);
        if (all && s.strength >= s.target) this.complete(1200);
    }
    renderBridge() {
        const s = this.s;
        this.frame();
        this.panel('ENGENHEIRO DE PONTES', 'Esquerda/Direita escolhem - Cima/Baixo trocam material - A instala/remove');
        this.c.fillStyle = '#122334'; this.c.fillRect(50, 260, 540, 110);
        for (let i = 0; i < s.slots; i++) {
            const x = 70 + i * 86;
            this.c.fillStyle = s.built[i] ? (s.built[i].power > 6 ? '#8fa2b8' : '#9c6b3e') : '#1d2b3d';
            this.c.fillRect(x, 282, 74, 58);
            this.c.strokeStyle = i === s.cursor ? '#00f0ff' : '#3b4b64'; this.c.lineWidth = i === s.cursor ? 3 : 1; this.c.strokeRect(x, 282, 74, 58);
            if (s.built[i]) this.text(String(s.built[i].power), x + 37, 318, 18, '#071018', 'center');
        }
        this.text(`MATERIAL: ${s.material === 0 ? 'MADEIRA (5 / custo 1)' : 'ACO (13 / custo 3)'}`, 320, 185, 18, '#ffe85c', 'center');
        this.text(`FORCA ${s.strength}/${s.target} - ORCAMENTO ${s.budget}`, 320, 410, 18, '#9fe8ff', 'center');
        this.text(s.message, 320, 58, 14, '#9fe8ff', 'center');
        if (s.strength >= s.target) this.text('PONTE APROVADA!', 320, 390, 22, '#7df5c8', 'center');
    }

    /* 18. CACADOR DE SINAIS ----------------------------------------------- */
    initSignal() {
        const total = 2 + Math.floor(this.lv() / 3);
        this.s = { target: 10 + this.rnd(80), current: 50, found: 0, total, attempts: 8 + this.lv(), message: 'Ajuste a frequencia e confirme o sinal' };
    }
    updateSignal() {
        const s = this.s;
        const step = Math.max(1, 6 - Math.floor(this.lv() / 3));
        if (this.pressed('ArrowLeft') || this.pressed('KeyA')) s.current = this.clamp(s.current - step, 0, 100);
        if (this.pressed('ArrowRight') || this.pressed('KeyD')) s.current = this.clamp(s.current + step, 0, 100);
        if (this.pressed('Space')) {
            s.attempts--;
            if (Math.abs(s.current - s.target) <= 2) {
                s.found++; this.e.addScore(180); s.message = 'Sinal encontrado!';
                if (s.found >= s.total) { this.complete(1100); return; }
                s.target = 10 + this.rnd(80); s.attempts = Math.max(4, s.attempts);
            } else if (Math.abs(s.current - s.target) <= 9) s.message = 'Quase! Ajuste fino';
            else s.message = s.current < s.target ? 'Frequencia baixa' : 'Frequencia alta';
        }
        if (s.attempts <= 0) this.fail();
    }
    renderSignal() {
        const s = this.s;
        this.frame();
        this.panel('CACADOR DE SINAIS', 'Esquerda/Direita ajustam - A confirma - encontre todos os sinais');
        this.c.strokeStyle = '#283a55'; this.c.lineWidth = 2;
        this.c.beginPath(); this.c.moveTo(80, 280); this.c.lineTo(560, 280); this.c.stroke();
        for (let i = 0; i <= 10; i++) {
            const x = 80 + i * 48;
            this.c.beginPath(); this.c.moveTo(x, 270); this.c.lineTo(x, 290); this.c.stroke();
            this.text(String(i * 10), x, 307, 11, '#8094b3', 'center');
        }
        const px = 80 + s.current * 4.8;
        this.c.fillStyle = '#ffe85c'; this.c.beginPath(); this.c.arc(px, 280, 10, 0, Math.PI * 2); this.c.fill();
        this.c.strokeStyle = '#54d4ba'; this.c.lineWidth = 3; this.c.beginPath(); this.c.arc(px, 280, 20, 0, Math.PI * 2); this.c.stroke();
        const diff = Math.abs(s.current - s.target);
        const bars = this.clamp(10 - Math.floor(diff / 5), 1, 10);
        this.c.fillStyle = '#7df5c8';
        for (let i = 0; i < bars; i++) this.c.fillRect(175 + i * 29, 350, 20, 20);
        this.text(`SINAL ${s.found}/${s.total} - TENTATIVAS ${s.attempts} - FREQ ${s.current}`, 320, 410, 17, '#9fe8ff', 'center');
        this.text(s.message, 320, 58, 14, '#9fe8ff', 'center');
    }

    /* 19. MINEIRO DE ASTEROIDES ------------------------------------------- */
    initMining() {
        const cols = 12, rows = 8, size = 44, x0 = 56, y0 = 80;
        const rocks = new Set(), gas = new Set();
        let guard = 0;
        const need = 4 + this.lv();
        while (rocks.size < need && guard++ < 400) {
            const v = 1 * cols + 1 + this.rnd(cols - 3) + this.rnd(rows - 2) * cols;
            if (v !== 0) rocks.add(v);
        }
        guard = 0;
        while (gas.size < 2 + Math.floor(this.lv() / 2) && guard++ < 400) {
            const v = this.rnd(cols * rows);
            if (!rocks.has(v) && v !== 0) gas.add(v);
        }
        this.s = { cols, rows, size, x0, y0, rocks, gas, row: 0, col: 0, cargo: 0, capacity: 2 + Math.floor(this.lv() / 3), delivered: 0, need, oxygen: Math.max(24, 50 - this.lv() * 2), message: 'Minere e volte ao elevador para depositar' };
    }
    updateMining(dt) {
        const s = this.s;
        if (this.pressed('ArrowUp') || this.pressed('KeyW')) s.row = (s.row + s.rows - 1) % s.rows;
        if (this.pressed('ArrowDown') || this.pressed('KeyS')) s.row = (s.row + 1) % s.rows;
        if (this.pressed('ArrowLeft') || this.pressed('KeyA')) s.col = (s.col + s.cols - 1) % s.cols;
        if (this.pressed('ArrowRight') || this.pressed('KeyD')) s.col = (s.col + 1) % s.cols;
        const cell = s.row * s.cols + s.col;
        if (s.gas.has(cell)) { this.fail(); return; }
        if (this.pressed('Space') && s.rocks.has(cell)) {
            if (s.cargo < s.capacity) { s.rocks.delete(cell); s.cargo++; this.e.addScore(60); s.message = 'Minério coletado'; }
            else s.message = 'Carga cheia! Volte ao elevador';
        }
        if (cell === 0 && s.cargo > 0) {
            s.delivered += s.cargo; this.e.addScore(s.cargo * 100); s.cargo = 0; s.message = 'Minerio depositado';
        }
        s.oxygen -= dt;
        if (s.delivered >= s.need) this.complete(1200);
        else if (s.oxygen <= 0) this.fail();
    }
    renderMining() {
        const s = this.s;
        this.frame();
        this.panel('MINEIRO DE ASTEROIDES', 'Setas movem - A minera o bloco - deposite no elevador - evite o gas');
        for (let r = 0; r < s.rows; r++) for (let c = 0; c < s.cols; c++) {
            const x = s.x0 + c * s.size, y = s.y0 + r * s.size, cell = r * s.cols + c;
            this.c.fillStyle = '#162132'; this.c.fillRect(x, y, s.size - 2, s.size - 2);
            if (cell === 0) { this.c.fillStyle = '#254a3a'; this.c.fillRect(x + 3, y + 3, s.size - 8, s.size - 8); this.text('E', x + s.size / 2, y + 30, 18, '#7df5c8', 'center'); }
            if (s.rocks.has(cell)) { this.c.fillStyle = '#8b6b48'; this.c.fillRect(x + 6, y + 6, s.size - 14, s.size - 14); }
            if (s.gas.has(cell)) this.text('#', x + s.size / 2, y + 30, 22, '#ff5a6e', 'center');
            if (s.row === r && s.col === c) { this.c.strokeStyle = '#00f0ff'; this.c.lineWidth = 3; this.c.strokeRect(x + 2, y + 2, s.size - 6, s.size - 6); }
        }
        this.text(`DEPOSITADO ${s.delivered}/${s.need} - CARGA ${s.cargo}/${s.capacity} - O2 ${Math.ceil(s.oxygen)}s`, 20, 452, 15, '#ffe85c');
        this.text(s.message, 320, 58, 14, '#9fe8ff', 'center');
    }

    /* 20. ZELADOR DO TEMPO ------------------------------------------------- */
    initTimeloop() {
        let total = 2 + Math.ceil(this.lv() / 2);
        const clocks = [];
        let guard = 0;
        while (clocks.length < total && guard++ < 500) {
            const p = { x: 70 + Math.random() * 500, y: 100 + Math.random() * 300, got: false };
            if (!clocks.some(q => Math.hypot(q.x - p.x, q.y - p.y) < 55)) clocks.push(p);
        }
        total = clocks.length;
        this.s = { x: 320, y: 410, clocks, total, got: 0, trail: [], ghost: null, loop: Math.max(2.2, 4.2 - this.lv() * 0.15), timer: 0, active: false, message: 'Colete os relogios e alcance a saida' };
    }
    updateTimeloop(dt) {
        const s = this.s;
        if (this.down('ArrowLeft') || this.down('KeyA')) s.x -= 165 * dt;
        if (this.down('ArrowRight') || this.down('KeyD')) s.x += 165 * dt;
        if (this.down('ArrowUp') || this.down('KeyW')) s.y -= 165 * dt;
        if (this.down('ArrowDown') || this.down('KeyS')) s.y += 165 * dt;
        s.x = this.clamp(s.x, 20, 620); s.y = this.clamp(s.y, 80, 425);
        s.timer += dt;
        s.trail.push({ x: s.x, y: s.y, t: s.timer });
        s.trail = s.trail.filter(p => s.timer - p.t < s.loop);
        if (!s.active && s.timer >= s.loop) { s.active = true; s.ghost = { i: 0 }; s.message = 'Seu eu do passado apareceu!'; }
        if (s.active && s.ghost && s.trail.length) {
            s.ghost.i = Math.min(s.trail.length - 1, s.ghost.i + dt * 30);
            const g = s.trail[Math.floor(s.ghost.i)];
            if (g && Math.hypot(g.x - s.x, g.y - s.y) < 18) { this.fail(); return; }
        }
        s.clocks.forEach(p => {
            if (!p.got && Math.hypot(p.x - s.x, p.y - s.y) < 22) { p.got = true; s.got++; this.e.addScore(120); }
        });
        if (s.got >= s.total && Math.hypot(320 - s.x, 425 - s.y) < 35) this.complete(1100);
    }
    renderTimeloop() {
        const s = this.s;
        this.frame();
        this.panel('ZELADOR DO TEMPO', 'Setas movem - colete os relogios e va para a saida - evite seu eu do passado');
        this.c.fillStyle = '#ffe85c'; this.c.fillRect(285, 415, 70, 30);
        this.text('SAIDA', 320, 436, 11, '#0a1118', 'center');
        s.clocks.forEach(p => {
            if (p.got) return;
            this.c.strokeStyle = '#54d4ba'; this.c.lineWidth = 2; this.c.beginPath(); this.c.arc(p.x, p.y, 13, 0, Math.PI * 2); this.c.stroke();
            this.c.beginPath(); this.c.moveTo(p.x, p.y); this.c.lineTo(p.x, p.y - 8); this.c.moveTo(p.x, p.y); this.c.lineTo(p.x + 6, p.y + 2); this.c.stroke();
        });
        if (s.active && s.trail.length) {
            const g = s.trail[Math.floor(s.ghost.i)] || s.trail[0];
            this.c.fillStyle = 'rgba(255,100,130,.6)'; this.c.beginPath(); this.c.arc(g.x, g.y, 13, 0, Math.PI * 2); this.c.fill();
        }
        this.c.fillStyle = '#54d4ba'; this.c.beginPath(); this.c.arc(s.x, s.y, 12, 0, Math.PI * 2); this.c.fill();
        this.text(`RELOGIOS ${s.got}/${s.total} - LOOP ${s.loop.toFixed(1)}s`, 20, 452, 16, '#ffe85c');
        this.text(s.message, 320, 58, 14, '#9fe8ff', 'center');
    }

    /* 21. CONTRABANDISTA --------------------------------------------------- */
    initSmuggle() {
        const cols = 16, rows = 9, size = 39, x0 = 8, y0 = 60;
        const scanners = [];
        for (let i = 0; i < 3 + Math.floor(this.lv() / 2); i++) {
            scanners.push({ x: 100 + Math.random() * 460, y: 100 + Math.random() * 300, dir: this.pick([0, 1, 2, 3]), timer: Math.random() * 2 });
        }
        this.s = { cols, rows, size, x0, y0, x: 30, y: 240, scanners, cargo: false, delivered: 0, total: 2 + Math.ceil(this.lv() / 3), time: Math.max(30, 55 - this.lv() * 2), message: 'Pegue a carga e cruze a fronteira' };
    }
    updateSmuggle(dt) {
        const s = this.s;
        if (this.down('ArrowLeft') || this.down('KeyA')) s.x -= 155 * dt;
        if (this.down('ArrowRight') || this.down('KeyD')) s.x += 155 * dt;
        if (this.down('ArrowUp') || this.down('KeyW')) s.y -= 155 * dt;
        if (this.down('ArrowDown') || this.down('KeyS')) s.y += 155 * dt;
        s.x = this.clamp(s.x, 20, 620); s.y = this.clamp(s.y, 80, 425);
        for (const sc of s.scanners) {
            sc.timer += dt;
            if (sc.timer > 2.4) { sc.timer = 0; sc.dir = this.pick([0, 1, 2, 3]); }
            const dirs = [[1, 0], [0, 1], [-1, 0], [0, -1]], d = dirs[sc.dir];
            for (let r = 20; r <= 130; r += 14) {
                const px = sc.x + d[0] * r, py = sc.y + d[1] * r;
                if (Math.hypot(px - s.x, py - s.y) < 15) { this.fail(); return; }
            }
        }
        if (!s.cargo && Math.hypot(60 - s.x, 100 - s.y) < 28) { s.cargo = true; s.message = 'Carga adquirida! Va para a direita'; this.e.addScore(40); }
        if (s.cargo && s.x > 600 && s.y > 180 && s.y < 320) {
            s.cargo = false; s.delivered++; s.x = 30; s.y = 240; this.e.addScore(160);
            s.message = s.delivered >= s.total ? 'Todas as entregas feitas!' : 'Nova carga disponivel';
        }
        s.time -= dt;
        if (s.delivered >= s.total) { this.complete(1100); return; }
        if (s.time <= 0) this.fail();
    }
    renderSmuggle() {
        const s = this.s;
        this.frame();
        this.panel('CONTRABANDISTA', 'Setas movem - pegue a carga amarela e atravesse a fronteira sem ser visto');
        this.c.fillStyle = '#1c2d3b'; this.c.fillRect(0, 250, 640, 160);
        this.c.strokeStyle = '#4f6c8b'; this.c.setLineDash([8, 8]); this.c.beginPath(); this.c.moveTo(0, 250); this.c.lineTo(640, 250); this.c.stroke(); this.c.setLineDash([]);
        this.c.fillStyle = '#254a3a'; this.c.fillRect(590, 180, 40, 140);
        this.text('SAIDA', 610, 205, 12, '#7df5c8', 'center');
        s.scanners.forEach(sc => {
            const dirs = [[1, 0], [0, 1], [-1, 0], [0, -1]], d = dirs[sc.dir];
            this.c.strokeStyle = 'rgba(255,90,110,.45)'; this.c.lineWidth = 8;
            this.c.beginPath(); this.c.moveTo(sc.x, sc.y); this.c.lineTo(sc.x + d[0] * 130, sc.y + d[1] * 130); this.c.stroke();
            this.c.fillStyle = '#ff5a6e'; this.c.beginPath(); this.c.arc(sc.x, sc.y, 9, 0, Math.PI * 2); this.c.fill();
        });
        if (!s.cargo) { this.c.fillStyle = '#ffe85c'; this.c.fillRect(48, 88, 24, 24); }
        this.c.fillStyle = s.cargo ? '#ffe85c' : '#54d4ba'; this.c.beginPath(); this.c.arc(s.x, s.y, 12, 0, Math.PI * 2); this.c.fill();
        if (s.cargo) this.text('$', s.x, s.y - 16, 14, '#ffe85c', 'center');
        this.text(`ENTREGAS ${s.delivered}/${s.total} - TEMPO ${Math.ceil(s.time)}s`, 20, 452, 16, '#ffe85c');
        this.text(s.message, 320, 58, 14, '#9fe8ff', 'center');
    }

    /* 22. BIOLUMINESCENCIA ------------------------------------------------ */
    initLight() {
        const cols = 13, rows = 8, size = 45, x0 = 20, y0 = 78;
        let total = 3 + Math.floor(this.lv() / 2);
        const orbs = [];
        let guard = 0;
        while (orbs.length < total && guard++ < 300) {
            const p = { c: 1 + this.rnd(cols - 2), r: 1 + this.rnd(rows - 2), got: false };
            if (!orbs.some(q => q.c === p.c && q.r === p.r)) orbs.push(p);
        }
        total = orbs.length;
        this.s = { cols, rows, size, x0, y0, orbs, total, got: 0, col: 1, row: 1, light: 3, message: 'Use pulsos de luz para revelar o caminho e achar os orbes' };
    }
    updateLight() {
        const s = this.s;
        if (this.pressed('ArrowUp') || this.pressed('KeyW')) s.row = (s.row + s.rows - 1) % s.rows;
        if (this.pressed('ArrowDown') || this.pressed('KeyS')) s.row = (s.row + 1) % s.rows;
        if (this.pressed('ArrowLeft') || this.pressed('KeyA')) s.col = (s.col + s.cols - 1) % s.cols;
        if (this.pressed('ArrowRight') || this.pressed('KeyD')) s.col = (s.col + 1) % s.cols;
        if (this.pressed('Space') && s.light > 0) { s.light--; s.message = 'Pulso de luz!'; this.e.addScore(10); }
        s.orbs.forEach(o => {
            if (!o.got && o.c === s.col && o.r === s.row) { o.got = true; s.got++; s.light++; this.e.addScore(150); s.message = 'Orbe coletado!'; }
        });
        if (s.got >= s.total) this.complete(1200);
    }
    renderLight() {
        const s = this.s;
        this.frame();
        this.panel('BIOLUMINESCENCIA', 'Setas movem - A emite pulso de luz - colete todos os orbes no escuro');
        const radius = 70 + s.light * 18;
        const cx = s.x0 + s.col * s.size + s.size / 2, cy = s.y0 + s.row * s.size + s.size / 2;
        this.c.save();
        this.c.fillStyle = '#04070d'; this.c.fillRect(0, 50, 640, 400);
        s.orbs.forEach(o => {
            if (o.got) return;
            const x = s.x0 + o.c * s.size + s.size / 2, y = s.y0 + o.r * s.size + s.size / 2;
            if (Math.hypot(x - cx, y - cy) < radius) { this.c.fillStyle = '#54d4ba'; this.c.beginPath(); this.c.arc(x, y, 8, 0, Math.PI * 2); this.c.fill(); }
        });
        const grad = this.c.createRadialGradient(cx, cy, 10, cx, cy, radius);
        grad.addColorStop(0, 'rgba(255,255,200,.18)'); grad.addColorStop(1, 'rgba(0,0,0,0)');
        this.c.fillStyle = grad; this.c.beginPath(); this.c.arc(cx, cy, radius, 0, Math.PI * 2); this.c.fill();
        this.c.fillStyle = '#ffe85c'; this.c.beginPath(); this.c.arc(cx, cy, 10, 0, Math.PI * 2); this.c.fill();
        this.c.restore();
        this.text(`ORBES ${s.got}/${s.total} - PULSOS ${s.light}`, 20, 452, 16, '#ffe85c');
        this.text(s.message, 320, 58, 14, '#9fe8ff', 'center');
    }

    /* 23. RESGATE AEREO ---------------------------------------------------- */
    initHeli() {
        let total = 2 + Math.ceil(this.lv() / 2);
        const people = [];
        let guard = 0;
        while (people.length < total && guard++ < 500) {
            const p = { x: 70 + Math.random() * 500, y: 360 + Math.random() * 45, got: false };
            if (!people.some(q => Math.abs(q.x - p.x) < 60)) people.push(p);
        }
        total = people.length;
        this.s = { x: 320, y: 110, rope: 30, vy: 0, people, total, saved: 0, wind: 0, time: Math.max(28, 55 - this.lv() * 2), message: 'Desca o cesto sobre os sobreviventes' };
    }
    updateHeli(dt) {
        const s = this.s;
        if (this.down('ArrowLeft') || this.down('KeyA')) s.x -= 145 * dt;
        if (this.down('ArrowRight') || this.down('KeyD')) s.x += 145 * dt;
        if (this.down('ArrowUp') || this.down('KeyW')) s.y = Math.max(75, s.y - 90 * dt);
        if (this.down('ArrowDown') || this.down('KeyS')) s.y = Math.min(190, s.y + 90 * dt);
        s.wind += dt;
        s.x += Math.sin(s.wind * 1.2) * (8 + this.lv() * 2) * dt;
        s.x = this.clamp(s.x, 50, 590);
        if (this.down('Space') || this.down('KeyX')) s.rope = Math.min(285, s.rope + 160 * dt);
        else s.rope = Math.max(30, s.rope - 130 * dt);
        const basketY = s.y + s.rope;
        s.people.forEach(p => {
            if (!p.got && Math.abs(p.x - s.x) < 24 && Math.abs(p.y - basketY) < 24) {
                p.got = true; s.saved++; s.rope = 30; this.e.addScore(120); s.message = 'Sobrevivente embarcado!';
            }
        });
        s.time -= dt;
        if (s.saved >= s.total) this.complete(1200);
        else if (s.time <= 0) this.fail();
    }
    renderHeli() {
        const s = this.s;
        this.frame();
        this.panel('RESGATE AEREO', 'Setas pilotam - Segure A para descer o cesto - resgate todos');
        this.c.fillStyle = '#1b2c36'; this.c.fillRect(0, 400, 640, 50);
        s.people.forEach(p => {
            if (p.got) return;
            this.c.fillStyle = '#ff8f5c'; this.c.beginPath(); this.c.arc(p.x, p.y, 9, 0, Math.PI * 2); this.c.fill();
        });
        this.c.strokeStyle = '#c7d4ea'; this.c.lineWidth = 2;
        this.c.beginPath(); this.c.moveTo(s.x, s.y + 12); this.c.lineTo(s.x, s.y + s.rope); this.c.stroke();
        this.c.fillStyle = '#ffe85c'; this.c.fillRect(s.x - 18, s.y + s.rope, 36, 14);
        this.c.fillStyle = '#2b4a62'; this.c.fillRect(s.x - 34, s.y - 12, 68, 24);
        this.c.fillStyle = '#8fa2b8'; this.c.fillRect(s.x - 24, s.y - 20, 48, 8);
        this.c.fillStyle = '#54d4ba'; this.c.beginPath(); this.c.arc(s.x + 20, s.y, 7, 0, Math.PI * 2); this.c.fill();
        this.text(`RESGATADOS ${s.saved}/${s.total} - TEMPO ${Math.ceil(s.time)}s`, 20, 452, 16, '#ffe85c');
        this.text(s.message, 320, 58, 14, '#9fe8ff', 'center');
    }

    /* 24. PROGRAMADOR DE ROBO --------------------------------------------- */
    initProgrammer() {
        const cols = 10, rows = 7, size = 52, x0 = 60, y0 = 82;
        const walls = new Set();
        for (let i = 0; i < 7 + this.lv(); i++) {
            const v = 1 + this.rnd(cols * rows - 2);
            if (v !== 0 && v !== cols * rows - 1) walls.add(v);
        }
        for (let c = 0; c < cols; c++) walls.delete(c);
        for (let r = 0; r < rows; r++) walls.delete(r * cols + (cols - 1));
        this.s = { cols, rows, size, x0, y0, walls, row: 0, col: 0, goal: { r: rows - 1, c: cols - 1 }, commands: [], max: 18 + Math.ceil(this.lv() / 2), running: false, step: 0, timer: 0, message: 'Monte a sequencia e execute com Enter' };
    }
    updateProgrammer(dt) {
        const s = this.s;
        if (s.running) {
            s.timer -= dt;
            if (s.timer <= 0) {
                const cmd = s.commands[s.step];
                if (!cmd) { s.running = false; s.step = 0; }
                else {
                    const dirs = { up: [-1, 0], down: [1, 0], left: [0, -1], right: [0, 1] }, d = dirs[cmd];
                    const nr = s.row + d[0], nc = s.col + d[1];
                    if (nr < 0 || nr >= s.rows || nc < 0 || nc >= s.cols || s.walls.has(nr * s.cols + nc)) { this.fail(); return; }
                    s.row = nr; s.col = nc; s.step++;
                    if (s.row === s.goal.r && s.col === s.goal.c) { s.running = false; this.complete(1200); return; }
                    s.timer = 0.28;
                }
            }
            return;
        }
        if (this.pressed('ArrowUp') || this.pressed('KeyW')) this.programmerAdd('up');
        if (this.pressed('ArrowDown') || this.pressed('KeyS')) this.programmerAdd('down');
        if (this.pressed('ArrowLeft') || this.pressed('KeyA')) this.programmerAdd('left');
        if (this.pressed('ArrowRight') || this.pressed('KeyD')) this.programmerAdd('right');
        if (this.pressed('Backspace') && s.commands.length) { s.commands.pop(); s.message = 'Comando removido'; }
        if (this.pressed('Enter') && s.commands.length) {
            s.running = true; s.step = 0; s.timer = 0.3; s.row = 0; s.col = 0; s.message = 'Executando...';
        }
    }
    programmerAdd(cmd) {
        const s = this.s;
        if (s.commands.length >= s.max) { s.message = 'Memoria cheia'; return; }
        s.commands.push(cmd); s.message = `Comando ${cmd} adicionado`;
    }
    renderProgrammer() {
        const s = this.s;
        this.frame();
        this.panel('PROGRAMADOR DE ROBO', 'Setas gravam comandos - Enter executa - Backspace apaga - chegue ao alvo');
        for (let r = 0; r < s.rows; r++) for (let c = 0; c < s.cols; c++) {
            const x = s.x0 + c * s.size, y = s.y0 + r * s.size, cell = r * s.cols + c;
            this.c.fillStyle = s.walls.has(cell) ? '#4a2d4f' : '#152235';
            this.c.fillRect(x, y, s.size - 2, s.size - 2);
            if (r === s.goal.r && c === s.goal.c) this.text('GOAL', x + s.size / 2, y + 31, 12, '#ffe85c', 'center');
        }
        this.c.fillStyle = '#54d4ba'; this.c.beginPath();
        this.c.arc(s.x0 + s.col * s.size + s.size / 2, s.y0 + s.row * s.size + s.size / 2, 13, 0, Math.PI * 2); this.c.fill();
        this.text(`MEMORIA ${s.commands.length}/${s.max}`, 20, 452, 16, '#ffe85c');
        this.text(s.commands.join(' > ') || 'SEM COMANDOS', 320, 452, 13, '#9fe8ff', 'center');
        this.text(s.message, 320, 58, 14, '#9fe8ff', 'center');
    }

    /* 25. PILOTO DE TREM --------------------------------------------------- */
    initTrain() {
        const stations = [];
        const total = 2 + Math.ceil(this.lv() / 3);
        for (let i = 0; i < total; i++) stations.push({ x: 170 + i * (430 / (total - 1)), lane: this.rnd(3), got: false });
        this.s = { x: 30, lane: 1, stations, total, delivered: 0, speed: 95 + this.lv() * 8, message: 'Troque de trilho e pare nas estacoes certas' };
    }
    updateTrain(dt) {
        const s = this.s;
        if (this.pressed('ArrowUp') || this.pressed('KeyW')) s.lane = Math.max(0, s.lane - 1);
        if (this.pressed('ArrowDown') || this.pressed('KeyS')) s.lane = Math.min(2, s.lane + 1);
        if (this.down('Space')) s.speed = 0;
        else s.speed = Math.min(180, s.speed + 55 * dt);
        s.x += s.speed * dt;
        if (s.x > 680) { this.fail(); return; }
        s.stations.forEach(st => {
            if (!st.got && Math.abs(st.x - s.x) < 24 && st.lane === s.lane) {
                st.got = true; s.delivered++; s.speed = 0; this.e.addScore(180); s.message = 'Passageiros entregues!';
            }
        });
        if (s.delivered >= s.total) this.complete(1200);
    }
    renderTrain() {
        const s = this.s;
        this.frame();
        this.panel('PILOTO DE TREM', 'Cima/Baixo trocam de trilho - A freia - pare nas estacoes');
        for (let i = 0; i < 3; i++) {
            const y = 150 + i * 80;
            this.c.strokeStyle = '#40536f'; this.c.lineWidth = 5; this.c.beginPath(); this.c.moveTo(0, y); this.c.lineTo(640, y); this.c.stroke();
        }
        s.stations.forEach(st => {
            if (st.got) return;
            this.c.strokeStyle = '#ffe85c'; this.c.lineWidth = 4;
            this.c.beginPath(); this.c.arc(st.x, 150 + st.lane * 80, 22, 0, Math.PI * 2); this.c.stroke();
            this.text('S', st.x, 150 + st.lane * 80 + 6, 16, '#ffe85c', 'center');
        });
        this.c.fillStyle = '#54d4ba'; this.c.fillRect(s.x - 30, 150 + s.lane * 80 - 12, 60, 24);
        this.c.fillStyle = '#071018'; this.c.fillRect(s.x + 12, 150 + s.lane * 80 - 8, 12, 12);
        this.text(`ENTREGUES ${s.delivered}/${s.total} - VELOCIDADE ${Math.round(s.speed)}`, 20, 452, 16, '#ffe85c');
        this.text(s.message, 320, 58, 14, '#9fe8ff', 'center');
    }

    /* 26. DETETIVE PIXEL --------------------------------------------------- */
    initDetective() {
        const suspects = [
            { nome: 'RATO', cor: 'vermelho', item: 'chave' },
            { nome: 'CORVO', cor: 'azul', item: 'relogio' },
            { nome: 'RAPOSA', cor: 'verde', item: 'lanterna' },
            { nome: 'LOBO', cor: 'amarelo', item: 'livro' }
        ];
        const culprit = this.rnd(4);
        const colors = ['vermelho', 'azul', 'verde', 'amarelo'], items = ['chave', 'relogio', 'lanterna', 'livro'];
        const clues = [{ x: 90, y: 120, got: false, text: `Cor: ${colors[culprit]}` }, { x: 320, y: 120, got: false, text: `Item: ${items[culprit]}` }, { x: 550, y: 120, got: false, text: `Local: sala ${1 + culprit}` }];
        this.s = { x: 320, y: 380, clues, suspects, culprit, found: 0, accuse: false, message: 'Investigue as pistas e acuse o culpado' };
    }
    updateDetective(dt) {
        const s = this.s;
        if (!s.accuse) {
            if (this.down('ArrowLeft') || this.down('KeyA')) s.x -= 170 * dt;
            if (this.down('ArrowRight') || this.down('KeyD')) s.x += 170 * dt;
            if (this.down('ArrowUp') || this.down('KeyW')) s.y -= 170 * dt;
            if (this.down('ArrowDown') || this.down('KeyS')) s.y += 170 * dt;
            s.x = this.clamp(s.x, 20, 620); s.y = this.clamp(s.y, 80, 420);
            s.clues.forEach(cl => {
                if (!cl.got && Math.hypot(cl.x - s.x, cl.y - s.y) < 24) { cl.got = true; s.found++; this.e.addScore(80); s.message = 'Pista encontrada!'; }
            });
            if (s.found >= s.clues.length) { s.accuse = true; s.message = 'Pressione 1-4 para acusar'; }
        } else {
            for (let i = 1; i <= 4; i++) {
                if (this.pressed(`Digit${i}`)) {
                    if (i - 1 === s.culprit) { this.complete(1500); return; }
                    this.fail(); return;
                }
            }
        }
    }
    renderDetective() {
        const s = this.s;
        this.frame();
        this.panel('DETETIVE PIXEL', 'Setas investigam - colete 3 pistas - depois pressione 1-4 para acusar');
        s.clues.forEach(cl => {
            if (cl.got) return;
            this.c.fillStyle = '#ffe85c'; this.c.fillRect(cl.x - 12, cl.y - 12, 24, 24);
            this.text('?', cl.x, cl.y + 7, 18, '#071018', 'center');
        });
        if (!s.accuse) {
            this.c.fillStyle = '#54d4ba'; this.c.beginPath(); this.c.arc(s.x, s.y - 8, 10, 0, Math.PI * 2); this.c.fill();
            this.c.fillRect(s.x - 7, s.y + 3, 14, 18);
        }
        this.text(`PISTAS ${s.found}/${s.clues.length}`, 20, 452, 16, '#ffe85c');
        s.clues.filter(cl => cl.got).forEach((cl, i) => this.text(cl.text, 70 + i * 180, 200, 14, '#9fe8ff'));
        s.suspects.forEach((sp, i) => {
            const x = 90 + i * 145;
            this.c.fillStyle = s.accuse ? '#22354b' : '#162030';
            this.c.fillRect(x - 55, 300, 110, 90);
            this.c.strokeStyle = '#3b4b64'; this.c.strokeRect(x - 55, 300, 110, 90);
            this.text(`${i + 1}. ${sp.nome}`, x, 325, 15, '#ffe85c', 'center');
            this.text(sp.cor, x, 350, 12, '#c7d4ea', 'center');
            this.text(sp.item, x, 370, 12, '#c7d4ea', 'center');
        });
        this.text(s.message, 320, 58, 14, '#9fe8ff', 'center');
    }

    /* 27. SOBREVIVENTE DO DESERTO ----------------------------------------- */
    initDesert() {
        const oases = [{ x: 160, y: 150 }, { x: 470, y: 300 }];
        const crates = [];
        let total = 3 + Math.floor(this.lv() / 2);
        let guard = 0;
        while (crates.length < total && guard++ < 500) {
            const p = { x: 80 + Math.random() * 480, y: 110 + Math.random() * 300, got: false };
            if (!crates.some(q => Math.hypot(q.x - p.x, q.y - p.y) < 60)) crates.push(p);
        }
        total = crates.length;
        this.s = { x: 320, y: 400, oases, crates, total, got: 0, water: 100, heat: 0, time: Math.max(35, 65 - this.lv() * 2), message: 'Recolha suprimentos e va para a saida' };
    }
    updateDesert(dt) {
        const s = this.s;
        if (this.down('ArrowLeft') || this.down('KeyA')) s.x -= 140 * dt;
        if (this.down('ArrowRight') || this.down('KeyD')) s.x += 140 * dt;
        if (this.down('ArrowUp') || this.down('KeyW')) s.y -= 140 * dt;
        if (this.down('ArrowDown') || this.down('KeyS')) s.y += 140 * dt;
        s.x = this.clamp(s.x, 20, 620); s.y = this.clamp(s.y, 80, 425);
        s.heat = Math.min(100, s.heat + (6 + this.lv() * 0.5) * dt);
        s.water -= (3 + this.lv() * 0.3) * dt;
        s.oases.forEach(o => {
            if (Math.hypot(o.x - s.x, o.y - s.y) < 34) { s.water = Math.min(100, s.water + 55 * dt); s.heat = Math.max(0, s.heat - 90 * dt); }
        });
        s.crates.forEach(cr => {
            if (!cr.got && Math.hypot(cr.x - s.x, cr.y - s.y) < 22) { cr.got = true; s.got++; s.water = Math.min(100, s.water + 8); this.e.addScore(120); s.message = 'Suprimento encontrado!'; }
        });
        s.time -= dt;
        if (s.got >= s.total && s.x > 585 && s.y < 160) this.complete(1200);
        else if (s.water <= 0 || s.heat >= 100 || s.time <= 0) this.fail();
    }
    renderDesert() {
        const s = this.s;
        this.frame();
        this.panel('SOBREVIVENTE DO DESERTO', 'Setas movem - beba nos oases - colete tudo e alcance a saida');
        this.c.fillStyle = '#2c2214'; this.c.fillRect(0, 50, 640, 400);
        s.oases.forEach(o => {
            this.c.fillStyle = '#1c6b64'; this.c.beginPath(); this.c.ellipse(o.x, o.y, 40, 24, 0, 0, Math.PI * 2); this.c.fill();
            this.text('AGUA', o.x, o.y + 5, 11, '#b9ffe0', 'center');
        });
        s.crates.forEach(cr => {
            if (cr.got) return;
            this.c.fillStyle = '#c89b5a'; this.c.fillRect(cr.x - 10, cr.y - 10, 20, 20);
        });
        this.c.fillStyle = '#7df5c8'; this.c.fillRect(590, 70, 40, 70);
        this.text('SAIDA', 610, 90, 11, '#071018', 'center');
        this.c.fillStyle = '#54d4ba'; this.c.beginPath(); this.c.arc(s.x, s.y - 8, 10, 0, Math.PI * 2); this.c.fill();
        this.c.fillRect(s.x - 7, s.y + 3, 14, 18);
        this.text(`SUPRIMENTOS ${s.got}/${s.total} - AGUA ${Math.ceil(s.water)}% - CALOR ${Math.ceil(s.heat)}%`, 20, 452, 15, '#ffe85c');
        this.text(s.message, 320, 58, 14, '#9fe8ff', 'center');
    }

    /* 28. FOTOGRAFO SELVAGEM ----------------------------------------------- */
    initPhoto() {
        const total = 3 + Math.floor(this.lv() / 2);
        const animals = [];
        for (let i = 0; i < 5 + this.lv(); i++) {
            animals.push({ x: 80 + Math.random() * 480, y: 100 + Math.random() * 290, dx: this.pick([-1, 1]), dy: this.pick([-1, 1]), photographed: false });
        }
        this.s = { x: 320, y: 240, animals, total, photos: 0, film: 6 + this.lv(), message: 'Enquadre os animais e pressione A para fotografar' };
    }
    updatePhoto(dt) {
        const s = this.s;
        if (this.down('ArrowLeft') || this.down('KeyA')) s.x -= 140 * dt;
        if (this.down('ArrowRight') || this.down('KeyD')) s.x += 140 * dt;
        if (this.down('ArrowUp') || this.down('KeyW')) s.y -= 140 * dt;
        if (this.down('ArrowDown') || this.down('KeyS')) s.y += 140 * dt;
        s.x = this.clamp(s.x, 80, 560); s.y = this.clamp(s.y, 110, 380);
        s.animals.forEach(a => {
            a.x += a.dx * (24 + this.lv() * 3) * dt; a.y += a.dy * (18 + this.lv() * 2) * dt;
            if (a.x < 50 || a.x > 590) a.dx *= -1;
            if (a.y < 80 || a.y > 420) a.dy *= -1;
            a.x = this.clamp(a.x, 50, 590); a.y = this.clamp(a.y, 80, 420);
        });
        if (this.pressed('Space')) {
            if (s.film <= 0) { s.message = 'Filme acabou!'; return; }
            s.film--; let found = 0;
            s.animals.forEach(a => {
                if (!a.photographed && Math.abs(a.x - s.x) < 70 && Math.abs(a.y - s.y) < 55) { a.photographed = true; found++; }
            });
            if (found) { s.photos += found; this.e.addScore(found * 180); s.message = `${found} foto(s) registrada(s)!`; }
            else s.message = 'Nenhum animal no enquadramento';
            if (s.photos >= s.total) { this.complete(1300); return; }
            if (s.film <= 0) this.fail();
        }
    }
    renderPhoto() {
        const s = this.s;
        this.frame();
        this.panel('FOTOGRAFO SELVAGEM', 'Setas movem a camera - A fotografa - registre todos os animais');
        this.c.strokeStyle = '#8fa2b8'; this.c.lineWidth = 2; this.c.strokeRect(60, 80, 520, 340);
        s.animals.forEach(a => {
            this.c.fillStyle = a.photographed ? '#4c8b72' : '#ff8f5c';
            this.c.beginPath(); this.c.arc(a.x, a.y, 10, 0, Math.PI * 2); this.c.fill();
        });
        this.c.strokeStyle = '#ffe85c'; this.c.lineWidth = 3; this.c.strokeRect(s.x - 70, s.y - 55, 140, 110);
        this.text(`FOTOS ${s.photos}/${s.total} - FILME ${s.film}`, 20, 452, 16, '#ffe85c');
        this.text(s.message, 320, 58, 14, '#9fe8ff', 'center');
    }

    /* 29. MECANICO ORBITAL ------------------------------------------------- */
    initRepair() {
        const total = 3 + Math.floor(this.lv() / 2), modules = [];
        for (let i = 0; i < total; i++) modules.push({ hits: 0, done: false, pos: 0, dir: this.pick([-1, 1]), active: false });
        this.s = { modules, current: 0, time: Math.max(35, 65 - this.lv() * 2), message: 'Pare o marcador na area verde para reparar cada modulo' };
    }
    updateRepair(dt) {
        const s = this.s;
        if (this.pressed('ArrowLeft') || this.pressed('KeyA')) s.current = (s.current + s.modules.length - 1) % s.modules.length;
        if (this.pressed('ArrowRight') || this.pressed('KeyD')) s.current = (s.current + 1) % s.modules.length;
        const mod = s.modules[s.current];
        if (this.pressed('Space')) {
            if (!mod.active) { mod.active = true; mod.pos = 0; mod.dir = 1; s.message = 'Reparo iniciado'; }
            else {
                if (mod.pos > 0.4 && mod.pos < 0.6) { mod.hits++; this.e.addScore(100); s.message = 'Conexao firme!'; if (mod.hits >= 3) { mod.done = true; mod.active = false; } }
                else { mod.active = false; mod.hits = 0; s.message = 'Falhou! Recomece o modulo'; }
            }
        }
        s.modules.forEach(m => {
            if (!m.active) return;
            m.pos += m.dir * (0.7 + this.lv() * 0.08) * dt;
            if (m.pos > 1) { m.pos = 1; m.dir = -1; }
            if (m.pos < 0) { m.pos = 0; m.dir = 1; }
        });
        s.time -= dt;
        if (s.modules.every(m => m.done)) this.complete(1300);
        else if (s.time <= 0) this.fail();
    }
    renderRepair() {
        const s = this.s;
        this.frame();
        this.panel('MECANICO ORBITAL', 'Esquerda/Direita escolhem o modulo - A inicia e para o marcador no verde');
        s.modules.forEach((m, i) => {
            const x = 90 + (i % 4) * 140, y = 130 + Math.floor(i / 4) * 100;
            this.c.fillStyle = m.done ? '#214a3c' : '#162030';
            this.c.fillRect(x - 52, y, 104, 84);
            this.c.strokeStyle = i === s.current ? '#00f0ff' : '#3b4b64'; this.c.lineWidth = i === s.current ? 3 : 1; this.c.strokeRect(x - 52, y, 104, 84);
            this.text(`MOD ${i + 1}`, x, y + 24, 13, '#c7d4ea', 'center');
            this.text(`${m.hits}/3`, x, y + 46, 18, m.done ? '#7df5c8' : '#ffe85c', 'center');
            this.c.fillStyle = '#1b2a3d'; this.c.fillRect(x - 42, y + 62, 84, 10);
            this.c.fillStyle = '#3f7d54'; this.c.fillRect(x - 8, y + 62, 16, 10);
            if (m.active) { this.c.fillStyle = '#ffe85c'; this.c.fillRect(x - 42 + m.pos * 84, y + 60, 3, 14); }
        });
        this.text(`TEMPO ${Math.ceil(s.time)}s`, 20, 452, 16, '#ffe85c');
        this.text(s.message, 320, 58, 14, '#9fe8ff', 'center');
    }

    /* 30. MESTRE DOS VENTOS ------------------------------------------------ */
    initGlider() {
        const total = 4 + Math.floor(this.lv() / 2);
        const rings = [];
        for (let i = 0; i < total; i++) rings.push({ w: 600 + i * (150 - this.lv() * 3), y: 90 + Math.random() * 300, got: false });
        this.s = { x: 140, y: 240, vy: 0, scroll: 0, rings, total, got: 0, storms: [], stormTimer: 1.5, distance: 1400 + this.lv() * 130, message: 'Colete os aneis e planar ate o fim' };
    }
    updateGlider(dt) {
        const s = this.s;
        if (this.down('ArrowUp') || this.down('KeyW')) s.vy -= 260 * dt;
        if (this.down('ArrowDown') || this.down('KeyS')) s.vy += 260 * dt;
        s.vy += 38 * dt;
        s.vy *= 0.985;
        s.y += s.vy * dt;
        s.scroll += (95 + this.lv() * 6) * dt;
        s.y = this.clamp(s.y, 80, 420);
        if (s.y <= 80 || s.y >= 420) s.vy = 0;
        s.rings.forEach(r => {
            if (r.got) return;
            const x = r.w - s.scroll;
            if (Math.abs(x - s.x) < 22 && Math.abs(r.y - s.y) < 24) { r.got = true; s.got++; this.e.addScore(140); s.message = 'Anel coletado!'; }
        });
        s.stormTimer -= dt;
        if (s.stormTimer <= 0) { s.storms.push({ w: s.scroll + 720, y: 90 + Math.random() * 280, r: 26 + this.rnd(15) }); s.stormTimer = Math.max(1, 2.4 - this.lv() * 0.08); }
        for (const st of s.storms) {
            st.w -= (15 + this.lv() * 2) * dt;
            if (Math.abs(st.w - s.scroll - s.x) < st.r && Math.abs(st.y - s.y) < st.r) { this.fail(); return; }
        }
        s.storms = s.storms.filter(st => st.w - s.scroll > -80);
        if (s.scroll >= s.distance) {
            if (s.got >= s.total - 1) this.complete(1500); else this.fail();
        }
    }
    renderGlider() {
        const s = this.s;
        this.frame();
        this.panel('MESTRE DOS VENTOS', 'Cima/Baixo controlam o planeio - colete os aneis e evite as tempestades');
        for (let i = 0; i < 6; i++) {
            const y = 100 + i * 55 + Math.sin(this.t + i) * 8;
            this.c.strokeStyle = 'rgba(90,140,180,.18)'; this.c.beginPath(); this.c.moveTo(0, y); this.c.lineTo(640, y + 18); this.c.stroke();
        }
        s.rings.forEach(r => {
            if (r.got) return;
            const x = r.w - s.scroll;
            if (x < -30 || x > 670) return;
            this.c.strokeStyle = '#ffe85c'; this.c.lineWidth = 4; this.c.beginPath(); this.c.arc(x, r.y, 18, 0, Math.PI * 2); this.c.stroke();
        });
        s.storms.forEach(st => {
            const x = st.w - s.scroll;
            if (x < -40 || x > 680) return;
            this.c.fillStyle = 'rgba(120,130,160,.55)'; this.c.beginPath(); this.c.arc(x, st.y, st.r, 0, Math.PI * 2); this.c.fill();
        });
        this.c.fillStyle = '#54d4ba'; this.c.beginPath();
        this.c.moveTo(s.x + 18, s.y); this.c.lineTo(s.x - 12, s.y - 9); this.c.lineTo(s.x - 6, s.y); this.c.lineTo(s.x - 12, s.y + 9); this.c.closePath(); this.c.fill();
        this.text(`ANEIS ${s.got}/${s.total} - DISTANCIA ${Math.min(100, Math.floor(s.scroll / s.distance * 100))}%`, 20, 452, 16, '#ffe85c');
        this.text(s.message, 320, 58, 14, '#9fe8ff', 'center');
    }
}

window.RetroCampaignGames = RetroCampaignGames;
