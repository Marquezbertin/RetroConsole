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

    /* Campeonato: adversario, liga e dificuldade da partida atual. */
    champContext(sport) {
        if (window.retroChampionship) {
            try {
                return window.retroChampionship.beginMatch(sport);
            } catch (error) {
                // Sem campeonato o jogo continua como amistoso.
            }
        }
        return {
            difficulty: 1,
            tierIndex: 0,
            tierName: 'AMISTOSO',
            stage: 'group',
            opponentName: 'ADVERSÁRIO',
            opponentShort: 'ADV',
            roundLabel: ''
        };
    }

    /* Registra o resultado e deixa a copa pronta para o próximo jogo. */
    champEndMatch(sport, playerScore, opponentScore, opponentName) {
        if (!window.retroChampionship) return null;
        const cfg = { win: 'win', loss: 'loss', draw: 'draw' };
        let outcome = cfg.loss;
        if (playerScore > opponentScore) outcome = cfg.win;
        else if (playerScore === opponentScore) outcome = cfg.draw;
        try {
            return window.retroChampionship.endMatch(sport, {
                playerScore: playerScore,
                opponentScore: opponentScore,
                opponentName: opponentName,
                outcome: outcome
            });
        } catch (error) {
            return null;
        }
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
        const champ = this.champContext('soccer');
        this.state = {
            ball: {
                x: 320, y: 240, z: 0,
                vx: 0, vy: 0, vz: 0,
                radius: 5,
                lastTouchedBy: 'player'
            },
            field: {
                left: 48, right: 592, top: 62, bottom: 438,
                goalTop: 205, goalBottom: 295, goalHeight: 46,
                postRadius: 3
            },
            scorePlayer: 0,
            scoreRival: 0,
            half: 1,
            matchSeconds: 0, // 0 a 2700 (45:00) e 2700 a 5400 (90:00)
            shotPower: 0,
            isChargingShot: false,
            controlledPlayer: 3,
            stateBanner: 'KICKOFF - 1º TEMPO',
            stateBannerTimer: 1.6,
            restartPhase: 'kickoff', // kickoff, play, throwin, goalkick, ended
            passCooldown: 0,
            difficulty: champ.difficulty,
            opponentName: champ.opponentName,
            opponentShort: champ.opponentShort,
            tierName: champ.tierName,
            roundLabel: champ.roundLabel,
            matchReported: false,
            players: [
                // TIME DO JOGADOR (Brasil Neon / Azul e Dourado)
                { id: 'p_gk', x: 74, y: 250, vx: 0, vy: 0, team: 'player', role: 'gk', num: 1, base: { x: 74, y: 250 }, diveTimer: 0, diveTargetY: 250 },
                { id: 'p_def1', x: 170, y: 160, vx: 0, vy: 0, team: 'player', role: 'def', num: 3, base: { x: 170, y: 160 } },
                { id: 'p_def2', x: 170, y: 340, vx: 0, vy: 0, team: 'player', role: 'def', num: 4, base: { x: 170, y: 340 } },
                { id: 'p_mid', x: 260, y: 250, vx: 0, vy: 0, team: 'player', role: 'mid', num: 8, base: { x: 260, y: 250 } },
                { id: 'p_att1', x: 340, y: 190, vx: 0, vy: 0, team: 'player', role: 'att', num: 10, base: { x: 340, y: 190 } },
                { id: 'p_att2', x: 340, y: 310, vx: 0, vy: 0, team: 'player', role: 'att', num: 9, base: { x: 340, y: 310 } },

                // TIME RIVAL (Vermelho e Prata)
                { id: 'r_gk', x: 566, y: 250, vx: 0, vy: 0, team: 'rival', role: 'gk', num: 1, base: { x: 566, y: 250 }, diveTimer: 0, diveTargetY: 250 },
                { id: 'r_def1', x: 470, y: 160, vx: 0, vy: 0, team: 'rival', role: 'def', num: 2, base: { x: 470, y: 160 } },
                { id: 'r_def2', x: 470, y: 340, vx: 0, vy: 0, team: 'rival', role: 'def', num: 6, base: { x: 470, y: 340 } },
                { id: 'r_mid', x: 380, y: 250, vx: 0, vy: 0, team: 'rival', role: 'mid', num: 5, base: { x: 380, y: 250 } },
                { id: 'r_att1', x: 300, y: 190, vx: 0, vy: 0, team: 'rival', role: 'att', num: 7, base: { x: 300, y: 190 } },
                { id: 'r_att2', x: 300, y: 310, vx: 0, vy: 0, team: 'rival', role: 'att', num: 11, base: { x: 300, y: 310 } }
            ]
        };
    }

    updateSoccer(dt) {
        const s = this.state;
        const b = s.ball;
        const f = s.field;
        const keys = this.engine.keys;
        const prev = this.engine.prevKeys;

        // Botões individuais do controle: sem isto o botão X acionava ao mesmo
        // tempo o chute (KeyX) e o lançamento alto (KeyC) na mapeagem do motor.
        const pad = this.engine.padButtons || {};
        const prevPad = this.engine.prevPadButtons || {};
        const kb = this.engine.keyboardKeys || {};
        const padPress = name => !!pad[name] && !prevPad[name];
        const shotHeld = !!(kb['KeyX'] || pad.x || pad.lb);
        const loftPressed = !!((kb['KeyC'] && !prev['KeyC']) || padPress('b') || padPress('y'));
        const passPressed = padPress('a') || (keys['Space'] && !prev['Space']) || (keys['KeyZ'] && !prev['KeyZ']);
        const sprintHeld = !!(kb['ShiftLeft'] || kb['KeyV'] || pad.rt || pad.lt);

        // FIM DE JOGO: aviso permanente e jogada congelada (X/SELECT reinicia)
        if (s.restartPhase === 'ended') return;

        // PARADAS DE JOGO (gol, lateral, tiro de meta, intervalo, kickoff):
        // congelam a jogada e o relógio até o tempo do aviso terminar. Sem isto
        // a bola continuava rolando durante a comemoração e o relógio não parava.
        if (s.stateBannerTimer > 0) {
            s.stateBannerTimer -= dt;
            if (s.stateBannerTimer <= 0) {
                s.stateBannerTimer = 0;
                if (s.restartPhase !== 'ended') s.restartPhase = 'play';
            } else {
                s.isChargingShot = false;
                s.shotPower = 0;
                return;
            }
        }

        // Cronômetro oficial de 90 minutos (2 tempos de 45 min)
        if (s.restartPhase === 'play') {
            s.matchSeconds += dt * 38; // ~2.3 minutos reais para 90 minutos de partida
            if (s.half === 1 && s.matchSeconds >= 2700) {
                s.matchSeconds = 2700;
                s.half = 2;
                s.stateBanner = 'INTERVALO DE JOGO - 45:00';
                s.stateBannerTimer = 3.0;
                s.restartPhase = 'kickoff';
                b.x = 320; b.y = 250; b.z = 0; b.vx = 0; b.vy = 0; b.vz = 0;
            } else if (s.half === 2 && s.matchSeconds >= 5400) {
                s.matchSeconds = 5400;
                s.restartPhase = 'ended';
                s.stateBannerTimer = 9999;
                if (!s.matchReported) {
                    s.matchReported = true;
                    this.champEndMatch('soccer', s.scorePlayer, s.scoreRival, s.opponentName);
                }
                if (s.scorePlayer > s.scoreRival) {
                    s.stateBanner = 'VITORIA DO BRASIL!';
                    this.engine.triggerVictory();
                } else if (s.scorePlayer < s.scoreRival) {
                    s.stateBanner = 'DERROTA NO CAMPO';
                    this.engine.triggerGameOver();
                } else {
                    s.stateBanner = 'EMPATE!  X  APITO FINAL';
                    this.engine.triggerVictory();
                }
                return;
            }
        }

        if (s.passCooldown > 0) s.passCooldown -= dt;

        // FÍSICA REALISTA 3D DA BOLA (Gravidade, atrito do gramado e quiques)
        b.vz -= 450 * dt;
        b.z += b.vz * dt;
        if (b.z <= 0) {
            b.z = 0;
            if (Math.abs(b.vz) > 40) {
                b.vz = -b.vz * 0.48; // Perda de energia cinética no quique
                if (window.retroAudio) window.retroAudio.playHit(280);
            } else {
                b.vz = 0;
            }
            b.vx *= 0.945; // Atrito com a grama
            b.vy *= 0.945;
        }

        b.x += b.vx * dt;
        b.y += b.vy * dt;

        // COLISÃO COM TRAVES (Postes superior e inferior de cada gol)
        const posts = [
            { x: f.left, y: f.goalTop }, { x: f.left, y: f.goalBottom },
            { x: f.right, y: f.goalTop }, { x: f.right, y: f.goalBottom }
        ];
        posts.forEach(p => {
            const dp = Math.hypot(b.x - p.x, b.y - p.y);
            if (dp < f.postRadius + b.radius && b.z < f.goalHeight) {
                const nx = (b.x - p.x) / (dp || 1);
                const ny = (b.y - p.y) / (dp || 1);
                b.vx = nx * Math.abs(b.vx) * 1.2;
                b.vy = ny * Math.abs(b.vy) * 1.2;
                this.addScreenShake(5);
                this.createExplosion(b.x, b.y, '#ffffff', 8, 80);
                if (window.retroAudio) window.retroAudio.playHit(750); // Som metálico de trave!
            }
        });

        // REGRAS REAIS DE GOL (Checagem exata da linha fatal entre as traves e abaixo do travessão)
        const isInsideGoalY = (b.y > f.goalTop + 4 && b.y < f.goalBottom - 4);
        const isUnderCrossbar = (b.z < f.goalHeight - 2);

        if (isInsideGoalY && isUnderCrossbar && s.restartPhase === 'play') {
            // Gol na meta da direita (Gol do Jogador)
            if (b.x >= f.right + 6) {
                s.scorePlayer++;
                s.stateBanner = 'GOOOOOOOOOOL! DO BRASIL!';
                s.stateBannerTimer = 3.2;
                s.restartPhase = 'kickoff';
                this.addScreenShake(12);
                this.createExplosion(b.x, b.y, '#00e676', 40, 220);
                this.engine.addScore(1000);
                if (window.retroAudio) window.retroAudio.playPowerup();
                b.vx = 0; b.vy = 0; b.vz = 0;
                b.x = 320; b.y = 250; b.z = 0;
                return;
            }
            // Gol na meta da esquerda (Gol do Rival)
            else if (b.x <= f.left - 6) {
                s.scoreRival++;
                s.stateBanner = 'GOL DO ADVERSÁRIO!';
                s.stateBannerTimer = 3.0;
                s.restartPhase = 'kickoff';
                this.addScreenShake(9);
                this.createExplosion(b.x, b.y, '#ff1744', 35, 180);
                if (window.retroAudio) window.retroAudio.playGameOver();
                b.vx = 0; b.vy = 0; b.vz = 0;
                b.x = 320; b.y = 250; b.z = 0;
                return;
            }
        }

        // LINHAS LATERAIS E DE FUNDO (Regras de Bola Fora, incluindo chute por cima do travessão)
        if (s.restartPhase === 'play') {
            // Linhas laterais (cima e baixo)
            if (b.y < f.top || b.y > f.bottom) {
                b.y = b.y < f.top ? f.top + 4 : f.bottom - 4;
                b.vx = 0; b.vy = 0; b.vz = 0;
                s.stateBanner = 'LATERAL';
                s.stateBannerTimer = 1.4;
                s.restartPhase = 'throwin';
                return;
            }
            // Linhas de fundo (fora do gol ou por cima do travessão)
            else if (b.x < f.left && (!isInsideGoalY || (!isUnderCrossbar && b.x <= f.left - 6))) {
                b.x = f.left + 18; b.y = 250; b.z = 0; b.vx = 0; b.vy = 0; b.vz = 0;
                s.stateBanner = !isUnderCrossbar && isInsideGoalY ? 'POR CIMA! TIRO DE META' : 'TIRO DE META';
                s.stateBannerTimer = 1.4;
                s.restartPhase = 'goalkick';
                return;
            } else if (b.x > f.right && (!isInsideGoalY || (!isUnderCrossbar && b.x >= f.right + 6))) {
                b.x = f.right - 18; b.y = 250; b.z = 0; b.vx = 0; b.vy = 0; b.vz = 0;
                s.stateBanner = !isUnderCrossbar && isInsideGoalY ? 'POR CIMA! TIRO DE META' : 'TIRO DE META';
                s.stateBannerTimer = 1.4;
                s.restartPhase = 'goalkick';
                return;
            }
        }

        // SELEÇÃO INTELIGENTE DO ATLETA CONTROLADO (Atleta do jogador mais próximo da bola)
        let minD = Infinity;
        let candidateIdx = s.controlledPlayer;
        s.players.forEach((p, idx) => {
            if (p.team === 'player' && p.role !== 'gk') {
                const dist = Math.hypot(p.x - b.x, p.y - b.y);
                if (dist < minD) {
                    minD = dist;
                    candidateIdx = idx;
                }
            }
        });
        s.controlledPlayer = candidateIdx;
        const cp = s.players[s.controlledPlayer];

        // MOVIMENTAÇÃO DO ATLETA DO JOGADOR
        let mx = 0, my = 0;
        if (keys['ArrowLeft'] || keys['KeyA']) mx -= 1;
        if (keys['ArrowRight'] || keys['KeyD']) mx += 1;
        if (keys['ArrowUp'] || keys['KeyW']) my -= 1;
        if (keys['ArrowDown'] || keys['KeyS']) my += 1;

        if (mx !== 0 && my !== 0) { mx *= 0.7071; my *= 0.7071; }
        if (mx !== 0 || my !== 0) { cp.facingX = mx; cp.facingY = my; }
        else if (cp.facingX === undefined) { cp.facingX = 1; cp.facingY = 0; }

        const isSprint = sprintHeld;
        const moveSpeed = isSprint ? 175 : 125;

        cp.vx = mx * moveSpeed;
        cp.vy = my * moveSpeed;
        cp.x += cp.vx * dt;
        cp.y += cp.vy * dt;

        // Mantém jogador dentro das 4 linhas do campo
        cp.x = Math.max(f.left + 5, Math.min(f.right - 5, cp.x));
        cp.y = Math.max(f.top + 5, Math.min(f.bottom - 5, cp.y));

        // CONDUÇÃO DE BOLA REALISTA (Drible dinâmico)
        const distToBall = Math.hypot(cp.x - b.x, cp.y - b.y);
        const playerHasBall = distToBall < 18 && b.z < 20;

        if (playerHasBall && !s.isChargingShot) {
            b.lastTouchedBy = 'player';
            // Conduz a bola à frente do corpo na direção do movimento
            const pushDirX = (mx !== 0 || my !== 0) ? cp.facingX : 1;
            const pushDirY = (mx !== 0 || my !== 0) ? cp.facingY : 0;
            b.x += (cp.x + pushDirX * 13 - b.x) * 12 * dt;
            b.y += (cp.y + pushDirY * 13 - b.y) * 12 * dt;
            b.vx = cp.vx;
            b.vy = cp.vy;
        }

        // SISTEMA DE CHUTE PROFISSIONAL (Mira manual direcionada + barra de força)
        // O chute vai EXATAMENTE na direção apontada pelo jogador!
        if (shotHeld && playerHasBall) {
            s.isChargingShot = true;
            s.shotPower = Math.min(100, s.shotPower + dt * 150);
        } else if (s.isChargingShot) {
            // Soltou o botão de chute!
            s.isChargingShot = false;
            b.lastTouchedBy = 'player';

            // Direção do chute: usa a mira do jogador (onde ele está apontando no direcional)
            let shootDirX = cp.facingX || 1;
            let shootDirY = cp.facingY || 0;

            // Se o jogador estiver virado pro campo de ataque, permite leve indução para os cantos
            if (shootDirX > 0.3) {
                // Mira no canto dependendo se segurou Cima ou Baixo
                if (keys['ArrowUp'] || keys['KeyW']) shootDirY = -0.35;
                else if (keys['ArrowDown'] || keys['KeyS']) shootDirY = 0.35;
            }

            const norm = Math.hypot(shootDirX, shootDirY) || 1;
            shootDirX /= norm;
            shootDirY /= norm;

            // Força proporcional à barra
            const powerRatio = s.shotPower / 100;
            const shootSpeed = 220 + powerRatio * 380;
            b.vx = shootDirX * shootSpeed;
            b.vy = shootDirY * shootSpeed;
            // Se segurar muito (mais de 90%), isola por cima do travessão!
            b.vz = powerRatio > 0.92 ? 260 : (40 + powerRatio * 140);

            s.shotPower = 0;
            this.addScreenShake(4);
            if (window.retroAudio) window.retroAudio.playHit(620);
        }

        // SISTEMA DE PASSE INTELIGENTE (Espaço/Z ou Botão A)
        if (passPressed) {
            if (playerHasBall && s.passCooldown <= 0) {
                s.passCooldown = 0.35;
                b.lastTouchedBy = 'player';

                // Encontra melhor companheiro na direção apontada
                let bestTarget = null;
                let bestScore = -Infinity;

                s.players.forEach(other => {
                    if (other.team === 'player' && other !== cp && other.role !== 'gk') {
                        const dx = other.x - cp.x;
                        const dy = other.y - cp.y;
                        const dist = Math.hypot(dx, dy);
                        const dot = (dx / (dist || 1)) * cp.facingX + (dy / (dist || 1)) * cp.facingY;
                        const score = dot * 1000 - dist;
                        if (score > bestScore) {
                            bestScore = score;
                            bestTarget = other;
                        }
                    }
                });

                if (bestTarget) {
                    const passDist = Math.hypot(bestTarget.x - b.x, bestTarget.y - b.y);
                    const passSpeed = Math.max(240, Math.min(390, passDist * 2.2));
                    const angle = Math.atan2(bestTarget.y - b.y, bestTarget.x - b.x);
                    b.vx = Math.cos(angle) * passSpeed;
                    b.vy = Math.sin(angle) * passSpeed;
                    b.vz = 20;
                    if (window.retroAudio) window.retroAudio.playHit(420);
                }
            }
        }

        // LANÇAMENTO LONGO / CRUZAMENTO EM ARCO (C ou Botão B)
        if (loftPressed) {
            if (playerHasBall) {
                b.lastTouchedBy = 'player';
                b.vx = (cp.facingX || 1) * 310;
                b.vy = (cp.facingY || 0) * 310;
                b.vz = 240; // Arco parabólico alto
                if (window.retroAudio) window.retroAudio.playHit(540);
            }
        }

        // IA TÁTICA DOS ATLETAS E GOLEIROS PROFISSIONAIS
        s.players.forEach((p, idx) => {
            if (idx === s.controlledPlayer) return;

                // IA tática com dificuldade da copa (1 a 4)
                const diff = s.difficulty || 1;
                const rivalSpeed = 105 + diff * 13;
                const pressRange = 112 + diff * 20;
                const tackleChance = 0.40 + diff * 0.07;
                const gkTrackSpeed = 4.2 + diff * 0.45;
                const gkReach = 24 + diff * 1.4;
                const cornerWindow = 18 - (diff - 1) * 2;

                // GOLEIRO DO JOGADOR
                if (p.team === 'player' && p.role === 'gk') {
                    // Posiciona-se cobrindo o ângulo
                    const targetY = Math.max(f.goalTop + 14, Math.min(f.goalBottom - 14, b.y));
                    p.y += (targetY - p.y) * 4.5 * dt;

                    // Defesa / Espalmada
                    const dGk = Math.hypot(p.x - b.x, p.y - b.y);
                    if (dGk < 24 && b.z < 45) {
                        b.vx = Math.abs(b.vx) * 0.7 + 120;
                        b.vy = (Math.random() - 0.5) * 140;
                        b.vz = 60;
                        if (window.retroAudio) window.retroAudio.playHit(480);
                    }
                }
                // GOLEIRO RIVAL PROFISSIONAL
                else if (p.team === 'rival' && p.role === 'gk') {
                    // Fecha o ângulo na trave da direita
                    const targetY = Math.max(f.goalTop + 14, Math.min(f.goalBottom - 14, b.y));
                    p.y += (targetY - p.y) * gkTrackSpeed * dt;

                    // Se o chute vier na direção do gol, o goleiro tenta a defesa
                    const dRivalGk = Math.hypot(p.x - b.x, p.y - b.y);
                    if (dRivalGk < gkReach && b.z < 45) {
                        // Se chute for muito forte e no cantinho, tem chance de gol legítimo!
                        const isCornerShot = (b.y < f.goalTop + cornerWindow || b.y > f.goalBottom - cornerWindow)
                            && Math.abs(b.vx) > 360;
                        if (!isCornerShot) {
                            // DEFESAÇA DO GOLEIRO!
                            b.vx = -Math.abs(b.vx) * 0.7 - 120;
                            b.vy = (Math.random() - 0.5) * 160;
                            b.vz = 70;
                            this.addScreenShake(3);
                            if (window.retroAudio) window.retroAudio.playHit(520);
                        }
                    }
                }
                // ATLETAS DE LINHA DO JOGADOR (Apoio e desmarcação tática)
                else if (p.team === 'player') {
                    const shiftX = (b.x - 320) * 0.45;
                    const shiftY = (b.y - 250) * 0.35;
                    const tx = p.base.x + shiftX;
                    const ty = p.base.y + shiftY;
                    p.x += (tx - p.x) * 2.2 * dt;
                    p.y += (ty - p.y) * 2.2 * dt;
                }
                // ATLETAS DO TIME RIVAL (Marcação tática, perseguição e contra-ataque)
                else if (p.team === 'rival') {
                    const distBallRival = Math.hypot(p.x - b.x, p.y - b.y);

                    // O rival mais próximo vai na bola tentar desarmar
                    if (distBallRival < pressRange && b.x > 180) {
                        const ang = Math.atan2(b.y - p.y, b.x - p.x);
                        p.x += Math.cos(ang) * rivalSpeed * dt;
                        p.y += Math.sin(ang) * rivalSpeed * dt;

                        // Desarme
                        if (distBallRival < 18 && b.z < 20 && Math.random() < tackleChance) {
                        b.lastTouchedBy = 'rival';
                        const clearAngle = Math.atan2(250 - p.y, f.left - p.x);
                        b.vx = Math.cos(clearAngle) * 280;
                        b.vy = Math.sin(clearAngle) * 280;
                        b.vz = 50;
                        if (window.retroAudio) window.retroAudio.playHit(340);
                    }
                } else {
                    // Mantém formação tática
                    const shiftX = (b.x - 320) * 0.4;
                    const shiftY = (b.y - 250) * 0.3;
                    p.x += (p.base.x + shiftX - p.x) * 2.0 * dt;
                    p.y += (p.base.y + shiftY - p.y) * 2.0 * dt;
                }
            }
        });
    }

    renderSoccer() {
        const c = this.ctx;
        const s = this.state;
        const f = s.field;
        const b = s.ball;

        // Gramado com listras verticais cortadas em dois tons de verde
        c.fillStyle = '#17692b';
        c.fillRect(0, 0, 640, 480);

        const stripeWidth = 48;
        c.fillStyle = '#1f7d35';
        for (let x = f.left; x < f.right; x += stripeWidth * 2) {
            c.fillRect(x, f.top, stripeWidth, f.bottom - f.top);
        }

        // Linhas de campo brancas nítidas
        c.strokeStyle = 'rgba(255, 255, 255, 0.85)';
        c.lineWidth = 2;
        c.strokeRect(f.left, f.top, f.right - f.left, f.bottom - f.top);

        // Meio de Campo e Círculo Central
        c.beginPath();
        c.moveTo(320, f.top); c.lineTo(320, f.bottom);
        c.stroke();
        c.beginPath(); c.arc(320, 250, 52, 0, Math.PI * 2); c.stroke();
        c.fillStyle = '#fff'; c.beginPath(); c.arc(320, 250, 3, 0, Math.PI * 2); c.fill();

        // Grandes Áreas
        c.strokeRect(f.left, 155, 85, 190);
        c.strokeRect(f.right - 85, 155, 85, 190);

        // Pequenas Áreas
        c.strokeRect(f.left, 195, 35, 110);
        c.strokeRect(f.right - 35, 195, 35, 110);

        // Traves com postes brancos e redes quadriculadas
        c.fillStyle = 'rgba(255, 255, 255, 0.25)';
        c.fillRect(f.left - 24, f.goalTop, 24, f.goalBottom - f.goalTop);
        c.fillRect(f.right, f.goalTop, 24, f.goalBottom - f.goalTop);
        c.strokeStyle = '#ffffff';
        c.strokeRect(f.left - 24, f.goalTop, 24, f.goalBottom - f.goalTop);
        c.strokeRect(f.right, f.goalTop, 24, f.goalBottom - f.goalTop);

        // Postes
        c.fillStyle = '#ffffff';
        c.beginPath(); c.arc(f.left, f.goalTop, f.postRadius, 0, Math.PI * 2); c.fill();
        c.beginPath(); c.arc(f.left, f.goalBottom, f.postRadius, 0, Math.PI * 2); c.fill();
        c.beginPath(); c.arc(f.right, f.goalTop, f.postRadius, 0, Math.PI * 2); c.fill();
        c.beginPath(); c.arc(f.right, f.goalBottom, f.postRadius, 0, Math.PI * 2); c.fill();

        // Atletas em campo
        s.players.forEach((p, idx) => {
            // Sombra do atleta no solo
            c.fillStyle = 'rgba(0, 0, 0, 0.35)';
            c.beginPath(); c.ellipse(p.x, p.y + 9, 8, 4, 0, 0, Math.PI * 2); c.fill();

            // Camisa do Time
            if (p.team === 'player') {
                c.fillStyle = p.role === 'gk' ? '#ffd600' : '#00e5ff'; // Brasil / Azul Neon
            } else {
                c.fillStyle = p.role === 'gk' ? '#ff9100' : '#ff1744'; // Rival / Vermelho
            }
            c.beginPath(); c.arc(p.x, p.y, 9, 0, Math.PI * 2); c.fill();

            // Cabeça
            c.fillStyle = '#ffd1a4';
            c.beginPath(); c.arc(p.x, p.y - 4, 5, 0, Math.PI * 2); c.fill();

            // Indicador no atleta controlado pelo usuário
            if (idx === s.controlledPlayer) {
                c.fillStyle = '#ffee00';
                c.beginPath();
                c.moveTo(p.x, p.y - 18);
                c.lineTo(p.x - 5, p.y - 26);
                c.lineTo(p.x + 5, p.y - 26);
                c.closePath();
                c.fill();
            }
        });

        // Sombra da bola no chão (proporcional à altura Z)
        const shadowSize = Math.max(2, b.radius - b.z * 0.04);
        c.fillStyle = 'rgba(0, 0, 0, 0.45)';
        c.beginPath();
        c.ellipse(b.x, b.y, shadowSize + 2, shadowSize, 0, 0, Math.PI * 2);
        c.fill();

        // Bola de Futebol 3D
        c.fillStyle = '#ffffff';
        c.beginPath();
        c.arc(b.x, b.y - b.z, b.radius, 0, Math.PI * 2);
        c.fill();
        c.fillStyle = '#111111';
        c.beginPath();
        c.arc(b.x, b.y - b.z, 2, 0, Math.PI * 2);
        c.fill();

        // Barra de Potência de Chute
        if (s.isChargingShot) {
            const cp = s.players[s.controlledPlayer];
            c.fillStyle = 'rgba(0, 0, 0, 0.75)';
            c.fillRect(cp.x - 22, cp.y - 32, 44, 7);
            c.fillStyle = s.shotPower > 85 ? '#ff1744' : (s.shotPower > 60 ? '#ffee00' : '#00e676');
            c.fillRect(cp.x - 22, cp.y - 32, 44 * (s.shotPower / 100), 7);
        }

        // Radar Tático no Rodapé
        c.fillStyle = 'rgba(10, 20, 15, 0.85)';
        c.fillRect(260, 444, 120, 32);
        c.strokeStyle = 'rgba(255, 255, 255, 0.4)';
        c.strokeRect(260, 444, 120, 32);

        s.players.forEach(p => {
            const rx = 260 + (p.x / 640) * 120;
            const ry = 444 + (p.y / 480) * 32;
            c.fillStyle = p.team === 'player' ? '#00e5ff' : '#ff1744';
            c.fillRect(rx - 1, ry - 1, 3, 3);
        });
        const rbx = 260 + (b.x / 640) * 120;
        const rby = 444 + (b.y / 480) * 32;
        c.fillStyle = '#ffffff';
        c.fillRect(rbx - 1, rby - 1, 3, 3);

        // Placar e Cronômetro Oficial
        c.fillStyle = 'rgba(6, 7, 20, 0.9)';
        c.fillRect(0, 0, 640, 38);

        // Tempo em formato MM:SS
        const totalMinutes = Math.floor(s.matchSeconds / 60);
        const totalSeconds = Math.floor(s.matchSeconds % 60);
        const timeStr = `${String(totalMinutes).padStart(2, '0')}:${String(totalSeconds).padStart(2, '0')}`;

        c.fillStyle = '#00e5ff';
        c.font = 'bold 13px Consolas, monospace';
        c.fillText(`${s.tierName} ${s.roundLabel} // BRASIL ${s.scorePlayer} x ${s.scoreRival} ${s.opponentName} // ${timeStr} (${s.half}º TEMPO)`, 16, 24);

        // Faixa de Mensagem (GOL, LATERAL, TIRO DE META, INTERVALO)
        if (s.stateBannerTimer > 0) {
            c.fillStyle = 'rgba(0, 0, 0, 0.8)';
            c.fillRect(0, 210, 640, 60);
            c.fillStyle = s.stateBanner.includes('GOL') ? '#ffee00' : '#ffffff';
            c.font = 'bold 28px Consolas, monospace';
            c.textAlign = 'center';
            c.fillText(s.stateBanner, 320, 250);
            c.textAlign = 'left';
        }
    }

    /* --------------------------------------------------------------------------
       7. VOLLEY PRO CHAMPIONS: SPIKE & DIG (VOLEIBOL PRO COM REGRA DOS 3 TOQUES)
       -------------------------------------------------------------------------- */
    initVolley() {
        const champ = this.champContext('volley');
        this.state = {
            ball: {
                x: 150, y: 250, z: 95,
                vx: 0, vy: 0, vz: 0,
                radius: 6
            },
            playerTeam: [
                { id: 'p_spiker', x: 220, y: 250, jumping: 0 },
                { id: 'p_setter', x: 270, y: 220, jumping: 0 }
            ],
            rivalTeam: [
                { id: 'r_defender', x: 420, y: 250, jumping: 0 },
                { id: 'r_blocker', x: 360, y: 250, jumping: 0 }
            ],
            scorePlayer: 0,
            scoreRival: 0,
            server: 'player',
            touchPlayer: 0,
            lastHitBy: 'player',
            pointBanner: '',
            pointBannerTimer: 0,
            rallyActive: false,
            matchTarget: 7,
            matchReported: false,
            difficulty: champ.difficulty,
            opponentName: champ.opponentName,
            opponentShort: champ.opponentShort,
            tierName: champ.tierName,
            roundLabel: champ.roundLabel
        };
        this.volleyStartServe('player');
    }

    /* Resolve a trajetória para um alvo no chão, garantindo que a bola
       passe POR CIMA da rede (z > 88 em x = 320). Sem isto todo ataque
       batia na rede e o jogador nunca conseguia marcar ponto. */
    volleyAim(targetX, targetY, minFlight, clearance) {
        const b = this.state.ball;
        let T = minFlight;
        const needed = clearance || 112;
        const crossesNet = (b.x - 320) * (targetX - 320) < 0;
        for (let i = 0; i < 10 && crossesNet; i++) {
            const a = (320 - b.x) / (targetX - b.x);
            const zAtNet = b.z * (1 - a) + 180 * a * (1 - a) * T * T;
            if (zAtNet >= needed) break;
            T *= 1.14;
        }
        b.vx = (targetX - b.x) / T;
        b.vy = (targetY - b.y) / T;
        b.vz = -b.z / T + 180 * T;
    }

    volleyStartServe(team) {
        const s = this.state;
        const b = s.ball;
        s.server = team;
        s.touchPlayer = 0;
        s.lastHitBy = team;
        s.rallyActive = true;
        s.pointBanner = '';
        const fromX = team === 'player' ? 150 : 490;
        const toX = team === 'player' ? 465 : 175;
        b.x = fromX;
        b.y = 250 + (Math.random() - 0.5) * 30;
        b.z = 95;
        this.volleyAim(toX, b.y, 1.47);
        if (window.retroAudio) window.retroAudio.playHit(420);
    }

    volleyGivePoint(winner, banner) {
        const s = this.state;
        if (winner === 'player') {
            s.scorePlayer++;
            this.engine.addScore(400);
            if (window.retroAudio) window.retroAudio.playPowerup();
        } else {
            s.scoreRival++;
            if (window.retroAudio) window.retroAudio.playGameOver();
        }
        s.pointBanner = banner;
        s.pointBannerTimer = 2.2;
        s.server = winner;

        if (s.scorePlayer >= s.matchTarget || s.scoreRival >= s.matchTarget) {
            if (!s.matchReported) {
                s.matchReported = true;
                this.champEndMatch('volley', s.scorePlayer, s.scoreRival, s.opponentName);
            }
            s.pointBannerTimer = 9999;
            if (s.scorePlayer >= s.matchTarget) {
                s.pointBanner = 'CAMPEÕES! O BRASIL VENCEU O SET!';
                this.engine.triggerVictory();
            } else {
                s.pointBanner = 'DERROTA NO VOLEI';
                this.engine.triggerGameOver();
            }
        }
    }

    updateVolley(dt) {
        const s = this.state;
        const b = s.ball;
        const p = s.playerTeam[0];
        const setter = s.playerTeam[1];
        const defender = s.rivalTeam[0];
        const blocker = s.rivalTeam[1];
        const keys = this.engine.keys;
        const diff = s.difficulty || 1;

        /* Pausa entre pontos: o TIME QUE MARCOU saca. */
        if (s.pointBannerTimer > 0) {
            s.pointBannerTimer -= dt;
            if (s.pointBannerTimer <= 0 && !this.engine.gameOver) {
                s.pointBannerTimer = 0;
                this.volleyStartServe(s.server);
            }
            return;
        }

        /* Física da bola (gravidade 360). */
        b.vz -= 360 * dt;
        b.z += b.vz * dt;
        b.x += b.vx * dt;
        b.y += b.vy * dt;

        /* Atacante controlado pelo jogador. */
        let mx = 0, my = 0;
        if (keys['ArrowLeft'] || keys['KeyA']) mx -= 1;
        if (keys['ArrowRight'] || keys['KeyD']) mx += 1;
        if (keys['ArrowUp'] || keys['KeyW']) my -= 1;
        if (keys['ArrowDown'] || keys['KeyS']) my += 1;
        p.x = Math.max(60, Math.min(305, p.x + mx * 225 * dt));
        p.y = Math.max(90, Math.min(410, p.y + my * 225 * dt));
        if (p.jumping > 0) p.jumping = Math.max(0, p.jumping - dt);

        /* Rede central: a bola não pode atravessar por baixo. O rebote afasta
           a bola da rede para não ficar "pairando" (vz resetado todo frame). */
        if (Math.abs(b.x - 320) < 8 && b.z < 82 && Math.abs(b.vx) > 12) {
            b.x = b.vx > 0 ? 311 : 329;
            b.vx = -b.vx * 0.35;
            b.vz = Math.min(b.vz, 10);
            this.addScreenShake(3);
            if (window.retroAudio) window.retroAudio.playHit(240);
        }

        const distP1 = Math.hypot(p.x - b.x, p.y - b.y);
        const attackKey = !!(keys['KeyX'] || keys['KeyZ'] || keys['Space']
            || (this.engine.padButtons && (this.engine.padButtons.a || this.engine.padButtons.x)));

        /* 1. RECEPÇÃO: bola descendo na nossa quadra, jogador embaixo. */
        if (s.touchPlayer === 0 && b.x < 320 && b.z > 0 && b.z < 130
            && b.vz < 0 && distP1 < 62 && s.lastHitBy !== 'player') {
            s.touchPlayer = 1;
            s.lastHitBy = 'player';
            /* A bola vai exatamente até o levantador (1.05s), sem atravessar a rede. */
            const receiveTime = 1.05;
            b.vx = (setter.x - b.x) / receiveTime;
            b.vy = (setter.y - b.y) / receiveTime;
            b.vz = -b.z / receiveTime + 180 * receiveTime;
            if (window.retroAudio) window.retroAudio.playHit(420);
        }

        /* 2. LEVANTAMENTO: o levantador corre até a bola e a ergue perto da rede. */
        if (s.touchPlayer === 1) {
            setter.x += (b.x - setter.x) * 3.5 * dt;
            setter.y += (b.y - setter.y) * 3.5 * dt;
            if (Math.hypot(setter.x - b.x, setter.y - b.y) < 30 && b.z > 0 && b.z < 58) {
                s.touchPlayer = 2;
                s.lastHitBy = 'player';
                b.x = Math.min(300, Math.max(245, setter.x));
                b.vx = 14;
                b.vy = (p.y - b.y) * 0.3;
                b.vz = 275;
                if (window.retroAudio) window.retroAudio.playHit(480);
            }
        }

        /* 3. CORTADA: janela ampla (z entre 88 e 175) para dar tempo de atacar. */
        if (attackKey && s.touchPlayer >= 2 && b.z > 100 && b.z < 180
            && distP1 < 68 && p.x > 185) {
            s.touchPlayer = 3;
            s.lastHitBy = 'player';
            p.jumping = 0.55;
            const targetX = 455 + Math.random() * 110;
            const targetY = defender.y < 250
                ? 320 + Math.random() * 80
                : 100 + Math.random() * 80;
            this.volleyAim(targetX, targetY, 0.42 + Math.random() * 0.14);
            this.addScreenShake(8);
            this.createExplosion(b.x, b.y, '#ff9100', 20, 160);
            if (window.retroAudio) window.retroAudio.playHit(720);
        }

        /* BLOQUEIO: só pega cortadas baixas, na altura da rede. */
        if (b.vx > 0) {
            blocker.y += (b.y - blocker.y) * 4 * dt;
            if (Math.abs(b.x - blocker.x) < 14 && b.z > 50 && b.z < 84) {
                b.vx = -170;
                this.volleyAim(180 + Math.random() * 80, 160 + Math.random() * 180, 1.25);
                s.lastHitBy = 'rival';
                s.touchPlayer = 0;
                blocker.jumping = 0.4;
                this.addScreenShake(4);
                if (window.retroAudio) window.retroAudio.playHit(350);
            }
        }

        /* DEFESA RIVAL: recebe saques e tenta cavar cortadas. */
        if (s.lastHitBy !== 'rival' && b.x > 330 && b.z > 0 && b.z < 56 && b.vz < 0) {
            defender.x += (Math.max(430, Math.min(580, b.x)) - defender.x) * (1.8 + diff * 0.35) * dt;
            defender.y += (b.y - defender.y) * (1.8 + diff * 0.35) * dt;
            const distDef = Math.hypot(defender.x - b.x, defender.y - b.y);
            const reach = 26 + diff * 3;
            if (distDef < reach) {
                const digChance = Math.max(0.1, Math.min(0.9,
                    0.35 + diff * 0.10 - distDef * 0.012));
                if (Math.random() < digChance) {
                    const isAttack = Math.random() < 0.08 + diff * 0.10;
                    const targetX = isAttack
                        ? 150 + Math.random() * 110
                        : 120 + Math.random() * 150;
                    const targetY = p.y < 250
                        ? 310 + Math.random() * 80
                        : 100 + Math.random() * 80;
                    if (isAttack) b.z = Math.max(b.z, 120);
                    this.volleyAim(targetX, targetY, isAttack ? (0.9 - diff * 0.06) : 1.35, isAttack ? 86 : 112);
                    s.lastHitBy = 'rival';
                    s.touchPlayer = 0;
                    defender.jumping = 0.4;
                    if (window.retroAudio) window.retroAudio.playHit(450);
                }
            }
        } else if (b.x > 330) {
            defender.x += (Math.max(380, Math.min(570, b.x)) - defender.x) * 2.2 * dt;
            defender.y += (b.y - defender.y) * 2.2 * dt;
        }

        if (defender.jumping > 0) defender.jumping = Math.max(0, defender.jumping - dt);
        if (blocker.jumping > 0) blocker.jumping = Math.max(0, blocker.jumping - dt);

        /* PONTO: a bola tocou o chão. */
        if (b.z <= 0 && s.rallyActive) {
            b.z = 0;
            s.rallyActive = false;
            const inside = b.x >= 40 && b.x <= 600 && b.y >= 80 && b.y <= 420;
            if (!inside) {
                this.volleyGivePoint(
                    s.lastHitBy === 'player' ? 'rival' : 'player',
                    s.lastHitBy === 'player' ? 'BOLA FORA! PONTO ADVERSÁRIO' : 'BOLA FORA DO ADVERSÁRIO! PONTO!'
                );
            } else if (b.x > 320) {
                this.volleyGivePoint('player', 'PONTO DO BRASIL! CORTADA CERTEIRA!');
            } else {
                this.volleyGivePoint('rival', 'PONTO ADVERSÁRIO!');
            }
        }
    }

    renderVolley() {
        const c = this.ctx;
        const s = this.state;
        const b = s.ball;

        // Quadra de Vôlei de Madeira Polida
        c.fillStyle = '#d49755';
        c.fillRect(0, 0, 640, 480);

        // Linhas Oficiais da Quadra
        c.strokeStyle = '#ffffff';
        c.lineWidth = 3;
        c.strokeRect(40, 80, 560, 340);

        // Linhas de Ataque (3 metros da rede)
        c.beginPath(); c.moveTo(220, 80); c.lineTo(220, 420); c.stroke();
        c.beginPath(); c.moveTo(420, 80); c.lineTo(420, 420); c.stroke();

        // Rede Central
        c.strokeStyle = '#222222';
        c.lineWidth = 5;
        c.beginPath(); c.moveTo(320, 60); c.lineTo(320, 440); c.stroke();
        c.strokeStyle = 'rgba(255, 255, 255, 0.8)';
        c.lineWidth = 2;
        c.setLineDash([4, 4]);
        c.beginPath(); c.moveTo(320, 60); c.lineTo(320, 440); c.stroke();
        c.setLineDash([]);

        // Atletas
        const drawVPlayer = (p, color, isJumping = 0) => {
            const jumpOff = isJumping ? 20 : 0;
            c.fillStyle = 'rgba(0, 0, 0, 0.35)';
            c.beginPath(); c.ellipse(p.x, p.y + 8, 8, 4, 0, 0, Math.PI * 2); c.fill();
            c.fillStyle = color;
            c.beginPath(); c.arc(p.x, p.y - jumpOff, 9, 0, Math.PI * 2); c.fill();
            c.fillStyle = '#ffd1a4';
            c.beginPath(); c.arc(p.x, p.y - jumpOff - 5, 5, 0, Math.PI * 2); c.fill();
        };

        drawVPlayer(s.playerTeam[0], '#00e5ff', s.playerTeam[0].jumping > 0);
        drawVPlayer(s.playerTeam[1], '#00b0ff');
        drawVPlayer(s.rivalTeam[0], '#ff1744');
        drawVPlayer(s.rivalTeam[1], '#ff5252');

        // Sombra da bola com anel indicador de queda (estilo clássico de vôlei)
        const shadowR = Math.max(3, b.radius - b.z * 0.04);
        c.strokeStyle = '#00f0ff';
        c.lineWidth = 1.5;
        c.beginPath(); c.arc(b.x, b.y, 14, 0, Math.PI * 2); c.stroke();
        c.fillStyle = 'rgba(0, 0, 0, 0.45)';
        c.beginPath(); c.arc(b.x, b.y, shadowR, 0, Math.PI * 2); c.fill();

        // Bola de Vôlei
        c.fillStyle = '#ffee00';
        c.beginPath(); c.arc(b.x, b.y - b.z, b.radius, 0, Math.PI * 2); c.fill();
        c.strokeStyle = '#0055ff'; c.lineWidth = 1.5; c.stroke();

        // Placar Superior
        c.fillStyle = 'rgba(6, 7, 20, 0.9)';
        c.fillRect(0, 0, 640, 38);
        c.fillStyle = '#ff9100';
        c.font = 'bold 13px Consolas, monospace';
        c.fillText(`${s.tierName} ${s.roundLabel} // BRASIL ${s.scorePlayer} x ${s.scoreRival} ${s.opponentName} // TOQUES ${s.touchPlayer}/3 // ALVO ${s.matchTarget}`, 16, 24);

        if (s.pointBannerTimer > 0) {
            c.fillStyle = 'rgba(0, 0, 0, 0.8)';
            c.fillRect(0, 210, 640, 60);
            c.fillStyle = (s.pointBanner.includes('PONTO!') || s.pointBanner.includes('CAMPE')) ? '#00e676' : '#ff1744';
            c.font = 'bold 24px Consolas, monospace';
            c.textAlign = 'center';
            c.fillText(s.pointBanner, 320, 248);
            c.textAlign = 'left';
        }
    }

    /* --------------------------------------------------------------------------
       8. SLAM DUNK PRO: STREET & ARENA (BASQUETE PRO / SHOT METER REALISTA)
       -------------------------------------------------------------------------- */
    initBasket() {
        const champ = this.champContext('basket');
        this.state = {
            player: { x: 220, y: 250, vx: 0, vy: 0, speed: 175, jumping: 0, dribblePulse: 0, facing: 1 },
            defender: { x: 380, y: 250, vx: 0, vy: 0, contestTimer: 0 },
            ball: {
                x: 220, y: 250, z: 0,
                vx: 0, vy: 0, vz: 0,
                inFlight: false,
                isDunk: false
            },
            hoop: { x: 530, y: 250, z: 82, radius: 14 },
            shotMeter: 0,
            isChargingShot: false,
            scoreTeam: 0,
            scoreRival: 0,
            shotClock: 24.0,
            gameClock: 180,
            overtime: false,
            rivalBreakTimer: 0,
            matchTarget: 21,
            matchReported: false,
            shotResultText: '',
            shotResultTimer: 0,
            resetFlightTimer: 0,
            difficulty: champ.difficulty,
            opponentName: champ.opponentName,
            opponentShort: champ.opponentShort,
            tierName: champ.tierName,
            roundLabel: champ.roundLabel
        };
    }

    /* Fim de jogo: primeiro a 21 ou liderança ao apito final (com prorrogação). */
    basketCheckEnd() {
        const s = this.state;
        if (s.matchReported) return;
        let finished = s.scoreTeam >= s.matchTarget || s.scoreRival >= s.matchTarget;
        if (s.gameClock <= 0 && !finished) {
            if (s.scoreTeam === s.scoreRival) {
                s.gameClock = 30;
                s.overtime = true;
                s.shotResultText = 'PRORROGAÇÃO! PRÓXIMA CESTA DECIDE';
                s.shotResultTimer = 2.5;
                return;
            }
            finished = true;
        }
        if (!finished) return;

        s.matchReported = true;
        this.champEndMatch('basket', s.scoreTeam, s.scoreRival, s.opponentName);
        if (s.scoreTeam > s.scoreRival) {
            s.shotResultText = 'VITÓRIA! O BRASIL VENCEU O JOGO!';
            s.shotResultTimer = 9999;
            this.engine.triggerVictory();
        } else {
            s.shotResultText = 'DERROTA NO BASQUETE';
            s.shotResultTimer = 9999;
            this.engine.triggerGameOver();
        }
    }

    updateBasket(dt) {
        const s = this.state;
        const p = s.player;
        const def = s.defender;
        const b = s.ball;
        const h = s.hoop;
        const keys = this.engine.keys;
        const diff = s.difficulty || 1;

        if (s.gameClock > 0) s.gameClock = Math.max(0, s.gameClock - dt);
        s.shotClock = Math.max(0, s.shotClock - dt);
        if (s.shotResultTimer > 0) s.shotResultTimer -= dt;
        p.dribblePulse += dt * 9;

        // Movimentação do jogador em quadra
        let mx = 0, my = 0;
        if (keys['ArrowLeft'] || keys['KeyA']) { mx -= 1; p.facing = -1; }
        if (keys['ArrowRight'] || keys['KeyD']) { mx += 1; p.facing = 1; }
        if (keys['ArrowUp'] || keys['KeyW']) my -= 1;
        if (keys['ArrowDown'] || keys['KeyS']) my += 1;

        if (!s.isChargingShot && !b.inFlight) {
            p.x += mx * p.speed * dt;
            p.y += my * p.speed * dt;
            p.x = Math.max(60, Math.min(500, p.x));
            p.y = Math.max(90, Math.min(410, p.y));

            // Bola quicando sincronizada no drible
            b.x = p.x + p.facing * 12;
            b.y = p.y + 4;
            b.z = Math.abs(Math.sin(p.dribblePulse)) * 18;
        }

        // Defensor inteligente contestando o jogador (mais rapido nas ligas altas)
        const defSpeed = 2.4 + diff * 0.45;
        def.y += (p.y - def.y) * defSpeed * dt;
        const defTargetX = Math.max(p.x + 36, Math.min(490, p.x + 55));
        def.x += (defTargetX - def.x) * defSpeed * 0.9 * dt;

        // SISTEMA SHOT METER MODERNO (Estilo 2K)
        // Segurar para armar o arremesso e soltar no ponto exato
        const distToHoop = Math.hypot(h.x - p.x, h.y - p.y);
        const canDunk = distToHoop < 95; // Enterrada dentro do garrafão

        if (keys['Space'] || keys['KeyX'] || keys['KeyZ']) {
            if (!b.inFlight) {
                s.isChargingShot = true;
                s.shotMeter += dt * 140;
                p.jumping = Math.min(26, p.jumping + dt * 55);
            }
        } else if (s.isChargingShot) {
            // Soltou o botão de arremesso!
            s.isChargingShot = false;
            b.inFlight = true;

            if (canDunk) {
                // ENTERRADA ACROBÁTICA (SLAM DUNK)
                b.isDunk = true;
                b.x = h.x; b.y = h.y; b.z = h.z;
                s.scoreTeam += 2;
                s.shotResultText = 'SLAM DUNK! ENTERRADA NA CARA DO DEFENSOR!';
                s.shotResultTimer = 2.2;
                this.addScreenShake(11);
                this.createExplosion(h.x, h.y, '#ff3d00', 30, 180);
                this.engine.addScore(500);
                if (window.retroAudio) window.retroAudio.playPowerup();
                this.basketCheckEnd();
            } else {
                // ARREMESSO PARABÓLICO COM MEDIÇÃO DO SHOT METER
                b.isDunk = false;
                const isGreen = s.shotMeter >= 74 && s.shotMeter <= 86; // Janela Perfeita
                const isGood = s.shotMeter >= 62 && s.shotMeter <= 96;

                // Cálculo físico do arco da bola até a cesta
                const travelTime = 0.85;
                b.vx = (h.x - b.x) / travelTime;
                b.vy = (h.y - b.y) / travelTime;
                // Equação do movimento vertical: z = z0 + vz*t - 0.5*g*t^2 => vz = (h.z - z0 + 0.5*g*t^2) / t
                b.vz = (h.z - b.z + 0.5 * 450 * travelTime * travelTime) / travelTime;

                if (isGreen) {
                    s.shotResultText = 'GREEN RELEASE! ARREMESSO PERFEITO (3 PTS)!';
                    s.shotResultTimer = 2.2;
                    s.scoreTeam += (p.x < 330 ? 3 : 2);
                    this.engine.addScore(600);
                    if (window.retroAudio) window.retroAudio.playPowerup();
                    this.basketCheckEnd();
                } else if (isGood) {
                    s.shotResultText = 'CESTA! BOM ARREMESSO!';
                    s.shotResultTimer = 2.0;
                    s.scoreTeam += 2;
                    this.engine.addScore(300);
                    if (window.retroAudio) window.retroAudio.playHit(580);
                    this.basketCheckEnd();
                } else {
                    s.shotResultText = 'TIJOLADA! ERROU O TIMING!';
                    s.shotResultTimer = 1.6;
                    s.rivalBreakTimer = Math.max(0.6, 1.25 - diff * 0.12);
                    b.vx += (Math.random() - 0.5) * 80;
                    b.vy += (Math.random() - 0.5) * 80;
                    if (window.retroAudio) window.retroAudio.playHit(150);
                }
            }

            s.shotMeter = 0;
            p.jumping = 0;
            s.resetFlightTimer = 1.3;
        }

        // FÍSICA DO VOO DA BOLA DE BASQUETE
        if (b.inFlight && !b.isDunk) {
            b.vz -= 450 * dt;
            b.z += b.vz * dt;
            b.x += b.vx * dt;
            b.y += b.vy * dt;

            if (b.z <= 0) {
                b.z = 0;
                b.vz = -b.vz * 0.45;
                b.vx *= 0.8;
                b.vy *= 0.8;
            }
        }

        if (s.resetFlightTimer > 0) {
            s.resetFlightTimer -= dt;
            if (s.resetFlightTimer <= 0) {
                b.inFlight = false;
                b.isDunk = false;
                p.x = 220; p.y = 250;
                s.shotClock = 24.0;
            }
        }

        /* CONTRA-ATAQUE: erro do jogador vira ponto para o adversário. */
        if (s.rivalBreakTimer > 0 && !s.matchReported) {
            s.rivalBreakTimer -= dt;
            def.x += (110 - def.x) * 4 * dt;
            def.y += (250 - def.y) * 4 * dt;
            if (s.rivalBreakTimer <= 0) {
                const pts = Math.random() < 0.3 ? 3 : 2;
                s.scoreRival += pts;
                s.shotResultText = `${s.opponentName} CONTRA-ATAQUE! +${pts}`;
                s.shotResultTimer = 2.2;
                if (window.retroAudio) window.retroAudio.playGameOver();
                this.basketCheckEnd();
            }
        }

        /* Violação do relógio de arremesso. */
        if (s.shotClock <= 0 && !s.isChargingShot && !b.inFlight
            && s.resetFlightTimer <= 0 && s.rivalBreakTimer <= 0 && !s.matchReported) {
            s.shotClock = 24;
            s.rivalBreakTimer = Math.max(0.6, 1.25 - diff * 0.12);
            s.shotResultText = 'VIOLAÇÃO DO RELÓGIO! ' + s.opponentName + ' ATACA';
            s.shotResultTimer = 2.0;
            if (window.retroAudio) window.retroAudio.playNav();
        }

        this.basketCheckEnd();
    }

    renderBasket() {
        const c = this.ctx;
        const s = this.state;
        const p = s.player;
        const def = s.defender;
        const b = s.ball;
        const h = s.hoop;

        // Piso de Madeira Envernizada
        c.fillStyle = '#b36d33';
        c.fillRect(0, 0, 640, 480);

        c.fillStyle = '#be783d';
        for (let y = 60; y < 440; y += 16) {
            c.fillRect(40, y, 560, 8);
        }

        // Linhas da Quadra de Basquete
        c.strokeStyle = '#ffffff';
        c.lineWidth = 2.5;
        c.strokeRect(40, 60, 560, 380);

        // Garrafão Oficial
        c.fillStyle = 'rgba(219, 68, 85, 0.35)';
        c.fillRect(420, 160, 180, 160);
        c.strokeRect(420, 160, 180, 160);

        // Linha de Lance Livre
        c.beginPath(); c.arc(420, 240, 55, Math.PI / 2, -Math.PI / 2); c.stroke();

        // Linha dos 3 Pontos
        c.beginPath(); c.arc(530, 240, 195, Math.PI / 2, -Math.PI / 2); c.stroke();

        // Tabela de Acrílico e Aro com mola
        c.fillStyle = 'rgba(255, 255, 255, 0.75)';
        c.fillRect(536, 205, 6, 70);
        c.strokeStyle = '#ff3d00';
        c.lineWidth = 3;
        c.beginPath(); c.arc(h.x, h.y, h.radius, 0, Math.PI * 2); c.stroke();

        // Rede do aro
        c.strokeStyle = '#ffffff';
        c.lineWidth = 1.2;
        c.beginPath();
        c.moveTo(h.x - 10, h.y); c.lineTo(h.x - 4, h.y + 15);
        c.lineTo(h.x + 4, h.y + 15); c.lineTo(h.x + 10, h.y);
        c.stroke();

        // Defensor
        c.fillStyle = 'rgba(0, 0, 0, 0.3)';
        c.beginPath(); c.ellipse(def.x, def.y + 10, 10, 5, 0, 0, Math.PI * 2); c.fill();
        c.fillStyle = '#222222';
        c.beginPath(); c.arc(def.x, def.y, 11, 0, Math.PI * 2); c.fill();
        c.fillStyle = '#ffd1a4';
        c.beginPath(); c.arc(def.x, def.y - 6, 6, 0, Math.PI * 2); c.fill();

        // Atleta do Jogador (com elevação de salto)
        const playerY = p.y - p.jumping;
        c.fillStyle = 'rgba(0, 0, 0, 0.3)';
        c.beginPath(); c.ellipse(p.x, p.y + 10, 10, 5, 0, 0, Math.PI * 2); c.fill();
        c.fillStyle = '#00e5ff';
        c.beginPath(); c.arc(p.x, playerY, 11, 0, Math.PI * 2); c.fill();
        c.fillStyle = '#ffd1a4';
        c.beginPath(); c.arc(p.x, playerY - 6, 6, 0, Math.PI * 2); c.fill();

        // Sombra da bola no solo
        c.fillStyle = 'rgba(0, 0, 0, 0.35)';
        c.beginPath(); c.ellipse(b.x, b.y, 6, 3, 0, 0, Math.PI * 2); c.fill();

        // Bola de Basquete 3D
        c.fillStyle = '#ff6d00';
        c.beginPath(); c.arc(b.x, b.y - b.z, 7, 0, Math.PI * 2); c.fill();
        c.strokeStyle = '#000000'; c.lineWidth = 1; c.stroke();

        // SHOT METER 2K STYLE (Arco Curvado com Green Release)
        if (s.isChargingShot) {
            c.save();
            c.translate(p.x + 22, playerY - 14);
            c.fillStyle = '#111';
            c.fillRect(0, -32, 8, 64);

            // Green Release Zone (74% a 86%)
            c.fillStyle = '#00e676';
            c.fillRect(0, -32 + 64 * 0.14, 8, 8);

            // Barra de Carga que sobe
            const curY = 32 - (s.shotMeter / 100) * 64;
            c.fillStyle = s.shotMeter >= 74 && s.shotMeter <= 86 ? '#00e676' : '#ffee00';
            c.fillRect(-2, Math.max(-32, Math.min(30, curY)), 12, 4);
            c.restore();
        }

        // Placar e Cronômetro
        c.fillStyle = 'rgba(6, 7, 20, 0.9)';
        c.fillRect(0, 0, 640, 38);
        c.fillStyle = '#ff3d00';
        c.font = 'bold 13px Consolas, monospace';
        c.fillText(`${s.tierName} ${s.roundLabel} // BRASIL ${s.scoreTeam} x ${s.scoreRival} ${s.opponentName} // ${Math.ceil(s.gameClock)}s // ALVO ${s.matchTarget}`, 16, 24);

        if (s.shotResultTimer > 0) {
            c.fillStyle = s.shotResultText.includes('GREEN') || s.shotResultText.includes('SLAM') ? '#00e676' : '#ffee00';
            c.font = 'bold 22px Consolas, monospace';
            c.textAlign = 'center';
            c.fillText(s.shotResultText, 320, 160);
            c.textAlign = 'left';
        }
    }

    /* --------------------------------------------------------------------------
       9. AETHELGARD: THE LOST KINGDOM (ACTION-RPG / AVENTURA ÉPICA)
       -------------------------------------------------------------------------- */
    initAdventure() {
        // Progressão real: cada fase fica mais dura (chefe e servos mais resistentes)
        const level = Math.max(1, this.engine.level || 1);
        const bossHp = Math.round(350 * (1 + (level - 1) * 0.35));
        const minionHp = Math.round(30 * (1 + (level - 1) * 0.25));
        this.state = {
            hero: {
                x: 120, y: 240, hp: 100, maxHp: 100,
                vx: 0, vy: 0, speed: 170,
                facing: 1,
                attacking: 0, attackCombo: 0, comboTimer: 0,
                rolling: 0, rollCooldown: 0,
                parrying: 0, parrySuccess: 0
            },
            boss: {
                x: 480, y: 240, hp: bossHp, maxHp: bossHp,
                state: 'idle', stateTimer: 1.5,
                attackTelegraph: null,
                telegraphTimer: 0,
                enraged: false
            },
            minions: [
                { x: 380, y: 150, hp: minionHp, maxHp: minionHp, attackTimer: 1.2 },
                { x: 380, y: 330, hp: minionHp, maxHp: minionHp, attackTimer: 1.8 }
            ]
        };
    }

    updateAdventure(dt) {
        const s = this.state;
        const h = s.hero;
        const boss = s.boss;
        const keys = this.engine.keys;
        const prev = this.engine.prevKeys;

        if (h.attacking > 0) h.attacking = Math.max(0, h.attacking - dt);
        if (h.rolling > 0) h.rolling = Math.max(0, h.rolling - dt);
        if (h.rollCooldown > 0) h.rollCooldown = Math.max(0, h.rollCooldown - dt);
        if (h.parrying > 0) h.parrying = Math.max(0, h.parrying - dt);
        if (h.parrySuccess > 0) h.parrySuccess = Math.max(0, h.parrySuccess - dt);
        // Combo de espada expira: sem isto o dano crescia sem limite a cada golpe
        if (h.comboTimer > 0) {
            h.comboTimer -= dt;
            if (h.comboTimer <= 0) h.attackCombo = 0;
        }

        let mx = 0, my = 0;
        if (keys['ArrowLeft'] || keys['KeyA']) { mx -= 1; h.facing = -1; }
        if (keys['ArrowRight'] || keys['KeyD']) { mx += 1; h.facing = 1; }
        if (keys['ArrowUp'] || keys['KeyW']) my -= 1;
        if (keys['ArrowDown'] || keys['KeyS']) my += 1;

        // Esquiva / Dodge Roll (X ou Botão B)
        if ((keys['KeyX'] && !prev['KeyX']) && h.rollCooldown <= 0) {
            h.rolling = 0.28;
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
                h.attackCombo = h.comboTimer > 0 ? (h.attackCombo % 3) + 1 : 1;
                h.comboTimer = 1.1;
                this.addScreenShake(3);
                if (window.retroAudio) window.retroAudio.playHit(600 + h.attackCombo * 100);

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

                s.minions.forEach((m, idx) => {
                    if (Math.hypot(m.x - h.x, m.y - h.y) < 45) {
                        m.hp -= 20;
                        this.createExplosion(m.x, m.y, '#ff1744', 8, 90);
                        if (m.hp <= 0) s.minions.splice(idx, 1);
                    }
                });
            }
        }

        // Escudo / Parry (C ou Botão X/LB) — janela curta por toque.
        // Antes o botão era mantido pressionado e o parry ficava ativo o tempo
        // todo, anulando qualquer dano do chefe.
        if ((keys['KeyC'] && !prev['KeyC']) || (keys['KeyB'] && !prev['KeyB'])) {
            if (h.parrying <= 0 && h.rolling <= 0) {
                h.parrying = 0.35;
                if (window.retroAudio) window.retroAudio.playHit(320);
            }
        }

        // IA do Boss com telegrafia de ataques no chão
        boss.stateTimer -= dt;
        if (boss.stateTimer <= 0) {
            boss.stateTimer = Math.random() * 2 + 1.2;
            boss.attackTelegraph = { x: h.x, y: h.y, radius: 45 };
            boss.telegraphTimer = 0.8;
        }

        if (boss.attackTelegraph) {
            boss.telegraphTimer -= dt;
            if (boss.telegraphTimer <= 0) {
                const t = boss.attackTelegraph;
                this.addScreenShake(7);
                this.createExplosion(t.x, t.y, '#ff3d00', 25, 170);
                if (window.retroAudio) window.retroAudio.playExplosion();

                if (Math.hypot(h.x - t.x, h.y - t.y) < t.radius && h.rolling <= 0) {
                    if (h.parrying > 0) {
                        h.parrySuccess = 0.5;
                        this.addScreenShake(10);
                        this.createExplosion(h.x, h.y, '#ffffff', 20, 160);
                        boss.hp -= 30;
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

        // IA DOS SERVOS: perseguem o herói, atacam em corpo a corpo e podem
        // ser aparados com o escudo ou desviados com o rolamento.
        s.minions.forEach(m => {
            const dx = h.x - m.x;
            const dy = h.y - m.y;
            const dist = Math.hypot(dx, dy) || 1;
            const speed = 62 + this.engine.level * 3;
            if (dist > 24) {
                m.x += (dx / dist) * speed * dt;
                m.y += (dy / dist) * speed * dt;
            }
            m.x = Math.max(40, Math.min(600, m.x));
            m.y = Math.max(60, Math.min(430, m.y));

            m.attackTimer -= dt;
            if (dist < 26 && m.attackTimer <= 0) {
                m.attackTimer = 1.3;
                if (h.rolling > 0) return; // Rolamento evasivo: dano nulo
                if (h.parrying > 0) {
                    h.parrySuccess = 0.5;
                    m.hp -= 15;
                    this.addScreenShake(4);
                    this.createExplosion(m.x, m.y, '#ffee00', 10, 110);
                    if (window.retroAudio) window.retroAudio.playHit(760);
                } else {
                    h.hp -= 12;
                    this.addScreenShake(4);
                    this.createExplosion(h.x, h.y, '#ff1744', 10, 110);
                    if (window.retroAudio) window.retroAudio.playHit(180);
                    if (h.hp <= 0) {
                        this.engine.loseLife();
                        h.hp = h.maxHp;
                        h.x = 120;
                        h.y = 240;
                        h.rolling = 0.6;
                    }
                }
            }
        });

        for (let i = s.minions.length - 1; i >= 0; i--) {
            if (s.minions[i].hp <= 0) {
                this.createExplosion(s.minions[i].x, s.minions[i].y, '#ff1744', 16, 140);
                this.engine.addScore(250);
                s.minions.splice(i, 1);
            }
        }
    }

    renderAdventure() {
        const c = this.ctx;
        const s = this.state;
        const h = s.hero;
        const boss = s.boss;

        c.fillStyle = '#0a0914';
        c.fillRect(0, 0, 640, 480);

        c.strokeStyle = '#1a1829';
        c.lineWidth = 1;
        for (let x = 40; x < 600; x += 40) {
            for (let y = 60; y < 440; y += 40) {
                c.strokeRect(x, y, 40, 40);
            }
        }

        if (boss.attackTelegraph) {
            const t = boss.attackTelegraph;
            c.fillStyle = 'rgba(255, 61, 0, 0.25)';
            c.beginPath(); c.arc(t.x, t.y, t.radius, 0, Math.PI * 2); c.fill();
            c.strokeStyle = '#ff3d00';
            c.lineWidth = 2;
            c.stroke();
        }

        s.minions.forEach(m => {
            c.fillStyle = 'rgba(0, 0, 0, 0.35)';
            c.beginPath(); c.ellipse(m.x, m.y + 8, 9, 4, 0, 0, Math.PI * 2); c.fill();
            c.fillStyle = '#ff1744';
            c.beginPath(); c.arc(m.x, m.y, 10, 0, Math.PI * 2); c.fill();
            c.fillStyle = '#331122';
            c.fillRect(m.x - 12, m.y - 18, 24, 4);
            c.fillStyle = '#ffee00';
            c.fillRect(m.x - 12, m.y - 18, 24 * Math.max(0, m.hp / m.maxHp), 4);
        });

        c.save();
        c.translate(boss.x, boss.y);
        c.fillStyle = '#e040fb';
        c.shadowColor = '#e040fb';
        c.shadowBlur = 15;
        c.beginPath(); c.arc(0, 0, 26, 0, Math.PI * 2); c.fill();
        c.fillStyle = '#ff3d00';
        c.fillRect(-10, -10, 20, 20);
        c.restore();

        c.save();
        c.translate(h.x, h.y);
        c.fillStyle = h.rolling > 0 ? '#ffffff' : (h.parrySuccess > 0 ? '#ffee00' : '#00f0ff');
        c.beginPath(); c.arc(0, 0, 11, 0, Math.PI * 2); c.fill();

        if (h.attacking > 0) {
            c.strokeStyle = '#e040fb';
            c.lineWidth = 4;
            c.beginPath();
            c.arc(h.facing * 14, 0, 24, -Math.PI / 2, Math.PI / 2);
            c.stroke();
        }

        if (h.parrying > 0) {
            c.strokeStyle = '#00f0ff';
            c.lineWidth = 3;
            c.beginPath(); c.arc(h.facing * 12, 0, 14, -Math.PI / 3, Math.PI / 3); c.stroke();
        }
        c.restore();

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

        c.fillStyle = '#00f0ff';
        c.fillText(`HP: ${h.hp}/${h.maxHp}`, 20, 26);
        c.fillStyle = '#ffee00';
        c.fillText(`SERVOS: ${s.minions.length}`, 20, 42);
        if (h.attackCombo > 1 && h.comboTimer > 0) {
            c.fillStyle = '#e040fb';
            c.font = 'bold 14px Consolas, monospace';
            c.fillText(`COMBO x${h.attackCombo}`, 500, 42);
        }
        if (h.parrying > 0) {
            c.fillStyle = '#00f0ff';
            c.font = 'bold 12px Consolas, monospace';
            c.fillText('PARRY!', h.x - 24, h.y - 30);
        }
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
