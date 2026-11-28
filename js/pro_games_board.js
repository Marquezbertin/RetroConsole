/* ==========================================================================
   RETRO PRO ARCADE — jogos de tabuleiro: Xadrez, Paciência, Dominó,
   Resta 1 e Futebol de Botão
   ========================================================================== */

/* -------------------------------- XADREZ -------------------------------- */
RetroProGames.prototype.chessNewBoard = function () {
    const board = Array.from({ length: 8 }, () => Array(8).fill(null));
    const back = ['R', 'N', 'B', 'Q', 'K', 'B', 'N', 'R'];
    for (let x = 0; x < 8; x++) {
        board[0][x] = { t: back[x], c: 'b' };
        board[7][x] = { t: back[x], c: 'w' };
        board[1][x] = { t: 'P', c: 'b' };
        board[6][x] = { t: 'P', c: 'w' };
    }
    return board;
};

RetroProGames.prototype.chessPseudo = function (board, x, y) {
    const p = board[y] && board[y][x];
    if (!p) return [];
    const out = [];
    const add = (nx, ny) => {
        if (nx < 0 || ny < 0 || nx > 7 || ny > 7) return false;
        const q = board[ny][nx];
        if (!q || q.c !== p.c) out.push({ x: nx, y: ny });
        return !q;
    };
    const dirs = {
        N: [[1, 2], [2, 1], [-1, 2], [-2, 1], [1, -2], [2, -1], [-1, -2], [-2, -1]],
        K: [[1, 0], [-1, 0], [0, 1], [0, -1], [1, 1], [1, -1], [-1, 1], [-1, -1]]
    };
    if (p.t === 'N' || p.t === 'K') {
        dirs[p.t].forEach(d => add(x + d[0], y + d[1]));
    } else if (p.t === 'P') {
        const step = p.c === 'w' ? -1 : 1;
        if (!board[y + step] || !board[y + step][x]) {
            add(x, y + step);
            const start = p.c === 'w' ? 6 : 1;
            if (y === start && !board[y + step * 2][x]) add(x, y + step * 2);
        }
        [[-1, step], [1, step]].forEach(d => {
            const nx = x + d[0], ny = y + d[1];
            if (nx >= 0 && nx <= 7 && ny >= 0 && ny <= 7 && board[ny][nx] && board[ny][nx].c !== p.c) out.push({ x: nx, y: ny });
        });
    } else {
        const list = [];
        if (p.t === 'B') list.push(...[[1, 1], [1, -1], [-1, 1], [-1, -1]]);
        if (p.t === 'R') list.push(...[[1, 0], [-1, 0], [0, 1], [0, -1]]);
        if (p.t === 'Q') list.push(...[[1, 1], [1, -1], [-1, 1], [-1, -1], [1, 0], [-1, 0], [0, 1], [0, -1]]);
        list.forEach(d => {
            let nx = x + d[0], ny = y + d[1];
            while (nx >= 0 && nx <= 7 && ny >= 0 && ny <= 7) {
                if (!add(nx, ny)) break;
                nx += d[0]; ny += d[1];
            }
        });
    }
    return out;
};

RetroProGames.prototype.chessAttacked = function (board, x, y, byColor) {
    for (let yy = 0; yy < 8; yy++) {
        for (let xx = 0; xx < 8; xx++) {
            const p = board[yy][xx];
            if (!p || p.c !== byColor) continue;
            /* Peão ataca apenas nas diagonais, não na frente. */
            if (p.t === 'P') {
                const step = p.c === 'w' ? -1 : 1;
                if (Math.abs(x - xx) === 1 && y === yy + step) return true;
                continue;
            }
            const moves = this.chessPseudo(board, xx, yy);
            if (moves.some(m => m.x === x && m.y === y)) return true;
        }
    }
    return false;
};

RetroProGames.prototype.chessLegal = function (board, x, y) {
    const p = board[y] && board[y][x];
    if (!p) return [];
    const enemy = p.c === 'w' ? 'b' : 'w';
    let kx = -1, ky = -1;
    for (let yy = 0; yy < 8; yy++) for (let xx = 0; xx < 8; xx++) {
        if (board[yy][xx] && board[yy][xx].t === 'K' && board[yy][xx].c === p.c) { kx = xx; ky = yy; }
    }
    return this.chessPseudo(board, x, y).filter(m => {
        const nb = board.map(row => row.slice());
        nb[m.y][m.x] = nb[y][x];
        nb[y][x] = null;
        return kx < 0 || !this.chessAttacked(nb, kx, ky, enemy);
    });
};

RetroProGames.prototype.chessAllMoves = function (board, color) {
    const out = [];
    for (let y = 0; y < 8; y++) for (let x = 0; x < 8; x++) {
        const p = board[y][x];
        if (!p || p.c !== color) continue;
        this.chessLegal(board, x, y).forEach(m => out.push({ fx: x, fy: y, tx: m.x, ty: m.y, piece: p, captured: board[m.y][m.x] }));
    }
    return out;
};

RetroProGames.prototype.chessApply = function (board, fx, fy, tx, ty) {
    const p = board[fy][fx];
    board[ty][tx] = p;
    board[fy][fx] = null;
    if (p.t === 'P' && (ty === 0 || ty === 7)) board[ty][tx] = { t: 'Q', c: p.c };
};

RetroProGames.prototype.initChess = function () {
    this.state = {
        level: this.engine.level,
        time: this.cfg.time + 90,
        board: this.chessNewBoard(),
        cursor: { x: 4, y: 7 },
        selected: null,
        moves: [],
        turn: 'w',
        aiTimer: 0.6,
        ply: 0,
        plyLimit: Math.max(50, 110 - this.engine.level * 4),
        status: 'play',
        objective: 'Xeque-mate no computador',
        hud: 'Você joga com as brancas'
    };
};

RetroProGames.prototype.updateChess = function (dt) {
    const s = this.state;
    const cur = s.cursor;
    if (s.turn !== 'w') {
        s.aiTimer -= dt;
        if (s.aiTimer > 0) return;
        const moves = this.chessAllMoves(s.board, 'b');
        if (!moves.length) { this.completeObjective(900 + Math.ceil(s.time) * 5); return; }
        const val = { P: 1, N: 3, B: 3, R: 5, Q: 9, K: 0 };
        moves.forEach(m => {
            let score = (m.captured ? val[m.captured.t] * 10 : 0) + (7 - Math.abs(m.tx - 3.5)) + (7 - Math.abs(m.ty - 3.5));
            score += (Math.random() - 0.5) * (170 - this.cfg.aiSkill * 160);
            m.score = score;
        });
        moves.sort((a, b) => b.score - a.score);
        const pick = moves[Math.floor(Math.random() * Math.max(1, Math.ceil(moves.length * (1 - this.cfg.aiSkill) * 0.45)))];
        this.chessApply(s.board, pick.fx, pick.fy, pick.tx, pick.ty);
        s.turn = 'w';
        s.ply++;
        s.aiTimer = 0.35 + (1 - this.cfg.aiSkill) * 0.5;
        if (this.chessAllMoves(s.board, 'w').length === 0) this.failObjective('XEQUE-MATE!');
        if (s.ply > s.plyLimit) this.failObjective('JOGO EMPATADO POR TEMPO');
        return;
    }

    if (this.keyPress('ArrowLeft') || this.keyPress('KeyA')) cur.x = Math.max(0, cur.x - 1);
    if (this.keyPress('ArrowRight') || this.keyPress('KeyD')) cur.x = Math.min(7, cur.x + 1);
    if (this.keyPress('ArrowUp') || this.keyPress('KeyW')) cur.y = Math.max(0, cur.y - 1);
    if (this.keyPress('ArrowDown') || this.keyPress('KeyS')) cur.y = Math.min(7, cur.y + 1);

    if (this.keyPress('Space') || this.keyPress('KeyX')) {
        const p = s.board[cur.y][cur.x];
        if (!s.selected) {
            if (p && p.c === 'w') {
                s.selected = { x: cur.x, y: cur.y };
                s.moves = this.chessLegal(s.board, cur.x, cur.y);
            }
        } else {
            const target = s.moves.find(m => m.x === cur.x && m.y === cur.y);
            if (target) {
                this.chessApply(s.board, s.selected.x, s.selected.y, target.x, target.y);
                s.selected = null; s.moves = [];
                s.turn = 'b';
                s.aiTimer = 0.55;
                s.ply++;
                this.gfx.spark(64 + cur.x * 64, 64 + cur.y * 52, '#00e5ff', 10, 90);
            } else if (cur.x === s.selected.x && cur.y === s.selected.y) {
                s.selected = null; s.moves = [];
            } else if (p && p.c === 'w') {
                s.selected = { x: cur.x, y: cur.y };
                s.moves = this.chessLegal(s.board, cur.x, cur.y);
            }
        }
    }
    if (s.time <= 0) this.failObjective('TEMPO ESGOTADO');
};

RetroProGames.prototype.renderChess = function () {
    const c = this.ctx;
    const s = this.state;
    this.gfx.background('#101726', '#050912');
    const x0 = 96, y0 = 62, cell = 56;
    const glyph = { K: 'R', Q: 'D', R: 'T', B: 'B', N: 'C', P: 'P' };
    for (let y = 0; y < 8; y++) {
        for (let x = 0; x < 8; x++) {
            const px = x0 + x * cell, py = y0 + y * cell;
            c.fillStyle = (x + y) % 2 === 0 ? '#d9c4a3' : '#7c5c42';
            c.fillRect(px, py, cell, cell);
            c.strokeStyle = 'rgba(0,0,0,0.2)';
            c.strokeRect(px, py, cell, cell);
            if (s.moves.some(m => m.x === x && m.y === y)) {
                c.fillStyle = 'rgba(0,230,118,0.45)';
                c.beginPath(); c.arc(px + cell / 2, py + cell / 2, 12, 0, Math.PI * 2); c.fill();
            }
            const p = s.board[y][x];
            if (p) {
                c.save();
                c.shadowColor = 'rgba(0,0,0,0.45)';
                c.shadowBlur = 6; c.shadowOffsetY = 3;
                const light = p.c === 'w';
                const g = c.createRadialGradient(px + 22, py + 20, 3, px + 28, py + 28, 23);
                g.addColorStop(0, light ? '#ffffff' : '#5a6472');
                g.addColorStop(1, light ? '#c8d2dc' : '#202736');
                c.fillStyle = g;
                c.beginPath(); c.arc(px + 28, py + 28, 21, 0, Math.PI * 2); c.fill();
                c.restore();
                c.strokeStyle = light ? '#8fa6c0' : '#7d90ab';
                c.lineWidth = 2; c.stroke();
                this.gfx.text(glyph[p.t], px + 28, py + 35, 22, light ? '#243247' : '#eaf2ff', 'center');
            }
        }
    }
    c.strokeStyle = '#00e5ff';
    c.lineWidth = 3;
    c.strokeRect(x0 + s.cursor.x * cell, y0 + s.cursor.y * cell, cell, cell);
    this.gfx.panel(500, 70, 122, 86, 'TURNO', '#00e5ff');
    this.gfx.glowText(s.turn === 'w' ? 'VOCÊ' : 'CPU', 561, 110, 18, s.turn === 'w' ? '#00e676' : '#ff5252', 'center');
    this.gfx.text(`JOGADAS ${s.ply}`, 561, 136, 11, '#cfd8e3', 'center');
    this.gfx.text('Setas: cursor  Espaço: selecionar/mover', 320, 450, 11, '#9fb3c8', 'center');
};

/* ------------------------------ PACIÊNCIA ------------------------------- */
RetroProGames.prototype.solitaireDeck = function () {
    const deck = [];
    for (let suit = 0; suit < 4; suit++) {
        for (let rank = 1; rank <= 13; rank++) deck.push({ suit, rank, up: false });
    }
    for (let i = deck.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        const tmp = deck[i]; deck[i] = deck[j]; deck[j] = tmp;
    }
    return deck;
};

RetroProGames.prototype.initSolitaire = function () {
    const deck = this.solitaireDeck();
    const cols = [];
    let k = 0;
    for (let i = 0; i < 7; i++) {
        const col = [];
        for (let j = 0; j <= i; j++) {
            const card = deck[k++];
            card.up = j === i;
            col.push(card);
        }
        cols.push(col);
    }
    this.state = {
        level: this.engine.level,
        time: this.cfg.time + 120,
        stock: deck.slice(k),
        waste: [],
        cols: cols,
        foundations: [[], [], [], []],
        cursor: 0,
        selected: null,
        moves: 0,
        drawCount: this.engine.level <= 6 ? 1 : 3,
        status: 'play',
        objective: `Leve 52 cartas às fundações (puxe ${this.engine.level <= 6 ? 1 : 3})`,
        hud: ''
    };
};

RetroProGames.prototype.solitaireCanStack = function (card, target) {
    if (!target) return card.rank === 13;
    return target.up && target.rank === card.rank + 1 && (target.suit % 2) !== (card.suit % 2);
};

RetroProGames.prototype.solitaireCanFoundation = function (card, foundation) {
    if (!foundation.length) return card.rank === 1;
    const top = foundation[foundation.length - 1];
    return top.suit === card.suit && top.rank === card.rank - 1;
};

RetroProGames.prototype.updateSolitaire = function (dt) {
    const s = this.state;
    const zones = 1 + 1 + 7 + 4;
    if (this.keyPress('ArrowLeft') || this.keyPress('KeyA')) s.cursor = (s.cursor + zones - 1) % zones;
    if (this.keyPress('ArrowRight') || this.keyPress('KeyD')) s.cursor = (s.cursor + 1) % zones;
    if (this.keyPress('KeyD') || this.keyPress('KeyF')) {
        if (!s.stock.length && s.waste.length) {
            s.stock = s.waste.reverse();
            s.waste = [];
            s.stock.forEach(card => { card.up = false; });
        }
        for (let i = 0; i < s.drawCount && s.stock.length; i++) {
            const card = s.stock.pop();
            card.up = true;
            s.waste.push(card);
        }
    }
    if (this.keyPress('Space') || this.keyPress('KeyX')) {
        const getPile = z => z === 0 ? s.stock : z === 1 ? s.waste : z <= 8 ? s.cols[z - 2] : s.foundations[z - 9];
        if (!s.selected) {
            const z = s.cursor;
            const pile = getPile(z);
            if (pile && pile.length && z < 9) {
                const card = pile[pile.length - 1];
                if (z === 0) card.up = true;
                if (card.up) {
                    const start = z >= 2 ? pile.indexOf(card) : pile.length - 1;
                    s.selected = { from: z, index: start, cards: pile.slice(start) };
                    if (z >= 2) pile.splice(start);
                    else pile.pop();
                }
            }
        } else {
            const z = s.cursor;
            const card = s.selected.cards[0];
            let placed = false;
            if (z >= 9 && s.selected.cards.length === 1) {
                const idx = z - 9;
                if (this.solitaireCanFoundation(card, s.foundations[idx])) {
                    s.foundations[idx].push(card);
                    placed = true;
                }
            } else if (z >= 2 && z <= 8) {
                const col = s.cols[z - 2];
                if (this.solitaireCanStack(card, col.length ? col[col.length - 1] : null)) {
                    s.cols[z - 2] = col.concat(s.selected.cards);
                    placed = true;
                }
            }
            if (!placed) {
                const origin = s.selected.from;
                const back = origin === 1 ? s.waste : origin === 0 ? s.stock : s.cols[origin - 2];
                s.selected.cards.forEach(c => back.push(c));
            }
            s.selected = null;
            s.moves++;
        }
    }
    if (this.engine.level <= 6) {
        s.cols.forEach(col => { if (col.length && !col[col.length - 1].up) col[col.length - 1].up = true; });
    }
    if (s.foundations.reduce((n, f) => n + f.length, 0) === 52) this.completeObjective(1200);
    if (s.time <= 0) this.failObjective('TEMPO ESGOTADO');
};

RetroProGames.prototype.renderSolitaire = function () {
    const c = this.ctx;
    const s = this.state;
    this.gfx.background('#0b2b20', '#03120d');
    const cardW = 46, cardH = 64;
    const suits = ['♠', '♥', '♦', '♣'];
    const ranks = ['', 'A', '2', '3', '4', '5', '6', '7', '8', '9', '10', 'J', 'Q', 'K'];
    const drawCard = (card, x, y, z) => {
        if (z) c.save();
        if (z) { c.shadowColor = 'rgba(0,0,0,0.5)'; c.shadowBlur = 8; c.shadowOffsetY = 4; }
        const red = card.suit === 1 || card.suit === 2;
        this.gfx.roundRect(x, y, cardW, cardH, 5, '#f8f6ef', '#c9d2dc');
        if (z) c.restore();
        if (!card.up) {
            c.fillStyle = '#1b3a8f';
            this.gfx.roundRect(x + 3, y + 3, cardW - 6, cardH - 6, 3, '#1b3a8f');
            this.gfx.star(x + cardW / 2, y + cardH / 2, 9, 6, '#ffee00', '#ffe082');
            return;
        }
        const col = red ? '#d32f2f' : '#14213d';
        this.gfx.text(ranks[card.rank], x + 5, y + 15, 12, col);
        this.gfx.text(suits[card.suit], x + cardW / 2, y + cardH / 2 + 6, 20, col, 'center');
    };
    const drawPile = (pile, x, y, step, zone) => {
        pile.forEach((card, i) => drawCard(card, x, y + i * step, i === pile.length - 1 ? 1 : 0));
        if (s.cursor === zone) {
            c.strokeStyle = '#00e5ff'; c.lineWidth = 3;
            c.strokeRect(x - 3, y - 3, cardW + 6, cardH + 6);
        }
    };
    drawPile(s.stock.length ? [s.stock[s.stock.length - 1]] : [], 24, 80, 0, 0);
    if (!s.stock.length) {
        c.strokeStyle = 'rgba(255,255,255,0.4)';
        c.strokeRect(24, 80, cardW, cardH);
    }
    drawPile(s.waste.length ? [s.waste[s.waste.length - 1]] : [], 82, 80, 0, 1);
    s.cols.forEach((col, i) => drawPile(col, 24 + i * 76, 170, 17, i + 2));
    s.foundations.forEach((f, i) => drawPile(f.length ? [f[f.length - 1]] : [], 464 + i * 42, 80, 0, i + 9));
    if (s.selected) s.selected.cards.forEach((card, i) => drawCard(card, 400 + i * 8, 270 + i * 8, 1));
    this.gfx.text('Setas: cursor   ESPAÇO: pega/solta   D: compra   FASE ' + s.level, 320, 455, 11, '#9fb3c8', 'center');
};

/* -------------------------------- DOMINÓ -------------------------------- */
RetroProGames.prototype.dominoNewSet = function () {
    const tiles = [];
    for (let a = 0; a <= 6; a++) for (let b = a; b <= 6; b++) tiles.push({ a, b });
    for (let i = tiles.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        const t = tiles[i]; tiles[i] = tiles[j]; tiles[j] = t;
    }
    return tiles;
};

RetroProGames.prototype.initDomino = function () {
    const tiles = this.dominoNewSet();
    this.state = {
        level: this.engine.level,
        time: this.cfg.time,
        hand: tiles.splice(0, 7),
        ai: tiles.splice(0, 7),
        boneyard: tiles,
        snake: [],
        left: null,
        right: null,
        sel: 0,
        end: 0,
        turn: 'player',
        status: 'play',
        objective: 'Esvazie sua mão antes do adversário',
        hud: ''
    };
};

RetroProGames.prototype.dominoPlay = function (who, index, end) {
    const s = this.state;
    const hand = who === 'player' ? s.hand : s.ai;
    const tile = hand[index];
    if (!tile) return false;
    const leftVal = s.left, rightVal = s.right;
    let matchEnd = -1;
    if (leftVal === null) matchEnd = 0;
    else if (tile.a === leftVal || tile.b === leftVal) matchEnd = 0;
    else if (tile.a === rightVal || tile.b === rightVal) matchEnd = 1;
    if (matchEnd < 0) return false;
    if (leftVal !== null && end !== matchEnd) end = matchEnd;
    let placed = tile;
    if (leftVal !== null) {
        if (end === 0) {
            placed = tile.a === leftVal ? { a: tile.b, b: tile.a } : { a: tile.a, b: tile.b };
            s.snake.unshift(placed);
            s.left = tile.b === leftVal ? tile.a : tile.b;
        } else {
            placed = tile.b === rightVal ? tile : { a: tile.b, b: tile.a };
            s.snake.push(placed);
            s.right = tile.a === rightVal ? tile.b : tile.a;
        }
    } else {
        s.snake.push(tile);
        s.left = tile.a; s.right = tile.b;
    }
    hand.splice(index, 1);
    return true;
};

RetroProGames.prototype.updateDomino = function (dt) {
    const s = this.state;
    if (!s.hand.length && s.turn === 'player') {
        this.completeObjective(800 + this.pipSum(s.ai) * 12);
        return;
    }
    if (s.turn === 'player') {
        if (this.keyPress('ArrowLeft') || this.keyPress('KeyA')) s.sel = Math.max(0, s.sel - 1);
        if (this.keyPress('ArrowRight') || this.keyPress('KeyD')) s.sel = Math.min(s.hand.length - 1, s.sel + 1);
        if (this.keyPress('ArrowUp') || this.keyPress('KeyW')) s.end = 0;
        if (this.keyPress('ArrowDown') || this.keyPress('KeyS')) s.end = 1;
        if (this.keyPress('Space') || this.keyPress('KeyX')) {
            if (this.dominoPlay('player', s.sel, s.end)) {
                s.turn = 'ai';
                s.hud = '';
                s.sel = 0;
                if (!s.hand.length) { this.completeObjective(800 + this.pipSum(s.ai) * 12); return; }
            } else s.hud = 'PEÇA INVÁLIDA — "F" COMPRA';
        }
        if (this.keyPress('KeyF') || this.keyPress('KeyG')) {
            if (s.boneyard.length && s.turn === 'player') {
                s.hand.push(s.boneyard.pop());
                s.turn = 'ai';
            }
        }
    } else {
        s.aiTimer = (s.aiTimer || 0.55) - dt;
        if (s.aiTimer > 0) return;
        s.aiTimer = 0.5;
        const skill = this.cfg.aiSkill;
        const playable = s.ai.map((t, i) => ({ t, i })).filter(({ t }) =>
            s.left === null || t.a === s.left || t.b === s.left || t.a === s.right || t.b === s.right);
        if (playable.length) {
            playable.sort((a, b) => this.pipSum([b.t]) - this.pipSum([a.t]));
            const pick = Math.random() < skill
                ? playable[0].i
                : playable[Math.floor(Math.random() * playable.length)].i;
            this.dominoPlay('ai', pick, 0);
        } else if (s.boneyard.length) {
            s.ai.push(s.boneyard.pop());
        }
        s.turn = 'player';
        if (!s.ai.length) this.failObjective('ADVERSÁRIO ZEROU A MÃO');
    }
    if (s.time <= 0) this.failObjective('TEMPO ESGOTADO');
};

RetroProGames.prototype.pipSum = function (tiles) {
    return tiles.reduce((n, t) => n + t.a + t.b, 0);
};

RetroProGames.prototype.renderDomino = function () {
    const c = this.ctx;
    const s = this.state;
    this.gfx.background('#16213a', '#070b16');
    const drawTile = (t, x, y, w, h, sel) => {
        this.gfx.roundRect(x, y, w, h, 5, '#f3ead8', sel ? '#00e5ff' : '#a89b82');
        c.fillStyle = '#1a2235';
        c.beginPath(); c.moveTo(x + w / 2, y + 3); c.lineTo(x + w / 2, y + h - 3); c.stroke();
        const dot = (px, py) => { c.fillStyle = '#c62828'; c.beginPath(); c.arc(px, py, 2.6, 0, Math.PI * 2); c.fill(); };
        const places = {
            0: [], 1: [[0.5, 0.5]], 2: [[0.3, 0.3], [0.7, 0.7]],
            3: [[0.3, 0.3], [0.5, 0.5], [0.7, 0.7]],
            4: [[0.3, 0.3], [0.7, 0.3], [0.3, 0.7], [0.7, 0.7]],
            5: [[0.3, 0.3], [0.7, 0.3], [0.5, 0.5], [0.3, 0.7], [0.7, 0.7]],
            6: [[0.3, 0.25], [0.7, 0.25], [0.3, 0.5], [0.7, 0.5], [0.3, 0.75], [0.7, 0.75]]
        };
        [t.a, t.b].forEach((v, half) => {
            const ox = half === 0 ? x : x + w / 2;
            places[v].forEach(p => dot(ox + p[0] * (w / 2), y + p[1] * h));
        });
    };
    s.snake.forEach((t, i) => drawTile(t, 60 + i * 34, 210, 32, 58, false));
    if (s.snake.length > 13) this.gfx.text('...', 60 + 14 * 34, 245, 16, '#00e5ff');
    s.hand.forEach((t, i) => drawTile(t, 60 + i * 66, 360, 62, 88, i === s.sel));
    s.ai.forEach((t, i) => drawTile(t, 60 + i * 30, 70, 28, 42, false));
    this.gfx.panel(500, 260, 120, 70, 'SUA MÃO', '#00e5ff');
    this.gfx.text(`${s.hand.length} peças`, 560, 296, 12, '#ffffff', 'center');
    this.gfx.text(`PONTOS ${this.pipSum(s.hand)}`, 560, 316, 11, '#ffee00', 'center');
    this.gfx.text('← → peça   ↑/esq   ↓/dir   ESPAÇO joga   F compra', 320, 460, 11, '#9fb3c8', 'center');
};

/* ------------------------------- RESTA 1 -------------------------------- */
RetroProGames.prototype.initResta1 = function () {
    const start = 18 + this.engine.level * 3;
    this.state = {
        level: this.engine.level,
        time: this.cfg.time + 60,
        n: start,
        start: start,
        maxTake: Math.min(4, 1 + Math.floor(this.engine.level / 4)),
        take: 1,
        wins: 0,
        losses: 0,
        turn: 'player',
        round: 1,
        status: 'play',
        objective: `Vença 3 rodadas — retire até ${Math.min(4, 1 + Math.floor(this.engine.level / 4))} por vez`,
        hud: 'Tira o último e ganha a rodada'
    };
};

RetroProGames.prototype.updateResta1 = function (dt) {
    const s = this.state;
    if (s.turn === 'player') {
        if (this.keyPress('ArrowLeft') || this.keyPress('KeyA')) s.take = Math.max(1, s.take - 1);
        if (this.keyPress('ArrowRight') || this.keyPress('KeyD')) s.take = Math.min(s.maxTake, s.take + 1);
        if (this.keyPress('Space') || this.keyPress('KeyX')) {
            const take = Math.min(s.take, s.n);
            s.n -= take;
            this.gfx.spark(320, 230, '#00e5ff', 10, 90);
            this.restaCheck(take, 'player');
        }
    } else {
        s.aiTimer = (s.aiTimer || 0.5) - dt;
        if (s.aiTimer > 0) return;
        s.aiTimer = 0.45;
        let take = 1 + Math.floor(Math.random() * s.maxTake);
        if (Math.random() < this.cfg.aiSkill) {
            const cycle = s.maxTake + 1;
            const ideal = s.n % cycle;
            take = ideal === 0 ? s.maxTake : Math.min(s.maxTake, ideal);
            take = Math.max(1, Math.min(take, s.n));
        }
        s.n -= take;
        this.restaCheck(take, 'ai');
    }
    if (s.time <= 0) this.failObjective('TEMPO ESGOTADO');
};

RetroProGames.prototype.restaCheck = function (take, who) {
    const s = this.state;
    if (s.n <= 0) {
        if (who === 'player') s.wins++; else s.losses++;
        s.round++;
        if (s.wins >= 3) { this.completeObjective(700 + s.wins * 100); return; }
        if (s.losses >= 3) { this.failObjective('VOCÊ PERDEU 3 RODADAS'); return; }
        s.n = s.start + s.round * 2;
        s.turn = who === 'player' ? 'ai' : 'player';
    } else {
        s.turn = who === 'player' ? 'ai' : 'player';
    }
};

RetroProGames.prototype.renderResta1 = function () {
    const c = this.ctx;
    const s = this.state;
    this.gfx.background('#1a1030', '#07040f');
    this.gfx.glowText(String(s.n), 320, 230, 96, '#00e5ff', 'center');
    this.gfx.text('RESTA 1', 320, 268, 14, '#7fd7ff', 'center');
    for (let i = 0; i < Math.min(s.n, 30); i++) {
        const x = 100 + (i % 10) * 44, y = 300 + Math.floor(i / 10) * 26;
        this.gfx.roundRect(x, y, 32, 18, 4, i % 2 ? '#7c4dff' : '#00b0ff', '#d1e8ff');
    }
    this.gfx.panel(30, 80, 140, 92, 'VOCÊ', '#00e676');
    this.gfx.glowText(String(s.wins), 100, 138, 38, '#00e676', 'center');
    this.gfx.panel(470, 80, 140, 92, 'ADVERSÁRIO', '#ff5252');
    this.gfx.glowText(String(s.losses), 540, 138, 38, '#ff5252', 'center');
    this.gfx.panel(230, 350, 180, 60, 'SUA JOGADA', '#ffee00');
    this.gfx.glowText(`-${s.take}`, 320, 392, 28, '#ffee00', 'center');
    this.gfx.text(s.turn === 'player' ? 'SUA VEZ — ESPAÇO CONFIRMA' : 'ADVERSÁRIO PENSANDO...', 320, 440, 12, '#cfd8e3', 'center');
};

/* --------------------------- FUTEBOL DE BOTÃO --------------------------- */
RetroProGames.prototype.initButtonFootball = function () {
    const mk = (x, y, team) => ({ x, y, team, base: { x, y }, angle: team === 'player' ? 0 : Math.PI, cooldown: 0 });
    this.state = {
        level: this.engine.level,
        time: this.cfg.time,
        players: [
            mk(150, 140, 'player'), mk(150, 240, 'player'), mk(150, 340, 'player'),
            mk(490, 140, 'ai'), mk(490, 240, 'ai'), mk(490, 340, 'ai')
        ],
        ball: { x: 320, y: 240, vx: 0, vy: 0 },
        sel: 1,
        scoreP: 0,
        scoreA: 0,
        need: this.cfg.target,
        status: 'play',
        objective: `Marque ${this.cfg.target} gols antes do apito`,
        hud: ''
    };
};

RetroProGames.prototype.updateButtonFootball = function (dt) {
    const s = this.state;
    const b = s.ball;
    const speed = 1.05 + this.cfg.speed * 0.22;
    const mine = s.players.filter(p => p.team === 'player');
    const theirs = s.players.filter(p => p.team === 'ai');

    if (this.keyPress('Tab') || this.keyPress('KeyQ')) s.sel = (s.sel + 1) % 3;
    let nearest = 0;
    mine.forEach((p, i) => {
        if (Math.hypot(p.x - b.x, p.y - b.y) < Math.hypot(mine[nearest].x - b.x, mine[nearest].y - b.y)) nearest = i;
    });
    s.sel = nearest;
    const p = mine[s.sel];
    let mx = 0, my = 0;
    if (this.keyDown('ArrowLeft') || this.keyDown('KeyA')) mx -= 1;
    if (this.keyDown('ArrowRight') || this.keyDown('KeyD')) mx += 1;
    if (this.keyDown('ArrowUp') || this.keyDown('KeyW')) my -= 1;
    if (this.keyDown('ArrowDown') || this.keyDown('KeyS')) my += 1;
    p.x = Math.max(70, Math.min(300, p.x + mx * 165 * dt));
    p.y = Math.max(85, Math.min(415, p.y + my * 165 * dt));
    p.angle = Math.atan2(b.y - p.y, b.x - p.x);
    if (this.keyPress('Space') || this.keyPress('KeyX')) {
        if (Math.hypot(p.x - b.x, p.y - b.y) < 42) {
            const dx = 600 - b.x, dy = 240 - b.y;
            const a = Math.atan2(dy, dx) + (Math.random() - 0.5) * 0.24;
            b.vx = Math.cos(a) * 360;
            b.vy = Math.sin(a) * 360;
            this.gfx.spark(b.x, b.y, '#00e5ff', 10, 100);
        }
    }

    theirs.forEach(en => {
        const a = Math.atan2(b.y - en.y, b.x - en.x);
        const d = Math.hypot(b.x - en.x, b.y - en.y);
        const sp = 95 * speed;
        if (d > 20) {
            en.x += Math.cos(a) * sp * dt;
            en.y += Math.sin(a) * sp * dt;
        }
        en.x = Math.max(340, Math.min(570, en.x));
        en.y = Math.max(85, Math.min(415, en.y));
        en.angle = a;
        if (d < 38 && Math.random() < 0.012 * speed) {
            const aim = Math.atan2(240 - en.y, 60 - en.x) + (Math.random() - 0.5) * 0.4;
            b.vx = Math.cos(aim) * 320;
            b.vy = Math.sin(aim) * 320;
        }
    });

    b.x += b.vx * dt;
    b.y += b.vy * dt;
    b.vx *= Math.pow(0.42, dt);
    b.vy *= Math.pow(0.42, dt);
    if (b.y < 88) { b.y = 88; b.vy = Math.abs(b.vy) * 0.8; }
    if (b.y > 412) { b.y = 412; b.vy = -Math.abs(b.vy) * 0.8; }
    if (b.x < 72) { b.x = 72; b.vx = Math.abs(b.vx) * 0.8; }
    if (b.x > 568) { b.x = 568; b.vx = -Math.abs(b.vx) * 0.8; }
    if (b.x > 556 && b.y > 170 && b.y < 310) {
        s.scoreP++;
        this.gfx.spark(570, b.y, '#00e676', 22, 140);
        b.x = 320; b.y = 240; b.vx = 0; b.vy = 0;
        if (s.scoreP >= s.need) { this.completeObjective(900 + s.scoreP * 100); return; }
    }
    if (b.x < 84 && b.y > 170 && b.y < 310) {
        s.scoreA++;
        b.x = 320; b.y = 240; b.vx = 0; b.vy = 0;
        if (s.scoreA >= s.need) { this.failObjective('ADVERSÁRIO FEZ O GOL'); return; }
    }
    if (s.time <= 0) this.failObjective('FIM DE JOGO');
};

RetroProGames.prototype.renderButtonFootball = function () {
    const c = this.ctx;
    const s = this.state;
    this.gfx.background('#2a1408', '#0a0603');
    const wood = c.createLinearGradient(50, 60, 590, 420);
    wood.addColorStop(0, '#8b5a2b'); wood.addColorStop(0.5, '#5d3517'); wood.addColorStop(1, '#8b5a2b');
    this.gfx.roundRect(48, 62, 544, 356, 16, wood, '#e0a55c');
    c.strokeStyle = 'rgba(255,240,200,0.55)';
    c.lineWidth = 2;
    c.strokeRect(72, 88, 496, 324);
    c.beginPath(); c.moveTo(320, 88); c.lineTo(320, 412); c.stroke();
    c.beginPath(); c.arc(320, 250, 62, 0, Math.PI * 2); c.stroke();
    c.strokeRect(72, 170, 40, 160); c.strokeRect(528, 170, 40, 160);
    const disc = (p, sel) => {
        c.fillStyle = 'rgba(0,0,0,0.45)';
        c.beginPath(); c.ellipse(p.x, p.y + 6, 14, 6, 0, 0, Math.PI * 2); c.fill();
        const g = c.createRadialGradient(p.x - 5, p.y - 6, 2, p.x, p.y, 15);
        if (p.team === 'player') { g.addColorStop(0, '#d9faff'); g.addColorStop(1, '#0090b8'); }
        else { g.addColorStop(0, '#ffd0d0'); g.addColorStop(1, '#b71c1c'); }
        c.fillStyle = g;
        c.beginPath(); c.arc(p.x, p.y, 14, 0, Math.PI * 2); c.fill();
        c.strokeStyle = sel ? '#ffee00' : 'rgba(255,255,255,0.6)';
        c.lineWidth = sel ? 3 : 1;
        c.stroke();
        c.strokeStyle = '#ffffff';
        c.lineWidth = 3;
        c.beginPath();
        c.moveTo(p.x, p.y);
        c.lineTo(p.x + Math.cos(p.angle) * 17, p.y + Math.sin(p.angle) * 17);
        c.stroke();
    };
    s.players.forEach((p, i) => disc(p, p.team === 'player' && i === s.sel));
    c.fillStyle = 'rgba(0,0,0,0.4)';
    c.beginPath(); c.ellipse(s.ball.x, s.ball.y + 3, 6, 3, 0, 0, Math.PI * 2); c.fill();
    c.fillStyle = '#ffffff';
    c.beginPath(); c.arc(s.ball.x, s.ball.y, 6, 0, Math.PI * 2); c.fill();
    c.fillStyle = '#111';
    c.beginPath(); c.arc(s.ball.x, s.ball.y, 2, 0, Math.PI * 2); c.fill();
    this.gfx.panel(250, 66, 140, 40, '', '#ffee00');
    this.gfx.glowText(`${s.scoreP} x ${s.scoreA}`, 320, 94, 18, '#ffee00', 'center');
    this.gfx.text('Setas movem o botão   ESPAÇO chuta   Tab troca', 320, 456, 11, '#e0c39c', 'center');
};
