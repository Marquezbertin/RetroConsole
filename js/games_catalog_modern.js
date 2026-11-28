/* ==========================================================================
   CATÁLOGO DE JOGOS MODERNOS INTELIGENTES (MODERN PRO)
   Jogos contemporâneos com game design refinado, IA tática, física e efeitos.
   ========================================================================== */

const RETRO_MODERN_GAMES = [
    {
        id: "modern_chrono",
        title: "Chrono Blade: Zero Protocol",
        year: 2026,
        platform: "modern",
        genre: "Ação Tática / Bullet-Time",
        engineType: "modern_chrono",
        badge: "MODERN PRO",
        description: "O tempo só se move quando você se move! Esquive de rajadas em câmera lenta, execute dash ninjutsu e elimine androides em combates táticos eletrizantes.",
        instructions: "Teclado: Setas/WASD movem, ESPAÇO/Z dá Dash Cortante, X reflete | Controle: D-Pad/Analógico move, Botão A dá Dash, Botão B/X reflete projéteis.",
        color: "#00f0ff"
    },
    {
        id: "modern_quantum",
        title: "Quantum Core: Orbital Anomaly",
        year: 2026,
        platform: "modern",
        genre: "Roguelite / Defesa Orbital",
        engineType: "modern_quantum",
        badge: "MODERN PRO",
        description: "Defenda o Núcleo Quântico contra enxames fractais inteligentes com física de boids. Escolha upgrades de sinergia entre as ondas para criar builds devastadoras.",
        instructions: "Teclado: Esquerda/Direita orbita, Cima/Baixo ajusta raio, ESPAÇO/Z atira, X pulso de repulsão | Controle: Analógico/D-Pad pilota, Botão A atira, Botão B/X pulso gravitacional.",
        color: "#bd00ff"
    },
    {
        id: "modern_hack",
        title: "Neural Grid: Cyber Breach",
        year: 2026,
        platform: "modern",
        genre: "Puzzle Lógico / Cyber Hacking",
        engineType: "modern_hack",
        badge: "MODERN PRO",
        description: "Infiltre-se na rede da Megacorporação. Conecte nós de dados, rotacione portas lógicas (AND/XOR/NOT) e canalize feixes de energia antes que o firewall de segurança da IA detecte a invasão.",
        instructions: "Teclado: Setas selecionam nó, ESPAÇO/Z/X rotaciona nó | Controle: D-Pad seleciona nó, Botões A/B/X rotacionam conexões. Conecte a Fonte ao Mainframe.",
        color: "#00ff88"
    },
    {
        id: "modern_stealth",
        title: "Shadow Ghost: Tactical Espionage",
        year: 2026,
        platform: "modern",
        genre: "Furtividade Tática / Cones de Visão",
        engineType: "modern_stealth",
        badge: "MODERN PRO",
        description: "Espionagem tática com raycasting de luz e sombras em tempo real. Guardas inteligentes investigam ruídos e patrulham corredores com cones de visão dinâmicos.",
        instructions: "Teclado: Setas/WASD movem, Shift/X ativa modo silencioso | Controle: D-Pad/Analógico move, Botão B/X/Gatilho ativa modo espião silencioso.",
        color: "#ff3366"
    },
    {
        id: "modern_gravity",
        title: "Astro Relic: Gravity Sling",
        year: 2026,
        platform: "modern",
        genre: "Física Orbital / Simulação Gravitacional",
        engineType: "modern_gravity",
        badge: "MODERN PRO",
        description: "Pilote uma sonda científica com gravidade real de múltiplos corpos e buracos negros. Use a trajetória holográfica e manobras de estilingue gravitacional para recolher relíquias.",
        instructions: "Teclado: Esquerda/Direita gira, Cima/ESPAÇO ativa empuxo | Controle: D-Pad/Analógico rotaciona, Botão A/Gatilho empuxo. Use a gravidade para estilingue orbital.",
        color: "#ffaa00"
    },
    {
        id: "modern_soccer",
        title: "Pro Soccer 2026: Tactical Arena",
        year: 2026,
        platform: "modern",
        genre: "Futebol Tático / Física Realista",
        engineType: "modern_soccer",
        badge: "MODERN PRO",
        description: "Futebol profissional com física 3D, movimentação tática, chutes colocados e goleiros acrobáticos. Campeonato com 4 copas, 4 times e dificuldade crescente: grupo, final e promoção de liga.",
        instructions: "Teclado: Setas/WASD correm; ESPAÇO/Z: Passe; X: Chute (segure para carregar, solte no canto); C: Lançamento alto; Shift: Pique; R: próxima partida | Controle: D-Pad corre; A: Passe; X: Chute; B: Lançamento; RT: Pique.",
        color: "#00e676"
    },
    {
        id: "modern_volley",
        title: "Volley Pro Champions: Spike & Dig",
        year: 2026,
        platform: "modern",
        genre: "Voleibol Pro / Sistema 3 Toques",
        engineType: "modern_volley",
        badge: "MODERN PRO",
        description: "Voleibol com recepção e levantamento automáticos e cortadas fulminantes: posicione-se sob a bola, espere o levantamento alto e ataque. Campeonato com 4 copas, 4 times e dificuldade crescente.",
        instructions: "Teclado: Setas/WASD correm até a sombra da bola; ESPAÇO/Z/X: Cortada quando a bola estiver alta perto da rede; R: próxima partida | Controle: D-Pad move; A/X: Cortada. Recepção e levantamento são automáticos.",
        color: "#ff9100"
    },
    {
        id: "modern_basket",
        title: "Slam Dunk Pro: Street & Arena",
        year: 2026,
        platform: "modern",
        genre: "Basquete Pro / Shot Meter 2K",
        engineType: "modern_basket",
        badge: "MODERN PRO",
        description: "Basquete com Shot Meter estilo 2K: acerte o Green Release, faça enterradas e vença o adversário que contra-ataca quando você erra. Campeonato com 4 ligas, 4 times e dificuldade crescente. Primeiro a 21 pontos.",
        instructions: "Teclado: Setas/WASD driblam; segure ESPAÇO/Z e solte na zona verde para arremessar; chegue perto do aro para enterrar; R: próxima partida | Controle: D-Pad move; A/X: Arremesso.",
        color: "#ff3d00"
    },
    {
        id: "modern_adventure",
        title: "Aethelgard: The Lost Kingdom",
        year: 2026,
        platform: "modern",
        genre: "Action-RPG / Aventura Épica",
        engineType: "modern_adventure",
        badge: "MODERN PRO",
        description: "Aventura e RPG de ação de alto calibre. Combate fluido com combos de espada, esquiva tática (dodge roll), sistema de parry com escudo e chefes com telegrafia de ataques.",
        instructions: "Teclado: Setas/WASD movem; ESPAÇO/Z: Ataque com Espada (combo); X: Esquiva / Rolamento evasivo; C: Bloqueio / Parry com Escudo | Controle: Analógico move; Botão A: Ataque; Botão B: Esquiva; Botão X/LB: Escudo / Parry.",
        color: "#e040fb"
    }
];

if (typeof window !== 'undefined') {
    if (!window.RETRO_GAMES_DATABASE) window.RETRO_GAMES_DATABASE = [];
    window.RETRO_GAMES_DATABASE.push(...RETRO_MODERN_GAMES);
}
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { RETRO_MODERN_GAMES };
}
