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
        instructions: "Setas/WASD: Mover (tempo corre); ESPAÇO/A: Dash Cortante; X/B: Refletir Projétil; Fique parado para planejar seu próximo movimento no tempo desacelerado.",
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
        instructions: "Esquerda/Direita: Orbitar o Núcleo; Cima/Baixo: Ajustar Raio Orbital; ESPAÇO/A: Disparo de Plasma; X/B: Pulso de Repulsão Gravitacional.",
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
        instructions: "Setas: Selecionar Nó; ESPAÇO/A: Rotacionar Roteador; X/B: Disparar Pulso de Dados; Conecte a Fonte ao Mainframe com a voltagem correta.",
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
        instructions: "Setas/WASD: Mover silenciosamente; Shift/Ação Secundária: Agachar/Modo Fantasma; ESPAÇO/A: Dardo Sonoro Distrator; Interaja com terminais para desativar câmeras.",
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
        instructions: "Esquerda/Direita: Rotacionar propulsor; Cima: Empuxo inercial; ESPAÇO/A: Ativar Dobra Espacial; Use a gravidade dos planetas para acelerar sem gastar combustível.",
        color: "#ffaa00"
    }
];

if (typeof window !== 'undefined') {
    if (!window.RETRO_GAMES_DATABASE) window.RETRO_GAMES_DATABASE = [];
    window.RETRO_GAMES_DATABASE.push(...RETRO_MODERN_GAMES);
}
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { RETRO_MODERN_GAMES };
}
