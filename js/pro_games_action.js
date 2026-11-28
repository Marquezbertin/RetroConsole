/* ==========================================================================
   RETRO PRO ARCADE — jogos de ação: Sinuca, Corrida, Bomberman
   ========================================================================== */

/* -------------------------------- SINUCA -------------------------------- */
RetroProGames.prototype.initPool = function () {
    const cfg = this.cfg;
    const count = Math.min(15, 2 + this.engine.level);
    const palette = ['#ff1744', '#ff9100', '#ffee00', '#00e676', '#00b0ff',
        '#7c4dff', '#ff4081', '#00bcd4', '#cddc39', '#ff5252',
        '#69f0ae', '#40c4ff', '#e040fb', '#ffd740', '#8bc34a'];
    const balls = [];
    let index = 0;
    for (let row = 0; row < 5 && index < count; row++) {
        for (let col = 0; col <= row && index < count; col++) {
            balls.push({
                x: 430 + row * 15,
                y: 240 + (col - row / 2) * 16,
                vx: 0, vy: 0, r: 7,
                color: palette[index % palette.length],
                num: index + 1,
                pocketed: false
            });
            index++;
        }
    }
    this.state = {
        level: this.engine.level,
        time: cfg.time,
        balls: balls,
        cue: { x: 160, y: 240, vx: 0, vy: 0, r: 7 },
        angle: 0,
        power: 42,
        charging: false,
        shots: cfg.shots,
        need: count,
        potted: 0,
        status: 'play',
        objective: `Encaiste ${count} bolas em ${cfg.shots} tacadas`,
        hud: ''
    };
};

RetroProGames.prototype.updatePool = function (dt) {
    const s = this.state;
    const c = s.cue;
    const pockets = [[75, 82], [320, 76], [565, 82], [75, 398], [320, 404], [565, 398]];

    if (this.keyDown('ArrowLeft') || this.keyDown('KeyA')) s.angle -= 2.4 * dt;
    if (this.keyDown('ArrowRight') || this.keyDown('KeyD')) s.angle += 2.4 * dt;
    if (this.keyDown('ArrowUp') || this.keyDown('KeyW')) s.power = Math.min(100, s.power + 55 * dt);
    if (this.keyDown('ArrowDown') || this.keyDown('KeyS')) s.power = Math.max(8, s.power - 55 * dt);

    const shootKey = this.keyDown('Space') || this.keyDown('KeyX') ||
        !!(this.engine.padButtons && this.engine.padButtons.a);
    if (shootKey && !s.charging) {
        s.charging = true;
        s.charge = 0;
    }
    if (s.charging && shootKey) s.charge = Math.min(1, (s.charge || 0) + dt * 1.4);
    if (s.charging && !shootKey) {
        s.charging = false;
        const power = 90 + (s.charge || 0) * 320;
        c.vx = Math.cos(s.angle) * power;
        c.vy = Math.sin(s.angle) * power;
        s.shots--;
        this.gfx.spark(c.x, c.y, '#ffffff', 8, 70);
    }

    const all = [c].concat(s.balls.filter(b => !b.pocketed));
    all.forEach(b => {
        const speed = Math.hypot(b.vx, b.vy);
        if (speed < 4) { b.vx = 0; b.vy = 0; return; }
        b.x += b.vx * dt;
        b.y += b.vy * dt;
        const friction = Math.pow(0.38, dt);
        b.vx *= friction;
        b.vy *= friction;
        if (b.x < 80) { b.x = 80; b.vx = Math.abs(b.vx) * 0.82; }
        if (b.x > 560) { b.x = 560; b.vx = -Math.abs(b.vx) * 0.82; }
        if (b.y < 88) { b.y = 88; b.vy = Math.abs(b.vy) * 0.82; }
        if (b.y > 392) { b.y = 392; b.vy = -Math.abs(b.vy) * 0.82; }
        for (const p of pockets) {
            if (Math.hypot(b.x - p[0], b.y - p[1]) < 14) {
                b.pocketed = true;
                b.vx = 0; b.vy = 0;
                this.gfx.spark(p[0], p[1], b.color || '#ffffff', 16, 110);
                if (b !== c) s.potted++;
                break;
            }
        }
    });

    for (let i = 0; i < all.length; i++) {
        for (let j = i + 1; j < all.length; j++) {
            const a = all[i], b = all[j];
            if (a.pocketed || b.pocketed) continue;
            const dx = b.x - a.x, dy = b.y - a.y;
            const d = Math.hypot(dx, dy) || 0.001;
            if (d >= a.r + b.r) continue;
            const nx = dx / d, ny = dy / d;
            const rel = (a.vx - b.vx) * nx + (a.vy - b.vy) * ny;
            if (rel > 0) {
                a.vx -= rel * nx; a.vy -= rel * ny;
                b.vx += rel * nx; b.vy += rel * ny;
            }
            const overlap = (a.r + b.r - d) / 2 + 0.2;
            a.x -= nx * overlap; a.y -= ny * overlap;
            b.x += nx * overlap; b.y += ny * overlap;
        }
    }

    if (c.pocketed) {
        c.pocketed = false; c.x = 160; c.y = 240; c.vx = 0; c.vy = 0;
        s.shots--;
        s.hud = 'FOUL! BOLA DO TACO ENCAIXADA';
    }

    const moving = all.some(b => !b.pocketed && (Math.abs(b.vx) > 4 || Math.abs(b.vy) > 4));
    if (!moving && !s.charging) {
        if (s.potted >= s.need) this.completeObjective(600 + s.shots * 80);
        else if (s.shots <= 0) this.failObjective('FALTARAM TACADAS');
    }
};

RetroProGames.prototype.renderPool = function () {
    const c = this.ctx;
    const s = this.state;
    this.gfx.background('#0b1626', '#050a12');
    const wood = c.createLinearGradient(50, 70, 590, 410);
    wood.addColorStop(0, '#6d3b1c');
    wood.addColorStop(0.5, '#3d1f0e');
    wood.addColorStop(1, '#7a4320');
    this.gfx.roundRect(56, 64, 528, 352, 22, wood, '#c98a4b');
    const felt = c.createRadialGradient(320, 240, 40, 320, 240, 330);
    felt.addColorStop(0, '#0e8f5d');
    felt.addColorStop(1, '#064b33');
    this.gfx.roundRect(72, 80, 496, 320, 12, felt, 'rgba(255,255,255,0.25)');
    c.strokeStyle = 'rgba(255,255,255,0.18)';
    c.lineWidth = 1.5;
    c.beginPath(); c.moveTo(300, 84); c.lineTo(300, 396); c.stroke();
    c.beginPath(); c.arc(300, 240, 46, 0, Math.PI * 2); c.stroke();
    [[75, 82], [320, 76], [565, 82], [75, 398], [320, 404], [565, 398]].forEach(p => {
        c.fillStyle = '#02060a';
        c.beginPath(); c.arc(p[0], p[1], 13, 0, Math.PI * 2); c.fill();
        c.strokeStyle = 'rgba(255,255,255,0.3)'; c.lineWidth = 2; c.stroke();
    });
    const drawBall = b => {
        if (b.pocketed) return;
        c.save();
        c.shadowColor = 'rgba(0,0,0,0.6)'; c.shadowBlur = 8; c.shadowOffsetY = 4;
        const g = c.createRadialGradient(b.x - 3, b.y - 4, 1, b.x, b.y, b.r);
        g.addColorStop(0, '#ffffff'); g.addColorStop(0.25, b.color || '#f5f5f5'); g.addColorStop(1, '#101018');
        c.fillStyle = g;
        c.beginPath(); c.arc(b.x, b.y, b.r, 0, Math.PI * 2); c.fill();
        c.restore();
        if (b.num) this.gfx.text(String(b.num), b.x, b.y + 3, 8, '#ffffff', 'center');
    };
    s.balls.forEach(drawBall);
    drawBall(s.cue);
    if (!s.charging) {
        const len = 46 + s.power * 0.5;
        c.save();
        c.strokeStyle = 'rgba(255,255,255,0.85)';
        c.lineWidth = 2;
        c.setLineDash([6, 5]);
        c.beginPath();
        c.moveTo(s.cue.x, s.cue.y);
        c.lineTo(s.cue.x + Math.cos(s.angle) * len, s.cue.y + Math.sin(s.angle) * len);
        c.stroke();
        c.restore();
    }
    this.gfx.panel(430, 100, 128, 64, 'TACADA', '#ffee00');
    this.gfx.text(`RESTAM ${Math.max(0, s.shots)}`, 494, 136, 13, '#ffffff', 'center');
    this.gfx.text(`BOLAS ${s.potted}/${s.need}`, 494, 154, 11, '#00e676', 'center');
    this.gfx.bar(440, 428, 200, 10, s.charging ? (s.charge || 0) : s.power / 100, '#ff9100', 'FORÇA');
    this.gfx.text('← → mira   ↑ ↓ força   ESPAço carga e solta', 320, 460, 11, '#9fb3c8', 'center');
};

/* -------------------------------- CORRIDA ------------------------------- */
RetroProGames.prototype.initRacing = function () {
    const cfg = this.cfg;
    this.state = {
        level: this.engine.level,
        time: cfg.time + 70,
        x: 0,
        speed: 120,
        distance: 0,
        laps: Math.min(5, cfg.target),
        lapLength: 4200,
        curve: 0,
        traffic: [],
        spawnTimer: 0.8,
        status: 'play',
        objective: `Complete ${Math.min(5, cfg.target)} voltas`,
        hud: ''
    };
};

RetroProGames.prototype.updateRacing = function (dt) {
    const s = this.state;
    const cfg = this.cfg;
    if (this.keyDown('ArrowUp') || this.keyDown('KeyW')) s.speed = Math.min(300 + cfg.speed * 70, s.speed + 150 * dt);
    else s.speed = Math.max(110, s.speed - 45 * dt);
    if (this.keyDown('ArrowDown') || this.keyDown('KeyS')) s.speed = Math.max(70, s.speed - 220 * dt);
    if (this.keyDown('ArrowLeft') || this.keyDown('KeyA')) s.x -= 2.6 * dt;
    if (this.keyDown('ArrowRight') || this.keyDown('KeyD')) s.x += 2.6 * dt;
    s.x = Math.max(-1.15, Math.min(1.15, s.x));
    s.distance += s.speed * dt;
    s.curve = Math.sin(s.distance / 900) * 0.35;

    s.spawnTimer -= dt;
    if (s.spawnTimer <= 0) {
        s.spawnTimer = Math.max(0.45, 1.65 - cfg.speed * 0.18) * (0.8 + Math.random() * 0.5);
        s.traffic.push({ z: 0, lane: (Math.random() * 5 - 2), speed: 60 + Math.random() * 90, color: ['#ff5252', '#ffee00', '#7c4dff', '#00e676'][Math.floor(Math.random() * 4)] });
    }
    for (let i = s.traffic.length - 1; i >= 0; i--) {
        const t = s.traffic[i];
        t.z = Math.max(0, t.z + (s.speed - t.speed) * dt * 0.006);
        if (t.z > 1.15) s.traffic.splice(i, 1);
        else if (t.z > 0.36 && t.z < 0.5 && Math.abs(t.lane * 0.42 - s.x) < 0.18) {
            s.speed = Math.max(80, s.speed * 0.72);
            this.gfx.shake = 8;
            this.gfx.spark(320 + s.x * 130, 360, '#ff9100', 14, 110);
            s.traffic.splice(i, 1);
            this.engine.loseLife();
            this.engine.invulnerability = 1.1;
        }
    }

    const lapNow = Math.floor(s.distance / s.lapLength) + 1;
    if (lapNow > s.laps) this.completeObjective(700 + Math.ceil(s.time) * 12);
    if (s.time <= 0) this.failObjective('TEMPO ESGOTADO');
};

RetroProGames.prototype.renderRacing = function () {
    const c = this.ctx;
    const s = this.state;
    const night = s.level % 3 === 0;
    this.gfx.background(night ? '#080c22' : '#1b3a6b', night ? '#11142c' : '#7fb7d9');
    c.fillStyle = night ? '#1a1b38' : '#2f7d4f';
    c.beginPath();
    c.moveTo(0, 250);
    for (let x = 0; x <= 640; x += 40) c.lineTo(x, 215 + Math.sin(x / 70 + s.distance / 800) * 32);
    c.lineTo(640, 300); c.lineTo(0, 300); c.fill();
    const sunY = 175;
    c.fillStyle = night ? '#dfe6ff' : '#ffee00';
    c.beginPath(); c.arc(500, sunY, 28, 0, Math.PI * 2); c.fill();
    const horizon = 205;
    const off = s.curve * 120 + s.x * 40;
    c.fillStyle = '#3b4250';
    c.beginPath();
    c.moveTo(320 + off - 26, horizon); c.lineTo(320 + off + 26, horizon);
    c.lineTo(640, 480); c.lineTo(0, 480); c.closePath(); c.fill();
    c.fillStyle = '#262b36';
    c.beginPath();
    c.moveTo(320 + off - 20, horizon); c.lineTo(320 + off + 20, horizon);
    c.lineTo(600, 480); c.lineTo(40, 480); c.closePath(); c.fill();
    const phase = (s.distance / 95) % 1;
    for (let i = 0; i < 14; i++) {
        const z = ((i / 14) + phase) % 1;
        const y = horizon + Math.pow(z, 2) * (480 - horizon);
        const half = 20 + z * 210;
        const cx = 320 + off * z;
        c.strokeStyle = i % 2 === 0 ? '#ffffff' : '#ff5252';
        c.lineWidth = 1 + z * 4;
        if (((i + Math.floor(s.distance / 95)) % 2) === 0) {
            c.beginPath(); c.moveTo(cx, y); c.lineTo(cx, y + 2 + z * 12); c.stroke();
        }
        c.strokeStyle = 'rgba(255,255,255,0.55)';
        c.lineWidth = 2;
        c.beginPath(); c.moveTo(cx - half, y); c.lineTo(cx - half + 3, y); c.stroke();
        c.beginPath(); c.moveTo(cx + half, y); c.lineTo(cx + half - 3, y); c.stroke();
    }
    s.traffic.slice().sort((a, b) => a.z - b.z).forEach(t => {
        const y = horizon + Math.pow(Math.max(0, t.z), 2) * (480 - horizon);
        const w = 12 + t.z * 70;
        const cx = 320 + off * t.z + t.lane * 0.42 * (30 + t.z * 210);
        c.fillStyle = 'rgba(0,0,0,0.35)';
        c.fillRect(cx - w / 2, y + 2, w, w * 0.5);
        c.fillStyle = t.color;
        this.gfx.roundRect(cx - w / 2, y - w * 0.55, w, w * 0.6, 4, t.color, '#0b1020');
        c.fillStyle = '#101827';
        c.fillRect(cx - w * 0.35, y - w * 0.3, w * 0.7, w * 0.16);
    });
    const px = 320 + s.x * 145;
    c.fillStyle = 'rgba(0,0,0,0.45)';
    c.beginPath(); c.ellipse(px, 440, 46, 11, 0, 0, Math.PI * 2); c.fill();
    const car = c.createLinearGradient(px - 40, 0, px + 40, 0);
    car.addColorStop(0, '#00b0ff'); car.addColorStop(0.5, '#00e5ff'); car.addColorStop(1, '#006064');
    this.gfx.roundRect(px - 38, 390, 76, 52, 10, car, '#e6f7ff');
    this.gfx.roundRect(px - 26, 404, 52, 20, 6, 'rgba(10,30,55,0.85)', '#7fd7ff');
    c.fillStyle = '#ffee00';
    c.fillRect(px - 32, 438, 12, 6); c.fillRect(px + 20, 438, 12, 6);
    this.gfx.panel(400, 100, 196, 74, 'VELOCIDADE', '#00e5ff');
    this.gfx.glowText(`${Math.round(s.speed * 0.7)}`, 498, 142, 26, '#00e5ff', 'center');
    this.gfx.text('KM/H', 498, 162, 10, '#9fb3c8', 'center');
    this.gfx.bar(16, 428, 180, 10, (s.distance % s.lapLength) / s.lapLength, '#ff9100', `VOLTA ${Math.min(s.laps, Math.floor(s.distance / s.lapLength) + 1)}/${s.laps}`);
    this.gfx.text('↑ acelera  ↓ freia  ← → direção', 320, 462, 11, '#9fb3c8', 'center');
};

/* ------------------------------ BOMBERMAN ------------------------------- */
RetroProGames.prototype.initBomberman = function () {
    const cfg = this.cfg;
    const W = 13, H = 11;
    const grid = [];
    for (let y = 0; y < H; y++) {
        const row = [];
        for (let x = 0; x < W; x++) {
            row.push(x === 0 || y === 0 || x === W - 1 || y === H - 1 ? 1 :
                (x < 3 && y < 3 ? 0 : (Math.random() < 0.55 ? 2 : 0)));
        }
        grid.push(row);
    }
    /* Garante que a saída sempre poderá ser alcancada: escolhe um bloco
       destrutivel vizinho a uma celula vazia conectada ao ponto inicial. */
    const seen = new Set(['1,1']);
    const queue = [[1, 1]];
    while (queue.length) {
        const cell = queue.shift();
        [[1, 0], [-1, 0], [0, 1], [0, -1]].forEach(d => {
            const nx = cell[0] + d[0], ny = cell[1] + d[1], key = nx + ',' + ny;
            if (nx > 0 && ny > 0 && nx < W - 1 && ny < H - 1 &&
                grid[ny][nx] === 0 && !seen.has(key)) {
                seen.add(key);
                queue.push([nx, ny]);
            }
        });
    }
    const candidates = [];
    for (let y = 1; y < H - 1; y++) for (let x = 1; x < W - 1; x++) {
        if (grid[y][x] !== 2 || x + y < 8) continue;
        const next = [[1, 0], [-1, 0], [0, 1], [0, -1]];
        if (next.some(d => seen.has((x + d[0]) + ',' + (y + d[1])))) candidates.push([x, y]);
    }
    let exit;
    if (candidates.length) {
        exit = candidates[Math.floor(Math.random() * candidates.length)];
    } else {
        /* Fallback determinístico: cria um bloco com vizinho vazio garantido. */
        const ex = 6, ey = 6;
        grid[ey][ex] = 2;
        grid[ey][ex - 1] = 0;
        exit = [ex, ey];
    }
    const enemies = [];
    for (let i = 0; i < cfg.enemies; i++) {
        enemies.push({ x: W - 2 - (i % 3), y: H - 2 - Math.floor(i / 3), cx: 0, cy: 0, timer: 0.5, alive: true });
    }
    this.state = {
        level: this.engine.level,
        time: cfg.time,
        grid: grid, W: W, H: H,
        exit: { x: exit[0], y: exit[1], revealed: false },
        player: { x: 1, y: 1, moving: 0, fx: 1, fy: 1, alive: true },
        enemies: enemies,
        bombs: [],
        flames: [],
        moveCooldown: 0,
        status: 'play',
        objective: 'Destrua blocos, ache a saída e escape',
        hud: ''
    };
};

RetroProGames.prototype.bomberExplode = function (bx, by) {
    const s = this.state;
    const range = 1 + Math.floor(s.level / 5);
    const dirs = [[0, 0], [1, 0], [-1, 0], [0, 1], [0, -1]];
    for (const d of dirs) {
        for (let step = 0; step <= range; step++) {
            const x = bx + d[0] * step, y = by + d[1] * step;
            if (x < 0 || y < 0 || x >= s.W || y >= s.H) break;
            const cell = s.grid[y][x];
            if (cell === 1) break;
            s.flames.push({ x: x, y: y, timer: 0.45 });
            this.gfx.spark(60 + x * 40 + 20, 54 + y * 40 + 20, '#ff9100', 5, 80);
            if (cell === 2) {
                s.grid[y][x] = 0;
                if (s.exit.x === x && s.exit.y === y) s.exit.revealed = true;
                break;
            }
        }
    }
    const chain = s.bombs.filter(b => b.x === bx && b.y === by && b.timer > 0);
    chain.forEach(b => { b.timer = 0.001; });
};

RetroProGames.prototype.updateBomberman = function (dt) {
    const s = this.state;
    const p = s.player;
    s.moveCooldown = Math.max(0, s.moveCooldown - dt);
    p.moving = Math.max(0, p.moving - dt);

    if (s.moveCooldown <= 0 && p.alive) {
        let dx = 0, dy = 0;
        if (this.keyDown('ArrowLeft') || this.keyDown('KeyA')) dx = -1;
        else if (this.keyDown('ArrowRight') || this.keyDown('KeyD')) dx = 1;
        else if (this.keyDown('ArrowUp') || this.keyDown('KeyW')) dy = -1;
        else if (this.keyDown('ArrowDown') || this.keyDown('KeyS')) dy = 1;
        if (dx || dy) {
            const nx = p.x + dx, ny = p.y + dy;
            const blocking = s.grid[ny] && s.grid[ny][nx] !== undefined
                ? s.grid[ny][nx] === 1 || s.grid[ny][nx] === 2
                : true;
            const bomb = s.bombs.find(b => b.x === nx && b.y === ny);
            if (!blocking && !bomb) {
                p.x = nx; p.y = ny;
                p.fx = dx; p.fy = dy;
                p.moving = 0.13;
                s.moveCooldown = 0.14;
            }
        }
    }

    const placeKey = this.keyPress('Space') || this.keyPress('KeyX') ||
        !!(this.engine.padButtons && this.engine.padButtons.a && !this.engine.prevPadButtons.a);
    if (placeKey && p.alive && !s.bombs.some(b => b.x === p.x && b.y === p.y)) {
        s.bombs.push({ x: p.x, y: p.y, timer: Math.max(0.75, 2.3 - s.level * 0.07) });
    }

    s.bombs.forEach(b => { b.timer -= dt; });
    for (let i = s.bombs.length - 1; i >= 0; i--) {
        if (s.bombs[i].timer <= 0) {
            const b = s.bombs[i];
            s.bombs.splice(i, 1);
            this.bomberExplode(b.x, b.y);
        }
    }
    for (let i = s.flames.length - 1; i >= 0; i--) {
        s.flames[i].timer -= dt;
        if (s.flames[i].timer <= 0) s.flames.splice(i, 1);
    }

    const burning = (x, y) => s.flames.some(f => f.x === x && f.y === y);
    if (p.alive && burning(p.x, p.y)) {
        p.alive = false;
        this.gfx.shake = 12;
        if (this.engine.loseLife()) this.initBomberman();
        return;
    }
    s.enemies.forEach(en => {
        if (!en.alive) return;
        en.timer -= dt;
        if (en.timer <= 0) {
            en.timer = 0.28 + Math.random() * 0.5;
            const opts = [[1, 0], [-1, 0], [0, 1], [0, -1]].filter(d => {
                const x = en.x + d[0], y = en.y + d[1];
                return s.grid[y] && s.grid[y][x] === 0 && !s.bombs.some(b => b.x === x && b.y === y);
            });
            if (opts.length) {
                const d = opts[Math.floor(Math.random() * opts.length)];
                en.x += d[0]; en.y += d[1];
            }
        }
        if (burning(en.x, en.y)) {
            en.alive = false;
            this.gfx.spark(60 + en.x * 40 + 20, 54 + en.y * 40 + 20, '#ff1744', 18, 120);
        } else if (p.alive && en.x === p.x && en.y === p.y) {
            p.alive = false;
            if (this.engine.loseLife()) this.initBomberman();
        }
    });

    if (s.exit.revealed && p.x === s.exit.x && p.y === s.exit.y) {
        this.completeObjective(650 + Math.ceil(s.time) * 8);
    }
    if (s.time <= 0) this.failObjective('TEMPO ESGOTADO');
};

RetroProGames.prototype.renderBomberman = function () {
    const c = this.ctx;
    const s = this.state;
    this.gfx.background('#10142c', '#050713');
    for (let y = 0; y < s.H; y++) {
        for (let x = 0; x < s.W; x++) {
            const px = 60 + x * 40, py = 54 + y * 40;
            c.fillStyle = (x + y) % 2 === 0 ? '#1b2440' : '#161e36';
            c.fillRect(px, py, 40, 40);
            c.strokeStyle = 'rgba(255,255,255,0.05)';
            c.strokeRect(px, py, 40, 40);
            const cell = s.grid[y][x];
            if (cell === 1) {
                this.gfx.roundRect(px + 1, py + 1, 38, 38, 4, '#394b6d', '#7d9ac4');
                c.fillStyle = 'rgba(255,255,255,0.12)';
                c.fillRect(px + 4, py + 4, 30, 5);
            } else if (cell === 2) {
                this.gfx.roundRect(px + 2, py + 2, 36, 36, 5, '#8a4f22', '#d98b45');
                c.strokeStyle = 'rgba(0,0,0,0.35)';
                c.lineWidth = 2;
                c.beginPath(); c.moveTo(px + 8, py + 8); c.lineTo(px + 32, py + 32); c.stroke();
                c.beginPath(); c.moveTo(px + 32, py + 8); c.lineTo(px + 8, py + 32); c.stroke();
            }
        }
    }
    if (s.exit.revealed) {
        this.gfx.glowText('S', 60 + s.exit.x * 40 + 20, 54 + s.exit.y * 40 + 28, 20, '#00e676', 'center');
    }
    s.flames.forEach(f => {
        const px = 60 + f.x * 40, py = 54 + f.y * 40;
        const g = c.createRadialGradient(px + 20, py + 20, 2, px + 20, py + 20, 24);
        g.addColorStop(0, '#ffffff'); g.addColorStop(0.4, '#ffee00'); g.addColorStop(1, 'rgba(255,61,0,0.2)');
        c.fillStyle = g;
        c.fillRect(px + 2, py + 2, 36, 36);
    });
    s.bombs.forEach(b => {
        const px = 60 + b.x * 40 + 20, py = 54 + b.y * 40 + 22;
        const pulse = 1 + Math.sin(b.timer * 18) * 0.12;
        c.fillStyle = '#10131c';
        c.beginPath(); c.arc(px, py, 13 * pulse, 0, Math.PI * 2); c.fill();
        c.strokeStyle = '#ffee00'; c.lineWidth = 2; c.stroke();
        c.strokeStyle = '#ff9100';
        c.beginPath(); c.moveTo(px + 4, py - 11); c.lineTo(px + 10, py - 18); c.stroke();
        this.gfx.glowText('*', px + 11, py - 17, 12, '#ff5252', 'center');
    });
    s.enemies.forEach(en => {
        if (!en.alive) return;
        const px = 60 + en.x * 40 + 20, py = 54 + en.y * 40 + 22;
        c.fillStyle = 'rgba(0,0,0,0.4)';
        c.beginPath(); c.ellipse(px, py + 12, 13, 5, 0, 0, Math.PI * 2); c.fill();
        this.gfx.roundRect(px - 12, py - 12, 24, 24, 8, '#ff1744', '#ff8a80');
        c.fillStyle = '#ffffff';
        c.fillRect(px - 7, py - 4, 4, 4); c.fillRect(px + 3, py - 4, 4, 4);
    });
    if (s.player.alive) {
        const px = 60 + s.player.x * 40 + 20, py = 54 + s.player.y * 40 + 22;
        c.fillStyle = 'rgba(0,0,0,0.4)';
        c.beginPath(); c.ellipse(px, py + 12, 13, 5, 0, 0, Math.PI * 2); c.fill();
        const body = c.createLinearGradient(px - 12, py - 12, px + 12, py + 12);
        body.addColorStop(0, '#00e5ff'); body.addColorStop(1, '#006064');
        this.gfx.roundRect(px - 12, py - 12, 24, 24, 8, body, '#b2f8ff');
        c.fillStyle = '#0b1020';
        c.fillRect(px - 7, py - 4, 4, 4); c.fillRect(px + 3, py - 4, 4, 4);
        this.gfx.text('P', px, py + 4, 9, '#ffffff', 'center');
    }
    this.gfx.text('SETAS movem   ESPAÇO bomba   ache a saída S', 320, 465, 11, '#9fb3c8', 'center');
};
