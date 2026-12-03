/* ==========================================================================
   RETRO ARCADE MULTI-ENGINE SYSTEM
   Motores nativos completos em HTML5 Canvas:
   1. Pac-Man (Labirinto, Fantasmas com IA, Super Pílulas)
   2. Space Invaders (Ondas alienígenas, Barreiras defensivas, OVNI)
   3. Asteroids (Física inercial espacial, divisão de rochas)
   4. Breakout / Arkanoid (Rebatida angular, blocos destrutíveis)
   5. Snake / Nibbles (Cobra clássica de grade)
   6. Tetris Retro (7 tetraminós, rotação e limpeza de linhas)
   7. Pong 1972 (Física de rebatida vs IA)
   8. Frogger (Travessia de rodovia e troncos no rio)
   9. Lunar Lander (Física de empuxo e pouso suave)
   10. Combat Tanks (Duelo tático de tanques)
   11. Retro Platformer / Runner (Salto, moedas e armadilhas)
   ========================================================================== */

class ArcadeEngine {
    constructor(canvasId) {
        this.canvas = document.getElementById(canvasId);
        this.ctx = this.canvas.getContext('2d');
        this.width = this.canvas.width = 640;
        this.height = this.canvas.height = 480;

        this.currentGame = null;
        this.engineMode = null;
        this.score = 0;
        this.highScore = 0;
        this.level = 1;
        this.levelBannerTimer = 0;
        this.gameWon = false;
        this.invulnerability = 0;
        this.lives = 3;
        this.gameOver = false;
        this.paused = false;
        this.animFrame = null;

        // Entradas do teclado e controle gamepad
        this.keys = {};
        this.keyboardKeys = {};
        this.prevKeys = {};
        this.gamepadState = { connected: false, name: '' };
        this.gamepadPrevButtons = {};
        // Estado bruto dos botões do controle (permite mapear botões
        // individuais sem depender das teclas mescladas this.keys)
        this.padButtons = {};
        this.prevPadButtons = {};

        // Estado do jogo ativo
        this.state = {};
        this.specialGames = new window.RetroSpecialGames(this);
        this.puzzleGames = new window.RetroPuzzleGames(this);
        this.narrativeGames = new window.RetroNarrativeGames(this);
        this.snesGames = new window.RetroSnesGames(this);
        this.campaignGames = new window.RetroCampaignGames(this);
        this.modernGames = new window.RetroModernGames(this);
        this.proGames = new window.RetroProGames(this);

        this.bindEvents();
        this.initGamepadListeners();
    }

    initGamepadListeners() {
        window.addEventListener("gamepadconnected", (e) => {
            this.gamepadState.connected = true;
            this.gamepadState.name = e.gamepad.id;
            this.updateGamepadBadge(true, e.gamepad.id);
            if (window.retroAudio) window.retroAudio.playPowerup();
        });

        window.addEventListener("gamepaddisconnected", () => {
            this.gamepadState.connected = false;
            this.gamepadState.name = '';
            this.updateGamepadBadge(false);
            if (window.retroAudio) window.retroAudio.playGameOver();
        });
    }

    updateGamepadBadge(connected, name = '') {
        const badge = document.getElementById('gamepadIndicator');
        if (badge) {
            if (connected) {
                badge.style.display = 'inline-flex';
                badge.textContent = `CONTROLE ATIVO: ${name.split('(')[0].trim() || 'USB GAMEPAD'}`;
                badge.classList.add('gamepad-active');
            } else {
                badge.style.display = 'none';
                badge.classList.remove('gamepad-active');
            }
        }
    }

    pollGamepadInputs() {
        const gamepads = typeof navigator.getGamepads === 'function' ? navigator.getGamepads() : [];
        let gp = null;
        for (let i = 0; i < gamepads.length; i++) {
            if (gamepads[i] && gamepads[i].connected) {
                gp = gamepads[i];
                break;
            }
        }

        let up = false, down = false, left = false, right = false;
        let actionPressed = false;
        let btnSelect = false;

        if (gp) {
            if (!this.gamepadState.connected) {
                this.gamepadState.connected = true;
                this.updateGamepadBadge(true, gp.id);
            }

            const deadzone = 0.25;
            // Calibração de repouso por eixo: gatilhos/hats que já nascem em
            // -1 (ou outro valor) não podem virar "esquerda/cima" permanentes.
            const axisVals = [];
            for (let i = 0; i < 6; i++) axisVals.push(Number.isFinite(gp.axes[i]) ? gp.axes[i] : 0);
            if (!this.padAxisRest) this.padAxisRest = axisVals.slice();
            if (!this.padAxisQuiet) this.padAxisQuiet = [0, 0, 0, 0, 0, 0];
            for (let i = 0; i < 6; i++) {
                this.padAxisQuiet[i] = Math.abs(axisVals[i]) < 0.03 ? this.padAxisQuiet[i] + 1 : 0;
                if (this.padAxisQuiet[i] > 60) this.padAxisRest[i] = 0;
            }
            const dev = i => axisVals[i] - (this.padAxisRest[i] || 0);
            const stickX = dev(0);
            const stickY = dev(1);
            const altStickX = dev(4); // Suporte a controles DirectInput / Retro USB
            const altStickY = dev(5);
            const dpadBtn = index => {
                const b = gp.buttons[index];
                return !!(b && (b.pressed || b.value > 0.4));
            };

            // D-Pad padrão (12, 13, 14, 15) e Analógicos
            up = dpadBtn(12) || (stickY < -deadzone) || (altStickY < -deadzone);
            down = dpadBtn(13) || (stickY > deadzone) || (altStickY > deadzone);
            left = dpadBtn(14) || (stickX < -deadzone) || (altStickX < -deadzone);
            right = dpadBtn(15) || (stickX > deadzone) || (altStickX > deadzone);

            // Botões de Ação universais (0 a 7: A, B, X, Y, LB, RB, LT, RT / �S", �9, ��, ��)
            for (const b of [0, 4, 5, 6, 7]) {
                if (gp.buttons[b] && (gp.buttons[b].pressed || gp.buttons[b].value > 0.4)) {
                    actionPressed = true;
                    break;
                }
            }

            // Select
            const selectBtn = gp.buttons[8];
            btnSelect = !!(selectBtn && (selectBtn.pressed || selectBtn.value > 0.4)); // Back / Select / Share

            // Select para Inserir Moeda ou Reiniciar Jogo
            if (btnSelect && !this.gamepadPrevButtons['select']) {
                if (this.gameOver) {
                    this.restart();
                } else {
                    if (window.retroAudio) window.retroAudio.playCoin();
                    const coinsEl = document.getElementById('coinsCounter');
                    if (coinsEl) {
                        coinsEl.textContent = (parseInt(coinsEl.textContent, 10) || 0) + 1;
                    }
                }
            }

            this.gamepadPrevButtons = {
                select: btnSelect,
                action: actionPressed,
                up: up,
                down: down,
                left: left,
                right: right
            };
        } else {
            this.gamepadState.connected = false;
            this.gamepadState.name = '';
            this.gamepadPrevButtons = {};
            this.padButtons = {};
            this.padAxisRest = null;
            this.padAxisQuiet = null;
            this.updateGamepadBadge(false);
        }

        // Fusão total de entradas: Teclado (Setas, WASD, Numpad) + Controle Gamer (Gamepad USB/Bluetooth)
        const buttonHeld = (index) => !!(gp && gp.buttons[index] && (gp.buttons[index].pressed || gp.buttons[index].value > 0.4));
        const btnA = buttonHeld(0); // A / Cruz (PlayStation)
        const btnB = buttonHeld(1); // B / Círculo (PlayStation)
        const btnX = buttonHeld(2); // X / Quadrado (PlayStation)
        const btnY = buttonHeld(3); // Y / Triângulo (PlayStation)
        const btnLB = buttonHeld(4); // Ombro Esquerdo (LB / L1)
        const btnRB = buttonHeld(5); // Ombro Direito (RB / R1)
        const btnLT = buttonHeld(6); // Gatilho Esquerdo (LT / L2)
        const btnRT = buttonHeld(7); // Gatilho Direito (RT / R2)

        this.padButtons = {
            a: btnA, b: btnB, x: btnX, y: btnY,
            lb: btnLB, rb: btnRB, lt: btnLT, rt: btnRT,
            start: buttonHeld(9), select: buttonHeld(8)
        };

        this.keys['ArrowUp'] = !!this.keyboardKeys['ArrowUp'] || !!this.keyboardKeys['KeyW'] || !!this.keyboardKeys['Numpad8'] || up;
        this.keys['ArrowDown'] = !!this.keyboardKeys['ArrowDown'] || !!this.keyboardKeys['KeyS'] || !!this.keyboardKeys['Numpad2'] || down;
        this.keys['ArrowLeft'] = !!this.keyboardKeys['ArrowLeft'] || !!this.keyboardKeys['KeyA'] || !!this.keyboardKeys['Numpad4'] || left;
        this.keys['ArrowRight'] = !!this.keyboardKeys['ArrowRight'] || !!this.keyboardKeys['KeyD'] || !!this.keyboardKeys['Numpad6'] || right;
        this.keys['Space'] = !!this.keyboardKeys['Space'] || !!this.keyboardKeys['KeyZ'] || !!this.keyboardKeys['Enter'] || btnA || btnRB || btnRT;
        this.keys['KeyZ'] = !!this.keyboardKeys['KeyZ'] || btnA;
        this.keys['KeyX'] = !!this.keyboardKeys['KeyX'] || btnB || btnX || btnLB || btnLT;
        this.keys['KeyC'] = !!this.keyboardKeys['KeyC'] || btnX || btnY;
        this.keys['KeyV'] = !!this.keyboardKeys['KeyV'] || btnLB || btnLT;
        this.keys['KeyB'] = !!this.keyboardKeys['KeyB'] || btnB || btnRB || btnRT;
        this.keys['ShiftLeft'] = !!this.keyboardKeys['ShiftLeft'] || btnB || btnLB || btnLT;
    }

    bindEvents() {
        window.addEventListener('keydown', (e) => {
            // Campos de texto devem receber letras sem acionar comandos do jogo.
            const target = e.target;
            if (target && (target.isContentEditable || /^(INPUT|TEXTAREA|SELECT|BUTTON|A)$/.test(target.tagName))) return;
            if (['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'Space'].includes(e.code)) {
                e.preventDefault();
            }
            // Menu de pausa aberto: o jogo fica intocável. Nenhum atalho
            // (R/X reiniciar, F tela cheia, P/Escape) pode agir por trás do menu.
            if (window.retroApp && window.retroApp.pauseMenuOpen) return;
            this.keyboardKeys[e.code] = true;
            this.keys[e.code] = true;
            if (!e.repeat && (e.code === 'KeyP' || e.code === 'Escape')) this.togglePause();
            if (!e.repeat && (e.code === 'KeyR' || (e.code === 'KeyX' && this.gameOver))) this.restart();
            if (!e.repeat && e.code === 'KeyF') document.getElementById('btnFullscreen')?.click();
        });

        window.addEventListener('keyup', (e) => {
            this.keyboardKeys[e.code] = false;
            this.keys[e.code] = false;
        });

        const clearKeyboardState = () => {
            this.keyboardKeys = {};
            this.keys = {};
            this.prevKeys = {};
        };
        window.addEventListener('blur', clearKeyboardState);
        document.addEventListener('visibilitychange', () => {
            if (document.hidden) clearKeyboardState();
        });
    }

    isPressed(code) {
        return !!this.keys[code];
    }

    justPressed(code) {
        const pressed = !!this.keys[code] && !this.prevKeys[code];
        return pressed;
    }

    getSavedLevel(gameId) {
        try {
            const saved = Number.parseInt(localStorage.getItem(`retro_lvl_${gameId}`), 10);
            return Number.isFinite(saved) && saved > 0 ? saved : 1;
        } catch (error) {
            return 1;
        }
    }

    /* Recordes separados por dificuldade. O modo normal mantem a chave
       antiga para preservar os placares ja conquistados pelos jogadores. */
    highScoreKey(gameId) {
        const level = this.sessionDifficulty ||
            (window.RetroDifficulty && window.RetroDifficulty.get ? window.RetroDifficulty.get() : 'normal');
        return `retro_hs_${gameId}${level === 'normal' ? '' : '_' + level}`;
    }

    saveLevel() {
        if (!this.currentGame) return;
        try {
            localStorage.setItem(`retro_lvl_${this.currentGame.id}`, String(this.level));
        } catch (error) {
            // Sem armazenamento, o progresso apenas nao persiste.
        }
    }

    clearSavedLevel() {
        if (!this.currentGame) return;
        try {
            localStorage.removeItem(`retro_lvl_${this.currentGame.id}`);
        } catch (error) {
            // Ignora falha de armazenamento.
        }
    }

    loadGame(gameData, options = {}) {
        this.currentGame = gameData;
        this.engineMode = gameData.engineType || 'pacman';
        this.sessionDifficulty = window.RetroDifficulty && window.RetroDifficulty.get
            ? window.RetroDifficulty.get()
            : 'normal';
        this.score = 0;
        this.lives = 3;
        this.level = options && options.resume ? this.getSavedLevel(gameData.id) : 1;
        this.levelBannerTimer = 0;
        this.gameWon = false;
        this.invulnerability = 0;
        if (gameData.customConfig && Number.isFinite(Number(gameData.customConfig.lives))) {
            this.lives = Math.max(1, Number(gameData.customConfig.lives));
        }
        this.gameOver = false;
        this.paused = false;

        // Carrega high score do LocalStorage
        try {
            const savedHS = localStorage.getItem(this.highScoreKey(gameData.id));
            const parsedHS = Number.parseInt(savedHS, 10);
            this.highScore = Number.isFinite(parsedHS) && parsedHS >= 0 ? parsedHS : 0;
        } catch (error) {
            this.highScore = 0;
        }

        this.initEngine(this.engineMode);
        this.updateHUD();

        if (window.retroAudio) {
            window.retroAudio.playCoin();
        }

        if (this.animFrame) cancelAnimationFrame(this.animFrame);
        this.lastTime = performance.now();
        this.loop = this.loop.bind(this);
        this.animFrame = requestAnimationFrame(this.loop);
    }

    togglePause() {
        this.paused = !this.paused;
    }

    restart() {
        if (this.currentGame) {
            this.loadGame(this.currentGame);
        }
    }

    addScore(pts) {
        this.score += pts;
        if (this.score > this.highScore) {
            this.highScore = this.score;
            if (this.currentGame) {
                try {
                    localStorage.setItem(this.highScoreKey(this.currentGame.id), String(this.highScore));
                } catch (error) {
                    // A partida continua mesmo quando o armazenamento local está indisponível.
                }
            }
        }
        this.updateHUD();
    }

    advanceLevel() {
        this.level++;
        this.saveLevel();
        this.levelBannerTimer = 2.2;
        this.updateHUD();
        if (window.retroAudio) window.retroAudio.playPowerup();
    }

    loseLife() {
        if (this.invulnerability > 0 || this.gameOver) return false;
        this.lives--;
        this.invulnerability = 1.4;
        this.updateHUD();
        if (this.lives <= 0) this.triggerGameOver();
        return true;
    }

    updateHUD() {
        const scoreEl = document.getElementById('currentScore');
        const hiEl = document.getElementById('highScore');
        const titleEl = document.getElementById('marqueeGameTitle');
        const livesEl = document.getElementById('livesCounter');
        const levelEl = document.getElementById('levelCounter');

        if (scoreEl) scoreEl.textContent = String(this.score).padStart(6, '0');
        if (hiEl) hiEl.textContent = String(this.highScore).padStart(6, '0');
        if (titleEl && this.currentGame) titleEl.textContent = this.currentGame.title;
        if (levelEl) levelEl.textContent = String(this.level).padStart(2, '0');
        if (livesEl) {
            livesEl.textContent = this.engineMode === 'pong' ? '�' :
                (this.engineMode === 'platformer' || this.engineMode === 'runner' || this.engineMode === 'narrative' ? '��~' : String(Math.max(0, this.lives)));
        }
    }

    loop(timestamp) {
        const dt = (timestamp - this.lastTime) / 1000;
        this.lastTime = timestamp;
        const frameDt = Math.min(dt, 0.1);
        this.invulnerability = Math.max(0, this.invulnerability - frameDt);
        this.levelBannerTimer = Math.max(0, this.levelBannerTimer - frameDt);

        // Atualiza leitura unificada de Teclado e Gamepad
        this.pollGamepadInputs();

        // Com o menu de pausa aberto a jogabilidade fica totalmente congelada.
        const pauseMenuOpen = !!(window.retroApp && window.retroApp.pauseMenuOpen);
        if (!this.paused && !this.gameOver && !pauseMenuOpen) {
            this.update(frameDt);
        }

        this.render();

        // Atualiza estado de teclas anteriores
        this.prevKeys = { ...this.keys };
        this.prevPadButtons = { ...this.padButtons };

        this.animFrame = requestAnimationFrame(this.loop);
    }

    initEngine(type) {
        switch (type) {
            case 'pacman': this.initPacman(); break;
            case 'invaders': this.initInvaders(); break;
            case 'asteroids': this.initAsteroids(); break;
            case 'breakout': this.initBreakout(); break;
            case 'snake': this.initSnake(); break;
            case 'tetris': this.initTetris(); break;
            case 'pong': this.initPong(); break;
            case 'frogger': this.initFrogger(); break;
            case 'lander': this.initLander(); break;
            case 'combat': this.initCombat(); break;
            case 'runner':
            case 'platformer': this.initPlatformer(); break;
            case 'puzzle': this.initTetris(); break;
            case 'missile': this.initMissile(); break;
            case 'racing': this.initRacing(); break;
            case 'snes_platformer': case 'snes_3d': this.snesGames.init(type); break;
            case 'campaign': this.campaignGames.init(this.currentGame.campaignType); break;
            case 'narrative': this.narrativeGames.init(this.currentGame.storyId); break;
            case 'sokoban': case 'minesweeper': case 'mastermind': case '2048': case 'lightsout':
            case 'simon': case 'othello': case 'pipe': case 'fishing': case 'textadventure':
                this.puzzleGames.init(type); break;
            case 'checkers': case 'chess': case 'penalty': case 'solitaire': case 'domino':
            case 'crossword': case 'ludo': case 'basketball': case 'volleyball': case 'adventure':
            case 'battleship': case 'memory': case 'bowling': this.specialGames.init(type); break;
            case 'modern_chrono': case 'modern_quantum': case 'modern_hack': case 'modern_stealth': case 'modern_gravity':
            case 'modern_soccer': case 'modern_volley': case 'modern_basket': case 'modern_adventure':
                this.modernGames.init(type); break;
            case 'pro_arcade': this.proGames.init(this.currentGame.proGame); break;
            default: this.initPacman(); break;
        }
    }

    update(dt) {
        const speedSetting = this.currentGame && this.currentGame.customConfig && this.currentGame.customConfig.speed;
        if (speedSetting === 'fast') dt *= 1.35;
        else if (speedSetting === 'slow') dt *= 0.7;
        switch (this.engineMode) {
            case 'pacman': this.updatePacman(dt); break;
            case 'invaders': this.updateInvaders(dt); break;
            case 'asteroids': this.updateAsteroids(dt); break;
            case 'breakout': this.updateBreakout(dt); break;
            case 'snake': this.updateSnake(dt); break;
            case 'tetris': this.updateTetris(dt); break;
            case 'pong': this.updatePong(dt); break;
            case 'frogger': this.updateFrogger(dt); break;
            case 'lander': this.updateLander(dt); break;
            case 'combat': this.updateCombat(dt); break;
            case 'runner':
            case 'platformer': this.updatePlatformer(dt); break;
            case 'puzzle': this.updateTetris(dt); break;
            case 'missile': this.updateMissile(dt); break;
            case 'racing': this.updateRacing(dt); break;
            case 'snes_platformer': case 'snes_3d': this.snesGames.update(dt); break;
            case 'campaign': this.campaignGames.update(dt); break;
            case 'narrative': this.narrativeGames.update(dt); break;
            case 'sokoban': case 'minesweeper': case 'mastermind': case '2048': case 'lightsout':
            case 'simon': case 'othello': case 'pipe': case 'fishing': case 'textadventure':
                this.puzzleGames.update(dt); break;
            case 'checkers': case 'chess': case 'penalty': case 'solitaire': case 'domino':
            case 'crossword': case 'ludo': case 'basketball': case 'volleyball': case 'adventure':
            case 'battleship': case 'memory': case 'bowling': this.specialGames.update(dt); break;
            case 'modern_chrono': case 'modern_quantum': case 'modern_hack': case 'modern_stealth': case 'modern_gravity':
            case 'modern_soccer': case 'modern_volley': case 'modern_basket': case 'modern_adventure':
                this.modernGames.update(dt); break;
            case 'pro_arcade': this.proGames.update(dt); break;
        }
    }

    render() {
        this.ctx.fillStyle = '#030805';
        this.ctx.fillRect(0, 0, this.width, this.height);

        switch (this.engineMode) {
            case 'pacman': this.renderPacman(); break;
            case 'invaders': this.renderInvaders(); break;
            case 'asteroids': this.renderAsteroids(); break;
            case 'breakout': this.renderBreakout(); break;
            case 'snake': this.renderSnake(); break;
            case 'tetris': this.renderTetris(); break;
            case 'pong': this.renderPong(); break;
            case 'frogger': this.renderFrogger(); break;
            case 'lander': this.renderLander(); break;
            case 'combat': this.renderCombat(); break;
            case 'runner':
            case 'platformer': this.renderPlatformer(); break;
            case 'puzzle': this.renderTetris(); break;
            case 'missile': this.renderMissile(); break;
            case 'racing': this.renderRacing(); break;
            case 'snes_platformer': case 'snes_3d': this.snesGames.render(); break;
            case 'campaign': this.campaignGames.render(); break;
            case 'narrative': this.narrativeGames.render(); break;
            case 'sokoban': case 'minesweeper': case 'mastermind': case '2048': case 'lightsout':
            case 'simon': case 'othello': case 'pipe': case 'fishing': case 'textadventure':
                this.puzzleGames.render(); break;
            case 'checkers': case 'chess': case 'penalty': case 'solitaire': case 'domino':
            case 'crossword': case 'ludo': case 'basketball': case 'volleyball': case 'adventure':
            case 'battleship': case 'memory': case 'bowling': this.specialGames.render(); break;
            case 'modern_chrono': case 'modern_quantum': case 'modern_hack': case 'modern_stealth': case 'modern_gravity':
            case 'modern_soccer': case 'modern_volley': case 'modern_basket': case 'modern_adventure':
                this.modernGames.render(); break;
            case 'pro_arcade': this.proGames.render(); break;
        }

        if (this.gameOver) {
            const customOverlay = !!(window.retroChampionship
                && window.retroChampionship.renderOverlay(this));
            if (!customOverlay) {
                this.ctx.fillStyle = 'rgba(0, 0, 0, 0.75)';
                this.ctx.fillRect(0, 0, this.width, this.height);
                this.ctx.fillStyle = this.gameWon ? '#00ff66' : '#ff0077';
                this.ctx.font = '24px "Press Start 2P", monospace';
                this.ctx.textAlign = 'center';
                this.ctx.fillText(this.gameWon ? "VOCE VENCEU!" : "GAME OVER", this.width / 2, this.height / 2 - 10);

                this.ctx.fillStyle = '#ffee00';
                this.ctx.font = '12px "Press Start 2P", monospace';
                this.ctx.fillText("R / X PARA REINICIAR", this.width / 2, this.height / 2 + 30);
            }
        } else if (this.paused) {
            this.ctx.fillStyle = 'rgba(0, 0, 0, 0.6)';
            this.ctx.fillRect(0, 0, this.width, this.height);
            this.ctx.fillStyle = '#00e5ff';
            this.ctx.font = '20px "Press Start 2P", monospace';
            this.ctx.textAlign = 'center';
            this.ctx.fillText("PAUSADO", this.width / 2, this.height / 2);
        } else if (this.levelBannerTimer > 0) {
            this.ctx.fillStyle = 'rgba(0, 0, 0, 0.55)';
            this.ctx.fillRect(this.width / 2 - 150, 12, 300, 42);
            this.ctx.fillStyle = '#ffee00';
            this.ctx.font = '20px "VT323", monospace';
            this.ctx.textAlign = 'center';
            this.ctx.fillText(`FASE ${this.level}`, this.width / 2, 41);
        }
    }

    triggerGameOver() {
        this.gameOver = true;
        this.gameWon = false;
        if (window.retroAudio) {
            window.retroAudio.playGameOver();
        }
    }

    triggerVictory() {
        this.gameOver = true;
        this.gameWon = true;
        this.clearSavedLevel();
        if (window.retroAudio) window.retroAudio.playPowerup();
    }

    /* ======================================================================
       1. PAC-MAN ENGINE
       ====================================================================== */
    initPacman() {
        let rawMap = [
            "11111111111111111111111111111111",
            "1O............11............O111",
            "1.1111.111111.11.111111.1111.111",
            "1.1111.111111.11.111111.1111.111",
            "1............................111",
            "1.1111.11.1111111111.11.1111.111",
            "1......11.....11.....11......111",
            "111111.111111 11 111111.11111111",
            "000001.11            11.10000001",
            "111111.11 111    111 11.11111111",
            "      .   1        1   .       1",
            "111111.11 1111111111 11.11111111",
            "000001.11            11.10000001",
            "111111.11 1111111111 11.11111111",
            "1.............11.............111",
            "1.1111.111111.11.111111.1111.111",
            "1O..11................11..O11111",
            "111.11.11.1111111111.11.11.11111",
            "1......11.....11.....11......111",
            "1.11111111111.11.11111111111.111",
            "1............................111",
            "11111111111111111111111111111111"
        ];
        const customGrid = this.currentGame && this.currentGame.customConfig && this.currentGame.customConfig.grid;
        let customSpawn = null;
        if (Array.isArray(customGrid) && customGrid.length) {
            rawMap = Array.from({ length: 22 }, (_, row) => Array.from({ length: 32 }, (_, col) => {
                const sourceRow = Math.min(customGrid.length - 1, Math.floor(row * customGrid.length / 22));
                const rowData = Array.isArray(customGrid[sourceRow]) ? customGrid[sourceRow] : [];
                const sourceCol = Math.min(rowData.length - 1, Math.floor(col * rowData.length / 32));
                const cell = rowData[sourceCol];
                if (cell === 1) return '1';
                if (cell === 2) return '.';
                if (cell === 3) return 'O';
                if (!customSpawn) customSpawn = { x: col, y: row };
                return ' ';
            }).join(''));
            if (!customSpawn) {
                rawMap[1] = `1${'.'.repeat(30)}1`;
                customSpawn = { x: 1, y: 1 };
            }
        }

        this.state = {
            gridSize: 20,
            cols: 32,
            rows: 22,
            // Posição de spawn inicial em corredor totalmente livre
            player: { x: customSpawn ? customSpawn.x : 1, y: customSpawn ? customSpawn.y : 1, dirX: 1, dirY: 0, nextX: 1, nextY: 0, speed: 6.5, mouth: 0.2, mouthDir: 1 },
            ghosts: [
                { x: 13, y: 10, spawnX: 13, spawnY: 10, color: '#ff0000', dirX: 1, dirY: 0, name: 'Blinky', scared: 0 },
                { x: 14, y: 10, spawnX: 14, spawnY: 10, color: '#ffb8ff', dirX: -1, dirY: 0, name: 'Pinky', scared: 0 },
                { x: 15, y: 10, spawnX: 15, spawnY: 10, color: '#00ffff', dirX: 0, dirY: 1, name: 'Inky', scared: 0 },
                { x: 16, y: 10, spawnX: 16, spawnY: 10, color: '#ffb852', dirX: 0, dirY: -1, name: 'Clyde', scared: 0 }
            ],
            map: [],
            dotsRemaining: 0,
            frightenedTimer: 0
        };

        this.state.map = [];
        this.state.dotsRemaining = 0;
        for (let r = 0; r < 22; r++) {
            this.state.map[r] = [];
            const line = rawMap[r] || rawMap[0];
            for (let c = 0; c < 32; c++) {
                const char = line[c] || '1';
                this.state.map[r][c] = char;
                if (char === '.' || char === 'O') this.state.dotsRemaining++;
            }
        }
        if (customGrid && this.state.dotsRemaining === 0) {
            this.state.map[1][1] = '.';
            this.state.dotsRemaining = 1;
        }
    }

    updatePacman(dt) {
        const s = this.state;
        const p = s.player;

        // Leitura unificada de Teclado (Setas / WASD) e Gamepad USB
        if (this.isPressed('ArrowUp') || this.isPressed('KeyW')) { p.nextX = 0; p.nextY = -1; }
        if (this.isPressed('ArrowDown') || this.isPressed('KeyS')) { p.nextX = 0; p.nextY = 1; }
        if (this.isPressed('ArrowLeft') || this.isPressed('KeyA')) { p.nextX = -1; p.nextY = 0; }
        if (this.isPressed('ArrowRight') || this.isPressed('KeyD')) { p.nextX = 1; p.nextY = 0; }

        // Inversão instantânea de direção (180 graus)
        if (p.nextX === -p.dirX && p.nextY === -p.dirY) {
            p.dirX = p.nextX;
            p.dirY = p.nextY;
        }

        const cellX = Math.round(p.x);
        const cellY = Math.round(p.y);
        const nearCenter = Math.abs(p.x - cellX) < 0.28 && Math.abs(p.y - cellY) < 0.28;

        // Se estiver perto do centro da célula e tentou virar
        if (nearCenter && (p.nextX !== p.dirX || p.nextY !== p.dirY)) {
            const checkNextX = cellX + p.nextX;
            const checkNextY = cellY + p.nextY;
            if (s.map[checkNextY] && s.map[checkNextY][checkNextX] !== '1') {
                p.x = cellX;
                p.y = cellY;
                p.dirX = p.nextX;
                p.dirY = p.nextY;
            }
        }

        // Verificação de parede à frente
        const forwardX = cellX + p.dirX;
        const forwardY = cellY + p.dirY;
        let blocked = false;
        if (s.map[forwardY] && s.map[forwardY][forwardX] === '1') {
            if ((p.dirX > 0 && p.x >= cellX) || (p.dirX < 0 && p.x <= cellX) ||
                (p.dirY > 0 && p.y >= cellY) || (p.dirY < 0 && p.y <= cellY)) {
                p.x = cellX;
                p.y = cellY;
                blocked = true;
            }
        }

        if (!blocked) {
            p.x += p.dirX * p.speed * dt;
            p.y += p.dirY * p.speed * dt;
        }

        // Wrap horizontal nas bordas da tela
        if (p.x < 0) p.x = s.cols - 1;
        if (p.x >= s.cols) p.x = 0;

        // Animação da boca
        p.mouth += dt * 6 * p.mouthDir;
        if (p.mouth > 0.4 || p.mouth < 0.05) p.mouthDir *= -1;

        // Comer pastilhas
        const currR = Math.round(p.y);
        const currC = Math.round(p.x);
        if (s.map[currR] && s.map[currR][currC] === '.') {
            s.map[currR][currC] = ' ';
            s.dotsRemaining--;
            this.addScore(10);
            if (window.retroAudio) window.retroAudio.playEatDot();
        } else if (s.map[currR] && s.map[currR][currC] === 'O') {
            s.map[currR][currC] = ' ';
            s.dotsRemaining--;
            this.addScore(50);
            s.frightenedTimer = 8;
            s.ghosts.forEach(g => g.scared = 8);
            if (window.retroAudio) window.retroAudio.playPowerup();
        }

        if (s.dotsRemaining <= 0) {
            this.advanceLevel();
            this.initPacman();
            return;
        }

        // Temporizador de susto dos fantasmas
        if (s.frightenedTimer > 0) {
            s.frightenedTimer -= dt;
            s.ghosts.forEach(g => g.scared = Math.max(0, g.scared - dt));
        }

        // Mover fantasmas com IA básica
        s.ghosts.forEach(g => {
            const gSpeed = (g.scared > 0 ? 3 : 4.5) + Math.min(1.5, (this.level - 1) * 0.12);
            const oldX = g.x;
            const oldY = g.y;
            g.x += g.dirX * gSpeed * dt;
            g.y += g.dirY * gSpeed * dt;

            const ghostCellX = Math.round(g.x);
            const ghostCellY = Math.round(g.y);
            if (!s.map[ghostCellY] || s.map[ghostCellY][ghostCellX] === '1') {
                g.x = oldX;
                g.y = oldY;
                const exits = [{ x: 1, y: 0 }, { x: -1, y: 0 }, { x: 0, y: 1 }, { x: 0, y: -1 }]
                    .filter(d => s.map[Math.round(g.y) + d.y] && s.map[Math.round(g.y) + d.y][Math.round(g.x) + d.x] !== '1');
                if (exits.length) {
                    const exit = exits[Math.floor(Math.random() * exits.length)];
                    g.dirX = exit.x;
                    g.dirY = exit.y;
                }
            }

            // Decisão em encruzilhadas
            if (Math.random() < 0.05) {
                const dirs = [{ x: 1, y: 0 }, { x: -1, y: 0 }, { x: 0, y: 1 }, { x: 0, y: -1 }];
                const valid = dirs.filter(d => {
                    const gx = Math.round(g.x + d.x);
                    const gy = Math.round(g.y + d.y);
                    return s.map[gy] && s.map[gy][gx] !== '1';
                });
                if (valid.length > 0) {
                    const pick = valid[Math.floor(Math.random() * valid.length)];
                    g.dirX = pick.x;
                    g.dirY = pick.y;
                }
            }

            // Colisão com Pac-Man
            const dist = Math.hypot(p.x - g.x, p.y - g.y);
            if (dist < 0.7 && this.invulnerability <= 0) {
                if (g.scared > 0) {
                    // Come fantasma
                    g.x = g.spawnX;
                    g.y = g.spawnY;
                    g.scared = 0;
                    this.addScore(200);
                    if (window.retroAudio) window.retroAudio.playHit(880);
                } else {
                    // Perde vida
                    this.loseLife();
                    if (window.retroAudio) window.retroAudio.playHit(200);
                    p.x = 1; p.y = 1; p.dirX = 1; p.dirY = 0; p.nextX = 1; p.nextY = 0;
                }
            }
        });
    }

    renderPacman() {
        const s = this.state;
        const cell = this.width / s.cols;

        // Desenha labirinto
        for (let r = 0; r < s.rows; r++) {
            for (let c = 0; c < s.cols; c++) {
                const val = s.map[r] ? s.map[r][c] : '1';
                const px = c * cell;
                const py = r * cell;

                if (val === '1') {
                    this.ctx.fillStyle = '#002699';
                    this.ctx.fillRect(px, py, cell, cell);
                    this.ctx.strokeStyle = '#0066ff';
                    this.ctx.strokeRect(px + 1, py + 1, cell - 2, cell - 2);
                } else if (val === '.') {
                    this.ctx.fillStyle = '#ffb8ae';
                    this.ctx.beginPath();
                    this.ctx.arc(px + cell / 2, py + cell / 2, 2.5, 0, Math.PI * 2);
                    this.ctx.fill();
                } else if (val === 'O') {
                    this.ctx.fillStyle = '#ffffee';
                    this.ctx.beginPath();
                    this.ctx.arc(px + cell / 2, py + cell / 2, 5, 0, Math.PI * 2);
                    this.ctx.fill();
                }
            }
        }

        // Desenha Pac-Man
        const p = s.player;
        const pPixelX = p.x * cell;
        const pPixelY = p.y * cell;
        let angle = 0;
        if (p.dirX === 1) angle = 0;
        if (p.dirX === -1) angle = Math.PI;
        if (p.dirY === 1) angle = Math.PI / 2;
        if (p.dirY === -1) angle = -Math.PI / 2;

        this.ctx.fillStyle = '#ffee00';
        this.ctx.beginPath();
        this.ctx.arc(pPixelX, pPixelY, cell * 0.7, angle + p.mouth, angle + Math.PI * 2 - p.mouth);
        this.ctx.lineTo(pPixelX, pPixelY);
        this.ctx.fill();

        // Desenha Fantasmas
        s.ghosts.forEach(g => {
            const gx = g.x * cell;
            const gy = g.y * cell;
            const color = g.scared > 0 ? (g.scared < 2 && Math.floor(g.scared * 10) % 2 === 0 ? '#ffffff' : '#0022cc') : g.color;

            this.ctx.fillStyle = color;
            this.ctx.beginPath();
            this.ctx.arc(gx, gy - 2, cell * 0.6, Math.PI, 0, false);
            this.ctx.lineTo(gx + cell * 0.6, gy + cell * 0.6);
            this.ctx.lineTo(gx - cell * 0.6, gy + cell * 0.6);
            this.ctx.fill();

            // Olhos
            this.ctx.fillStyle = '#ffffff';
            this.ctx.beginPath();
            this.ctx.arc(gx - 4, gy - 4, 3, 0, Math.PI * 2);
            this.ctx.arc(gx + 4, gy - 4, 3, 0, Math.PI * 2);
            this.ctx.fill();

            this.ctx.fillStyle = '#0000aa';
            this.ctx.beginPath();
            this.ctx.arc(gx - 4 + g.dirX * 1.5, gy - 4 + g.dirY * 1.5, 1.5, 0, Math.PI * 2);
            this.ctx.arc(gx + 4 + g.dirX * 1.5, gy - 4 + g.dirY * 1.5, 1.5, 0, Math.PI * 2);
            this.ctx.fill();
        });
    }

    /* ======================================================================
       2. SPACE INVADERS ENGINE
       ====================================================================== */
    initInvaders() {
        this.state = {
            player: { x: this.width / 2, y: this.height - 40, width: 32, height: 16, speed: 280 },
            bullets: [],
            alienBullets: [],
            aliens: [],
            alienDir: 1,
            alienSpeed: 40 + (this.level - 1) * 6,
            dropDistance: 16,
            ufo: null,
            ufoTimer: 12,
            barriers: []
        };

        // Criar frota de 5 fileiras x 10 colunas
        for (let row = 0; row < 5; row++) {
            for (let col = 0; col < 10; col++) {
                this.state.aliens.push({
                    x: 60 + col * 48,
                    y: 60 + row * 32,
                    width: 28,
                    height: 20,
                    type: row === 0 ? 3 : row < 3 ? 2 : 1,
                    points: row === 0 ? 30 : row < 3 ? 20 : 10,
                    alive: true
                });
            }
        }

        // Criar 4 barreiras verdes clássicas
        for (let i = 0; i < 4; i++) {
            this.state.barriers.push({
                x: 80 + i * 140,
                y: this.height - 100,
                width: 44,
                height: 32,
                health: 12
            });
        }
    }

    updateInvaders(dt) {
        const s = this.state;
        const p = s.player;

        // Controles de movimento
        if (this.isPressed('ArrowLeft') || this.isPressed('KeyA')) p.x -= p.speed * dt;
        if (this.isPressed('ArrowRight') || this.isPressed('KeyD')) p.x += p.speed * dt;
        p.x = Math.max(20, Math.min(this.width - p.width - 20, p.x));

        // Tiro do jogador
        if (this.justPressed('Space') && s.bullets.length < 2) {
            s.bullets.push({ x: p.x + p.width / 2 - 2, y: p.y - 8, width: 4, height: 12, speed: 450 });
            if (window.retroAudio) window.retroAudio.playLaser();
        }

        // Atualizar balas do jogador. A remoção é feita de trás para frente
        // para não pular elementos quando um tiro é removido.
        for (let i = s.bullets.length - 1; i >= 0; i--) {
            const b = s.bullets[i];
            b.y -= b.speed * dt;
            if (b.y + b.height < 0) {
                s.bullets.splice(i, 1);
                continue;
            }

            const barrier = s.barriers.find(bar => bar.health > 0 &&
                b.x < bar.x + bar.width && b.x + b.width > bar.x &&
                b.y < bar.y + bar.height && b.y + b.height > bar.y);
            if (barrier) {
                barrier.health--;
                s.bullets.splice(i, 1);
                continue;
            }

            // Um tiro atinge no máximo um alienígena.
            const target = s.aliens.find(a => a.alive &&
                b.x < a.x + a.width && b.x + b.width > a.x &&
                b.y < a.y + a.height && b.y + b.height > a.y);
            if (target) {
                target.alive = false;
                s.bullets.splice(i, 1);
                this.addScore(target.points);
                if (window.retroAudio) window.retroAudio.playExplosion();
            }
        }

        // Movimento dos invasores
        let hitEdge = false;
        const aliveAliens = s.aliens.filter(a => a.alive);
        aliveAliens.forEach(a => {
            a.x += s.alienDir * s.alienSpeed * dt;
            if (a.x < 20 || a.x + a.width > this.width - 20) hitEdge = true;
        });

        if (hitEdge) {
            s.alienDir *= -1;
            aliveAliens.forEach(a => {
                a.y += s.dropDistance;
            });
            s.alienSpeed += 8; // Fica mais rápido a cada descida!
        }

        if (aliveAliens.some(a => a.y + a.height >= p.y)) {
            this.loseLife();
            if (this.gameOver) return;
            this.initInvaders();
            return;
        }

        // Tiros dos aliens
        if (Math.random() < 0.03 && aliveAliens.length > 0 && s.alienBullets.length < 5) {
            const shooter = aliveAliens[Math.floor(Math.random() * aliveAliens.length)];
            s.alienBullets.push({ x: shooter.x + shooter.width / 2, y: shooter.y + shooter.height, width: 3, height: 10, speed: 200 });
        }

        for (let i = s.alienBullets.length - 1; i >= 0; i--) {
            const ab = s.alienBullets[i];
            ab.y += ab.speed * dt;

            if (ab.y > this.height) {
                s.alienBullets.splice(i, 1);
                continue;
            }

            if (ab.x > p.x && ab.x < p.x + p.width && ab.y > p.y && ab.y < p.y + p.height && this.invulnerability <= 0) {
                s.alienBullets.splice(i, 1);
                this.loseLife();
                if (window.retroAudio) window.retroAudio.playExplosion();
                continue;
            }

            const barrier = s.barriers.find(bar => bar.health > 0 &&
                ab.x < bar.x + bar.width && ab.x + ab.width > bar.x &&
                ab.y < bar.y + bar.height && ab.y + ab.height > bar.y);
            if (barrier) {
                barrier.health--;
                s.alienBullets.splice(i, 1);
            }
        }

        // Vitória se todos aliens morrerem
        if (s.aliens.every(a => !a.alive)) {
            this.addScore(1000);
            this.advanceLevel();
            this.initInvaders();
        }
    }

    renderInvaders() {
        const s = this.state;
        const p = s.player;

        // Canhão do jogador
        this.ctx.fillStyle = '#00ff66';
        this.ctx.fillRect(p.x, p.y + 6, p.width, p.height - 6);
        this.ctx.fillRect(p.x + p.width / 2 - 4, p.y, 8, 8);

        // Balas do jogador
        this.ctx.fillStyle = '#ffffff';
        s.bullets.forEach(b => this.ctx.fillRect(b.x, b.y, b.width, b.height));

        // Balas dos aliens
        this.ctx.fillStyle = '#ff0055';
        s.alienBullets.forEach(ab => this.ctx.fillRect(ab.x, ab.y, ab.width, ab.height));

        // Aliens desenhados com estilo 8-bit
        s.aliens.forEach(a => {
            if (!a.alive) return;
            this.ctx.fillStyle = a.type === 3 ? '#ff0077' : a.type === 2 ? '#00e5ff' : '#ffee00';

            // Corpo do alien
            this.ctx.fillRect(a.x + 4, a.y + 4, a.width - 8, a.height - 8);
            // Antenas / Olhos
            this.ctx.fillRect(a.x + 2, a.y, 4, 6);
            this.ctx.fillRect(a.x + a.width - 6, a.y, 4, 6);
            // Pernas
            this.ctx.fillRect(a.x, a.y + a.height - 4, 4, 4);
            this.ctx.fillRect(a.x + a.width - 4, a.y + a.height - 4, 4, 4);
        });

        // Barreiras de proteção
        s.barriers.forEach(bar => {
            if (bar.health > 0) {
                this.ctx.fillStyle = `rgba(0, 255, 102, ${bar.health / 12})`;
                this.ctx.fillRect(bar.x, bar.y, bar.width, bar.height);
            }
        });
    }

    /* ======================================================================
       MISSILE COMMAND ENGINE
       ====================================================================== */
    initMissile() {
        const bases = [140, 320, 500].map(x => ({ x, alive: true }));
        this.state = {
            bases,
            missiles: [],
            explosions: [],
            crosshair: { x: this.width / 2, y: 300 },
            spawnTimer: 1,
            spawned: 0,
            total: 8 + this.level * 2
        };
        this.lives = bases.length;
        this.updateHUD();
    }

    updateMissile(dt) {
        const s = this.state;
        const c = s.crosshair;

        if (this.isPressed('ArrowLeft') || this.isPressed('KeyA')) c.x -= 280 * dt;
        if (this.isPressed('ArrowRight') || this.isPressed('KeyD')) c.x += 280 * dt;
        if (this.isPressed('ArrowUp') || this.isPressed('KeyW')) c.y -= 280 * dt;
        if (this.isPressed('ArrowDown') || this.isPressed('KeyS')) c.y += 280 * dt;
        c.x = Math.max(18, Math.min(this.width - 18, c.x));
        c.y = Math.max(40, Math.min(this.height - 70, c.y));

        if (this.justPressed('Space')) {
            s.explosions.push({ x: c.x, y: c.y, life: 0.7, max: 0.7 });
            if (window.retroAudio) window.retroAudio.playLaser();
        }

        if (s.spawned < s.total) {
            s.spawnTimer -= dt;
            if (s.spawnTimer <= 0) {
                s.spawned++;
                s.spawnTimer = Math.max(0.34, 0.95 - (this.level - 1) * 0.05);
                const aliveBases = s.bases.filter(base => base.alive);
                const target = aliveBases.length ? aliveBases[Math.floor(Math.random() * aliveBases.length)] : null;
                const targetX = target ? target.x + (Math.random() - 0.5) * 80 : 50 + Math.random() * (this.width - 100);
                const startX = 30 + Math.random() * (this.width - 60);
                const startY = 20;
                const speed = 52 + this.level * 5;
                s.missiles.push({
                    x: startX, y: startY,
                    vx: (targetX - startX) / (430 - startY) * speed,
                    vy: speed,
                    trail: []
                });
            }
        }

        // Explosões destroem mísseis próximos.
        for (const explosion of s.explosions) {
            explosion.life -= dt;
            for (let i = s.missiles.length - 1; i >= 0; i--) {
                const missile = s.missiles[i];
                if (Math.hypot(missile.x - explosion.x, missile.y - explosion.y) < 42) {
                    s.missiles.splice(i, 1);
                    this.addScore(30);
                    s.explosions.push({ x: missile.x, y: missile.y, life: 0.4, max: 0.4 });
                    if (window.retroAudio) window.retroAudio.playExplosion();
                }
            }
        }
        s.explosions = s.explosions.filter(explosion => explosion.life > 0);

        for (let i = s.missiles.length - 1; i >= 0; i--) {
            const missile = s.missiles[i];
            missile.trail.push({ x: missile.x, y: missile.y });
            if (missile.trail.length > 10) missile.trail.shift();
            missile.x += missile.vx * dt;
            missile.y += missile.vy * dt;

            if (missile.y >= 430) {
                s.missiles.splice(i, 1);
                const base = s.bases.find(candidate => candidate.alive && Math.abs(candidate.x - missile.x) < 34);
                if (base) {
                    base.alive = false;
                    this.lives = s.bases.filter(candidate => candidate.alive).length;
                    this.updateHUD();
                    if (window.retroAudio) window.retroAudio.playExplosion();
                }
                s.explosions.push({ x: missile.x, y: 430, life: 0.5, max: 0.5 });
            }
        }

        if (!s.bases.some(base => base.alive)) {
            this.lives = 0;
            this.updateHUD();
            this.triggerGameOver();
            return;
        }

        if (s.spawned >= s.total && s.missiles.length === 0) {
            this.addScore(250 + s.bases.filter(base => base.alive).length * 150);
            this.advanceLevel();
            this.initMissile();
        }
    }

    renderMissile() {
        const s = this.state;
        this.ctx.fillStyle = '#050a18';
        this.ctx.fillRect(0, 0, this.width, this.height);
        this.ctx.fillStyle = '#0d1c3a';
        this.ctx.fillRect(0, 430, this.width, 50);

        this.ctx.fillStyle = '#4d6585';
        s.bases.forEach(base => {
            if (base.alive) {
                this.ctx.fillRect(base.x - 26, 418, 52, 12);
                this.ctx.beginPath();
                this.ctx.moveTo(base.x - 18, 418);
                this.ctx.lineTo(base.x, 398);
                this.ctx.lineTo(base.x + 18, 418);
                this.ctx.fill();
            } else {
                this.ctx.fillStyle = '#642c3a';
                this.ctx.fillRect(base.x - 22, 426, 44, 4);
                this.ctx.fillStyle = '#4d6585';
            }
        });

        this.ctx.strokeStyle = '#ff4d6d';
        this.ctx.lineWidth = 2;
        s.missiles.forEach(missile => {
            this.ctx.beginPath();
            missile.trail.forEach((point, index) => {
                if (index === 0) this.ctx.moveTo(point.x, point.y);
                else this.ctx.lineTo(point.x, point.y);
            });
            this.ctx.lineTo(missile.x, missile.y);
            this.ctx.stroke();
            this.ctx.fillStyle = '#ffd24d';
            this.ctx.beginPath();
            this.ctx.arc(missile.x, missile.y, 3, 0, Math.PI * 2);
            this.ctx.fill();
        });

        s.explosions.forEach(explosion => {
            const progress = 1 - explosion.life / explosion.max;
            this.ctx.strokeStyle = `rgba(82, 229, 210, ${Math.max(0.15, explosion.life / explosion.max)})`;
            this.ctx.lineWidth = 4;
            this.ctx.beginPath();
            this.ctx.arc(explosion.x, explosion.y, 12 + progress * 34, 0, Math.PI * 2);
            this.ctx.stroke();
            this.ctx.fillStyle = `rgba(255, 232, 92, ${Math.max(0.1, explosion.life / explosion.max)})`;
            this.ctx.beginPath();
            this.ctx.arc(explosion.x, explosion.y, 8 + progress * 22, 0, Math.PI * 2);
            this.ctx.fill();
        });

        this.ctx.strokeStyle = '#52e5d2';
        this.ctx.lineWidth = 2;
        this.ctx.beginPath();
        this.ctx.arc(s.crosshair.x, s.crosshair.y, 13, 0, Math.PI * 2);
        this.ctx.moveTo(s.crosshair.x - 20, s.crosshair.y);
        this.ctx.lineTo(s.crosshair.x + 20, s.crosshair.y);
        this.ctx.moveTo(s.crosshair.x, s.crosshair.y - 20);
        this.ctx.lineTo(s.crosshair.x, s.crosshair.y + 20);
        this.ctx.stroke();

        this.ctx.fillStyle = '#f4f4f4';
        this.ctx.font = '16px "VT323", monospace';
        this.ctx.textAlign = 'left';
        this.ctx.fillText(`BASES: ${s.bases.filter(base => base.alive).length}`, 18, 28);
        this.ctx.textAlign = 'right';
        this.ctx.fillText(`MÍSSEIS: ${s.missiles.length + Math.max(0, s.total - s.spawned)}`, 622, 28);
        this.ctx.textAlign = 'left';
    }

    /* ======================================================================
       3. ASTEROIDS ENGINE (FÍSICA ESPACIAL VETORIAL)
       ====================================================================== */
    initAsteroids() {
        this.state = {
            ship: { x: this.width / 2, y: this.height / 2, angle: -Math.PI / 2, vx: 0, vy: 0, thrust: false },
            asteroids: [],
            bullets: []
        };

        // Criar 5 grandes asteroides
        const asteroidCount = Math.min(12, 5 + Math.floor((this.level - 1) / 2));
        const speedScale = 1 + (this.level - 1) * 0.08;
        for (let i = 0; i < asteroidCount; i++) {
            this.state.asteroids.push({
                x: Math.random() * this.width,
                y: Math.random() * this.height,
                vx: (Math.random() - 0.5) * 80 * speedScale,
                vy: (Math.random() - 0.5) * 80 * speedScale,
                size: 3, // 3: grande, 2: médio, 1: pequeno
                radius: 36
            });
        }
    }

    updateAsteroids(dt) {
        const s = this.state;
        const ship = s.ship;

        // Rotação da nave
        if (this.isPressed('ArrowLeft') || this.isPressed('KeyA')) ship.angle -= 4.5 * dt;
        if (this.isPressed('ArrowRight') || this.isPressed('KeyD')) ship.angle += 4.5 * dt;

        // Propulsão inercial
        ship.thrust = this.isPressed('ArrowUp') || this.isPressed('KeyW');
        if (ship.thrust) {
            ship.vx += Math.cos(ship.angle) * 320 * dt;
            ship.vy += Math.sin(ship.angle) * 320 * dt;
        }

        // Fricção cósmica suave
        ship.vx *= 0.988;
        ship.vy *= 0.988;

        ship.x += ship.vx * dt;
        ship.y += ship.vy * dt;

        // Wrap around de tela
        if (ship.x < 0) ship.x = this.width;
        if (ship.x > this.width) ship.x = 0;
        if (ship.y < 0) ship.y = this.height;
        if (ship.y > this.height) ship.y = 0;

        // Tiro a laser
        if (this.justPressed('Space') && s.bullets.length < 5) {
            s.bullets.push({
                x: ship.x + Math.cos(ship.angle) * 16,
                y: ship.y + Math.sin(ship.angle) * 16,
                vx: Math.cos(ship.angle) * 550,
                vy: Math.sin(ship.angle) * 550,
                life: 1.2
            });
            if (window.retroAudio) window.retroAudio.playLaser();
        }

        // Balas
        for (let i = s.bullets.length - 1; i >= 0; i--) {
            const b = s.bullets[i];
            b.x += b.vx * dt;
            b.y += b.vy * dt;
            b.life -= dt;
            if (b.x < 0) b.x = this.width;
            if (b.x > this.width) b.x = 0;
            if (b.y < 0) b.y = this.height;
            if (b.y > this.height) b.y = 0;
            if (b.life <= 0) s.bullets.splice(i, 1);
        }

        // Asteroides e colisão. Percorre de trás para frente porque asteroides
        // destruídos são removidos e substituídos por fragmentos no mesmo frame.
        for (let aIdx = s.asteroids.length - 1; aIdx >= 0; aIdx--) {
            const ast = s.asteroids[aIdx];
            ast.x += ast.vx * dt;
            ast.y += ast.vy * dt;
            if (ast.x < 0) ast.x = this.width;
            if (ast.x > this.width) ast.x = 0;
            if (ast.y < 0) ast.y = this.height;
            if (ast.y > this.height) ast.y = 0;

            // Colisão com a nave
            if (Math.hypot(ship.x - ast.x, ship.y - ast.y) < ast.radius + 10 && this.invulnerability <= 0) {
                this.loseLife();
                if (window.retroAudio) window.retroAudio.playExplosion();
                ship.x = this.width / 2; ship.y = this.height / 2;
                ship.vx = 0; ship.vy = 0;
            }

            let hitByBullet = false;
            for (let bIdx = s.bullets.length - 1; bIdx >= 0; bIdx--) {
                const b = s.bullets[bIdx];
                if (Math.hypot(b.x - ast.x, b.y - ast.y) < ast.radius) {
                    s.bullets.splice(bIdx, 1);
                    hitByBullet = true;
                    break;
                }
            }

            if (!hitByBullet) continue;

            this.addScore(ast.size === 3 ? 20 : ast.size === 2 ? 50 : 100);
            if (window.retroAudio) window.retroAudio.playExplosion();

            // Quebrar em 2 asteroides menores
            if (ast.size > 1) {
                for (let k = 0; k < 2; k++) {
                    s.asteroids.push({
                        x: ast.x,
                        y: ast.y,
                        vx: (Math.random() - 0.5) * 140,
                        vy: (Math.random() - 0.5) * 140,
                        size: ast.size - 1,
                        radius: ast.radius / 1.7
                    });
                }
            }
            s.asteroids.splice(aIdx, 1);
        }

        if (s.asteroids.length === 0) {
            this.addScore(500);
            this.advanceLevel();
            this.initAsteroids();
        }
    }

    renderAsteroids() {
        const s = this.state;
        const ship = s.ship;

        // Desenhar Asteroides
        this.ctx.strokeStyle = '#ffffff';
        this.ctx.lineWidth = 2;
        s.asteroids.forEach(ast => {
            this.ctx.beginPath();
            this.ctx.arc(ast.x, ast.y, ast.radius, 0, Math.PI * 2);
            this.ctx.stroke();
        });

        // Desenhar Balas
        this.ctx.fillStyle = '#ffee00';
        s.bullets.forEach(b => {
            this.ctx.beginPath();
            this.ctx.arc(b.x, b.y, 2.5, 0, Math.PI * 2);
            this.ctx.fill();
        });

        // Desenhar Nave Vetorial
        this.ctx.save();
        this.ctx.translate(ship.x, ship.y);
        this.ctx.rotate(ship.angle);
        this.ctx.strokeStyle = '#00e5ff';
        this.ctx.lineWidth = 2;
        this.ctx.beginPath();
        this.ctx.moveTo(16, 0);
        this.ctx.lineTo(-12, -10);
        this.ctx.lineTo(-6, 0);
        this.ctx.lineTo(-12, 10);
        this.ctx.closePath();
        this.ctx.stroke();

        // Fogo da propulsão
        if (ship.thrust) {
            this.ctx.strokeStyle = '#ff0077';
            this.ctx.beginPath();
            this.ctx.moveTo(-6, 0);
            this.ctx.lineTo(-18 + (Math.random() * 6), 0);
            this.ctx.stroke();
        }
        this.ctx.restore();
    }

    /* ======================================================================
       4. BREAKOUT / ARKANOID ENGINE
       ====================================================================== */
    initBreakout() {
        this.state = {
            paddle: { x: this.width / 2 - 45, y: this.height - 35, width: 90, height: 12, speed: 400 },
            ball: { x: this.width / 2, y: this.height - 50, radius: 6, vx: 220 + (this.level - 1) * 12, vy: -220 - (this.level - 1) * 12 },
            bricks: []
        };

        const colors = ['#ff0055', '#ff9900', '#ffee00', '#00ff66', '#00e5ff'];
        for (let r = 0; r < 5; r++) {
            for (let c = 0; c < 10; c++) {
                this.state.bricks.push({
                    x: 35 + c * 57,
                    y: 60 + r * 22,
                    width: 53,
                    height: 18,
                    color: colors[r],
                    alive: true,
                    points: (5 - r) * 20
                });
            }
        }
    }

    updateBreakout(dt) {
        const s = this.state;
        const pad = s.paddle;
        const ball = s.ball;

        if (this.isPressed('ArrowLeft') || this.isPressed('KeyA')) pad.x -= pad.speed * dt;
        if (this.isPressed('ArrowRight') || this.isPressed('KeyD')) pad.x += pad.speed * dt;
        pad.x = Math.max(10, Math.min(this.width - pad.width - 10, pad.x));

        ball.x += ball.vx * dt;
        ball.y += ball.vy * dt;

        // Colisão com as paredes
        if (ball.x - ball.radius < 0) { ball.x = ball.radius; ball.vx *= -1; if (window.retroAudio) window.retroAudio.playHit(400); }
        if (ball.x + ball.radius > this.width) { ball.x = this.width - ball.radius; ball.vx *= -1; if (window.retroAudio) window.retroAudio.playHit(400); }
        if (ball.y - ball.radius < 0) { ball.y = ball.radius; ball.vy *= -1; if (window.retroAudio) window.retroAudio.playHit(400); }

        // Colisão com a raquete
        if (ball.y + ball.radius >= pad.y && ball.y - ball.radius <= pad.y + pad.height &&
            ball.x >= pad.x && ball.x <= pad.x + pad.width && ball.vy > 0) {
            ball.y = pad.y - ball.radius;
            ball.vy = -Math.abs(ball.vy);
            // Variação angular dependendo de onde bateu
            const hitOffset = (ball.x - (pad.x + pad.width / 2)) / (pad.width / 2);
            ball.vx = hitOffset * 320;
            if (window.retroAudio) window.retroAudio.playHit(580);
        }

        // Colisão com tijolos (no máximo um por frame, para não inverter a
        // direção várias vezes no mesmo quadro)
        for (const br of s.bricks) {
            if (br.alive && ball.x > br.x && ball.x < br.x + br.width &&
                ball.y > br.y && ball.y < br.y + br.height) {
                br.alive = false;
                ball.y = ball.vy > 0 ? br.y - ball.radius : br.y + br.height + ball.radius;
                ball.vy *= -1;
                this.addScore(br.points);
                if (window.retroAudio) window.retroAudio.playHit(750);
                break;
            }
        }

        if (s.bricks.every(br => !br.alive)) {
            this.addScore(500);
            this.advanceLevel();
            this.initBreakout();
            return;
        }

        // Bola caiu
        if (ball.y > this.height) {
            this.loseLife();
            if (window.retroAudio) window.retroAudio.playHit(150);
            if (!this.gameOver) {
                ball.x = pad.x + pad.width / 2;
                ball.y = pad.y - 15;
                ball.vx = 220;
                ball.vy = -220;
            }
        }
    }

    renderBreakout() {
        const s = this.state;

        // Raquete
        this.ctx.fillStyle = '#00e5ff';
        this.ctx.fillRect(s.paddle.x, s.paddle.y, s.paddle.width, s.paddle.height);

        // Bolinha
        this.ctx.fillStyle = '#ffffff';
        this.ctx.beginPath();
        this.ctx.arc(s.ball.x, s.ball.y, s.ball.radius, 0, Math.PI * 2);
        this.ctx.fill();

        // Tijolos
        s.bricks.forEach(br => {
            if (!br.alive) return;
            this.ctx.fillStyle = br.color;
            this.ctx.fillRect(br.x, br.y, br.width, br.height);
            this.ctx.strokeStyle = '#000000';
            this.ctx.strokeRect(br.x, br.y, br.width, br.height);
        });
    }

    /* ======================================================================
       5. RETRO SNAKE / NIBBLES ENGINE
       ====================================================================== */
    initSnake() {
        this.state = {
            gridSize: 20,
            cols: 32,
            rows: 24,
            snake: [{ x: 10, y: 12 }, { x: 9, y: 12 }, { x: 8, y: 12 }],
            dirX: 1, dirY: 0,
            nextDirX: 1, nextDirY: 0,
            food: { x: 20, y: 12 },
            timer: 0,
            foodEaten: 0,
            stepSpeed: 0.09
        };
    }

    placeSnakeFood(s) {
        const free = [];
        for (let y = 0; y < s.rows; y++) {
            for (let x = 0; x < s.cols; x++) {
                if (!s.snake.some(segment => segment.x === x && segment.y === y)) free.push({ x, y });
            }
        }
        if (!free.length) {
            this.advanceLevel();
            this.initSnake();
            return false;
        }
        s.food = free[Math.floor(Math.random() * free.length)];
        return true;
    }

    updateSnake(dt) {
        const s = this.state;

        if ((this.isPressed('ArrowUp') || this.isPressed('KeyW')) && s.dirY === 0) { s.nextDirX = 0; s.nextDirY = -1; }
        if ((this.isPressed('ArrowDown') || this.isPressed('KeyS')) && s.dirY === 0) { s.nextDirX = 0; s.nextDirY = 1; }
        if ((this.isPressed('ArrowLeft') || this.isPressed('KeyA')) && s.dirX === 0) { s.nextDirX = -1; s.nextDirY = 0; }
        if ((this.isPressed('ArrowRight') || this.isPressed('KeyD')) && s.dirX === 0) { s.nextDirX = 1; s.nextDirY = 0; }

        s.timer += dt;
        if (s.timer >= s.stepSpeed) {
            s.timer = 0;
            s.dirX = s.nextDirX;
            s.dirY = s.nextDirY;

            const head = { x: s.snake[0].x + s.dirX, y: s.snake[0].y + s.dirY };

            // Colisão com paredes ou corpo
            if (head.x < 0 || head.x >= s.cols || head.y < 0 || head.y >= s.rows ||
                s.snake.some(segment => segment.x === head.x && segment.y === head.y)) {
                this.loseLife();
                if (!this.gameOver) {
                    s.snake = [{ x: 10, y: 12 }, { x: 9, y: 12 }, { x: 8, y: 12 }];
                    s.dirX = 1; s.dirY = 0; s.nextDirX = 1; s.nextDirY = 0;
                    this.placeSnakeFood(s);
                    s.timer = 0;
                }
                return;
            }

            s.snake.unshift(head);

            // Comeu comida
            if (head.x === s.food.x && head.y === s.food.y) {
                this.addScore(100);
                s.foodEaten++;
                if (s.foodEaten % 5 === 0) this.advanceLevel();
                if (!this.placeSnakeFood(s)) return;
                s.stepSpeed = Math.max(0.05, s.stepSpeed - 0.002);
                if (window.retroAudio) window.retroAudio.playEatDot();
            } else {
                s.snake.pop();
            }
        }
    }

    renderSnake() {
        const s = this.state;
        const size = s.gridSize;

        // Comida
        this.ctx.fillStyle = '#ff0055';
        this.ctx.fillRect(s.food.x * size + 2, s.food.y * size + 2, size - 4, size - 4);

        // Cobra
        s.snake.forEach((seg, idx) => {
            this.ctx.fillStyle = idx === 0 ? '#00ff66' : '#00aa44';
            this.ctx.fillRect(seg.x * size + 1, seg.y * size + 1, size - 2, size - 2);
        });
    }

    /* ======================================================================
       6. TETRIS RETRO ENGINE
       ====================================================================== */
    initTetris() {
        this.state = {
            cols: 10,
            rows: 20,
            cellSize: 22,
            grid: Array.from({ length: 20 }, () => Array(10).fill(0)),
            currentPiece: null,
            pieceX: 3,
            pieceY: 0,
            dropTimer: 0,
            dropSpeed: Math.max(0.12, 0.6 - (this.level - 1) * 0.04),
            totalLines: 0
        };
        this.spawnTetrisPiece();
    }

    spawnTetrisPiece() {
        const shapes = [
            [[1, 1, 1, 1]], // I
            [[1, 1], [1, 1]], // O
            [[0, 1, 0], [1, 1, 1]], // T
            [[1, 1, 0], [0, 1, 1]], // Z
            [[0, 1, 1], [1, 1, 0]], // S
            [[1, 0, 0], [1, 1, 1]], // J
            [[0, 0, 1], [1, 1, 1]]  // L
        ];
        const colors = ['#00ffff', '#ffff00', '#aa00ff', '#ff0000', '#00ff00', '#0000ff', '#ffaa00'];
        const rIdx = Math.floor(Math.random() * shapes.length);
        this.state.currentPiece = { shape: shapes[rIdx], color: colors[rIdx] };
        this.state.pieceX = 3;
        this.state.pieceY = 0;

        if (this.checkTetrisCollision(this.state.currentPiece.shape, this.state.pieceX, this.state.pieceY)) {
            this.loseLife();
            if (!this.gameOver) {
                this.state.grid = Array.from({ length: 20 }, () => Array(10).fill(0));
                this.state.dropTimer = 0;
            }
        }
    }

    checkTetrisCollision(shape, px, py) {
        for (let r = 0; r < shape.length; r++) {
            for (let c = 0; c < shape[r].length; c++) {
                if (shape[r][c]) {
                    const nx = px + c;
                    const ny = py + r;
                    if (nx < 0 || nx >= 10 || ny >= 20 || (ny >= 0 && this.state.grid[ny][nx])) {
                        return true;
                    }
                }
            }
        }
        return false;
    }

    updateTetris(dt) {
        const s = this.state;
        if (!s.currentPiece) return;

        // Movimento lateral
        if (this.justPressed('ArrowLeft') || this.justPressed('KeyA')) {
            if (!this.checkTetrisCollision(s.currentPiece.shape, s.pieceX - 1, s.pieceY)) s.pieceX--;
        }
        if (this.justPressed('ArrowRight') || this.justPressed('KeyD')) {
            if (!this.checkTetrisCollision(s.currentPiece.shape, s.pieceX + 1, s.pieceY)) s.pieceX++;
        }

        // Rotação
        if (this.justPressed('ArrowUp') || this.justPressed('KeyW') || this.justPressed('Space')) {
            const rotated = s.currentPiece.shape[0].map((_, i) => s.currentPiece.shape.map(row => row[i]).reverse());
            if (!this.checkTetrisCollision(rotated, s.pieceX, s.pieceY)) {
                s.currentPiece.shape = rotated;
                if (window.retroAudio) window.retroAudio.playNav();
            }
        }

        // Queda rápida
        const speed = (this.isPressed('ArrowDown') || this.isPressed('KeyS')) ? 0.05 : s.dropSpeed;
        s.dropTimer += dt;
        if (s.dropTimer >= speed) {
            s.dropTimer = 0;
            if (!this.checkTetrisCollision(s.currentPiece.shape, s.pieceX, s.pieceY + 1)) {
                s.pieceY++;
            } else {
                // Fixar peça
                s.currentPiece.shape.forEach((row, r) => {
                    row.forEach((val, c) => {
                        if (val && s.pieceY + r >= 0) {
                            s.grid[s.pieceY + r][s.pieceX + c] = s.currentPiece.color;
                        }
                    });
                });

                // Limpeza de linhas
                let linesCleared = 0;
                for (let r = 19; r >= 0; r--) {
                    if (s.grid[r].every(cell => cell !== 0)) {
                        s.grid.splice(r, 1);
                        s.grid.unshift(Array(10).fill(0));
                        linesCleared++;
                        r++; // Verifica a mesma linha novamente
                    }
                }
                if (linesCleared > 0) {
                    this.addScore(linesCleared * 150);
                    s.totalLines += linesCleared;
                    while (this.level < Math.floor(s.totalLines / 10) + 1) this.advanceLevel();
                    s.dropSpeed = Math.max(0.12, 0.6 - (this.level - 1) * 0.04);
                    if (window.retroAudio) window.retroAudio.playPowerup();
                }

                this.spawnTetrisPiece();
            }
        }
    }

    renderTetris() {
        const s = this.state;
        const offsetX = (this.width - s.cols * s.cellSize) / 2;
        const offsetY = 20;

        // Moldura do poço
        this.ctx.strokeStyle = '#3d3460';
        this.ctx.lineWidth = 3;
        this.ctx.strokeRect(offsetX - 2, offsetY - 2, s.cols * s.cellSize + 4, s.rows * s.cellSize + 4);

        // Blocos fixos
        for (let r = 0; r < s.rows; r++) {
            for (let c = 0; c < s.cols; c++) {
                if (s.grid[r][c]) {
                    this.ctx.fillStyle = s.grid[r][c];
                    this.ctx.fillRect(offsetX + c * s.cellSize, offsetY + r * s.cellSize, s.cellSize - 1, s.cellSize - 1);
                }
            }
        }

        // Peça em queda
        if (s.currentPiece) {
            this.ctx.fillStyle = s.currentPiece.color;
            s.currentPiece.shape.forEach((row, r) => {
                row.forEach((val, c) => {
                    if (val) {
                        this.ctx.fillRect(
                            offsetX + (s.pieceX + c) * s.cellSize,
                            offsetY + (s.pieceY + r) * s.cellSize,
                            s.cellSize - 1,
                            s.cellSize - 1
                        );
                    }
                });
            });
        }
    }

    /* ======================================================================
       7. CYBER PONG 1972 ENGINE
       ====================================================================== */
    initPong() {
        this.state = {
            p1: { y: this.height / 2 - 40, height: 80, score: 0 },
            p2: { y: this.height / 2 - 40, height: 80, score: 0 },
            ball: { x: this.width / 2, y: this.height / 2, vx: 260, vy: 140, radius: 8 }
        };
    }

    updatePong(dt) {
        const s = this.state;
        const b = s.ball;
        const twoPlayers = !!(this.currentGame && this.currentGame.players === 2);

        if (twoPlayers) {
            // Duelo local: P1 nas setas, P2 em W/S. Usa o estado bruto do
            // teclado para nao misturar os controles dos dois jogadores.
            const raw = this.keyboardKeys || {};
            if (raw['ArrowUp'] || raw['Numpad8']) s.p1.y -= 350 * dt;
            if (raw['ArrowDown'] || raw['Numpad2']) s.p1.y += 350 * dt;
            if (raw['KeyW']) s.p2.y -= 350 * dt;
            if (raw['KeyS']) s.p2.y += 350 * dt;
            s.p1.y = Math.max(10, Math.min(this.height - s.p1.height - 10, s.p1.y));
            s.p2.y = Math.max(10, Math.min(this.height - s.p2.height - 10, s.p2.y));
        } else {
            // Player 1 (Setas ou W/S)
            if (this.isPressed('ArrowUp') || this.isPressed('KeyW')) s.p1.y -= 350 * dt;
            if (this.isPressed('ArrowDown') || this.isPressed('KeyS')) s.p1.y += 350 * dt;
            s.p1.y = Math.max(10, Math.min(this.height - s.p1.height - 10, s.p1.y));

            // CPU AI (Player 2)
            const targetY = b.y - s.p2.height / 2;
            s.p2.y += (targetY - s.p2.y) * 4.5 * dt;
            s.p2.y = Math.max(10, Math.min(this.height - s.p2.height - 10, s.p2.y));
        }

        b.x += b.vx * dt;
        b.y += b.vy * dt;

        // Colisão com teto e chão
        if (b.y - b.radius < 0) { b.y = b.radius; b.vy *= -1; if (window.retroAudio) window.retroAudio.playHit(500); }
        if (b.y + b.radius > this.height) { b.y = this.height - b.radius; b.vy *= -1; if (window.retroAudio) window.retroAudio.playHit(500); }

        // Colisão com Raquete 1. Reposiciona a bola para fora da raquete para
        // evitar que ela fique presa invertendo a velocidade a cada frame.
        if (b.vx < 0 && b.x - b.radius <= 35 && b.y >= s.p1.y && b.y <= s.p1.y + s.p1.height) {
            b.x = 35 + b.radius;
            b.vx = Math.abs(b.vx) * 1.05; // acelera!
            if (window.retroAudio) window.retroAudio.playHit(650);
            this.addScore(10);
        }

        // Colisão com Raquete 2 (CPU)
        if (b.vx > 0 && b.x + b.radius >= this.width - 35 && b.y >= s.p2.y && b.y <= s.p2.y + s.p2.height) {
            b.x = this.width - 35 - b.radius;
            b.vx = -Math.abs(b.vx) * 1.05;
            if (window.retroAudio) window.retroAudio.playHit(600);
        }

        // Ponto marcado
        if (b.x < 0) {
            s.p2.score++;
            b.x = this.width / 2; b.y = this.height / 2; b.vx = 260;
            if (window.retroAudio) window.retroAudio.playHit(200);
            if (s.p2.score >= 5) this.triggerGameOver();
        } else if (b.x > this.width) {
            s.p1.score++;
            this.addScore(100);
            b.x = this.width / 2; b.y = this.height / 2; b.vx = -260;
            if (window.retroAudio) window.retroAudio.playHit(800);
            if (s.p1.score >= 5) this.triggerVictory();
        }
    }

    renderPong() {
        const s = this.state;

        // Linha pontilhada central
        this.ctx.strokeStyle = '#333344';
        this.ctx.setLineDash([8, 8]);
        this.ctx.beginPath();
        this.ctx.moveTo(this.width / 2, 0);
        this.ctx.lineTo(this.width / 2, this.height);
        this.ctx.stroke();
        this.ctx.setLineDash([]);

        // Placar Pong
        this.ctx.font = '28px "Press Start 2P", monospace';
        this.ctx.fillStyle = '#666677';
        this.ctx.fillText(s.p1.score, this.width / 4, 60);
        this.ctx.fillText(s.p2.score, (this.width / 4) * 3, 60);

        if (this.currentGame && this.currentGame.players === 2) {
            this.ctx.font = '15px "Press Start 2P", monospace';
            this.ctx.fillStyle = '#54d4ba';
            this.ctx.fillText('P1 SETAS', this.width / 4, 86);
            this.ctx.fillStyle = '#f2d16b';
            this.ctx.fillText('P2 W/S', (this.width / 4) * 3, 86);
        }

        // Raquetes
        this.ctx.fillStyle = '#ffffff';
        this.ctx.fillRect(20, s.p1.y, 14, s.p1.height);
        this.ctx.fillRect(this.width - 34, s.p2.y, 14, s.p2.height);

        // Bolinha
        this.ctx.fillRect(s.ball.x - s.ball.radius, s.ball.y - s.ball.radius, s.ball.radius * 2, s.ball.radius * 2);
    }

    /* ======================================================================
       8. HIGHWAY FROGGER ENGINE
       ====================================================================== */
    initFrogger() {
        this.state = {
            frog: { x: this.width / 2, y: this.height - 40, size: 28 },
            lanes: [
                { y: this.height - 90, speed: -140, type: 'car', color: '#ff0055', width: 40 },
                { y: this.height - 130, speed: 180, type: 'car', color: '#ffee00', width: 45 },
                { y: this.height - 170, speed: -220, type: 'truck', color: '#ff8800', width: 75 },
                { y: this.height - 210, speed: 90, type: 'log', color: '#a06a35', width: 95 },
                { y: this.height - 250, speed: 110, type: 'log', color: '#8b5a2b', width: 110 },
                { y: this.height - 290, speed: -140, type: 'log', color: '#8b5a2b', width: 85 },
                { y: this.height - 330, speed: 160, type: 'log', color: '#8b5a2b', width: 130 }
            ],
            vehicles: []
        };

        // Gerar tráfego
        this.state.lanes.forEach(lane => {
            for (let i = 0; i < 3; i++) {
                this.state.vehicles.push({
                    x: i * 220,
                    y: lane.y,
                    speed: lane.speed,
                    width: lane.width,
                    height: 26,
                    color: lane.color,
                    type: lane.type
                });
            }
        });
    }

    updateFrogger(dt) {
        const s = this.state;
        const f = s.frog;

        // Saltos discretos em grade
        if (this.justPressed('ArrowUp') || this.justPressed('KeyW')) { f.y -= 40; if (window.retroAudio) window.retroAudio.playJump(); this.addScore(10); }
        if (this.justPressed('ArrowDown') || this.justPressed('KeyS')) { f.y += 40; if (window.retroAudio) window.retroAudio.playJump(); }
        if (this.justPressed('ArrowLeft') || this.justPressed('KeyA')) { f.x -= 40; if (window.retroAudio) window.retroAudio.playJump(); }
        if (this.justPressed('ArrowRight') || this.justPressed('KeyD')) { f.x += 40; if (window.retroAudio) window.retroAudio.playJump(); }

        f.x = Math.max(10, Math.min(this.width - f.size - 10, f.x));
        f.y = Math.max(20, Math.min(this.height - f.size - 10, f.y));

        // Mover veículos e troncos
        s.vehicles.forEach(v => {
            v.x += v.speed * dt;
            if (v.speed > 0 && v.x > this.width) v.x = -v.width;
            if (v.speed < 0 && v.x < -v.width) v.x = this.width;

            // Colisão com carros na estrada
            if (v.type !== 'log' && Math.abs(f.x - v.x) < 30 && Math.abs(f.y - v.y) < 20 && this.invulnerability <= 0) {
                this.loseLife();
                if (window.retroAudio) window.retroAudio.playHit(180);
                f.x = this.width / 2; f.y = this.height - 40;
            }
        });

        if (f.y > 120 && f.y < 280) {
            const log = s.vehicles.find(v => v.type === 'log' && Math.abs(f.y - v.y) < 25 &&
                f.x + f.size > v.x && f.x < v.x + v.width);
            if (log) {
                f.x += log.speed * dt;
                if (f.x < 0 || f.x + f.size > this.width) {
                    this.loseLife();
                    f.x = this.width / 2;
                    f.y = this.height - 40;
                }
            } else {
                this.loseLife();
                if (window.retroAudio) window.retroAudio.playHit(180);
                f.x = this.width / 2;
                f.y = this.height - 40;
            }
        }

        // Chegou ao topo (Vitória da travessia)
        if (f.y <= 60) {
            this.addScore(500);
            if (window.retroAudio) window.retroAudio.playPowerup();
            this.advanceLevel();
            s.vehicles.forEach(v => { v.speed *= 1.06; });
            f.x = this.width / 2;
            f.y = this.height - 40;
        }
    }

    renderFrogger() {
        const s = this.state;

        // Rio azul
        this.ctx.fillStyle = '#002266';
        this.ctx.fillRect(0, 120, this.width, 160);

        // Estrada cinza
        this.ctx.fillStyle = '#22222a';
        this.ctx.fillRect(0, 280, this.width, 140);

        // Margens seguras
        this.ctx.fillStyle = '#006622';
        this.ctx.fillRect(0, 20, this.width, 60);
        this.ctx.fillRect(0, 420, this.width, 60);

        // Veículos e troncos
        s.vehicles.forEach(v => {
            this.ctx.fillStyle = v.color;
            this.ctx.fillRect(v.x, v.y, v.width, v.height);
        });

        // Sapo verde
        this.ctx.fillStyle = '#33ff33';
        this.ctx.fillRect(s.frog.x, s.frog.y, s.frog.size, s.frog.size);
    }

    /* ======================================================================
       9. LUNAR LANDER ENGINE
       ====================================================================== */
    initLander() {
        this.state = {
            lander: { x: this.width / 2, y: 50, vx: 0, vy: 0, fuel: Math.max(650, 1000 - (this.level - 1) * 25), angle: 0 },
            pads: [
                { x: 80, width: 80, mult: 2 },
                { x: 300, width: 60, mult: 3 },
                { x: 480, width: 50, mult: 5 }
            ]
        };
    }

    updateLander(dt) {
        const s = this.state;
        const l = s.lander;

        // Gravidade lunar contínua
        l.vy += (45 + Math.min(35, (this.level - 1) * 2)) * dt;

        // Rotação
        if (this.isPressed('ArrowLeft') || this.isPressed('KeyA')) l.angle -= 2 * dt;
        if (this.isPressed('ArrowRight') || this.isPressed('KeyD')) l.angle += 2 * dt;

        // Propulsão
        if ((this.isPressed('ArrowUp') || this.isPressed('KeyW') || this.isPressed('Space')) && l.fuel > 0) {
            const thrust = 120 * dt;
            l.vx += Math.sin(l.angle) * thrust;
            l.vy -= Math.cos(l.angle) * thrust;
            l.fuel = Math.max(0, l.fuel - 250 * dt);
        }

        l.x += l.vx * dt;
        l.y += l.vy * dt;

        // Mantém o módulo na área visível para não desaparecer nas laterais.
        if (l.x < 12) { l.x = 12; l.vx = Math.abs(l.vx) * 0.4; }
        if (l.x > this.width - 12) { l.x = this.width - 12; l.vx = -Math.abs(l.vx) * 0.4; }
        if (l.y < 12) { l.y = 12; l.vy = Math.abs(l.vy) * 0.4; }

        // Pouso / Colisão com solo
        if (l.y >= this.height - 40) {
            l.y = this.height - 40;
            const pad = s.pads.find(p => l.x >= p.x && l.x <= p.x + p.width);
            const safeSpeed = Math.abs(l.vy) < 45 && Math.abs(l.vx) < 30;

            if (pad && safeSpeed) {
                // Pouso perfeito!
                this.addScore(500 * pad.mult);
                if (window.retroAudio) window.retroAudio.playPowerup();
                this.advanceLevel();
                this.initLander();
            } else {
                // Batida
                this.loseLife();
                if (window.retroAudio) window.retroAudio.playExplosion();
                if (!this.gameOver) this.initLander();
            }
        }
    }

    renderLander() {
        const s = this.state;
        const l = s.lander;

        // Solo lunar
        this.ctx.fillStyle = '#444455';
        this.ctx.fillRect(0, this.height - 35, this.width, 35);

        // Plataformas de pouso
        s.pads.forEach(p => {
            this.ctx.fillStyle = '#ffee00';
            this.ctx.fillRect(p.x, this.height - 38, p.width, 6);
            this.ctx.font = '10px "Press Start 2P"';
            this.ctx.fillText(`${p.mult}X`, p.x + 10, this.height - 15);
        });

        // Telemetria no topo
        this.ctx.fillStyle = '#00ff66';
        this.ctx.font = '10px "Press Start 2P"';
        this.ctx.fillText(`FUEL: ${Math.round(l.fuel)}`, 20, 30);
        this.ctx.fillText(`VERT SPEED: ${Math.round(l.vy)}`, 200, 30);
        this.ctx.fillText(`HORIZ SPEED: ${Math.round(l.vx)}`, 430, 30);

        // Módulo lunar
        this.ctx.save();
        this.ctx.translate(l.x, l.y);
        this.ctx.rotate(l.angle);
        this.ctx.strokeStyle = '#ffffff';
        this.ctx.strokeRect(-10, -10, 20, 20);
        // Pernas de pouso
        this.ctx.beginPath();
        this.ctx.moveTo(-10, 10);
        this.ctx.lineTo(-16, 18);
        this.ctx.moveTo(10, 10);
        this.ctx.lineTo(16, 18);
        this.ctx.stroke();
        this.ctx.restore();
    }

    /* ======================================================================
       10. COMBAT / TANKS ARENA ENGINE
       ====================================================================== */
    initCombat() {
        this.state = {
            p1: { x: 100, y: this.height / 2, angle: 0, speed: 140 },
            cpu: { x: this.width - 100, y: this.height / 2, angle: Math.PI, speed: 110 + (this.level - 1) * 5, shootTimer: 2, health: 3 + Math.floor((this.level - 1) / 2) },
            bullets: [],
            walls: [
                { x: 200, y: 120, w: 30, h: 240 },
                { x: 410, y: 120, w: 30, h: 240 },
                { x: 280, y: 220, w: 80, h: 40 }
            ]
        };
    }

    updateCombat(dt) {
        const s = this.state;
        const p = s.p1;
        const c = s.cpu;
        const previousX = p.x;
        const previousY = p.y;

        // Tanque do jogador
        if (this.isPressed('ArrowLeft') || this.isPressed('KeyA')) p.angle -= 3 * dt;
        if (this.isPressed('ArrowRight') || this.isPressed('KeyD')) p.angle += 3 * dt;
        if (this.isPressed('ArrowUp') || this.isPressed('KeyW')) {
            p.x += Math.cos(p.angle) * p.speed * dt;
            p.y += Math.sin(p.angle) * p.speed * dt;
        }
        p.x = Math.max(18, Math.min(this.width - 18, p.x));
        p.y = Math.max(18, Math.min(this.height - 18, p.y));
        if (s.walls.some(w => p.x + 14 > w.x && p.x - 14 < w.x + w.w && p.y + 10 > w.y && p.y - 10 < w.y + w.h)) {
            p.x = previousX;
            p.y = previousY;
        }

        if (this.justPressed('Space') && s.bullets.length < 3) {
            s.bullets.push({
                x: p.x + Math.cos(p.angle) * 18,
                y: p.y + Math.sin(p.angle) * 18,
                vx: Math.cos(p.angle) * 350,
                vy: Math.sin(p.angle) * 350,
                bounces: 3,
                owner: 'player'
            });
            if (window.retroAudio) window.retroAudio.playLaser();
        }

        // IA do CPU (mantida dentro da arena e fora das paredes)
        const previousCpuX = c.x;
        const previousCpuY = c.y;
        c.angle += 0.8 * dt;
        c.x += Math.cos(c.angle) * c.speed * dt;
        c.y += Math.sin(c.angle) * c.speed * dt;
        c.x = Math.max(18, Math.min(this.width - 18, c.x));
        c.y = Math.max(18, Math.min(this.height - 18, c.y));
        if (s.walls.some(w => c.x + 14 > w.x && c.x - 14 < w.x + w.w && c.y + 10 > w.y && c.y - 10 < w.y + w.h)) {
            c.x = previousCpuX;
            c.y = previousCpuY;
            c.angle += Math.PI / 2;
        }
        c.shootTimer -= dt;
        if (c.shootTimer <= 0) {
            c.shootTimer = Math.max(0.8, 2.5 - (this.level - 1) * 0.08);
            s.bullets.push({
                x: c.x + Math.cos(c.angle) * 18,
                y: c.y + Math.sin(c.angle) * 18,
                vx: Math.cos(c.angle) * 300,
                vy: Math.sin(c.angle) * 300,
                bounces: 2,
                owner: 'cpu'
            });
        }

        // Balas com ricochete
        for (let idx = s.bullets.length - 1; idx >= 0; idx--) {
            const b = s.bullets[idx];
            b.x += b.vx * dt;
            b.y += b.vy * dt;

            // Ricochete nas bordas, reposicionando a bala para dentro da tela.
            if (b.x < 10) { b.x = 10; b.vx = Math.abs(b.vx); b.bounces--; }
            else if (b.x > this.width - 10) { b.x = this.width - 10; b.vx = -Math.abs(b.vx); b.bounces--; }
            if (b.y < 10) { b.y = 10; b.vy = Math.abs(b.vy); b.bounces--; }
            else if (b.y > this.height - 10) { b.y = this.height - 10; b.vy = -Math.abs(b.vy); b.bounces--; }

            // Ricochete nas paredes internas.
            const radius = 4;
            for (const w of s.walls) {
                if (b.x + radius > w.x && b.x - radius < w.x + w.w &&
                    b.y + radius > w.y && b.y - radius < w.y + w.h) {
                    const overlapLeft = b.x + radius - w.x;
                    const overlapRight = w.x + w.w - (b.x - radius);
                    const overlapTop = b.y + radius - w.y;
                    const overlapBottom = w.y + w.h - (b.y - radius);
                    const smallest = Math.min(overlapLeft, overlapRight, overlapTop, overlapBottom);
                    if (smallest === overlapLeft) { b.x = w.x - radius; b.vx = -Math.abs(b.vx); }
                    else if (smallest === overlapRight) { b.x = w.x + w.w + radius; b.vx = Math.abs(b.vx); }
                    else if (smallest === overlapTop) { b.y = w.y - radius; b.vy = -Math.abs(b.vy); }
                    else { b.y = w.y + w.h + radius; b.vy = Math.abs(b.vy); }
                    b.bounces--;
                    break;
                }
            }

            if (b.bounces <= 0) {
                s.bullets.splice(idx, 1);
                continue;
            }

            if (b.owner === 'player' && Math.hypot(b.x - c.x, b.y - c.y) < 18) {
                this.addScore(250);
                s.bullets.splice(idx, 1);
                if (window.retroAudio) window.retroAudio.playExplosion();
                c.health--;
                if (c.health <= 0) {
                    this.advanceLevel();
                    this.initCombat();
                    return;
                }
            } else if (b.owner === 'cpu' && Math.hypot(b.x - p.x, b.y - p.y) < 18) {
                this.loseLife();
                s.bullets.splice(idx, 1);
                p.x = 100; p.y = this.height / 2;
                if (window.retroAudio) window.retroAudio.playHit(180);
            }
        }
    }

    renderCombat() {
        const s = this.state;

        this.ctx.fillStyle = '#ffffff';
        this.ctx.font = '16px "VT323", monospace';
        this.ctx.textAlign = 'left';
        this.ctx.fillText(`RIVAL HP: ${s.cpu.health}`, 18, 28);

        // Paredes
        this.ctx.fillStyle = '#8b5a2b';
        s.walls.forEach(w => this.ctx.fillRect(w.x, w.y, w.w, w.h));

        // Tanque Jogador
        this.drawTank(s.p1.x, s.p1.y, s.p1.angle, '#00e5ff');

        // Tanque CPU
        this.drawTank(s.cpu.x, s.cpu.y, s.cpu.angle, '#ff0055');

        // Balas
        this.ctx.fillStyle = '#ffffff';
        s.bullets.forEach(b => {
            this.ctx.beginPath();
            this.ctx.arc(b.x, b.y, 4, 0, Math.PI * 2);
            this.ctx.fill();
        });
    }

    drawTank(x, y, angle, color) {
        this.ctx.save();
        this.ctx.translate(x, y);
        this.ctx.rotate(angle);
        this.ctx.fillStyle = color;
        this.ctx.fillRect(-14, -10, 28, 20);
        // Canhão
        this.ctx.fillStyle = '#ffffff';
        this.ctx.fillRect(0, -3, 18, 6);
        this.ctx.restore();
    }

    /* ======================================================================
       11. RETRO PLATFORMER / RUNNER ENGINE
       ====================================================================== */
    initPlatformer() {
        this.state = {
            player: { x: 50, y: 300, vx: 0, vy: 0, width: 22, height: 28, onGround: false, speed: 180 + Math.min(100, (this.level - 1) * 6), jumpSpeed: 380 },
            platforms: [
                { x: 0, y: 420, w: 640, h: 60 },
                { x: 120, y: 340, w: 100, h: 18 },
                { x: 280, y: 280, w: 110, h: 18 },
                { x: 440, y: 220, w: 120, h: 18 },
                { x: 220, y: 160, w: 100, h: 18 }
            ],
            coins: [
                { x: 160, y: 310, collected: false },
                { x: 330, y: 250, collected: false },
                { x: 500, y: 190, collected: false },
                { x: 260, y: 130, collected: false }
            ]
        };
        if (this.level > 1) {
            this.state.coins.push({ x: 70 + ((this.level * 83) % 500), y: 392, collected: false });
        }
    }

    updatePlatformer(dt) {
        const s = this.state;
        const p = s.player;

        // Gravidade
        p.vy += 700 * dt;

        // Movimento
        p.vx = 0;
        if (this.isPressed('ArrowLeft') || this.isPressed('KeyA')) p.vx = -p.speed;
        if (this.isPressed('ArrowRight') || this.isPressed('KeyD')) p.vx = p.speed;

        // Pulo
        if ((this.justPressed('Space') || this.justPressed('ArrowUp')) && p.onGround) {
            p.vy = -p.jumpSpeed;
            p.onGround = false;
            if (window.retroAudio) window.retroAudio.playJump();
        }

        p.x += p.vx * dt;
        const previousBottom = p.y + p.height;
        p.y += p.vy * dt;

        // Colisão com plataformas
        p.onGround = false;
        s.platforms.forEach(plat => {
            if (p.x + p.width > plat.x && p.x < plat.x + plat.w &&
                previousBottom <= plat.y && p.y + p.height >= plat.y && p.vy >= 0) {
                p.y = plat.y - p.height;
                p.vy = 0;
                p.onGround = true;
            }
        });

        // Coleta de moedas
        s.coins.forEach(c => {
            if (!c.collected && Math.hypot(p.x - c.x, p.y - c.y) < 25) {
                c.collected = true;
                this.addScore(150);
                if (window.retroAudio) window.retroAudio.playCoin();
            }
        });
        if (s.coins.every(c => c.collected)) {
            this.advanceLevel();
            this.initPlatformer();
            return;
        }
        p.x = Math.max(0, Math.min(this.width - p.width, p.x));
    }

    renderPlatformer() {
        const s = this.state;

        // Plataformas
        this.ctx.fillStyle = '#5c4033';
        s.platforms.forEach(plat => {
            this.ctx.fillRect(plat.x, plat.y, plat.w, plat.h);
            this.ctx.fillStyle = '#33aa33';
            this.ctx.fillRect(plat.x, plat.y, plat.w, 5);
            this.ctx.fillStyle = '#5c4033';
        });

        // Moedas douradas
        this.ctx.fillStyle = '#ffee00';
        s.coins.forEach(c => {
            if (!c.collected) {
                this.ctx.beginPath();
                this.ctx.arc(c.x, c.y, 8, 0, Math.PI * 2);
                this.ctx.fill();
            }
        });

        // Jogador retrô
        this.ctx.fillStyle = '#00e5ff';
        this.ctx.fillRect(s.player.x, s.player.y, s.player.width, s.player.height);
    }

    /* Atari Enduro inspired road racing engine */
    initRacing() {
        this.state = {
            lane: 0,
            speed: 0,
            distance: 0,
            roadOffset: 0,
            spawnTimer: 0.8,
            scoreMark: 0,
            traffic: [],
            sceneryPhase: 0
        };
    }

    updateRacing(dt) {
        const s = this.state;
        const accelerating = this.isPressed('ArrowUp') || this.isPressed('KeyW') || this.isPressed('Space');
        const braking = this.isPressed('ArrowDown') || this.isPressed('KeyS');
        if (accelerating) s.speed = Math.min(300, s.speed + 115 * dt);
        else s.speed = Math.max(80, s.speed - 24 * dt);
        if (braking) s.speed = Math.max(0, s.speed - 230 * dt);

        if (this.isPressed('ArrowLeft') || this.isPressed('KeyA')) s.lane -= 1.15 * dt;
        if (this.isPressed('ArrowRight') || this.isPressed('KeyD')) s.lane += 1.15 * dt;
        s.lane = Math.max(-0.82, Math.min(0.82, s.lane));

        s.distance += s.speed * dt;
        s.roadOffset = (s.roadOffset + s.speed * dt) % 100;
        s.sceneryPhase += dt;
        while (s.distance >= s.scoreMark + 100) {
            s.scoreMark += 100;
            this.addScore(10);
        }
        if (s.distance >= this.level * 5000) {
            this.advanceLevel();
            s.spawnTimer = Math.max(0.5, s.spawnTimer - 0.15);
        }

        s.spawnTimer -= dt;
        if (s.spawnTimer <= 0) {
            const lanes = [-0.68, -0.34, 0, 0.34, 0.68];
            s.traffic.push({ lane: lanes[Math.floor(Math.random() * lanes.length)], y: 135, color: ['#ff3158','#32e0cf','#ffe85c','#edf2f4'][Math.floor(Math.random() * 4)] });
            s.spawnTimer = Math.max(0.55, 1.25 - s.distance / 50000) + Math.random() * 0.45;
        }

        for (let i = s.traffic.length - 1; i >= 0; i--) {
            const car = s.traffic[i];
            car.y += (65 + s.speed * 0.55) * dt;
            if (car.y > 420 && car.y < 465 && Math.abs(car.lane - s.lane) < 0.24) {
                s.traffic.splice(i, 1);
                this.loseLife();
                s.speed = 45;
                if (window.retroAudio) window.retroAudio.playHit(180);
            } else if (car.y > this.height + 30) {
                s.traffic.splice(i, 1);
                this.addScore(100);
                if (window.retroAudio) window.retroAudio.playCoin();
            }
        }
    }

    renderRacing() {
        const s = this.state;
        const stage = (this.level - 1) % 3;
        const skies = ['#74c9e8', '#ef976d', '#171b46'];
        const hills = ['#5c9b61', '#9e554f', '#30375d'];
        this.ctx.fillStyle = skies[stage];
        this.ctx.fillRect(0, 0, this.width, this.height);
        this.ctx.fillStyle = hills[stage];
        this.ctx.beginPath();
        this.ctx.moveTo(0, 170);
        this.ctx.lineTo(90, 115); this.ctx.lineTo(185, 172); this.ctx.lineTo(300, 105);
        this.ctx.lineTo(430, 172); this.ctx.lineTo(540, 120); this.ctx.lineTo(640, 165);
        this.ctx.lineTo(640, 245); this.ctx.lineTo(0, 245); this.ctx.fill();

        this.ctx.fillStyle = '#493c39';
        this.ctx.beginPath();
        this.ctx.moveTo(250, 120); this.ctx.lineTo(390, 120);
        this.ctx.lineTo(640, 480); this.ctx.lineTo(0, 480); this.ctx.closePath(); this.ctx.fill();

        // Road shoulders and scrolling dashed lane markers
        for (let i = 0; i < 12; i++) {
            const y = 125 + i * i * 2.45;
            if (y > 480) continue;
            const progress = (y - 120) / 360;
            const half = 70 + progress * 250;
            const center = 320 + Math.sin(s.distance / 1200 + progress * 2) * progress * 80;
            const dash = (i * 38 + s.roadOffset) % 76;
            this.ctx.fillStyle = i % 2 ? '#f6d04d' : '#f4f1de';
            this.ctx.fillRect(center - half - 5, y, 5 + progress * 5, 18 + progress * 8);
            this.ctx.fillRect(center + half, y, 5 + progress * 5, 18 + progress * 8);
            if (dash < 42) {
                this.ctx.fillStyle = '#f1e7c5';
                this.ctx.fillRect(center - half / 3, y, 3 + progress * 5, 12 + progress * 16);
                this.ctx.fillRect(center + half / 3, y, 3 + progress * 5, 12 + progress * 16);
            }
        }

        s.traffic.forEach(car => {
            const progress = Math.max(0, Math.min(1, (car.y - 120) / 360));
            const half = 70 + progress * 250;
            const center = 320 + Math.sin(s.distance / 1200 + progress * 2) * progress * 80;
            this.drawRacingCar(center + car.lane * half, car.y, 0.35 + progress * 0.8, car.color);
        });
        this.drawRacingCar(320 + s.lane * 250, 385, 1.1, '#ffcf33');

        this.ctx.fillStyle = '#fff';
        this.ctx.font = '16px "VT323", monospace';
        this.ctx.textAlign = 'left';
        this.ctx.fillText(`VELOCIDADE ${Math.round(s.speed)} km/h`, 18, 28);
        this.ctx.fillText(`DISTANCIA ${Math.floor(s.distance)} m`, 18, 50);
        this.ctx.textAlign = 'right';
        this.ctx.fillText(['DIA','POR DO SOL','NOITE'][stage], 622, 28);
        this.ctx.textAlign = 'left';
    }

    drawRacingCar(x, y, scale, color) {
        this.ctx.save();
        this.ctx.translate(x, y);
        this.ctx.scale(scale, scale);
        this.ctx.fillStyle = '#111';
        this.ctx.fillRect(-24, -10, 10, 24); this.ctx.fillRect(14, -10, 10, 24);
        this.ctx.fillStyle = color;
        this.ctx.beginPath();
        this.ctx.moveTo(-18, 15); this.ctx.lineTo(-14, -12); this.ctx.lineTo(-8, -22);
        this.ctx.lineTo(8, -22); this.ctx.lineTo(14, -12); this.ctx.lineTo(18, 15); this.ctx.closePath(); this.ctx.fill();
        this.ctx.fillStyle = '#9ce7ef';
        this.ctx.fillRect(-9, -14, 18, 9);
        this.ctx.restore();
    }
}

// Instância global
window.ArcadeEngine = ArcadeEngine;
