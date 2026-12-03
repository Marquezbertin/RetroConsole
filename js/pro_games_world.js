/* ==========================================================================
   RETRO PRO WORLD — 50 JOGOS PRO EM 9 MOTORES ARCADE/ESTRATEGIA DE ALTA QUALIDADE
   Isolado estritamente das chaves pro50_*: nenhum jogo PRO legado ou de
   outras abas tem sua logica alterada.
   ========================================================================== */

const PRO_WORLD_ARCHETYPES = {
    sniper: { label: 'SNIPER', title: 'SNIPER ULTRA PRO', proGame: 'pro50', phases: 15, objective: 'Elimine todos os alvos considerando o vento' },
    catch: { label: 'COLETOR', title: 'CAÇADOR DE METEOROS PRO', proGame: 'pro50', phases: 15, objective: 'Capture os cristais e desvie das bombas' },
    poker: { label: 'POKER', title: 'TEXAS HOLDEM PRO', proGame: 'pro50', phases: 15, objective: 'Quebre a banca do adversario' },
    board: { label: 'TABULEIRO', title: 'COROA DO TRONO PRO', proGame: 'pro50', phases: 15, objective: 'Conquiste o rei adversario no tabuleiro' },
    adventure: { label: 'AVENTURA', title: 'SALVA-TEMPOS PRO', proGame: 'pro50', phases: 15, objective: 'Recupere todas as reliquias e alcance o portal' },
    racer: { label: 'CORRIDA', title: 'FERRARI GP DRIFT PRO', proGame: 'pro50', phases: 15, objective: 'Complete as voltas com drift e turbo' },
    shooter: { label: 'SHOOTER', title: 'FROTA MECHA PRO', proGame: 'pro50', phases: 15, objective: 'Destrua as ondas inimigas e o chefe mecha' },
    sports: { label: 'ESPORTES', title: 'SUPER STRIKER PRO', proGame: 'pro50', phases: 15, objective: 'Venca o desafio de gols na arena' },
    action: { label: 'ACAO', title: 'LAMINA DO EXILIO PRO', proGame: 'pro50', phases: 15, objective: 'Derrote as hordas e o senhor do exilio' }
};

const PRO_WORLD_CONFIG = {
    pro50_01: { archetype: 'sniper', title: 'Sniper Pro: Neons', objective: 'Elimine os alvos na metropole neon', targets: 5, windMax: 32, theme: 'neon', color: '#00e5ff', moveRate: 1.0 },
    pro50_02: { archetype: 'sniper', title: 'Sniper Pro: Desert', objective: 'Elimine patrulhas na tempestade de areia', targets: 6, windMax: 52, theme: 'desert', color: '#ff9100', moveRate: 1.15 },
    pro50_03: { archetype: 'sniper', title: 'Sniper Pro: Jungle', objective: 'Abata batedores camuflados na selva', targets: 6, windMax: 28, theme: 'jungle', color: '#00e676', moveRate: 1.3 },
    pro50_04: { archetype: 'sniper', title: 'Sniper Pro: Harbor', objective: 'Acerte os alvos no cais sob neblina', targets: 5, windMax: 44, theme: 'harbor', color: '#e040fb', moveRate: 1.2 },
    pro50_05: { archetype: 'sniper', title: 'Sniper Pro: Arctic', objective: 'Precisao extrema sob nevasca polar', targets: 7, windMax: 66, theme: 'arctic', color: '#80d8ff', moveRate: 1.1 },
    pro50_06: { archetype: 'sniper', title: 'Sniper Pro: Cave', objective: 'Elimine sentinelas nas cavernas profundas', targets: 6, windMax: 20, theme: 'cave', color: '#ffab40', moveRate: 1.4 },
    pro50_07: { archetype: 'sniper', title: 'Sniper Pro: Space', objective: 'Intercepte drones na estacao orbital', targets: 7, windMax: 48, theme: 'space', color: '#ffee00', moveRate: 1.35 },
    pro50_08: { archetype: 'sniper', title: 'Sniper Pro: Road', objective: 'Detone alvos blindados na rodovia', targets: 6, windMax: 40, theme: 'road', color: '#ff5252', moveRate: 1.5 },

    pro50_09: { archetype: 'catch', title: 'Catch Pro: Meteoros', objective: 'Capture 10 meteoros estelares', items: 10, fallSpeed: 125, bombRatio: 0.24, wind: 0, color: '#00e5ff' },
    pro50_10: { archetype: 'catch', title: 'Catch Pro: Chuva Solar', objective: 'Capture 12 meteoros em alta velocidade', items: 12, fallSpeed: 155, bombRatio: 0.28, wind: 18, color: '#ff9100' },
    pro50_11: { archetype: 'catch', title: 'Catch Pro: Tempestade', objective: 'Capture 14 meteoros sob ventos laterais', items: 14, fallSpeed: 145, bombRatio: 0.30, wind: 36, color: '#40c4ff' },
    pro50_12: { archetype: 'catch', title: 'Catch Pro: Campo Minado', objective: 'Capture 11 cristais evitando minas', items: 11, fallSpeed: 165, bombRatio: 0.38, wind: 10, color: '#ff5252' },
    pro50_13: { archetype: 'catch', title: 'Catch Pro: Nebulosa', objective: 'Capture 13 nucleos cosmicos', items: 13, fallSpeed: 150, bombRatio: 0.28, wind: -26, color: '#e040fb' },
    pro50_14: { archetype: 'catch', title: 'Catch Pro: Supernova', objective: 'Capture 15 fragmentos em queda livre', items: 15, fallSpeed: 185, bombRatio: 0.32, wind: 24, color: '#ffee00' },
    pro50_15: { archetype: 'catch', title: 'Catch Pro: Aurora', objective: 'Capture 14 prismas polares', items: 14, fallSpeed: 170, bombRatio: 0.34, wind: -34, color: '#69f0ae' },
    pro50_16: { archetype: 'catch', title: 'Catch Pro: Eclipse', objective: 'Capture 16 reliquias do eclipse', items: 16, fallSpeed: 195, bombRatio: 0.36, wind: 42, color: '#7c4dff' },

    pro50_17: { archetype: 'poker', title: 'Poker Pro: Saloon', objective: 'Zere as fichas do rival no Holdem', startChips: 1000, blind: 40, aiStrength: 0.45, color: '#ff9100' },
    pro50_18: { archetype: 'poker', title: 'Poker Pro: Monte Carlo', objective: 'Domine a mesa VIP de Monte Carlo', startChips: 1200, blind: 60, aiStrength: 0.62, color: '#00e676' },
    pro50_19: { archetype: 'poker', title: 'Poker Pro: Las Vegas', objective: 'Supere os blefes do High Roller', startChips: 1500, blind: 80, aiStrength: 0.78, color: '#ff5252' },
    pro50_20: { archetype: 'poker', title: 'Poker Pro: Mundial', objective: 'Conquiste o bracelete mundial de Poker', startChips: 2000, blind: 100, aiStrength: 0.92, color: '#ffee00' },

    pro50_21: { archetype: 'board', title: 'Coroa Pro: Reino Azul', objective: 'Capture o Rei rival ou domine 65% do mapa', armyCount: 4, aiAggro: 0.45, color: '#7c4dff' },
    pro50_22: { archetype: 'board', title: 'Coroa Pro: Muralha', objective: 'Quebre a defesa e derrote o Rei rival', armyCount: 5, aiAggro: 0.6, color: '#00b0ff' },
    pro50_23: { archetype: 'board', title: 'Coroa Pro: Cerco Real', objective: 'Venca a batalha tatica de flancos', armyCount: 5, aiAggro: 0.75, color: '#ff9100' },
    pro50_24: { archetype: 'board', title: 'Coroa Pro: Trono Final', objective: 'Derrote o Grao-Mestre estrategista', armyCount: 6, aiAggro: 0.9, color: '#ff5252' },

    pro50_25: { archetype: 'adventure', title: 'Salva-Tempos: Ruinas', objective: 'Salve 4 relogios e entre no portal', relics: 4, guards: 2, theme: 'ruins', color: '#40c4ff' },
    pro50_26: { archetype: 'adventure', title: 'Salva-Tempos: Templo', objective: 'Salve 5 relogios evitando sentinelas', relics: 5, guards: 3, theme: 'temple', color: '#ffd740' },
    pro50_27: { archetype: 'adventure', title: 'Salva-Tempos: Cripta', objective: 'Salve 5 relogios na cripta sombria', relics: 5, guards: 4, theme: 'crypt', color: '#e040fb' },
    pro50_28: { archetype: 'adventure', title: 'Salva-Tempos: Relojoaria', objective: 'Salve 6 relogios entre engrenagens', relics: 6, guards: 4, theme: 'clock', color: '#ff9100' },
    pro50_29: { archetype: 'adventure', title: 'Salva-Tempos: Abismo', objective: 'Salve 6 relogios no abismo de cristal', relics: 6, guards: 5, theme: 'abyss', color: '#00e5ff' },
    pro50_30: { archetype: 'adventure', title: 'Salva-Tempos: Forja', objective: 'Salve 7 relogios na forja vulcanica', relics: 7, guards: 5, theme: 'forge', color: '#ff5252' },
    pro50_31: { archetype: 'adventure', title: 'Salva-Tempos: Observatorio', objective: 'Salve 7 relogios na torre astral', relics: 7, guards: 6, theme: 'astral', color: '#69f0ae' },
    pro50_32: { archetype: 'adventure', title: 'Salva-Tempos: Eternidade', objective: 'Salve 8 relogios no nucleo do tempo', relics: 8, guards: 6, theme: 'eternity', color: '#ffee00' },

    pro50_33: { archetype: 'racer', title: 'Ferrari GP: Monza', objective: 'Complete 3 voltas em Monza com drift', laps: 3, rivals: 2, track: 0, color: '#ff1744' },
    pro50_34: { archetype: 'racer', title: 'Ferrari GP: Monaco', objective: 'Domine as curvas travadas de Monaco', laps: 3, rivals: 3, track: 1, color: '#00b0ff' },
    pro50_35: { archetype: 'racer', title: 'Ferrari GP: Suzuka', objective: 'Complete 3 voltas nos S de Suzuka', laps: 3, rivals: 3, track: 2, color: '#ffee00' },
    pro50_36: { archetype: 'racer', title: 'Ferrari GP: Interlagos', objective: 'Venca 4 voltas no circuito brasileiro', laps: 4, rivals: 4, track: 3, color: '#00e676' },
    pro50_37: { archetype: 'racer', title: 'Ferrari GP: Spa', objective: 'Supere a velocidade maxima em Spa', laps: 4, rivals: 4, track: 4, color: '#ff9100' },
    pro50_38: { archetype: 'racer', title: 'Ferrari GP: Noturno', objective: 'Venca o GP Noturno com 4 voltas', laps: 4, rivals: 5, track: 5, color: '#e040fb' },

    pro50_39: { archetype: 'shooter', title: 'Frota Mecha: Vanguarda', objective: 'Destrua 3 ondas da frota invasora', waves: 3, enemies: 6, boss: false, color: '#ff5252' },
    pro50_40: { archetype: 'shooter', title: 'Frota Mecha: Cinturao', objective: 'Atravesse o cinturao de drones', waves: 3, enemies: 7, boss: false, color: '#00e5ff' },
    pro50_41: { archetype: 'shooter', title: 'Frota Mecha: Orbitais', objective: 'Desative os cruzadores orbitais', waves: 4, enemies: 7, boss: true, color: '#ff9100' },
    pro50_42: { archetype: 'shooter', title: 'Frota Mecha: Titan', objective: 'Destrua o encouracado Titan Mecha', waves: 4, enemies: 8, boss: true, color: '#e040fb' },
    pro50_43: { archetype: 'shooter', title: 'Frota Mecha: Tempestade', objective: 'Sobreviva a 5 ondas de plasma', waves: 5, enemies: 9, boss: true, color: '#ffee00' },
    pro50_44: { archetype: 'shooter', title: 'Frota Mecha: Omega', objective: 'Derrote a frota suprema e o Nucleo Omega', waves: 5, enemies: 10, boss: true, color: '#00e676' },

    pro50_45: { archetype: 'sports', title: 'Super Striker: Copa Sul', objective: 'Marque 3 gols contra a defesa rival', points: 3, aiSpeed: 1.0, turf: 'emerald', color: '#00e676' },
    pro50_46: { archetype: 'sports', title: 'Super Striker: Arena Neon', objective: 'Marque 4 gols na arena futurista', points: 4, aiSpeed: 1.15, turf: 'cyber', color: '#00e5ff' },
    pro50_47: { archetype: 'sports', title: 'Super Striker: Estadio Ouro', objective: 'Marque 4 gols na semifinal dourada', points: 4, aiSpeed: 1.3, turf: 'gold', color: '#ffee00' },
    pro50_48: { archetype: 'sports', title: 'Super Striker: Final Mundial', objective: 'Marque 5 gols e levante a taca', points: 5, aiSpeed: 1.45, turf: 'royal', color: '#ff9100' },

    pro50_49: { archetype: 'action', title: 'Exilio Pro: Arena Sombria', objective: 'Derrote 3 ondas e o Guardiao do Exilio', waves: 3, enemies: 4, color: '#ff5252' },
    pro50_50: { archetype: 'action', title: 'Exilio Pro: Trono de Cinzas', objective: 'Sobreviva as hordas e derrote o Senhor do Exilio', waves: 4, enemies: 5, color: '#e040fb' }
};

RetroProGames.prototype.worldGameConfig = function () {
    return PRO_WORLD_CONFIG[this.key] || PRO_WORLD_CONFIG['pro50_01'];
};

RetroProGames.prototype.isWorldGame = function (key) {
    return typeof key === 'string' && key.indexOf('pro50_') === 0;
};

RetroProGames.prototype.worldArchetype = function () {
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

/* ==========================================================================
   1. SNIPER ULTRA PRO (Mira manual, vento balistico, foco, alvos moveis)
   ========================================================================== */
RetroProGames.prototype.initWorldSniper = function () {
    const world = this.worldGameConfig();
    const s = this.state;
    const lv = this.engine.level;
    const total = Math.min(14, (world.targets || 5) + Math.floor((lv - 1) / 2));
    s.time = Math.max(45, 95 - lv * 2.5);
    s.targets = total;
    s.hit = 0;
    s.ammo = 6;
    s.maxAmmo = 6;
    s.reloadTimer = 0;
    s.recoil = 0;
    s.windMax = (world.windMax || 35) + lv * 3;
    s.windX = (Math.random() * 2 - 1) * s.windMax;
    s.windY = (Math.random() * 2 - 1) * (s.windMax * 0.45);
    s.x = 320;
    s.y = 240;
    s.swayT = 0;
    s.focus = false;
    s.shots = [];
    s.theme = world.theme || 'neon';
    s.objective = world.objective;
    s.enemies = [];
    for (let i = 0; i < total; i++) {
        const speed = (34 + Math.random() * 48) * (world.moveRate || 1) * (1 + lv * 0.06);
        s.enemies.push({
            x: 70 + Math.random() * 500,
            y: 95 + Math.random() * 290,
            vx: (Math.random() < 0.5 ? -1 : 1) * speed,
            vy: (Math.random() - 0.5) * speed * 0.45,
            r: Math.max(10, 17 - Math.floor(lv / 4)),
            alive: true,
            phase: Math.random() * Math.PI * 2,
            headPulse: 0
        });
    }
};

RetroProGames.prototype.updateWorldSniper = function (dt) {
    const s = this.state;
    s.time -= dt;
    if (s.time <= 0) { this.failObjective('TEMPO ESGOTADO'); return; }

    s.swayT += dt * 2.3;
    s.recoil = Math.max(0, s.recoil - dt * 28);

    if (s.reloadTimer > 0) {
        s.reloadTimer -= dt;
        if (s.reloadTimer <= 0) {
            s.ammo = s.maxAmmo;
            s.hud = 'PENTE RECARREGADO!';
        }
    }

    s.focus = this.keyDown('KeyX') || this.keyDown('ShiftLeft');
    const moveSpd = s.focus ? 135 : 270;
    if (this.keyDown('ArrowLeft')) s.x -= moveSpd * dt;
    if (this.keyDown('ArrowRight')) s.x += moveSpd * dt;
    if (this.keyDown('ArrowUp')) s.y -= moveSpd * dt;
    if (this.keyDown('ArrowDown')) s.y += moveSpd * dt;

    const swayAmp = s.focus ? 3.5 : 13;
    s.aimX = Math.max(30, Math.min(610, s.x + Math.cos(s.swayT * 1.4) * swayAmp));
    s.aimY = Math.max(60, Math.min(430, s.y + Math.sin(s.swayT * 2.1) * swayAmp));
    s.x = Math.max(30, Math.min(610, s.x));
    s.y = Math.max(60, Math.min(430, s.y));

    for (const e of s.enemies) {
        if (!e.alive) continue;
        e.phase += dt * 2.4;
        e.x += e.vx * dt;
        e.y += (e.vy + Math.sin(e.phase) * 18) * dt;
        if (e.x < 48) { e.x = 48; e.vx = Math.abs(e.vx); }
        if (e.x > 592) { e.x = 592; e.vx = -Math.abs(e.vx); }
        if (e.y < 86) { e.y = 86; e.vy = Math.abs(e.vy); }
        if (e.y > 400) { e.y = 400; e.vy = -Math.abs(e.vy); }
    }

    if (this.keyPress('Space') && s.reloadTimer <= 0) {
        if (s.ammo <= 0) {
            s.reloadTimer = 0.85;
            s.hud = 'RECARREGANDO...';
        } else {
            s.ammo--;
            s.recoil = 10;
            this.gfx.shake = 5;
            const hitX = s.aimX + s.windX * 0.32;
            const hitY = s.aimY + s.windY * 0.32;
            let hitTarget = null;
            let headshot = false;
            for (const e of s.enemies) {
                if (!e.alive) continue;
                const d = Math.hypot(hitX - e.x, hitY - e.y);
                if (d <= e.r + 3) {
                    hitTarget = e;
                    headshot = d <= e.r * 0.45;
                    break;
                }
            }
            s.shots.push({ x0: s.aimX, y0: s.aimY, x1: hitX, y1: hitY, life: 0.35, hit: !!hitTarget });
            if (hitTarget) {
                hitTarget.alive = false;
                s.hit++;
                this.gfx.spark(hitX, hitY, headshot ? '#ffee00' : '#00e676', headshot ? 24 : 15, 130);
                this.engine.addScore(headshot ? 300 : 160);
                s.hud = headshot ? 'TIRO PERFEITO! +300' : `ALVO ABATIDO (${s.hit}/${s.targets})`;
                if (window.retroAudio) window.retroAudio.playLaser();
                s.windX = (Math.random() * 2 - 1) * s.windMax;
                s.windY = (Math.random() * 2 - 1) * (s.windMax * 0.4);
                if (s.hit >= s.targets) {
                    this.completeObjective(800 + Math.ceil(s.time) * 14);
                    return;
                }
            } else {
                this.gfx.spark(hitX, hitY, '#ff5252', 8, 70);
                s.hud = 'ERROU! COMPENSE O VENTO';
                if (window.retroAudio) window.retroAudio.playHit(220);
            }
            if (s.ammo === 0) s.reloadTimer = 0.9;
        }
    }

    for (let i = s.shots.length - 1; i >= 0; i--) {
        s.shots[i].life -= dt;
        if (s.shots[i].life <= 0) s.shots.splice(i, 1);
    }
};

RetroProGames.prototype.renderWorldSniper = function () {
    const c = this.ctx;
    const s = this.state;
    const palettes = {
        neon: ['#080c24', '#161b48', '#00e5ff'],
        desert: ['#3e1d0b', '#87481c', '#ff9100'],
        jungle: ['#062112', '#124e2b', '#00e676'],
        harbor: ['#0b1a2e', '#1a385c', '#e040fb'],
        arctic: ['#0e253d', '#29567d', '#80d8ff'],
        cave: ['#160f0c', '#33221a', '#ffab40'],
        space: ['#02030a', '#0c132b', '#ffee00'],
        road: ['#141821', '#283042', '#ff5252']
    };
    const pal = palettes[s.theme] || palettes.neon;
    this.gfx.background(pal[0], pal[1]);

    // Silhueta de cenario ao fundo
    c.fillStyle = 'rgba(0,0,0,0.32)';
    for (let i = 0; i < 12; i++) {
        const bx = i * 58;
        const bh = 70 + ((i * 47 + s.targets * 13) % 110);
        c.fillRect(bx, 430 - bh, 50, bh);
    }
    // Grade tatica sutil
    c.strokeStyle = 'rgba(255,255,255,0.06)';
    c.lineWidth = 1;
    for (let gx = 40; gx < 640; gx += 60) {
        c.beginPath(); c.moveTo(gx, 50); c.lineTo(gx, 440); c.stroke();
    }

    // Alvos com mira termica e barra de movimento
    for (const e of s.enemies) {
        if (!e.alive) continue;
        c.save();
        c.shadowColor = pal[2];
        c.shadowBlur = 10;
        c.fillStyle = '#141c2c';
        c.beginPath(); c.arc(e.x, e.y, e.r, 0, Math.PI * 2); c.fill();
        c.strokeStyle = pal[2]; c.lineWidth = 2.5; c.stroke();
        c.fillStyle = '#ff3d57';
        c.beginPath(); c.arc(e.x, e.y, e.r * 0.45, 0, Math.PI * 2); c.fill();
        c.fillStyle = '#ffffff';
        c.beginPath(); c.arc(e.x, e.y, 2.5, 0, Math.PI * 2); c.fill();
        c.restore();
    }

    // Rastros balisticos
    for (const sh of s.shots) {
        c.strokeStyle = sh.hit ? '#00e676' : '#ff5252';
        c.lineWidth = 2;
        c.beginPath(); c.moveTo(sh.x0, sh.y0); c.lineTo(sh.x1, sh.y1); c.stroke();
        c.fillStyle = sh.hit ? '#ffee00' : '#ff5252';
        c.beginPath(); c.arc(sh.x1, sh.y1, 4, 0, Math.PI * 2); c.fill();
    }

    // Luneta do atirador
    const ax = s.aimX || s.x;
    const ay = (s.aimY || s.y) - s.recoil;
    const rad = s.focus ? 38 : 48;
    c.save();
    c.strokeStyle = s.focus ? '#00e676' : '#00e5ff';
    c.lineWidth = 2;
    c.beginPath(); c.arc(ax, ay, rad, 0, Math.PI * 2); c.stroke();
    c.beginPath();
    c.moveTo(ax - rad - 10, ay); c.lineTo(ax - 8, ay);
    c.moveTo(ax + 8, ay); c.lineTo(ax + rad + 10, ay);
    c.moveTo(ax, ay - rad - 10); c.lineTo(ax, ay - 8);
    c.moveTo(ax, ay + 8); c.lineTo(ax, ay + rad + 10);
    c.stroke();
    // Ponto previsto considerando vento (dica visual leve quando foca)
    if (s.focus) {
        c.strokeStyle = 'rgba(255,238,0,0.6)';
        c.setLineDash([3, 3]);
        c.beginPath();
        c.moveTo(ax, ay);
        c.lineTo(ax + s.windX * 0.32, ay + s.windY * 0.32);
        c.stroke();
        c.setLineDash([]);
    }
    c.restore();

    // Painel de Vento e Municao
    this.gfx.panel(14, 54, 154, 56, 'VENTO & PENTE', '#00e5ff');
    const wx = Math.round(s.windX);
    this.gfx.text(`VENTO: ${wx >= 0 ? '→' : '←'} ${Math.abs(wx)} km/h`, 24, 86, 11, '#ffee00');
    this.gfx.text(`BALAS: ${s.reloadTimer > 0 ? 'RECARGA' : `${s.ammo}/${s.maxAmmo}`}`, 24, 102, 11, s.ammo > 0 ? '#00e676' : '#ff5252');
    this.gfx.panel(496, 54, 130, 44, 'ALVOS', pal[2]);
    this.gfx.glowText(`${s.hit} / ${s.targets}`, 561, 88, 15, '#ffffff', 'center');
    this.gfx.text('Setas: mira  •  X/Shift: segurar respiracao  •  ESPACO: atira', 320, 464, 11, '#cfd8e3', 'center');
};

/* ==========================================================================
   2. CACADOR DE METEOROS PRO (Nave coletora, dash magnetico, combos, bombas)
   ========================================================================== */
RetroProGames.prototype.initWorldCatch = function () {
    const world = this.worldGameConfig();
    const s = this.state;
    const lv = this.engine.level;
    s.time = Math.max(45, 95 - lv * 2);
    s.target = (world.items || 10) + Math.floor((lv - 1) * 1.2);
    s.caught = 0;
    s.combo = 0;
    s.fallSpeed = (world.fallSpeed || 135) + lv * 9;
    s.bombRatio = Math.min(0.48, (world.bombRatio || 0.25) + lv * 0.012);
    s.wind = world.wind || 0;
    s.accent = world.color || '#00e5ff';
    s.objective = world.objective;
    s.px = 320;
    s.py = 414;
    s.pw = 74;
    s.dashCooldown = 0;
    s.dashTimer = 0;
    s.spawnTimer = 0.2;
    s.items = [];
    s.stars = [];
    for (let i = 0; i < 40; i++) {
        s.stars.push({ x: Math.random() * 640, y: 48 + Math.random() * 400, spd: 20 + Math.random() * 55, r: 1 + Math.random() * 1.5 });
    }
};

RetroProGames.prototype.updateWorldCatch = function (dt) {
    const s = this.state;
    s.time -= dt;
    if (s.time <= 0) { this.failObjective('TEMPO ESGOTADO'); return; }

    s.dashCooldown = Math.max(0, s.dashCooldown - dt);
    s.dashTimer = Math.max(0, s.dashTimer - dt);
    if (this.keyPress('Space') && s.dashCooldown <= 0) {
        s.dashTimer = 0.28;
        s.dashCooldown = 1.4;
        this.gfx.spark(s.px, s.py, s.accent, 14, 140);
        if (window.retroAudio) window.retroAudio.playJump();
    }

    const spd = s.dashTimer > 0 ? 580 : 340;
    if (this.keyDown('ArrowLeft')) s.px -= spd * dt;
    if (this.keyDown('ArrowRight')) s.px += spd * dt;
    s.px = Math.max(46, Math.min(594, s.px));

    for (const st of s.stars) {
        st.y += st.spd * dt;
        if (st.y > 460) { st.y = 48; st.x = Math.random() * 640; }
    }

    s.spawnTimer -= dt;
    if (s.spawnTimer <= 0) {
        s.spawnTimer = Math.max(0.24, 0.72 - this.engine.level * 0.025);
        const r = Math.random();
        const kind = r < s.bombRatio ? 'bomb' : (r < s.bombRatio + 0.14 ? 'gold' : 'good');
        s.items.push({
            x: 36 + Math.random() * 568,
            y: 44,
            r: kind === 'gold' ? 11 : 10,
            kind: kind,
            vy: s.fallSpeed * (kind === 'gold' ? 1.25 : 0.85 + Math.random() * 0.35),
            vx: s.wind + (Math.random() - 0.5) * 26,
            rot: Math.random() * Math.PI * 2
        });
    }

    const catchHalf = s.dashTimer > 0 ? s.pw * 0.75 : s.pw * 0.55;
    for (let i = s.items.length - 1; i >= 0; i--) {
        const it = s.items[i];
        it.x += it.vx * dt;
        it.y += it.vy * dt;
        it.rot += dt * 3;
        if (it.x < 24 || it.x > 616) it.vx *= -1;

        // Atracao magnetica leve durante dash
        if (s.dashTimer > 0 && it.kind !== 'bomb' && Math.hypot(it.x - s.px, it.y - s.py) < 110) {
            it.x += (s.px - it.x) * 8 * dt;
            it.y += (s.py - it.y) * 8 * dt;
        }

        if (Math.abs(it.x - s.px) < catchHalf && Math.abs(it.y - s.py) < 20) {
            s.items.splice(i, 1);
            if (it.kind === 'bomb') {
                s.combo = 0;
                this.gfx.shake = 10;
                this.gfx.spark(it.x, it.y, '#ff3355', 22, 150);
                s.hud = 'BOMBA! COMBO ZERADO';
                if (!this.engine.loseLife()) return;
            } else {
                const gain = it.kind === 'gold' ? 2 : 1;
                s.caught += gain;
                s.combo++;
                this.engine.addScore(100 * gain + s.combo * 20);
                this.gfx.spark(it.x, it.y, it.kind === 'gold' ? '#ffee00' : s.accent, 14, 110);
                s.hud = it.kind === 'gold' ? `METEORO DOURADO +2! COMBO x${s.combo}` : `COMBO x${s.combo}`;
                if (window.retroAudio) window.retroAudio.playPowerup();
                if (s.caught >= s.target) {
                    this.completeObjective(750 + Math.ceil(s.time) * 10);
                    return;
                }
            }
            continue;
        }
        if (it.y > 465) s.items.splice(i, 1);
    }
};

RetroProGames.prototype.renderWorldCatch = function () {
    const c = this.ctx;
    const s = this.state;
    this.gfx.background('#050918', '#101d3b');
    c.fillStyle = 'rgba(255,255,255,0.55)';
    for (const st of s.stars) {
        c.beginPath(); c.arc(st.x, st.y, st.r, 0, Math.PI * 2); c.fill();
    }

    for (const it of s.items) {
        c.save();
        c.translate(it.x, it.y);
        c.rotate(it.rot);
        if (it.kind === 'bomb') {
            c.fillStyle = '#200810';
            c.beginPath(); c.arc(0, 0, it.r + 2, 0, Math.PI * 2); c.fill();
            c.strokeStyle = '#ff3355'; c.lineWidth = 2.5; c.stroke();
            c.fillStyle = '#ff3355';
            c.fillRect(-5, -2, 10, 4); c.fillRect(-2, -5, 4, 10);
        } else {
            const col = it.kind === 'gold' ? '#ffee00' : s.accent;
            this.gfx.star(0, 0, it.r + 2, 5, col, '#ffffff');
        }
        c.restore();
    }

    // Nave coletora com escudo de energia
    c.save();
    const w = s.dashTimer > 0 ? s.pw * 1.3 : s.pw;
    const g = c.createLinearGradient(s.px - w / 2, 0, s.px + w / 2, 0);
    g.addColorStop(0, '#0b3b5e'); g.addColorStop(0.5, s.accent); g.addColorStop(1, '#0b3b5e');
    this.gfx.roundRect(s.px - w / 2, s.py - 8, w, 18, 9, g, '#ffffff');
    c.strokeStyle = s.dashTimer > 0 ? '#ffee00' : s.accent;
    c.lineWidth = 2.5;
    c.beginPath();
    c.arc(s.px, s.py - 2, w * 0.45, Math.PI * 1.1, Math.PI * 1.9);
    c.stroke();
    c.restore();

    this.gfx.bar(18, 434, 210, 10, Math.min(1, s.caught / s.target), s.accent, `COLETADOS ${s.caught}/${s.target}`);
    this.gfx.bar(412, 434, 210, 10, s.dashCooldown <= 0 ? 1 : 1 - s.dashCooldown / 1.4, '#ffee00', s.dashCooldown <= 0 ? 'IMA PRONTO (ESPACO)' : 'RECARREGANDO');
    this.gfx.text('← → move nave  •  ESPACO: Pulso Magnetico  •  Desvie das bombas vermelhas', 320, 464, 11, '#cfd8e3', 'center');
};

/* ==========================================================================
   3. TEXAS HOLDEM POKER PRO (52 cartas, Flop/Turn/River, avaliador 7 cartas)
   ========================================================================== */
RetroProGames.prototype.evalPoker5 = function (cards5) {
    const rankMap = { '2': 2, '3': 3, '4': 4, '5': 5, '6': 6, '7': 7, '8': 8, '9': 9, '10': 10, 'J': 11, 'Q': 12, 'K': 13, 'A': 14 };
    const ranks = cards5.map(c => rankMap[c.rank]).sort((a, b) => b - a);
    const counts = {};
    for (const r of ranks) counts[r] = (counts[r] || 0) + 1;
    const groups = Object.entries(counts).map(([r, n]) => ({ r: Number(r), n })).sort((a, b) => b.n - a.n || b.r - a.r);
    const flush = cards5.every(c => c.suit === cards5[0].suit);
    const uniq = [...new Set(ranks)];
    let straightHigh = 0;
    if (uniq.length === 5) {
        if (uniq[0] - uniq[4] === 4) straightHigh = uniq[0];
        else if (uniq[0] === 14 && uniq[1] === 5 && uniq[4] === 2) straightHigh = 5;
    }
    let cat = 0;
    let kickers = groups.map(g => g.r);
    if (flush && straightHigh) { cat = 8; kickers = [straightHigh]; }
    else if (groups[0].n === 4) cat = 7;
    else if (groups[0].n === 3 && groups[1] && groups[1].n === 2) cat = 6;
    else if (flush) { cat = 5; kickers = ranks; }
    else if (straightHigh) { cat = 4; kickers = [straightHigh]; }
    else if (groups[0].n === 3) cat = 3;
    else if (groups[0].n === 2 && groups[1] && groups[1].n === 2) cat = 2;
    else if (groups[0].n === 2) cat = 1;
    let score = cat * 100000000;
    for (let i = 0; i < kickers.length; i++) score += kickers[i] * Math.pow(15, 4 - i);
    return { score, cat };
};

RetroProGames.prototype.evalPokerBest = function (cards) {
    const names = ['Carta Alta', 'Par', 'Dois Pares', 'Trinca', 'Sequencia', 'Flush', 'Full House', 'Quadra', 'Straight Flush'];
    if (!cards || cards.length < 5) {
        const rankMap = { '2': 2, '3': 3, '4': 4, '5': 5, '6': 6, '7': 7, '8': 8, '9': 9, '10': 10, 'J': 11, 'Q': 12, 'K': 13, 'A': 14 };
        const r = (cards || []).map(c => rankMap[c.rank]).sort((a, b) => b - a);
        const pair = r.length >= 2 && r[0] === r[1];
        return { score: pair ? 100000000 + r[0] * 50000 : (r[0] || 0) * 50000, cat: pair ? 1 : 0, name: pair ? 'Par na Mao' : 'Carta Alta' };
    }
    let best = { score: -1, cat: 0 };
    const n = cards.length;
    for (let a = 0; a < n - 4; a++)
        for (let b = a + 1; b < n - 3; b++)
            for (let c = b + 1; c < n - 2; c++)
                for (let d = c + 1; d < n - 1; d++)
                    for (let e = d + 1; e < n; e++) {
                        const res = this.evalPoker5([cards[a], cards[b], cards[c], cards[d], cards[e]]);
                        if (res.score > best.score) best = res;
                    }
    best.name = names[best.cat] || 'Carta Alta';
    return best;
};

RetroProGames.prototype.dealPokerHand = function () {
    const s = this.state;
    const suits = ['♠', '♥', '♦', '♣'];
    const ranks = ['2', '3', '4', '5', '6', '7', '8', '9', '10', 'J', 'Q', 'K', 'A'];
    const deck = [];
    for (const su of suits) for (const ra of ranks) deck.push({ rank: ra, suit: su });
    for (let i = deck.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        const tmp = deck[i]; deck[i] = deck[j]; deck[j] = tmp;
    }
    s.deck = deck;
    s.pHand = [deck.pop(), deck.pop()];
    s.aiHand = [deck.pop(), deck.pop()];
    s.board = [deck.pop(), deck.pop(), deck.pop(), deck.pop(), deck.pop()];
    s.revealed = 0; // 0 preflop, 3 flop, 4 turn, 5 river
    const ante = Math.min(s.blind, s.pChips, s.aiChips);
    s.pChips -= ante;
    s.aiChips -= ante;
    s.pot = ante * 2;
    s.stage = 'bet';
    s.selOpt = 0;
    s.revealTimer = 0;
    s.roundResult = '';
};

RetroProGames.prototype.initWorldPoker = function () {
    const world = this.worldGameConfig();
    const s = this.state;
    const lv = this.engine.level;
    s.time = 180;
    s.pChips = world.startChips || 1000;
    s.aiChips = (world.startChips || 1000) + (lv - 1) * 120;
    s.blind = (world.blind || 40) + Math.floor(lv / 2) * 10;
    s.aiStrength = Math.min(0.95, (world.aiStrength || 0.5) + lv * 0.02);
    s.round = 1;
    s.objective = world.objective;
    this.dealPokerHand();
};

RetroProGames.prototype.resolvePokerShowdown = function (foldedBy) {
    const s = this.state;
    if (foldedBy === 'player') {
        s.aiChips += s.pot;
        s.roundResult = `VOCE CORREU — RIVAL LEVA $${s.pot}`;
    } else if (foldedBy === 'ai') {
        s.pChips += s.pot;
        this.engine.addScore(250);
        s.roundResult = `RIVAL CORREU! VOCE GANHOU $${s.pot}`;
    } else {
        s.revealed = 5;
        const pBest = this.evalPokerBest(s.pHand.concat(s.board));
        const aBest = this.evalPokerBest(s.aiHand.concat(s.board));
        if (pBest.score > aBest.score) {
            s.pChips += s.pot;
            this.engine.addScore(350 + pBest.cat * 120);
            this.gfx.spark(320, 260, '#00e676', 20, 120);
            s.roundResult = `VITORIA! ${pBest.name} vs ${aBest.name} (+$${s.pot})`;
            if (window.retroAudio) window.retroAudio.playPowerup();
        } else if (aBest.score > pBest.score) {
            s.aiChips += s.pot;
            this.gfx.spark(320, 140, '#ff5252', 14, 100);
            s.roundResult = `RIVAL VENCEU: ${aBest.name} vs ${pBest.name}`;
        } else {
            s.pChips += Math.floor(s.pot / 2);
            s.aiChips += Math.ceil(s.pot / 2);
            s.roundResult = `EMPATE (${pBest.name}) — POTE DIVIDIDO`;
        }
    }
    s.stage = 'showdown';
    s.revealTimer = 2.0;
    s.hud = s.roundResult;
};

RetroProGames.prototype.updateWorldPoker = function (dt) {
    const s = this.state;
    s.time -= dt;
    if (s.time <= 0) {
        if (s.pChips >= s.aiChips) this.completeObjective(800 + s.pChips);
        else this.failObjective('FICHAS INSUFICIENTES');
        return;
    }
    if (s.stage === 'showdown') {
        s.revealTimer -= dt;
        if (s.revealTimer <= 0 || this.keyPress('Space')) {
            if (s.aiChips <= 0) { this.completeObjective(1200 + s.pChips); return; }
            if (s.pChips <= 0) { this.failObjective('SUAS FICHAS ACABARAM'); return; }
            s.round++;
            this.dealPokerHand();
        }
        return;
    }
    if (this.keyPress('ArrowLeft')) s.selOpt = (s.selOpt + 3) % 4;
    if (this.keyPress('ArrowRight')) s.selOpt = (s.selOpt + 1) % 4;
    if (this.keyPress('Space')) {
        const opt = s.selOpt; // 0: Check/Call, 1: Bet, 2: All-In, 3: Fold
        if (opt === 3) { this.resolvePokerShowdown('player'); return; }
        let bet = opt === 0 ? 0 : (opt === 1 ? Math.min(s.blind * 2, s.pChips) : s.pChips);
        bet = Math.min(bet, s.pChips);
        const aiEval = this.evalPokerBest(s.aiHand.concat(s.board.slice(0, s.revealed)));
        const bluff = Math.random() < (0.18 * s.aiStrength);
        const aiCalls = bet === 0 || aiEval.cat >= 1 || bluff || bet <= s.blind * 2;
        if (!aiCalls && Math.random() < 0.65) {
            s.pChips -= bet; s.pot += bet;
            this.resolvePokerShowdown('ai');
            return;
        }
        const aiBet = Math.min(s.aiChips, bet > 0 ? bet : (aiEval.cat >= 2 ? s.blind : 0));
        s.pChips -= bet;
        s.aiChips -= aiBet;
        s.pot += bet + aiBet;
        if (window.retroAudio) window.retroAudio.playCoin();

        if (s.revealed === 0) s.revealed = 3;
        else if (s.revealed < 5) s.revealed++;
        else { this.resolvePokerShowdown(null); return; }
        if (s.pChips === 0 || s.aiChips === 0) this.resolvePokerShowdown(null);
    }
};

RetroProGames.prototype.renderWorldPoker = function () {
    const c = this.ctx;
    const s = this.state;
    this.gfx.background('#0b1622', '#060c14');
    // Mesa oval de feltro
    c.save();
    c.fillStyle = '#4e2a14';
    c.beginPath(); c.ellipse(320, 232, 278, 152, 0, 0, Math.PI * 2); c.fill();
    c.strokeStyle = '#d49a56'; c.lineWidth = 4; c.stroke();
    const felt = c.createRadialGradient(320, 232, 30, 320, 232, 260);
    felt.addColorStop(0, '#0f7a4f'); felt.addColorStop(1, '#064028');
    c.fillStyle = felt;
    c.beginPath(); c.ellipse(320, 232, 256, 132, 0, 0, Math.PI * 2); c.fill();
    c.restore();

    const drawCard = (card, x, y, hidden) => {
        if (hidden) {
            this.gfx.roundRect(x, y, 42, 60, 6, '#1a2b5c', '#6ea8ff');
            this.gfx.roundRect(x + 5, y + 5, 32, 50, 4, '#243c7a', 'rgba(255,255,255,0.25)');
            return;
        }
        this.gfx.roundRect(x, y, 42, 60, 6, '#f8fafc', '#cbd5e1');
        const red = card.suit === '♥' || card.suit === '♦';
        const col = red ? '#d32f2f' : '#111827';
        this.gfx.text(card.rank, x + 6, y + 17, 13, col);
        this.gfx.text(card.suit, x + 21, y + 43, 20, col, 'center');
    };

    // Cartas do rival
    drawCard(s.aiHand[0], 274, 88, s.stage !== 'showdown');
    drawCard(s.aiHand[1], 324, 88, s.stage !== 'showdown');
    this.gfx.panel(18, 72, 136, 48, 'RIVAL', '#ff5252');
    this.gfx.glowText(`$${s.aiChips}`, 86, 108, 15, '#ffffff', 'center');

    // Cartas comunitarias
    for (let i = 0; i < 5; i++) {
        drawCard(s.board[i], 195 + i * 52, 198, i >= s.revealed);
    }
    this.gfx.panel(486, 72, 136, 48, 'POTE', '#ffee00');
    this.gfx.glowText(`$${s.pot}`, 554, 108, 15, '#ffee00', 'center');

    // Cartas do jogador
    drawCard(s.pHand[0], 274, 304, false);
    drawCard(s.pHand[1], 324, 304, false);
    const best = this.evalPokerBest(s.pHand.concat(s.board.slice(0, s.revealed)));
    this.gfx.panel(18, 324, 146, 52, 'SUAS FICHAS', '#00e676');
    this.gfx.glowText(`$${s.pChips}`, 91, 362, 15, '#00e676', 'center');
    this.gfx.text(best.name.toUpperCase(), 320, 384, 12, '#ffee00', 'center');

    // Botoes de acao
    const opts = ['PASSAR / PAGAR', `APOSTAR $${s.blind * 2}`, 'ALL-IN', 'CORRER'];
    opts.forEach((lbl, idx) => {
        const bx = 52 + idx * 138;
        const active = s.stage === 'bet' && s.selOpt === idx;
        this.gfx.roundRect(bx, 404, 126, 30, 8, active ? '#00e5ff' : 'rgba(15,24,46,0.9)', active ? '#ffffff' : '#4a628a');
        this.gfx.text(lbl, bx + 63, 423, 10, active ? '#04101f' : '#e6edf3', 'center');
    });
    this.gfx.text('← → escolhe acao  •  ESPACO confirma  •  Venca todas as fichas do rival', 320, 464, 11, '#cfd8e3', 'center');
};

/* ==========================================================================
   4. COROA DO TRONO PRO (Estrategia tatica por turnos em grid 7x5)
   ========================================================================== */
RetroProGames.prototype.initWorldBoard = function () {
    const world = this.worldGameConfig();
    const s = this.state;
    const lv = this.engine.level;
    s.time = 150;
    s.objective = world.objective;
    s.W = 7; s.H = 5;
    s.cx = 0; s.cy = 2;
    s.selected = null;
    s.turn = 'player';
    s.aiTimer = 0;
    s.aiAggro = Math.min(0.95, (world.aiAggro || 0.5) + lv * 0.025);
    s.owners = Array.from({ length: 5 }, (_, y) => Array.from({ length: 7 }, (_, x) => (x < 2 ? 'p' : (x > 4 ? 'a' : 'n'))));
    s.units = [];
    const n = Math.min(6, (world.armyCount || 4) + Math.floor(lv / 5));
    s.units.push({ id: 1, team: 'p', kind: 'K', hp: 18, atk: 5, x: 0, y: 2 });
    s.units.push({ id: 2, team: 'a', kind: 'K', hp: 18 + Math.floor(lv / 2), atk: 5, x: 6, y: 2 });
    for (let i = 1; i < n; i++) {
        const py = (i * 2) % 5;
        const px = i % 2 === 0 ? 1 : 0;
        s.units.push({ id: 10 + i, team: 'p', kind: i % 2 === 0 ? 'C' : 'S', hp: 10, atk: i % 2 === 0 ? 4 : 3, x: px, y: py });
        s.units.push({ id: 30 + i, team: 'a', kind: i % 2 === 0 ? 'C' : 'S', hp: 10 + Math.floor(lv / 3), atk: i % 2 === 0 ? 4 : 3, x: 6 - px, y: 4 - py });
    }
};

RetroProGames.prototype.boardUnitAt = function (x, y) {
    return this.state.units.find(u => u.hp > 0 && u.x === x && u.y === y);
};

RetroProGames.prototype.updateWorldBoard = function (dt) {
    const s = this.state;
    s.time -= dt;
    if (s.time <= 0) { this.failObjective('TEMPO ESGOTADO'); return; }

    if (s.turn === 'ai') {
        s.aiTimer -= dt;
        if (s.aiTimer > 0) return;
        const aiUnits = s.units.filter(u => u.team === 'a' && u.hp > 0);
        const pUnits = s.units.filter(u => u.team === 'p' && u.hp > 0);
        if (!aiUnits.length) { this.completeObjective(1100); return; }
        let acted = false;
        for (const u of aiUnits) {
            const adj = pUnits.find(p => Math.abs(p.x - u.x) + Math.abs(p.y - u.y) === 1);
            if (adj) {
                adj.hp -= u.atk;
                this.gfx.spark(110 + adj.x * 70, 118 + adj.y * 62, '#ff5252', 14, 110);
                s.hud = adj.hp <= 0 ? 'UNIDADE PERDIDA!' : `RIVAL ATACOU (-${u.atk} HP)`;
                acted = true; break;
            }
        }
        if (!acted) {
            const mover = aiUnits[Math.floor(Math.random() * aiUnits.length)];
            const target = pUnits.find(p => p.kind === 'K') || pUnits[0];
            const dirs = [[1, 0], [-1, 0], [0, 1], [0, -1]];
            let best = null, bestD = 999;
            for (const [dx, dy] of dirs) {
                const nx = mover.x + dx, ny = mover.y + dy;
                if (nx < 0 || nx >= s.W || ny < 0 || ny >= s.H) continue;
                if (this.boardUnitAt(nx, ny)) continue;
                const d = Math.abs(nx - target.x) + Math.abs(ny - target.y);
                if (d < bestD) { bestD = d; best = [nx, ny]; }
            }
            if (best) {
                mover.x = best[0]; mover.y = best[1];
                s.owners[mover.y][mover.x] = 'a';
            }
        }
        const pKing = s.units.find(u => u.team === 'p' && u.kind === 'K');
        if (!pKing || pKing.hp <= 0) { this.failObjective('SEU REI CAIU'); return; }
        s.turn = 'player';
        return;
    }

    if (this.keyPress('ArrowLeft')) s.cx = (s.cx + s.W - 1) % s.W;
    if (this.keyPress('ArrowRight')) s.cx = (s.cx + 1) % s.W;
    if (this.keyPress('ArrowUp')) s.cy = (s.cy + s.H - 1) % s.H;
    if (this.keyPress('ArrowDown')) s.cy = (s.cy + 1) % s.H;

    if (this.keyPress('Space')) {
        const here = this.boardUnitAt(s.cx, s.cy);
        if (!s.selected) {
            if (here && here.team === 'p') {
                s.selected = here;
                s.hud = 'ESCOLHA CASA VIZINHA PARA MOVER OU ATACAR';
            }
        } else if (s.selected === here) {
            s.selected = null;
        } else {
            const dist = Math.abs(s.cx - s.selected.x) + Math.abs(s.cy - s.selected.y);
            const range = s.selected.kind === 'C' ? 2 : 1;
            if (dist >= 1 && dist <= range) {
                if (here && here.team === 'a') {
                    here.hp -= s.selected.atk;
                    this.engine.addScore(180);
                    this.gfx.spark(110 + here.x * 70, 118 + here.y * 62, '#00e676', 18, 120);
                    if (window.retroAudio) window.retroAudio.playHit(620);
                    if (here.kind === 'K' && here.hp <= 0) {
                        this.completeObjective(1200 + Math.ceil(s.time) * 8);
                        return;
                    }
                    s.selected = null;
                    s.turn = 'ai'; s.aiTimer = 0.45;
                } else if (!here) {
                    s.selected.x = s.cx; s.selected.y = s.cy;
                    s.owners[s.cy][s.cx] = 'p';
                    const owned = s.owners.flat().filter(o => o === 'p').length;
                    if (owned >= Math.ceil(s.W * s.H * 0.65)) {
                        this.completeObjective(1000 + owned * 30);
                        return;
                    }
                    s.selected = null;
                    s.turn = 'ai'; s.aiTimer = 0.45;
                }
            } else if (here && here.team === 'p') {
                s.selected = here;
            }
        }
    }
};

RetroProGames.prototype.renderWorldBoard = function () {
    const c = this.ctx;
    const s = this.state;
    this.gfx.background('#0c1026', '#181436');
    const ox = 75, oy = 86, cw = 70, ch = 62;
    let pTer = 0;
    for (let y = 0; y < s.H; y++) {
        for (let x = 0; x < s.W; x++) {
            const o = s.owners[y][x];
            if (o === 'p') pTer++;
            const fill = o === 'p' ? 'rgba(0,176,255,0.28)' : (o === 'a' ? 'rgba(255,82,82,0.28)' : 'rgba(255,255,255,0.06)');
            const isSel = s.cx === x && s.cy === y;
            const validMove = s.selected && (Math.abs(x - s.selected.x) + Math.abs(y - s.selected.y)) <= (s.selected.kind === 'C' ? 2 : 1);
            this.gfx.roundRect(ox + x * cw + 2, oy + y * ch + 2, cw - 4, ch - 4, 8, fill, isSel ? '#ffee00' : (validMove ? '#00e676' : 'rgba(255,255,255,0.18)'));
        }
    }

    for (const u of s.units) {
        if (u.hp <= 0) continue;
        const ux = ox + u.x * cw + cw / 2;
        const uy = oy + u.y * ch + ch / 2;
        const col = u.team === 'p' ? '#00e5ff' : '#ff5252';
        c.save();
        c.fillStyle = u === s.selected ? '#ffee00' : col;
        c.beginPath(); c.arc(ux, uy - 4, u.kind === 'K' ? 18 : 14, 0, Math.PI * 2); c.fill();
        c.strokeStyle = '#ffffff'; c.lineWidth = u.kind === 'K' ? 3 : 1.5; c.stroke();
        this.gfx.text(u.kind === 'K' ? 'REI' : (u.kind === 'C' ? 'CAV' : 'SOL'), ux, uy, 10, '#04101f', 'center');
        this.gfx.text(`HP ${u.hp}`, ux, uy + 22, 9, '#ffffff', 'center');
        c.restore();
    }
    this.gfx.text(`TERRITORIO: ${Math.round((pTer / (s.W * s.H)) * 100)}% / 65%`, 320, 424, 12, '#00e676', 'center');
    this.gfx.text('Setas: cursor  •  ESPACO: seleciona/move/ataca  •  Derrote o REI rival ou domine 65%', 320, 464, 11, '#cfd8e3', 'center');
};

/* ==========================================================================
   5. SALVA-TEMPOS PRO (Dungeon top-down com reliquias, sentinelas, pulso)
   ========================================================================== */
RetroProGames.prototype.initWorldAdventure = function () {
    const world = this.worldGameConfig();
    const s = this.state;
    const lv = this.engine.level;
    s.time = Math.max(45, 95 - lv * 2);
    s.objective = world.objective;
    s.accent = world.color || '#40c4ff';
    s.px = 70; s.py = 240;
    s.pulseCD = 0; s.freezeT = 0; s.invuln = 0;
    s.need = (world.relics || 4) + Math.floor((lv - 1) / 3);
    s.collected = 0;
    s.portal = { x: 570, y: 240, open: false };
    s.walls = [
        { x: 180, y: 120, w: 28, h: 150 },
        { x: 310, y: 210, w: 28, h: 170 },
        { x: 440, y: 100, w: 28, h: 160 }
    ];
    s.relics = [];
    for (let i = 0; i < s.need; i++) {
        let rx, ry;
        do {
            rx = 110 + Math.random() * 420;
            ry = 86 + Math.random() * 310;
        } while (s.walls.some(w => rx > w.x - 16 && rx < w.x + w.w + 16 && ry > w.y - 16 && ry < w.y + w.h + 16));
        s.relics.push({ x: rx, y: ry, got: false, bob: i });
    }
    const gCount = Math.min(8, (world.guards || 3) + Math.floor(lv / 4));
    s.guards = [];
    for (let i = 0; i < gCount; i++) {
        const ang = Math.random() * Math.PI * 2;
        const spd = (75 + lv * 6);
        s.guards.push({ x: 220 + (i * 55) % 320, y: 100 + (i * 75) % 280, vx: Math.cos(ang) * spd, vy: Math.sin(ang) * spd, r: 12 });
    }
};

RetroProGames.prototype.updateWorldAdventure = function (dt) {
    const s = this.state;
    s.time -= dt;
    if (s.time <= 0) { this.failObjective('TEMPO ESGOTADO'); return; }
    s.pulseCD = Math.max(0, s.pulseCD - dt);
    s.freezeT = Math.max(0, s.freezeT - dt);
    s.invuln = Math.max(0, s.invuln - dt);

    if (this.keyPress('Space') && s.pulseCD <= 0) {
        s.freezeT = 2.6;
        s.pulseCD = 6.0;
        this.gfx.spark(s.px, s.py, '#00e5ff', 28, 160);
        s.hud = 'PULSO TEMPORAL! GUARDIOES CONGELADOS';
        if (window.retroAudio) window.retroAudio.playPowerup();
    }

    let mx = 0, my = 0;
    if (this.keyDown('ArrowLeft')) mx -= 1;
    if (this.keyDown('ArrowRight')) mx += 1;
    if (this.keyDown('ArrowUp')) my -= 1;
    if (this.keyDown('ArrowDown')) my += 1;
    const len = Math.hypot(mx, my) || 1;
    const nx = Math.max(36, Math.min(604, s.px + (mx / len) * 210 * dt));
    const ny = Math.max(76, Math.min(420, s.py + (my / len) * 210 * dt));
    const hitsWall = (x, y) => s.walls.some(w => x + 12 > w.x && x - 12 < w.x + w.w && y + 12 > w.y && y - 12 < w.y + w.h);
    if (!hitsWall(nx, s.py)) s.px = nx;
    if (!hitsWall(s.px, ny)) s.py = ny;

    for (const r of s.relics) {
        r.bob += dt * 4;
        if (!r.got && Math.hypot(r.x - s.px, r.y - s.py) < 22) {
            r.got = true;
            s.collected++;
            this.engine.addScore(150);
            this.gfx.spark(r.x, r.y, '#ffee00', 14, 100);
            if (window.retroAudio) window.retroAudio.playCoin();
            if (s.collected >= s.need) {
                s.portal.open = true;
                s.hud = 'PORTAL ABERTO! VA PARA A SAIDA A DIREITA';
            }
        }
    }

    if (s.freezeT <= 0) {
        for (const g of s.guards) {
            g.x += g.vx * dt; g.y += g.vy * dt;
            if (g.x < 40 || g.x > 600) g.vx *= -1;
            if (g.y < 76 || g.y > 416) g.vy *= -1;
            if (s.invuln <= 0 && Math.hypot(g.x - s.px, g.y - s.py) < 22) {
                s.invuln = 1.2;
                this.gfx.shake = 8;
                this.gfx.spark(s.px, s.py, '#ff5252', 18, 120);
                if (!this.engine.loseLife()) return;
            }
        }
    }
    if (s.portal.open && Math.hypot(s.portal.x - s.px, s.portal.y - s.py) < 26) {
        this.completeObjective(900 + Math.ceil(s.time) * 12);
    }
};

RetroProGames.prototype.renderWorldAdventure = function () {
    const c = this.ctx;
    const s = this.state;
    this.gfx.background('#0b1324', '#16203d');
    this.gfx.roundRect(22, 62, 596, 374, 12, 'rgba(10,16,32,0.7)', 'rgba(100,180,255,0.28)');

    for (const w of s.walls) {
        this.gfx.roundRect(w.x, w.y, w.w, w.h, 6, '#263455', s.accent);
    }
    // Portal
    c.save();
    c.strokeStyle = s.portal.open ? '#00e676' : '#4a5568';
    c.lineWidth = 4;
    c.beginPath(); c.arc(s.portal.x, s.portal.y, 20, 0, Math.PI * 2); c.stroke();
    this.gfx.text(s.portal.open ? 'PORTAL' : 'TRANCADO', s.portal.x, s.portal.y + 32, 10, s.portal.open ? '#00e676' : '#94a3b8', 'center');
    c.restore();

    for (const r of s.relics) {
        if (r.got) continue;
        const ry = r.y + Math.sin(r.bob) * 4;
        c.fillStyle = '#ffee00';
        c.beginPath(); c.arc(r.x, ry, 9, 0, Math.PI * 2); c.fill();
        c.strokeStyle = '#ffffff'; c.lineWidth = 2; c.stroke();
    }
    for (const g of s.guards) {
        c.fillStyle = s.freezeT > 0 ? '#80d8ff' : '#ff3d57';
        c.beginPath(); c.arc(g.x, g.y, g.r, 0, Math.PI * 2); c.fill();
        c.strokeStyle = '#ffffff'; c.lineWidth = 1.5; c.stroke();
    }
    if (s.invuln <= 0 || Math.floor(s.invuln * 12) % 2 === 0) {
        c.fillStyle = s.accent;
        c.beginPath(); c.arc(s.px, s.py, 12, 0, Math.PI * 2); c.fill();
        c.strokeStyle = '#ffffff'; c.lineWidth = 2; c.stroke();
    }
    this.gfx.bar(18, 442, 190, 10, s.collected / s.need, '#ffee00', `RELIQUIAS ${s.collected}/${s.need}`);
    this.gfx.bar(430, 442, 190, 10, s.pulseCD <= 0 ? 1 : 1 - s.pulseCD / 6, '#00e5ff', s.pulseCD <= 0 ? 'PULSO PRONTO (ESPACO)' : 'RECARGA PULSO');
    this.gfx.text('Setas: mover  •  ESPACO: Congelar sentinelas  •  Salve os relogios e entre no portal', 320, 466, 11, '#cfd8e3', 'center');
};

/* ==========================================================================
   6. FERRARI GP DRIFT PRO (Circuito top-down oval/curvado, drift, turbo, rivais)
   ========================================================================== */
RetroProGames.prototype.initWorldRacer = function () {
    const world = this.worldGameConfig();
    const s = this.state;
    const lv = this.engine.level;
    s.time = Math.max(55, 115 - lv * 2.5);
    s.objective = world.objective;
    s.lapsTarget = (world.laps || 3) + Math.floor((lv - 1) / 5);
    s.laps = 0;
    s.checkpoint = false;
    s.x = 320; s.y = 374;
    s.angle = 0;
    s.speed = 0;
    s.drift = false;
    s.turbo = 0;
    s.boostT = 0;
    s.accent = world.color || '#ff1744';
    s.skids = [];
    s.rivals = [];
    const rCount = Math.min(6, (world.rivals || 2) + Math.floor(lv / 4));
    for (let i = 0; i < rCount; i++) {
        s.rivals.push({ theta: (i + 1) * 0.9, spd: 0.72 + (i % 3) * 0.14 + lv * 0.025, lane: i % 2 === 0 ? -18 : 18, color: ['#00e5ff', '#ffee00', '#00e676', '#e040fb'][i % 4] });
    }
};

RetroProGames.prototype.updateWorldRacer = function (dt) {
    const s = this.state;
    s.time -= dt;
    if (s.time <= 0) { this.failObjective('TEMPO ESGOTADO'); return; }

    s.boostT = Math.max(0, s.boostT - dt);
    const drifting = this.keyDown('Space');
    if (s.drift && !drifting && s.turbo >= 0.45) {
        s.boostT = 1.1;
        s.turbo = 0;
        this.gfx.spark(s.x, s.y, '#ff9100', 16, 120);
        if (window.retroAudio) window.retroAudio.playPowerup();
    }
    s.drift = drifting && s.speed > 95;

    const maxSpd = s.boostT > 0 ? 340 : 250;
    if (this.keyDown('ArrowUp')) s.speed = Math.min(maxSpd, s.speed + 230 * dt);
    else if (this.keyDown('ArrowDown')) s.speed = Math.max(-70, s.speed - 280 * dt);
    else s.speed *= Math.pow(0.45, dt);

    const turnRate = (s.drift ? 3.5 : 2.35) * (s.speed >= 0 ? 1 : -1);
    if (Math.abs(s.speed) > 15) {
        if (this.keyDown('ArrowLeft')) s.angle -= turnRate * dt;
        if (this.keyDown('ArrowRight')) s.angle += turnRate * dt;
    }
    if (s.drift) {
        s.turbo = Math.min(1, s.turbo + dt * 0.65);
        s.skids.push({ x: s.x, y: s.y, life: 1.4 });
        if (s.skids.length > 90) s.skids.shift();
    }

    // Limites da pista oval (centro 320, 250; raio X 250, raio Y 148)
    const prevX = s.x;
    s.x += Math.cos(s.angle) * s.speed * dt;
    s.y += Math.sin(s.angle) * s.speed * dt;
    const norm = Math.hypot((s.x - 320) / 225, (s.y - 250) / 132);
    if (norm < 0.56 || norm > 1.16) {
        s.speed *= 0.85;
        const ang = Math.atan2((s.y - 250) / 132, (s.x - 320) / 225);
        const clamped = Math.max(0.58, Math.min(1.13, norm));
        s.x = 320 + Math.cos(ang) * 225 * clamped;
        s.y = 250 + Math.sin(ang) * 132 * clamped;
    }

    if (s.y < 170 && Math.abs(s.x - 320) < 90) s.checkpoint = true;
    if (s.checkpoint && prevX < 320 && s.x >= 320 && s.y > 300) {
        s.checkpoint = false;
        s.laps++;
        this.engine.addScore(400);
        this.gfx.spark(320, 374, '#00e676', 20, 130);
        if (window.retroAudio) window.retroAudio.playPowerup();
        s.hud = `VOLTA ${s.laps}/${s.lapsTarget}!`;
        if (s.laps >= s.lapsTarget) {
            this.completeObjective(1000 + Math.ceil(s.time) * 14);
            return;
        }
    }

    for (const r of s.rivals) {
        r.theta += r.spd * dt;
        const rx = 320 + Math.cos(r.theta) * (192 + r.lane);
        const ry = 250 + Math.sin(r.theta) * (112 + r.lane * 0.6);
        r.x = rx; r.y = ry;
        if (Math.hypot(rx - s.x, ry - s.y) < 22) {
            s.speed *= 0.65;
            this.gfx.shake = 5;
            this.gfx.spark(s.x, s.y, '#ffee00', 8, 80);
        }
    }
    for (let i = s.skids.length - 1; i >= 0; i--) {
        s.skids[i].life -= dt;
        if (s.skids[i].life <= 0) s.skids.splice(i, 1);
    }
};

RetroProGames.prototype.renderWorldRacer = function () {
    const c = this.ctx;
    const s = this.state;
    this.gfx.background('#0c2214', '#163822');
    // Pista oval com zebras
    c.save();
    c.strokeStyle = '#ff5252'; c.lineWidth = 96;
    c.beginPath(); c.ellipse(320, 250, 195, 114, 0, 0, Math.PI * 2); c.stroke();
    c.strokeStyle = '#252b38'; c.lineWidth = 86;
    c.beginPath(); c.ellipse(320, 250, 195, 114, 0, 0, Math.PI * 2); c.stroke();
    c.strokeStyle = 'rgba(255,255,255,0.35)'; c.lineWidth = 2; c.setLineDash([12, 12]);
    c.beginPath(); c.ellipse(320, 250, 195, 114, 0, 0, Math.PI * 2); c.stroke();
    c.setLineDash([]);
    // Linha de largada
    c.fillStyle = '#ffffff'; c.fillRect(316, 322, 8, 86);
    c.fillStyle = '#111'; for (let i = 0; i < 6; i++) c.fillRect(316 + (i % 2) * 4, 322 + i * 14, 4, 14);
    c.restore();

    for (const sk of s.skids) {
        c.fillStyle = `rgba(10,10,15,${Math.min(0.6, sk.life * 0.4)})`;
        c.fillRect(sk.x - 3, sk.y - 3, 6, 6);
    }
    for (const r of s.rivals) {
        c.save();
        c.translate(r.x, r.y);
        c.rotate(r.theta + Math.PI / 2);
        this.gfx.roundRect(-12, -7, 24, 14, 4, r.color, '#0a0f1c');
        c.restore();
    }
    // Carro do jogador
    c.save();
    c.translate(s.x, s.y);
    c.rotate(s.angle);
    this.gfx.roundRect(-15, -8, 30, 16, 5, s.accent, '#ffffff');
    c.fillStyle = '#111827'; c.fillRect(-3, -5, 10, 10);
    if (s.boostT > 0) {
        c.fillStyle = '#ffee00';
        c.beginPath(); c.moveTo(-15, -5); c.lineTo(-28, 0); c.lineTo(-15, 5); c.fill();
    }
    c.restore();

    this.gfx.bar(18, 434, 180, 10, s.laps / s.lapsTarget, '#00e676', `VOLTA ${s.laps}/${s.lapsTarget}`);
    this.gfx.bar(440, 434, 180, 10, s.turbo, '#ff9100', s.turbo >= 0.45 ? 'SOLTE ESPACO = TURBO' : 'DRIFT CARREGA TURBO');
    this.gfx.text('↑ acelera  •  ↓ freia  •  ← → vira  •  Segure ESPACO nas curvas = Drift/Turbo', 320, 464, 11, '#cfd8e3', 'center');
};

/* ==========================================================================
   7. FROTA MECHA PRO (Shoot'em Up arcade com ondas, power-ups e chefe)
   ========================================================================== */
RetroProGames.prototype.initWorldShooter = function () {
    const world = this.worldGameConfig();
    const s = this.state;
    const lv = this.engine.level;
    s.time = 135;
    s.objective = world.objective;
    s.wave = 1;
    s.waves = (world.waves || 3) + Math.floor((lv - 1) / 5);
    s.hasBoss = !!world.boss;
    s.px = 320; s.py = 408;
    s.fireCD = 0; s.bombCD = 0; s.spread = 1; s.invuln = 0;
    s.bullets = []; s.ebullets = []; s.enemies = []; s.drops = [];
    s.accent = world.color || '#ff5252';
    this.spawnShooterWave();
};

RetroProGames.prototype.spawnShooterWave = function () {
    const s = this.state;
    const world = this.worldGameConfig();
    s.enemies = [];
    if (s.hasBoss && s.wave === s.waves) {
        const hp = 24 + this.engine.level * 3;
        s.enemies.push({ x: 320, y: 112, vx: 110, hp, maxHp: hp, r: 30, boss: true, fireT: 0.7 });
        s.hud = 'ALERTA! CHEFE MECHA DETECTADO!';
        return;
    }
    const count = Math.min(12, (world.enemies || 6) + Math.floor(this.engine.level / 3));
    for (let i = 0; i < count; i++) {
        const col = i % 6, row = Math.floor(i / 6);
        s.enemies.push({
            x: 95 + col * 90,
            y: 86 + row * 48,
            vx: (row % 2 === 0 ? 1 : -1) * (55 + this.engine.level * 5),
            hp: 1 + Math.floor(s.wave / 2),
            maxHp: 1 + Math.floor(s.wave / 2),
            r: 14,
            boss: false,
            fireT: 0.6 + Math.random() * 1.4
        });
    }
};

RetroProGames.prototype.updateWorldShooter = function (dt) {
    const s = this.state;
    s.time -= dt;
    if (s.time <= 0) { this.failObjective('TEMPO ESGOTADO'); return; }
    s.fireCD = Math.max(0, s.fireCD - dt);
    s.bombCD = Math.max(0, s.bombCD - dt);
    s.invuln = Math.max(0, s.invuln - dt);

    if (this.keyDown('ArrowLeft')) s.px -= 290 * dt;
    if (this.keyDown('ArrowRight')) s.px += 290 * dt;
    if (this.keyDown('ArrowUp')) s.py -= 240 * dt;
    if (this.keyDown('ArrowDown')) s.py += 240 * dt;
    s.px = Math.max(28, Math.min(612, s.px));
    s.py = Math.max(180, Math.min(432, s.py));

    if (this.keyDown('Space') && s.fireCD <= 0) {
        s.fireCD = 0.16;
        s.bullets.push({ x: s.px, y: s.py - 14, vx: 0, vy: -460 });
        if (s.spread >= 2) {
            s.bullets.push({ x: s.px - 8, y: s.py - 10, vx: -95, vy: -440 });
            s.bullets.push({ x: s.px + 8, y: s.py - 10, vx: 95, vy: -440 });
        }
        if (window.retroAudio) window.retroAudio.playLaser();
    }
    if (this.keyPress('KeyX') && s.bombCD <= 0) {
        s.bombCD = 5.5;
        s.ebullets = [];
        this.gfx.shake = 9;
        this.gfx.spark(s.px, s.py - 60, '#00e5ff', 30, 210);
        for (const en of s.enemies) en.hp -= 3;
    }

    for (let i = s.bullets.length - 1; i >= 0; i--) {
        const b = s.bullets[i];
        b.x += b.vx * dt; b.y += b.vy * dt;
        if (b.y < 44) { s.bullets.splice(i, 1); continue; }
        for (const en of s.enemies) {
            if (en.hp > 0 && Math.hypot(b.x - en.x, b.y - en.y) < en.r + 5) {
                en.hp--;
                s.bullets.splice(i, 1);
                this.gfx.spark(b.x, b.y, '#ffee00', 8, 90);
                if (en.hp <= 0) {
                    this.engine.addScore(en.boss ? 800 : 120);
                    this.gfx.spark(en.x, en.y, s.accent, 22, 140);
                    if (!en.boss && Math.random() < 0.22) s.drops.push({ x: en.x, y: en.y, vy: 95 });
                    if (window.retroAudio) window.retroAudio.playExplosion();
                }
                break;
            }
        }
    }

    for (const en of s.enemies) {
        if (en.hp <= 0) continue;
        en.x += en.vx * dt;
        if (en.x < 40 || en.x > 600) {
            en.vx *= -1;
            if (!en.boss) en.y = Math.min(340, en.y + 12);
        }
        en.fireT -= dt;
        if (en.fireT <= 0) {
            en.fireT = en.boss ? 0.65 : Math.max(0.85, 2.2 - this.engine.level * 0.08);
            s.ebullets.push({ x: en.x, y: en.y + en.r, vx: en.boss ? (s.px - en.x) * 0.45 : 0, vy: 210 + this.engine.level * 8 });
        }
    }
    s.enemies = s.enemies.filter(e => e.hp > 0);
    if (s.enemies.length === 0) {
        if (s.wave >= s.waves) { this.completeObjective(1100 + Math.ceil(s.time) * 10); return; }
        s.wave++;
        this.spawnShooterWave();
    }

    for (let i = s.ebullets.length - 1; i >= 0; i--) {
        const eb = s.ebullets[i];
        eb.x += eb.vx * dt; eb.y += eb.vy * dt;
        if (eb.y > 465) { s.ebullets.splice(i, 1); continue; }
        if (s.invuln <= 0 && Math.hypot(eb.x - s.px, eb.y - s.py) < 14) {
            s.ebullets.splice(i, 1);
            s.invuln = 1.2;
            s.spread = 1;
            this.gfx.shake = 8;
            this.gfx.spark(s.px, s.py, '#ff5252', 18, 130);
            if (!this.engine.loseLife()) return;
        }
    }

    for (let i = s.drops.length - 1; i >= 0; i--) {
        const d = s.drops[i];
        d.y += d.vy * dt;
        if (Math.hypot(d.x - s.px, d.y - s.py) < 20) {
            s.drops.splice(i, 1);
            s.spread = 2;
            s.hud = 'POWER-UP! TIRO TRIPLO ATIVO';
            if (window.retroAudio) window.retroAudio.playPowerup();
        } else if (d.y > 465) s.drops.splice(i, 1);
    }
};

RetroProGames.prototype.renderWorldShooter = function () {
    const c = this.ctx;
    const s = this.state;
    this.gfx.background('#040714', '#101530');
    for (const en of s.enemies) {
        c.fillStyle = en.boss ? '#ff1744' : s.accent;
        c.beginPath(); c.arc(en.x, en.y, en.r, 0, Math.PI * 2); c.fill();
        c.strokeStyle = '#ffffff'; c.lineWidth = en.boss ? 3 : 1.5; c.stroke();
        if (en.boss) this.gfx.bar(en.x - 40, en.y - 42, 80, 6, en.hp / en.maxHp, '#ffee00');
    }
    for (const d of s.drops) this.gfx.star(d.x, d.y, 9, 5, '#00e676', '#ffffff');
    c.fillStyle = '#00e5ff';
    for (const b of s.bullets) c.fillRect(b.x - 2, b.y - 6, 4, 12);
    c.fillStyle = '#ff5252';
    for (const eb of s.ebullets) { c.beginPath(); c.arc(eb.x, eb.y, 4.5, 0, Math.PI * 2); c.fill(); }

    if (s.invuln <= 0 || Math.floor(s.invuln * 12) % 2 === 0) {
        c.fillStyle = '#00e5ff';
        c.beginPath();
        c.moveTo(s.px, s.py - 16); c.lineTo(s.px - 15, s.py + 12); c.lineTo(s.px + 15, s.py + 12);
        c.closePath(); c.fill();
    }
    this.gfx.text(`ONDA ${s.wave}/${s.waves}`, 20, 444, 12, '#ffee00');
    this.gfx.bar(430, 434, 190, 10, s.bombCD <= 0 ? 1 : 1 - s.bombCD / 5.5, '#00e5ff', s.bombCD <= 0 ? 'BOMBA PRONTA (X)' : 'RECARGA BOMBA');
    this.gfx.text('Setas: nave  •  ESPACO: atira  •  X: Super Pulso EMP', 320, 464, 11, '#cfd8e3', 'center');
};

/* ==========================================================================
   8. SUPER STRIKER PRO (Futebol de arena rapido com goleiro, passe e chute)
   ========================================================================== */
RetroProGames.prototype.initWorldSports = function () {
    const world = this.worldGameConfig();
    const s = this.state;
    const lv = this.engine.level;
    const diff = (window.RetroDifficulty && window.RetroDifficulty.factor()) || { ai: 1, time: 1 };
    s.time = Math.round(130 * diff.time);
    s.objective = world.objective;
    s.need = (world.points || 3) + Math.floor((lv - 1) / 5);
    s.scoreP = 0; s.scoreA = 0;
    /* Dificuldade suave: fase 1 bem acessivel e cada fase soma pouco.
       O atacante da IA nunca fica mais rapido que o jogador (230). */
    s.aiSpeed = Math.min(1.5, ((world.aiSpeed || 1.0) * 0.75 + (lv - 1) * 0.02) * diff.ai);
    s.keeperSpeed = (92 + lv * 3) * diff.ai;
    s.aiAimError = Math.max(10, (88 - lv * 6) / diff.ai);
    s.turf = world.turf || 'emerald';
    s.accent = world.color || '#00e676';
    s.p = { x: 190, y: 250, vx: 0, vy: 0, dashCD: 0 };
    s.ai = { x: 430, y: 250, kickCD: 0 };
    s.gk = { x: 562, y: 250, dir: 1 };
    s.gkP = { x: 78, y: 250, dir: 1 };
    s.ball = { x: 320, y: 250, vx: 0, vy: 0 };
};

RetroProGames.prototype.updateWorldSports = function (dt) {
    const s = this.state;
    s.time -= dt;
    if (s.time <= 0) {
        if (s.scoreP > s.scoreA) this.completeObjective(800 + s.scoreP * 150);
        else this.failObjective('TEMPO ESGOTADO');
        return;
    }
    s.p.dashCD = Math.max(0, s.p.dashCD - dt);
    s.ai.kickCD = Math.max(0, s.ai.kickCD - dt);
    let mx = 0, my = 0;
    if (this.keyDown('ArrowLeft')) mx -= 1;
    if (this.keyDown('ArrowRight')) mx += 1;
    if (this.keyDown('ArrowUp')) my -= 1;
    if (this.keyDown('ArrowDown')) my += 1;
    const len = Math.hypot(mx, my) || 1;
    const spd = this.keyPress('KeyX') && s.p.dashCD <= 0 ? (s.p.dashCD = 1.1, 680) : 230;
    if (mx || my) {
        s.p.x += (mx / len) * spd * dt;
        s.p.y += (my / len) * spd * dt;
    }
    s.p.x = Math.max(66, Math.min(574, s.p.x));
    s.p.y = Math.max(82, Math.min(418, s.p.y));

    const b = s.ball;
    const distP = Math.hypot(b.x - s.p.x, b.y - s.p.y);
    if (distP < 24) {
        const a = Math.atan2(b.y - s.p.y, b.x - s.p.x);
        const kick = this.keyDown('Space') ? 460 : 195;
        b.vx = Math.cos(a) * kick;
        b.vy = Math.sin(a) * kick;
        if (this.keyDown('Space')) {
            this.gfx.spark(b.x, b.y, s.accent, 10, 100);
            if (window.retroAudio) window.retroAudio.playCueHit();
        }
    }

    // IA atacante: persegue a bola por tras (pelo lado direito) e finaliza
    // com recarga, evitando o efeito "trator" que empurrava a bola sem parar.
    const chase = Math.min(215, 135 * s.aiSpeed);
    const da = Math.hypot(b.x - s.ai.x, b.y - s.ai.y) || 1;
    const aiTx = Math.min(574, b.x + 22);
    s.ai.x += ((aiTx - s.ai.x) / da) * chase * dt;
    s.ai.y += ((b.y - s.ai.y) / da) * chase * dt;
    s.ai.x = Math.max(66, Math.min(574, s.ai.x));
    s.ai.y = Math.max(82, Math.min(418, s.ai.y));
    if (da < 24 && s.ai.kickCD <= 0) {
        const aimY = 250 + (Math.random() - 0.5) * s.aiAimError;
        const aim = Math.atan2(aimY - s.ai.y, 56 - s.ai.x);
        const power = Math.min(430, 300 + this.engine.level * 6);
        b.vx = Math.cos(aim) * power; b.vy = Math.sin(aim) * power;
        s.ai.kickCD = 0.55;
    }

    // Goleiros (um para cada lado). Reagem so quando a bola se aproxima,
    // por isso um chute colocado no canto ainda vence a defesa.
    const moveKeeper = (gk, side) => {
        const near = side > 0 ? b.x > 380 : b.x < 260;
        const targetY = near ? b.y : 250;
        const step = s.keeperSpeed * dt;
        gk.y += Math.max(-step, Math.min(step, targetY - gk.y));
        gk.y = Math.max(200, Math.min(300, gk.y));
        if (Math.hypot(b.x - gk.x, b.y - gk.y) < 20) {
            const clear = Math.max(220, Math.abs(b.vx));
            b.vx = side > 0 ? -clear : clear;
            b.vy += (Math.random() - 0.5) * 120;
        }
    };
    moveKeeper(s.gk, 1);
    moveKeeper(s.gkP, -1);

    b.x += b.vx * dt; b.y += b.vy * dt;
    b.vx *= Math.pow(0.45, dt); b.vy *= Math.pow(0.45, dt);
    if (b.y < 80) { b.y = 80; b.vy = Math.abs(b.vy) * 0.85; }
    if (b.y > 420) { b.y = 420; b.vy = -Math.abs(b.vy) * 0.85; }

    const resetAfterGoal = () => {
        b.x = 320; b.y = 250; b.vx = 0; b.vy = 0;
        s.p.x = 190; s.p.y = 250;
        s.ai.x = 430; s.ai.y = 250; s.ai.kickCD = 0.4;
        s.gk.y = 250; s.gkP.y = 250;
    };
    if (b.x > 578 && b.y > 190 && b.y < 310) {
        s.scoreP++;
        this.engine.addScore(350);
        this.gfx.spark(578, b.y, '#00e676', 24, 150);
        if (window.retroAudio) window.retroAudio.playPowerup();
        resetAfterGoal();
        if (s.scoreP >= s.need) { this.completeObjective(1000 + Math.ceil(s.time) * 10); return; }
    } else if (b.x > 578) { b.x = 578; b.vx = -Math.abs(b.vx) * 0.85; }

    if (b.x < 62 && b.y > 190 && b.y < 310) {
        s.scoreA++;
        this.gfx.spark(62, b.y, '#ff5252', 18, 120);
        resetAfterGoal();
        if (s.scoreA >= s.need) { this.failObjective('ADVERSARIO VENCEU'); return; }
    } else if (b.x < 62) { b.x = 62; b.vx = Math.abs(b.vx) * 0.85; }
};

RetroProGames.prototype.renderWorldSports = function () {
    const c = this.ctx;
    const s = this.state;
    const turfs = { emerald: ['#0a3d24', '#0e5c36'], cyber: ['#081a38', '#0d2b57'], gold: ['#2b2308', '#42360e'], royal: ['#1c0f38', '#2c1757'] };
    const t = turfs[s.turf] || turfs.emerald;
    this.gfx.background('#060912', '#0b1220');
    this.gfx.roundRect(56, 72, 528, 356, 12, t[0], '#ffffff');
    c.strokeStyle = 'rgba(255,255,255,0.45)'; c.lineWidth = 2;
    c.beginPath(); c.moveTo(320, 72); c.lineTo(320, 428); c.stroke();
    c.beginPath(); c.arc(320, 250, 56, 0, Math.PI * 2); c.stroke();
    // Gols
    c.fillStyle = 'rgba(0,229,255,0.22)'; c.fillRect(46, 190, 14, 120);
    c.fillStyle = 'rgba(255,82,82,0.22)'; c.fillRect(580, 190, 14, 120);
    this.gfx.text('SEU GOL', 58, 182, 9, '#00e5ff', 'center');
    this.gfx.text('GOL RIVAL', 584, 182, 9, '#ff5252', 'center');

    const drawUnit = (u, col, label) => {
        c.fillStyle = col;
        c.beginPath(); c.arc(u.x, u.y, 14, 0, Math.PI * 2); c.fill();
        c.strokeStyle = '#ffffff'; c.lineWidth = 2; c.stroke();
        this.gfx.text(label, u.x, u.y + 4, 10, '#04101f', 'center');
    };
    drawUnit(s.p, '#00e5ff', 'VC');
    drawUnit(s.ai, '#ff5252', 'IA');
    drawUnit(s.gk, '#ff9100', 'GK');
    drawUnit(s.gkP, '#00b0ff', 'GK');
    c.fillStyle = '#ffffff';
    c.beginPath(); c.arc(s.ball.x, s.ball.y, 8, 0, Math.PI * 2); c.fill();
    this.gfx.panel(250, 52, 140, 36, '', '#ffee00');
    this.gfx.glowText(`${s.scoreP} x ${s.scoreA}`, 320, 77, 17, '#ffee00', 'center');
    this.gfx.text('Setas: move  •  ESPACO: chute forte  •  X: arrancada  •  Meta: ' + s.need + ' gols', 320, 464, 11, '#cfd8e3', 'center');
};

/* ==========================================================================
   9. LAMINA DO EXILIO PRO (Arena Hack & Slash com combo, dash e boss)
   ========================================================================== */
RetroProGames.prototype.initWorldAction = function () {
    const world = this.worldGameConfig();
    const s = this.state;
    const lv = this.engine.level;
    s.time = 120;
    s.objective = world.objective;
    s.wave = 1;
    s.waves = (world.waves || 3) + Math.floor((lv - 1) / 6);
    s.px = 320; s.py = 250; s.dirX = 1; s.dirY = 0;
    s.slashT = 0; s.slashCD = 0; s.dashT = 0; s.dashCD = 0; s.invuln = 0;
    s.accent = world.color || '#ff5252';
    s.enemies = [];
    this.spawnActionWave();
};

RetroProGames.prototype.spawnActionWave = function () {
    const s = this.state;
    const world = this.worldGameConfig();
    s.enemies = [];
    const n = (world.enemies || 4) + s.wave + Math.floor(this.engine.level / 4);
    for (let i = 0; i < n; i++) {
        const edge = i % 4;
        const ex = edge === 0 ? 50 : (edge === 1 ? 590 : 80 + Math.random() * 480);
        const ey = edge === 2 ? 80 : (edge === 3 ? 410 : 90 + Math.random() * 300);
        const boss = (s.wave === s.waves && i === 0);
        s.enemies.push({ x: ex, y: ey, hp: boss ? 10 + this.engine.level : 2, maxHp: boss ? 10 + this.engine.level : 2, r: boss ? 22 : 12, spd: boss ? 72 : 85 + this.engine.level * 4, boss });
    }
};

RetroProGames.prototype.updateWorldAction = function (dt) {
    const s = this.state;
    s.time -= dt;
    if (s.time <= 0) { this.failObjective('TEMPO ESGOTADO'); return; }
    s.slashT = Math.max(0, s.slashT - dt);
    s.slashCD = Math.max(0, s.slashCD - dt);
    s.dashT = Math.max(0, s.dashT - dt);
    s.dashCD = Math.max(0, s.dashCD - dt);
    s.invuln = Math.max(0, s.invuln - dt);

    let mx = 0, my = 0;
    if (this.keyDown('ArrowLeft')) mx -= 1;
    if (this.keyDown('ArrowRight')) mx += 1;
    if (this.keyDown('ArrowUp')) my -= 1;
    if (this.keyDown('ArrowDown')) my += 1;
    if (mx || my) {
        const len = Math.hypot(mx, my);
        s.dirX = mx / len; s.dirY = my / len;
    }
    if (this.keyPress('KeyX') && s.dashCD <= 0) {
        s.dashT = 0.2; s.dashCD = 1.2; s.invuln = 0.28;
        this.gfx.spark(s.px, s.py, '#00e5ff', 14, 130);
    }
    const spd = s.dashT > 0 ? 540 : 220;
    if (mx || my || s.dashT > 0) {
        s.px = Math.max(40, Math.min(600, s.px + (mx || s.dirX) * spd * dt));
        s.py = Math.max(76, Math.min(420, s.py + (my || s.dirY) * spd * dt));
    }

    if (this.keyPress('Space') && s.slashCD <= 0) {
        s.slashT = 0.18; s.slashCD = 0.26;
        if (window.retroAudio) window.retroAudio.playHit(540);
        for (const en of s.enemies) {
            if (en.hp <= 0) continue;
            const d = Math.hypot(en.x - (s.px + s.dirX * 26), en.y - (s.py + s.dirY * 26));
            if (d < en.r + 34) {
                en.hp -= 1;
                en.x += s.dirX * 22; en.y += s.dirY * 22;
                this.gfx.spark(en.x, en.y, '#ffee00', 12, 110);
                if (en.hp <= 0) this.engine.addScore(en.boss ? 600 : 130);
            }
        }
    }

    for (const en of s.enemies) {
        if (en.hp <= 0) continue;
        const d = Math.hypot(s.px - en.x, s.py - en.y) || 1;
        en.x += ((s.px - en.x) / d) * en.spd * dt;
        en.y += ((s.py - en.y) / d) * en.spd * dt;
        if (s.invuln <= 0 && d < en.r + 12) {
            s.invuln = 1.1;
            this.gfx.shake = 9;
            this.gfx.spark(s.px, s.py, '#ff5252', 18, 130);
            if (!this.engine.loseLife()) return;
        }
    }
    s.enemies = s.enemies.filter(e => e.hp > 0);
    if (s.enemies.length === 0) {
        if (s.wave >= s.waves) { this.completeObjective(1150 + Math.ceil(s.time) * 10); return; }
        s.wave++;
        this.spawnActionWave();
    }
};

RetroProGames.prototype.renderWorldAction = function () {
    const c = this.ctx;
    const s = this.state;
    this.gfx.background('#140814', '#240c24');
    this.gfx.roundRect(24, 62, 592, 372, 14, 'rgba(18,10,26,0.75)', s.accent);
    for (const en of s.enemies) {
        c.fillStyle = en.boss ? '#ffee00' : '#ff3d57';
        c.beginPath(); c.arc(en.x, en.y, en.r, 0, Math.PI * 2); c.fill();
        c.strokeStyle = '#ffffff'; c.lineWidth = en.boss ? 3 : 1.5; c.stroke();
        if (en.boss) this.gfx.bar(en.x - 28, en.y - 32, 56, 5, en.hp / en.maxHp, '#ff5252');
    }
    if (s.slashT > 0) {
        const ang = Math.atan2(s.dirY, s.dirX);
        c.strokeStyle = '#00e5ff'; c.lineWidth = 6;
        c.beginPath(); c.arc(s.px, s.py, 44, ang - 0.9, ang + 0.9); c.stroke();
    }
    if (s.invuln <= 0 || Math.floor(s.invuln * 12) % 2 === 0) {
        c.fillStyle = '#00e5ff';
        c.beginPath(); c.arc(s.px, s.py, 13, 0, Math.PI * 2); c.fill();
        c.strokeStyle = '#ffffff'; c.lineWidth = 2; c.stroke();
    }
    this.gfx.text(`HORDA ${s.wave}/${s.waves}`, 20, 444, 12, '#ffee00');
    this.gfx.bar(430, 434, 190, 10, s.dashCD <= 0 ? 1 : 1 - s.dashCD / 1.2, '#00e5ff', s.dashCD <= 0 ? 'ESQUIVA PRONTA (X)' : 'RECARGA ESQUIVA');
    this.gfx.text('Setas: move  •  ESPACO: corte de lamina  •  X: esquiva invulneravel', 320, 464, 11, '#cfd8e3', 'center');
};

/* ==========================================================================
   ROTEAMENTO ISOLADO: apenas chaves pro50_* usam o motor world;
   todos os jogos PRO originais continuam executando pro_core.js intacto.
   ========================================================================== */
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
        g.addColorStop(0, cfg.color || '#00e5ff');
        g.addColorStop(1, '#7c4dff');
        c.fillStyle = g;
        c.fillRect(0, 42, 640, 2);
        this.gfx.text(`${(cfg.title || arch.title || 'PRO').toUpperCase()}  •  FASE ${this.engine.level}/15`, 12, 18, 13, cfg.color || '#00e5ff');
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
