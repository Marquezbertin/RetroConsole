/* ==========================================================================
   RETRO MODERN GAMES ENGINE (MODERN PRO)
   Mecânicas profissionais contemporâneas: Bullet-Time, Física Gravitacional,
   Raycasting de Furtividade, Roguelite Orbital e Cyber Hacking Lógico.
   ========================================================================== */

class RetroModernGames {
    constructor(engine) {
        this.engine = engine;
        this.ctx = engine.ctx;
        this.mode = null;
        this.state = {};
        this.particles = [];
        this.screenshake = 0;
    }

    init(mode) {
        this.mode = mode;
        this.particles = [];
        this.screenshake = 0;

        switch (mode) {
            case 'modern_chrono': this.initChrono(); break;
            case 'modern_quantum': this.initQuantum(); break;
            case 'modern_hack': this.initHack(); break;
            case 'modern_stealth': this.initStealth(); break;
            case 'modern_gravity': this.initGravity(); break;
            default: this.initChrono(); break;
        }
    }

    addScreenShake(intensity = 6) {
        this.screenshake = Math.max(this.screenshake, intensity);
    }

    addParticle(x, y, vx, vy, color, size = 3, life = 0.5, decay = 1) {
        this.particles.push({ x, y, vx, vy, color, size, life, maxLife: life, decay });
    }

    createExplosion(x, y, color = '#00f0ff', count = 16, speed = 120) {
        for (let i = 0; i < count; i++) {
            const angle = Math.random() * Math.PI * 2;
            const spd = (Math.random() * 0.8 + 0.2) * speed;
            this.addParticle(
                x, y,
                Math.cos(angle) * spd,
                Math.sin(angle) * spd,
                color,
                Math.random() * 3 + 2,
                Math.random() * 0.4 + 0.3
            );
        }
    }

    /* --------------------------------------------------------------------------
       1. CHRONO BLADE: ZERO PROTOCOL (AÇÃO TÁTICA / BULLET-TIME)
       -------------------------------------------------------------------------- */
    initChrono() {
        this.state = {
            player: {
                x: 100, y: 240, vx: 0, vy: 0,
                speed: 220,
                dashTimer: 0,
                dashCooldown: 0,
                slashing: 0,
                facing: 1,
                combo: 0,
                comboTimer: 0
            },
            timeScale: 0.1,
            targetTimeScale: 0.1,
            enemies: [],
            bullets: [],
            wave: 1,
            spawnTimer: 1.0,
            roomTimer: 0,
            defeatedInWave: 0,
            requiredToClear: 8
        };
        this.spawnChronoEnemyWave();
    }

    spawnChronoEnemyWave() {
        const types = ['drone', 'shooter', 'blade'];
        const count = 4 + this.state.wave * 2;
        for (let i = 0; i < count; i++) {
            const type = types[Math.floor(Math.random() * types.length)];
            this.state.enemies.push({
                x: 450 + Math.random() * 140,
                y: 80 + Math.random() * 320,
                type: type,
                hp: type === 'blade' ? 2 : 1,
                maxHp: type === 'blade' ? 2 : 1,
                aimTimer: Math.random() * 1.5 + 0.5,
                laserTarget: null,
                speed: type === 'blade' ? 120 : 60,
                stateTimer: 0
            });
        }
    }

    updateChrono(dt) {
        const s = this.state;
        const p = s.player;
        const keys = this.engine.keys;

        // Verifica se o jogador está emitindo input de movimento ou ação
        let isMoving = false;
        let mx = 0, my = 0;
        if (keys['ArrowLeft'] || keys['KeyA']) { mx -= 1; isMoving = true; }
        if (keys['ArrowRight'] || keys['KeyD']) { mx += 1; isMoving = true; }
        if (keys['ArrowUp'] || keys['KeyW']) { my -= 1; isMoving = true; }
        if (keys['ArrowDown'] || keys['KeyS']) { my += 1; isMoving = true; }
        if (keys['Space'] || keys['KeyZ'] || keys['KeyX']) { isMoving = true; }

        // Normalização de movimento
        if (mx !== 0 && my !== 0) {
            mx *= 0.7071;
            my *= 0.7071;
        }
        if (mx !== 0) p.facing = mx > 0 ? 1 : -1;

        // O tempo só acelera quando o jogador se move ou ataca
        s.targetTimeScale = isMoving ? 1.0 : 0.08;
        s.timeScale += (s.targetTimeScale - s.timeScale) * Math.min(1, dt * 10);
        const gameDt = dt * s.timeScale;

        // Recargas
        p.dashCooldown = Math.max(0, p.dashCooldown - dt);
        p.dashTimer = Math.max(0, p.dashTimer - dt);
        p.slashing = Math.max(0, p.slashing - dt);
        if (p.comboTimer > 0) {
            p.comboTimer -= dt;
            if (p.comboTimer <= 0) p.combo = 0;
        }

        // Executar Dash ninja (Espaço ou Z)
        if ((keys['Space'] || keys['KeyZ']) && p.dashCooldown <= 0) {
            p.dashTimer = 0.18;
            p.dashCooldown = 0.45;
            p.slashing = 0.22;
            const dashDirX = mx !== 0 ? mx : p.facing;
            const dashDirY = my;
            p.vx = dashDirX * 650;
            p.vy = dashDirY * 650;
            this.addScreenShake(4);
            if (window.retroAudio) window.retroAudio.playLaser();

            // Rastro holográfico
            this.addParticle(p.x, p.y, -dashDirX * 30, -dashDirY * 30, '#00f0ff', 12, 0.25);
        } else if (p.dashTimer <= 0) {
            p.vx = mx * p.speed;
            p.vy = my * p.speed;
        }

        // Ataque cortante secundário / Defletir projéteis (X)
        if (keys['KeyX'] && p.slashing <= 0) {
            p.slashing = 0.25;
            if (window.retroAudio) window.retroAudio.playHit(600);
        }

        // Atualiza posição do jogador
        p.x += p.vx * (p.dashTimer > 0 ? dt : gameDt);
        p.y += p.vy * (p.dashTimer > 0 ? dt : gameDt);
        p.x = Math.max(25, Math.min(615, p.x));
        p.y = Math.max(45, Math.min(445, p.y));

        // Atualiza Inimigos
        for (let i = s.enemies.length - 1; i >= 0; i--) {
            const e = s.enemies[i];
            const dx = p.x - e.x;
            const dy = p.y - e.y;
            const dist = Math.hypot(dx, dy);

            // Colisão com ataque / Dash do jogador
            if (p.slashing > 0 && dist < 48) {
                e.hp--;
                this.addScreenShake(6);
                this.createExplosion(e.x, e.y, '#ff0055', 18, 140);
                if (window.retroAudio) window.retroAudio.playHit(880);

                if (e.hp <= 0) {
                    s.enemies.splice(i, 1);
                    p.combo++;
                    p.comboTimer = 2.5;
                    this.engine.addScore(150 * p.combo);
                    s.defeatedInWave++;
                    continue;
                }
            }

            // IA dos inimigos baseada no tipo
            if (e.type === 'shooter') {
                e.aimTimer -= gameDt;
                if (e.aimTimer <= 0.6) {
                    e.laserTarget = { x: p.x, y: p.y };
                }
                if (e.aimTimer <= 0) {
                    e.aimTimer = Math.random() * 1.5 + 1.2;
                    const angle = Math.atan2(p.y - e.y, p.x - e.x);
                    s.bullets.push({
                        x: e.x, y: e.y,
                        vx: Math.cos(angle) * 260,
                        vy: Math.sin(angle) * 260,
                        color: '#ff3344',
                        radius: 4,
                        fromEnemy: true
                    });
                    if (window.retroAudio) window.retroAudio.playLaser();
                }
            } else if (e.type === 'blade') {
                // Persegue o jogador agressivamente
                if (dist > 10) {
                    e.x += (dx / dist) * e.speed * gameDt;
                    e.y += (dy / dist) * e.speed * gameDt;
                }
                if (dist < 22 && p.dashTimer <= 0) {
                    this.engine.loseLife();
                    this.addScreenShake(10);
                    this.createExplosion(p.x, p.y, '#00f0ff', 20, 150);
                }
            } else if (e.type === 'drone') {
                // Movimentação orbital
                e.stateTimer += gameDt * 2;
                e.y += Math.sin(e.stateTimer) * 40 * gameDt;
                e.x += Math.cos(e.stateTimer * 0.5) * 25 * gameDt;
            }
        }

        // Atualiza Projéteis
        for (let i = s.bullets.length - 1; i >= 0; i--) {
            const b = s.bullets[i];
            b.x += b.vx * gameDt;
            b.y += b.vy * gameDt;

            // Rastro da bala
            this.addParticle(b.x, b.y, 0, 0, b.color, 2, 0.15);

            // Refletir projétil com Dash ou Corte
            const distP = Math.hypot(b.x - p.x, b.y - p.y);
            if (p.slashing > 0 && distP < 40 && b.fromEnemy) {
                b.vx = -b.vx * 1.5;
                b.vy = -b.vy * 1.5;
                b.fromEnemy = false;
                b.color = '#00f0ff';
                this.addScreenShake(3);
                if (window.retroAudio) window.retroAudio.playPowerup();
                continue;
            }

            // Projétil inimigo atinge jogador
            if (b.fromEnemy && distP < 14 && p.dashTimer <= 0) {
                s.bullets.splice(i, 1);
                this.engine.loseLife();
                this.addScreenShake(8);
                this.createExplosion(p.x, p.y, '#ff3344', 20, 160);
                continue;
            }

            // Projétil refletido atinge inimigo
            if (!b.fromEnemy) {
                for (let k = s.enemies.length - 1; k >= 0; k--) {
                    const en = s.enemies[k];
                    if (Math.hypot(b.x - en.x, b.y - en.y) < 22) {
                        en.hp -= 2;
                        s.bullets.splice(i, 1);
                        this.createExplosion(en.x, en.y, '#00f0ff', 15, 120);
                        if (en.hp <= 0) {
                            s.enemies.splice(k, 1);
                            p.combo++;
                            p.comboTimer = 2.5;
                            this.engine.addScore(200 * p.combo);
                        }
                        break;
                    }
                }
            }

            // Remove projéteis fora da tela
            if (b.x < 0 || b.x > 640 || b.y < 0 || b.y > 480) {
                s.bullets.splice(i, 1);
            }
        }

        // Onda concluída: avança de fase
        if (s.enemies.length === 0) {
            s.wave++;
            this.engine.advanceLevel();
            this.spawnChronoEnemyWave();
        }
    }

    renderChrono() {
        const c = this.ctx;
        const s = this.state;
        const p = s.player;

        // Fundo Cyberpunk com Grid
        c.fillStyle = '#060714';
        c.fillRect(0, 0, 640, 480);

        c.strokeStyle = '#101633';
        c.lineWidth = 1;
        const spacing = 40;
        for (let x = 0; x < 640; x += spacing) {
            c.beginPath(); c.moveTo(x, 0); c.lineTo(x, 480); c.stroke();
        }
        for (let y = 0; y < 480; y += spacing) {
            c.beginPath(); c.moveTo(0, y); c.lineTo(640, y); c.stroke();
        }

        // Linhas de mira laser dos inimigos
        s.enemies.forEach(e => {
            if (e.laserTarget && e.aimTimer <= 0.6) {
                c.strokeStyle = 'rgba(255, 30, 80, 0.4)';
                c.lineWidth = 1;
                c.setLineDash([4, 4]);
                c.beginPath();
                c.moveTo(e.x, e.y);
                c.lineTo(e.laserTarget.x, e.laserTarget.y);
                c.stroke();
                c.setLineDash([]);
            }
        });

        // Inimigos
        s.enemies.forEach(e => {
            c.save();
            c.translate(e.x, e.y);
            if (e.type === 'shooter') {
                c.fillStyle = '#ff3366';
                c.beginPath();
                c.arc(0, 0, 14, 0, Math.PI * 2);
                c.fill();
                c.fillStyle = '#ffffff';
                c.fillRect(-3, -3, 6, 6);
            } else if (e.type === 'blade') {
                c.fillStyle = '#ff8800';
                c.beginPath();
                c.moveTo(0, -16);
                c.lineTo(14, 12);
                c.lineTo(-14, 12);
                c.closePath();
                c.fill();
            } else {
                c.fillStyle = '#b537f2';
                c.fillRect(-12, -12, 24, 24);
            }
            c.restore();
        });

        // Projéteis
        s.bullets.forEach(b => {
            c.fillStyle = b.color;
            c.beginPath();
            c.arc(b.x, b.y, b.radius, 0, Math.PI * 2);
            c.fill();
        });

        // Efeito de corte da espada do jogador
        if (p.slashing > 0) {
            c.save();
            c.strokeStyle = '#00f0ff';
            c.lineWidth = 4;
            c.shadowColor = '#00f0ff';
            c.shadowBlur = 15;
            c.beginPath();
            c.arc(p.x, p.y, 40, p.facing > 0 ? -Math.PI / 3 : Math.PI * 0.7, p.facing > 0 ? Math.PI / 3 : Math.PI * 1.3);
            c.stroke();
            c.restore();
        }

        // Jogador (Cyber Ninja com aura)
        c.save();
        c.translate(p.x, p.y);
        c.fillStyle = p.dashTimer > 0 ? '#ffffff' : '#00f0ff';
        c.shadowColor = '#00f0ff';
        c.shadowBlur = p.dashTimer > 0 ? 25 : 10;

        // Corpo
        c.beginPath();
        c.moveTo(p.facing * 16, 0);
        c.lineTo(-p.facing * 10, -12);
        c.lineTo(-p.facing * 6, 0);
        c.lineTo(-p.facing * 10, 12);
        c.closePath();
        c.fill();
        c.restore();

        // HUD Superior Moderno
        c.fillStyle = 'rgba(6, 7, 20, 0.85)';
        c.fillRect(0, 0, 640, 36);
        c.fillStyle = '#00f0ff';
        c.font = 'bold 13px Consolas, monospace';
        c.textAlign = 'left';
        c.fillText(`CHRONO BLADE // ONDA ${s.wave} // ALVOS RESTANTES: ${s.enemies.length}`, 20, 23);

        const timeRatio = Math.round(s.timeScale * 100);
        c.textAlign = 'right';
        c.fillStyle = timeRatio < 20 ? '#ffee00' : '#ffffff';
        c.fillText(`VELOCIDADE TEMPO: ${timeRatio}% [${timeRatio < 20 ? 'SLOW-MO ATIVO' : 'TEMPO REAL'}]`, 620, 23);

        if (p.combo > 1) {
            c.textAlign = 'center';
            c.fillStyle = '#ff0077';
            c.font = 'bold 16px Consolas, monospace';
            c.fillText(`COMBO x${p.combo}!`, 320, 65);
        }
    }

    /* --------------------------------------------------------------------------
       2. QUANTUM CORE: ORBITAL ANOMALY (DEFESA ORBITAL / ROGUELITE)
       -------------------------------------------------------------------------- */
    initQuantum() {
        this.state = {
            core: { x: 320, y: 240, hp: 100, maxHp: 100, radius: 26, pulse: 0 },
            player: { angle: 0, radius: 110, speed: 2.8, fireRate: 0.18, fireTimer: 0, shockwaveCooldown: 0 },
            swarms: [],
            projectiles: [],
            wave: 1,
            waveTimer: 18,
            upgrades: { damage: 1, multiShot: 1, orbitalSpeed: 1, repulseForce: 1 }
        };
        this.spawnQuantumWave();
    }

    spawnQuantumWave() {
        const count = 12 + this.state.wave * 4;
        for (let i = 0; i < count; i++) {
            const angle = Math.random() * Math.PI * 2;
            const dist = 360 + Math.random() * 120;
            this.state.swarms.push({
                x: 320 + Math.cos(angle) * dist,
                y: 240 + Math.sin(angle) * dist,
                vx: 0, vy: 0,
                speed: 45 + Math.random() * 35 + this.state.wave * 5,
                hp: 1 + Math.floor(this.state.wave / 3),
                radius: 6,
                color: '#bd00ff'
            });
        }
    }

    updateQuantum(dt) {
        const s = this.state;
        const p = s.player;
        const c = s.core;
        const keys = this.engine.keys;

        c.pulse += dt * 3;

        // Movimento orbital do jogador (Esquerda/Direita)
        if (keys['ArrowLeft'] || keys['KeyA']) p.angle -= p.speed * dt;
        if (keys['ArrowRight'] || keys['KeyD']) p.angle += p.speed * dt;

        // Ajuste de raio orbital (Cima/Baixo)
        if (keys['ArrowUp'] || keys['KeyW']) p.radius = Math.max(55, p.radius - 120 * dt);
        if (keys['ArrowDown'] || keys['KeyS']) p.radius = Math.min(200, p.radius + 120 * dt);

        const px = c.x + Math.cos(p.angle) * p.radius;
        const py = c.y + Math.sin(p.angle) * p.radius;

        // Disparo de plasma (Espaço ou Z)
        p.fireTimer -= dt;
        if ((keys['Space'] || keys['KeyZ']) && p.fireTimer <= 0) {
            p.fireTimer = p.fireRate;
            const shootAngle = p.angle;
            s.projectiles.push({
                x: px, y: py,
                vx: Math.cos(shootAngle) * 450,
                vy: Math.sin(shootAngle) * 450,
                damage: s.upgrades.damage,
                life: 1.2
            });
            if (window.retroAudio) window.retroAudio.playLaser();
        }

        // Pulso Gravitacional de Repulsão (X)
        p.shockwaveCooldown = Math.max(0, p.shockwaveCooldown - dt);
        if (keys['KeyX'] && p.shockwaveCooldown <= 0) {
            p.shockwaveCooldown = 3.5;
            this.addScreenShake(8);
            if (window.retroAudio) window.retroAudio.playPowerup();

            // Empurra e causa dano em área
            s.swarms.forEach(en => {
                const dx = en.x - c.x;
                const dy = en.y - c.y;
                const dist = Math.hypot(dx, dy);
                if (dist < 220) {
                    en.vx += (dx / dist) * 400;
                    en.vy += (dy / dist) * 400;
                    en.hp -= 1;
                }
            });
        }

        // Atualiza projéteis
        for (let i = s.projectiles.length - 1; i >= 0; i--) {
            const pr = s.projectiles[i];
            pr.x += pr.vx * dt;
            pr.y += pr.vy * dt;
            pr.life -= dt;
            this.addParticle(pr.x, pr.y, 0, 0, '#00f0ff', 2, 0.1);

            // Colisão com inimigos
            for (let j = s.swarms.length - 1; j >= 0; j--) {
                const en = s.swarms[j];
                if (Math.hypot(pr.x - en.x, pr.y - en.y) < en.radius + 4) {
                    en.hp -= pr.damage;
                    s.projectiles.splice(i, 1);
                    this.createExplosion(en.x, en.y, '#00f0ff', 8, 80);
                    if (en.hp <= 0) {
                        s.swarms.splice(j, 1);
                        this.engine.addScore(80);
                    }
                    break;
                }
            }
            if (pr.life <= 0) s.projectiles.splice(i, 1);
        }

        // Atualiza enxames (Inteligência de boids em direção ao núcleo)
        for (let i = s.swarms.length - 1; i >= 0; i--) {
            const en = s.swarms[i];
            const dx = c.x - en.x;
            const dy = c.y - en.y;
            const dist = Math.hypot(dx, dy);

            // Gravidade e atração em direção ao núcleo
            en.vx += (dx / dist) * en.speed * dt;
            en.vy += (dy / dist) * en.speed * dt;
            en.vx *= 0.95;
            en.vy *= 0.95;
            en.x += en.vx * dt;
            en.y += en.vy * dt;

            // Inimigo atinge o Núcleo
            if (dist < c.radius + en.radius) {
                c.hp -= 8;
                s.swarms.splice(i, 1);
                this.addScreenShake(5);
                this.createExplosion(en.x, en.y, '#ff0055', 12, 100);
                if (window.retroAudio) window.retroAudio.playExplosion();

                if (c.hp <= 0) {
                    this.engine.loseLife();
                    c.hp = c.maxHp;
                }
            }
        }

        // Onda finalizada
        if (s.swarms.length === 0) {
            s.wave++;
            this.engine.advanceLevel();
            s.upgrades.damage += 0.5;
            this.spawnQuantumWave();
        }
    }

    renderQuantum() {
        const c = this.ctx;
        const s = this.state;
        const core = s.core;
        const p = s.player;

        // Fundo espacial profundo
        c.fillStyle = '#050410';
        c.fillRect(0, 0, 640, 480);

        // Órbitas e Linhas de campo
        c.strokeStyle = 'rgba(189, 0, 255, 0.15)';
        c.lineWidth = 1;
        for (let r = 60; r <= 220; r += 40) {
            c.beginPath();
            c.arc(core.x, core.y, r, 0, Math.PI * 2);
            c.stroke();
        }

        // Núcleo Quântico pulsante
        const pulseSize = Math.sin(core.pulse) * 4;
        const grad = c.createRadialGradient(core.x, core.y, 4, core.x, core.y, core.radius + pulseSize);
        grad.addColorStop(0, '#ffffff');
        grad.addColorStop(0.4, '#bd00ff');
        grad.addColorStop(1, 'rgba(189, 0, 255, 0)');
        c.fillStyle = grad;
        c.beginPath();
        c.arc(core.x, core.y, core.radius + pulseSize + 12, 0, Math.PI * 2);
        c.fill();

        c.fillStyle = '#bd00ff';
        c.beginPath();
        c.arc(core.x, core.y, core.radius, 0, Math.PI * 2);
        c.fill();

        // Enxames
        s.swarms.forEach(en => {
            c.fillStyle = en.color;
            c.beginPath();
            c.arc(en.x, en.y, en.radius, 0, Math.PI * 2);
            c.fill();
        });

        // Projéteis
        s.projectiles.forEach(pr => {
            c.fillStyle = '#00f0ff';
            c.beginPath();
            c.arc(pr.x, pr.y, 4, 0, Math.PI * 2);
            c.fill();
        });

        // Nave Orbital do Jogador
        const px = core.x + Math.cos(p.angle) * p.radius;
        const py = core.y + Math.sin(p.angle) * p.radius;
        c.save();
        c.translate(px, py);
        c.rotate(p.angle);
        c.fillStyle = '#00f0ff';
        c.shadowColor = '#00f0ff';
        c.shadowBlur = 12;
        c.beginPath();
        c.moveTo(12, 0);
        c.lineTo(-8, -8);
        c.lineTo(-4, 0);
        c.lineTo(-8, 8);
        c.closePath();
        c.fill();
        c.restore();

        // Barra de Vida do Núcleo
        c.fillStyle = 'rgba(6, 7, 20, 0.85)';
        c.fillRect(0, 0, 640, 36);
        c.fillStyle = '#bd00ff';
        c.font = 'bold 13px Consolas, monospace';
        c.textAlign = 'left';
        c.fillText(`QUANTUM CORE // ONDA ${s.wave} // REPELIR ENXAME (${s.swarms.length})`, 20, 23);

        const hpRatio = Math.max(0, core.hp / core.maxHp);
        c.fillStyle = '#221133';
        c.fillRect(450, 12, 170, 12);
        c.fillStyle = hpRatio > 0.3 ? '#00f0ff' : '#ff3366';
        c.fillRect(450, 12, 170 * hpRatio, 12);
    }

    /* --------------------------------------------------------------------------
       3. NEURAL GRID: CYBER BREACH (PUZZLE LÓGICO / CYBER HACKING)
       -------------------------------------------------------------------------- */
    initHack() {
        this.state = {
            gridCols: 6,
            gridRows: 4,
            selected: { c: 1, r: 1 },
            nodes: [],
            firewallProgress: 0,
            firewallMax: 100,
            breachSuccess: false,
            puzzleLevel: 1
        };
        this.generateHackGrid();
    }

    generateHackGrid() {
        const s = this.state;
        s.nodes = [];
        for (let r = 0; r < s.gridRows; r++) {
            s.nodes[r] = [];
            for (let c = 0; c < s.gridCols; c++) {
                const isSource = (c === 0 && r === 1);
                const isTarget = (c === s.gridCols - 1 && r === 2);
                s.nodes[r][c] = {
                    type: isSource ? 'source' : isTarget ? 'mainframe' : (Math.random() > 0.4 ? 'wire' : 'gate'),
                    rotation: Math.floor(Math.random() * 4), // 0: 0°, 1: 90°, 2: 180°, 3: 270°
                    powered: isSource,
                    gateType: ['AND', 'XOR', 'OR'][Math.floor(Math.random() * 3)]
                };
            }
        }
        this.evaluateHackGrid();
    }

    evaluateHackGrid() {
        const s = this.state;
        // Reseta nós
        for (let r = 0; r < s.gridRows; r++) {
            for (let c = 0; c < s.gridCols; c++) {
                if (s.nodes[r][c].type !== 'source') s.nodes[r][c].powered = false;
            }
        }

        // Propagação de energia em largura (BFS)
        const queue = [{ c: 0, r: 1 }];
        const visited = new Set(['0,1']);

        while (queue.length > 0) {
            const cur = queue.shift();
            const directions = [
                { dc: 0, dr: -1 }, // Cima
                { dc: 1, dr: 0 },  // Direita
                { dc: 0, dr: 1 },  // Baixo
                { dc: -1, dr: 0 }  // Esquerda
            ];

            directions.forEach(d => {
                const nc = cur.c + d.dc;
                const nr = cur.r + d.dr;
                if (nc >= 0 && nc < s.gridCols && nr >= 0 && nr < s.gridRows) {
                    const key = `${nc},${nr}`;
                    if (!visited.has(key)) {
                        visited.add(key);
                        s.nodes[nr][nc].powered = true;
                        queue.push({ c: nc, r: nr });
                    }
                }
            });
        }

        // Verifica se o Mainframe recebeu carga
        const mf = s.nodes[2][s.gridCols - 1];
        if (mf && mf.powered && !s.breachSuccess) {
            s.breachSuccess = true;
            s.advanceTimer = 1.0;
            this.engine.addScore(500);
            if (window.retroAudio) window.retroAudio.playPowerup();
        }
    }

    updateHack(dt) {
        const s = this.state;
        const keys = this.engine.keys;
        const prev = this.engine.prevKeys;

        if (s.breachSuccess) {
            s.advanceTimer = (s.advanceTimer || 1.0) - dt;
            if (s.advanceTimer <= 0) {
                s.breachSuccess = false;
                s.puzzleLevel++;
                this.engine.advanceLevel();
                this.generateHackGrid();
            }
            return;
        }

        // Subida do Firewall (Pressão de tempo moderna)
        s.firewallProgress += dt * 6;
        if (s.firewallProgress >= s.firewallMax) {
            s.firewallProgress = 0;
            this.engine.loseLife();
            this.addScreenShake(6);
            if (window.retroAudio) window.retroAudio.playGameOver();
        }

        // Navegação pela matriz
        if (keys['ArrowUp'] && !prev['ArrowUp']) s.selected.r = Math.max(0, s.selected.r - 1);
        if (keys['ArrowDown'] && !prev['ArrowDown']) s.selected.r = Math.min(s.gridRows - 1, s.selected.r + 1);
        if (keys['ArrowLeft'] && !prev['ArrowLeft']) s.selected.c = Math.max(0, s.selected.c - 1);
        if (keys['ArrowRight'] && !prev['ArrowRight']) s.selected.c = Math.min(s.gridCols - 1, s.selected.c + 1);

        // Ação: Rotacionar ou Inverter Nó (Espaço/Z ou Botão A/B/X no Gamepad)
        if ((keys['Space'] && !prev['Space']) || (keys['KeyZ'] && !prev['KeyZ']) || (keys['KeyX'] && !prev['KeyX']) || (keys['KeyB'] && !prev['KeyB'])) {
            const node = s.nodes[s.selected.r][s.selected.c];
            if (node.type !== 'source' && node.type !== 'mainframe') {
                node.rotation = (node.rotation + 1) % 4;
                if (window.retroAudio) window.retroAudio.playHit(520);
                this.evaluateHackGrid();
            }
        }
    }

    renderHack() {
        const c = this.ctx;
        const s = this.state;

        // Fundo Cyberpunk estilo Terminal Matrix
        c.fillStyle = '#040d0a';
        c.fillRect(0, 0, 640, 480);

        // Grade de Conexões Neurais
        const startX = 80;
        const startY = 90;
        const cellW = 80;
        const cellH = 80;

        for (let r = 0; r < s.gridRows; r++) {
            for (let col = 0; col < s.gridCols; col++) {
                const node = s.nodes[r][col];
                const cx = startX + col * cellW;
                const cy = startY + r * cellH;

                // Desenha borda da célula
                c.strokeStyle = (s.selected.c === col && s.selected.r === r) ? '#00ff88' : '#0e2b1e';
                c.lineWidth = (s.selected.c === col && s.selected.r === r) ? 2 : 1;
                c.strokeRect(cx - 35, cy - 35, 70, 70);

                // Nó / Linha
                c.save();
                c.translate(cx, cy);
                c.rotate(node.rotation * Math.PI / 2);

                c.strokeStyle = node.powered ? '#00ff88' : '#1b5239';
                c.lineWidth = node.powered ? 4 : 2;
                if (node.powered) {
                    c.shadowColor = '#00ff88';
                    c.shadowBlur = 10;
                }

                if (node.type === 'source') {
                    c.fillStyle = '#00ff88';
                    c.beginPath(); c.arc(0, 0, 16, 0, Math.PI * 2); c.fill();
                    c.fillStyle = '#000'; c.font = 'bold 9px monospace'; c.fillText('SRC', -8, 3);
                } else if (node.type === 'mainframe') {
                    c.fillStyle = node.powered ? '#00f0ff' : '#ff3366';
                    c.fillRect(-18, -18, 36, 36);
                    c.fillStyle = '#000'; c.font = 'bold 9px monospace'; c.fillText('MAIN', -10, 3);
                } else {
                    c.beginPath();
                    c.moveTo(-25, 0); c.lineTo(25, 0);
                    if (node.type === 'gate') {
                        c.moveTo(0, -25); c.lineTo(0, 25);
                    }
                    c.stroke();
                }
                c.restore();
            }
        }

        // HUD Superior
        c.fillStyle = 'rgba(4, 13, 10, 0.9)';
        c.fillRect(0, 0, 640, 36);
        c.fillStyle = '#00ff88';
        c.font = 'bold 13px Consolas, monospace';
        c.fillText(`NEURAL GRID // FASE ${s.puzzleLevel} // CONECTE A FONTE AO MAINFRAME`, 20, 23);

        // Barra de Firewall
        const fwRatio = s.firewallProgress / s.firewallMax;
        c.fillStyle = '#ff2255';
        c.fillText(`FIREWALL: ${Math.round(fwRatio * 100)}%`, 500, 23);
    }

    /* --------------------------------------------------------------------------
       4. SHADOW GHOST: TACTICAL ESPIONAGE (RAYCASTING / FURTIVIDADE)
       -------------------------------------------------------------------------- */
    initStealth() {
        this.state = {
            player: { x: 80, y: 380, speed: 140, stealth: false, noiseRadius: 0 },
            guards: [
                { x: 260, y: 160, angle: 0, fov: Math.PI / 3, viewDist: 180, patrol: [{ x: 260, y: 160 }, { x: 480, y: 160 }], currentTarget: 1, alert: 'idle' },
                { x: 420, y: 320, angle: Math.PI, fov: Math.PI / 3, viewDist: 180, patrol: [{ x: 420, y: 320 }, { x: 220, y: 320 }], currentTarget: 1, alert: 'idle' }
            ],
            walls: [
                { x: 180, y: 100, w: 20, h: 280 },
                { x: 340, y: 80, w: 20, h: 180 },
                { x: 340, y: 300, w: 20, h: 120 }
            ],
            objective: { x: 570, y: 100, radius: 18, collected: false },
            extraction: { x: 570, y: 400, radius: 24, active: false }
        };
    }

    updateStealth(dt) {
        const s = this.state;
        const p = s.player;
        const keys = this.engine.keys;

        // Movimento do espião
        let mx = 0, my = 0;
        if (keys['ArrowLeft'] || keys['KeyA']) mx -= 1;
        if (keys['ArrowRight'] || keys['KeyD']) mx += 1;
        if (keys['ArrowUp'] || keys['KeyW']) my -= 1;
        if (keys['ArrowDown'] || keys['KeyS']) my += 1;

        p.stealth = !!(keys['ShiftLeft'] || keys['KeyX']);
        const currentSpeed = p.stealth ? p.speed * 0.5 : p.speed;

        if (mx !== 0 || my !== 0) {
            p.x += mx * currentSpeed * dt;
            p.y += my * currentSpeed * dt;
            p.noiseRadius = p.stealth ? 25 : 80;
        } else {
            p.noiseRadius = Math.max(0, p.noiseRadius - dt * 100);
        }

        p.x = Math.max(30, Math.min(610, p.x));
        p.y = Math.max(50, Math.min(430, p.y));

        // Patrulha e IA dos guardas com cone de visão
        s.guards.forEach(g => {
            const target = g.patrol[g.currentTarget];
            const dx = target.x - g.x;
            const dy = target.y - g.y;
            const dist = Math.hypot(dx, dy);

            if (dist < 8) {
                g.currentTarget = (g.currentTarget + 1) % g.patrol.length;
            } else {
                g.angle = Math.atan2(dy, dx);
                g.x += Math.cos(g.angle) * 60 * dt;
                g.y += Math.sin(g.angle) * 60 * dt;
            }

            // Checagem de detecção do jogador no cone de visão
            const pDx = p.x - g.x;
            const pDy = p.y - g.y;
            const pDist = Math.hypot(pDx, pDy);
            const pAngle = Math.atan2(pDy, pDx);

            let diffAngle = pAngle - g.angle;
            while (diffAngle < -Math.PI) diffAngle += Math.PI * 2;
            while (diffAngle > Math.PI) diffAngle -= Math.PI * 2;

            if (pDist < g.viewDist && Math.abs(diffAngle) < g.fov / 2) {
                // Jogador avistado! Alerta vermelho
                g.alert = 'detected';
                this.addScreenShake(6);
                this.engine.loseLife();
                p.x = 80; p.y = 380; // Retorna ao checkpoint
                if (window.retroAudio) window.retroAudio.playGameOver();
            } else {
                g.alert = 'idle';
            }
        });

        // Coleta do Objetivo
        if (!s.objective.collected && Math.hypot(p.x - s.objective.x, p.y - s.objective.y) < 30) {
            s.objective.collected = true;
            s.extraction.active = true;
            this.engine.addScore(1000);
            if (window.retroAudio) window.retroAudio.playPowerup();
        }

        // Fuga no Ponto de Extração
        if (s.extraction.active && Math.hypot(p.x - s.extraction.x, p.y - s.extraction.y) < 30) {
            this.engine.advanceLevel();
            this.initStealth();
        }
    }

    renderStealth() {
        const c = this.ctx;
        const s = this.state;
        const p = s.player;

        c.fillStyle = '#0a0d14';
        c.fillRect(0, 0, 640, 480);

        // Paredes
        c.fillStyle = '#1e2436';
        s.walls.forEach(w => c.fillRect(w.x, w.y, w.w, w.h));

        // Cones de visão dos guardas (Raycasting com gradiente)
        s.guards.forEach(g => {
            c.save();
            c.translate(g.x, g.y);
            c.fillStyle = g.alert === 'detected' ? 'rgba(255, 30, 80, 0.35)' : 'rgba(255, 238, 0, 0.18)';
            c.beginPath();
            c.moveTo(0, 0);
            c.arc(0, 0, g.viewDist, g.angle - g.fov / 2, g.angle + g.fov / 2);
            c.closePath();
            c.fill();

            // Corpo do Guarda
            c.fillStyle = '#ff4466';
            c.beginPath(); c.arc(0, 0, 10, 0, Math.PI * 2); c.fill();
            c.restore();
        });

        // Objetivo / Maleta de Dados
        if (!s.objective.collected) {
            c.fillStyle = '#00ff88';
            c.beginPath(); c.arc(s.objective.x, s.objective.y, 10, 0, Math.PI * 2); c.fill();
        }

        // Ponto de Extração
        if (s.extraction.active) {
            c.strokeStyle = '#00f0ff';
            c.lineWidth = 3;
            c.beginPath(); c.arc(s.extraction.x, s.extraction.y, 22, 0, Math.PI * 2); c.stroke();
        }

        // Espião (Jogador)
        c.fillStyle = p.stealth ? '#556688' : '#00f0ff';
        c.beginPath(); c.arc(p.x, p.y, 9, 0, Math.PI * 2); c.fill();

        // Círculo de ruído de passos
        if (p.noiseRadius > 5) {
            c.strokeStyle = 'rgba(0, 240, 255, 0.2)';
            c.lineWidth = 1;
            c.beginPath(); c.arc(p.x, p.y, p.noiseRadius, 0, Math.PI * 2); c.stroke();
        }

        // HUD Superior
        c.fillStyle = 'rgba(6, 7, 20, 0.85)';
        c.fillRect(0, 0, 640, 36);
        c.fillStyle = '#00f0ff';
        c.font = 'bold 13px Consolas, monospace';
        c.fillText(`SHADOW GHOST // ${s.objective.collected ? 'VÁ PARA A EXTRAÇÃO VERDE' : 'INFILTRE-SE E PEGUE A MALETA'}`, 20, 23);
    }

    /* --------------------------------------------------------------------------
       5. ASTRO RELIC: GRAVITY SLING (FÍSICA GRAVITACIONAL / SLINGSHOT)
       -------------------------------------------------------------------------- */
    initGravity() {
        this.state = {
            ship: { x: 80, y: 240, vx: 45, vy: 0, angle: 0, fuel: 100 },
            bodies: [
                { x: 320, y: 240, mass: 6800, radius: 28, color: '#3388ff', name: 'Terra' },
                { x: 500, y: 140, mass: 2800, radius: 18, color: '#ffaa33', name: 'Lua' }
            ],
            relics: [
                { x: 320, y: 160, collected: false },
                { x: 480, y: 320, collected: false }
            ],
            portal: { x: 580, y: 240, radius: 20 }
        };
    }

    updateGravity(dt) {
        const s = this.state;
        const sh = s.ship;
        const keys = this.engine.keys;

        // Rotação da nave
        if (keys['ArrowLeft'] || keys['KeyA']) sh.angle -= 3.2 * dt;
        if (keys['ArrowRight'] || keys['KeyD']) sh.angle += 3.2 * dt;

        // Propulsão inercial com consumo de combustível
        if ((keys['ArrowUp'] || keys['KeyW'] || keys['Space']) && sh.fuel > 0) {
            sh.fuel -= dt * 15;
            sh.vx += Math.cos(sh.angle) * 120 * dt;
            sh.vy += Math.sin(sh.angle) * 120 * dt;
            this.addParticle(sh.x, sh.y, -Math.cos(sh.angle) * 40, -Math.sin(sh.angle) * 40, '#ffaa00', 3, 0.2);
        }

        // Aplicação da Lei da Gravitação Universal de Newton: F = G * M / r^2
        s.bodies.forEach(b => {
            const dx = b.x - sh.x;
            const dy = b.y - sh.y;
            const dist = Math.hypot(dx, dy);

            if (dist > b.radius) {
                const force = b.mass / (dist * dist);
                sh.vx += (dx / dist) * force * dt * 45;
                sh.vy += (dy / dist) * force * dt * 45;
            } else {
                // Colisão com o planeta
                this.addScreenShake(8);
                this.createExplosion(sh.x, sh.y, '#ff3344', 20, 140);
                this.engine.loseLife();
                sh.x = 80; sh.y = 240; sh.vx = 45; sh.vy = 0;
            }
        });

        sh.x += sh.vx * dt;
        sh.y += sh.vy * dt;

        // Coleta de relíquias quânticas
        s.relics.forEach(r => {
            if (!r.collected && Math.hypot(sh.x - r.x, sh.y - r.y) < 20) {
                r.collected = true;
                this.engine.addScore(400);
                if (window.retroAudio) window.retroAudio.playPowerup();
            }
        });

        // Vitória no Portal
        if (Math.hypot(sh.x - s.portal.x, sh.y - s.portal.y) < s.portal.radius + 10) {
            this.engine.advanceLevel();
            this.initGravity();
        }
    }

    renderGravity() {
        const c = this.ctx;
        const s = this.state;
        const sh = s.ship;

        c.fillStyle = '#04050d';
        c.fillRect(0, 0, 640, 480);

        // Previsão de Trajetória Orbital (Linha de simulação futura)
        c.strokeStyle = 'rgba(0, 240, 255, 0.35)';
        c.lineWidth = 1;
        c.setLineDash([3, 4]);
        c.beginPath();
        let simX = sh.x, simY = sh.y, simVx = sh.vx, simVy = sh.vy;
        c.moveTo(simX, simY);
        for (let step = 0; step < 40; step++) {
            s.bodies.forEach(b => {
                const dx = b.x - simX;
                const dy = b.y - simY;
                const dist = Math.hypot(dx, dy);
                if (dist > b.radius) {
                    const force = b.mass / (dist * dist);
                    simVx += (dx / dist) * force * 0.04 * 45;
                    simVy += (dy / dist) * force * 0.04 * 45;
                }
            });
            simX += simVx * 0.04;
            simY += simVy * 0.04;
            c.lineTo(simX, simY);
        }
        c.stroke();
        c.setLineDash([]);

        // Corpos Celestes
        s.bodies.forEach(b => {
            const g = c.createRadialGradient(b.x, b.y, b.radius * 0.2, b.x, b.y, b.radius);
            g.addColorStop(0, '#ffffff');
            g.addColorStop(1, b.color);
            c.fillStyle = g;
            c.beginPath(); c.arc(b.x, b.y, b.radius, 0, Math.PI * 2); c.fill();
        });

        // Relíquias
        s.relics.forEach(r => {
            if (!r.collected) {
                c.fillStyle = '#ffee00';
                c.beginPath(); c.arc(r.x, r.y, 6, 0, Math.PI * 2); c.fill();
            }
        });

        // Portal de Dobra
        c.strokeStyle = '#00f0ff';
        c.lineWidth = 3;
        c.beginPath(); c.arc(s.portal.x, s.portal.y, s.portal.radius, 0, Math.PI * 2); c.stroke();

        // Nave Espacial
        c.save();
        c.translate(sh.x, sh.y);
        c.rotate(sh.angle);
        c.fillStyle = '#ffffff';
        c.beginPath();
        c.moveTo(12, 0);
        c.lineTo(-8, -6);
        c.lineTo(-4, 0);
        c.lineTo(-8, 6);
        c.closePath();
        c.fill();
        c.restore();

        // HUD Superior
        c.fillStyle = 'rgba(6, 7, 20, 0.85)';
        c.fillRect(0, 0, 640, 36);
        c.fillStyle = '#ffaa00';
        c.font = 'bold 13px Consolas, monospace';
        c.fillText(`ASTRO RELIC // COMBUSTÍVEL: ${Math.round(sh.fuel)}% // USE A GRAVIDADE PARA CHEGAR AO PORTAL`, 20, 23);
    }

    /* --------------------------------------------------------------------------
       LOOP GERAL DA ENGINE MODERNA
       -------------------------------------------------------------------------- */
    update(dt) {
        // Atualiza partículas ativas
        for (let i = this.particles.length - 1; i >= 0; i--) {
            const p = this.particles[i];
            p.x += p.vx * dt;
            p.y += p.vy * dt;
            p.life -= dt;
            if (p.life <= 0) this.particles.splice(i, 1);
        }

        // Screenshake decay
        this.screenshake = Math.max(0, this.screenshake - dt * 18);

        switch (this.mode) {
            case 'modern_chrono': this.updateChrono(dt); break;
            case 'modern_quantum': this.updateQuantum(dt); break;
            case 'modern_hack': this.updateHack(dt); break;
            case 'modern_stealth': this.updateStealth(dt); break;
            case 'modern_gravity': this.updateGravity(dt); break;
        }
    }

    render() {
        this.ctx.save();
        if (this.screenshake > 0) {
            const ox = (Math.random() - 0.5) * this.screenshake;
            const oy = (Math.random() - 0.5) * this.screenshake;
            this.ctx.translate(ox, oy);
        }

        switch (this.mode) {
            case 'modern_chrono': this.renderChrono(); break;
            case 'modern_quantum': this.renderQuantum(); break;
            case 'modern_hack': this.renderHack(); break;
            case 'modern_stealth': this.renderStealth(); break;
            case 'modern_gravity': this.renderGravity(); break;
        }

        // Renderiza partículas modernas
        this.particles.forEach(p => {
            const alpha = Math.max(0, p.life / p.maxLife);
            this.ctx.fillStyle = p.color;
            this.ctx.globalAlpha = alpha;
            this.ctx.beginPath();
            this.ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
            this.ctx.fill();
        });
        this.ctx.globalAlpha = 1;

        this.ctx.restore();
    }
}

if (typeof window !== 'undefined') {
    window.RetroModernGames = RetroModernGames;
}
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { RetroModernGames };
}
