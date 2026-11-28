/* ==========================================================================
   RETRO AUDIO DIRECTOR — camada aditiva de efeitos sonoros
   Nao altera nenhuma mecanica de jogo: apenas observa mudancas de estado
   e dispara sons sintetizados. Todos os sons antigos continuam identicos.
   ========================================================================== */

(function () {
    const A = window.retroAudio;
    if (!A || A.__directorInstalled) return;
    A.__directorInstalled = true;
    A.__plays = 0;

    const proto = Object.getPrototypeOf(A);

    /* ------------------------- sintetizadores --------------------------- */

    function tone(ctx, t, freq, dur, type, vol, endFreq) {
        try {
            const osc = ctx.createOscillator();
            const gain = ctx.createGain();
            osc.type = type || 'square';
            osc.frequency.setValueAtTime(Math.max(20, freq), t);
            if (endFreq) osc.frequency.exponentialRampToValueAtTime(Math.max(20, endFreq), t + dur);
            gain.gain.setValueAtTime(Math.max(0.0001, vol), t);
            gain.gain.exponentialRampToValueAtTime(0.001, t + dur);
            osc.connect(gain);
            gain.connect(ctx.destination);
            osc.start(t);
            osc.stop(t + dur + 0.02);
        } catch (e) { /* audio nunca deve quebrar o jogo */ }
    }

    function noise(ctx, t, dur, vol, from, to) {
        try {
            const len = Math.max(1, Math.ceil(ctx.sampleRate * dur));
            const buf = ctx.createBuffer(1, len, ctx.sampleRate);
            const data = buf.getChannelData(0);
            for (let i = 0; i < len; i++) data[i] = (Math.random() * 2 - 1) * (1 - i / len);
            const src = ctx.createBufferSource();
            src.buffer = buf;
            const filt = ctx.createBiquadFilter();
            filt.type = 'lowpass';
            filt.frequency.setValueAtTime(from || 1200, t);
            filt.frequency.exponentialRampToValueAtTime(Math.max(60, to || 200), t + dur);
            const gain = ctx.createGain();
            gain.gain.setValueAtTime(vol, t);
            gain.gain.exponentialRampToValueAtTime(0.001, t + dur);
            src.connect(filt); filt.connect(gain); gain.connect(ctx.destination);
            src.start(t); src.stop(t + dur);
        } catch (e) { /* segue sem som */ }
    }

    function defineSound(name, builder) {
        proto[name] = function () {
            A.__plays++;
            if (this.muted) return;
            this.ensureContext();
            if (!this.ctx) return;
            try { builder.call(this, this.ctx, this.ctx.currentTime); } catch (e) { /* silencioso */ }
        };
    }

    /* Taco batendo na bola (sinuca / botão) */
    defineSound('playCueHit', function (ctx, t) {
        tone(ctx, t, 340, 0.07, 'triangle', this.volume * 0.22, 150);
        noise(ctx, t, 0.05, this.volume * 0.12, 2600, 600);
    });
    /* Bola encaixada no bolso */
    defineSound('playPocket', function (ctx, t) {
        tone(ctx, t, 520, 0.16, 'sine', this.volume * 0.26, 170);
        noise(ctx, t + 0.02, 0.13, this.volume * 0.1, 900, 120);
    });
    /* Carta deslizando / peça movida */
    defineSound('playCard', function (ctx, t) {
        noise(ctx, t, 0.055, this.volume * 0.09, 4200, 900);
        tone(ctx, t, 720, 0.05, 'triangle', this.volume * 0.1);
    });
    /* Pedra de dominó batendo */
    defineSound('playClack', function (ctx, t) {
        tone(ctx, t, 250, 0.08, 'square', this.volume * 0.16, 120);
        noise(ctx, t, 0.045, this.volume * 0.1, 1800, 400);
    });
    /* Gol / comemoração de multidão sintetizada */
    defineSound('playGoal', function (ctx, t) {
        noise(ctx, t, 0.55, this.volume * 0.13, 900, 350);
        [523, 659, 784, 1047].forEach((f, i) => tone(ctx, t + i * 0.075, f, 0.22, 'triangle', this.volume * 0.18));
    });
    /* Volta completada */
    defineSound('playLap', function (ctx, t) {
        tone(ctx, t, 880, 0.12, 'triangle', this.volume * 0.2);
        tone(ctx, t + 0.09, 1320, 0.18, 'triangle', this.volume * 0.18);
    });
    /* Batida / colisão */
    defineSound('playCrash', function (ctx, t) {
        noise(ctx, t, 0.3, this.volume * 0.26, 1600, 90);
        tone(ctx, t, 150, 0.25, 'sawtooth', this.volume * 0.16, 55);
    });
    /* Bomba sendo plantada */
    defineSound('playBombPlace', function (ctx, t) {
        tone(ctx, t, 1150, 0.05, 'square', this.volume * 0.12);
        tone(ctx, t + 0.06, 1500, 0.05, 'square', this.volume * 0.1);
    });
    /* Explosão */
    defineSound('playBlast', function (ctx, t) {
        noise(ctx, t, 0.42, this.volume * 0.3, 1800, 70);
        tone(ctx, t, 105, 0.36, 'sawtooth', this.volume * 0.18, 42);
    });
    /* Tique de contagem / botão */
    defineSound('playTick', function (ctx, t) {
        tone(ctx, t, 1450, 0.045, 'square', this.volume * 0.1);
    });
    /* Captura / peça derrotada */
    defineSound('playCapture', function (ctx, t) {
        tone(ctx, t, 210, 0.13, 'sawtooth', this.volume * 0.16, 80);
        noise(ctx, t, 0.1, this.volume * 0.1, 1400, 300);
    });
    /* Fanfarra curta de conquista */
    defineSound('playSuccess', function (ctx, t) {
        [523, 659, 784, 1047, 1319].forEach((f, i) => tone(ctx, t + i * 0.085, f, 0.2, 'triangle', this.volume * 0.17));
    });

    /* Contabiliza os sons antigos para nao duplicar efeitos. */
    ['playCoin', 'playLaser', 'playExplosion', 'playEatDot', 'playJump',
        'playHit', 'playPowerup', 'playGameOver', 'playNav'].forEach(name => {
        const original = proto[name];
        if (typeof original !== 'function') return;
        proto[name] = function () {
            A.__plays++;
            return original.apply(this, arguments);
        };
    });

    /* Desbloqueia o AudioContext no primeiro gesto do usuario. */
    ['pointerdown', 'keydown'].forEach(evt => {
        window.addEventListener(evt, () => { if (A.ensureContext) A.ensureContext(); },
            { once: true, passive: true });
    });

    /* ----------------------- observador dos jogos PRO ------------------- */

    function snapshot(pg) {
        const s = pg.state || {};
        if (!pg.key) return null;
        switch (pg.key) {
            case 'pool':
                return { potted: s.potted, shots: s.shots };
            case 'chess':
                return {
                    ply: s.ply,
                    captured: s.board.reduce((n, row) => n + row.filter(p => p && p.c === 'b').length, 0)
                };
            case 'racing':
                return { lap: Math.floor((s.distance || 0) / (s.lapLength || 4200)) };
            case 'buttonfootball':
                return { p: s.scoreP, a: s.scoreA };
            case 'solitaire':
                return { foundations: s.foundations.reduce((n, f) => n + f.length, 0), moves: s.moves };
            case 'domino':
                return { snake: s.snake.length };
            case 'resta1':
                return { n: s.n, wins: s.wins, losses: s.losses };
            case 'bomberman':
                return {
                    bombs: s.bombs.length,
                    flames: s.flames.length,
                    alive: s.enemies.filter(e => e.alive).length,
                    revealed: s.exit && s.exit.revealed
                };
            default:
                return null;
        }
    }

    function observe(pg, before) {
        if (!before || !pg || !pg.state) return;
        const s = pg.state;
        switch (pg.key) {
            case 'pool':
                if (s.potted > before.potted) A.playPocket();
                else if (s.shots < before.shots) A.playCueHit();
                break;
            case 'chess': {
                const black = s.board.reduce((n, row) => n + row.filter(p => p && p.c === 'b').length, 0);
                if (black < before.captured) A.playCapture();
                else if (s.ply > before.ply) A.playCard();
                break;
            }
            case 'racing':
                if (Math.floor(s.distance / s.lapLength) > before.lap) A.playLap();
                break;
            case 'buttonfootball':
                if (s.scoreP > before.p) A.playGoal();
                else if (s.scoreA > before.a) A.playCrash();
                break;
            case 'solitaire':
                if (s.foundations.reduce((n, f) => n + f.length, 0) > before.foundations) A.playLap();
                else if (s.moves > before.moves) A.playCard();
                break;
            case 'domino':
                if (s.snake.length > before.snake) A.playClack();
                break;
            case 'resta1':
                if (s.wins > before.wins) A.playSuccess();
                else if (s.losses > before.losses) A.playCapture();
                else if (s.n !== before.n) A.playTick();
                break;
            case 'bomberman': {
                const alive = s.enemies.filter(e => e.alive).length;
                if (s.bombs.length > before.bombs) A.playBombPlace();
                if (s.flames.length > before.flames && before.flames === 0) A.playBlast();
                if (alive < before.alive) A.playCapture();
                if (s.exit && s.exit.revealed && !before.revealed) A.playLap();
                break;
            }
        }
    }

    function install() {
        const Pro = window.RetroProGames;
        if (Pro && !Pro.prototype.__audioWrapped) {
            const original = Pro.prototype.update;
            Pro.prototype.update = function (dt) {
                const before = snapshot(this);
                const result = original.apply(this, arguments);
                observe(this, before);
                return result;
            };
            Pro.prototype.__audioWrapped = true;
        }

        const Engine = window.ArcadeEngine;
        if (Engine && !Engine.prototype.__audioWrapped) {
            const original = Engine.prototype.update;
            Engine.prototype.update = function (dt) {
                const plays = A.__plays;
                const score = this.score;
                const lives = this.lives;
                const result = original.apply(this, arguments);
                const silent = A.__plays === plays;
                if (silent && this.score > score) A.playHit(760);
                else if (silent && this.lives < lives) A.playHit(170);
                return result;
            };
            Engine.prototype.__audioWrapped = true;
        }
    }

    window.retroAudioDirector = { install: install, sounds: true };
    install();
})();
