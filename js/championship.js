/* ==========================================================================
   CAMPEONATOS MODERN PRO
   Copas em fases de grupos + final, varios times, varias ligas com
   dificuldade crescente. Progresso salvo no LocalStorage.
   ========================================================================== */

const RETRO_CHAMPIONSHIP_CONFIG = {
    soccer: {
        gameId: 'modern_soccer',
        label: 'PRO SOCCER',
        sportLabel: 'FUTEBOL',
        hasDraw: true,
        groupSize: 4,
        playerTeam: { id: 'BRA', name: 'BRASIL', short: 'BRA' },
        tiers: [
            { name: 'COPA BRONZE', cpu: ['ARGENTINA', 'CHILE', 'PARAGUAI'] },
            { name: 'LIGA PRATA', cpu: ['ALEMANHA', 'FRANÇA', 'HOLANDA'] },
            { name: 'COPA OURO', cpu: ['ITÁLIA', 'ESPANHA', 'PORTUGAL'] },
            { name: 'MUNDO ÉPICO', cpu: ['BÉLGICA', 'CROÁCIA', 'MARROCOS'] }
        ]
    },
    volley: {
        gameId: 'modern_volley',
        label: 'VOLLEY PRO',
        sportLabel: 'VOLEIBOL',
        hasDraw: false,
        groupSize: 4,
        playerTeam: { id: 'BRA', name: 'BRASIL', short: 'BRA' },
        tiers: [
            { name: 'COPA BRONZE', cpu: ['CHILE', 'PERU', 'URUGUAI'] },
            { name: 'LIGA PRATA', cpu: ['POLÔNIA', 'JAPÃO', 'COREIA'] },
            { name: 'COPA OURO', cpu: ['ITÁLIA', 'RÚSSIA', 'CUBA'] },
            { name: 'MUNDIAL ÉPICO', cpu: ['SÉRVIA', 'PAQUISTÃO', 'EUA'] }
        ]
    },
    basket: {
        gameId: 'modern_basket',
        label: 'SLAM DUNK PRO',
        sportLabel: 'BASQUETE',
        hasDraw: false,
        groupSize: 4,
        playerTeam: { id: 'BRA', name: 'BRASIL', short: 'BRA' },
        tiers: [
            { name: 'RUA BRONZE', cpu: ['CHILE', 'PERU', 'BOLÍVIA'] },
            { name: 'LIGA PRATA', cpu: ['ESPANHA', 'FRANÇA', 'ITÁLIA'] },
            { name: 'NBA OURO', cpu: ['EUA', 'CANADÁ', 'MÉXICO'] },
            { name: 'ALL-STAR ÉPICO', cpu: ['SÉRVIA', 'ESLOVÊNIA', 'LITUÂNIA'] }
        ]
    }
};

/* Round-robin de 4 times (indice 0 = jogador). Todos os pares uma unica vez. */
const RETRO_GROUP_ROUNDS = [
    [[0, 1], [2, 3]],
    [[0, 2], [3, 1]],
    [[0, 3], [1, 2]]
];

class RetroChampionship {
    constructor() {
        this.storageKey = 'retro_championship_v1';
        this.cups = {};
        this.load();
    }

    /* ------------------------------ utilitarios --------------------------- */

    sportOf(gameId) {
        const keys = Object.keys(RETRO_CHAMPIONSHIP_CONFIG);
        for (const key of keys) {
            if (RETRO_CHAMPIONSHIP_CONFIG[key].gameId === gameId) return key;
        }
        return null;
    }

    config(sport) {
        return RETRO_CHAMPIONSHIP_CONFIG[sport];
    }

    clamp(value, min, max) {
        return Math.max(min, Math.min(max, value));
    }

    /* Forca de um time: o jogador e constante, os adversarios crescem com a liga. */
    teamRating(tierIndex, cpuIndex) {
        return 1470 + tierIndex * 35 + cpuIndex * 22;
    }

    /* Probabilidade de vencer um confronto (Elo simples). */
    winProbability(ratingA, ratingB) {
        return 1 / (1 + Math.pow(10, (ratingB - ratingA) / 400));
    }

    /* --------------------------- criação da copa -------------------------- */

    newCup(sport, tierIndex) {
        const cfg = this.config(sport);
        const tier = cfg.tiers[this.clamp(tierIndex, 0, cfg.tiers.length - 1)];
        const teams = [{
            id: cfg.playerTeam.id,
            name: cfg.playerTeam.name,
            short: cfg.playerTeam.short,
            rating: 1520,
            isPlayer: true
        }];
        tier.cpu.forEach((name, index) => {
            teams.push({
                id: name.substring(0, 3).toUpperCase(),
                name: name,
                short: name.substring(0, 3).toUpperCase(),
                rating: this.teamRating(this.clamp(tierIndex, 0, cfg.tiers.length - 1), index),
                isPlayer: false
            });
        });

        const rounds = RETRO_GROUP_ROUNDS.map(round => round.map(pair => ({
            home: pair[0],
            away: pair[1],
            played: false,
            hg: 0,
            ag: 0
        })));

        const cup = {
            sport: sport,
            tierIndex: this.clamp(tierIndex, 0, cfg.tiers.length - 1),
            tierName: tier.name,
            stage: 'group',
            round: 0,
            teams: teams,
            rounds: rounds,
            status: 'match',
            champion: false,
            message: '',
            result: null,
            finalResult: null
        };
        this.cups[sport] = cup;
        this.save();
        return cup;
    }

    /* ------------------------- contexto da partida ------------------------ */

    /* Chamado pelo init de cada jogo. Avanca a copa quando necessario e
       devolve o adversario, a dificuldade e o rotulo da rodada. */
    beginMatch(sport) {
        let cup = this.cups[sport];
        if (cup && cup.status === 'result') {
            this.advance(sport);
            cup = this.cups[sport];
        }
        if (!cup || cup.status === 'finished' || cup.status === 'result') {
            const maxTier = this.config(sport).tiers.length - 1;
            let nextTier = 0;
            if (cup && cup.champion) {
                /* Venceu a última liga: começa um novo ciclo na primeira. */
                nextTier = cup.tierIndex >= maxTier ? 0 : cup.tierIndex + 1;
            } else if (cup) {
                nextTier = cup.tierIndex;
            }
            cup = this.newCup(sport, nextTier);
        }

        const fixture = this.playerFixture(cup);
        const opponent = cup.teams[fixture.home === 0 ? fixture.away : fixture.home];
        return {
            difficulty: cup.tierIndex + 1,
            tierIndex: cup.tierIndex,
            tierName: cup.tierName,
            stage: cup.stage,
            opponentName: opponent.name,
            opponentShort: opponent.short,
            opponentRating: opponent.rating,
            roundLabel: cup.stage === 'final'
                ? 'GRAND FINAL'
                : `RODADA ${cup.round + 1}/3`,
            matchLabel: `${this.config(sport).tierName || ''}`.trim()
        };
    }

    playerFixture(cup) {
        if (cup.stage === 'final' && cup.finalPair) {
            return { home: cup.finalPair[0], away: cup.finalPair[1], isFinal: true };
        }
        const round = cup.rounds[cup.round] || cup.rounds[cup.rounds.length - 1];
        return round.find(pair => pair.home === 0 || pair.away === 0)
            || { home: 0, away: 1, isFinal: false };
    }

    /* --------------------------- fim da partida --------------------------- */

    /* Registra o resultado do jogador, simula os outros jogos da rodada e
       deixa a copa esperando o jogador continuar (status = 'result'). */
    endMatch(sport, summary) {
        const cup = this.cups[sport];
        if (!cup || cup.status !== 'match') return null;

        const fixture = this.playerFixture(cup);
        fixture.played = true;
        fixture.hg = summary.playerScore;
        fixture.ag = summary.opponentScore;

        /* Simula os confrontos restantes da rodada atual. */
        const round = cup.stage === 'final' ? [] : cup.rounds[cup.round];
        round.forEach(pair => {
            if (pair.played) return;
            pair.played = true;
            const score = this.simulateCpuMatch(sport, cup.teams[pair.home], cup.teams[pair.away]);
            pair.hg = score[0];
            pair.ag = score[1];
        });

        cup.status = 'result';
        cup.result = {
            playerScore: summary.playerScore,
            opponentScore: summary.opponentScore,
            opponentName: summary.opponentName,
            outcome: summary.outcome, // 'win' | 'loss' | 'draw'
            isFinal: !!fixture.isFinal,
            stage: cup.stage
        };

        if (cup.stage === 'final') {
            cup.finalResult = {
                playerScore: summary.playerScore,
                opponentScore: summary.opponentScore,
                opponentName: summary.opponentName
            };
            this.finishCup(cup, summary.playerScore > summary.opponentScore);
        } else if (cup.round === RETRO_GROUP_ROUNDS.length - 1) {
            /* Decidido já no apito final: o overlay mostra a classificação
               ou o adversário da final antes de avançar. */
            const table = this.standings(cup);
            const rank = table.findIndex(row => row.team.isPlayer);
            if (rank >= 0 && rank <= 1) {
                const other = table.findIndex((row, index) => index !== rank);
                cup.finalPair = rank === 0
                    ? [0, table[other].index]
                    : [table[other].index, 0];
            } else {
                this.finishCup(cup, false, 'ELIMINADO NA FASE DE GRUPOS');
            }
        }

        this.save();
        return cup.result;
    }

    finishCup(cup, champion, customMessage) {
        cup.status = 'finished';
        cup.champion = !!champion;
        if (customMessage) {
            cup.message = customMessage;
        } else if (!champion) {
            cup.message = 'VICE-CAMPEAO DO TORNEIO';
        } else {
            const cfg = this.config(cup.sport);
            const isLast = cup.tierIndex >= cfg.tiers.length - 1;
            cup.message = isLast
                ? 'CAMPEAO MUNDIAL! TUDO CONQUISTADO!'
                : 'CAMPEAO! LIGA DESBLOQUEADA';
        }
        this.save();
    }

    /* Resultados entre times controlados pelo computador. */
    simulateCpuMatch(sport, teamA, teamB) {
        const pA = this.winProbability(teamA.rating, teamB.rating);
        if (sport === 'soccer') {
            const chanceFor = 9;
            let ga = 0;
            let gb = 0;
            for (let i = 0; i < chanceFor; i++) {
                if (Math.random() < pA) {
                    if (Math.random() < 0.34) ga++;
                } else if (Math.random() < 0.34) {
                    gb++;
                }
            }
            return [this.clamp(ga, 0, 6), this.clamp(gb, 0, 6)];
        }
        const target = sport === 'volley' ? 7 : 21;
        return this.playPoints(target, pA);
    }

    /* Jogo por pontos ate `target` com diferenca de 2 (desempate por saldo). */
    playPoints(target, pA) {
        let a = 0;
        let b = 0;
        let guard = 0;
        while (guard++ < 120) {
            if (Math.random() < pA) a++; else b++;
            const done = (a >= target || b >= target) && Math.abs(a - b) >= 2;
            if (done || a >= target + 4 || b >= target + 4) break;
        }
        return [a, b];
    }

    /* ------------------------------ avanco -------------------------------- */

    advance(sport) {
        const cup = this.cups[sport];
        if (!cup || cup.status !== 'result') return;

        if (cup.stage === 'group' && cup.finalPair) {
            cup.stage = 'final';
            cup.status = 'match';
            cup.result = null;
        } else if (cup.stage === 'group' && cup.round < RETRO_GROUP_ROUNDS.length - 1) {
            cup.round++;
            cup.status = 'match';
            cup.result = null;
        } else {
            cup.status = 'match';
            cup.result = null;
        }
        this.save();
    }

    /* ------------------------------ classificacao ------------------------- */

    standings(cup) {
        const rows = cup.teams.map((team, index) => ({
            index: index,
            team: team,
            pts: 0,
            gf: 0,
            ga: 0,
            played: 0,
            wins: 0,
            draws: 0,
            losses: 0
        }));

        cup.rounds.forEach(round => {
            round.forEach(pair => {
                if (!pair.played) return;
                const home = rows[pair.home];
                const away = rows[pair.away];
                home.played++;
                away.played++;
                home.gf += pair.hg;
                home.ga += pair.ag;
                away.gf += pair.ag;
                away.ga += pair.hg;
                if (pair.hg > pair.ag) {
                    home.wins++;
                    away.losses++;
                    home.pts += 3;
                } else if (pair.hg < pair.ag) {
                    away.wins++;
                    home.losses++;
                    away.pts += 3;
                } else {
                    home.draws++;
                    away.draws++;
                    home.pts++;
                    away.pts++;
                }
            });
        });

        rows.sort((a, b) => {
            if (b.pts !== a.pts) return b.pts - a.pts;
            const saldoA = a.gf - a.ga;
            const saldoB = b.gf - b.ga;
            if (saldoB !== saldoA) return saldoB - saldoA;
            if (b.gf !== a.gf) return b.gf - a.gf;
            return a.team.name.localeCompare(b.team.name);
        });
        return rows;
    }

    /* Classificacao final (inclui a final quando existir). */
    finalTable(cup) {
        return this.standings(cup);
    }

    /* ------------------------- leitura para a UI -------------------------- */

    isChampionshipGame(gameId) {
        return !!this.sportOf(gameId);
    }

    resultSummary(sport) {
        const cup = this.cups[sport];
        if (!cup) return null;
        return {
            status: cup.status,
            tierName: cup.tierName,
            tierIndex: cup.tierIndex,
            stage: cup.stage,
            round: cup.round,
            roundLabel: cup.stage === 'final' ? 'GRAND FINAL' : `RODADA ${cup.round + 1}/3`,
            champion: cup.champion,
            message: cup.message,
            result: cup.result,
            finalResult: cup.finalResult,
            table: this.standings(cup),
            maxTier: this.config(sport).tiers.length - 1,
            nextTierName: this.config(sport).tiers[
                Math.min(cup.tierIndex + 1, this.config(sport).tiers.length - 1)
            ].name
        };
    }

    /* Proxima acao do jogador apos o apito final. */
    continueLabel(sport) {
        const info = this.resultSummary(sport);
        if (!info) return 'R / X PARA CONTINUAR';
        if (info.status === 'finished') {
            if (!info.champion) return 'R / X PARA TENTAR DE NOVO';
            return info.tierIndex >= info.maxTier
                ? 'R / X PARA JOGAR DE NOVO'
                : `R / X PARA ${info.nextTierName}`;
        }
        return info.stage === 'final'
            ? 'R / X PARA VER O RESULTADO'
            : 'R / X PARA A PROXIMA PARTIDA';
    }

    nextLabel(sport) {
        const info = this.resultSummary(sport);
        if (!info || info.status !== 'result') return '';
        const cup = this.cups[sport];
        if (cup.finalPair || info.stage === 'final') {
            const pair = cup.finalPair || [0, 1];
            const opponent = cup.teams[pair[pair[0] === 0 ? 1 : 0]];
            return `${cup.teams[0].name} x ${opponent.name} (FINAL)`;
        }
        const nextRound = Math.min(info.round + 1, RETRO_GROUP_ROUNDS.length - 1);
        const pair = cup.rounds[nextRound].find(p => p.home === 0 || p.away === 0);
        if (!pair) return '';
        const opponent = cup.teams[pair.home === 0 ? pair.away : pair.home];
        return `${cup.teams[0].name} x ${opponent.name}`;
    }

    /* ----------------------------- persistencia --------------------------- */

    save() {
        try {
            localStorage.setItem(this.storageKey, JSON.stringify(this.cups));
        } catch (error) {
            // Sem localStorage a copa continua valendo durante a sessao.
        }
    }

    load() {
        try {
            const raw = localStorage.getItem(this.storageKey);
            if (!raw) return;
            const parsed = JSON.parse(raw);
            if (parsed && typeof parsed === 'object') this.cups = parsed;
        } catch (error) {
            this.cups = {};
        }
    }

    reset() {
        this.cups = {};
        this.save();
    }

    /* ======================================================================
       DESENHO DO OVERLAYER (substitui o aviso generico de fim de jogo)
       ====================================================================== */

    renderOverlay(engine) {
        const sport = engine.currentGame ? this.sportOf(engine.currentGame.id) : null;
        if (!sport) return false;
        const info = this.resultSummary(sport);
        if (!info) return false;

        const c = engine.ctx;
        const W = engine.width;
        const H = engine.height;

        c.save();
        c.fillStyle = 'rgba(4, 6, 18, 0.92)';
        c.fillRect(0, 0, W, H);

        const finished = info.status === 'finished';
        const accent = finished
            ? (info.champion ? '#00e676' : '#ff5252')
            : '#ffee00';

        /* Cabecalho da copa */
        c.textAlign = 'center';
        c.fillStyle = accent;
        c.font = 'bold 16px Consolas, monospace';
        c.fillText(`${info.tierName} // ${info.roundLabel}`, W / 2, 34);

        c.fillStyle = '#7fd7ff';
        c.font = '11px Consolas, monospace';
        c.fillText(this.config(sport).sportLabel + '  •  DIFICULDADE ' + (info.tierIndex + 1), W / 2, 52);

        /* Resultado da partida */
        const res = info.result || info.finalResult;
        if (res) {
            c.fillStyle = '#ffffff';
            c.font = 'bold 22px Consolas, monospace';
            c.fillText(
                `${this.cups[sport].teams[0].name} ${res.playerScore} x ${res.opponentScore} ${res.opponentName}`,
                W / 2, 86
            );
            c.font = '11px Consolas, monospace';
            c.fillStyle = res.outcome === 'win' ? '#00e676' : (res.outcome === 'draw' ? '#ffee00' : '#ff5252');
            c.fillText(
                res.outcome === 'win' ? 'VITORIA' : (res.outcome === 'draw' ? 'EMPATE' : 'DERROTA'),
                W / 2, 104
            );
        }

        /* Tabela de classificacao */
        const table = info.table;
        const top = 122;
        c.font = '11px Consolas, monospace';
        c.textAlign = 'left';
        c.fillStyle = '#9fb3c8';
        c.fillText('#', 74, top);
        c.fillText('TIME', 96, top);
        c.textAlign = 'right';
        c.fillText('J', 400, top);
        c.fillText('V', 440, top);
        c.fillText('E', 476, top);
        c.fillText('D', 512, top);
        c.fillText('PTS', 566, top);

        table.slice(0, 4).forEach((row, index) => {
            const y = top + 22 + index * 20;
            const isPlayer = row.team.isPlayer;
            c.fillStyle = isPlayer ? 'rgba(0, 229, 255, 0.16)' : 'rgba(255,255,255,0.05)';
            c.fillRect(66, y - 14, 508, 18);

            c.textAlign = 'left';
            c.fillStyle = isPlayer ? '#00e5ff' : '#e6edf3';
            c.font = isPlayer ? 'bold 12px Consolas, monospace' : '12px Consolas, monospace';
            c.fillText(String(index + 1), 74, y);
            c.fillText(row.team.name, 96, y);

            c.textAlign = 'right';
            c.font = '12px Consolas, monospace';
            c.fillStyle = isPlayer ? '#00e5ff' : '#e6edf3';
            c.fillText(String(row.played), 400, y);
            c.fillText(String(row.wins), 440, y);
            c.fillText(String(row.draws), 476, y);
            c.fillText(String(row.losses), 512, y);
            c.font = 'bold 12px Consolas, monospace';
            c.fillStyle = index < 2 ? '#00e676' : '#e6edf3';
            c.fillText(String(row.pts), 566, y);
        });

        /* Rodape: mensagem e acao */
        c.textAlign = 'center';
        if (finished) {
            c.fillStyle = accent;
            c.font = 'bold 18px Consolas, monospace';
            c.fillText(info.message, W / 2, 268);
            if (info.champion && info.tierIndex < info.maxTier) {
                c.fillStyle = '#7fd7ff';
                c.font = '12px Consolas, monospace';
                c.fillText(`NOVA LIGA LIBERADA: ${info.nextTierName}`, W / 2, 292);
            }
        } else {
            const next = this.nextLabel(sport);
            c.fillStyle = '#9fb3c8';
            c.font = '12px Consolas, monospace';
            c.fillText('PROXIMA PARTIDA', W / 2, 268);
            c.fillStyle = '#ffffff';
            c.font = 'bold 15px Consolas, monospace';
            c.fillText(next, W / 2, 290);
            if (info.stage === 'group' && info.round < 2) {
                c.fillStyle = '#9fb3c8';
                c.font = '11px Consolas, monospace';
                c.fillText('APOS O APITO FINAL OS OUTROS JOGOS DA RODADA SAO SIMULADOS', W / 2, 312);
            }
        }

        c.fillStyle = '#ffee00';
        c.font = 'bold 13px Consolas, monospace';
        c.fillText(this.continueLabel(sport), W / 2, H - 46);

        c.fillStyle = '#5b6b7f';
        c.font = '10px Consolas, monospace';
        c.fillText('SELECT: SAIR PARA A BIBLIOTECA', W / 2, H - 26);

        c.restore();
        return true;
    }
}

window.retroChampionship = new RetroChampionship();
