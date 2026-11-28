/* ==========================================================================
   RETRO GAME MAKER STUDIO
   Permite ao usuário criar e personalizar seus próprios jogos estilo Pac-Man,
   Space Invaders, Breakout, Snake e Atari, salvando-os diretamente na biblioteca do console!
   ========================================================================== */

class RetroGameMaker {
    constructor() {
        this.modal = document.getElementById('makerModal');
        this.templateSelect = document.getElementById('makerTemplate');
        this.nameInput = document.getElementById('makerTitle');
        this.paletteSelect = document.getElementById('makerPalette');
        this.speedSelect = document.getElementById('makerSpeed');
        this.livesSelect = document.getElementById('makerLives');
        this.gridCanvas = document.getElementById('makerGridCanvas');
        this.gridCtx = this.gridCanvas ? this.gridCanvas.getContext('2d') : null;

        this.gridCols = 16;
        this.gridRows = 12;
        this.cellSize = 20;
        this.currentTool = 'wall'; // wall, dot, empty, enemy
        this.gridData = [];

        this.initGrid();
        this.bindEvents();
        this.syncGridEditor();
    }

    initGrid() {
        this.gridData = [];
        for (let r = 0; r < this.gridRows; r++) {
            this.gridData[r] = [];
            for (let c = 0; c < this.gridCols; c++) {
                // Bordas como paredes por padrão
                if (r === 0 || r === this.gridRows - 1 || c === 0 || c === this.gridCols - 1) {
                    this.gridData[r][c] = 1; // parede
                } else {
                    this.gridData[r][c] = (r % 2 === 0 && c % 2 === 0) ? 2 : 0; // pastilhas/itens
                }
            }
        }
        this.renderGrid();
    }

    bindEvents() {
        if (this.templateSelect) this.templateSelect.addEventListener('change', () => this.syncGridEditor());
        if (!this.gridCanvas) return;

        let isDrawing = false;
        const paint = (e) => {
            const rect = this.gridCanvas.getBoundingClientRect();
            const x = Math.floor((e.clientX - rect.left) / this.cellSize);
            const y = Math.floor((e.clientY - rect.top) / this.cellSize);
            if (x >= 0 && x < this.gridCols && y >= 0 && y < this.gridRows) {
                const val = this.currentTool === 'wall' ? 1 : this.currentTool === 'dot' ? 2 : this.currentTool === 'enemy' ? 3 : 0;
                this.gridData[y][x] = val;
                this.renderGrid();
            }
        };

        this.gridCanvas.addEventListener('pointerdown', (e) => {
            isDrawing = true;
            this.gridCanvas.setPointerCapture(e.pointerId);
            paint(e);
        });

        window.addEventListener('pointerup', () => isDrawing = false);
        window.addEventListener('pointercancel', () => isDrawing = false);

        this.gridCanvas.addEventListener('pointermove', (e) => {
            if (isDrawing) paint(e);
        });

        // Troca de ferramentas
        document.querySelectorAll('.tool-btn').forEach(btn => {
            btn.addEventListener('click', () => {
                document.querySelectorAll('.tool-btn').forEach(b => b.classList.remove('active'));
                btn.classList.add('active');
                this.currentTool = btn.dataset.tool;
            });
        });
    }

    syncGridEditor() {
        const pacmanTemplate = !this.templateSelect || this.templateSelect.value === 'pacman';
        const container = document.getElementById('makerGridEditor');
        const help = document.getElementById('makerGridHelp');
        if (container) {
            container.classList.toggle('grid-editor-disabled', !pacmanTemplate);
            container.setAttribute('aria-disabled', String(!pacmanTemplate));
        }
        if (help) help.textContent = pacmanTemplate
            ? 'A grade personalizada será usada pelo template Pac-Man.'
            : 'Este template não usa a grade desenhada. Selecione Pac-Man para editar um labirinto personalizado.';
        if (this.gridCanvas) this.gridCanvas.style.pointerEvents = pacmanTemplate ? '' : 'none';
        document.querySelectorAll('.tool-btn').forEach(button => { button.disabled = !pacmanTemplate; });
    }

    renderGrid() {
        if (!this.gridCtx) return;
        this.gridCtx.fillStyle = '#0a0815';
        this.gridCtx.fillRect(0, 0, this.gridCanvas.width, this.gridCanvas.height);

        for (let r = 0; r < this.gridRows; r++) {
            for (let c = 0; c < this.gridCols; c++) {
                const val = this.gridData[r][c];
                const x = c * this.cellSize;
                const y = r * this.cellSize;

                // Grade suave
                this.gridCtx.strokeStyle = '#231c38';
                this.gridCtx.strokeRect(x, y, this.cellSize, this.cellSize);

                if (val === 1) { // Parede
                    this.gridCtx.fillStyle = '#0055ff';
                    this.gridCtx.fillRect(x + 1, y + 1, this.cellSize - 2, this.cellSize - 2);
                } else if (val === 2) { // Ponto/Moeda
                    this.gridCtx.fillStyle = '#ffee00';
                    this.gridCtx.beginPath();
                    this.gridCtx.arc(x + this.cellSize / 2, y + this.cellSize / 2, 3, 0, Math.PI * 2);
                    this.gridCtx.fill();
                } else if (val === 3) { // Inimigo
                    this.gridCtx.fillStyle = '#ff0055';
                    this.gridCtx.fillRect(x + 3, y + 3, this.cellSize - 6, this.cellSize - 6);
                }
            }
        }
    }

    open() {
        this.modal.classList.add('open');
        this.renderGrid();
        if (window.retroAudio) window.retroAudio.playCoin();
    }

    close() {
        this.modal.classList.remove('open');
    }

    saveAndPlay() {
        const title = this.nameInput.value.trim() || "Meu Jogo Personalizado";
        const template = this.templateSelect.value;
        const palette = this.paletteSelect.value;
        const lives = parseInt(this.livesSelect.value, 10);

        const newGame = {
            id: `custom_${Date.now()}`,
            title: title,
            year: 2026,
            platform: "custom",
            genre: "Criação Própria",
            engineType: template,
            badge: "Criado",
            description: `Jogo criado no Retro Maker Studio! Estilo ${template.toUpperCase()}, paleta ${palette} e ${lives} vidas.`,
            instructions: "Use os controles padrão retrô e teste suas regras e mecânicas personalizadas!",
            color: palette === 'atari' ? '#c89632' : palette === 'cga' ? '#00e5ff' : '#ff0077',
            customConfig: {
                grid: template === 'pacman' ? this.gridData : null,
                lives: lives,
                palette: palette,
                speed: this.speedSelect.value
            }
        };

        // Salvar no LocalStorage
        let savedCustom = [];
        try {
            const stored = JSON.parse(localStorage.getItem('retro_custom_games') || '[]');
            if (Array.isArray(stored)) savedCustom = stored;
        } catch (error) {
            console.warn('Dados do Retro Maker inválidos; será criado um novo catálogo personalizado.', error);
        }
        savedCustom.unshift(newGame);
        try {
            localStorage.setItem('retro_custom_games', JSON.stringify(savedCustom));
        } catch (error) {
            console.warn('Não foi possível persistir o jogo personalizado neste navegador.', error);
        }

        // Adicionar ao catálogo ativo
        window.RETRO_GAMES_DATABASE.unshift(newGame);

        // Atualizar lista de jogos no console
        if (window.retroApp) {
            window.retroApp.renderGamesList();
            window.retroApp.selectGame(newGame);
        }

        this.close();
        if (window.retroAudio) window.retroAudio.playPowerup();
    }
}

window.RetroGameMaker = RetroGameMaker;
