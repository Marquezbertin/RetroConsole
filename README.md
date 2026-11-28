# Retro Matrix 344

Console retrô e moderno em HTML, CSS e JavaScript com 344 jogos, incluindo nova aba **MODERN PRO** com 5 jogos inteligentes contemporâneos, 41 jogos SNESS, 30 campanhas de 10 fases, controles por teclado e gamepad, placares locais, Retro Maker e cinco campanhas narrativas.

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
   
Pronto! Seu console de jogos retrô estará online e acessível para qualquer pessoa jogar pelo celular, tablet ou computador.

## Aba Nova: Jogos Modernos Inteligentes (MODERN PRO)

A aba **MODERN PRO** traz 5 jogos inteligentes com mecânicas contemporâneas desenvolvidas com alto nível de game design, física e inteligência artificial:

1. **Chrono Blade: Zero Protocol** (Ação Tática / Bullet-Time): O tempo só corre quando você se move. Planeje trajetórias em câmera lenta, esquive de lasers, execute dash cortante e deflita projéteis com reflexo de katana.
2. **Quantum Core: Orbital Anomaly** (Roguelite / Defesa Orbital): Defenda o Núcleo Quântico com uma nave que orbita em velocidades e raios dinâmicos contra enxames de Boids. Use pulsos de choque gravitacional e evolua o poder de fogo a cada onda.
3. **Neural Grid: Cyber Breach** (Puzzle Lógico / Cyber Hacking): Roteie dados quânticos e rotacione portas lógicas (AND/XOR/NOT) em um grid neural para energizar o Mainframe antes que o firewall da IA bloqueie o acesso.
4. **Shadow Ghost: Tactical Espionage** (Furtividade Tática / Cones de Visão): Espionagem tática com raycasting de luz e sombra em tempo real. Guardas inteligentes investigam sons de passos e patrulham com cones de visão dinâmicos.
5. **Astro Relic: Gravity Sling** (Física Orbital / Simulação Gravitacional): Pilote uma sonda no espaço profundo com gravidade N-corpos newtoniana real. Use o traçador de órbita preditiva holográfica e manobras de estilingue gravitacional para recolher relíquias cósmicas.

## Controles e Início

- Escolha um cartucho com clique, Tab/Enter ou direcional + A no controle. A seleção destaca o jogo.
- Pressione START no gabinete ou no gamepad para começar.
- Durante a partida, START abre o menu Continuar/Trocar jogo. No menu, use o direcional e A para escolher; B retorna ao jogo.
- Ação: Espaço, Z/X/C/J/K/Enter ou A/ombros do controle, conforme o jogo. As instruções do cartucho mostram os comandos específicos.
- Pausa pelo teclado: P ou Esc. Enter continua disponível como ação nos jogos que aceitam essa tecla.
- Reiniciar: R ou X. Tela grande: F, o botão TELA CHEIA, Y/Triângulo ou R3. Select/Back insere crédito.
- Movimento: setas, WASD, D-pad ou analógico.

## Histórias RPG

A aba HISTÓRIAS RPG contém cinco campanhas originais: Guardiões da Mata, Coroa de Cinzas, Noite sem Fim, Última Curva e Cidade de Acordos. Cada campanha tem 12 fases, 24 decisões, caminhos com consequências e cinco finais, incluindo uma rota secreta. As cenas são ilustradas no Canvas e as escolhas funcionam com teclado ou controle.

## Campanhas de 10 Fases

A aba CAMPANHAS 10 FASES reúne 30 jogos originais com objetivos próprios, obstáculos e dificuldade crescente. Cada campanha tem 10 fases: concluir a tarefa avança para a próxima e vencer a décima fase encerra a campanha. As instruções específicas aparecem no cartucho e no rodapé da tela.

## Biblioteca e Dados

A biblioteca reúne jogos de arcade, Atari, MS-DOS, SNESS, puzzles, esportes, campanhas e a nova aba MODERN PRO. O Retro Maker permite criar jogos personalizados. Recordes e criações ficam no armazenamento local do navegador; se o navegador bloquear esse armazenamento, as partidas ainda funcionam normalmente. O console usa motores Canvas originais e sintetizador de áudio Web Audio API (sem ROMs ou arquivos de áudio externos).
