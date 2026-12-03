/* ==========================================================================
   CATÁLOGO RETRO PRO WORLD — 50 JOGOS PROFISSIONAIS (15 FASES CADA)
   ========================================================================== */

const PRO50_SPECS = [
    ['pro50_01', 'Sniper Pro: Neons', 'Shooter / Precisão', '#00e5ff', 'Elimine os alvos na metrópole neon compensando o vento lateral.', 'Setas/WASD miram • X/Shift segura respiração • ESPAÇO atira.'],
    ['pro50_02', 'Sniper Pro: Desert', 'Shooter / Precisão', '#ff9100', 'Abata patrulhas em meio à tempestade de areia no deserto.', 'Setas/WASD miram • X/Shift segura respiração • ESPAÇO atira.'],
    ['pro50_03', 'Sniper Pro: Jungle', 'Shooter / Precisão', '#00e676', 'Neutralize batedores camuflados em movimento na selva densa.', 'Setas/WASD miram • X/Shift segura respiração • ESPAÇO atira.'],
    ['pro50_04', 'Sniper Pro: Harbor', 'Shooter / Precisão', '#e040fb', 'Acerte os alvos no cais noturno sob rajadas de vento marítimo.', 'Setas/WASD miram • X/Shift segura respiração • ESPAÇO atira.'],
    ['pro50_05', 'Sniper Pro: Arctic', 'Shooter / Precisão', '#80d8ff', 'Precisão extrema enfrentando ventos fortes na nevasca polar.', 'Setas/WASD miram • X/Shift segura respiração • ESPAÇO atira.'],
    ['pro50_06', 'Sniper Pro: Cave', 'Shooter / Precisão', '#ffab40', 'Elimine sentinelas ágeis nas profundezas da caverna.', 'Setas/WASD miram • X/Shift segura respiração • ESPAÇO atira.'],
    ['pro50_07', 'Sniper Pro: Space', 'Shooter / Precisão', '#ffee00', 'Intercepte drones orbitais em alta velocidade ao redor da estação.', 'Setas/WASD miram • X/Shift segura respiração • ESPAÇO atira.'],
    ['pro50_08', 'Sniper Pro: Road', 'Shooter / Precisão', '#ff5252', 'Detone alvos blindados velozes cruzando a rodovia.', 'Setas/WASD miram • X/Shift segura respiração • ESPAÇO atira.'],

    ['pro50_09', 'Catch Pro: Meteoros', 'Arcade / Coleta', '#00e5ff', 'Pilote a nave coletora, capture meteoros estelares e desvie das bombas.', '← → movem a nave • ESPAÇO ativa Pulso Magnético.'],
    ['pro50_10', 'Catch Pro: Chuva Solar', 'Arcade / Coleta', '#ff9100', 'Chuva solar intensa com meteoros dourados e rajadas laterais.', '← → movem a nave • ESPAÇO ativa Pulso Magnético.'],
    ['pro50_11', 'Catch Pro: Tempestade', 'Arcade / Coleta', '#40c4ff', 'Capture fragmentos desviando de bombas levadas pelo vento.', '← → movem a nave • ESPAÇO ativa Pulso Magnético.'],
    ['pro50_12', 'Catch Pro: Campo Minado', 'Arcade / Coleta', '#ff5252', 'Alta densidade de minas espaciais entre os cristais valiosos.', '← → movem a nave • ESPAÇO ativa Pulso Magnético.'],
    ['pro50_13', 'Catch Pro: Nebulosa', 'Arcade / Coleta', '#e040fb', 'Colete núcleos cósmicos e multiplique seus pontos com combos.', '← → movem a nave • ESPAÇO ativa Pulso Magnético.'],
    ['pro50_14', 'Catch Pro: Supernova', 'Arcade / Coleta', '#ffee00', 'Queda livre ultrarrápida após a explosão da supernova.', '← → movem a nave • ESPAÇO ativa Pulso Magnético.'],
    ['pro50_15', 'Catch Pro: Aurora', 'Arcade / Coleta', '#69f0ae', 'Capture prismas polares usando o pulso magnético no tempo certo.', '← → movem a nave • ESPAÇO ativa Pulso Magnético.'],
    ['pro50_16', 'Catch Pro: Eclipse', 'Arcade / Coleta', '#7c4dff', 'O desafio máximo de reflexos coletando relíquias no eclipse.', '← → movem a nave • ESPAÇO ativa Pulso Magnético.'],

    ['pro50_17', 'Poker Pro: Saloon', 'Cartas / Estratégia', '#ff9100', 'Texas Hold\'em completo com Flop, Turn, River e blefes contra a IA.', '← → escolhem ação (Passar/Apostar/All-in/Correr) • ESPAÇO confirma.'],
    ['pro50_18', 'Poker Pro: Monte Carlo', 'Cartas / Estratégia', '#00e676', 'Mesa VIP de Monte Carlo com apostas maiores e leitura de mão.', '← → escolhem ação • ESPAÇO confirma.'],
    ['pro50_19', 'Poker Pro: Las Vegas', 'Cartas / Estratégia', '#ff5252', 'Enfrente um High Roller agressivo nos cassinos de Las Vegas.', '← → escolhem ação • ESPAÇO confirma.'],
    ['pro50_20', 'Poker Pro: Mundial', 'Cartas / Estratégia', '#ffee00', 'Torneio final valendo o bracelete mundial de Texas Hold\'em.', '← → escolhem ação • ESPAÇO confirma.'],

    ['pro50_21', 'Coroa Pro: Reino Azul', 'Tabuleiro / Estratégia', '#7c4dff', 'Estratégia tática por turnos: mova soldados e cavalaria para derrotar o Rei rival.', 'Setas movem cursor • ESPAÇO seleciona, move ou ataca.'],
    ['pro50_22', 'Coroa Pro: Muralha', 'Tabuleiro / Estratégia', '#00b0ff', 'Quebre a formação inimiga ou domine 65% do território do mapa.', 'Setas movem cursor • ESPAÇO seleciona, move ou ataca.'],
    ['pro50_23', 'Coroa Pro: Cerco Real', 'Tabuleiro / Estratégia', '#ff9100', 'Use o alcance duplo da cavalaria para cercar o exército rival.', 'Setas movem cursor • ESPAÇO seleciona, move ou ataca.'],
    ['pro50_24', 'Coroa Pro: Trono Final', 'Tabuleiro / Estratégia', '#ff5252', 'Enfrente o Grão-Mestre estrategista pela coroa suprema.', 'Setas movem cursor • ESPAÇO seleciona, move ou ataca.'],

    ['pro50_25', 'Salva-Tempos: Ruínas', 'Aventura / Ação', '#40c4ff', 'Recupere os relógios perdidos e alcance o portal congelando sentinelas.', 'Setas/WASD movem • ESPAÇO ativa Pulso Temporal.'],
    ['pro50_26', 'Salva-Tempos: Templo', 'Aventura / Ação', '#ffd740', 'Explore o templo dourado desviando das patrulhas guardiãs.', 'Setas/WASD movem • ESPAÇO ativa Pulso Temporal.'],
    ['pro50_27', 'Salva-Tempos: Cripta', 'Aventura / Ação', '#e040fb', 'Sobreviva aos corredores da cripta e abra o portal dimensional.', 'Setas/WASD movem • ESPAÇO ativa Pulso Temporal.'],
    ['pro50_28', 'Salva-Tempos: Relojoaria', 'Aventura / Ação', '#ff9100', 'Colete 6 relíquias cronológicas antes do colapso temporal.', 'Setas/WASD movem • ESPAÇO ativa Pulso Temporal.'],
    ['pro50_29', 'Salva-Tempos: Abismo', 'Aventura / Ação', '#00e5ff', 'Desbrave o abismo de cristal com sentinelas mais velozes.', 'Setas/WASD movem • ESPAÇO ativa Pulso Temporal.'],
    ['pro50_30', 'Salva-Tempos: Forja', 'Aventura / Ação', '#ff5252', 'Atravesse a forja vulcânica e garanta todas as relíquias.', 'Setas/WASD movem • ESPAÇO ativa Pulso Temporal.'],
    ['pro50_31', 'Salva-Tempos: Observatório', 'Aventura / Ação', '#69f0ae', 'Navegue pela torre astral usando o pulso temporal nos momentos críticos.', 'Setas/WASD movem • ESPAÇO ativa Pulso Temporal.'],
    ['pro50_32', 'Salva-Tempos: Eternidade', 'Aventura / Ação', '#ffee00', 'Resgate 8 relíquias no núcleo da eternidade e escape pelo portal.', 'Setas/WASD movem • ESPAÇO ativa Pulso Temporal.'],

    ['pro50_33', 'Ferrari GP: Monza', 'Corrida / Drift', '#ff1744', 'Circuito de alta velocidade com derrapagem controlada e turbo.', '↑ acelera • ↓ freia • ← → vira • Segure ESPAÇO na curva e solte para Turbo.'],
    ['pro50_34', 'Ferrari GP: Mônaco', 'Corrida / Drift', '#00b0ff', 'Ultrapasse os rivais no circuito clássico de Mônaco.', '↑ acelera • ↓ freia • ← → vira • Segure ESPAÇO na curva e solte para Turbo.'],
    ['pro50_35', 'Ferrari GP: Suzuka', 'Corrida / Drift', '#ffee00', 'Encadeie drifts perfeitos e carregue o nitro nas saídas de curva.', '↑ acelera • ↓ freia • ← → vira • Segure ESPAÇO na curva e solte para Turbo.'],
    ['pro50_36', 'Ferrari GP: Interlagos', 'Corrida / Drift', '#00e676', 'Complete 4 voltas disputando espaço com 4 carros rivais.', '↑ acelera • ↓ freia • ← → vira • Segure ESPAÇO na curva e solte para Turbo.'],
    ['pro50_37', 'Ferrari GP: Spa', 'Corrida / Drift', '#ff9100', 'Alta velocidade e precisão extrema para bater o tempo limite.', '↑ acelera • ↓ freia • ← → vira • Segure ESPAÇO na curva e solte para Turbo.'],
    ['pro50_38', 'Ferrari GP: Noturno', 'Corrida / Drift', '#e040fb', 'Grande prêmio final contra 5 competidores velozes.', '↑ acelera • ↓ freia • ← → vira • Segure ESPAÇO na curva e solte para Turbo.'],

    ['pro50_39', 'Frota Mecha: Vanguarda', 'Shooter / Ação', '#ff5252', 'Shoot-\'em-up arcade contra formações invasoras e power-up de tiro triplo.', 'Setas/WASD movem • ESPAÇO atira • X dispara Pulso EMP.'],
    ['pro50_40', 'Frota Mecha: Cinturão', 'Shooter / Ação', '#00e5ff', 'Atravesse o cinturão inimigo desviando de rajadas de plasma.', 'Setas/WASD movem • ESPAÇO atira • X dispara Pulso EMP.'],
    ['pro50_41', 'Frota Mecha: Orbitais', 'Shooter / Ação', '#ff9100', 'Enfrente ondas de drones e derrote o Chefe Orbital na onda final.', 'Setas/WASD movem • ESPAÇO atira • X dispara Pulso EMP.'],
    ['pro50_42', 'Frota Mecha: Titan', 'Shooter / Ação', '#e040fb', 'Batalha intensa até destruir o encouraçado Titan Mecha.', 'Setas/WASD movem • ESPAÇO atira • X dispara Pulso EMP.'],
    ['pro50_43', 'Frota Mecha: Tempestade', 'Shooter / Ação', '#ffee00', 'Cinco ondas implacáveis de combate espacial com boss blindado.', 'Setas/WASD movem • ESPAÇO atira • X dispara Pulso EMP.'],
    ['pro50_44', 'Frota Mecha: Ômega', 'Shooter / Ação', '#00e676', 'Confronto definitivo contra a frota suprema e o Núcleo Ômega.', 'Setas/WASD movem • ESPAÇO atira • X dispara Pulso EMP.'],

    ['pro50_45', 'Super Striker: Copa Sul', 'Esporte / Arena', '#00e676', 'Futebol de arena veloz contra atacante e goleiro adversários.', 'Setas/WASD movem • ESPAÇO chuta forte • X dá arrancada.'],
    ['pro50_46', 'Super Striker: Arena Neon', 'Esporte / Arena', '#00e5ff', 'Partida eletrizante na arena futurista valendo 4 gols.', 'Setas/WASD movem • ESPAÇO chuta forte • X dá arrancada.'],
    ['pro50_47', 'Super Striker: Estádio Ouro', 'Esporte / Arena', '#ffee00', 'Semifinal intensa com goleiro ágil e marcação cerrada.', 'Setas/WASD movem • ESPAÇO chuta forte • X dá arrancada.'],
    ['pro50_48', 'Super Striker: Final Mundial', 'Esporte / Arena', '#ff9100', 'Marque 5 gols na grande final e conquiste a taça.', 'Setas/WASD movem • ESPAÇO chuta forte • X dá arrancada.'],

    ['pro50_49', 'Exílio Pro: Arena Sombria', 'Ação / Hack & Slash', '#ff5252', 'Combate em arena com cortes de lâmina, esquiva invulnerável e chefe.', 'Setas/WASD movem • ESPAÇO ataca • X esquiva.'],
    ['pro50_50', 'Exílio Pro: Trono de Cinzas', 'Ação / Hack & Slash', '#e040fb', 'Sobreviva às hordas finais e derrote o Senhor do Exílio.', 'Setas/WASD movem • ESPAÇO ataca • X esquiva.']
];

const RETRO_PRO50_GAMES = PRO50_SPECS.map(([id, title, genre, color, description, instructions]) => ({
    id,
    title,
    year: 2026,
    platform: 'modern',
    genre,
    engineType: 'pro_arcade',
    proGame: id,
    badge: 'PRO • 15 FASES',
    description,
    instructions,
    color,
    stageCount: 15
}));

if (typeof window !== 'undefined') {
    if (!window.RETRO_GAMES_DATABASE) window.RETRO_GAMES_DATABASE = [];
    window.RETRO_GAMES_DATABASE.push(...RETRO_PRO50_GAMES);
}
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { RETRO_PRO50_GAMES };
}
