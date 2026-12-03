/* ==========================================================================
   CATALOGO BONUS - MODOS EXTRA
   Entradas aditivas que reutilizam motores existentes. Nada aqui substitui ou
   altera os jogos originais; apenas acrescenta novas opcoes a biblioteca.
   ========================================================================== */
(function () {
    'use strict';

    if (!window.RETRO_GAMES_DATABASE) return;

    const existing = new Set(window.RETRO_GAMES_DATABASE.map((game) => game.id));

    const bonusGames = [
        {
            id: 'pong_2p',
            title: 'Cyber Pong: Duelo 2P',
            year: 1972,
            platform: 'arcade',
            genre: 'Esporte Retrô',
            engineType: 'pong',
            players: 2,
            badge: 'Arcade 2P',
            description: 'O clássico que começou tudo, agora em duelo local para dois jogadores no mesmo teclado.',
            instructions: 'Jogador 1: setas Cima/Baixo. Jogador 2: W/S. Primeiro a marcar 5 pontos vence o duelo!',
            color: '#f2d16b'
        }
    ];

    const additions = bonusGames.filter((game) => !existing.has(game.id));
    if (additions.length) {
        window.RETRO_GAMES_DATABASE.push(...additions);
    }
})();
