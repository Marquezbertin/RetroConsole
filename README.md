# Retro Matrix 398

Console retrô e moderno em HTML, CSS e JavaScript com 394+ jogos (total de **398 jogos**), incluindo a aba exclusiva **MODERN PRO** com 9 jogos inteligentes e contemporâneos de alta qualidade, 41 jogos SNESS, 30 campanhas de 10 fases, controles com suporte simultâneo para controle gamer (gamepad USB/Bluetooth) e teclado, placares locais, Retro Maker e cinco campanhas narrativas.

## Iniciar Localmente

No Windows, execute `Abrir_Console.bat` ou abra `index.html` em qualquer navegador moderno. A biblioteca e os jogos funcionam 100% localmente sem baixar arquivos ou fontes externas. O console foi projetado de forma totalmente estática e portátil.

## Como Publicar no GitHub e Transformar em Site de Jogos (GitHub Pages)

O projeto é 100% compatível com o **GitHub Pages**, dispensando servidores backend ou configurações complexas de build. Para colocar o site no ar:

1. Crie um novo repositório no seu GitHub (exemplo: `retro-matrix` ou `retro-games`).
2. No terminal, dentro da pasta do projeto (`C:\Users\Usuário\Desktop\RetroConsole`), vincule o repositório remoto e envie os arquivos:
   ```bash
   git remote add origin https://github.com/SEU_USUARIO/SEU_REPOSITORIO.git
   git push -u origin main
   ```
3. No GitHub, abra a página do seu repositório:
   - Clique na aba **Settings** (Configurações).
   - No menu lateral esquerdo, clique em **Pages**.
   - Em **Build and deployment** > **Source**, selecione **Deploy from a branch**.
   - Em **Branch**, escolha `main` e a pasta `/(root)`, depois clique em **Save**.
4. Aguarde cerca de 1 a 2 minutos. O GitHub gerará o link oficial do seu site:
   `https://SEU_USUARIO.github.io/SEU_REPOSITORIO/`
   
Pronto! Seu console de jogos estará online e acessível para qualquer pessoa jogar pelo celular, tablet ou computador.

## Aba Exclusiva: Jogos Modernos Inteligentes (MODERN PRO)

A aba **MODERN PRO** traz 9 jogos inteligentes e modernos desenvolvidos com alto nível de game design, física e inteligência artificial:

### Esportes & Aventura Pro:
1. **Pro Soccer 2026: Tactical Arena** *(Futebol Tático / Estilo FIFA & Star Soccer)*: Futebol profissional com física 3D de bola (quique, altura Z e curva), movimentação tática de elenco, chutes colocados, lançamentos em arco e goleiros com defesas acrobáticas.
2. **Volley Pro Champions: Spike & Dig** *(Voleibol Pro / Sistema Oficial de 3 Toques)*: Voleibol de alta precisão: manchete de recepção suave na sombra da bola, levantamento parabólico e cortadas fulminantes (*Spike*) com bloqueio adversário na rede.
3. **Slam Dunk Pro: Street & Arena** *(Basquete Pro / Shot Meter 2K)*: Basquete contemporâneo com mecânica de Shot Meter: acerte o *Green Release* no topo do salto, execute crossovers ágeis, tocos defensivos e enterradas espetaculares (*Slam Dunk*).
4. **Aethelgard: The Lost Kingdom** *(Action-RPG / Aventura Épica)*: Aventura e RPG de ação de alto calibre. Combate fluido com combos de espada, esquiva tática (*dodge roll* com i-frames), sistema de *parry* com escudo e chefe vulcânico com ataques telegrafados.

### Ação Tática, Puzzle & Simulação:
5. **Chrono Blade: Zero Protocol** *(Ação Tática / Bullet-Time)*: O tempo só corre quando você se move. Planeje trajetórias em câmera lenta, esquive de lasers, execute dash cortante e deflita projéteis com reflexo de katana.
6. **Quantum Core: Orbital Anomaly** *(Roguelite / Defesa Orbital)*: Defenda o Núcleo Quântico com uma nave que orbita em velocidades e raios dinâmicos contra enxames orgânicos com algoritmo de Boids. Use pulsos de choque gravitacional e evolua o poder de fogo a cada onda.
7. **Neural Grid: Cyber Breach** *(Puzzle Lógico / Cyber Hacking)*: Roteie dados quânticos e rotacione portas lógicas (AND/XOR/NOT) em um grid neural para energizar o Mainframe antes que o firewall da IA bloqueie o acesso.
8. **Shadow Ghost: Tactical Espionage** *(Furtividade Tática / Cones de Visão)*: Espionagem tática com raycasting de luz e sombra em tempo real. Guardas inteligentes investigam sons de passos e patrulham com cones de visão dinâmicos.
9. **Astro Relic: Gravity Sling** *(Física Orbital / Simulação Gravitacional)*: Pilote uma sonda no espaço profundo com gravidade N-corpos newtoniana real. Use o traçador de órbita preditiva holográfica e manobras de estilingue gravitacional para recolher relíquias cósmicas.

## Controles: Teclado e Controle Gamer (Gamepad)

Todos os jogos foram desenvolvidos para responder com precisão tanto pelo **teclado** quanto por **controle gamer** (Xbox, PlayStation, Nintendo Switch ou USB genérico):
- **Movimentação:** Setas / WASD ou D-Pad / Analógico do controle.
- **Ação Principal (Passe, Tiro, Dash, Pulo):** `Espaço`, `Z` ou `Botão A` do controle.
- **Ação Secundária (Chute a gol, Cortada de Vôlei, Shot Meter, Esquiva, Parry):** `X`, `B` ou `Botão B` / `Botão X` do controle.
- **Pausa / Menu:** `P`, `Esc` ou `START` no controle.
