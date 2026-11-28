/* ==========================================================================
   CATÁLOGO RETRO PRO ARCADE — 8 jogos, 15 fases cada
   ========================================================================== */

const RETRO_PRO_GAMES = [
    {
        id: 'pro_pool',
        title: 'Sinuca Pro: Mestre do Taco',
        year: 2026,
        platform: 'modern',
        genre: 'Bilhar / Precisão',
        engineType: 'pro_arcade',
        proGame: 'pool',
        badge: 'PRO • 15 FASES',
        description: 'Bilhar profissional com física de colisão, 6 bolsos e tabela de tacadas. Cada fase aumenta o número de bolas e reduz as tacadas disponíveis.',
        instructions: 'Setas: mira e força • ESPAÇO: carga e solta para tacar • Encaste todas as bolas antes de acabar as tacadas.',
        color: '#00e676',
        stageCount: 15
    },
    {
        id: 'pro_chess',
        title: 'Xadrez Pro: Grandmaster',
        year: 2026,
        platform: 'modern',
        genre: 'Tabuleiro / Estratégia',
        engineType: 'pro_arcade',
        proGame: 'chess',
        badge: 'PRO • 15 FASES',
        description: 'Xadrez completo com movimentos legais, xeque, xeque-mate e promoção. A IA fica mais inteligente a cada uma das 15 fases.',
        instructions: 'Setas movem o cursor • ESPAÇO seleciona e move • Dê xeque-mate no computador antes do limite de jogadas.',
        color: '#7c4dff',
        stageCount: 15
    },
    {
        id: 'pro_racing',
        title: 'Turbo Pro: Endless GP',
        year: 2026,
        platform: 'modern',
        genre: 'Corrida / Velocidade',
        engineType: 'pro_arcade',
        proGame: 'racing',
        badge: 'PRO • 15 FASES',
        description: 'Corrida em perspectiva com tráfego, curvas, dia/noite e 15 circuitos cada vez mais rápidos e lotados.',
        instructions: '↑ acelera • ↓ freia • ← → direção • Complete as voltas antes do relógio zerar.',
        color: '#00b0ff',
        stageCount: 15
    },
    {
        id: 'pro_buttonfootball',
        title: 'Futebol de Botão Pro',
        year: 2026,
        platform: 'modern',
        genre: 'Mesa / Futebol',
        engineType: 'pro_arcade',
        proGame: 'buttonfootball',
        badge: 'PRO • 15 FASES',
        description: 'O clássico futebol de mesa com botões giratórios, chapas laterais e adversário que evolui em velocidade e precisão.',
        instructions: 'Setas movem o botão mais perto da bola • ESPAÇO chuta • Marque o número de gols da fase antes do apito.',
        color: '#ffee00',
        stageCount: 15
    },
    {
        id: 'pro_solitaire',
        title: 'Paciência Pro: Klondike',
        year: 2026,
        platform: 'modern',
        genre: 'Cartas / Solitário',
        engineType: 'pro_arcade',
        proGame: 'solitaire',
        badge: 'PRO • 15 FASES',
        description: 'Klondike jogável com monte, waste, 7 colunas e 4 fundações. Nas fases altas você compra 3 cartas por vez.',
        instructions: 'Setas navegam • ESPAÇO pega/solta • D compra • Leve as 52 cartas às fundações antes do tempo.',
        color: '#00e676',
        stageCount: 15
    },
    {
        id: 'pro_domino',
        title: 'Dominó Pro: Mestre da Mesa',
        year: 2026,
        platform: 'modern',
        genre: 'Tabuleiro / Dominó',
        engineType: 'pro_arcade',
        proGame: 'domino',
        badge: 'PRO • 15 FASES',
        description: 'Dominó duplo-seis com monte, encaixe nas duas pontas e IA que aprende a bloquear suas jogadas.',
        instructions: '← → escolhem a peça • ↑ ponta esquerda • ↓ ponta direita • ESPAÇO joga • F compra do monte.',
        color: '#ff9100',
        stageCount: 15
    },
    {
        id: 'pro_resta1',
        title: 'Resta 1 Pro: Contagem',
        year: 2026,
        platform: 'modern',
        genre: 'Lógica / Contagem',
        engineType: 'pro_arcade',
        proGame: 'resta1',
        badge: 'PRO • 15 FASES',
        description: 'Jogo mental de subtração: retire 1 a 4 do contador e tira o último número. A IA domina a estratégia nas fases altas.',
        instructions: '← → escolhem quanto tirar • ESPAÇO confirma • Vença 3 rodadas antes do adversário.',
        color: '#40c4ff',
        stageCount: 15
    },
    {
        id: 'pro_bomberman',
        title: 'Bomber Pro: Labirinto',
        year: 2026,
        platform: 'modern',
        genre: 'Ação / Labirinto',
        engineType: 'pro_arcade',
        proGame: 'bomberman',
        badge: 'PRO • 15 FASES',
        description: 'Labirintos com blocos destrutíveis, bombas em cadeia, inimigos e saída escondida. Mais inimigos e fusíveis curtos a cada fase.',
        instructions: 'Setas movem • ESPAÇO planta bomba • Destrua blocos, encontre a saída S e escape antes do tempo.',
        color: '#ff5252',
        stageCount: 15
    }
];

if (typeof window !== 'undefined') {
    if (!window.RETRO_GAMES_DATABASE) window.RETRO_GAMES_DATABASE = [];
    window.RETRO_GAMES_DATABASE.push(...RETRO_PRO_GAMES);
}
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { RETRO_PRO_GAMES };
}
