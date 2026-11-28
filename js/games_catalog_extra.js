/* Mais 150 cartuchos: experiências originais em motores Canvas locais. */
const RETRO_EXTRA_TITLES = [
  // Arcade (38)
  '1943: The Battle of Midway','Aero Fighters','Amidar','Animal Boxing','Battlezone','Bionic Commando','Black Tiger','Bomb Jack','Cabal','Cadash',
  'Choplifter','Circus Charlie','City Connection','Congo Bongo','Crazy Climber','Crystal Castles','Elevator Action','Exerion','Fantasy Zone','Final Fight',
  'Gyruss','H.E.R.O.','Jr. Pac-Man','Kung-Fu Master','Lady Bug','Mappy','Marble Madness','Mr. Do!','Narc','New Rally-X',
  'Phoenix','Pooyan','Rastan','Rolling Thunder','Rygar','Scramble','Tapper','Track & Field',
  // Atari (38)
  'Air-Sea Battle','Armor Ambush','Astroblast','Bank Heist','Basic Math','Battlezone (2600)','Blueprint','Canyon Bomber','Challenge of Nexar','Climber',
  'Codebreaker','Dolphin','Dragonfire','Fire Fighter','Ghostbusters (2600)','Gopher','H.E.R.O. (2600)','Human Cannonball','Infiltrate','Jawbreaker',
  'Laser Gates','Lost Luggage','M.A.D.','Mountain King','Enduro 2600: Road Rally','Enduro 2600: Night Run','Outlaw','Pigs in Space','Planet Patrol','Polaris',
  'Private Eye','Riddle of the Sphinx','Room of Doom','Sea Battle','Enduro 2600: Championship','Solar Storm','Surround','Video Pinball',
  // MS-DOS / PC (38)
  '4D Sports Boxing','A-Train','Beneath a Steel Sky','Boppin','Budokan','California Games','Carmageddon','Conquests of Camelot','Cosmos Cosmic Adventure','Creepers',
  'Darklands','Day of the Tentacle','Epic Pinball','Eye of the Beholder','F-15 Strike Eagle II','Fountain of Dreams','Gabriel Knight','Jazz Jackrabbit','Jones in the Fast Lane','Kings Quest V',
  'Lode Runner','Maniac Mansion','One Must Fall 2097','Oxyd','Pizza Tycoon','Quarantine','Raptor: Call of the Shadows','Secret Agent','SimCity 2000','Spear of Destiny',
  'Stargunner','The Incredible Machine','Thexder','Ultima IV','Wacky Wheels','Warlords','X-COM: UFO Defense','Zeliard',
  // Puzzle e lógica (36)
  'Amaze','Baku Baku Animal','Blockout','Bombuzal','Boxxle','Chips Challenge','ChuChu Rocket!','Color Lines','Dr. Robotniks Mean Bean Machine','Dyna Blaster',
  'Flipull','Gemfire Puzzle','Hexxagon','Humans','Ishido','JezzBall','Kye','Lemmings 2: The Tribes','Lunar Ball','M.U.L.E.',
  'Minesweeper Deluxe','Money Puzzle Exchanger','Moraffs World','One Step Beyond','Pipemania','Puzznic','Qix','Rampart','Rescue Rover','SameGame',
  'Shanghai','Snood','Solitaire Royale','The Fools Errand','Wordtris','Yoshis Cookie'
];

const RETRO_EXTRA_ENGINE_GROUPS = {
  invaders: [
    '1943: The Battle of Midway','Aero Fighters','Cabal','Choplifter','Exerion','Fantasy Zone','Gyruss','Phoenix','Pooyan','Scramble',
    'Air-Sea Battle','Astroblast','Canyon Bomber','Challenge of Nexar','Fire Fighter','Laser Gates','M.A.D.','Pigs in Space','Planet Patrol','Polaris','Room of Doom','Solar Storm',
    'F-15 Strike Eagle II','Raptor: Call of the Shadows','Spear of Destiny','Stargunner','Thexder','X-COM: UFO Defense'
  ],
  pacman: [
    'Amidar','Crystal Castles','Jr. Pac-Man','Lady Bug','Mappy','Marble Madness','Mr. Do!','New Rally-X',
    'Bank Heist','Blueprint','Ghostbusters (2600)','Jawbreaker',
    'Creepers','Eye of the Beholder','Moraffs World',
    'Amaze','Bombuzal','ChuChu Rocket!','Dyna Blaster'
  ],
  platformer: [
    'Bionic Commando','Black Tiger','Bomb Jack','Cadash','Circus Charlie','Congo Bongo','Crazy Climber','Elevator Action','Final Fight','H.E.R.O.','Kung-Fu Master','Narc','Rastan','Rolling Thunder','Rygar',
    'Climber','Dragonfire','Gopher','H.E.R.O. (2600)','Infiltrate','Mountain King','Private Eye','Riddle of the Sphinx',
    'Cosmos Cosmic Adventure','Fountain of Dreams','Jazz Jackrabbit','Lode Runner','Secret Agent','Zeliard',
    'Humans','Lemmings 2: The Tribes','One Step Beyond'
  ],
  runner: ['City Connection','Tapper','Track & Field','Dolphin','Lost Luggage','California Games'],
  combat: ['Animal Boxing','Battlezone','Armor Ambush','Battlezone (2600)','Human Cannonball','Outlaw','Sea Battle','4D Sports Boxing','Budokan','One Must Fall 2097','Warlords'],
  breakout: ['Video Pinball','Epic Pinball','Oxyd','JezzBall','Qix','Rampart'],
  snake: ['Surround'],
  racing: ['Enduro 2600: Road Rally','Enduro 2600: Night Run','Enduro 2600: Championship','A-Train','Carmageddon','Quarantine','Wacky Wheels'],
  adventure: ['Beneath a Steel Sky','Conquests of Camelot','Darklands','Day of the Tentacle','Gabriel Knight','Kings Quest V','Maniac Mansion','Ultima IV'],
  memory: ['Shanghai'],
  ludo: ['Jones in the Fast Lane','M.U.L.E.','Pizza Tycoon','SimCity 2000'],
  mastermind: ['Codebreaker'],
  '2048': ['Basic Math'],
  tetris: ['Boppin','Baku Baku Animal','Blockout','Color Lines','Dr. Robotniks Mean Bean Machine','Flipull','Gemfire Puzzle','Ishido','Money Puzzle Exchanger','Puzznic','SameGame','Snood','The Fools Errand','Wordtris','Yoshis Cookie'],
  sokoban: ['Boxxle','Chips Challenge','Kye','Rescue Rover'],
  minesweeper: ['Minesweeper Deluxe'],
  pipe: ['Pipemania','The Incredible Machine'],
  solitaire: ['Solitaire Royale'],
  othello: ['Hexxagon'],
  pong: ['Lunar Ball']
};

const RETRO_EXTRA_TITLE_TO_ENGINE = {};
Object.keys(RETRO_EXTRA_ENGINE_GROUPS).forEach(engineType => {
  RETRO_EXTRA_ENGINE_GROUPS[engineType].forEach(title => {
    RETRO_EXTRA_TITLE_TO_ENGINE[title] = engineType;
  });
});

const RETRO_EXTRA_GENRES = {
  invaders: 'Tiro e ação', asteroids: 'Ação espacial', pacman: 'Labirinto', runner: 'Agilidade',
  breakout: 'Quebra-blocos', combat: 'Combate', pong: 'Esporte', frogger: 'Travessia', lander: 'Simulação',
  snake: 'Arcade', platformer: 'Plataforma', tetris: 'Puzzle', racing: 'Corrida', missile: 'Defesa antiaérea',
  sokoban: 'Raciocínio', minesweeper: 'Lógica', mastermind: 'Dedução', '2048': 'Soma de potências',
  lightsout: 'Circuito', simon: 'Memória', othello: 'Tabuleiro', pipe: 'Encanamento', fishing: 'Pescaria',
  textadventure: 'Ficção interativa', adventure: 'Aventura', solitaire: 'Cartas', ludo: 'Estratégia',
  memory: 'Memória', checkers: 'Tabuleiro'
};

const RETRO_EXTRA_HINTS = {
  missile: 'Setas movem a mira; A dispara uma explosão para interceptar os mísseis.',
  sokoban: 'Setas movem; empurre as caixas até os alvos sem prendê-las nos cantos.',
  minesweeper: 'Setas movem; A revela; F marca uma bandeira.',
  mastermind: 'Setas escolhem cor e posição; A envia o código.',
  '2048': 'Setas deslizam os números; junte peças iguais para chegar a 2048.',
  lightsout: 'Setas movem; A inverte a luz atual e as vizinhas. Apague todas.',
  simon: 'Setas repetem a sequência de cores mostrada pelo console.',
  othello: 'Setas escolhem; A coloca a peça e vira as peças inimigas.',
  pipe: 'Setas escolhem; A gira a peça. Conecte a fonte à saída.',
  fishing: 'Esquerda/Direita movem o barco; A lança e recolhe a linha.',
  textadventure: 'Setas escolhem a ação; A confirma e avança na história.',
  adventure: 'Setas movem; recolha as chaves e encontre a porta de saída.',
  solitaire: 'Direcional escolhe a pilha; A compra, seleciona e move cartas.',
  ludo: 'A lança o dado; Esquerda/Direita escolhem a peça; A move.',
  memory: 'Setas escolhem; A vira a peça. Encontre todos os pares.',
  pong: 'Cima/Baixo movem a raquete; marque cinco pontos para vencer.',
  racing: 'Esquerda/Direita desviam; Cima acelera; Baixo freia.'
};

const RETRO_EXTRA_GAMES = RETRO_EXTRA_TITLES.map((title, index) => {
  const group = index < 38 ? 0 : index < 76 ? 1 : index < 114 ? 2 : 3;
  const platform = ['arcade', 'atari', 'dos', 'puzzle'][group];
  const isEnduro = title.startsWith('Enduro 2600:');
  const engineType = isEnduro ? 'racing' : (RETRO_EXTRA_TITLE_TO_ENGINE[title] || 'tetris');
  const year = isEnduro ? 1983 : [1978 + (index % 15), 1977 + (index % 13), 1984 + (index % 16), 1981 + (index % 20)][group];
  return {
    id: `extra_${String(index + 1).padStart(3, '0')}`,
    title,
    year,
    platform,
    genre: RETRO_EXTRA_GENRES[engineType] || 'Arcade',
    engineType,
    badge: { arcade:'Arcade', atari:'Atari', dos:'MS-DOS', puzzle:'Puzzle' }[platform],
    description: isEnduro ? `${title}: corrida de estrada inspirada no Enduro do Atari, com tráfego, três cenários e pontuação por ultrapassagem.` : `${title}: uma experiência retrô jogável no console, com pontuação e recorde próprios.`,
    instructions: RETRO_EXTRA_HINTS[engineType] || 'Setas ou WASD para mover; Espaço ou botão A do controle para ação. P/Start pausa e R reinicia.',
    color: ['#00e5ff','#ffcc00','#ff4d8d','#55ff77'][group]
  };
});

window.RETRO_GAMES_DATABASE.push(...RETRO_EXTRA_GAMES);
