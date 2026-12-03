/* ==========================================================================
   RETRO CONSOLE MASTER APPLICATION CONTROLLER
   Gerenciador da UI, Catálogo de 339 Jogos, Busca, Filtros, CRT e Gamepad
   ========================================================================== */

class RetroConsoleApp {
    constructor() {
        this.engine = new ArcadeEngine('gameCanvas');
        this.maker = null;

        this.currentFilter = 'all';
        this.searchQuery = '';
        this.activeGameId = null;
        this.selectedGame = null;
        this.menuActive = true;
        this.visibleGames = [];
        this.controllerIndex = 0;
        this.gamepadUIState = {};
        this.gamepadMoveAt = 0;
        this.pauseMenuOpen = false;
        this.pauseMenuIndex = 0;
        this.pauseMenuDirectionLocked = false;

        this.favorites = new Set(this.readIdList('retro_favorites'));
        this.recents = this.readIdList('retro_recent');

        this.init();
    }

    init() {
        // Carrega jogos salvos pelo usuário no Criador de Jogos
        let customSaved = [];
        try {
            const stored = JSON.parse(localStorage.getItem('retro_custom_games') || '[]');
            if (Array.isArray(stored)) customSaved = stored;
        } catch (error) {
            console.warn('Jogos personalizados salvos inválidos; iniciando biblioteca limpa.', error);
        }
        if (customSaved.length > 0) {
            window.RETRO_GAMES_DATABASE = [...customSaved, ...window.RETRO_GAMES_DATABASE];
        }

        this.maker = new RetroGameMaker();
        this.bindUI();
        this.renderGamesList();

        this.engine.paused = true;
        const instructions = document.getElementById('gameInstructions');
        if (instructions) instructions.textContent = 'Selecione um jogo e pressione START para comecar.';
        this.showAttractScreen();

        // Loop de verificação de Gamepad USB
        this.pollGamepad();
    }

    bindUI() {
        document.addEventListener?.('fullscreenchange', () => {
            if (!document.fullscreenElement) document.body.classList.remove('console-theater', 'console-theater-menu');
        });
        window.addEventListener('keydown', (event) => {
            const target = event.target;
            if (target && (target.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(target.tagName))) return;

            if (this.pauseMenuOpen) {
                if (event.code === 'Escape' || event.code === 'KeyP') {
                    event.preventDefault();
                    event.stopImmediatePropagation();
                    this.resumeFromPauseMenu();
                } else if (event.code === 'Tab') {
                    event.preventDefault();
                    if (!event.repeat) this.movePauseMenuSelection(event.shiftKey ? -1 : 1);
                } else if (['ArrowUp', 'ArrowLeft', 'ArrowDown', 'ArrowRight'].includes(event.code)) {
                    event.preventDefault();
                    event.stopImmediatePropagation();
                    if (!event.repeat) {
                        this.movePauseMenuSelection(event.code === 'ArrowUp' || event.code === 'ArrowLeft' ? -1 : 1);
                    }
                } else if (event.code === 'Enter' || event.code === 'Space') {
                    event.preventDefault();
                    event.stopImmediatePropagation();
                    const focusedIndex = this.pauseMenuButtons().indexOf(document.activeElement);
                    if (focusedIndex >= 0) this.pauseMenuIndex = focusedIndex;
                    this.choosePauseMenuOption();
                }
                return;
            }

            if (!this.engine.currentGame) return;
            if (!this.menuActive && ['KeyP', 'Escape'].includes(event.code)) {
                event.preventDefault();
                event.stopImmediatePropagation();
                this.openPauseMenu();
            } else if (this.menuActive && ['KeyP', 'Escape'].includes(event.code)) {
                event.preventDefault();
                event.stopImmediatePropagation();
                this.returnToCurrentGame();
            }
        }, true);

        // Busca em tempo real
        const searchInput = document.getElementById('gameSearch');
        if (searchInput) {
            searchInput.addEventListener('input', (e) => {
                this.searchQuery = this.normalizeSearch(e.target.value);
                this.renderGamesList();
            });
        }

        // Filtros de Plataforma
        document.querySelectorAll('.filter-btn').forEach(btn => {
            btn.addEventListener('click', () => {
                document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
                btn.classList.add('active');
                this.currentFilter = btn.dataset.filter;
                if (window.retroAudio) window.retroAudio.playNav();
                this.renderGamesList();
            });
        });

        // Botão Inserir Moeda (Insert Coin)
        const coinBtn = document.getElementById('btnInsertCoin');
        if (coinBtn) {
            coinBtn.addEventListener('click', () => {
                if (window.retroAudio) window.retroAudio.playCoin();
                const coinsEl = document.getElementById('coinsCounter');
                if (coinsEl) {
                    const currentCoins = parseInt(coinsEl.textContent, 10) || 0;
                    coinsEl.textContent = currentCoins + 1;
                }
            });
        }

        // Botão CRT Scanlines Toggle
        const crtBtn = document.getElementById('btnToggleCRT');
        if (crtBtn) {
            crtBtn.addEventListener('click', () => {
                const overlay = document.querySelector('.crt-overlay');
                if (overlay) {
                    overlay.style.display = overlay.style.display === 'none' ? 'block' : 'none';
                    if (window.retroAudio) window.retroAudio.playNav();
                }
            });
        }

        // Botão Mute / Áudio
        const audioBtn = document.getElementById('btnToggleAudio');
        if (audioBtn) {
            audioBtn.addEventListener('click', () => {
                if (window.retroAudio) {
                    const muted = window.retroAudio.toggleMute();
                    audioBtn.textContent = muted ? "🔇 SOM: OFF" : "🔊 SOM: ON";
                }
            });
        }

        // Botão Tela Cheia (Fullscreen)
        const fsBtn = document.getElementById('btnFullscreen');
        if (fsBtn) {
            fsBtn.addEventListener('click', () => {
                const cabinet = document.querySelector('.crt-bezel');
                if (!document.fullscreenElement) {
                    if (cabinet && cabinet.requestFullscreen) {
                        cabinet.requestFullscreen().catch(() => document.body.classList.add('console-theater'));
                    } else {
                        this.toggleTheaterMode();
                    }
                } else {
                    document.exitFullscreen().catch(() => {});
                }
            });
        }

        // Botão Abrir Estúdio / Criador de Jogos
        const openMakerBtn = document.getElementById('btnOpenMaker');
        if (openMakerBtn) {
            openMakerBtn.addEventListener('click', () => {
                this.maker.open();
            });
        }

        const closeMakerBtn = document.getElementById('btnCloseMaker');
        if (closeMakerBtn) {
            closeMakerBtn.addEventListener('click', () => {
                this.maker.close();
            });
        }

        const saveMakerBtn = document.getElementById('btnSaveMaker');
        if (saveMakerBtn) {
            saveMakerBtn.addEventListener('click', () => {
                this.maker.saveAndPlay();
            });
        }

        // Botões de Pausa e Reset no Gabinete
        const startBtn = document.getElementById('btnCabinetStart');
        if (startBtn) startBtn.addEventListener('click', () => this.menuActive ? this.startSelectedGame() : this.openPauseMenu());

        document.getElementById('btnResumeGame')?.addEventListener('click', () => this.resumeFromPauseMenu());
        document.getElementById('btnChangeGame')?.addEventListener('click', () => this.changeGameFromPauseMenu());

        const pauseBtn = document.getElementById('btnCabinetPause');
        if (pauseBtn) {
            pauseBtn.addEventListener('click', () => {
                if (this.menuActive) this.returnToCurrentGame();
                else this.openPauseMenu();
            });
        }
        const restartBtn = document.getElementById('btnCabinetRestart');
        if (restartBtn) {
            restartBtn.addEventListener('click', () => {
                this.engine.restart();
            });
        }
    }

    normalizeSearch(value) {
        return String(value ?? '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLocaleLowerCase().trim();
    }

    readIdList(key) {
        try {
            const stored = JSON.parse(localStorage.getItem(key) || '[]');
            return Array.isArray(stored) ? stored.filter(id => typeof id === 'string') : [];
        } catch (error) {
            return [];
        }
    }

    writeIdList(key, list) {
        try {
            localStorage.setItem(key, JSON.stringify(list));
        } catch (error) {
            // Lista apenas de conveniencia; a biblioteca continua funcionando.
        }
    }

    saveFavorites() {
        this.writeIdList('retro_favorites', Array.from(this.favorites));
    }

    toggleFavorite(game) {
        if (!game) return;
        if (this.favorites.has(game.id)) this.favorites.delete(game.id);
        else this.favorites.add(game.id);
        this.saveFavorites();
        this.renderGamesList();
    }

    recordRecent(game) {
        if (!game) return;
        this.recents = [game.id, ...this.recents.filter(id => id !== game.id)].slice(0, 12);
        this.writeIdList('retro_recent', this.recents);
    }

    renderGamesList() {
        const grid = document.getElementById('gamesGrid');
        if (!grid) return;

        grid.innerHTML = '';

        let filtered = window.RETRO_GAMES_DATABASE.filter(g => {
            const matchesPlatform = this.currentFilter === 'all' ||
                (this.currentFilter === 'favorites' && this.favorites.has(g.id)) ||
                (this.currentFilter === 'recent' && this.recents.includes(g.id)) ||
                g.platform === this.currentFilter ||
                (this.currentFilter === 'story' && g.engineType === 'narrative');
            const matchesSearch = !this.searchQuery ||
                this.normalizeSearch(g.title).includes(this.searchQuery) ||
                this.normalizeSearch(g.genre).includes(this.searchQuery) ||
                this.normalizeSearch(g.platform).includes(this.searchQuery) ||
                String(g.year).includes(this.searchQuery);

            return matchesPlatform && matchesSearch;
        });
        if (this.currentFilter === 'recent') {
            filtered = filtered.slice().sort((a, b) => this.recents.indexOf(a.id) - this.recents.indexOf(b.id));
        }
        if (this.currentFilter === 'favorites') {
            filtered = filtered.slice().sort((a, b) => a.title.localeCompare(b.title, 'pt-BR'));
        }
        if (this.selectedGame && !filtered.some(game => game.id === this.selectedGame.id)) {
            this.selectedGame = null;
            if (this.menuActive && !this.engine.currentGame) {
                this.showAttractScreen();
                const startBtn = document.getElementById('btnCabinetStart');
                if (startBtn) { startBtn.textContent = 'START: ESCOLHA UM JOGO'; startBtn.disabled = true; }
                const instructions = document.getElementById('gameInstructions');
                if (instructions) instructions.textContent = 'Selecione um jogo e pressione START para comecar.';
            }
        }
        this.visibleGames = filtered;
        const selectedId = this.selectedGame?.id || this.activeGameId;
        const activeIndex = filtered.findIndex(game => game.id === selectedId);
        this.controllerIndex = activeIndex >= 0 ? activeIndex : 0;

        // Atualiza contador de jogos visíveis
        const countEl = document.getElementById('gamesCount');
        if (countEl) countEl.textContent = `${filtered.length} / ${window.RETRO_GAMES_DATABASE.length}`;

        if (!filtered.length) {
            const empty = document.createElement('div');
            empty.className = 'games-empty-state';
            let title = 'Nenhum jogo encontrado';
            let hint = 'Revise o nome ou limpe a busca.';
            if (this.currentFilter === 'favorites') {
                title = 'Nenhum favorito ainda';
                hint = 'Toque na estrela ☆ de um cartucho para salvar aqui.';
            } else if (this.currentFilter === 'recent') {
                title = 'Nada por aqui ainda';
                hint = 'Jogue um cartucho para vê-lo na lista de recentes.';
            }
            empty.innerHTML = `<strong>${title}</strong><span>${hint}</span>${this.searchQuery ? '<button type="button" class="clear-search-btn">Limpar busca</button>' : ''}`;
            empty.querySelector('button')?.addEventListener('click', () => {
                const input = document.getElementById('gameSearch');
                if (input) { input.value = ''; input.focus(); }
                this.searchQuery = '';
                this.renderGamesList();
            });
            grid.appendChild(empty);
            return;
        }

        filtered.forEach((game, index) => {
            const card = document.createElement('div');
            card.className = `game-cartridge platform-${game.platform} ${this.activeGameId === game.id ? 'active-game' : ''} ${this.selectedGame?.id === game.id ? 'selected-game' : ''} ${this.controllerIndex === index ? 'controller-focus' : ''}`;
            card.tabIndex = 0;
            card.setAttribute('role', 'button');
            card.setAttribute('aria-label', `Selecionar ${game.title}`);
            card.setAttribute('aria-pressed', this.selectedGame?.id === game.id ? 'true' : 'false');

            const badgeClass = game.platform === 'arcade' ? 'badge-arcade' :
                               game.platform === 'atari' ? 'badge-atari' :
                               game.platform === 'dos' ? 'badge-dos' :
                               game.platform === 'sness' ? 'badge-sness' :
                               game.platform === 'modern' ? 'badge-modern' :
                               game.platform === 'custom' ? 'badge-custom' :
                               game.platform === 'story' ? 'badge-story' :
                               game.platform === 'campaign' ? 'badge-campaign' : 'badge-puzzle';

            const safe = (value) => String(value ?? '').replace(/[&<>"']/g, char => ({ '&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;' }[char]));
            const isFavorite = this.favorites.has(game.id);
            card.innerHTML = `
                <button type="button" class="fav-star ${isFavorite ? 'is-fav' : ''}" aria-pressed="${isFavorite ? 'true' : 'false'}" aria-label="Favoritar ${safe(game.title)}" title="${isFavorite ? 'Remover dos favoritos' : 'Adicionar aos favoritos'}">${isFavorite ? '★' : '☆'}</button>
                <div>
                    <span class="cartridge-badge ${badgeClass}">${safe(game.badge || game.platform)} (${safe(game.year)})</span>
                    <h3 class="cartridge-title">${safe(game.title)}</h3>
                    <p class="cartridge-desc">${safe(game.description)}</p>
                </div>
                <div class="cartridge-footer">
                    <span>${safe(game.genre)}</span>
                    <span class="play-now-label">SELECIONAR</span>
                </div>
            `;

            card.addEventListener('click', () => {
                this.selectGame(game);
                if (window.retroAudio) window.retroAudio.playNav();
            });
            card.addEventListener('keydown', (event) => {
                if (event.code !== 'Enter' && event.code !== 'Space') return;
                event.preventDefault(); event.stopPropagation();
                this.selectGame(game);
                document.getElementById('btnCabinetStart')?.focus();
            });

            const favBtn = card.querySelector('.fav-star');
            if (favBtn) {
                favBtn.addEventListener('click', (event) => {
                    event.preventDefault();
                    event.stopPropagation();
                    this.toggleFavorite(game);
                    if (window.retroAudio) window.retroAudio.playNav();
                });
                favBtn.addEventListener('keydown', (event) => {
                    if (event.code !== 'Enter' && event.code !== 'Space') return;
                    event.preventDefault();
                    event.stopPropagation();
                    this.toggleFavorite(game);
                    if (window.retroAudio) window.retroAudio.playNav();
                });
            }

            grid.appendChild(card);
        });
    }

    stopCurrentSession() {
        if (this.engine.animFrame) cancelAnimationFrame(this.engine.animFrame);
        this.engine.animFrame = null;
        this.engine.currentGame = null;
        this.engine.engineMode = null;
        this.engine.gameOver = false;
        this.engine.gameWon = false;
        this.engine.paused = true;
        this.activeGameId = null;
    }

    selectGame(game) {
        // Iniciar outra seleção com o menu de pausa aberto fecha o menu:
        // senão o overlay ficaria por cima do jogo recém-carregado.
        if (this.pauseMenuOpen) this.closePauseMenu();
        // Escolher um cartucho diferente encerra a sessão anterior para que o
        // attract screen não seja sobrescrito pelo render do jogo pausado.
        if (this.engine.currentGame && this.engine.currentGame.id !== game.id) {
            this.stopCurrentSession();
        }
        this.selectedGame = game;
        this.menuActive = true;
        this.engine.paused = true;
        const searchInput = document.getElementById('gameSearch');
        if (searchInput) searchInput.blur();
        this.syncTheaterLayout();
        const instEl = document.getElementById('gameInstructions');
        const savedLevel = typeof this.engine.getSavedLevel === 'function' ? this.engine.getSavedLevel(game.id) : 1;
        const resumeHint = savedLevel > 1 ? ` | FASE ${savedLevel} SALVA: START continua; RESET recomeça da fase 1.` : '';
        if (instEl) instEl.textContent = `${game.instructions} | CONTROLE: direcional/analógico; A ou ombros executam a ação; START pausa.${resumeHint}`;
        const infoEl = document.getElementById('gameInfoFooter');
        if (infoEl) infoEl.textContent = `[${game.year}] ${game.title} - Plataforma: ${game.platform.toUpperCase()} | Genero: ${game.genre}`;
        const titleEl = document.getElementById('marqueeGameTitle');
        if (titleEl) titleEl.textContent = `SELECIONADO: ${game.title}`;
        const startBtn = document.getElementById('btnCabinetStart');
        if (startBtn) { startBtn.textContent = `START: ${game.title}`; startBtn.disabled = false; }
        this.showAttractScreen(game);
        this.renderGamesList();
    }

    syncTheaterLayout() {
        if (!document.body) return;
        document.body.classList.toggle('console-theater-menu', document.body.classList.contains('console-theater') && this.menuActive);
    }

    openPauseMenu() {
        if (!this.engine.currentGame) return;
        this.engine.paused = true;
        this.pauseMenuOpen = true;
        this.pauseMenuIndex = 0;
        // Evita que um direcional já pressionado ao abrir o menu pule a
        // primeira opção: a navegação só começa em uma nova pressão.
        this.pauseMenuDirectionLocked = true;
        this.menuActive = false;
        this.selectedGame = null;
        this.syncTheaterLayout();
        const menu = document.getElementById('pauseMenu');
        if (menu) menu.hidden = false;
        this.focusPauseMenuSelection();
    }

    closePauseMenu() {
        this.pauseMenuOpen = false;
        this.pauseMenuDirectionLocked = false;
        const menu = document.getElementById('pauseMenu');
        if (menu) menu.hidden = true;
    }

    pauseMenuButtons() {
        return [document.getElementById('btnResumeGame'), document.getElementById('btnChangeGame')].filter(Boolean);
    }

    focusPauseMenuSelection() {
        const buttons = this.pauseMenuButtons();
        if (buttons.length) buttons[this.pauseMenuIndex % buttons.length].focus();
    }

    movePauseMenuSelection(direction) {
        const buttons = this.pauseMenuButtons();
        if (!buttons.length) return;
        this.pauseMenuIndex = (this.pauseMenuIndex + direction + buttons.length) % buttons.length;
        this.focusPauseMenuSelection();
        if (window.retroAudio) window.retroAudio.playNav();
    }

    choosePauseMenuOption(index = this.pauseMenuIndex) {
        if (index === 1) this.changeGameFromPauseMenu();
        else this.resumeFromPauseMenu();
    }

    resumeFromPauseMenu() {
        if (!this.pauseMenuOpen) return;
        this.closePauseMenu();
        this.engine.paused = false;
        this.menuActive = false;
        this.selectedGame = null;
        this.syncTheaterLayout();
        document.getElementById('gameCanvas')?.focus();
    }

    changeGameFromPauseMenu() {
        if (!this.pauseMenuOpen) return;
        this.closePauseMenu();

        // Encerra de fato a sessão atual. Sem parar o loop, o render do jogo
        // pausado sobrescreve a tela inicial logo após ela ser desenhada.
        this.stopCurrentSession();
        this.menuActive = true;
        this.selectedGame = null;
        this.syncTheaterLayout();
        const startBtn = document.getElementById('btnCabinetStart');
        if (startBtn) { startBtn.textContent = 'START: ESCOLHA UM JOGO'; startBtn.disabled = true; }
        const instructions = document.getElementById('gameInstructions');
        if (instructions) instructions.textContent = 'Escolha outro jogo e pressione START para começar.';
        this.showAttractScreen();
        this.renderGamesList();
    }

    returnToCurrentGame() {
        if (!this.engine.currentGame) return;
        this.engine.paused = false;
        this.menuActive = false;
        this.selectedGame = null;
        this.syncTheaterLayout();
        const startBtn = document.getElementById('btnCabinetStart');
        if (startBtn) startBtn.textContent = 'START / PAUSE';
        this.renderGamesList();
    }

    startSelectedGame() {
        const game = this.selectedGame;
        if (!game) return;
        if (this.pauseMenuOpen) this.closePauseMenu();
        if (this.engine.currentGame?.id === game.id && !this.engine.gameOver) {
            this.engine.paused = false;
            this.menuActive = false;
            this.recordRecent(game);
            this.syncTheaterLayout();
            const startBtn = document.getElementById('btnCabinetStart');
            if (startBtn) startBtn.textContent = 'START / PAUSE';
            this.selectedGame = null;
            this.renderGamesList();
            return;
        }
        this.engine.loadGame(game, { resume: true });
        this.recordRecent(game);
        this.activeGameId = game.id;
        this.menuActive = false;
        this.syncTheaterLayout();
        const startBtn = document.getElementById('btnCabinetStart');
        if (startBtn) startBtn.textContent = 'START / PAUSE';
        this.selectedGame = null;
        this.renderGamesList();
    }

    showAttractScreen(game = null) {
        const c = this.engine.ctx;
        c.fillStyle = '#080b12'; c.fillRect(0, 0, this.engine.width, this.engine.height);
        c.fillStyle = '#14243a'; c.fillRect(38, 56, 564, 350);
        c.strokeStyle = '#54d4ba'; c.lineWidth = 3; c.strokeRect(38, 56, 564, 350);
        c.textAlign = 'center'; c.fillStyle = '#f2d16b'; c.font = 'bold 28px Arial';
        c.fillText(game ? 'JOGO SELECIONADO' : 'RETRO MATRIX 339', 320, 145);
        const marquee = document.getElementById('marqueeGameTitle');
        if (marquee) marquee.textContent = game ? `SELECIONADO: ${game.title}` : 'ESCOLHA UM JOGO';
        c.fillStyle = '#f4f5fa'; c.font = 'bold 23px Arial'; c.fillText(game ? game.title : 'ESCOLHA UM JOGO NA BIBLIOTECA', 320, 212);
        c.fillStyle = '#b9c5d8'; c.font = '17px Arial';
        c.fillText(game ? 'Pressione START para iniciar' : 'Selecione um cartucho e pressione START', 320, 278);
        c.fillStyle = '#54d4ba'; c.font = '15px Arial'; c.fillText('D-PAD / SETAS NAVEGAM / A OU CLIQUE SELECIONA', 320, 344);
    }

    // Gerenciador de Gamepad no Menu / Console
    pollGamepad() {
        const poll = () => {
            // O loop de interface nunca pode morrer: qualquer erro de leitura
            // do controle é capturado e o loop continua no quadro seguinte.
            try {
                this.pollGamepadFrame();
            } catch (error) {
                console.warn('Falha ao ler o controle:', error);
            }
            requestAnimationFrame(poll);
        };
        requestAnimationFrame(poll);
    }

    pollGamepadFrame() {
        const pads = typeof navigator.getGamepads === 'function' ? navigator.getGamepads() : [];
        const pad = Array.from(pads || []).find(gamepad => gamepad && gamepad.connected);
        if (pad) {
            // Mesmo critério do motor: botões analógicos valem por `value` também.
            const button = index => {
                const b = pad.buttons[index];
                return !!(b && (b.pressed || b.value > 0.4));
            };
            // Eixos calibrados por eixo: um eixo com valor de repouso próprio
            // (gatilhos analógicos em -1, hat em outro valor) não pode ser
            // confundido com direção. O repouso é aprendido na primeira leitura
            // e zerado assim que o eixo fica realmente centralizado.
            const axes = [];
            for (let i = 0; i < 6; i++) axes.push(Number.isFinite(pad.axes[i]) ? pad.axes[i] : 0);
            if (!this.padAxisRest) this.padAxisRest = axes.slice();
            if (!this.padAxisQuiet) this.padAxisQuiet = [0, 0, 0, 0, 0, 0];
            for (let i = 0; i < 6; i++) {
                this.padAxisQuiet[i] = Math.abs(axes[i]) < 0.04 ? this.padAxisQuiet[i] + 1 : 0;
                if (this.padAxisQuiet[i] > 45) this.padAxisRest[i] = 0;
            }
            const dev = i => axes[i] - (this.padAxisRest[i] || 0);
            // Navegação de menus usa D-Pad + analógico ESQUERDO. O analógico
            // direito fica de fora: em controles DirectInput ele nasce com
            // valor de repouso próprio e travava a seleção do menu de pausa.
            const axisX = dev(0);
            const axisY = dev(1);
            const deadzone = 0.45;
            const directions = {
                left: button(14) || axisX < -deadzone,
                right: button(15) || axisX > deadzone,
                up: button(12) || axisY < -deadzone,
                down: button(13) || axisY > deadzone
            };
            this.pollGamepadUI(pad, button, directions);
        } else {
            if (!this.pauseMenuOpen && !this.menuActive && this.engine.paused && this.engine.currentGame) {
                this.menuActive = true;
                this.selectedGame = this.engine.currentGame;
                this.syncTheaterLayout();
            }
            this.padAxisRest = null;
            this.padAxisQuiet = null;
            this.gamepadUIState = {};
        }
    }

    pollGamepadUI(pad, button, directions) {
        const menuWasActive = this.menuActive;
        const pauseMenuWasOpen = this.pauseMenuOpen;
        if (!this.pauseMenuOpen && !this.menuActive && this.engine.paused && this.engine.currentGame) {
            this.openPauseMenu();
        }
        const justPressed = (key, pressed) => pressed && !this.gamepadUIState[key];

        // START abre o menu de pausa diretamente, sem alternar o estado de
        // pausa em dois loops independentes do controle.
        if (!this.pauseMenuOpen && !this.menuActive && this.engine.currentGame && justPressed('start', button(9))) {
            this.openPauseMenu();
        }

        if (this.pauseMenuOpen) {
            const direction = directions.up || directions.left ? -1 : directions.down || directions.right ? 1 : 0;
            if (pauseMenuWasOpen) {
                // Navegação por borda (edge-trigger): segurar o direcional não
                // alterna várias vezes entre as opções. A primeira navegação
                // espera o direcional ser solto (evita pular opção ao pausar).
                if (direction === 0) this.pauseMenuDirectionLocked = false;
                if (!this.pauseMenuDirectionLocked && direction && direction !== this.gamepadUIState.pauseNav) {
                    this.movePauseMenuSelection(direction);
                }
            }
            if (pauseMenuWasOpen && justPressed('confirm', button(0))) this.choosePauseMenuOption();
            if (pauseMenuWasOpen && (justPressed('back', button(1)) || justPressed('start', button(9)))) this.resumeFromPauseMenu();
            if (pauseMenuWasOpen && justPressed('reset', button(2))) {
                this.closePauseMenu();
                this.engine.restart();
            }
            const theaterPressed = button(3) || button(10);
            if (pauseMenuWasOpen && justPressed('theater', theaterPressed)) this.toggleTheaterMode();
            this.gamepadUIState = {
                confirm: button(0), back: button(1), reset: button(2), theater: theaterPressed,
                previousFilter: button(4), nextFilter: button(5), start: button(9), pauseNav: direction
            };
            return;
        }

        if (!this.menuActive && this.engine.paused) {
            this.menuActive = true;
            this.selectedGame = this.engine.currentGame;
            this.syncTheaterLayout();
            const startBtn = document.getElementById('btnCabinetStart');
            if (startBtn) startBtn.textContent = `START: ${this.engine.currentGame?.title || 'ESCOLHA UM JOGO'}`;
        }
        if (this.menuActive && performance.now() >= this.gamepadMoveAt) {
            const direction = directions.up || directions.left ? -1 : directions.down || directions.right ? 1 : 0;
            if (direction) {
                this.moveControllerSelection(direction);
                this.gamepadMoveAt = performance.now() + 180;
            }
        }

        if (this.menuActive && justPressed('confirm', button(0))) {
            const game = this.visibleGames[this.controllerIndex];
            if (game) this.selectGame(game);
        }
        if (this.menuActive && justPressed('back', button(1))) {
            if (this.engine.currentGame) this.returnToCurrentGame();
        }
        if (this.menuActive && justPressed('previousFilter', button(4))) this.cycleGameFilter(-1);
        if (this.menuActive && justPressed('nextFilter', button(5))) this.cycleGameFilter(1);
        if (menuWasActive && this.menuActive && justPressed('start', button(9))) this.startSelectedGame();
        if (justPressed('reset', button(2))) this.engine.restart();
        const theaterPressed = button(3) || button(10);
        if (justPressed('theater', theaterPressed)) this.toggleTheaterMode();

        this.gamepadUIState = {
            confirm: button(0), back: button(1), reset: button(2), theater: theaterPressed,
            previousFilter: button(4), nextFilter: button(5), start: button(9)
        };
    }

    moveControllerSelection(direction) {
        if (!this.visibleGames.length) return;
        this.controllerIndex = (this.controllerIndex + direction + this.visibleGames.length) % this.visibleGames.length;
        document.querySelectorAll('.game-cartridge').forEach((card, index) => {
            card.classList.toggle('controller-focus', index === this.controllerIndex);
        });
        const selected = this.visibleGames[this.controllerIndex];
        const focusedCard = document.querySelector('.game-cartridge.controller-focus');
        if (focusedCard) focusedCard.scrollIntoView({ block: 'nearest' });
        const title = document.getElementById('controllerSelection');
        if (title) title.textContent = selected ? `CONTROLE: ${selected.title} - A seleciona; START inicia` : 'A selecione um jogo; START inicia';
    }

    cycleGameFilter(direction) {
        const buttons = Array.from(document.querySelectorAll('.filter-btn'));
        if (!buttons.length) return;
        const currentIndex = buttons.findIndex(button => button.dataset.filter === this.currentFilter);
        const nextIndex = (Math.max(0, currentIndex) + direction + buttons.length) % buttons.length;
        buttons.forEach(button => button.classList.toggle('active', button === buttons[nextIndex]));
        this.currentFilter = buttons[nextIndex].dataset.filter;
        this.renderGamesList();
        if (window.retroAudio) window.retroAudio.playNav();
    }

    toggleTheaterMode() {
        if (document.fullscreenElement) {
            document.exitFullscreen().catch(() => {});
            document.body.classList.remove('console-theater', 'console-theater-menu');
            return;
        }
        const entering = !document.body.classList.contains('console-theater');
        document.body.classList.toggle('console-theater', entering);
        this.syncTheaterLayout();
        if (entering && document.documentElement?.requestFullscreen) {
            document.documentElement.requestFullscreen().catch(() => {});
        }
    }
}

// Inicializa a aplicação ao carregar a página
window.addEventListener('DOMContentLoaded', () => {
    window.retroApp = new RetroConsoleApp();

    // Clicar no canvas ou em qualquer lugar do jogo garante foco para os controles
    const canvas = document.getElementById('gameCanvas');
    if (canvas) {
        canvas.addEventListener('click', () => {
            const searchInput = document.getElementById('gameSearch');
            if (searchInput) searchInput.blur();
            window.focus();
        });
    }
});
