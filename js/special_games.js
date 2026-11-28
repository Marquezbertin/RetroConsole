/* Original board, sport and adventure modes for the Retro Console. */
class RetroSpecialGames {
    constructor(engine) {
        this.e = engine;
        this.ctx = engine.ctx;
        this.type = '';
        this.s = {};
    }

    init(type) {
        this.type = type;
        const initializers = {
            checkers: () => this.initCheckers(), chess: () => this.initChess(),
            penalty: () => this.initPenalty(), solitaire: () => this.initSolitaire(),
            domino: () => this.initDomino(), crossword: () => this.initCrossword(),
            ludo: () => this.initLudo(), basketball: () => this.initBasketball(),
            volleyball: () => this.initVolleyball(), adventure: () => this.initAdventure(),
            battleship: () => this.initBattleship(), memory: () => this.initMemory(),
            bowling: () => this.initBowling()
        };
        initializers[type]();
    }

    update(dt) {
        const updates = {
            checkers: () => this.updateCheckers(), chess: () => this.updateChess(),
            penalty: () => this.updatePenalty(dt), solitaire: () => this.updateSolitaire(),
            domino: () => this.updateDomino(), crossword: () => this.updateCrossword(),
            ludo: () => this.updateLudo(), basketball: () => this.updateBasketball(dt),
            volleyball: () => this.updateVolleyball(dt), adventure: () => this.updateAdventure(dt),
            battleship: () => this.updateBattleship(), memory: () => this.updateMemory(dt),
            bowling: () => this.updateBowling(dt)
        };
        updates[this.type]();
    }

    render() {
        this.ctx.fillStyle = '#090d18';
        this.ctx.fillRect(0, 0, this.e.width, this.e.height);
        const renders = {
            checkers: () => this.renderCheckers(), chess: () => this.renderChess(),
            penalty: () => this.renderPenalty(), solitaire: () => this.renderSolitaire(),
            domino: () => this.renderDomino(), crossword: () => this.renderCrossword(),
            ludo: () => this.renderLudo(), basketball: () => this.renderBasketball(),
            volleyball: () => this.renderVolleyball(), adventure: () => this.renderAdventure(),
            battleship: () => this.renderBattleship(), memory: () => this.renderMemory(),
            bowling: () => this.renderBowling()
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
        this.text(hint, 320, 465, 16, '#d8ddec', 'center');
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
    square(r, c, x, y, size, fill, selected = false) {
        this.ctx.fillStyle = fill;
        this.ctx.fillRect(x + c * size, y + r * size, size, size);
        if (selected) {
            this.ctx.strokeStyle = '#00f0ff'; this.ctx.lineWidth = 3;
            this.ctx.strokeRect(x + c * size + 2, y + r * size + 2, size - 4, size - 4);
        }
    }

    initCheckers() {
        const board = Array.from({ length: 8 }, () => Array(8).fill(null));
        for (let r = 0; r < 3; r++) for (let c = 0; c < 8; c++) if ((r + c) % 2) board[r][c] = 'b';
        for (let r = 5; r < 8; r++) for (let c = 0; c < 8; c++) if ((r + c) % 2) board[r][c] = 'r';
        this.s = { board, row: 6, col: 1, selected: null, cpuWait: 0 };
    }
    checkerMoves(side, board = this.s.board) {
        const moves = [];
        const captures = [];
        for (let r = 0; r < 8; r++) for (let c = 0; c < 8; c++) {
            const piece = board[r][c];
            if (!piece || piece.toLowerCase() !== side) continue;
            const dirs = piece === piece.toUpperCase() ? [-1, 1] : [side === 'r' ? -1 : 1];
            for (const dr of dirs) for (const dc of [-1, 1]) {
                const nr = r + dr, nc = c + dc;
                if (nr >= 0 && nr < 8 && nc >= 0 && nc < 8 && !board[nr][nc]) moves.push({ from:[r,c], to:[nr,nc] });
                const jr = r + dr * 2, jc = c + dc * 2;
                if (jr >= 0 && jr < 8 && jc >= 0 && jc < 8 && board[nr]?.[nc] && board[nr][nc].toLowerCase() !== side && !board[jr][jc]) captures.push({ from:[r,c], to:[jr,jc], take:[nr,nc] });
            }
        }
        return captures.length ? captures : moves;
    }
    applyCheckerMove(move) {
        const board = this.s.board;
        const [fromRow, fromCol] = move.from;
        const [toRow, toCol] = move.to;
        const piece = board[fromRow]?.[fromCol];
        if (!piece || board[toRow]?.[toCol]) return false;
        if (move.take) {
            const [takeRow, takeCol] = move.take;
            const captured = board[takeRow]?.[takeCol];
            if (!captured || captured.toLowerCase() === piece.toLowerCase()) return false;
        }

        // Monta a jogada em uma copia e troca o tabuleiro de uma vez para
        // que origem, destino e captura nunca fiquem em estados parciais.
        const next = board.map(row => row.slice());
        next[fromRow][fromCol] = null;
        if (move.take) next[move.take[0]][move.take[1]] = null;
        next[toRow][toCol] = piece;
        if (piece === 'r' && toRow === 0) next[toRow][toCol] = 'R';
        if (piece === 'b' && toRow === 7) next[toRow][toCol] = 'B';
        this.s.board = next;
        if (move.take && piece.toLowerCase() === 'r') this.e.addScore(100);
        return true;
    }
    updateCheckers() {
        const s = this.s;
        this.moveCursor(s, 8, 8);
        if (this.pressed('Space')) {
            if (!s.selected) {
                if (s.board[s.row][s.col]?.toLowerCase() === 'r') s.selected = { row:s.row, col:s.col };
            } else {
                const move = this.checkerMoves('r').find(m => m.from[0] === s.selected.row && m.from[1] === s.selected.col && m.to[0] === s.row && m.to[1] === s.col);
                if (move) {
                    this.applyCheckerMove(move); s.selected = null;
                    if (!this.checkerMoves('b').length) { this.winPhase(800); return; }
                    const cpuMoves = this.checkerMoves('b');
                    const cpuMove = cpuMoves[Math.floor(Math.random() * cpuMoves.length)];
                    this.applyCheckerMove(cpuMove);
                    if (!this.checkerMoves('r').length) this.loseRound();
                } else if (s.board[s.row][s.col]?.toLowerCase() === 'r') s.selected = { row:s.row, col:s.col };
                else s.selected = null;
            }
        }
    }
    renderCheckers() {
        const s = this.s, x0 = 144, y0 = 58, size = 44;
        this.panel('DAMAS', 'Direcional escolhe a casa • A seleciona/move • capture para avançar');
        for (let r = 0; r < 8; r++) for (let c = 0; c < 8; c++) {
            const selected = s.row === r && s.col === c;
            this.square(r,c,x0,y0,size,(r+c)%2 ? '#73563d' : '#e8d8b7',selected);
            const piece = s.board[r][c];
            if (piece) {
                this.ctx.beginPath(); this.ctx.arc(x0+c*size+22,y0+r*size+22,15,0,Math.PI*2);
                this.ctx.fillStyle = piece.toLowerCase()==='r' ? '#d9474b' : '#252b3b'; this.ctx.fill();
                if (piece===piece.toUpperCase()) this.text('K',x0+c*size+22,y0+r*size+28,17,'#ffe85c','center');
            }
        }
        this.text('SUAS PEÇAS',190,438,16,'#ff7777'); this.text('COMPUTADOR',390,438,16,'#c9d3e8');
    }

    initChess() {
        const back = ['R','N','B','Q','K','B','N','R'];
        const board = Array.from({ length:8 }, () => Array(8).fill(null));
        for (let c=0;c<8;c++) { board[0][c]=back[c].toLowerCase(); board[1][c]='p'; board[6][c]='P'; board[7][c]=back[c]; }
        this.s = { board, row:6, col:4, selected:null };
    }
    chessPseudo(board,r,c,attacksOnly=false) {
        const piece=board[r][c]; if(!piece)return [];
        const team=piece===piece.toUpperCase()?'w':'b', kind=piece.toUpperCase(), moves=[];
        const add=(rr,cc)=>{if(rr<0||rr>7||cc<0||cc>7)return false;const target=board[rr][cc];if(attacksOnly){moves.push([rr,cc]);return !target}if(!target||((target===target.toUpperCase()?'w':'b')!==team)){if(target?.toUpperCase()!=='K')moves.push([rr,cc])}return !target};
        if(kind==='P'){
            const d=team==='w'?-1:1;
            if(attacksOnly){for(const dc of [-1,1])if(r+d>=0&&r+d<8&&c+dc>=0&&c+dc<8)moves.push([r+d,c+dc]);return moves}
            if(r+d>=0&&r+d<8&&!board[r+d][c]){moves.push([r+d,c]);if((team==='w'?r===6:r===1)&&!board[r+2*d][c])moves.push([r+2*d,c])}
            for(const dc of [-1,1])if(r+d>=0&&r+d<8&&c+dc>=0&&c+dc<8&&board[r+d][c+dc]&&(board[r+d][c+dc]===board[r+d][c+dc].toUpperCase()?'w':'b')!==team&&board[r+d][c+dc].toUpperCase()!=='K')moves.push([r+d,c+dc]);
            return moves;
        }
        if(kind==='N'){for(const [dr,dc] of [[-2,-1],[-2,1],[-1,-2],[-1,2],[1,-2],[1,2],[2,-1],[2,1]])add(r+dr,c+dc);return moves}
        if(kind==='K'){for(let dr=-1;dr<=1;dr++)for(let dc=-1;dc<=1;dc++)if(dr||dc)add(r+dr,c+dc);return moves}
        const dirs=[];
        if(['B','Q'].includes(kind))dirs.push([-1,-1],[-1,1],[1,-1],[1,1]);
        if(['R','Q'].includes(kind))dirs.push([-1,0],[1,0],[0,-1],[0,1]);
        for(const [dr,dc] of dirs){let rr=r+dr,cc=c+dc;while(rr>=0&&rr<8&&cc>=0&&cc<8){const clear=add(rr,cc);if(!clear)break;rr+=dr;cc+=dc}}
        return moves;
    }
    chessAttacked(board,r,c,by) {
        for(let rr=0;rr<8;rr++)for(let cc=0;cc<8;cc++){const p=board[rr][cc];if(p&&(p===p.toUpperCase()?'w':'b')===by&&this.chessPseudo(board,rr,cc,true).some(([a,b])=>a===r&&b===c))return true}
        return false;
    }
    chessLegal(board,r,c) {
        const p=board[r][c];if(!p)return[];const team=p===p.toUpperCase()?'w':'b', enemy=team==='w'?'b':'w';
        return this.chessPseudo(board,r,c).filter(([rr,cc])=>{const copy=board.map(row=>row.slice());copy[rr][cc]=copy[r][c];copy[r][c]=null;if(copy[rr][cc].toUpperCase()==='P'&&(rr===0||rr===7))copy[rr][cc]=team==='w'?'Q':'q';let kr=-1,kc=-1;for(let y=0;y<8;y++)for(let x=0;x<8;x++)if(copy[y][x]===(team==='w'?'K':'k')){kr=y;kc=x}return kr>=0&&!this.chessAttacked(copy,kr,kc,enemy)});
    }
    chessAllLegal(board,team){const all=[];for(let r=0;r<8;r++)for(let c=0;c<8;c++){const p=board[r][c];if(p&&(p===p.toUpperCase()?'w':'b')===team)for(const [rr,cc] of this.chessLegal(board,r,c))all.push({from:[r,c],to:[rr,cc]})}return all}
    playChessMove(move) {
        const b=this.s.board,p=b[move.from[0]][move.from[1]];
        b[move.to[0]][move.to[1]]=p;b[move.from[0]][move.from[1]]=null;
        if(p.toUpperCase()==='P'&&(move.to[0]===0||move.to[0]===7))b[move.to[0]][move.to[1]]=p==='P'?'Q':'q';
    }
    finishChessRound(won) { if(won)this.winPhase(1500);else this.loseRound(); }
    updateChess() {
        const s=this.s;this.moveCursor(s,8,8);
        if(!this.pressed('Space'))return;
        const here=s.board[s.row][s.col];
        if(!s.selected){if(here&&here===here.toUpperCase()&&this.chessLegal(s.board,s.row,s.col).length)s.selected={r:s.row,c:s.col};return}
        const moves=this.chessLegal(s.board,s.selected.r,s.selected.c);
        if(moves.some(([r,c])=>r===s.row&&c===s.col)){
            this.playChessMove({from:[s.selected.r,s.selected.c],to:[s.row,s.col]});s.selected=null;
            const replies=this.chessAllLegal(s.board,'b');if(!replies.length){this.finishChessRound(true);return}
            const scored=replies.map(m=>({...m,score:s.board[m.to[0]][m.to[1]]?2:Math.random()})).sort((a,b)=>b.score-a.score);
            this.playChessMove(scored[0]);
            if(!this.chessAllLegal(s.board,'w').length)this.finishChessRound(false);
        }else if(here&&here===here.toUpperCase())s.selected={r:s.row,c:s.col};else s.selected=null;
    }
    renderChess() {
        const s=this.s,x0=144,y0=58,size=44;this.panel('XADREZ','Direcional escolhe • A seleciona/move • xeque-mate vence a partida');
        for(let r=0;r<8;r++)for(let c=0;c<8;c++){const sel=s.row===r&&s.col===c;this.square(r,c,x0,y0,size,(r+c)%2?'#6c8767':'#e5dfc9',sel);const p=s.board[r][c];if(p){this.text(p.toUpperCase(),x0+c*size+22,y0+r*size+30,27,p===p.toUpperCase()?'#fff':'#172130','center');if(s.selected?.r===r&&s.selected?.c===c){this.ctx.strokeStyle='#ffe85c';this.ctx.lineWidth=3;this.ctx.strokeRect(x0+c*size+5,y0+r*size+5,size-10,size-10)}}}
        this.text('SEM ROQUE OU EN PASSANT',320,438,14,'#b9c4d7','center');
    }

    initPenalty() { this.s={aim:0,power:0.75,shots:0,playerGoals:0,cpuGoals:0,turn:'player',timer:0,keeper:0,last:'',sudden:false}; }
    updatePenalty(dt) {
        const s=this.s;
        if(s.turn==='player'){
            if(this.down('ArrowLeft')||this.down('KeyA'))s.aim=Math.max(-1,s.aim-dt*1.4);
            if(this.down('ArrowRight')||this.down('KeyD'))s.aim=Math.min(1,s.aim+dt*1.4);
            if(this.down('ArrowUp')||this.down('KeyW'))s.power=Math.min(1,s.power+dt*.5);
            if(this.down('ArrowDown')||this.down('KeyS'))s.power=Math.max(.35,s.power-dt*.5);
            if(this.pressed('Space')){
                s.keeper=Math.max(-1,Math.min(1,(Math.random()*1.6-.8)+(Math.random()-.5)*this.e.level*.06));
                const goal=Math.abs(s.aim-s.keeper)>.34&&s.power>.42;
                if(goal){s.playerGoals++;this.e.addScore(100)}
                s.last=goal?'GOL!':'DEFENDEU!';s.turn='result';s.timer=1;
            }
        }else{
            s.timer-=dt;
            if(s.timer<=0&&s.turn==='result'){s.turn='cpu';s.timer=.8}
            else if(s.timer<=0&&s.turn==='cpu'){
                const goal=Math.random()>.42+Math.min(.22,this.e.level*.025);
                if(goal)s.cpuGoals++;
                s.last=goal?'O ADVERSÁRIO MARCOU':'DEFESA DO GOLEIRO';s.turn='cpuResult';s.timer=1;
            }else if(s.timer<=0&&s.turn==='cpuResult'){
                s.shots++;if(s.shots>=5&&!s.sudden){if(s.playerGoals>s.cpuGoals){this.winPhase(500);return}if(s.playerGoals<s.cpuGoals){this.loseRound();return}s.sudden=true}
                if(s.sudden&&s.playerGoals!==s.cpuGoals){if(s.playerGoals>s.cpuGoals)this.winPhase(500);else this.loseRound();return}
                s.turn='player';s.aim=0;s.power=.75;
            }
        }
    }
    renderPenalty(){const s=this.s;this.panel('DISPUTA DE PÊNALTIS','Direcional mira e regula força • A chuta');this.ctx.fillStyle='#1b8b4b';this.ctx.fillRect(0,90,640,330);this.ctx.fillStyle='#e8e8e8';this.ctx.fillRect(220,105,200,8);this.ctx.fillRect(230,113,8,48);this.ctx.fillRect(402,113,8,48);this.text('GOL',320,145,20,'#fff','center');this.ctx.fillStyle='#ffe85c';this.ctx.fillRect(314+s.aim*80,365,12,12);this.ctx.fillStyle='#44b9ef';this.ctx.fillRect(290+s.keeper*45,250,60,65);this.text(`PLACAR  ${s.playerGoals} x ${s.cpuGoals}`,320,195,28,'#fff','center');this.text(`COBRANÇA ${Math.min(5,s.shots+1)} • FORÇA ${Math.round(s.power*100)}%`,320,230,18,'#fff','center');this.text(s.last,320,305,24,'#ffe85c','center')}

    initBasketball(){this.s={aim:0,power:.7,score:0,target:3+Math.min(6,Math.floor((this.e.level-1)/2)),time:45,ball:null,shots:0,last:''}}
    updateBasketball(dt){const s=this.s;if(s.ball){const b=s.ball;b.vy+=380*dt;b.x+=b.vx*dt;b.y+=b.vy*dt;b.life-=dt;if(Math.abs(b.x-490)<16&&Math.abs(b.y-210)<25&&b.vy>0&&!b.checked){b.checked=true;s.score++;this.e.addScore(3)}if(b.y>455||b.life<=0){s.ball=null;if(s.score>=s.target){this.winPhase(400);return}}}else{if(this.down('ArrowLeft')||this.down('KeyA'))s.aim=Math.max(-.8,s.aim-dt);if(this.down('ArrowRight')||this.down('KeyD'))s.aim=Math.min(.8,s.aim+dt);if(this.down('ArrowUp')||this.down('KeyW'))s.power=Math.min(1,s.power+dt*.45);if(this.down('ArrowDown')||this.down('KeyS'))s.power=Math.max(.35,s.power-dt*.45);if(this.pressed('Space')){s.shots++;s.ball={x:115,y:390,vx:520+s.aim*140,vy:-350-s.power*50,life:2.4,checked:false}}s.time-=dt;if(s.time<=0){if(s.score>=s.target)this.winPhase(400);else this.loseRound()}}}
    renderBasketball(){const s=this.s;this.panel('BASQUETE 3 PONTOS','Esquerda/Direita mira • Cima/Baixo força • A arremessa');this.ctx.fillStyle='#b66a32';this.ctx.fillRect(0,360,640,120);this.ctx.strokeStyle='#fff';this.ctx.lineWidth=4;this.ctx.beginPath();this.ctx.arc(490,210,24,0,Math.PI*2);this.ctx.stroke();this.ctx.fillRect(510,165,6,70);this.ctx.beginPath();this.ctx.moveTo(180,390);this.ctx.lineTo(490,210);this.ctx.stroke();this.ctx.fillStyle='#ff9e28';this.ctx.beginPath();const x=s.ball?s.ball.x:115,y=s.ball?s.ball.y:390;this.ctx.arc(x,y,11,0,Math.PI*2);this.ctx.fill();this.text(`CESTAS ${s.score}/${s.target}`,320,75,25,'#fff','center');this.text(`TEMPO ${Math.ceil(s.time)}s  •  ARREMESSOS ${s.shots}`,320,105,18,'#fff','center');this.text(s.last,490,260,16,'#ffe85c','center')}

    initVolleyball(){this.s={px:100,py:365,cpuX:535,ball:{x:320,y:180,vx:110,vy:0},pScore:0,cScore:0,hit:false,serve:0}}
    updateVolleyball(dt){const s=this.s,b=s.ball;if(this.down('ArrowLeft')||this.down('KeyA'))s.px=Math.max(35,s.px-240*dt);if(this.down('ArrowRight')||this.down('KeyD'))s.px=Math.min(285,s.px+240*dt);s.cpuX+=(b.x-s.cpuX)*Math.min(1,dt*(2+this.e.level*.15));b.vy+=420*dt;b.x+=b.vx*dt;b.y+=b.vy*dt;if(this.pressed('Space')&&Math.hypot(b.x-s.px,b.y-s.py)<100){b.vx=240;b.vy=-390;this.e.addScore(10);s.hit=true}else if(Math.hypot(b.x-s.cpuX,b.y-365)<72&&b.x>320){b.vx=-210;b.vy=-360;s.hit=false}if(b.x<320&&b.x>285&&b.y>210){b.vx=-Math.abs(b.vx)}if(b.x>320&&b.x<355&&b.y>210){b.vx=Math.abs(b.vx)}if(b.y>420){if(b.x<320)s.cScore++;else{s.pScore++;this.e.addScore(100)}s.ball={x:320,y:170,vx:s.pScore>s.cScore?-100:100,vy:-80};if(s.pScore>=5){this.winPhase(700);return}if(s.cScore>=5){this.loseRound();return}}if(b.x<15||b.x>625)b.vx*=-1}
    renderVolleyball(){const s=this.s;this.panel('VÔLEI NEON','Esquerda/Direita move • A rebate perto da bola');this.ctx.fillStyle='#d2a46d';this.ctx.fillRect(0,300,640,180);this.ctx.fillStyle='#fff';this.ctx.fillRect(316,180,8,230);for(let y=190;y<300;y+=16)this.ctx.fillRect(300,y,40,2);this.ctx.fillStyle='#23d8ff';this.ctx.fillRect(s.px-20,s.py-55,40,55);this.ctx.fillStyle='#ff6376';this.ctx.fillRect(s.cpuX-20,310,40,55);this.ctx.fillStyle='#ffe85c';this.ctx.beginPath();this.ctx.arc(s.ball.x,s.ball.y,12,0,Math.PI*2);this.ctx.fill();this.text(`${s.pScore}  -  ${s.cScore}`,320,80,34,'#fff','center')}

    initBowling(){this.s={frame:1,roll:0,aim:0,power:.7,pins:10,total:0,timer:0,ball:null,last:0}}
    updateBowling(dt){const s=this.s;if(s.ball){s.timer-=dt;if(s.timer<=0){const scatter=Math.abs(s.aim)*3+(1-s.power)*3;const fallen=Math.max(0,Math.min(s.pins,Math.round(s.power*7+Math.random()*4-scatter)));s.last=fallen;s.pins-=fallen;s.total+=fallen===10&&s.roll===0?20:fallen;if(fallen===10||s.roll===1){s.frame++;s.roll=0;s.pins=10}else s.roll++;s.ball=null;if(s.frame>10){if(s.total>=Math.max(75,100+(this.e.level-1)*8))this.winPhase(s.total);else this.loseRound()}}return}if(this.down('ArrowLeft')||this.down('KeyA'))s.aim=Math.max(-1,s.aim-dt);if(this.down('ArrowRight')||this.down('KeyD'))s.aim=Math.min(1,s.aim+dt);if(this.down('ArrowUp')||this.down('KeyW'))s.power=Math.min(1,s.power+dt*.5);if(this.down('ArrowDown')||this.down('KeyS'))s.power=Math.max(.3,s.power-dt*.5);if(this.pressed('Space')){s.ball={x:320,y:380};s.timer=1.1}}
    renderBowling(){const s=this.s;this.panel('BOLICHE 10 PINOS','Esquerda/Direita mira • Cima/Baixo força • A lança');this.ctx.fillStyle='#633f2e';this.ctx.beginPath();this.ctx.moveTo(190,130);this.ctx.lineTo(450,130);this.ctx.lineTo(560,440);this.ctx.lineTo(80,440);this.ctx.closePath();this.ctx.fill();this.ctx.fillStyle='#fff';for(let i=0;i<s.pins;i++){const row=Math.floor(Math.sqrt(i*2)),col=i-row*(row+1)/2;this.ctx.beginPath();this.ctx.arc(320+(col-row/2)*25,155+row*25,8,0,Math.PI*2);this.ctx.fill()}this.ctx.fillStyle='#42d9ff';this.ctx.beginPath();this.ctx.arc(s.ball?320+s.aim*130:320,380,15,0,Math.PI*2);this.ctx.fill();this.text(`QUADRO ${Math.min(10,s.frame)}  •  PONTOS ${s.total}`,320,85,24,'#fff','center');this.text(`Pinos derrubados: ${s.last}`,320,115,18,'#ffe85c','center')}

    makeDeck(){const deck=[];for(const suit of ['♠','♥','♦','♣'])for(let rank=1;rank<=13;rank++)deck.push({suit,rank,red:suit==='♥'||suit==='♦',face:true});for(let i=deck.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[deck[i],deck[j]]=[deck[j],deck[i]]}return deck}
    cardFace(card){return card?`${card.rank===1?'A':card.rank===11?'J':card.rank===12?'Q':card.rank===13?'K':card.rank}${card.suit}`:'   '}

    initDomino(){const tiles=[];for(let a=0;a<=6;a++)for(let b=a;b<=6;b++)tiles.push([a,b]);for(let i=tiles.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[tiles[i],tiles[j]]=[tiles[j],tiles[i]]}this.s={hand:tiles.splice(0,7),cpu:tiles.splice(0,7),stock:tiles,ends:null,chain:[],cursor:0,side:'right',cpuMessage:''}}
    dominoCan(tile,end){return !end||tile[0]===end||tile[1]===end}
    dominoPlace(tile,side){const s=this.s;if(!s.ends){s.ends=[tile[0],tile[1]];s.chain=[tile];return true}const idx=side==='left'?0:1,end=s.ends[idx];if(tile[0]!==end&&tile[1]!==end)return false;const placed=tile[0]===end?[tile[1],tile[0]]:[tile[0],tile[1]];s.ends[idx]=placed[0];if(side==='left')s.chain.unshift(placed);else s.chain.push(placed);return true}
    dominoRound(){const s=this.s;if(!s.hand.length){this.winPhase(700);return true}if(!s.stock.length&&s.cpu.every(t=>!this.dominoCan(t,s.ends?.[0])&&!this.dominoCan(t,s.ends?.[1]))){this.loseRound();return true}return false}
    updateDomino(){const s=this.s;this.moveCursor(s,1,Math.max(1,s.hand.length));if(this.pressed('ArrowUp')||this.pressed('KeyW'))s.side='left';if(this.pressed('ArrowDown')||this.pressed('KeyS'))s.side='right';if(!this.pressed('Space'))return;if(s.cursor>=s.hand.length)s.cursor=Math.max(0,s.hand.length-1);if(!s.hand.length)return;const tile=s.hand[s.cursor];if(this.dominoPlace(tile,s.side)){s.hand.splice(s.cursor,1);this.e.addScore((tile[0]+tile[1])*5);if(this.dominoRound())return;let moves=s.cpu.filter(t=>this.dominoCan(t,s.ends[0])||this.dominoCan(t,s.ends[1]));while(!moves.length&&s.stock.length){s.cpu.push(s.stock.pop());moves=s.cpu.filter(t=>this.dominoCan(t,s.ends[0])||this.dominoCan(t,s.ends[1]))}if(moves.length){const cpu=moves[Math.floor(Math.random()*moves.length)];this.dominoPlace(cpu,this.dominoCan(cpu,s.ends[0])?'left':'right');s.cpu.splice(s.cpu.indexOf(cpu),1)}if(this.dominoRound())return;s.cursor=Math.min(s.cursor,s.hand.length-1)}else if(s.stock.length){s.hand.push(s.stock.pop());s.cursor=s.hand.length-1}else{const playable=s.hand.some(t=>this.dominoCan(t,s.ends[0])||this.dominoCan(t,s.ends[1]));if(!playable)this.loseRound()}}
    renderDomino(){const s=this.s;this.panel('DOMINÓ','Direcional escolhe peça • Cima/Baixo escolhe ponta • A joga ou compra');this.text(`COMPUTADOR: ${s.cpu.length} peças`,320,75,20,'#ff8294','center');this.text(s.ends?`PONTAS ${s.ends[0]}  |  ${s.ends[1]}`:'Abra a rodada com qualquer peça',320,190,24,'#fff','center');this.text(`MESA: ${s.chain.length} peças`,320,225,19,'#d9e2f2','center');for(let i=0;i<s.hand.length;i++){const x=36+i*80,sel=i===s.cursor;this.ctx.fillStyle=sel?'#ffe85c':'#f2ead8';this.ctx.fillRect(x,330,72,48);this.ctx.strokeStyle='#182033';this.ctx.strokeRect(x,330,72,48);this.text(`${s.hand[i][0]}  |  ${s.hand[i][1]}`,x+36,360,19,'#182033','center')}this.text(`PONTA: ${s.side==='left'?'ESQUERDA':'DIREITA'} • ${s.stock.length} no monte`,320,405,17,'#ffe85c','center')}

    initCrossword(){const puzzles=[{words:[{r:2,c:2,d:'a',a:'CASA',cl:'Lugar onde moramos'},{r:2,c:4,d:'d',a:'SOM',cl:'Pode ser ouvido'}]},{words:[{r:2,c:2,d:'a',a:'LUA',cl:'Satélite natural da Terra'},{r:2,c:3,d:'d',a:'UVA',cl:'Fruta usada para fazer suco'}]},{words:[{r:2,c:2,d:'a',a:'GATO',cl:'Animal que mia'},{r:2,c:4,d:'d',a:'TREM',cl:'Veículo que anda sobre trilhos'}]}];const puzzle=puzzles[(this.e.level-1)%puzzles.length],solution=Array.from({length:9},()=>Array(9).fill(null));for(const w of puzzle.words)for(let i=0;i<w.a.length;i++)solution[w.r+(w.d==='d'?i:0)][w.c+(w.d==='a'?i:0)]=w.a[i];this.s={puzzle,solution,letters:Array.from({length:9},()=>Array(9).fill('')),row:2,col:2}}
    updateCrossword(){const s=this.s;if(this.pressed('ArrowLeft')&&!this.e.keyboardKeys.KeyA)s.col=(s.col+8)%9;if(this.pressed('ArrowRight')&&!this.e.keyboardKeys.KeyD)s.col=(s.col+1)%9;if(this.pressed('ArrowUp')&&!this.e.keyboardKeys.KeyW)s.row=(s.row+8)%9;if(this.pressed('ArrowDown')&&!this.e.keyboardKeys.KeyS)s.row=(s.row+1)%9;const code=Array.from({length:26},(_,i)=>`Key${String.fromCharCode(65+i)}`).find(k=>this.pressed(k));if(code&&s.solution[s.row][s.col])s.letters[s.row][s.col]=code.slice(3);if(this.pressed('Space')&&s.solution[s.row][s.col]){const current=s.letters[s.row][s.col];s.letters[s.row][s.col]=current?String.fromCharCode((current.charCodeAt(0)-64)%26+65):'A'}let complete=true;for(let r=0;r<9;r++)for(let c=0;c<9;c++)if(s.solution[r][c]&&s.solution[r][c]!==s.letters[r][c])complete=false;if(complete)this.winPhase(600)}
    renderCrossword(){const s=this.s;this.panel('PALAVRAS CRUZADAS','Teclado digita letras • Direcional move • A troca a letra no controle');const x0=225,y0=70,size=34;for(let r=0;r<9;r++)for(let c=0;c<9;c++){const answer=s.solution[r][c],x=x0+c*size,y=y0+r*size;if(answer){this.ctx.fillStyle='#f0ead9';this.ctx.fillRect(x,y,size-2,size-2);if(s.row===r&&s.col===c){this.ctx.strokeStyle='#00dff0';this.ctx.lineWidth=3;this.ctx.strokeRect(x+1,y+1,size-4,size-4)}this.text(s.letters[r][c],x+size/2,y+24,18,'#192438','center')}}this.text('HORIZONTAL',30,110,18,'#ffe85c');this.text(s.puzzle.words[0].cl,30,138,16,'#fff');this.text('VERTICAL',30,200,18,'#ffe85c');this.text(s.puzzle.words[1].cl,30,228,16,'#fff')}

    initLudo(){this.s={human:[-1,-1,-1,-1],cpu:[-1,-1,-1,-1],cursor:0,dice:0,turn:'human',message:'Tire 6 para sair da base'} }
    ludoLegal(team,dice){return this.s[team].map((p,i)=>({p,i})).filter(x=>x.p<28&&(x.p>=0||dice===6)&&x.p+dice<=28)}
    ludoStep(){const s=this.s;let die=Math.floor(Math.random()*6)+1;s.dice=die;const legal=this.ludoLegal('human',die);if(!legal.length){s.turn='cpu';s.dice=0;this.ludoCpu();return}if(!legal.some(x=>x.i===s.cursor))s.cursor=legal[0].i}
    ludoMove(team,index,die){const s=this.s,p=s[team];if(p[index]<0)p[index]=0;else p[index]+=die;if(p[index]<28){const opponent=team==='human'?'cpu':'human';for(let i=0;i<4;i++)if(s[opponent][i]===p[index])s[opponent][i]=-1}}
    ludoCpu(){const s=this.s,dice=Math.floor(Math.random()*6)+1,legal=this.ludoLegal('cpu',dice);if(legal.length){const move=legal[Math.floor(Math.random()*legal.length)];this.ludoMove('cpu',move.i,dice)}if(s.cpu.every(p=>p===28)){this.loseRound();return}s.turn='human';s.dice=0}
    updateLudo(){const s=this.s;if(s.turn==='cpu'){this.ludoCpu();return}if(this.pressed('ArrowLeft')||this.pressed('KeyA'))s.cursor=(s.cursor+3)%4;if(this.pressed('ArrowRight')||this.pressed('KeyD'))s.cursor=(s.cursor+1)%4;if(this.pressed('Space')){if(!s.dice){this.ludoStep();return}const legal=this.ludoLegal('human',s.dice);if(legal.some(x=>x.i===s.cursor)){this.ludoMove('human',s.cursor,s.dice);if(s.human.every(p=>p===28)){this.winPhase(1000);return}s.turn='cpu';s.dice=0}}}
    ludoPath(){return [[120,120],[180,120],[240,120],[300,120],[360,120],[420,120],[480,120],[520,160],[520,220],[520,280],[520,340],[520,400],[480,440],[420,440],[360,440],[300,440],[240,440],[180,440],[120,440],[80,400],[80,340],[80,280],[80,220],[80,160],[120,160],[180,160],[240,160],[300,160]]}
    renderLudo(){const s=this.s,path=this.ludoPath();this.panel('LUDO • CORRIDA DOS PEÕES','A lança o dado • Esquerda/Direita escolhe peça • A move');for(let i=0;i<path.length;i++){this.ctx.fillStyle='#ede6d5';this.ctx.beginPath();this.ctx.arc(path[i][0],path[i][1],18,0,Math.PI*2);this.ctx.fill();this.ctx.strokeStyle='#445';this.ctx.stroke()}for(let team=0;team<2;team++)for(let i=0;i<4;i++){const p=s[team?'cpu':'human'][i],pos=p<0?[team?555:45,team?70:410+i*15]:p>=28?[320+(i%2)*18,275+Math.floor(i/2)*18]:path[p];this.ctx.fillStyle=team?'#f05a68':'#37c7f0';this.ctx.beginPath();this.ctx.arc(pos[0]+(i%2)*8,pos[1]+Math.floor(i/2)*8,9,0,Math.PI*2);this.ctx.fill()}this.text(`DADO ${s.dice||'—'}  •  PEÃO ${s.cursor+1}`,320,250,28,'#ffe85c','center');this.text(s.message,320,285,18,'#fff','center')}

    initAdventure(){const rows=8,cols=12,map=Array.from({length:rows},(_,r)=>Array.from({length:cols},(_,c)=>r===0||c===0||r===rows-1||c===cols-1?'#':'.'));for(const [r,c]of [[1,4],[2,4],[3,4],[4,7],[5,7],[2,9],[3,9]])map[r][c]='#';const keys=[[6,2],[1,9],[5,10]].slice(0,Math.min(3,1+Math.floor((this.e.level-1)/2)));this.s={map,rows,cols,x:1,y:1,keys,got:0,exit:[10,6],enemies:[[8,2],[2,8]],enemyTimer:1}}
    updateAdventure(dt){const s=this.s;let nx=s.x,ny=s.y;if(this.pressed('ArrowLeft')||this.pressed('KeyA'))nx--;if(this.pressed('ArrowRight')||this.pressed('KeyD'))nx++;if(this.pressed('ArrowUp')||this.pressed('KeyW'))ny--;if(this.pressed('ArrowDown')||this.pressed('KeyS'))ny++;if(s.map[ny]?.[nx]==='.') {s.x=nx;s.y=ny;const idx=s.keys.findIndex(([r,c])=>r===ny&&c===nx);if(idx>=0){s.keys.splice(idx,1);s.got++;this.e.addScore(100)}}s.enemyTimer-=dt;if(s.enemyTimer<=0){s.enemyTimer=Math.max(.35,1.1-this.e.level*.04);for(const enemy of s.enemies){const choices=[[enemy[0]+Math.sign(s.y-enemy[0]),enemy[1]],[enemy[0],enemy[1]+Math.sign(s.x-enemy[1])]].filter(([r,c])=>s.map[r]?.[c]==='.');if(choices.length){const m=choices[Math.floor(Math.random()*choices.length)];enemy[0]=m[0];enemy[1]=m[1]}if(enemy[0]===s.y&&enemy[1]===s.x){this.e.loseLife();if(!this.e.gameOver)this.initAdventure();return}}}if(s.y===s.exit[1]&&s.x===s.exit[0]&&s.got>=Math.min(3,1+Math.floor((this.e.level-1)/2)))this.winPhase(1200)}
    renderAdventure(){const s=this.s,x0=112,y0=76,size=40;this.panel('TEMPLO PERDIDO','Setas movem • recolha as chaves e encontre a porta');for(let r=0;r<s.rows;r++)for(let c=0;c<s.cols;c++){this.ctx.fillStyle=s.map[r][c]==='#'?'#53616c':'#172a32';this.ctx.fillRect(x0+c*size,y0+r*size,size-2,size-2)}for(const [r,c]of s.keys){this.text('◆',x0+c*size+20,y0+r*size+27,22,'#ffe85c','center')}this.text('▣',x0+s.exit[0]*size+20,y0+s.exit[1]*size+28,25,s.got>=Math.min(3,1+Math.floor((this.e.level-1)/2))?'#54ffad':'#8d8d8d','center');for(const [r,c]of s.enemies)this.text('☠',x0+c*size+20,y0+r*size+27,22,'#ff6476','center');this.text('◆ '+s.got+'/'+Math.min(3,1+Math.floor((this.e.level-1)/2)),320,430,18,'#ffe85c','center')}

    initBattleship(){const enemy=new Set(),player=new Set();while(enemy.size<5)enemy.add(Math.floor(Math.random()*36));while(player.size<5)player.add(Math.floor(Math.random()*36));this.s={row:0,col:0,enemy,player,shots:new Set(),cpuShots:new Set(),hits:0}}
    updateBattleship(){const s=this.s;this.moveCursor(s,6,6);if(!this.pressed('Space'))return;const cell=s.row*6+s.col;if(s.shots.has(cell))return;s.shots.add(cell);if(s.enemy.has(cell)){s.hits++;this.e.addScore(150);if(s.hits===s.enemy.size){this.winPhase(800);return}}let target;do{target=Math.floor(Math.random()*36)}while(s.cpuShots.has(target)&&s.cpuShots.size<36);s.cpuShots.add(target);if(s.player.has(target)){this.e.loseLife();if(this.e.gameOver)return}}
    renderBattleship(){const s=this.s;this.panel('BATALHA NAVAL','Direcional mira na frota rival • A dispara');const x0=92,y0=110,size=44;this.text('RADAR INIMIGO',225,85,18,'#ffe85c','center');for(let r=0;r<6;r++)for(let c=0;c<6;c++){const i=r*6+c;this.square(r,c,x0,y0,size,s.shots.has(i)?(s.enemy.has(i)?'#e84d63':'#26485d'):'#1c3448',s.row===r&&s.col===c);if(s.shots.has(i))this.text(s.enemy.has(i)?'X':'•',x0+c*size+22,y0+r*size+28,22,'#fff','center')}const right=370;this.text('SUA FROTA',right+110,85,18,'#ffe85c','center');for(let r=0;r<6;r++)for(let c=0;c<6;c++){const i=r*6+c;this.ctx.fillStyle='#17394d';this.ctx.fillRect(right+c*30, y0+r*30,28,28);if(s.player.has(i))this.ctx.fillStyle='#47b6dc';if(s.player.has(i))this.ctx.fillRect(right+c*30+4,y0+r*30+4,20,20);if(s.cpuShots.has(i))this.text('X',right+c*30+14,y0+r*30+21,17,'#ff6878','center')}this.text(`ACERTOS ${s.hits}/5`,320,410,20,'#fff','center')}

    initMemory(){const pairs=Math.min(12,4+Math.floor((this.e.level-1)/2)),values=Array.from({length:pairs},(_,i)=>i+1).flatMap(v=>[v,v]);for(let i=values.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[values[i],values[j]]=[values[j],values[i]]}this.s={values,rows:Math.ceil(values.length/6),cols:6,revealed:new Set(),matched:new Set(),row:0,col:0,first:null,wait:0}}
    updateMemory(dt){const s=this.s;if(s.wait>0){s.wait-=dt;if(s.wait<=0){if(s.first!==null&&!s.matched.has(s.first))s.revealed.delete(s.first);s.first=null;s.revealed.clear();for(const i of s.matched)s.revealed.add(i)}return}this.moveCursor(s,s.rows,s.cols);const i=s.row*s.cols+s.col;if(i>=s.values.length)return;if(this.pressed('Space')&&!s.matched.has(i)){s.revealed.add(i);if(s.first===null)s.first=i;else if(s.first!==i){if(s.values[s.first]===s.values[i]){s.matched.add(s.first);s.matched.add(i);s.first=null;this.e.addScore(100);if(s.matched.size===s.values.length)this.winPhase(500)}else s.wait=Math.max(.55,1.25-(this.e.level-1)*.04)}}}
    renderMemory(){const s=this.s;this.panel('MEMÓRIA PIXELADA','Direcional move • A revela • encontre todos os pares');const x0=120,y0=75,size=58;for(let i=0;i<s.values.length;i++){const r=Math.floor(i/s.cols),c=i%s.cols,sel=s.row===r&&s.col===c,show=s.revealed.has(i)||s.matched.has(i);this.square(r,c,x0,y0,size,show?'#eee4c9':'#38508b',sel);this.text(show?String.fromCharCode(64+s.values[i]):'?',x0+c*size+29,y0+r*size+39,26,show?'#202b45':'#fff','center')}this.text(`${s.matched.size/2} pares encontrados`,320,425,20,'#ffe85c','center')}

    initSolitaire(){const deck=this.makeDeck(),tableau=[];for(let i=0;i<7;i++){const col=[];for(let j=0;j<=i;j++){const card=deck.pop();card.face=j===i;col.push(card)}tableau.push(col)}this.s={stock:deck,waste:[],tableau,foundation:[[],[],[],[]],cursor:0,selected:null}}
    solitairePile(i){const s=this.s;if(i===0)return s.stock;if(i===1)return s.waste;if(i>=2&&i<9)return s.tableau[i-2];if(i>=9&&i<13)return s.foundation[i-9];return null}
    solitaireTop(i){const pile=this.solitairePile(i);return pile?.[pile.length-1]||null}
    solitaireTryMove(from,to){const source=this.solitairePile(from),target=this.solitairePile(to),card=this.solitaireTop(from);if(!source?.length||!target||!card)return false;if(to>=9){if(from>=9||card.rank!==1&&(!target.length||target.at(-1).suit!==card.suit||target.at(-1).rank!==card.rank-1))return false;target.push(source.pop())}else if(to>=2&&to<9){if(from>=9)return false;const top=target.at(-1);if(!top&&card.rank!==13)return false;if(top&&(card.red===top.red||card.rank!==top.rank-1))return false;target.push(source.pop());if(from>=2&&from<9&&source.length)source.at(-1).face=true}else return false;return true}
    updateSolitaire(){const s=this.s;if(this.pressed('ArrowLeft')||this.pressed('KeyA'))s.cursor=(s.cursor+12)%13;if(this.pressed('ArrowRight')||this.pressed('KeyD'))s.cursor=(s.cursor+1)%13;if(this.pressed('ArrowUp')||this.pressed('KeyW'))s.cursor=(s.cursor+6)%13;if(this.pressed('ArrowDown')||this.pressed('KeyS'))s.cursor=(s.cursor+7)%13;if(!this.pressed('Space'))return;if(s.cursor===0&&!s.selected){if(s.stock.length){for(let i=0;i<(this.e.level===1?1:3)&&s.stock.length;i++){const card=s.stock.pop();card.face=true;s.waste.push(card)}}else if(s.waste.length){s.stock=s.waste.reverse().map(card=>({...card,face:false}));s.waste=[]}return}if(!s.selected){const card=this.solitaireTop(s.cursor);if(card?.face)s.selected=s.cursor;return}if(s.cursor!==s.selected&&this.solitaireTryMove(s.selected,s.cursor)){s.selected=null;const total=s.foundation.reduce((n,p)=>n+p.length,0);if(total===52)this.winPhase(2000)}else s.selected=null}
    renderSolitaire(){const s=this.s;this.panel('PACIÊNCIA • KLONDIKE','Direcional escolhe pilha • A seleciona/move • A no monte compra');const x=[38,102,166,230,294,358,422,486,550,38,102,166,230],y=[72,72,160,160,160,160,160,160,160,72,72,72,72],w=48,h=64;for(let i=0;i<13;i++){const sel=s.cursor===i;this.ctx.strokeStyle=sel?'#00eaff':'#617089';this.ctx.lineWidth=sel?3:1;this.ctx.strokeRect(x[i],y[i],w,h);const card=this.solitaireTop(i);if(card?.face){this.ctx.fillStyle='#f5f0df';this.ctx.fillRect(x[i]+2,y[i]+2,w-4,h-4);this.text(this.cardFace(card),x[i]+5,y[i]+23,15,card.red?'#c42c4c':'#182033')}else if(card){this.ctx.fillStyle='#344e83';this.ctx.fillRect(x[i]+2,y[i]+2,w-4,h-4)}if(i>=2&&i<9){const col=s.tableau[i-2],count=Math.min(5,col.length-1);for(let j=1;j<=count;j++){const c=col[col.length-1-j];this.ctx.fillStyle=c.face?'#f5f0df':'#344e83';this.ctx.fillRect(x[i]+3,y[i]+h+(j-1)*16,w-6,18);if(c.face)this.text(this.cardFace(c),x[i]+5,y[i]+h+14+(j-1)*16,14,c.red?'#c42c4c':'#182033')}}if(s.selected===i){this.ctx.strokeStyle='#ffe85c';this.ctx.lineWidth=3;this.ctx.strokeRect(x[i]+4,y[i]+4,w-8,h-8)}}this.text(`FUNDACOES ${s.foundation.reduce((a,p)=>a+p.length,0)}/52`,320,430,18,'#ffe85c','center')}
}

window.RetroSpecialGames = RetroSpecialGames;
