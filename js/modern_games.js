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
            case 'modern_soccer': this.initSoccer(); break;
            case 'modern_volley': this.initVolley(); break;
            case 'modern_basket': this.initBasket(); break;
            case 'modern_adventure': this.initAdventure(); break;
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
       6. PRO SOCCER 2026: TACTICAL ARENA (FUTEBOL TÁTICO / FÍSICA REALISTA)
       -------------------------------------------------------------------------- */
    initSoccer() {
        this.state = {
            ball: { x: 320, y: 240, z: 0, vx: 0, vy: 0, vz: 0, radius: 5, owner: null },
            field: { left: 40, right: 600, top: 60, bottom: 440, goalTop: 200, goalBottom: 300 },
            scorePlayer: 0,
            scoreRival: 0,
            matchTime: 0,
            shotPower: 0,
            isChargingShot: false,
            controlledPlayer: 2,
            goalCelebration: 0,
            players: [
                // Time Jogador (Azul Neon) - 1 Goleiro, 2 Defensores, 2 Atacantes
                { x: 70, y: 250, vx: 0, vy: 0, role: 'gk', team: 'player', num: 1, base: { x: 70, y: 250 } },
                { x: 190, y: 150, vx: 0, vy: 0, role: 'def', team: 'player', num: 3, base: { x: 190, y: 150 } },
                { x: 190, y: 350, vx: 0, vy: 0, role: 'def', team: 'player', num: 4, base: { x: 190, y: 350 } },
                { x: 300, y: 210, vx: 0, vy: 0, role: 'att', team: 'player', num: 10, base: { x: 300, y: 210 } },
                { x: 300, y: 290, vx: 0, vy: 0, role: 'att', team: 'player', num: 9, base: { x: 300, y: 290 } },

                // Time Rival (Vermelho/Dourado) - 1 Goleiro, 2 Defensores, 2 Atacantes
                { x: 570, y: 250, vx: 0, vy: 0, role: 'gk', team: 'rival', num: 1, base: { x: 570, y: 250 } },
                { x: 450, y: 150, vx: 0, vy: 0, role: 'def', team: 'rival', num: 2, base: { x: 450, y: 150 } },
                { x: 450, y: 350, vx: 0, vy: 0, role: 'def', team: 'rival', num: 5, base: { x: 450, y: 350 } },
                { x: 340, y: 210, vx: 0, vy: 0, role: 'att', team: 'rival', num: 7, base: { x: 340, y: 210 } },
                { x: 340, y: 290, vx: 0, vy: 0, role: 'att', team: 'rival', num: 11, base: { x: 340, y: 290 } }
            ]
        };
    }

    updateSoccer(dt) {
        const s = this.state;
        const b = s.ball;
        const f = s.field;
        const keys = this.engine.keys;
        const prev = this.engine.prevKeys;

        s.matchTime += dt * 30; // Tempo de partida
        if (s.goalCelebration > 0) {
            s.goalCelebration -= dt;
            if (s.goalCelebration <= 0) {
                // Reinicia bola no centro
                b.x = 320; b.y = 240; b.z = 0; b.vx = 0; b.vy = 0; b.vz = 0; b.owner = null;
            }
            return;
        }

        // Física 3D da bola com gravidade, quique e atrito de grama
        b.vz -= 440 * dt;
        b.z += b.vz * dt;
        if (b.z <= 0) {
            b.z = 0;
            if (Math.abs(b.vz) > 50) {
                b.vz = -b.vz * 0.52;
                if (window.retroAudio) window.retroAudio.playHit(300);
            } else {
                b.vz = 0;
            }
            b.vx *= 0.94;
            b.vy *= 0.94;
        }

        b.x += b.vx * dt;
        b.y += b.vy * dt;

        // Limites das quatro linhas do campo
        if (b.y < f.top) { b.y = f.top; b.vy = -b.vy * 0.6; }
        if (b.y > f.bottom) { b.y = f.bottom; b.vy = -b.vy * 0.6; }

        // Checagem de Gol nas traves
        if (b.y >= f.goalTop && b.y <= f.goalBottom) {
            if (b.x > f.right && b.x < f.right + 25) {
                // GOL DO JOGADOR!
                s.scorePlayer++;
                s.goalCelebration = 2.5;
                this.addScreenShake(10);
                this.createExplosion(b.x, b.y, '#00e676', 30, 180);
                this.engine.addScore(1000);
                if (window.retroAudio) window.retroAudio.playPowerup();
            } else if (b.x < f.left && b.x > f.left - 25) {
                // Gol do rival
                s.scoreRival++;
                s.goalCelebration = 2.5;
                this.addScreenShake(8);
                this.createExplosion(b.x, b.y, '#ff1744', 25, 160);
                if (window.retroAudio) window.retroAudio.playGameOver();
            }
        } else {
            if (b.x < f.left) { b.x = f.left; b.vx = -b.vx * 0.6; }
            if (b.x > f.right) { b.x = f.right; b.vx = -b.vx * 0.6; }
        }

        // Encontra atleta mais próximo da bola para o jogador controlar
        let bestDist = Infinity;
        let bestIdx = s.controlledPlayer;
        s.players.forEach((p, idx) => {
            if (p.team === 'player' && p.role !== 'gk') {
                const d = Math.hypot(p.x - b.x, p.y - b.y);
                if (d < bestDist) {
                    bestDist = d;
                    bestIdx = idx;
                }
            }
        });
        s.controlledPlayer = bestIdx;
        const curPlayer = s.players[s.controlledPlayer];

        // Movimento do atleta controlado pelo usuário
        let mx = 0, my = 0;
        if (keys['ArrowLeft'] || keys['KeyA']) mx -= 1;
        if (keys['ArrowRight'] || keys['KeyD']) mx += 1;
        if (keys['ArrowUp'] || keys['KeyW']) my -= 1;
        if (keys['ArrowDown'] || keys['KeyS']) my += 1;

        const isSprinting = !!(keys['ShiftLeft'] || keys['KeyV']);
        const speed = isSprinting ? 180 : 130;

        curPlayer.vx = mx * speed;
        curPlayer.vy = my * speed;
        curPlayer.x += curPlayer.vx * dt;
        curPlayer.y += curPlayer.vy * dt;

        // Condução de bola / Drible
        const distBall = Math.hypot(curPlayer.x - b.x, curPlayer.y - b.y);
        if (distBall < 18 && b.z < 16) {
            b.owner = curPlayer;
            b.x = curPlayer.x + (mx !== 0 || my !== 0 ? mx * 12 : 12);
            b.y = curPlayer.y + (mx !== 0 || my !== 0 ? my * 12 : 0);
            b.vx = curPlayer.vx;
            b.vy = curPlayer.vy;
        }

        // Chute a gol / Barra de Força (X ou Botão X)
        if (keys['KeyX']) {
            s.isChargingShot = true;
            s.shotPower = Math.min(100, s.shotPower + dt * 140);
        } else if (s.isChargingShot) {
            // Dispara o chute potente em direção ao gol rival
            s.isChargingShot = false;
            const shootForce = 250 + (s.shotPower / 100) * 380;
            const targetY = f.goalTop + Math.random() * (f.goalBottom - f.goalTop);
            const angle = Math.atan2(targetY - b.y, (f.right + 10) - b.x);
            b.vx = Math.cos(angle) * shootForce;
            b.vy = Math.sin(angle) * shootForce;
            b.vz = 80 + (s.shotPower / 100) * 160;
            b.owner = null;
            s.shotPower = 0;
            this.addScreenShake(4);
            if (window.retroAudio) window.retroAudio.playHit(520);
        }

        // Passe curto (Espaço/Z ou Botão A)
        if ((keys['Space'] && !prev['Space']) || (keys['KeyZ'] && !prev['KeyZ'])) {
            // Encontra companheiro livre
            let bestPassTarget = null;
            let passDist = Infinity;
            s.players.forEach((p) => {
                if (p.team === 'player' && p !== curPlayer && p.role !== 'gk' && p.x > curPlayer.x - 40) {
                    const d = Math.hypot(p.x - curPlayer.x, p.y - curPlayer.y);
                    if (d < passDist) { passDist = d; bestPassTarget = p; }
                }
            });

            if (bestPassTarget && distBall < 25) {
                const angle = Math.atan2(bestPassTarget.y - b.y, bestPassTarget.x - b.x);
                b.vx = Math.cos(angle) * 320;
                b.vy = Math.sin(angle) * 320;
                b.vz = 30;
                b.owner = null;
                if (window.retroAudio) window.retroAudio.playHit(440);
            }
        }

        // IA Tática de todos os outros atletas (posicionamento e marcação)
        s.players.forEach((p, idx) => {
            if (idx === s.controlledPlayer) return;

            if (p.team === 'player') {
                if (p.role === 'gk') {
                    // Goleiro acompanha altura da bola
                    p.y += (Math.max(f.goalTop + 15, Math.min(f.goalBottom - 15, b.y)) - p.y) * 4 * dt;
                    if (Math.hypot(p.x - b.x, p.y - b.y) < 22 && b.z < 25) {
                        b.vx = 220; b.vy = (Math.random() - 0.5) * 100; b.vz = 80; b.owner = null;
                    }
                } else {
                    // Mantém postura em relação à bola e campo
                    const targetX = p.base.x + (b.x - 320) * 0.4;
                    const targetY = p.base.y + (b.y - 240) * 0.3;
                    p.x += (targetX - p.x) * 2 * dt;
                    p.y += (targetY - p.y) * 2 * dt;
                }
            } else {
                // Time Rival
                if (p.role === 'gk') {
                    p.y += (Math.max(f.goalTop + 15, Math.min(f.goalBottom - 15, b.y)) - p.y) * 4 * dt;
                    if (Math.hypot(p.x - b.x, p.y - b.y) < 22 && b.z < 25) {
                        b.vx = -220; b.vy = (Math.random() - 0.5) * 100; b.vz = 80; b.owner = null;
                    }
                } else {
                    // O rival mais próximo persegue a bola
                    const distToBall = Math.hypot(p.x - b.x, p.y - b.y);
                    if (distToBall < 140) {
                        const angle = Math.atan2(b.y - p.y, b.x - p.x);
                        p.x += Math.cos(angle) * 105 * dt;
                        p.y += Math.sin(angle) * 105 * dt;

                        if (distToBall < 18 && b.z < 16) {
                            // Rival desarma ou chuta em direção ao gol do jogador
                            const shootAngle = Math.atan2((f.goalTop + 50) - p.y, (f.left - 10) - p.x);
                            b.vx = Math.cos(shootAngle) * 300;
                            b.vy = Math.sin(shootAngle) * 300;
                            b.vz = 70;
                            b.owner = null;
                            if (window.retroAudio) window.retroAudio.playHit(380);
                        }
                    } else {
                        p.x += (p.base.x + (b.x - 320) * 0.3 - p.x) * 1.5 * dt;
                        p.y += (p.base.y + (b.y - 240) * 0.3 - p.y) * 1.5 * dt;
                    }
                }
            }
        });
    }

    renderSoccer() {
        const c = this.ctx;
        const s = this.state;
        const f = s.field;
        const b = s.ball;

        // Gramado com faixas cortadas realistas
        c.fillStyle = '#1c7430';
        c.fillRect(0, 0, 640, 480);

        const stripeWidth = 56;
        c.fillStyle = '#218838';
        for (let x = f.left; x < f.right; x += stripeWidth * 2) {
            c.fillRect(x, f.top, stripeWidth, f.bottom - f.top);
        }

        // Linhas de campo brancas
        c.strokeStyle = '#ffffff';
        c.lineWidth = 2;
        c.strokeRect(f.left, f.top, f.right - f.left, f.bottom - f.top);

        // Linha central e Círculo central
        c.beginPath();
        c.moveTo(320, f.top); c.lineTo(320, f.bottom);
        c.stroke();
        c.beginPath(); c.arc(320, 240, 50, 0, Math.PI * 2); c.stroke();
        c.fillStyle = '#fff'; c.beginPath(); c.arc(320, 240, 3, 0, Math.PI * 2); c.fill();

        // Grandes Áreas
        c.strokeRect(f.left, 160, 80, 160);
        c.strokeRect(f.right - 80, 160, 80, 160);

        // Traves e redes
        c.fillStyle = 'rgba(255,255,255,0.2)';
        c.fillRect(f.left - 20, f.goalTop, 20, f.goalBottom - f.goalTop);
        c.fillRect(f.right, f.goalTop, 20, f.goalBottom - f.goalTop);
        c.strokeRect(f.left - 20, f.goalTop, 20, f.goalBottom - f.goalTop);
        c.strokeRect(f.right, f.goalTop, 20, f.goalBottom - f.goalTop);

        // Atletas em campo
        s.players.forEach((p, idx) => {
            // Sombra do atleta
            c.fillStyle = 'rgba(0,0,0,0.3)';
            c.beginPath(); c.ellipse(p.x, p.y + 10, 8, 4, 0, 0, Math.PI * 2); c.fill();

            // Uniforme
            c.fillStyle = p.team === 'player' ? (p.role === 'gk' ? '#ffee00' : '#00f0ff') : (p.role === 'gk' ? '#ffaa00' : '#ff1744');
            c.beginPath(); c.arc(p.x, p.y, 9, 0, Math.PI * 2); c.fill();

            // Cabeça
            c.fillStyle = '#ffd1a4';
            c.beginPath(); c.arc(p.x, p.y - 4, 5, 0, Math.PI * 2); c.fill();

            // Indicador de atleta controlado pelo jogador
            if (idx === s.controlledPlayer) {
                c.fillStyle = '#ffee00';
                c.beginPath();
                c.moveTo(p.x, p.y - 20);
                c.lineTo(p.x - 5, p.y - 28);
                c.lineTo(p.x + 5, p.y - 28);
                c.closePath();
                c.fill();
            }
        });

        // Sombra da bola no chão (diminui e fica mais suave conforme a bola sobe)
        const shadowRadius = Math.max(2, b.radius - b.z * 0.05);
        c.fillStyle = 'rgba(0, 0, 0, 0.4)';
        c.beginPath();
        c.ellipse(b.x, b.y, shadowRadius + 2, shadowRadius, 0, 0, Math.PI * 2);
        c.fill();

        // Bola 3D com brilho
        c.fillStyle = '#ffffff';
        c.beginPath();
        c.arc(b.x, b.y - b.z, b.radius, 0, Math.PI * 2);
        c.fill();
        c.fillStyle = '#000000';
        c.beginPath();
        c.arc(b.x, b.y - b.z, 2, 0, Math.PI * 2);
        c.fill();

        // Barra de Força de Chute
        if (s.isChargingShot) {
            const curP = s.players[s.controlledPlayer];
            c.fillStyle = 'rgba(0,0,0,0.7)';
            c.fillRect(curP.x - 20, curP.y - 34, 40, 6);
            c.fillStyle = s.shotPower > 80 ? '#ff1744' : '#00e676';
            c.fillRect(curP.x - 20, curP.y - 34, 40 * (s.shotPower / 100), 6);
        }

        // Placar e HUD Superior
        c.fillStyle = 'rgba(6, 7, 20, 0.88)';
        c.fillRect(0, 0, 640, 36);
        c.fillStyle = '#00f0ff';
        c.font = 'bold 13px Consolas, monospace';
        c.fillText(`PRO SOCCER // BRASIL [ ${s.scorePlayer} ] x [ ${s.scoreRival} ] RIVAL // ${(Math.floor(s.matchTime) % 90)}:00`, 20, 23);

        if (s.goalCelebration > 0) {
            c.fillStyle = '#ffee00';
            c.font = 'bold 36px Consolas, monospace';
            c.textAlign = 'center';
            c.fillText('GOOOOOOOOOOL!', 320, 220);
            c.textAlign = 'left';
        }
    }

    /* --------------------------------------------------------------------------
       7. VOLLEY PRO CHAMPIONS: SPIKE & DIG (VOLEIBOL PRO / SISTEMA 3 TOQUES)
       -------------------------------------------------------------------------- */
    initVolley() {
        this.state = {
            ball: { x: 180, y: 240, z: 120, vx: 120, vy: 0, vz: 50, radius: 6 },
            player1: { x: 160, y: 240, vx: 0, vy: 0, speed: 180, jumping: 0 },
            player2: { x: 260, y: 240, vx: 0, vy: 0, role: 'setter' },
            rivals: [
                { x: 420, y: 240, vx: 0, vy: 0 },
                { x: 500, y: 240, vx: 0, vy: 0 }
            ],
            touches: 0,
            scorePlayer: 0,
            scoreRival: 0,
            spikeTimer: 0,
            spikeCharged: 0,
            rally: 0
        };
    }

    updateVolley(dt) {
        const s = this.state;
        const b = s.ball;
        const p = s.player1;
        const keys = this.engine.keys;

        // Gravidade e Física parabólica da bola de vôlei
        b.vz -= 340 * dt;
        b.z += b.vz * dt;
        b.x += b.vx * dt;
        b.y += b.vy * dt;

        // Movimentação do atleta controlado
        let mx = 0, my = 0;
        if (keys['ArrowLeft'] || keys['KeyA']) mx -= 1;
        if (keys['ArrowRight'] || keys['KeyD']) mx += 1;
        if (keys['ArrowUp'] || keys['KeyW']) my -= 1;
        if (keys['ArrowDown'] || keys['KeyS']) my += 1;

        p.x += mx * p.speed * dt;
        p.y += my * p.speed * dt;
        p.x = Math.max(50, Math.min(300, p.x)); // Lado esquerdo da rede
        p.y = Math.max(80, Math.min(420, p.y));

        if (p.jumping > 0) p.jumping = Math.max(0, p.jumping - dt);

        // Rede no centro (X = 320)
        if (Math.abs(b.x - 320) < 10 && b.z < 85) {
            b.vx = -b.vx * 0.4;
            this.addScreenShake(3);
            if (window.retroAudio) window.retroAudio.playHit(260);
        }

        // Toque / Manchete do jogador ao entrar na sombra da bola
        const distToShadow = Math.hypot(p.x - b.x, p.y - b.y);
        if (distToShadow < 28 && b.z < 45 && b.z > 0 && b.vx < 0) {
            // Se apertar Cortada/Salto (X ou Botão X) perto da rede
            if (keys['KeyX'] && p.x > 220) {
                p.jumping = 0.5;
                b.vx = 380;
                b.vy = (Math.random() - 0.5) * 120;
                b.vz = -140; // Cortada potente para baixo!
                this.addScreenShake(6);
                this.createExplosion(b.x, b.y, '#ff9100', 16, 140);
                if (window.retroAudio) window.retroAudio.playHit(680);
            } else {
                // Manchete / Levantamento para o companheiro
                b.vx = 80;
                b.vy = (s.player2.y - b.y) * 1.5;
                b.vz = 260; // Ergue alto para armar cortada
                s.touches++;
                if (window.retroAudio) window.retroAudio.playHit(480);
            }
        }

        // Companheiro inteligente (Levantador)
        s.player2.y += (b.y - s.player2.y) * 3 * dt;
        if (Math.hypot(s.player2.x - b.x, s.player2.y - b.y) < 26 && b.z < 45 && b.z > 0) {
            b.vx = -40; // Ergue para trás para o jogador cortar
            b.vz = 280;
            if (window.retroAudio) window.retroAudio.playHit(420);
        }

        // IA do time rival do outro lado da rede (X > 320)
        s.rivals.forEach((riv, idx) => {
            if (b.vx > 0) {
                riv.y += (b.y - riv.y) * 3 * dt;
                riv.x += (Math.max(340, Math.min(580, b.x)) - riv.x) * 2 * dt;

                if (Math.hypot(riv.x - b.x, riv.y - b.y) < 28 && b.z < 45 && b.z > 0) {
                    b.vx = -220 - Math.random() * 80;
                    b.vy = (Math.random() - 0.5) * 160;
                    b.vz = 220;
                    if (window.retroAudio) window.retroAudio.playHit(450);
                }
            }
        });

        // Bola toca no chão (Ponto!)
        if (b.z <= 0) {
            b.z = 0;
            if (b.x < 320) {
                // Ponto do rival
                s.scoreRival++;
                this.engine.loseLife();
                if (window.retroAudio) window.retroAudio.playGameOver();
            } else {
                // Ponto do jogador!
                s.scorePlayer++;
                this.engine.addScore(300);
                this.addScreenShake(6);
                if (window.retroAudio) window.retroAudio.playPowerup();
            }
            // Reseta bola para novo saque
            b.x = 120; b.y = 240; b.z = 100; b.vx = 140; b.vy = (Math.random() - 0.5) * 60; b.vz = 180;
        }
    }

    renderVolley() {
        const c = this.ctx;
        const s = this.state;
        const b = s.ball;

        // Piso de madeira / Areia de Vôlei
        c.fillStyle = '#e5a65d';
        c.fillRect(0, 0, 640, 480);

        // Marcações da Quadra
        c.strokeStyle = '#ffffff';
        c.lineWidth = 3;
        c.strokeRect(40, 80, 560, 340);

        // Linhas de 3 metros (ataque)
        c.beginPath(); c.moveTo(220, 80); c.lineTo(220, 420); c.stroke();
        c.beginPath(); c.moveTo(420, 80); c.lineTo(420, 420); c.stroke();

        // Rede Central (X = 320)
        c.strokeStyle = '#222222';
        c.lineWidth = 4;
        c.beginPath(); c.moveTo(320, 60); c.lineTo(320, 440); c.stroke();
        c.strokeStyle = 'rgba(255,255,255,0.7)';
        c.lineWidth = 2;
        c.setLineDash([4, 4]);
        c.beginPath(); c.moveTo(320, 60); c.lineTo(320, 440); c.stroke();
        c.setLineDash([]);

        // Jogadores
        const drawVolleyPlayer = (x, y, color, isJumping = 0) => {
            const jumpOff = isJumping ? 18 : 0;
            c.fillStyle = 'rgba(0,0,0,0.3)';
            c.beginPath(); c.ellipse(x, y + 8, 8, 4, 0, 0, Math.PI * 2); c.fill();
            c.fillStyle = color;
            c.beginPath(); c.arc(x, y - jumpOff, 9, 0, Math.PI * 2); c.fill();
            c.fillStyle = '#ffd1a4';
            c.beginPath(); c.arc(x, y - jumpOff - 5, 5, 0, Math.PI * 2); c.fill();
        };

        drawVolleyPlayer(s.player1.x, s.player1.y, '#00f0ff', s.player1.jumping > 0);
        drawVolleyPlayer(s.player2.x, s.player2.y, '#00b0ff');
        drawVolleyPlayer(s.rivals[0].x, s.rivals[0].y, '#ff1744');
        drawVolleyPlayer(s.rivals[1].x, s.rivals[1].y, '#ff5252');

        // Sombra da bola no chão (guia visual essencial para a manchete)
        const shadowSize = Math.max(3, b.radius - b.z * 0.04);
        c.strokeStyle = '#00f0ff';
        c.lineWidth = 1.5;
        c.beginPath(); c.arc(b.x, b.y, 14, 0, Math.PI * 2); c.stroke();
        c.fillStyle = 'rgba(0,0,0,0.4)';
        c.beginPath(); c.arc(b.x, b.y, shadowSize, 0, Math.PI * 2); c.fill();

        // Bola de Vôlei
        c.fillStyle = '#ffee00';
        c.beginPath(); c.arc(b.x, b.y - b.z, b.radius, 0, Math.PI * 2); c.fill();
        c.strokeStyle = '#0055ff'; c.lineWidth = 1.5; c.stroke();

        // HUD Superior
        c.fillStyle = 'rgba(6, 7, 20, 0.88)';
        c.fillRect(0, 0, 640, 36);
        c.fillStyle = '#ff9100';
        c.font = 'bold 13px Consolas, monospace';
        c.fillText(`VOLLEY PRO // JOGADOR [ ${s.scorePlayer} ] x [ ${s.scoreRival} ] ADVERSÁRIO // SET 1`, 20, 23);
    }

    /* --------------------------------------------------------------------------
       8. SLAM DUNK PRO: STREET & ARENA (BASQUETE PRO / SHOT METER)
       -------------------------------------------------------------------------- */
    initBasket() {
        this.state = {
            player: { x: 220, y: 240, vx: 0, vy: 0, speed: 170, jumping: 0, dribblePulse: 0 },
            defender: { x: 380, y: 240, vx: 0, vy: 0 },
            ball: { x: 220, y: 240, z: 0, inFlight: false, vx: 0, vy: 0, vz: 0 },
            hoop: { x: 520, y: 240, z: 80, radius: 14 },
            shotMeter: 0,
            isChargingShot: false,
            shotScore: 0,
            shotClock: 24.0,
            feedbackText: '',
            feedbackTimer: 0
        };
    }

    updateBasket(dt) {
        const s = this.state;
        const p = s.player;
        const def = s.defender;
        const b = s.ball;
        const h = s.hoop;
        const keys = this.engine.keys;

        s.shotClock = Math.max(0, s.shotClock - dt);
        if (s.feedbackTimer > 0) s.feedbackTimer -= dt;

        p.dribblePulse += dt * 8;

        // Movimentação com bola
        let mx = 0, my = 0;
        if (keys['ArrowLeft'] || keys['KeyA']) mx -= 1;
        if (keys['ArrowRight'] || keys['KeyD']) mx += 1;
        if (keys['ArrowUp'] || keys['KeyW']) my -= 1;
        if (keys['ArrowDown'] || keys['KeyS']) my += 1;

        if (!s.isChargingShot && !b.inFlight) {
            p.x += mx * p.speed * dt;
            p.y += my * p.speed * dt;
            p.x = Math.max(60, Math.min(500, p.x));
            p.y = Math.max(90, Math.min(390, p.y));

            // Bola quicando no drible
            b.x = p.x + 12;
            b.y = p.y + 4;
            b.z = Math.abs(Math.sin(p.dribblePulse)) * 16;
        }

        // Defensor segue o jogador para contestar
        def.y += (p.y - def.y) * 2.5 * dt;
        def.x += (Math.max(p.x + 40, Math.min(480, p.x + 60)) - def.x) * 2 * dt;

        // Mecânica de Shot Meter (Segure e solte na janela verde)
        if (keys['Space'] || keys['KeyX'] || keys['KeyZ']) {
            s.isChargingShot = true;
            s.shotMeter += dt * 130;
            p.jumping = Math.min(22, p.jumping + dt * 45);
        } else if (s.isChargingShot) {
            // Soltou o botão de arremesso!
            s.isChargingShot = false;
            b.inFlight = true;

            const distToHoop = Math.hypot(h.x - p.x, h.y - p.y);
            const isDunk = distToHoop < 95; // Enterrada se estiver no garrafão

            if (isDunk) {
                // SLAM DUNK VIOLENTO!
                s.feedbackText = 'SLAM DUNK! ENTERRADA!';
                s.feedbackTimer = 2.0;
                b.x = h.x; b.y = h.y; b.z = h.z;
                s.shotScore += 2;
                this.addScreenShake(10);
                this.createExplosion(h.x, h.y, '#ff3d00', 25, 160);
                this.engine.addScore(400);
                if (window.retroAudio) window.retroAudio.playPowerup();
            } else {
                // Avaliação do Shot Meter (Zona Verde: 75% a 88%)
                const isGreen = s.shotMeter >= 75 && s.shotMeter <= 88;
                const isGood = s.shotMeter >= 65 && s.shotMeter <= 95;

                const angle = Math.atan2(h.y - p.y, h.x - p.x);
                b.vx = Math.cos(angle) * (distToHoop * 1.6);
                b.vy = Math.sin(angle) * (distToHoop * 1.6);
                b.vz = 260;

                if (isGreen) {
                    s.feedbackText = 'PERFECT! GREEN RELEASE! (3 PTS)';
                    s.feedbackTimer = 2.0;
                    s.shotScore += 3;
                    this.engine.addScore(600);
                    if (window.retroAudio) window.retroAudio.playPowerup();
                } else if (isGood) {
                    s.feedbackText = 'BOM ARREMESSO! (2 PTS)';
                    s.feedbackTimer = 2.0;
                    s.shotScore += 2;
                    this.engine.addScore(300);
                    if (window.retroAudio) window.retroAudio.playHit(520);
                } else {
                    s.feedbackText = 'ERROU O TIMING!';
                    s.feedbackTimer = 1.5;
                    b.vx += (Math.random() - 0.5) * 60;
                }
            }

            s.shotMeter = 0;
            p.jumping = 0;

            setTimeout(() => {
                b.inFlight = false;
                p.x = 200; p.y = 240;
                s.shotClock = 24.0;
            }, 1200);
        }

        // Voo da bola no ar
        if (b.inFlight) {
            b.vz -= 460 * dt;
            b.z += b.vz * dt;
            b.x += b.vx * dt;
            b.y += b.vy * dt;
            if (b.z <= 0) { b.z = 0; b.vz = -b.vz * 0.4; }
        }
    }

    renderBasket() {
        const c = this.ctx;
        const s = this.state;
        const p = s.player;
        const def = s.defender;
        const b = s.ball;
        const h = s.hoop;

        // Quadra de Madeira Envernizada
        c.fillStyle = '#b87333';
        c.fillRect(0, 0, 640, 480);

        // Faixas de taco de madeira
        c.fillStyle = '#c67d3d';
        for (let y = 60; y < 440; y += 18) {
            c.fillRect(40, y, 560, 9);
        }

        // Linhas da quadra
        c.strokeStyle = '#ffffff';
        c.lineWidth = 2.5;
        c.strokeRect(40, 60, 560, 380);

        // Garrafão e Linha de 3 pontos
        c.fillStyle = 'rgba(219, 68, 85, 0.35)';
        c.fillRect(420, 160, 180, 160);
        c.strokeRect(420, 160, 180, 160);

        c.beginPath();
        c.arc(420, 240, 60, Math.PI / 2, -Math.PI / 2);
        c.stroke();

        // Arco de 3 Pontos
        c.beginPath();
        c.arc(520, 240, 190, Math.PI / 2, -Math.PI / 2);
        c.stroke();

        // Tabela de Basquete e Aro com mola
        c.fillStyle = 'rgba(255,255,255,0.7)';
        c.fillRect(530, 205, 8, 70);
        c.strokeStyle = '#ff3d00';
        c.lineWidth = 3;
        c.beginPath(); c.arc(h.x, h.y, h.radius, 0, Math.PI * 2); c.stroke();

        // Rede do aro
        c.strokeStyle = '#ffffff';
        c.lineWidth = 1;
        c.beginPath();
        c.moveTo(h.x - 10, h.y); c.lineTo(h.x - 5, h.y + 16);
        c.lineTo(h.x + 5, h.y + 16); c.lineTo(h.x + 10, h.y);
        c.stroke();

        // Defensor
        c.fillStyle = '#333333';
        c.beginPath(); c.arc(def.x, def.y, 11, 0, Math.PI * 2); c.fill();
        c.fillStyle = '#ffd1a4';
        c.beginPath(); c.arc(def.x, def.y - 6, 6, 0, Math.PI * 2); c.fill();

        // Jogador com salto
        const jumpY = p.y - p.jumping;
        c.fillStyle = '#00f0ff';
        c.beginPath(); c.arc(p.x, jumpY, 11, 0, Math.PI * 2); c.fill();
        c.fillStyle = '#ffd1a4';
        c.beginPath(); c.arc(p.x, jumpY - 6, 6, 0, Math.PI * 2); c.fill();

        // Bola de Basquete
        c.fillStyle = '#ff6d00';
        c.beginPath(); c.arc(b.x, b.y - b.z, 7, 0, Math.PI * 2); c.fill();
        c.strokeStyle = '#000'; c.lineWidth = 1; c.stroke();

        // SHOT METER MODERNO (Estilo NBA 2K)
        if (s.isChargingShot) {
            c.save();
            c.translate(p.x + 24, jumpY - 10);
            c.fillStyle = '#222';
            c.fillRect(0, -35, 8, 70);

            // Zona Verde de Perfeição (Green Release)
            c.fillStyle = '#00e676';
            c.fillRect(0, -35 + 70 * 0.15, 8, 10);

            // Indicador que sobe
            const meterY = 35 - (s.shotMeter / 100) * 70;
            c.fillStyle = s.shotMeter >= 75 && s.shotMeter <= 88 ? '#00e676' : '#ffee00';
            c.fillRect(-2, Math.max(-35, Math.min(32, meterY)), 12, 4);
            c.restore();
        }

        // Feedback de texto (Green Release / Slam Dunk)
        if (s.feedbackTimer > 0) {
            c.fillStyle = s.feedbackText.includes('GREEN') || s.feedbackText.includes('SLAM') ? '#00e676' : '#ffee00';
            c.font = 'bold 20px Consolas, monospace';
            c.textAlign = 'center';
            c.fillText(s.feedbackText, 320, 160);
            c.textAlign = 'left';
        }

        // HUD Superior
        c.fillStyle = 'rgba(6, 7, 20, 0.88)';
        c.fillRect(0, 0, 640, 36);
        c.fillStyle = '#ff3d00';
        c.font = 'bold 13px Consolas, monospace';
        c.fillText(`SLAM DUNK PRO // PLACAR: ${s.shotScore} PTS // SHOT CLOCK: ${Math.ceil(s.shotClock)}s`, 20, 23);
    }

    /* --------------------------------------------------------------------------
       9. AETHELGARD: THE LOST KINGDOM (ACTION-RPG / AVENTURA ÉPICA)
       -------------------------------------------------------------------------- */
    initAdventure() {
        this.state = {
            hero: {
                x: 120, y: 240, hp: 100, maxHp: 100,
                vx: 0, vy: 0, speed: 170,
                facing: 1,
                attacking: 0, attackCombo: 0,
                rolling: 0, rollCooldown: 0,
                parrying: 0, parrySuccess: 0
            },
            boss: {
                x: 480, y: 240, hp: 350, maxHp: 350,
                state: 'idle', stateTimer: 1.5,
                attackTelegraph: null,
                telegraphTimer: 0,
                enraged: false
            },
            minions: [
                { x: 380, y: 150, hp: 30, maxHp: 30, attackTimer: 1.2 },
                { x: 380, y: 330, hp: 30, maxHp: 30, attackTimer: 1.8 }
            ],
            particlesMagma: []
        };
    }

    updateAdventure(dt) {
        const s = this.state;
        const h = s.hero;
        const boss = s.boss;
        const keys = this.engine.keys;
        const prev = this.engine.prevKeys;

        // Timers do Herói
        if (h.attacking > 0) h.attacking = Math.max(0, h.attacking - dt);
        if (h.rolling > 0) h.rolling = Math.max(0, h.rolling - dt);
        if (h.rollCooldown > 0) h.rollCooldown = Math.max(0, h.rollCooldown - dt);
        if (h.parrying > 0) h.parrying = Math.max(0, h.parrying - dt);
        if (h.parrySuccess > 0) h.parrySuccess = Math.max(0, h.parrySuccess - dt);

        // Movimentação do herói
        let mx = 0, my = 0;
        if (keys['ArrowLeft'] || keys['KeyA']) { mx -= 1; h.facing = -1; }
        if (keys['ArrowRight'] || keys['KeyD']) { mx += 1; h.facing = 1; }
        if (keys['ArrowUp'] || keys['KeyW']) my -= 1;
        if (keys['ArrowDown'] || keys['KeyS']) my += 1;

        // Esquiva / Dodge Roll (X ou Botão B)
        if ((keys['KeyX'] && !prev['KeyX']) && h.rollCooldown <= 0) {
            h.rolling = 0.28; // i-frames
            h.rollCooldown = 0.55;
            h.vx = (mx !== 0 ? mx : h.facing) * 360;
            h.vy = my * 360;
            this.createExplosion(h.x, h.y, '#ffffff', 8, 80);
            if (window.retroAudio) window.retroAudio.playJump();
        } else if (h.rolling <= 0) {
            h.vx = mx * h.speed;
            h.vy = my * h.speed;
        }

        h.x += h.vx * dt;
        h.y += h.vy * dt;
        h.x = Math.max(40, Math.min(600, h.x));
        h.y = Math.max(60, Math.min(430, h.y));

        // Ataque com Espada (Espaço/Z ou Botão A)
        if ((keys['Space'] && !prev['Space']) || (keys['KeyZ'] && !prev['KeyZ'])) {
            if (h.attacking <= 0) {
                h.attacking = 0.22;
                h.attackCombo = (h.attackCombo % 3) + 1;
                this.addScreenShake(3);
                if (window.retroAudio) window.retroAudio.playHit(600 + h.attackCombo * 100);

                // Dano no Boss se estiver no alcance do corte
                const distToBoss = Math.hypot(boss.x - h.x, boss.y - h.y);
                if (distToBoss < 55) {
                    const dmg = 15 * h.attackCombo;
                    boss.hp -= dmg;
                    this.createExplosion(boss.x, boss.y, '#e040fb', 12, 120);
                    this.engine.addScore(150);
                    if (boss.hp <= 0) {
                        this.addScreenShake(12);
                        this.createExplosion(boss.x, boss.y, '#ffee00', 40, 200);
                        this.engine.addScore(5000);
                        this.engine.advanceLevel();
                        this.initAdventure();
                        return;
                    }
                }

                // Dano nos minions
                s.minions.forEach((m, idx) => {
                    if (Math.hypot(m.x - h.x, m.y - h.y) < 45) {
                        m.hp -= 20;
                        this.createExplosion(m.x, m.y, '#ff1744', 8, 90);
                        if (m.hp <= 0) s.minions.splice(idx, 1);
                    }
                });
            }
        }

        // Escudo / Parry (C ou Botão X/LB)
        if (keys['KeyC'] || keys['KeyB']) {
            h.parrying = 0.2;
        }

        // IA Tática do Boss "Guardião Vulcânico"
        boss.stateTimer -= dt;
        if (boss.stateTimer <= 0) {
            boss.stateTimer = Math.random() * 2 + 1.2;
            // Prepara ataque em área telegrafado
            boss.attackTelegraph = { x: h.x, y: h.y, radius: 45 };
            boss.telegraphTimer = 0.8;
        }

        if (boss.attackTelegraph) {
            boss.telegraphTimer -= dt;
            if (boss.telegraphTimer <= 0) {
                // Explosão de Magma no local telegrafado!
                const t = boss.attackTelegraph;
                this.addScreenShake(7);
                this.createExplosion(t.x, t.y, '#ff3d00', 25, 170);
                if (window.retroAudio) window.retroAudio.playExplosion();

                // Verifica se o herói foi atingido
                if (Math.hypot(h.x - t.x, h.y - t.y) < t.radius && h.rolling <= 0) {
                    if (h.parrying > 0) {
                        // PARRY PERFEITO!
                        h.parrySuccess = 0.5;
                        this.addScreenShake(10);
                        this.createExplosion(h.x, h.y, '#ffffff', 20, 160);
                        boss.hp -= 30; // Contra-ataque de parry
                        if (window.retroAudio) window.retroAudio.playPowerup();
                    } else {
                        h.hp -= 25;
                        if (h.hp <= 0) {
                            this.engine.loseLife();
                            h.hp = h.maxHp;
                        }
                    }
                }
                boss.attackTelegraph = null;
            }
        }
    }

    renderAdventure() {
        const c = this.ctx;
        const s = this.state;
        const h = s.hero;
        const boss = s.boss;

        // Dungeon de Pedra Escura / Salão do Trono
        c.fillStyle = '#0a0914';
        c.fillRect(0, 0, 640, 480);

        // Piso de lajotas antigas
        c.strokeStyle = '#1a1829';
        c.lineWidth = 1;
        for (let x = 40; x < 600; x += 40) {
            for (let y = 60; y < 440; y += 40) {
                c.strokeRect(x, y, 40, 40);
            }
        }

        // Telegrafia de ataque do Boss (círculo vermelho no chão que explode)
        if (boss.attackTelegraph) {
            const t = boss.attackTelegraph;
            c.fillStyle = 'rgba(255, 61, 0, 0.25)';
            c.beginPath(); c.arc(t.x, t.y, t.radius, 0, Math.PI * 2); c.fill();
            c.strokeStyle = '#ff3d00';
            c.lineWidth = 2;
            c.stroke();
        }

        // Minions
        s.minions.forEach(m => {
            c.fillStyle = '#ff1744';
            c.beginPath(); c.arc(m.x, m.y, 10, 0, Math.PI * 2); c.fill();
        });

        // Boss (Guardião Vulcânico)
        c.save();
        c.translate(boss.x, boss.y);
        c.fillStyle = '#e040fb';
        c.shadowColor = '#e040fb';
        c.shadowBlur = 15;
        c.beginPath(); c.arc(0, 0, 26, 0, Math.PI * 2); c.fill();
        c.fillStyle = '#ff3d00';
        c.fillRect(-10, -10, 20, 20);
        c.restore();

        // Herói
        c.save();
        c.translate(h.x, h.y);
        c.fillStyle = h.rolling > 0 ? '#ffffff' : (h.parrySuccess > 0 ? '#ffee00' : '#00f0ff');
        c.beginPath(); c.arc(0, 0, 11, 0, Math.PI * 2); c.fill();

        // Arco da espada
        if (h.attacking > 0) {
            c.strokeStyle = '#e040fb';
            c.lineWidth = 4;
            c.beginPath();
            c.arc(h.facing * 14, 0, 24, -Math.PI / 2, Math.PI / 2);
            c.stroke();
        }

        // Escudo ativo
        if (h.parrying > 0) {
            c.strokeStyle = '#00f0ff';
            c.lineWidth = 3;
            c.beginPath(); c.arc(h.facing * 12, 0, 14, -Math.PI / 3, Math.PI / 3); c.stroke();
        }
        c.restore();

        // Barra de Vida do Boss no Topo
        c.fillStyle = 'rgba(6, 7, 20, 0.88)';
        c.fillRect(0, 0, 640, 46);
        c.fillStyle = '#e040fb';
        c.font = 'bold 12px Consolas, monospace';
        c.fillText('GUARDIÃO DAS CINZAS (CHEFE)', 220, 20);

        const bossHpRatio = Math.max(0, boss.hp / boss.maxHp);
        c.fillStyle = '#331122';
        c.fillRect(220, 26, 200, 10);
        c.fillStyle = '#e040fb';
        c.fillRect(220, 26, 200 * bossHpRatio, 10);

        // Barra de Vida do Herói
        c.fillStyle = '#00f0ff';
        c.fillText(`HP: ${h.hp}/${h.maxHp}`, 20, 26);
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
            case 'modern_soccer': this.updateSoccer(dt); break;
            case 'modern_volley': this.updateVolley(dt); break;
            case 'modern_basket': this.updateBasket(dt); break;
            case 'modern_adventure': this.updateAdventure(dt); break;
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
            case 'modern_soccer': this.renderSoccer(); break;
            case 'modern_volley': this.renderVolley(); break;
            case 'modern_basket': this.renderBasket(); break;
            case 'modern_adventure': this.renderAdventure(); break;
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
