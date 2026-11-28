/* Mini games de logica, tabuleiro e aventura usados pelo catálogo. */
class RetroPuzzleGames {
    constructor(engine) {
        this.e = engine;
        this.ctx = engine.ctx;
        this.type = '';
        this.s = {};
    }

    init(type) {
        this.type = type;
        const initializers = {
            sokoban: () => this.initSokoban(),
            minesweeper: () => this.initMinesweeper(),
            mastermind: () => this.initMastermind(),
            '2048': () => this.init2048(),
            lightsout: () => this.initLightsOut(),
            simon: () => this.initSimon(),
            othello: () => this.initOthello(),
            pipe: () => this.initPipe(),
            fishing: () => this.initFishing(),
            textadventure: () => this.initTextAdventure()
        };
        initializers[type]();
    }

    update(dt) {
        const updates = {
            sokoban: () => this.updateSokoban(),
            minesweeper: () => this.updateMinesweeper(),
            mastermind: () => this.updateMastermind(),
            '2048': () => this.update2048(),
            lightsout: () => this.updateLightsOut(),
            simon: () => this.updateSimon(dt),
            othello: () => this.updateOthello(),
            pipe: () => this.updatePipe(),
            fishing: () => this.updateFishing(dt),
            textadventure: () => this.updateTextAdventure()
        };
        updates[this.type]();
    }

    render() {
        this.ctx.fillStyle = '#090d18';
        this.ctx.fillRect(0, 0, this.e.width, this.e.height);
        const renders = {
            sokoban: () => this.renderSokoban(),
            minesweeper: () => this.renderMinesweeper(),
            mastermind: () => this.renderMastermind(),
            '2048': () => this.render2048(),
            lightsout: () => this.renderLightsOut(),
            simon: () => this.renderSimon(),
            othello: () => this.renderOthello(),
            pipe: () => this.renderPipe(),
            fishing: () => this.renderFishing(),
            textadventure: () => this.renderTextAdventure()
        };
        renders[this.type]();
    }

    pressed(code) { return this.e.justPressed(code); }
    down(code) { return this.e.isPressed(code); }
    text(value, x, y, size = 20, color = '#f4f4f4', align = 'left') {
        this.ctx.fillStyle = color;
        this.ctx.font = `${size}px Arial, sans-serif`;
        this.ctx.textAlign = align;
        this.ctx.fillText(String(value), x, y);
    }
    panel(title, hint) {
        this.text(title, 320, 30, 24, '#ffe85c', 'center');
        this.text(`FASE ${this.e.level}`, 20, 30, 17, '#52e5d2');
        this.text(hint, 320, 465, 15, '#d8ddec', 'center');
    }
    winPhase(points = 1000) {
        this.e.addScore(points);
        this.e.advanceLevel();
        this.init(this.type);
    }
    loseRound() {
        this.e.loseLife();
        if (!this.e.gameOver) this.init(this.type);
    }
    moveCursor(s, rows, cols) {
        if (this.pressed('ArrowUp') || this.pressed('KeyW')) s.row = (s.row + rows - 1) % rows;
        if (this.pressed('ArrowDown') || this.pressed('KeyS')) s.row = (s.row + 1) % rows;
        if (this.pressed('ArrowLeft') || this.pressed('KeyA')) s.col = (s.col + cols - 1) % cols;
        if (this.pressed('ArrowRight') || this.pressed('KeyD')) s.col = (s.col + 1) % cols;
    }
    wrap(value, maxChars) {
        const words = String(value).split(/\s+/);
        const lines = [];
        let line = '';
        for (const word of words) {
            if ((line + ' ' + word).trim().length > maxChars && line) {
                lines.push(line);
                line = word;
            } else {
                line = (line + ' ' + word).trim();
            }
        }
        if (line) lines.push(line);
        return lines;
    }

    /* SOKOBAN ------------------------------------------------------------ */
    sokobanLevels() {
        return [
            [
                '#########',
                '#       #',
                '#  . $  #',
                '#  @    #',
                '#       #',
                '#       #',
                '#       #',
                '#       #',
                '#########'
            ],
            [
                '#########',
                '#   #   #',
                '# $   . #',
                '#   #   #',
                '# . $   #',
                '#   @   #',
                '#       #',
                '#       #',
                '#########'
            ],
            [
                '#########',
                '# .   . #',
                '# $ # $ #',
                '#   #   #',
                '#   @   #',
                '#  ###  #',
                '#       #',
                '#       #',
                '#########'
            ]
        ];
    }
    initSokoban() {
        const layout = this.sokobanLevels()[(this.e.level - 1) % 3];
        const grid = [];
        let player = { r: 1, c: 1 };
        let boxes = 0;
        for (let r = 0; r < layout.length; r++) {
            grid[r] = [];
            for (let c = 0; c < layout[r].length; c++) {
                const ch = layout[r][c];
                grid[r][c] = { wall: ch === '#', target: ch === '.', box: ch === '$' || ch === '*', crate: false };
                if (ch === '@' || ch === '+') player = { r, c };
                if (ch === '$' || ch === '*') boxes++;
                if (ch === '*') grid[r][c].target = true;
            }
        }
        this.s = { grid, player, boxes, moves: 0 };
    }
    sokobanDone() {
        return this.s.grid.every(row => row.every(cell => !cell.box || cell.target));
    }
    updateSokoban() {
        const s = this.s;
        let dr = 0, dc = 0;
        if (this.pressed('ArrowUp') || this.pressed('KeyW')) dr = -1;
        else if (this.pressed('ArrowDown') || this.pressed('KeyS')) dr = 1;
        else if (this.pressed('ArrowLeft') || this.pressed('KeyA')) dc = -1;
        else if (this.pressed('ArrowRight') || this.pressed('KeyD')) dc = 1;
        if (!dr && !dc) return;

        const nr = s.player.r + dr;
        const nc = s.player.c + dc;
        const next = s.grid[nr]?.[nc];
        if (!next || next.wall) return;

        if (next.box) {
            const br = nr + dr;
            const bc = nc + dc;
            const beyond = s.grid[br]?.[bc];
            if (!beyond || beyond.wall || beyond.box) return;
            next.box = false;
            beyond.box = true;
            s.moves++;
            if (window.retroAudio) window.retroAudio.playHit(320);
        }

        s.player = { r: nr, c: nc };
        if (this.sokobanDone()) {
            this.e.addScore(Math.max(100, 900 - s.moves * 10));
            this.e.advanceLevel();
            this.initSokoban();
        }
    }
    renderSokoban() {
        const s = this.s;
        const size = 44, x0 = 132, y0 = 62;
        this.panel('SOKOBAN', 'Setas movem • empurre as caixas até os alvos • R reinicia');
        for (let r = 0; r < s.grid.length; r++) {
            for (let c = 0; c < s.grid[r].length; c++) {
                const cell = s.grid[r][c];
                const x = x0 + c * size;
                const y = y0 + r * size;
                this.ctx.fillStyle = cell.wall ? '#43536a' : '#162238';
                this.ctx.fillRect(x, y, size - 2, size - 2);
                if (cell.target) {
                    this.ctx.fillStyle = '#3fd9c4';
                    this.ctx.beginPath();
                    this.ctx.arc(x + size / 2, y + size / 2, 7, 0, Math.PI * 2);
                    this.ctx.fill();
                }
                if (cell.box) {
                    this.ctx.fillStyle = cell.target ? '#ffd24d' : '#c07b3d';
                    this.ctx.fillRect(x + 7, y + 7, size - 16, size - 16);
                    this.ctx.strokeStyle = '#2a1a0f';
                    this.ctx.strokeRect(x + 7, y + 7, size - 16, size - 16);
                }
            }
        }
        const px = x0 + s.player.c * size;
        const py = y0 + s.player.r * size;
        this.ctx.fillStyle = '#59f08a';
        this.ctx.beginPath();
        this.ctx.arc(px + size / 2, py + size / 2, 14, 0, Math.PI * 2);
        this.ctx.fill();
        this.text(`MOVIMENTOS ${s.moves}`, 320, 445, 16, '#ffe85c', 'center');
    }

    /* MINESWEEPER -------------------------------------------------------- */
    initMinesweeper() {
        const cols = 9, rows = 9;
        const mineCount = Math.min(cols * rows - 10, 9 + (this.e.level - 1) * 2);
        const mines = new Set();
        while (mines.size < mineCount) mines.add(Math.floor(Math.random() * cols * rows));
        this.s = { cols, rows, mines, revealed: new Set(), flags: new Set(), row: 4, col: 4, mineCount, first: true };
    }
    mineNeighbors(index) {
        const s = this.s;
        const r = Math.floor(index / s.cols);
        const c = index % s.cols;
        const result = [];
        for (let dr = -1; dr <= 1; dr++) {
            for (let dc = -1; dc <= 1; dc++) {
                if (!dr && !dc) continue;
                const rr = r + dr, cc = c + dc;
                if (rr >= 0 && rr < s.rows && cc >= 0 && cc < s.cols) result.push(rr * s.cols + cc);
            }
        }
        return result;
    }
    revealMineCell(index) {
        const s = this.s;
        const stack = [index];
        while (stack.length) {
            const current = stack.pop();
            if (s.revealed.has(current) || s.flags.has(current)) continue;
            s.revealed.add(current);
            if (this.mineNeighbors(current).some(n => s.mines.has(n))) continue;
            for (const n of this.mineNeighbors(current)) {
                if (!s.revealed.has(n) && !s.mines.has(n)) stack.push(n);
            }
        }
    }
    updateMinesweeper() {
        const s = this.s;
        this.moveCursor(s, s.rows, s.cols);
        const index = s.row * s.cols + s.col;
        if (this.pressed('KeyF')) {
            if (s.flags.has(index)) s.flags.delete(index);
            else if (!s.revealed.has(index)) s.flags.add(index);
            return;
        }
        if (!this.pressed('Space') || s.revealed.has(index) || s.flags.has(index)) return;

        if (s.first && s.mines.has(index)) {
            s.mines.delete(index);
            let replacement;
            do { replacement = Math.floor(Math.random() * s.cols * s.rows); }
            while (replacement === index || s.mines.has(replacement));
            s.mines.add(replacement);
        }
        s.first = false;

        if (s.mines.has(index)) {
            s.revealed = new Set(Array.from({ length: s.cols * s.rows }, (_, i) => i));
            this.loseRound();
            return;
        }

        this.revealMineCell(index);
        if (s.revealed.size >= s.cols * s.rows - s.mineCount) {
            this.winPhase(600);
        }
    }
    renderMinesweeper() {
        const s = this.s;
        const size = 40, x0 = 140, y0 = 65;
        this.panel('CAMPO MINADO', 'Setas movem • A revela • F marca bandeira');
        for (let r = 0; r < s.rows; r++) {
            for (let c = 0; c < s.cols; c++) {
                const index = r * s.cols + c;
                const x = x0 + c * size, y = y0 + r * size;
                const revealed = s.revealed.has(index);
                this.ctx.fillStyle = revealed ? '#29364c' : '#596b86';
                this.ctx.fillRect(x, y, size - 2, size - 2);
                if (s.row === r && s.col === c) {
                    this.ctx.strokeStyle = '#ffe85c';
                    this.ctx.lineWidth = 3;
                    this.ctx.strokeRect(x + 1, y + 1, size - 4, size - 4);
                }
                if (s.flags.has(index)) this.text('F', x + size / 2, y + size / 2 + 7, 20, '#ff6b7d', 'center');
                else if (revealed) {
                    const count = this.mineNeighbors(index).filter(n => s.mines.has(n)).length;
                    if (count) this.text(count, x + size / 2, y + size / 2 + 7, 20, ['#52e5d2', '#8bd450', '#ffd24d', '#ff9f43', '#ff6b7d'][Math.min(4, count - 1)], 'center');
                }
            }
        }
    }

    /* MASTERMIND --------------------------------------------------------- */
    mastermindColors() { return ['#ff4d6d', '#ffd24d', '#52e5d2', '#5b8cff', '#b678ff', '#f4f4f4']; }
    initMastermind() {
        const secret = Array.from({ length: 4 }, () => Math.floor(Math.random() * 6));
        this.s = { secret, guess: [0, 0, 0, 0], cursor: 0, attempts: 0, history: [], max: 10 };
    }
    updateMastermind() {
        const s = this.s;
        if (this.pressed('ArrowLeft') || this.pressed('KeyA')) s.cursor = (s.cursor + 3) % 4;
        if (this.pressed('ArrowRight') || this.pressed('KeyD')) s.cursor = (s.cursor + 1) % 4;
        if (this.pressed('ArrowUp') || this.pressed('KeyW')) s.guess[s.cursor] = (s.guess[s.cursor] + 1) % 6;
        if (this.pressed('ArrowDown') || this.pressed('KeyS')) s.guess[s.cursor] = (s.guess[s.cursor] + 5) % 6;
        if (!this.pressed('Space')) return;

        const secretCounts = {};
        const guessCounts = {};
        let exact = 0;
        for (let i = 0; i < 4; i++) {
            if (s.guess[i] === s.secret[i]) exact++;
            else {
                secretCounts[s.secret[i]] = (secretCounts[s.secret[i]] || 0) + 1;
                guessCounts[s.guess[i]] = (guessCounts[s.guess[i]] || 0) + 1;
            }
        }
        let partial = 0;
        for (const key of Object.keys(guessCounts)) {
            partial += Math.min(guessCounts[key], secretCounts[key] || 0);
        }
        s.attempts++;
        s.history.push({ guess: [...s.guess], exact, partial });
        this.e.addScore(exact * 25 + partial * 5);
        if (exact === 4) {
            this.winPhase(700);
            return;
        }
        if (s.attempts >= s.max) {
            this.loseRound();
            return;
        }
        s.guess = [0, 0, 0, 0];
        s.cursor = 0;
    }
    renderMastermind() {
        const s = this.s;
        const colors = this.mastermindColors();
        this.panel('MASTERMIND', 'Setas escolhem a cor • A envia o código');
        for (let i = 0; i < 4; i++) {
            this.ctx.fillStyle = colors[s.guess[i]];
            this.ctx.beginPath();
            this.ctx.arc(215 + i * 70, 395, 24, 0, Math.PI * 2);
            this.ctx.fill();
            if (s.cursor === i) {
                this.ctx.strokeStyle = '#ffe85c';
                this.ctx.lineWidth = 4;
                this.ctx.stroke();
            }
        }
        s.history.slice(-7).forEach((entry, row) => {
            entry.guess.forEach((color, i) => {
                this.ctx.fillStyle = colors[color];
                this.ctx.beginPath();
                this.ctx.arc(185 + i * 38, 95 + row * 40, 11, 0, Math.PI * 2);
                this.ctx.fill();
            });
            this.text(`● ${entry.exact}  ○ ${entry.partial}`, 385, 102 + row * 40, 17, '#d8ddec');
        });
        this.text(`TENTATIVA ${Math.min(s.max, s.attempts + 1)} / ${s.max}`, 320, 445, 16, '#ffe85c', 'center');
    }

    /* 2048 --------------------------------------------------------------- */
    init2048() {
        this.s = { grid: Array.from({ length: 4 }, () => Array(4).fill(0)), score: 0, won: false };
        this.spawn2048();
        this.spawn2048();
    }
    spawn2048() {
        const empty = [];
        for (let r = 0; r < 4; r++) for (let c = 0; c < 4; c++) if (!this.s.grid[r][c]) empty.push({ r, c });
        if (!empty.length) return false;
        const cell = empty[Math.floor(Math.random() * empty.length)];
        this.s.grid[cell.r][cell.c] = Math.random() < 0.9 ? 2 : 4;
        return true;
    }
    slide2048(line) {
        const values = line.filter(Boolean);
        let gained = 0;
        for (let i = 0; i < values.length - 1; i++) {
            if (values[i] === values[i + 1]) {
                values[i] *= 2;
                gained += values[i];
                values.splice(i + 1, 1);
            }
        }
        while (values.length < 4) values.push(0);
        return { values, gained };
    }
    move2048(direction) {
        const s = this.s;
        const before = JSON.stringify(s.grid);
        if (direction === 'left' || direction === 'right') {
            for (let r = 0; r < 4; r++) {
                const line = direction === 'left' ? s.grid[r] : [...s.grid[r]].reverse();
                const result = this.slide2048(line);
                s.score += result.gained;
                s.grid[r] = direction === 'left' ? result.values : result.values.reverse();
            }
        } else {
            for (let c = 0; c < 4; c++) {
                const column = [s.grid[0][c], s.grid[1][c], s.grid[2][c], s.grid[3][c]];
                const line = direction === 'up' ? column : column.reverse();
                const result = this.slide2048(line);
                s.score += result.gained;
                const values = direction === 'up' ? result.values : result.values.reverse();
                for (let r = 0; r < 4; r++) s.grid[r][c] = values[r];
            }
        }
        if (JSON.stringify(s.grid) === before) return false;
        this.e.addScore(s.score);
        s.score = 0;
        return true;
    }
    has2048Move() {
        const g = this.s.grid;
        for (let r = 0; r < 4; r++) for (let c = 0; c < 4; c++) {
            if (!g[r][c]) return true;
            if (c < 3 && g[r][c] === g[r][c + 1]) return true;
            if (r < 3 && g[r][c] === g[r + 1][c]) return true;
        }
        return false;
    }
    update2048() {
        let moved = false;
        if (this.pressed('ArrowLeft') || this.pressed('KeyA')) moved = this.move2048('left');
        else if (this.pressed('ArrowRight') || this.pressed('KeyD')) moved = this.move2048('right');
        else if (this.pressed('ArrowUp') || this.pressed('KeyW')) moved = this.move2048('up');
        else if (this.pressed('ArrowDown') || this.pressed('KeyS')) moved = this.move2048('down');
        if (!moved) return;
        this.spawn2048();
        if (!this.s.won && this.s.grid.some(row => row.some(v => v >= 2048))) {
            this.s.won = true;
            this.winPhase(1200);
            return;
        }
        if (!this.has2048Move()) this.loseRound();
    }
    render2048() {
        const s = this.s;
        const size = 88, gap = 12, x0 = 154, y0 = 80;
        const colors = { 2:'#3e5069',4:'#4d6484',8:'#ff9f43',16:'#ff7a3d',32:'#ff5c5c',64:'#ff3f7f',128:'#d85cff',256:'#9b6bff',512:'#5b8cff',1024:'#52b5e5',2048:'#52e5d2' };
        this.panel('2048', 'Setas deslizam os números • junte peças iguais');
        this.ctx.fillStyle = '#12203a';
        this.ctx.fillRect(x0 - gap, y0 - gap, 4 * size + 3 * gap, 4 * size + 3 * gap);
        for (let r = 0; r < 4; r++) for (let c = 0; c < 4; c++) {
            const x = x0 + c * (size + gap), y = y0 + r * (size + gap);
            this.ctx.fillStyle = '#22324e';
            this.ctx.fillRect(x, y, size, size);
            const value = s.grid[r][c];
            if (value) {
                this.ctx.fillStyle = colors[value] || '#f4f4f4';
                this.ctx.fillRect(x + 4, y + 4, size - 8, size - 8);
                this.text(value, x + size / 2, y + size / 2 + 12, value >= 1024 ? 24 : 31, value >= 8 ? '#fff' : '#f4f4f4', 'center');
            }
        }
        this.text(`PONTOS ${this.e.score}`, 320, 445, 17, '#ffe85c', 'center');
    }

    /* LIGHTS OUT --------------------------------------------------------- */
    initLightsOut() {
        const grid = Array.from({ length: 5 }, () => Array(5).fill(false));
        const scrambles = 8 + Math.min(16, this.e.level * 2);
        for (let i = 0; i < scrambles; i++) {
            this.toggleLight(grid, Math.floor(Math.random() * 5), Math.floor(Math.random() * 5));
        }
        this.s = { grid, row: 2, col: 2 };
    }
    toggleLight(grid, r, c) {
        for (const [dr, dc] of [[0, 0], [1, 0], [-1, 0], [0, 1], [0, -1]]) {
            const rr = r + dr, cc = c + dc;
            if (rr >= 0 && rr < 5 && cc >= 0 && cc < 5) grid[rr][cc] = !grid[rr][cc];
        }
    }
    updateLightsOut() {
        const s = this.s;
        this.moveCursor(s, 5, 5);
        if (!this.pressed('Space')) return;
        this.toggleLight(s.grid, s.row, s.col);
        this.e.addScore(2);
        if (s.grid.every(row => row.every(value => !value))) {
            this.winPhase(600);
        }
    }
    renderLightsOut() {
        const s = this.s;
        const size = 64, x0 = 160, y0 = 70;
        this.panel('LIGHTS OUT', 'Setas movem • A inverte a luz e as vizinhas • apague todas');
        for (let r = 0; r < 5; r++) for (let c = 0; c < 5; c++) {
            const x = x0 + c * (size + 6), y = y0 + r * (size + 6);
            this.ctx.fillStyle = s.grid[r][c] ? '#ffe85c' : '#26364d';
            this.ctx.fillRect(x, y, size, size);
            this.ctx.strokeStyle = s.row === r && s.col === c ? '#52e5d2' : '#4b5d79';
            this.ctx.lineWidth = s.row === r && s.col === c ? 4 : 2;
            this.ctx.strokeRect(x + 2, y + 2, size - 4, size - 4);
        }
    }

    /* SIMON -------------------------------------------------------------- */
    initSimon() {
        this.s = {
            sequence: Array.from({ length: 3 }, () => Math.floor(Math.random() * 4)),
            phase: 'show', showIndex: 0, showTimer: 0.6, lit: -1,
            inputIndex: 0, round: 1
        };
    }
    updateSimon(dt) {
        const s = this.s;
        if (s.phase === 'show') {
            s.showTimer -= dt;
            if (s.showTimer <= 0) {
                if (s.lit >= 0) {
                    s.lit = -1;
                    s.showTimer = 0.22;
                } else if (s.showIndex < s.sequence.length) {
                    s.lit = s.sequence[s.showIndex++];
                    s.showTimer = 0.5;
                    if (window.retroAudio) window.retroAudio.playHit(330 + s.lit * 90);
                } else {
                    s.phase = 'input';
                    s.inputIndex = 0;
                    s.showTimer = 0;
                }
            }
            return;
        }

        let input = -1;
        if (this.pressed('ArrowUp') || this.pressed('KeyW')) input = 0;
        else if (this.pressed('ArrowRight') || this.pressed('KeyD')) input = 1;
        else if (this.pressed('ArrowDown') || this.pressed('KeyS')) input = 2;
        else if (this.pressed('ArrowLeft') || this.pressed('KeyA')) input = 3;
        if (input < 0) return;

        if (input !== s.sequence[s.inputIndex]) {
            this.loseRound();
            return;
        }
        s.inputIndex++;
        if (window.retroAudio) window.retroAudio.playHit(330 + input * 90);
        if (s.inputIndex >= s.sequence.length) {
            this.e.addScore(200 + s.round * 50);
            s.round++;
            s.sequence.push(Math.floor(Math.random() * 4));
            s.phase = 'show';
            s.showIndex = 0;
            s.showTimer = 0.8;
            s.lit = -1;
            s.inputIndex = 0;
        }
    }
    renderSimon() {
        const s = this.s;
        const colors = ['#ff4d6d', '#ffd24d', '#52e5d2', '#5b8cff'];
        this.panel('SIMON', 'Setas repetem a sequência de cores');
        const positions = [[230, 135], [410, 135], [410, 315], [230, 315]];
        positions.forEach(([x, y], index) => {
            this.ctx.fillStyle = s.lit === index ? '#ffffff' : colors[index];
            this.ctx.globalAlpha = s.lit === index ? 1 : 0.72;
            this.ctx.beginPath();
            this.ctx.arc(x, y, 62, 0, Math.PI * 2);
            this.ctx.fill();
            this.ctx.globalAlpha = 1;
        });
        this.text(s.phase === 'show' ? 'OBSERVE' : 'REPITA', 320, 395, 22, '#ffe85c', 'center');
        this.text(`SEQUÊNCIA ${s.round}`, 320, 430, 17, '#d8ddec', 'center');
    }

    /* OTHELLO ------------------------------------------------------------ */
    initOthello() {
        const board = Array.from({ length: 8 }, () => Array(8).fill(''));
        board[3][3] = 'W'; board[3][4] = 'B';
        board[4][3] = 'B'; board[4][4] = 'W';
        this.s = { board, row: 2, col: 3, turn: 'B', message: 'Sua vez: coloque uma peça' };
    }
    othelloFlips(board, r, c, color) {
        if (board[r][c]) return [];
        const enemy = color === 'B' ? 'W' : 'B';
        const flips = [];
        for (const [dr, dc] of [[-1,-1],[-1,0],[-1,1],[0,-1],[0,1],[1,-1],[1,0],[1,1]]) {
            const line = [];
            let rr = r + dr, cc = c + dc;
            while (rr >= 0 && rr < 8 && cc >= 0 && cc < 8 && board[rr][cc] === enemy) {
                line.push([rr, cc]);
                rr += dr; cc += dc;
            }
            if (line.length && rr >= 0 && rr < 8 && cc >= 0 && cc < 8 && board[rr][cc] === color) flips.push(...line);
        }
        return flips;
    }
    othelloMoves(board, color) {
        const moves = [];
        for (let r = 0; r < 8; r++) for (let c = 0; c < 8; c++) {
            const flips = this.othelloFlips(board, r, c, color);
            if (flips.length) moves.push({ r, c, flips });
        }
        return moves;
    }
    playOthello(move, color) {
        const board = this.s.board;
        board[move.r][move.c] = color;
        for (const [r, c] of move.flips) board[r][c] = color;
        if (window.retroAudio) window.retroAudio.playHit(color === 'B' ? 640 : 420);
    }
    finishOthello() {
        const board = this.s.board;
        let black = 0, white = 0;
        for (const row of board) for (const cell of row) {
            if (cell === 'B') black++;
            if (cell === 'W') white++;
        }
        if (black > white) this.winPhase(900);
        else this.loseRound();
    }
    updateOthello() {
        const s = this.s;
        this.moveCursor(s, 8, 8);
        if (!this.pressed('Space')) return;
        const playerMoves = this.othelloMoves(s.board, 'B');
        if (!playerMoves.length) {
            const cpuMoves = this.othelloMoves(s.board, 'W');
            if (cpuMoves.length) {
                this.playOthello(cpuMoves[Math.floor(Math.random() * cpuMoves.length)], 'W');
                s.message = 'Sem jogadas para voce: o computador jogou';
                if (!this.othelloMoves(s.board, 'B').length && !this.othelloMoves(s.board, 'W').length) this.finishOthello();
                return;
            }
            this.finishOthello();
            return;
        }
        const move = playerMoves.find(m => m.r === s.row && m.c === s.col);
        if (!move) {
            s.message = 'Jogada inválida';
            return;
        }
        this.playOthello(move, 'B');
        const cpuMoves = this.othelloMoves(s.board, 'W');
        const nextPlayerMoves = this.othelloMoves(s.board, 'B');
        if (!cpuMoves.length && !nextPlayerMoves.length) {
            this.finishOthello();
            return;
        }
        if (cpuMoves.length) this.playOthello(cpuMoves[Math.floor(Math.random() * cpuMoves.length)], 'W');
        if (!this.othelloMoves(s.board, 'B').length && !this.othelloMoves(s.board, 'W').length) this.finishOthello();
        else if (!this.othelloMoves(s.board, 'B').length) s.message = 'Sem jogadas: pressione A para o computador jogar';
        else s.message = 'Sua vez';
    }
    renderOthello() {
        const s = this.s;
        const size = 44, x0 = 144, y0 = 58;
        this.panel('OTHELLO / REVERSI', 'Setas escolhem • A coloca a peça e vira as inimigas');
        for (let r = 0; r < 8; r++) for (let c = 0; c < 8; c++) {
            const x = x0 + c * size, y = y0 + r * size;
            this.ctx.fillStyle = (r + c) % 2 ? '#4c7a58' : '#d7d2b4';
            this.ctx.fillRect(x, y, size, size);
            if (s.row === r && s.col === c) {
                this.ctx.strokeStyle = '#ffe85c';
                this.ctx.lineWidth = 3;
                this.ctx.strokeRect(x + 2, y + 2, size - 4, size - 4);
            }
            if (s.board[r][c]) {
                this.ctx.fillStyle = s.board[r][c] === 'B' ? '#172033' : '#f4f4f4';
                this.ctx.beginPath();
                this.ctx.arc(x + size / 2, y + size / 2, 16, 0, Math.PI * 2);
                this.ctx.fill();
            }
        }
        this.text(s.message, 320, 440, 16, '#ffe85c', 'center');
    }

    /* PIPE DREAM --------------------------------------------------------- */
    initPipe() {
        const path = [[0,3],[1,3],[2,3],[3,3],[3,2],[3,1],[3,0]];
        const pathSet = new Set(path.map(([r,c]) => `${r},${c}`));
        const grid = Array.from({ length: 7 }, () => Array(7).fill(0));
        const fixed = new Set(['0,3', '3,0']);
        const dirs = [[-1,0,1],[0,1,2],[1,0,4],[0,-1,8]];

        for (const [r, c] of path) {
            let mask = 0;
            for (const [dr, dc, bit] of dirs) {
                if (pathSet.has(`${r + dr},${c + dc}`)) mask |= bit;
            }
            if (r === 0 && c === 3) mask |= 8;
            if (r === 3 && c === 0) mask |= 8;
            grid[r][c] = { mask, fixed: fixed.has(`${r},${c}`) };
        }

        for (const [r, c] of path) {
            if (grid[r][c].fixed) continue;
            const turns = Math.floor(Math.random() * 4);
            for (let i = 0; i < turns; i++) grid[r][c].mask = this.rotatePipe(grid[r][c].mask);
        }
        this.s = { grid, row: 1, col: 3, water: new Set(), message: 'Gire as peças até a água chegar à saída' };
        let guard = 0;
        while (this.pipeSolved() && guard++ < 20) {
            const free = path.filter(([r, c]) => !fixed.has(`${r},${c}`));
            const [r, c] = free[Math.floor(Math.random() * free.length)];
            grid[r][c].mask = this.rotatePipe(grid[r][c].mask);
        }
    }
    rotatePipe(mask) {
        return ((mask << 1) | (mask >>> 3)) & 15;
    }
    pipeSolved() {
        const s = this.s;
        const water = new Set();
        const queue = ['0,3'];
        const opposites = { 1: 4, 4: 1, 2: 8, 8: 2 };
        const bitDirs = [[1,-1,0],[2,0,1],[4,1,0],[8,0,-1]];
        while (queue.length) {
            const key = queue.shift();
            if (water.has(key)) continue;
            const [r, c] = key.split(',').map(Number);
            const cell = s.grid[r][c];
            if (!cell) continue;
            water.add(key);
            for (const [bit, dr, dc] of bitDirs) {
                if (!(cell.mask & bit)) continue;
                const nr = r + dr, nc = c + dc;
                const neighbor = s.grid[nr]?.[nc];
                if (neighbor && (neighbor.mask & opposites[bit])) queue.push(`${nr},${nc}`);
            }
        }
        s.water = water;
        return water.has('3,0');
    }
    updatePipe() {
        const s = this.s;
        this.moveCursor(s, 7, 7);
        const cell = s.grid[s.row][s.col];
        if (!cell) return;
        if (this.pressed('Space') && !cell.fixed) {
            cell.mask = this.rotatePipe(cell.mask);
            if (window.retroAudio) window.retroAudio.playHit(560);
        }
        if (this.pipeSolved()) this.winPhase(800);
    }
    renderPipe() {
        const s = this.s;
        const size = 52, gap = 5, x0 = 128, y0 = 55;
        this.panel('PIPE DREAM', 'Setas escolhem • A gira a peça • conecte a fonte à saída');
        this.pipeSolved();
        const bits = [[1,0,-1],[2,1,0],[4,0,1],[8,-1,0]];
        for (let r = 0; r < 7; r++) for (let c = 0; c < 7; c++) {
            const cell = s.grid[r][c];
            const x = x0 + c * (size + gap), y = y0 + r * (size + gap);
            this.ctx.fillStyle = '#18263c';
            this.ctx.fillRect(x, y, size, size);
            if (cell) {
                const wet = s.water.has(`${r},${c}`);
                this.ctx.strokeStyle = wet ? '#52e5d2' : '#aab7ca';
                this.ctx.lineWidth = 7;
                this.ctx.lineCap = 'round';
                for (const [bit, dx, dy] of bits) {
                    if (!(cell.mask & bit)) continue;
                    this.ctx.beginPath();
                    this.ctx.moveTo(x + size / 2, y + size / 2);
                    this.ctx.lineTo(x + size / 2 + dx * size / 2, y + size / 2 + dy * size / 2);
                    this.ctx.stroke();
                }
                this.ctx.lineCap = 'butt';
            }
            if (s.row === r && s.col === c) {
                this.ctx.strokeStyle = '#ffe85c';
                this.ctx.lineWidth = 3;
                this.ctx.strokeRect(x + 1, y + 1, size - 2, size - 2);
            }
        }
        this.text('FONTE', 92, 340, 15, '#52e5d2');
        this.text('SAÍDA', 92, 492, 15, '#ffd24d');
    }

    /* FISHING ------------------------------------------------------------ */
    initFishing() {
        this.s = {
            boatX: 320, fishX: 120, fishDir: 1, fishY: 205,
            line: null, bite: false, biteTimer: 0, caught: 0, message: 'Mova o barco e lance'
        };
    }
    updateFishing(dt) {
        const s = this.s;
        if (this.down('ArrowLeft') || this.down('KeyA')) s.boatX = Math.max(60, s.boatX - 230 * dt);
        if (this.down('ArrowRight') || this.down('KeyD')) s.boatX = Math.min(this.e.width - 60, s.boatX + 230 * dt);

        s.fishX += s.fishDir * (70 + this.e.level * 8) * dt;
        if (s.fishX < 50) { s.fishX = 50; s.fishDir = 1; }
        if (s.fishX > this.e.width - 50) { s.fishX = this.e.width - 50; s.fishDir = -1; }

        if (s.line) {
            if (s.bite) {
                s.biteTimer -= dt;
                if (this.pressed('Space')) {
                    s.caught++;
                    this.e.addScore(150);
                    s.message = 'Peixe fisgado!';
                    if (window.retroAudio) window.retroAudio.playPowerup();
                    s.bite = false;
                    s.line = null;
                    s.fishX = Math.random() * (this.e.width - 100) + 50;
                    if (s.caught % 5 === 0) this.e.advanceLevel();
                } else if (s.biteTimer <= 0) {
                    s.message = 'O peixe escapou...';
                    s.bite = false;
                    s.line = null;
                }
            } else {
                s.line.y -= 320 * dt;
                if (Math.hypot(s.line.x - s.fishX, s.line.y - s.fishY) < 26) {
                    s.bite = true;
                    s.biteTimer = 0.9;
                    s.line.y = s.fishY;
                    s.message = 'Mordeu! Pressione A!';
                    if (window.retroAudio) window.retroAudio.playHit(760);
                } else if (s.line.y < 80) {
                    s.line = null;
                    s.message = 'Nada fisgado';
                }
            }
        } else if (this.pressed('Space')) {
            s.line = { x: s.boatX, y: 405 };
            s.bite = false;
            s.message = 'Aguarde a fisgada';
        }
    }
    renderFishing() {
        const s = this.s;
        this.panel('FISHING DERBY', 'Esquerda/Direita movem o barco • A lança e recolhe');
        this.ctx.fillStyle = '#123d66';
        this.ctx.fillRect(0, 90, this.e.width, 350);
        this.ctx.strokeStyle = 'rgba(120, 210, 255, 0.2)';
        for (let y = 105; y < 430; y += 24) {
            this.ctx.beginPath();
            this.ctx.moveTo(0, y);
            this.ctx.lineTo(this.e.width, y);
            this.ctx.stroke();
        }
        this.ctx.fillStyle = '#e8a33d';
        this.ctx.fillRect(s.boatX - 34, 410, 68, 20);
        this.ctx.fillStyle = '#f4f4f4';
        this.ctx.beginPath();
        this.ctx.moveTo(s.boatX - 22, 410);
        this.ctx.lineTo(s.boatX, 390);
        this.ctx.lineTo(s.boatX + 22, 410);
        this.ctx.fill();
        this.ctx.fillStyle = '#ff9f43';
        this.ctx.beginPath();
        this.ctx.ellipse(s.fishX, s.fishY, 22, 11, 0, 0, Math.PI * 2);
        this.ctx.fill();
        this.ctx.beginPath();
        this.ctx.moveTo(s.fishX - 20, s.fishY);
        this.ctx.lineTo(s.fishX - 34, s.fishY - 10);
        this.ctx.lineTo(s.fishX - 34, s.fishY + 10);
        this.ctx.fill();
        if (s.line) {
            this.ctx.strokeStyle = '#f4f4f4';
            this.ctx.beginPath();
            this.ctx.moveTo(s.boatX, 405);
            this.ctx.lineTo(s.line.x, s.line.y);
            this.ctx.stroke();
            this.ctx.fillStyle = '#ffe85c';
            this.ctx.beginPath();
            this.ctx.arc(s.line.x, s.line.y, 5, 0, Math.PI * 2);
            this.ctx.fill();
        }
        this.text(`PEIXES ${s.caught}`, 320, 445, 18, '#ffe85c', 'center');
        this.text(s.message, 320, 115, 18, '#f4f4f4', 'center');
    }

    /* TEXT ADVENTURE ----------------------------------------------------- */
    initTextAdventure() {
        const rooms = {
            west: {
                title: 'Oeste da Casa',
                text: 'Voce esta diante de uma casa abandonada. Ha uma porta lacrada e uma trilha que entra na floresta.',
                options: [['Abrir a porta', () => this.textAdventureEnter('house')], ['Seguir a trilha', () => this.textAdventureEnter('forest')]]
            },
            forest: {
                title: 'Floresta Sombria',
                text: 'Arvores retorcidas cercam uma clareira. Algo brilha entre as raizes.',
                options: [['Pegar a chave', () => { this.s.items.add('key'); this.s.message = 'Voce encontrou uma chave de bronze.'; }], ['Voltar para a casa', () => this.textAdventureEnter('west')]]
            },
            house: {
                title: 'Sala Poeirenta',
                text: 'Moveis cobertos por lencois e um alcapao trancado no assoalho.',
                options: [['Usar a chave no alcapao', () => {
                    if (!this.s.items.has('key')) { this.s.message = 'O alcapao esta trancado. Talvez haja uma chave na floresta.'; return; }
                    this.textAdventureEnter('cellar');
                }], ['Sair da casa', () => this.textAdventureEnter('west')]]
            },
            cellar: {
                title: 'Porão Úmido',
                text: 'Degraus rangem sob seus pés. Uma porta de ferro guarda um trofeu antigo.',
                options: [['Abrir a porta de ferro', () => this.textAdventureEnter('treasury')], ['Subir de volta', () => this.textAdventureEnter('house')]]
            },
            treasury: {
                title: 'Sala do Troféu',
                text: 'A luz revela um trofeu de ouro e inscricoes sobre a antiga casa. Voce venceu a aventura!',
                options: [['Recomecar a exploracao', () => this.initTextAdventure()]]
            }
        };
        this.s = { rooms, room: 'west', cursor: 0, items: new Set(), message: 'Setas escolhem • A confirma' };
    }
    textAdventureEnter(room) {
        this.s.room = room;
        this.s.cursor = 0;
        if (room === 'treasury') {
            this.e.addScore(1200);
            this.e.advanceLevel();
        }
    }
    updateTextAdventure() {
        const s = this.s;
        const room = s.rooms[s.room];
        if (!room) return;
        if (this.pressed('ArrowUp') || this.pressed('KeyW')) s.cursor = (s.cursor + room.options.length - 1) % room.options.length;
        if (this.pressed('ArrowDown') || this.pressed('KeyS')) s.cursor = (s.cursor + 1) % room.options.length;
        if (this.pressed('Space')) {
            const option = room.options[s.cursor];
            if (option) option[1]();
        }
    }
    renderTextAdventure() {
        const s = this.s;
        const room = s.rooms[s.room];
        this.panel(room.title, s.message);
        this.ctx.fillStyle = '#0f1b2c';
        this.ctx.fillRect(60, 75, 520, 250);
        this.ctx.strokeStyle = '#52e5d2';
        this.ctx.lineWidth = 2;
        this.ctx.strokeRect(60, 75, 520, 250);
        const lines = this.wrap(room.text, 62);
        lines.slice(0, 9).forEach((line, index) => this.text(line, 80, 115 + index * 27, 18, '#e5ebf5'));
        room.options.forEach((option, index) => {
            const selected = s.cursor === index;
            this.text(`${selected ? '>' : ' '} ${option[0]}`, 100, 350 + index * 34, 20, selected ? '#ffe85c' : '#b9c5d8');
        });
    }
}

window.RetroPuzzleGames = RetroPuzzleGames;
