const SNES_GAME_PROFILES = {
    snes_super_salto: { mode: 'classic', style: 'plumber', speed: 208, jump: 448, gravity: 1160, doubleJump: false, attack: false, themes: ['grass', 'sunset', 'cave', 'ice', 'castle', 'night'] },
    snes_alex_quest: { mode: 'quest', style: 'kid', speed: 216, jump: 430, gravity: 1180, doubleJump: false, attack: true, themes: ['beach', 'grass', 'cave', 'castle', 'night'] },
    snes_jungle_barrel: { mode: 'climb', style: 'ape', speed: 198, jump: 438, gravity: 1140, doubleJump: false, attack: false, themes: ['jungle', 'jungle', 'cave', 'sunset', 'castle'] },
    snes_ninja_scroll: { mode: 'stealth', style: 'ninja', speed: 154, jump: 0, gravity: 0, doubleJump: false, attack: true, themes: ['night', 'castle', 'cave', 'night', 'ice', 'castle'] },
    snes_crown_arcadia: { mode: 'rpg', style: 'knight', speed: 148, jump: 0, gravity: 0, doubleJump: false, attack: true, themes: ['grass', 'castle', 'cave', 'ice', 'sunset', 'castle'] },
    snes_crystal_3d: { mode: 'crystal', style: 'crystal', speed: 1, jump: 1, gravity: 1, doubleJump: false, attack: false, themes: ['crystal', 'cave', 'ice', 'night', 'castle'] },
    snes_mickey_starlight: { mode: 'quest', style: 'mouse', speed: 220, jump: 440, gravity: 1160, doubleJump: true, attack: false, questItem: 'ESTRELAS', questGate: 'TEATRO', themes: ['castle', 'sunset', 'night', 'ice', 'crystal'] },
    snes_sonic_emerald: { mode: 'classic', style: 'hedgehog', speed: 300, jump: 470, gravity: 1120, doubleJump: false, attack: false, themes: ['grass', 'beach', 'sunset', 'cave', 'crystal', 'night'] },
    snes_captain_command: { mode: 'classic', style: 'captain', speed: 218, jump: 430, gravity: 1160, doubleJump: false, attack: true, themes: ['night', 'castle', 'crystal', 'cave', 'sunset'] },
    snes_samurai_moon: { mode: 'stealth', style: 'ninja', speed: 170, jump: 0, gravity: 0, doubleJump: false, attack: true, themes: ['night', 'castle', 'sunset', 'ice', 'cave'] },
    snes_ocean_rescue: { mode: 'quest', style: 'diver', speed: 205, jump: 430, gravity: 1080, doubleJump: true, attack: false, questItem: 'RESGATES', questGate: 'RECIFE', themes: ['beach', 'jungle', 'cave', 'crystal', 'night'] },
    snes_desert_rally: { mode: 'classic', style: 'pilot', speed: 230, jump: 440, gravity: 1140, doubleJump: false, attack: false, themes: ['sunset', 'beach', 'cave', 'night', 'castle'] },
    snes_robot_factory: { mode: 'quest', style: 'robot', speed: 198, jump: 420, gravity: 1180, doubleJump: true, attack: true, questItem: 'BATERIAS', questGate: 'NUCLEO', themes: ['crystal', 'cave', 'castle', 'night', 'sunset'] },
    snes_witch_cauldron: { mode: 'classic', style: 'witch', speed: 205, jump: 450, gravity: 1120, doubleJump: true, attack: true, themes: ['jungle', 'cave', 'ice', 'sunset', 'castle'] },
    snes_sky_mail: { mode: 'climb', style: 'pilot', speed: 202, jump: 460, gravity: 980, doubleJump: true, attack: false, themes: ['beach', 'ice', 'sunset', 'night', 'crystal'] },
    snes_dino_eggs: { mode: 'quest', style: 'dino', speed: 205, jump: 450, gravity: 1120, doubleJump: false, attack: false, questItem: 'OVOS', questGate: 'NINHO', themes: ['jungle', 'sunset', 'cave', 'grass', 'night'] },
    snes_flight_courier: { mode: 'flight', style: 'pilot', speed: 180, themes: ['beach', 'grass', 'sunset', 'night', 'ice'] },
    snes_flight_ace: { mode: 'flight', style: 'pilot', speed: 205, themes: ['sunset', 'night', 'cave', 'crystal', 'castle'] },
    snes_flight_rescue: { mode: 'flight', style: 'pilot', speed: 165, themes: ['beach', 'jungle', 'ice', 'grass', 'sunset'] },
    snes_flight_polar: { mode: 'flight', style: 'pilot', speed: 175, themes: ['ice', 'night', 'cave', 'ice', 'crystal'] },
    snes_dive_atlantis: { mode: 'dive', style: 'diver', speed: 150, themes: ['beach', 'crystal', 'cave', 'night', 'ice'] },
    snes_dive_rescue: { mode: 'dive', style: 'diver', speed: 140, themes: ['beach', 'jungle', 'cave', 'night', 'crystal'] },
    snes_dive_coral: { mode: 'dive', style: 'diver', speed: 165, themes: ['beach', 'jungle', 'sunset', 'cave', 'night'] },
    snes_dive_treasure: { mode: 'dive', style: 'diver', speed: 155, themes: ['cave', 'crystal', 'night', 'ice', 'castle'] },
    snes_crash_marsupial: { mode: 'classic', style: 'bandicoot', speed: 225, jump: 455, gravity: 1160, doubleJump: true, attack: true, themes: ['jungle', 'cave', 'sunset', 'ice', 'castle', 'night'] },
    snes_bugs_carrot: { mode: 'classic', style: 'rabbit', speed: 215, jump: 450, gravity: 1140, doubleJump: true, attack: true, themes: ['grass', 'jungle', 'sunset', 'cave', 'castle'] },
    snes_fox_forest: { mode: 'classic', style: 'fox', speed: 210, jump: 440, gravity: 1140, doubleJump: false, attack: true, themes: ['jungle', 'grass', 'night', 'cave', 'sunset'] },
    snes_monkey_temple: { mode: 'climb', style: 'ape', speed: 200, jump: 448, gravity: 1120, doubleJump: true, attack: false, themes: ['jungle', 'cave', 'sunset', 'castle', 'night'] },
    snes_sport_hoops: { mode: 'sport', sport: 'basketball', themes: ['sunset', 'night', 'beach', 'grass', 'crystal'] },
    snes_sport_penalty: { mode: 'sport', sport: 'soccer', themes: ['grass', 'sunset', 'night', 'beach', 'castle'] },
    snes_sport_volley: { mode: 'sport', sport: 'volleyball', themes: ['beach', 'sunset', 'night', 'ice', 'crystal'] },
    snes_sport_bowling: { mode: 'sport', sport: 'bowling', themes: ['night', 'castle', 'crystal', 'sunset', 'ice'] },
    snes_3d_jungle: { mode: 'crystal', style: 'crystal', speed: 1, jump: 1, gravity: 1, doubleJump: false, attack: false, themes: ['jungle', 'grass', 'cave', 'sunset', 'castle'] },
    snes_3d_moon: { mode: 'crystal', style: 'crystal', speed: 1, jump: 1, gravity: 1, doubleJump: false, attack: false, themes: ['night', 'crystal', 'cave', 'ice', 'night'] },
    snes_3d_ocean: { mode: 'crystal', style: 'crystal', speed: 1, jump: 1, gravity: 1, doubleJump: false, attack: false, themes: ['beach', 'crystal', 'cave', 'night', 'ice'] },
    snes_3d_dino: { mode: 'crystal', style: 'crystal', speed: 1, jump: 1, gravity: 1, doubleJump: false, attack: false, themes: ['jungle', 'sunset', 'cave', 'grass', 'castle'] },
    snes_liana_legend: { mode: 'action', style: 'ape', speed: 218, jump: 450, gravity: 1140, doubleJump: true, attack: true, themes: ['jungle', 'grass', 'cave', 'sunset', 'night', 'beach', 'castle', 'crystal'] },
    snes_star_wing: { mode: 'flight', style: 'pilot', speed: 220, themes: ['night', 'crystal', 'sunset', 'cave', 'ice', 'night', 'castle', 'beach'] },
    snes_nautilus_deep: { mode: 'dive', style: 'diver', speed: 175, themes: ['beach', 'crystal', 'cave', 'night', 'ice', 'jungle', 'sunset', 'crystal'] },
    snes_neon_fists: { mode: 'fighter', style: 'captain', speed: 190, attack: true, themes: ['night', 'castle', 'sunset', 'cave', 'crystal', 'beach', 'grass', 'night'] },
    snes_lost_valley_3d: { mode: 'crystal', style: 'crystal', speed: 1, jump: 1, gravity: 1, doubleJump: false, attack: false, slide: true, themes: ['jungle', 'grass', 'cave', 'sunset', 'ice', 'night', 'castle', 'crystal'] }
};

const SNES_STORIES = {
    snes_super_salto: [
        'Mundo 1: O Reino Cogumelo perdeu suas moedas douradas. Corra pelas colinas e recupere a bandeira real.',
        'Mundo 2: O sol se põe sobre as pontes quebradas. Salte entre as ruínas antes que a noite chegue.',
        'Mundo 3: Nas cavernas brilham cristais antigos. O caminho até a saída é estreito e cheio de perigos.',
        'Mundo 4: A geleira guarda a chave do castelo. O gelo esconde plataformas que deslizam sem parar.',
        'Mundo 5: O castelo do Rei Sombrio despertou. Pise nos guardas e alcance o estandarte no alto.',
        'Mundo 6: A última noite do reino. Corra até o portal dourado e devolva a paz ao Reino Cogumelo.'
    ],
    snes_alex_quest: [
        'Capítulo 1: Alex encontra o mapa do Santuário de Miracle. Três selos abrem o portão perdido.',
        'Capítulo 2: As praias de Miracle escondem o Selo da Maré. Cuidado com os guardas da costa.',
        'Capítulo 3: No interior da caverna, o Selo da Chama pulsa atrás das plataformas antigas.',
        'Capítulo 4: O castelo abandonado guarda o último selo. A espada de Alex pode abrir caminho.',
        'Capítulo 5: Com os três selos, Alex entra no Santuário e enfrenta a sombra do rei usurpador.'
    ],
    snes_jungle_barrel: [
        'Expedição 1: O Templo do Banano Dourado foi tomado. Escale a ravina enquanto barris caem das árvores.',
        'Expedição 2: A tribo perdeu o ídolo de madeira. Suba até o altar antes que a tempestade chegue.',
        'Expedição 3: Nas ruínas da selva, o arqueiro precisa lançar barris para destruir os barris inimigos.',
        'Expedição 4: O sol avermelhado ilumina a torre de pedra. O topo guarda a passagem secreta.',
        'Expedição 5: No castelo da selva, o chefe dos caçadores espera. Alcance o templo dourado e resgate a tribo.'
    ],
    snes_ninja_scroll: [
        'Missão 1: O Pergaminho da Sombra foi dividido em três. Infiltre-se no pagode sem ser visto.',
        'Missão 2: Os guardas acenderam as lanternas. Use as colunas como cobertura e recupere os selos.',
        'Missão 3: A caverna dos ecos tem olhos em cada corredor. Shurikens silenciosas abrem o caminho.',
        'Missão 4: No templo noturno, a luz revela intrusos. Esconda-se nas sombras e não corra.',
        'Missão 5: O gelo range sob os pés. Os guardas patrulham em silêncio absoluto.',
        'Missão 6: O mestre do clã espera no castelo. Roube o último pergaminho e desapareça.'
    ],
    snes_crown_arcadia: [
        'Capítulo 1: O reino de Arcadia perdeu a Coroa. O Cavaleiro parte pela Floresta de Eldoria.',
        'Capítulo 2: No Castelo de Pedra, o Guardião das Pontes desafia o Cavaleiro em combate.',
        'Capítulo 3: A Caverna dos Ecos esconde um dragão que devora a luz das tochas.',
        'Capítulo 4: A Geleira de Vareth congela até as magias. O Cavaleiro precisa escolher bem seus turnos.',
        'Capítulo 5: O Pôr do Sol Escarlate revela o Cavaleiro Negro, senhor das cinzas.',
        'Capítulo 6: No trono de Arcadia, o último guardião da Coroa espera. A batalha decidirá o reino.'
    ],
    snes_mickey_starlight: ['A cortina do Teatro das Estrelas se abre; o Relogio Celeste parou e as estrelas desapareceram.', 'Mickey cruza a Floresta dos Brinquedos para encontrar a primeira estrela.', 'O Baile das Sombras esconde a segunda estrela entre saloes encantados.', 'A Torre do Relogio congela cada ponte no instante errado.', 'No palco final, Mickey precisa reunir as estrelas e libertar os artistas.'],
    snes_sonic_emerald: ['Sonic encontra Green Hills sem cor: o Dr. Volt roubou os aneis e fugiu para o litoral.', 'Persiga o robo-sonda pelas palmeiras e recupere a primeira Esmeralda.', 'Uma mina abandonada vibra com os motores da usina.', 'A fabrica eletrica transforma os aneis em energia para o vilao.', 'O deserto poeira a ultima pista antes da fortaleza.', 'Desative o gerador e devolva as Esmeraldas ao vale.'],
    snes_captain_command: ['Um sinal de socorro revela que a Neon City foi tomada pela Scumocorp.', 'Limpe os becos da zona portuaria e abra caminho para os civis.', 'O trem blindado leva pecas para o laboratorio central.', 'Desative os canhoes no distrito industrial.', 'Enfrente os comandantes no nucleo e liberte a cidade.'],
    snes_samurai_moon: ['A Lua Carmesim surge sobre o vilarejo: o mapa do santuario foi roubado.', 'Siga as lanternas sem alertar os guardas da fortaleza.', 'Recupere a chave no corredor dos arqueiros.', 'A passagem de gelo exige paciencia e passos silenciosos.', 'Confronte o general e impeça o despertar do dragao lunar.'],
    snes_ocean_rescue: ['A exploradora parte para o Recife Vivo apos receber um pedido de socorro das tartarugas.', 'Nade entre corais e ajude os animais presos na mare baixa.', 'Uma caverna submarina guarda a fonte da agua turva.', 'Atravesse o jardim de algas e recupere o filtro antigo.', 'Encontre o navio afundado e restaure a vida do recife.'],
    snes_desert_rally: ['A ambulancia parte antes do por do sol com o antidoto para a Cidade-Oasis.', 'Cruze dunas estreitas sem perder o combustivel.', 'Desvie dos escombros no canyon da serpente.', 'A tempestade de areia cobre os marcos da pista.', 'Atravesse as ruinas e entregue o antidoto a tempo.'],
    snes_robot_factory: ['Robo-X desperta durante uma pane que trancou a fabrica automatica.', 'Encontre tres celulas de energia para abrir a ala de montagem.', 'Resgate os robozinhos presos na esteira de pecas.', 'A sala fria esconde o painel que controla os reatores.', 'Desligue o nucleo e reinicie a fabrica com seguranca.'],
    snes_witch_cauldron: ['Um feitiço acidental congelou a vila de Lila; a bruxa precisa preparar um antidoto.', 'Busque folhas de lua no pantano dos vagalumes.', 'O mercado noturno guarda sal de cristal.', 'Na montanha nevada, encontre a chama azul.', 'Misture os ingredientes e desfaça a maldicao no alto da torre.'],
    snes_sky_mail: ['A tempestade rompeu as rotas postais entre as ilhas flutuantes.', 'Entregue a primeira carta na ilha dos moinhos.', 'Leve mapas aos construtores da ponte suspensa.', 'As nuvens eletricas escondem o farol de emergencia.', 'Complete a entrega final antes que as ilhas se afastem.'],
    snes_dino_eggs: ['Uma erupcao desperta no Vale dos Dinossauros e os ovos se espalharam.', 'Procure ovos no bosque de samambaias sem acordar o triceratops.', 'O rio de lava divide o caminho para o ninho.', 'A caverna dos fosseis guarda os ovos mais antigos.', 'Reuna a familia no ninho antes que o vulcao entre em erupcao.'],
    snes_flight_courier: ['A piloto Bia assume a linha postal entre as ilhas do Arquipelago Azul.', 'Uma tempestade fecha a rota dos farois; entregue o remedio na vila costeira.', 'As nuvens escondem uma ponte quebrada entre as montanhas.', 'Um pacote urgente precisa chegar ao observatorio antes do anoitecer.', 'Atravesse a frente fria e encontre a pista de emergencia.', 'A ultima entrega revela quem sabotou os correios do ceu.'],
    snes_flight_ace: ['A esquadra robotica ataca a Cidade Aurora e o esquadrao Relampago decola.', 'Derrube os batedores que protegem a primeira torre de comunicacao.', 'Escolte o dirigivel medico ate o vale de cristal.', 'O inimigo bloqueia o corredor das nuvens com canhoes voadores.', 'Recupere os codigos da base nas montanhas.', 'Enfrente o capitao mecanico sobre o mar de lava.', 'Destrua o nucleo da esquadra e devolva o ceu as cidades.'],
    snes_flight_rescue: ['Um radio antigo pede ajuda depois de uma tempestade sobre as ilhas.', 'Procure sinais de socorro perto das palmeiras.', 'Pouse perto da vila isolada e encontre os sobreviventes.', 'A nevasca esconde o caminho para o abrigo de montanha.', 'Leve todos a salvo para a base de resgate.'],
    snes_flight_polar: ['A expedicao polar perde contato com a base durante uma aurora intensa.', 'Reative o farol da costa congelada.', 'Desvie dos icebergs que cercam a estacao meteorologica.', 'A caverna de vento guarda o transmissor perdido.', 'Ligue o ultimo farol e guie a equipe de volta.'],
    snes_dive_atlantis: ['A jovem mergulhadora encontra o mapa da cidade perdida de Atlantis.', 'Encontre as perolas que abrem o portao do jardim submerso.', 'As ruinas do observatorio guardam uma pista sobre o rei do mar.', 'Uma correnteza atravessa os saloes de coral.', 'Recupere o tridente no templo profundo.', 'Abra o portao final e revele a cidade escondida.'],
    snes_dive_rescue: ['O submarino Aurora recebe um pedido de socorro de uma equipe de mergulho.', 'Siga as bolhas ate a primeira caverna.', 'Retire os destrocos que prendem os exploradores.', 'A correnteza separou a equipe em dois tuneis.', 'Reuna todos e alcance o submarino antes do oxigenio acabar.'],
    snes_dive_coral: ['O guardiao Nilo descobre redes abandonadas sobre o recife.', 'Solte os peixes presos entre os corais rasos.', 'Uma ancora quebrou o jardim de anemonas.', 'Leve o cardume para a lagoa protegida.', 'Encontre a origem da rede e limpe o recife inteiro.'],
    snes_dive_treasure: ['O pequeno Nautilus acha metade de um mapa dentro de um navio afundado.', 'Busque as marcas do mapa entre os destrocos.', 'A caverna escura esconde a segunda coordenada.', 'Desvie das correntes que cercam o farol submerso.', 'Recupere a chave do cofre na cidade afundada.', 'Abra o bau lendario e compartilhe o tesouro com a tripulacao.'],
    snes_crash_marsupial: ['Tico desperta numa ilha de mascaras depois que o cientista Dr. Parafuso rouba seu mapa.', 'Gire para afastar as criaturas e recuperar as frutas da trilha.', 'As cavernas de lava escondem a primeira mascara antiga.', 'Salte pelas pontes da vila sem acordar os guardas.', 'Uma corrida de troncos leva ao laboratorio costeiro.', 'Derrote o robo gigante e escape da ilha.'],
    snes_bugs_carrot: ['Pernalonga descobre que sua cesta de cenouras foi levada para o estudio maluco.', 'Atravesse a fazenda e recupere as cenouras espalhadas.', 'O tunel do coelho tem portas que mudam de lugar.', 'Passe pelo deserto cenografico sem cair nas armadilhas.', 'Encontre a cesta no estudio e volte para a toca.'],
    snes_fox_forest: ['Lupi recebe uma semente brilhante que precisa voltar para a arvore antiga.', 'Leve a semente pela trilha dos esquilos.', 'A neblina cobre o caminho entre as pedras cantantes.', 'Encontre os animais que conhecem a rota da montanha.', 'Plante a semente no coracao da floresta e restaure os ventos.'],
    snes_monkey_temple: ['Milo parte em busca dos idolos que mantem a chuva longe da aldeia.', 'Escale as plataformas da figueira gigante.', 'Pedras rolam pelo corredor do templo antigo.', 'A torre ao por do sol guarda o segundo idolo.', 'Atravesse a ponte suspensa durante a tempestade.', 'Coloque os idolos no altar do topo e proteja a selva.'],
    snes_sport_hoops: ['A equipe Estrelas da Rua recebe um convite para o torneio itinerante.', 'Acerte cestas na quadra do parque para classificar o time.', 'O vento muda os arremessos na arena da praia.', 'A quadra noturna apresenta um aro que se move.', 'A final no estadio orbital decide o trofeu.'],
    snes_sport_penalty: ['A Copa dos Bairros comeca no campinho da escola.', 'Supere o goleiro novato e avance para a final local.', 'A torcida lota o estadio da colina.', 'Um goleiro veloz protege a meta na arena costeira.', 'O placar esta empatado na semifinal.', 'A cobranca final decide quem levanta a copa.'],
    snes_sport_volley: ['A dupla Bia e Leo embarca para o circuito das Ilhas do Saque.', 'Mantenha a bola no ar na praia das palmeiras.', 'O vento forte muda a direcao da quadra flutuante.', 'A neblina cobre a arena entre as montanhas.', 'Venca a final ao por do sol e conquiste o campeonato.'],
    snes_sport_bowling: ['A equipe Pinos Cosmico viaja para o campeonato intergalactico.', 'Aprenda a curva na pista da estacao lunar.', 'Pinos magneticos desviam a bola no planeta vermelho.', 'A pista de gelo exige mira precisa.', 'A final no anel de Saturno coroa o campeao.'],
    snes_3d_jungle: ['A arqueologa Lia encontra uma trilha que so aparece ao correr.', 'Atravesse as pontes antigas e junte fragmentos do mapa.', 'A selva fecha o caminho atras do explorador.', 'Desvie das armadilhas no templo inundado.', 'Suba a passagem de pedra antes do desabamento.', 'Escape das ruinas com o mapa completo.'],
    snes_3d_moon: ['O rover Pingo perde uma roda longe da base orbital.', 'Atravesse crateras e recolha pecas pelo caminho.', 'A poeira lunar esconde fissuras profundas.', 'Uma antiga estacao transmite o sinal de retorno.', 'Chegue a base antes que a bateria do rover termine.'],
    snes_3d_ocean: ['A exploradora Mara segue um cardume luminoso ate um tunel submarino.', 'Atravesse os corais e encontre a corrente azul.', 'A cidade de coral aparece alem de uma fenda estreita.', 'Uma correnteza forte empurra o caminho para as cavernas.', 'Encontre a fonte de luz e devolva vida ao abismo.'],
    snes_3d_dino: ['Uma manada foge quando o vulcao desperta no vale.', 'Guie os pequenos dinossauros pelas trilhas de samambaias.', 'Desvie das rochas que caem no desfiladeiro.', 'A manada cruza um campo de lava resfriada.', 'Encontre a ponte para o vale seguro.', 'Conduza todos para longe da erupcao.'],
    snes_liana_legend: ['A aldeia de Aru perdeu o tambor que protege a floresta. Nara parte pelas trilhas antigas.', 'Aprenda a balançar nas lianas para cruzar o rio.', 'Agache sob galhos baixos e afaste os guardioes da mata.', 'A caverna dos ecos esconde o primeiro fragmento do tambor.', 'Cruze as copas durante a tempestade.', 'Encontre o mapa nas ruinas da praia.', 'A fortaleza de pedra guarda o ultimo caminho.', 'Toque o tambor no alto da montanha e restaure a floresta.'],
    snes_star_wing: ['A piloto Vega recebe um alerta: a frota Nebula entrou no sistema solar.', 'Defenda a estacao orbital dos primeiros caças.', 'Escolte cargueiros pelo cinturão de asteroides.', 'A lua de gelo esconde uma antena inimiga.', 'Abra passagem entre os destrocos da batalha.', 'Proteja a colonia de Marte.', 'Atravesse o portal de dobra perseguindo o almirante.', 'Desarme a nave-mae e liberte o sistema.'],
    snes_nautilus_deep: ['O submarino Nautilus capta uma mensagem vinda da cidade perdida de Thalassa.', 'Explore o recife e recupere os marcadores da equipe cientifica.', 'Uma caverna estreita leva aos jardins de coral.', 'Desvie das minas no antigo canal de carga.', 'Resgate a tripulacao presa junto ao farol afundado.', 'As ruinas guardam a chave do elevador submarino.', 'Atravesse a correnteza que protege o palacio.', 'Reative o farol de Thalassa e guie todos de volta.'],
    snes_neon_fists: ['A gangue Circuito tomou os bairros de Neon e apagou a rede eletrica.', 'Abra caminho no mercado noturno e proteja os moradores.', 'Desvie dos golpes na estacao de trem.', 'O estacionamento vertical esconde o primeiro chefe.', 'A usina envia capangas para bloquear a ponte.', 'Atravesse os telhados durante a chuva de neon.', 'Derrote os campeoes do distrito central.', 'Enfrente o chefe Circuito e religue a cidade.'],
    snes_lost_valley_3d: ['A exploradora Lia encontra um vale que nao aparece em nenhum mapa.', 'Siga as pedras luminosas ate a primeira ponte.', 'Desvie das ruinas que desmoronam na selva.', 'Um rio subterraneo corta o caminho para o templo.', 'Atravesse o campo de cristais antes do por do sol.', 'As geleiras escondem a passagem para o observatorio.', 'A ultima trilha contorna o vulcao adormecido.', 'Encontre a saida do Vale Perdido e revele seu mapa.'],
    snes_crystal_3d: [
        'Caverna 1: O Portal de Cristal está instável. Corra pelas pistas e colete as gemas para estabilizá-lo.',
        'Caverna 2: As rochas caíram sobre a estrada. Desvie, salte e mantenha a velocidade até o portal.',
        'Caverna 3: O gelo reflete o caminho. Portões de cristal bloqueiam as pistas estreitas.',
        'Caverna 4: Na noite eterna, as gemas brilham como estrelas. Não pare até o portal.',
        'Caverna 5: O castelo de cristal é a última passagem. Atravesse as três pistas e escape da caverna.'
    ]
};

// Complete campanhas curtas com capitulos novos, mantendo o elenco e a missao de cada jogo.
for (const game of window.RETRO_GAMES_DATABASE.filter(item => item.platform === 'sness')) {
    const chapters = SNES_STORIES[game.id];
    if (!chapters) continue;
    const profile = SNES_GAME_PROFILES[game.id] || {};
    const stageCount = Math.max(8, Number(game.stageCount) || 8);
    while (chapters.length < stageCount) {
        const stage = chapters.length + 1;
        const theme = (profile.themes || [])[((stage - 1) % ((profile.themes || []).length || 1))] || 'territorio desconhecido';
        const title = game.title;
        let chapter;
        if (profile.mode === 'flight') chapter = `Rota ${stage}: A esquadra inimiga reforca ${theme}. Pilote ${title}, derrube os atacantes e proteja a rota da missao.`;
        else if (profile.mode === 'dive') chapter = `Regiao ${stage}: Um novo setor de ${theme} esconde perigos e pistas. Explore ${title}, supere as criaturas e avance no resgate.`;
        else if (profile.mode === 'sport') chapter = `Etapa ${stage}: A arena de ${theme} recebe uma disputa mais dificil. Leve ${title} a final e conquiste o campeonato.`;
        else if (profile.mode === 'stealth') chapter = `Missao ${stage}: A vigilancia aumenta em ${theme}. Use as sombras, recupere os itens e conclua a jornada de ${title}.`;
        else if (profile.mode === 'rpg') chapter = `Capitulo ${stage}: Um novo guardiao protege ${theme}. Prepare ${title} para a batalha e recupere mais uma parte da Coroa.`;
        else if (profile.mode === 'climb') chapter = `Expedicao ${stage}: A subida por ${theme} fica mais perigosa. Alcance o alto e cumpra o objetivo de ${title}.`;
        else if (profile.mode === 'crystal') chapter = `Trilha ${stage}: Uma rota mais longa atravessa ${theme}. Desvie dos obstaculos, recolha cristais e guie ${title} ate a saida.`;
        else if (profile.mode === 'action') chapter = `Fase ${stage}: A trilha de ${theme} guarda novos guardioes. Lute, salte, use as lianas e aproxime ${title} do objetivo.`;
        else chapter = `Fase ${stage}: Novos perigos cercam ${theme}. Supere os inimigos e obstaculos para que ${title} avance rumo ao objetivo final.`;
        chapters.push(chapter);
    }
}

const SNES_THEMES = {
    grass: { sky: '#74d7ff', sky2: '#d8f6ff', far: '#76b96d', mid: '#3f9259', ground: '#8b5a2b', ground2: '#6d421f', top: '#59d06d', accent: '#ffe066', enemy: '#d84a4a', haze: '#e8fff2' },
    sunset: { sky: '#ff9a62', sky2: '#ffe0a3', far: '#9a5572', mid: '#6e355d', ground: '#6e432b', ground2: '#4b2a20', top: '#dc8f45', accent: '#ffe066', enemy: '#8f3a7b', haze: '#ffe8cf' },
    cave: { sky: '#17152c', sky2: '#33284f', far: '#3a3158', mid: '#241e3e', ground: '#4f4366', ground2: '#332a49', top: '#846aa8', accent: '#75e7ff', enemy: '#b4478a', haze: '#221b35' },
    ice: { sky: '#b9eeff', sky2: '#f7ffff', far: '#b6d9ec', mid: '#7faec8', ground: '#d9f4ff', ground2: '#9ecce2', top: '#ffffff', accent: '#38bdf8', enemy: '#5f8ec9', haze: '#f0fdff' },
    castle: { sky: '#2b2342', sky2: '#6d4763', far: '#533d5f', mid: '#34283f', ground: '#5e4f68', ground2: '#3b3044', top: '#9a7c9e', accent: '#ffd166', enemy: '#b04f5e', haze: '#35283e' },
    night: { sky: '#0e173d', sky2: '#263d74', far: '#24375f', mid: '#142746', ground: '#3e4b6b', ground2: '#263149', top: '#6678a3', accent: '#ffdf6b', enemy: '#9c4a7c', haze: '#18274b' },
    jungle: { sky: '#1f8a63', sky2: '#8fe0a3', far: '#276e4a', mid: '#164d39', ground: '#72502d', ground2: '#4d341d', top: '#4fbd59', accent: '#ffcf4a', enemy: '#ca6a32', haze: '#c8efc0' },
    beach: { sky: '#7fdcff', sky2: '#fff2b7', far: '#45b9bf', mid: '#328a9c', ground: '#e8c477', ground2: '#bd9350', top: '#ffe5a3', accent: '#ff7a5c', enemy: '#b65a42', haze: '#fff5d6' },
    crystal: { sky: '#07184a', sky2: '#3a2183', far: '#291c72', mid: '#12205d', ground: '#222a67', ground2: '#101941', top: '#6be8ff', accent: '#ff6ee7', enemy: '#ff557f', haze: '#102560' }
};

class RetroSnesGames {
    constructor(engine) {
        this.e = engine;
        this.ctx = engine.ctx;
        this.type = 'snes_platformer';
        this.game = null;
        this.profile = SNES_GAME_PROFILES.snes_super_salto;
        this.s = null;
        this.cleared = false;
        this.stageCount = 5;
    }

    init(type) {
        this.type = type;
        this.game = this.e.currentGame || { id: 'snes_super_salto', stageCount: 5 };
        this.profile = SNES_GAME_PROFILES[this.game.id] || SNES_GAME_PROFILES.snes_super_salto;
        this.stageCount = Math.max(1, Number(this.game.stageCount) || this.profile.themes.length);
        this.cleared = false;
        this.mode = this.profile.mode || 'classic';
        if (type === 'snes_3d') this.init3D();
        else if (this.mode === 'flight' || this.mode === 'dive') this.initExpedition();
        else if (this.mode === 'sport') this.initSport();
        else if (this.mode === 'action') { this.initPlatformer(); this.setupActionAdventure(); }
        else if (this.mode === 'fighter') this.initFighter();
        else if (this.mode === 'quest') { this.initPlatformer(); this.setupQuest(); }
        else if (this.mode === 'climb') this.initClimb();
        else if (this.mode === 'stealth') this.initStealth();
        else if (this.mode === 'rpg') this.initRpg();
        else this.initPlatformer();
    }

    update(dt) {
        if (!this.s || this.cleared) return;
        if (this.type === 'snes_3d') this.update3D(dt);
        else if (this.mode === 'flight' || this.mode === 'dive') this.updateExpedition(dt);
        else if (this.mode === 'sport') this.updateSport(dt);
        else if (this.mode === 'fighter') this.updateFighter(dt);
        else if (this.mode === 'climb') this.updateClimb(dt);
        else if (this.mode === 'stealth') this.updateStealth(dt);
        else if (this.mode === 'rpg') this.updateRpg(dt);
        else this.updatePlatformer(dt);
    }

    render() {
        if (!this.s) return;
        if (this.type === 'snes_3d') this.render3D();
        else if (this.mode === 'flight' || this.mode === 'dive') this.renderExpedition();
        else if (this.mode === 'sport') this.renderSport();
        else if (this.mode === 'fighter') this.renderFighter();
        else if (this.mode === 'climb') this.renderClimb();
        else if (this.mode === 'stealth') this.renderStealth();
        else if (this.mode === 'rpg') this.renderRpg();
        else this.renderPlatformer();
    }

    clamp(value, min, max) {
        return Math.max(min, Math.min(max, value));
    }

    hashSeed(value) {
        let hash = 2166136261;
        const text = String(value);
        for (let i = 0; i < text.length; i++) {
            hash ^= text.charCodeAt(i);
            hash = Math.imul(hash, 16777619);
        }
        return hash >>> 0;
    }

    rngFrom(seed) {
        let state = seed >>> 0;
        return () => {
            state = (state + 0x6D2B79F5) | 0;
            let value = Math.imul(state ^ (state >>> 15), 1 | state);
            value = (value + Math.imul(value ^ (value >>> 7), 61 | value)) ^ value;
            return ((value ^ (value >>> 14)) >>> 0) / 4294967296;
        };
    }

    overlap(a, b) {
        return a.x < b.x + b.w && a.x + a.w > b.x && a.y < b.y + b.h && a.y + a.h > b.y;
    }

    text(value, x, y, size, color, align = 'left', weight = 'bold') {
        this.ctx.fillStyle = color;
        this.ctx.font = `${weight} ${size}px "VT323", "Courier New", monospace`;
        this.ctx.textAlign = align;
        this.ctx.textBaseline = 'alphabetic';
        this.ctx.fillText(String(value), x, y);
    }

    addParticles(x, y, color, count = 8, speed = 120) {
        const s = this.s;
        if (!s) return;
        for (let i = 0; i < count; i++) {
            const angle = Math.random() * Math.PI * 2;
            const velocity = speed * (0.35 + Math.random() * 0.8);
            s.particles.push({ x, y, vx: Math.cos(angle) * velocity, vy: Math.sin(angle) * velocity - 30, life: 0.5 + Math.random() * 0.35, maxLife: 0.85, color });
        }
    }

    initPlatformer() {
        const stage = Math.max(1, this.e.level);
        const themeName = this.profile.themes[(stage - 1) % this.profile.themes.length] || 'grass';
        const theme = SNES_THEMES[themeName] || SNES_THEMES.grass;
        const rand = this.rngFrom(this.hashSeed(`${this.game.id}:${stage}:${this.stageCount}`));
        const width = Math.min(4700, 2550 + stage * 270 + Math.floor(rand() * 320));
        const segments = [];
        let cursor = 0;
        while (cursor < width) {
            let segmentWidth = 320 + Math.floor(rand() * 260);
            if (cursor + segmentWidth > width) segmentWidth = width - cursor;
            if (segmentWidth < 90) break;
            segments.push({ x: cursor, y: 420, w: segmentWidth, h: 60 });
            cursor += segmentWidth;
            if (cursor < width - 480) cursor += 58 + Math.floor(rand() * 38);
        }
        if (!segments.length) segments.push({ x: 0, y: 420, w: width, h: 60 });
        const platforms = segments.map(segment => ({ x: segment.x, y: segment.y, w: segment.w, h: segment.h, ground: true }));
        for (let i = 0; i < 10 + stage * 2; i++) {
            const segment = segments[1 + Math.floor(rand() * Math.max(1, segments.length - 1))] || segments[segments.length - 1];
            const platformWidth = 72 + Math.floor(rand() * 92);
            const maxOffset = Math.max(10, segment.w - platformWidth - 54);
            const platformX = segment.x + 30 + rand() * maxOffset;
            const platformY = 248 + Math.floor(rand() * 120);
            const moving = i % 5 === 2 && platformY < 350;
            platforms.push({ x: platformX, y: platformY, w: platformWidth, h: 18, move: moving, baseX: platformX, amp: 34 + rand() * 48, speed: 0.8 + rand() * 0.8, phase: rand() * Math.PI * 2 });
        }
        const coins = [];
        let totalCoins = 0;
        platforms.forEach(platform => {
            const count = platform.ground ? Math.floor(platform.w / 190) : 2;
            for (let i = 0; i < count; i++) {
                const coinX = platform.ground ? platform.x + 70 + rand() * Math.max(8, platform.w - 120) : platform.x + 16 + (i + 0.5) * ((platform.w - 32) / Math.max(1, count));
                const coinY = platform.ground ? 382 : platform.y - 24;
                if (coinX > 90 && coinX < width - 140) {
                    coins.push({ x: coinX, y: coinY, phase: rand() * Math.PI * 2, collected: false });
                    totalCoins++;
                }
            }
        });
        const goalX = width - 150;
        const enemies = [];
        const enemyCount = 4 + stage + Math.floor(rand() * 3);
        for (let i = 0; i < enemyCount; i++) {
            const usePlatform = !this.profile.attack && rand() < 0.28 && platforms.length > segments.length;
            const platform = usePlatform ? platforms[segments.length + Math.floor(rand() * Math.max(1, platforms.length - segments.length))] : segments[1 + Math.floor(rand() * Math.max(1, segments.length - 1))];
            if (!platform) continue;
            const enemyWidth = 28;
            const enemyHeight = 26;
            const minX = platform.x + 18;
            const maxX = platform.x + platform.w - enemyWidth - 18;
            if (maxX <= minX) continue;
            const enemyX = minX + rand() * (maxX - minX);
            if (enemyX > goalX - 230) continue;
            enemies.push({ x: enemyX, y: platform.y - enemyHeight, w: enemyWidth, h: enemyHeight, vx: (rand() < 0.5 ? -1 : 1) * (42 + stage * 4), minX, maxX, alive: true, anim: rand() * 6, kind: this.profile.style });
        }
        const hazards = [];
        const hazardCount = 3 + stage + Math.floor(rand() * 3);
        for (let i = 0; i < hazardCount; i++) {
            const segment = segments[Math.floor(rand() * segments.length)];
            const hazardX = segment.x + 50 + rand() * Math.max(10, segment.w - 120);
            if (hazardX < 260 || hazardX > goalX - 250) continue;
            if (this.profile.style === 'ape' && rand() < 0.62) {
                hazards.push({ type: 'barrel', x: hazardX, y: 390, w: 28, h: 30, vx: -(55 + stage * 7), alive: true });
            } else {
                hazards.push({ type: 'spike', x: hazardX, y: 404, w: 36, h: 16, alive: true });
            }
        }
        const powerups = [];
        if (platforms.length > segments.length + 2) {
            const platform = platforms[segments.length + Math.floor(rand() * (platforms.length - segments.length))];
            powerups.push({ x: platform.x + platform.w / 2, y: platform.y - 30, w: 20, h: 20, type: 'star', collected: false, phase: rand() * 6 });
        }
        this.s = {
            width,
            themeName,
            theme,
            stage,
            time: 0,
            camera: 0,
            particles: [],
            shake: 0,
            platforms,
            segments,
            coins,
            totalCoins,
            collectedCoins: 0,
            story: (SNES_STORIES[this.game.id] || [])[stage - 1] || '',
            storyTimer: 8,
            message: '',
            messageTimer: 0,
            enemies,
            hazards,
            powerups,
            goal: { x: goalX, y: 328, w: 30, h: 92 },
            player: {
                x: 42,
                y: 386,
                w: 22,
                h: 34,
                vx: 0,
                vy: 0,
                onGround: true,
                jumps: 0,
                facing: 1,
                anim: 0,
                attack: 0,
                power: 0
            }
        };
    }

    setupQuest() {
        const s = this.s;
        s.mode = 'quest';
        const gateX = Math.max(900, s.goal.x - 560);
        const candidates = s.platforms
            .filter(platform => !platform.ground && !platform.move && platform.x > 130 && platform.x + platform.w < gateX - 120)
            .sort((a, b) => a.x - b.x);
        const spots = [];
        if (candidates.length >= 3) {
            spots.push(candidates[Math.floor(candidates.length * 0.12)]);
            spots.push(candidates[Math.floor(candidates.length * 0.48)]);
            spots.push(candidates[Math.floor(candidates.length * 0.82)]);
        } else {
            const fallback = [Math.max(240, gateX - 460), gateX - 300, gateX - 150];
            fallback.forEach(x => spots.push({ x, y: 408, w: 70, h: 16 }));
        }
        s.sigils = spots.map((platform, index) => ({
            x: platform.x + platform.w / 2,
            y: platform.y - 28,
            phase: index * 1.7,
            collected: false
        }));
        s.gate = { x: gateX, y: 78, w: 26, h: 342, open: false };
        s.sage = { x: 112, y: 380, w: 26, h: 40, phase: 0 };
        s.sigilCount = 0;
        s.storyTimer = 8;
        s.message = `COLETE 3 ${this.profile.questItem || 'SELOS'} PARA ABRIR ${this.profile.questGate || 'O SANTUARIO'}`;
        s.messageTimer = 5;
        const stories = SNES_STORIES[this.game.id] || ['Uma nova lenda começa.'];
        s.story = stories[(s.stage - 1) % stories.length];
    }

    setupActionAdventure() {
        const s = this.s;
        s.mode = 'action';
        s.ropes = [];
        for (let x = 440, i = 0; x < s.width - 260; x += 590, i++) s.ropes.push({ x, y: 170 + (i % 3) * 22, length: 205, phase: i * 0.7 });
        for (let x = 620; x < s.goal.x - 180; x += 730) s.hazards.push({ type: 'duck', x, y: 382, w: 72, h: 18, alive: true });
        s.message = 'A/ESPACO PULA E ATACA  |  PERTO DA LIANA, A AGARRA/SOLTA  |  BAIXO AGACHA  |  LB/RB/B GOLPE ESPECIAL';
        s.messageTimer = 7;
    }

    updatePlatformer(dt) {
        const s = this.s;
        const p = s.player;
        const profile = this.profile;
        s.time += dt;
        s.shake = Math.max(0, s.shake - dt * 3.5);
        if (s.storyTimer > 0) s.storyTimer = Math.max(0, s.storyTimer - dt);
        if (s.messageTimer > 0) s.messageTimer = Math.max(0, s.messageTimer - dt);
        p.attack = Math.max(0, p.attack - dt);
        p.power = Math.max(0, p.power - dt);
        p.anim += dt * (1 + Math.abs(p.vx) / 160);

        const left = this.e.isPressed('ArrowLeft') || this.e.isPressed('KeyA');
        const right = this.e.isPressed('ArrowRight') || this.e.isPressed('KeyD');
        const down = this.e.isPressed('ArrowDown') || this.e.isPressed('KeyS');
        if (this.mode === 'action' && down && p.onGround && !p.ropeState) {
            if (!p.crouching) { p.y += p.h - 20; p.h = 20; p.crouching = true; }
        } else if (p.crouching) { p.y -= 14; p.h = 34; p.crouching = false; }
        const maxSpeed = profile.speed * (p.power > 0 ? 1.18 : 1) * (p.crouching ? 0.48 : 1);
        const acceleration = p.onGround ? 1500 : 980;
        if (left && !right) {
            p.vx -= acceleration * dt;
            p.facing = -1;
        } else if (right && !left) {
            p.vx += acceleration * dt;
            p.facing = 1;
        } else {
            p.vx *= Math.pow(0.002, dt);
        }
        p.vx = this.clamp(p.vx, -maxSpeed, maxSpeed);

        const jumpPressed = this.e.justPressed('Space') || this.e.justPressed('ArrowUp') || this.e.justPressed('KeyW');
        let attachedNow = false, releasedRope = false;
        if (this.mode === 'action' && jumpPressed && !p.ropeState) {
            const centerX = p.x + p.w / 2, centerY = p.y + p.h / 2;
            const rope = s.ropes.find(item => Math.abs(centerX - item.x) < 48 && Math.abs(centerY - (item.y + item.length)) < 78);
            if (rope) {
                p.crouching = false; p.h = 34;
                p.ropeState = { rope, angle: Math.atan2(centerX - rope.x, Math.max(1, centerY - rope.y)), angularVelocity: 0 };
                p.vx = 0; p.vy = 0; p.onGround = false; attachedNow = true;
                if (window.retroAudio) window.retroAudio.playPowerup();
            }
        }
        if (this.mode === 'action' && p.ropeState && jumpPressed && !attachedNow) {
            const swing = p.ropeState; p.vx = this.clamp(Math.cos(swing.angle) * swing.angularVelocity * swing.rope.length + p.facing * 220, -profile.speed * 1.7, profile.speed * 1.7);
            p.vy = -Math.max(220, Math.abs(Math.sin(swing.angle) * swing.angularVelocity * swing.rope.length));
            p.ropeState = null; releasedRope = true;
        }
        if (jumpPressed && !attachedNow && !releasedRope && !p.ropeState && !p.crouching) {
            if (p.onGround) {
                p.vy = -profile.jump;
                p.onGround = false;
                p.jumps = 1;
                this.addParticles(p.x + p.w / 2, p.y + p.h, '#ffffff', 5, 70);
                if (window.retroAudio) window.retroAudio.playJump();
            } else if (profile.doubleJump && p.jumps < 2) {
                p.vy = -profile.jump * 0.88;
                p.jumps = 2;
                this.addParticles(p.x + p.w / 2, p.y + p.h / 2, '#b388ff', 8, 95);
                if (window.retroAudio) window.retroAudio.playJump();
            }
        }
        if (profile.attack && (this.e.justPressed('KeyV') || this.e.justPressed('KeyB'))) {
            p.attack = 0.24;
            if (window.retroAudio) window.retroAudio.playCoin();
        }
        if (this.mode === 'action' && jumpPressed && !attachedNow) p.attack = Math.max(p.attack, 0.18);

        const previousBottom = p.y + p.h;
        if (p.ropeState) {
            const swing = p.ropeState;
            if (left) { swing.angularVelocity -= 2.8 * dt; p.facing = -1; }
            if (right) { swing.angularVelocity += 2.8 * dt; p.facing = 1; }
            swing.angularVelocity += -Math.sin(swing.angle) * 1.7 * dt;
            swing.angularVelocity = this.clamp(swing.angularVelocity, -2.8, 2.8);
            swing.angle = this.clamp(swing.angle + swing.angularVelocity * dt, -1.35, 1.35);
            p.x = swing.rope.x + Math.sin(swing.angle) * swing.rope.length - p.w / 2;
            p.y = swing.rope.y + Math.cos(swing.angle) * swing.rope.length - p.h / 2;
            p.vy = 0; p.onGround = false;
        } else {
            p.vy = Math.min(920, p.vy + profile.gravity * dt);
            p.y += p.vy * dt;
            p.x += p.vx * dt;
        }
        p.x = this.clamp(p.x, 0, s.width - p.w);
        if (s.gate && !s.gate.open && p.x < s.gate.x && p.x + p.w > s.gate.x) {
            p.x = s.gate.x - p.w;
            p.vx = Math.min(0, p.vx);
            if (!s.gate.warned) {
                s.gate.warned = true;
                s.message = `${this.profile.questGate || 'O PORTAO'} ESTA SELADO. ENCONTRE 3 ${this.profile.questItem || 'SELOS'}.`;
                s.messageTimer = 2.2;
            }
        }
        if (!p.ropeState) p.onGround = false;

        s.platforms.forEach(platform => {
            if (p.ropeState) return;
            if (platform.move) platform.x = platform.baseX + Math.sin(s.time * platform.speed + platform.phase) * platform.amp;
            if (p.x + p.w > platform.x && p.x < platform.x + platform.w &&
                previousBottom <= platform.y + 4 && p.y + p.h >= platform.y && p.vy >= 0) {
                p.y = platform.y - p.h;
                p.vy = 0;
                p.onGround = true;
                p.jumps = 0;
            }
        });

        if (p.y > 500) {
            this.hitPlayer('fall');
            return;
        }

        s.enemies.forEach(enemy => {
            if (!enemy.alive) return;
            enemy.x += enemy.vx * dt;
            enemy.anim += dt * 4;
            if (enemy.x < enemy.minX) {
                enemy.x = enemy.minX;
                enemy.vx = Math.abs(enemy.vx);
            } else if (enemy.x > enemy.maxX) {
                enemy.x = enemy.maxX;
                enemy.vx = -Math.abs(enemy.vx);
            }
        });

        s.hazards.forEach(hazard => {
            if (!hazard.alive) return;
            if (hazard.type === 'barrel') {
                hazard.x += hazard.vx * dt;
                if (hazard.x < -60 || hazard.x > s.width + 60) hazard.alive = false;
            }
        });

        for (const coin of s.coins) {
            if (coin.collected) continue;
            if (Math.abs(p.x + p.w / 2 - coin.x) < 24 && Math.abs(p.y + p.h / 2 - coin.y) < 28) {
                coin.collected = true;
                s.collectedCoins++;
                this.e.addScore(75);
                this.addParticles(coin.x, coin.y, '#ffe066', 4, 70);
                if (window.retroAudio) window.retroAudio.playCoin();
            }
        }

        s.powerups.forEach(powerup => {
            if (powerup.collected) return;
            if (Math.abs(p.x + p.w / 2 - powerup.x) < 26 && Math.abs(p.y + p.h / 2 - powerup.y) < 28) {
                powerup.collected = true;
                p.power = 9;
                this.e.addScore(400);
                this.addParticles(powerup.x, powerup.y, '#75e7ff', 12, 110);
                if (window.retroAudio) window.retroAudio.playPowerup();
            }
        });

        if (s.sigils) {
            for (const sigil of s.sigils) {
                if (sigil.collected) continue;
                if (Math.abs(p.x + p.w / 2 - sigil.x) < 30 && Math.abs(p.y + p.h / 2 - sigil.y) < 34) {
                    sigil.collected = true;
                    s.sigilCount++;
                    this.e.addScore(900);
                    this.addParticles(sigil.x, sigil.y, '#ffd166', 16, 140);
                    if (window.retroAudio) window.retroAudio.playPowerup();
                    if (s.sigilCount >= s.sigils.length) {
                        s.gate.open = true;
                        s.message = `OS ${this.profile.questItem || 'SELOS'} BRILHAM! ${this.profile.questGate || 'O PORTAO'} SE ABRIU.`;
                        s.messageTimer = 3.2;
                        s.shake = 0.5;
                    } else {
                        s.message = `${this.profile.questItem || 'SELO'} ${s.sigilCount}/3 ENCONTRADOS`;
                        s.messageTimer = 2;
                    }
                }
            }
        }

        const attackBox = { x: p.facing > 0 ? p.x + p.w : p.x - 30, y: p.y + 5, w: 34, h: p.h - 10 };
        for (const enemy of s.enemies) {
            if (!enemy.alive) continue;
            if (p.attack > 0 && this.overlap(attackBox, enemy)) {
                enemy.alive = false;
                this.e.addScore(250);
                this.addParticles(enemy.x + enemy.w / 2, enemy.y + enemy.h / 2, '#ffec99', 10, 110);
                if (window.retroAudio) window.retroAudio.playHit(240);
                continue;
            }
            if (!this.overlap(p, enemy)) continue;
            if (p.vy > 0 && previousBottom <= enemy.y + 12) {
                enemy.alive = false;
                p.vy = -285;
                p.jumps = 1;
                this.e.addScore(150);
                s.shake = 0.18;
                this.addParticles(enemy.x + enemy.w / 2, enemy.y + enemy.h / 2, '#ff8a8a', 8, 90);
                if (window.retroAudio) window.retroAudio.playHit(300);
            } else {
                this.hitPlayer('enemy');
                return;
            }
        }

        for (const hazard of s.hazards) {
            if (!hazard.alive) continue;
            if (this.overlap(p, hazard)) {
                this.hitPlayer(hazard.type);
                return;
            }
        }

        if (this.overlap(p, s.goal)) {
            this.completeStage();
            return;
        }

        for (let i = s.particles.length - 1; i >= 0; i--) {
            const particle = s.particles[i];
            particle.life -= dt;
            particle.x += particle.vx * dt;
            particle.y += particle.vy * dt;
            particle.vy += 260 * dt;
            if (particle.life <= 0) s.particles.splice(i, 1);
        }

        const cameraTarget = this.clamp(p.x - 245, 0, Math.max(0, s.width - 640));
        s.camera += (cameraTarget - s.camera) * Math.min(1, dt * 8);
    }

    hitPlayer(reason) {
        if (this.cleared || this.e.gameOver) return;
        const lostLife = this.e.loseLife();
        if (lostLife && !this.e.gameOver) {
            this.addParticles(this.s.player.x + this.s.player.w / 2, this.s.player.y + this.s.player.h / 2, '#ff4d6d', 14, 150);
            this.init(this.type);
            return;
        }
        if (!lostLife && reason === 'fall') this.respawnPlayer();
    }

    respawnPlayer() {
        const p = this.s.player;
        p.x = 42;
        p.y = 386;
        p.vx = 0;
        p.vy = 0;
        p.onGround = true;
        p.jumps = 0;
        this.s.camera = 0;
    }

    completeStage() {
        if (this.cleared) return;
        this.cleared = true;
        this.e.addScore(1200 + this.s.stage * 250);
        const playerX = this.s.player ? this.s.player.x + this.s.player.w / 2 : (Number.isFinite(this.s.px) ? this.s.px : (Number.isFinite(this.s.playerX) ? this.s.playerX : 320));
        const playerY = this.s.player ? this.s.player.y + this.s.player.h / 2 : (Number.isFinite(this.s.py) ? this.s.py : 370);
        this.addParticles(playerX, playerY, '#ffe066', 20, 180);
        if (window.retroAudio) window.retroAudio.playPowerup();
        if (this.s.stage >= this.stageCount) {
            this.e.triggerVictory();
            return;
        }
        this.e.advanceLevel();
        this.init(this.type);
    }

    drawCloud(x, y, scale, color) {
        const ctx = this.ctx;
        ctx.fillStyle = color;
        ctx.beginPath();
        ctx.arc(x, y, 18 * scale, 0, Math.PI * 2);
        ctx.arc(x + 22 * scale, y - 8 * scale, 24 * scale, 0, Math.PI * 2);
        ctx.arc(x + 50 * scale, y, 17 * scale, 0, Math.PI * 2);
        ctx.rect(x, y - 2 * scale, 50 * scale, 17 * scale);
        ctx.fill();
    }

    drawBackground(themeName, camera) {
        const ctx = this.ctx;
        const theme = SNES_THEMES[themeName] || SNES_THEMES.grass;
        const gradient = ctx.createLinearGradient(0, 0, 0, 480);
        gradient.addColorStop(0, theme.sky);
        gradient.addColorStop(0.68, theme.sky2);
        gradient.addColorStop(1, theme.haze);
        ctx.fillStyle = gradient;
        ctx.fillRect(0, 0, 640, 480);

        if (themeName === 'night' || themeName === 'cave') {
            ctx.fillStyle = 'rgba(255,255,255,0.72)';
            for (let i = 0; i < 42; i++) {
                const x = ((i * 137 - camera * 0.08) % 680 + 680) % 680 - 20;
                const y = 20 + ((i * 71) % 190);
                const size = i % 7 === 0 ? 2 : 1;
                ctx.fillRect(x, y, size, size);
            }
            ctx.fillStyle = 'rgba(255,246,194,0.9)';
            ctx.beginPath();
            ctx.arc(535, 78, 28, 0, Math.PI * 2);
            ctx.fill();
        } else {
            ctx.fillStyle = 'rgba(255,246,194,0.9)';
            ctx.beginPath();
            ctx.arc(535, 78, 30, 0, Math.PI * 2);
            ctx.fill();
            ctx.fillStyle = 'rgba(255,255,255,0.42)';
            ctx.beginPath();
            ctx.arc(535, 78, 48, 0, Math.PI * 2);
            ctx.fill();
            for (let i = 0; i < 6; i++) {
                const x = ((i * 181 - camera * 0.12) % 820 + 820) % 820 - 90;
                this.drawCloud(x, 56 + (i % 3) * 34, 0.65 + (i % 2) * 0.22, 'rgba(255,255,255,0.78)');
            }
        }

        ctx.fillStyle = theme.far;
        ctx.beginPath();
        ctx.moveTo(0, 310);
        for (let i = 0; i <= 7; i++) {
            const x = i * 110 - ((camera * 0.18) % 110);
            ctx.lineTo(x, 190 + Math.sin(i * 1.7 + 1.2) * 62);
            ctx.lineTo(x + 55, 310);
        }
        ctx.lineTo(640, 310);
        ctx.lineTo(640, 480);
        ctx.lineTo(0, 480);
        ctx.fill();

        ctx.fillStyle = theme.mid;
        ctx.beginPath();
        ctx.moveTo(0, 365);
        for (let i = 0; i <= 9; i++) {
            const x = i * 90 - ((camera * 0.36) % 90);
            ctx.lineTo(x, 270 + Math.sin(i * 1.3) * 38);
            ctx.lineTo(x + 46, 365);
        }
        ctx.lineTo(640, 365);
        ctx.lineTo(640, 480);
        ctx.lineTo(0, 480);
        ctx.fill();

        if (themeName === 'jungle' || themeName === 'grass') {
            ctx.fillStyle = themeName === 'jungle' ? 'rgba(18,69,42,0.5)' : 'rgba(43,130,80,0.46)';
            for (let i = 0; i < 9; i++) {
                const x = ((i * 112 - camera * 0.3) % 940 + 940) % 940 - 80;
                ctx.fillRect(x, 280, 12, 120);
                ctx.beginPath();
                ctx.arc(x + 6, 270, 36, 0, Math.PI * 2);
                ctx.fill();
            }
        }
    }

    drawPlatform(platform, theme) {
        const ctx = this.ctx;
        if (platform.ground) {
            ctx.fillStyle = theme.ground;
            ctx.fillRect(platform.x, platform.y, platform.w, platform.h);
            ctx.fillStyle = theme.ground2;
            for (let x = platform.x + 12; x < platform.x + platform.w; x += 28) ctx.fillRect(x, platform.y + 17, 3, platform.h - 17);
            for (let y = platform.y + 24; y < platform.y + platform.h; y += 18) ctx.fillRect(platform.x, y, platform.w, 2);
            ctx.fillStyle = theme.top;
            ctx.fillRect(platform.x, platform.y, platform.w, 8);
            ctx.fillStyle = 'rgba(255,255,255,0.22)';
            ctx.fillRect(platform.x, platform.y, platform.w, 2);
        } else {
            ctx.fillStyle = platform.move ? '#7650a9' : theme.ground;
            ctx.fillRect(platform.x, platform.y, platform.w, platform.h);
            ctx.fillStyle = platform.move ? '#b48cff' : theme.top;
            ctx.fillRect(platform.x, platform.y, platform.w, 5);
            ctx.fillStyle = 'rgba(0,0,0,0.18)';
            for (let x = platform.x + 8; x < platform.x + platform.w; x += 18) ctx.fillRect(x, platform.y + 9, 2, 7);
            if (platform.move) {
                ctx.fillStyle = '#d9c2ff';
                ctx.fillRect(platform.x + 4, platform.y + platform.h, 5, 8);
                ctx.fillRect(platform.x + platform.w - 9, platform.y + platform.h, 5, 8);
            }
        }
    }

    drawCoin(coin, time) {
        const ctx = this.ctx;
        if (this.profile.style === 'rabbit') {
            const y = coin.y + Math.sin(time * 4 + coin.phase) * 3;
            ctx.save(); ctx.translate(coin.x, y); ctx.rotate(-0.25);
            ctx.fillStyle = '#f28c28'; ctx.beginPath(); ctx.moveTo(-5, -8); ctx.lineTo(5, -8); ctx.lineTo(0, 10); ctx.closePath(); ctx.fill();
            ctx.fillStyle = '#59a14f'; ctx.fillRect(-5, -13, 3, 7); ctx.fillRect(-1, -14, 3, 8); ctx.fillRect(3, -12, 3, 6);
            ctx.restore(); return;
        }
        const scale = Math.max(0.14, Math.abs(Math.cos(time * 5 + coin.phase)));
        ctx.save();
        ctx.translate(coin.x, coin.y + Math.sin(time * 4 + coin.phase) * 3);
        ctx.scale(scale, 1);
        ctx.fillStyle = '#ffe066';
        ctx.beginPath();
        ctx.arc(0, 0, 9, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#c78600';
        ctx.beginPath();
        ctx.arc(0, 0, 4.5, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
    }

    drawEnemy(enemy) {
        const ctx = this.ctx;
        const theme = this.s.theme;
        if (!enemy.alive) return;
        const wobble = Math.sin(enemy.anim) * 2;
        ctx.save();
        ctx.translate(enemy.x + enemy.w / 2, enemy.y + enemy.h / 2 + wobble);
        if (enemy.vx > 0) ctx.scale(-1, 1);
        const color = enemy.kind === 'ape' ? '#c46a35' : enemy.kind === 'ninja' ? '#55276b' : theme.enemy;
        ctx.fillStyle = color;
        ctx.beginPath();
        ctx.arc(0, 2, 14, Math.PI, 0);
        ctx.fillRect(-14, 2, 28, 11);
        ctx.fillStyle = '#ffffff';
        ctx.beginPath();
        ctx.arc(-5, 1, 4, 0, Math.PI * 2);
        ctx.arc(6, 1, 4, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#161624';
        ctx.beginPath();
        ctx.arc(-5, 1, 2, 0, Math.PI * 2);
        ctx.arc(6, 1, 2, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#161624';
        ctx.fillRect(-10, 22, 8, 4);
        ctx.fillRect(3, 22, 8, 4);
        if (enemy.kind === 'ape') {
            ctx.fillStyle = '#f4d35e';
            ctx.fillRect(-4, 12, 8, 5);
        }
        ctx.restore();
    }

    drawHazard(hazard) {
        const ctx = this.ctx;
        if (!hazard.alive) return;
        if (hazard.type === 'barrel') {
            ctx.save();
            ctx.translate(hazard.x + hazard.w / 2, hazard.y + hazard.h / 2);
            ctx.rotate(-this.s.time * 5);
            ctx.fillStyle = '#9b5b28';
            ctx.beginPath();
            ctx.arc(0, 0, 16, 0, Math.PI * 2);
            ctx.fill();
            ctx.strokeStyle = '#4f2d16';
            ctx.lineWidth = 4;
            ctx.beginPath();
            ctx.arc(0, 0, 10, 0, Math.PI * 2);
            ctx.stroke();
            ctx.fillStyle = '#e0a45c';
            ctx.fillRect(-2, -15, 4, 30);
            ctx.restore();
        } else if (hazard.type === 'duck') {
            ctx.fillStyle = '#68442a'; ctx.fillRect(hazard.x, hazard.y, hazard.w, hazard.h);
            ctx.fillStyle = '#b98751'; ctx.fillRect(hazard.x + 5, hazard.y + 3, hazard.w - 10, 4);
            for (let x = hazard.x + 12; x < hazard.x + hazard.w; x += 18) { ctx.fillStyle = '#412d25'; ctx.fillRect(x, hazard.y + 8, 4, 10); }
        } else {
            ctx.fillStyle = '#d8e2ee';
            for (let i = 0; i < 3; i++) {
                ctx.beginPath();
                ctx.moveTo(hazard.x + i * 12, hazard.y + hazard.h);
                ctx.lineTo(hazard.x + i * 12 + 12, hazard.y + hazard.h);
                ctx.lineTo(hazard.x + i * 12 + 6, hazard.y);
                ctx.fill();
            }
        }
    }

    drawHero(player) {
        const ctx = this.ctx;
        const p = player;
        const style = this.profile.style;
        const running = Math.abs(p.vx) > 18 && p.onGround;
        const legSwing = running ? Math.sin(p.anim * 12) * 4 : 0;
        ctx.save();
        ctx.translate(p.x + p.w / 2, p.y + p.h / 2);
        if (p.facing < 0) ctx.scale(-1, 1);
        if (p.crouching) ctx.scale(1, 0.58);
        if (this.e.invulnerability > 0 && Math.floor(this.s.time * 18) % 2 === 0) ctx.globalAlpha = 0.35;
        if (p.power > 0) {
            ctx.strokeStyle = 'rgba(117,231,255,0.7)';
            ctx.lineWidth = 3;
            ctx.beginPath();
            ctx.arc(0, 2, 25 + Math.sin(this.s.time * 9) * 3, 0, Math.PI * 2);
            ctx.stroke();
        }
        if (style === 'plumber') {
            ctx.fillStyle = '#2563eb';
            ctx.fillRect(-11, -1, 22, 17);
            ctx.fillStyle = '#e63946';
            ctx.fillRect(-11, -14, 22, 13);
            ctx.fillStyle = '#ffd166';
            ctx.fillRect(-10, 12, 7, 5 + Math.abs(legSwing));
            ctx.fillRect(3, 12, 7, 5 + Math.abs(legSwing));
            ctx.fillStyle = '#f1c27d';
            ctx.beginPath();
            ctx.arc(0, -20, 10, 0, Math.PI * 2);
            ctx.fill();
            ctx.fillStyle = '#e63946';
            ctx.fillRect(-11, -28, 22, 6);
            ctx.fillStyle = '#1c2541';
            ctx.fillRect(3, -21, 3, 3);
        } else if (style === 'kid') {
            ctx.fillStyle = '#f8f9fa';
            ctx.fillRect(-10, -10, 20, 15);
            ctx.fillStyle = '#e63946';
            ctx.fillRect(-10, -2, 20, 8);
            ctx.fillStyle = '#f1c27d';
            ctx.beginPath();
            ctx.arc(0, -20, 10, 0, Math.PI * 2);
            ctx.fill();
            ctx.fillStyle = '#2b2d42';
            ctx.fillRect(-12, -29, 24, 6);
            ctx.fillRect(-13, -23, 5, 8);
            ctx.fillStyle = '#1c2541';
            ctx.fillRect(2, -21, 3, 3);
            ctx.fillStyle = '#2563eb';
            ctx.fillRect(-10, 6, 8, 8 + Math.abs(legSwing));
            ctx.fillRect(2, 6, 8, 8 + Math.abs(legSwing));
        } else if (style === 'ape') {
            ctx.fillStyle = '#7f3f22';
            ctx.beginPath();
            ctx.arc(0, -2, 16, 0, Math.PI * 2);
            ctx.fill();
            ctx.fillStyle = '#f1c27d';
            ctx.beginPath();
            ctx.arc(1, -5, 9, 0, Math.PI * 2);
            ctx.fill();
            ctx.fillStyle = '#7f3f22';
            ctx.fillRect(-12, -16, 8, 13);
            ctx.fillRect(4, -16, 8, 13);
            ctx.fillStyle = '#e63946';
            ctx.fillRect(-7, 10, 14, 5);
            ctx.fillRect(-11, 15, 8, 5 + Math.abs(legSwing));
            ctx.fillRect(3, 15, 8, 5 + Math.abs(legSwing));
            ctx.fillStyle = '#1c2541';
            ctx.fillRect(2, -7, 3, 3);
        } else if (style === 'ninja') {
            ctx.fillStyle = '#141324';
            ctx.fillRect(-10, -7, 20, 17);
            ctx.fillStyle = '#5a189a';
            ctx.fillRect(-12, -15, 24, 9);
            ctx.fillStyle = '#f1c27d';
            ctx.fillRect(-7, -17, 16, 5);
            ctx.fillStyle = '#1c2541';
            ctx.fillRect(3, -16, 3, 3);
            ctx.fillStyle = '#7b2cbf';
            ctx.fillRect(-12, -4, 24, 4);
            ctx.fillStyle = '#141324';
            ctx.fillRect(-9, 10, 8, 8 + Math.abs(legSwing));
            ctx.fillRect(2, 10, 8, 8 + Math.abs(legSwing));
            ctx.fillStyle = '#c77dff';
            ctx.fillRect(-2, 3, 12, 3);
        } else if (style === 'hedgehog') {
            ctx.fillStyle = '#1687ff';
            ctx.beginPath();
            ctx.arc(0, -7, 13, 0, Math.PI * 2);
            ctx.fill();
            for (let i = 0; i < 5; i++) { ctx.beginPath(); ctx.moveTo(-8 + i * 4, -15); ctx.lineTo(-13 + i * 5, -25); ctx.lineTo(-1 + i * 4, -17); ctx.fill(); }
            ctx.fillStyle = '#f5d7b2'; ctx.fillRect(-7, -5, 15, 11);
            ctx.fillStyle = '#ffffff'; ctx.fillRect(3, -14, 5, 8); ctx.fillStyle = '#172554'; ctx.fillRect(6, -11, 2, 4);
            ctx.fillStyle = '#e63946'; ctx.fillRect(-10, 9, 9, 8); ctx.fillRect(2, 9, 10, 8);
        } else if (style === 'mouse') {
            ctx.fillStyle = '#29243d'; ctx.beginPath(); ctx.arc(0, -7, 12, 0, Math.PI * 2); ctx.fill();
            ctx.beginPath(); ctx.arc(-10, -17, 6, 0, Math.PI * 2); ctx.arc(10, -17, 6, 0, Math.PI * 2); ctx.fill();
            ctx.fillStyle = '#f2c5a0'; ctx.beginPath(); ctx.arc(1, -4, 7, 0, Math.PI * 2); ctx.fill();
            ctx.fillStyle = '#e63946'; ctx.fillRect(-10, 1, 20, 11); ctx.fillStyle = '#ffffff'; ctx.fillRect(-9, 4, 6, 5); ctx.fillRect(3, 4, 6, 5);
            ctx.fillStyle = '#f4c542'; ctx.fillRect(-9, 12, 7, 7); ctx.fillRect(3, 12, 7, 7);
        } else if (style === 'captain') {
            ctx.fillStyle = '#21a0d8'; ctx.fillRect(-11, -10, 22, 22); ctx.fillStyle = '#f2c5a0'; ctx.beginPath(); ctx.arc(0, -18, 9, 0, Math.PI * 2); ctx.fill();
            ctx.fillStyle = '#f7d046'; ctx.fillRect(-11, -28, 22, 7); ctx.fillRect(-4, -33, 8, 5); ctx.fillStyle = '#de394b'; ctx.fillRect(-8, 0, 16, 7);
            ctx.fillStyle = '#20233a'; ctx.fillRect(-9, 12, 7, 8); ctx.fillRect(2, 12, 7, 8);
        } else if (style === 'samurai') {
            ctx.fillStyle = '#9e3347'; ctx.fillRect(-11, -9, 22, 22); ctx.fillStyle = '#f2c5a0'; ctx.fillRect(-7, -24, 14, 15);
            ctx.fillStyle = '#22243b'; ctx.fillRect(-13, -27, 26, 6); ctx.fillRect(-8, -33, 16, 6); ctx.fillStyle = '#f2c14e'; ctx.fillRect(-11, -4, 22, 4);
            ctx.fillStyle = '#25243a'; ctx.fillRect(-9, 12, 7, 8); ctx.fillRect(2, 12, 7, 8);
        } else if (style === 'diver') {
            ctx.fillStyle = '#147d92'; ctx.fillRect(-11, -10, 22, 23); ctx.fillStyle = '#e5f7f4'; ctx.beginPath(); ctx.arc(0, -19, 11, 0, Math.PI * 2); ctx.fill();
            ctx.fillStyle = '#42d6cf'; ctx.fillRect(-8, -22, 16, 7); ctx.fillStyle = '#182a45'; ctx.fillRect(-6, -20, 12, 4); ctx.fillStyle = '#f3c64e'; ctx.fillRect(-10, 12, 8, 8); ctx.fillRect(2, 12, 8, 8);
        } else if (style === 'robot') {
            ctx.fillStyle = '#8c7ae6'; ctx.fillRect(-12, -13, 24, 25); ctx.fillStyle = '#b8c6df'; ctx.fillRect(-10, -29, 20, 17); ctx.fillStyle = '#15233b'; ctx.fillRect(-7, -25, 5, 5); ctx.fillRect(3, -25, 5, 5); ctx.fillStyle = '#52e0d0'; ctx.fillRect(-4, -16, 8, 3);
            ctx.fillStyle = '#65749b'; ctx.fillRect(-10, 12, 7, 8); ctx.fillRect(3, 12, 7, 8);
        } else if (style === 'witch') {
            ctx.fillStyle = '#a855f7'; ctx.fillRect(-10, -9, 20, 21); ctx.fillStyle = '#efc9a2'; ctx.beginPath(); ctx.arc(0, -19, 9, 0, Math.PI * 2); ctx.fill();
            ctx.fillStyle = '#382255'; ctx.beginPath(); ctx.moveTo(-16, -23); ctx.lineTo(0, -42); ctx.lineTo(16, -23); ctx.closePath(); ctx.fill(); ctx.fillRect(-16, -23, 32, 4);
            ctx.fillStyle = '#f3c64e'; ctx.fillRect(-9, 12, 7, 8); ctx.fillRect(2, 12, 7, 8);
        } else if (style === 'pilot') {
            ctx.fillStyle = '#3e83b7'; ctx.fillRect(-10, -9, 20, 21); ctx.fillStyle = '#f0c9a2'; ctx.beginPath(); ctx.arc(0, -19, 9, 0, Math.PI * 2); ctx.fill();
            ctx.fillStyle = '#d5e3ef'; ctx.fillRect(-12, -26, 24, 7); ctx.fillRect(-6, -31, 12, 5); ctx.fillStyle = '#69d4df'; ctx.fillRect(-7, -22, 14, 4);
            ctx.fillStyle = '#283c58'; ctx.fillRect(-9, 12, 7, 8); ctx.fillRect(2, 12, 7, 8);
        } else if (style === 'dino') {
            ctx.fillStyle = '#70a83b'; ctx.beginPath(); ctx.ellipse(0, 0, 13, 16, 0, 0, Math.PI * 2); ctx.fill(); ctx.beginPath(); ctx.arc(3, -17, 10, 0, Math.PI * 2); ctx.fill();
            ctx.fillStyle = '#f0e4ac'; ctx.fillRect(2, -12, 12, 6); ctx.fillStyle = '#15233b'; ctx.fillRect(6, -21, 3, 3);
            ctx.fillStyle = '#e6b84f'; ctx.fillRect(-10, 12, 8, 8); ctx.fillRect(2, 12, 8, 8);
        } else if (style === 'rabbit') {
            ctx.fillStyle = '#b9b9c9'; ctx.beginPath(); ctx.ellipse(0, -5, 12, 15, 0, 0, Math.PI * 2); ctx.fill();
            ctx.beginPath(); ctx.ellipse(-6, -29, 4, 13, -0.15, 0, Math.PI * 2); ctx.ellipse(5, -30, 4, 13, 0.12, 0, Math.PI * 2); ctx.fill();
            ctx.fillStyle = '#f2a6ba'; ctx.fillRect(-7, -35, 2, 9); ctx.fillRect(4, -36, 2, 9);
            ctx.fillStyle = '#f4f0e8'; ctx.beginPath(); ctx.ellipse(3, -3, 8, 6, 0, 0, Math.PI * 2); ctx.fill();
            ctx.fillStyle = '#15192a'; ctx.fillRect(4, -13, 3, 3); ctx.fillStyle = '#70a83b'; ctx.fillRect(-8, 12, 8, 8); ctx.fillRect(2, 12, 8, 8);
        } else if (style === 'bandicoot') {
            ctx.fillStyle = '#e78636'; ctx.beginPath(); ctx.ellipse(0, -4, 13, 16, 0, 0, Math.PI * 2); ctx.fill();
            ctx.fillStyle = '#f1c27d'; ctx.beginPath(); ctx.ellipse(2, -15, 11, 9, 0, 0, Math.PI * 2); ctx.fill();
            ctx.fillStyle = '#314e9b'; ctx.fillRect(-11, -6, 22, 14); ctx.fillStyle = '#f1c27d'; ctx.fillRect(4, -19, 11, 5);
            ctx.fillStyle = '#17223b'; ctx.fillRect(5, -19, 3, 3); ctx.fillStyle = '#513b27'; ctx.fillRect(-9, 9, 8, 9); ctx.fillRect(2, 9, 9, 9);
        } else if (style === 'fox') {
            ctx.fillStyle = '#dc7c42'; ctx.beginPath(); ctx.ellipse(0, -5, 12, 15, 0, 0, Math.PI * 2); ctx.fill();
            ctx.beginPath(); ctx.moveTo(-8, -16); ctx.lineTo(-12, -29); ctx.lineTo(-2, -22); ctx.moveTo(4, -22); ctx.lineTo(12, -30); ctx.lineTo(10, -15); ctx.fill();
            ctx.fillStyle = '#f6d6ad'; ctx.beginPath(); ctx.ellipse(4, -4, 9, 6, 0, 0, Math.PI * 2); ctx.fill();
            ctx.fillStyle = '#17223b'; ctx.fillRect(5, -16, 3, 3); ctx.fillStyle = '#78543b'; ctx.fillRect(-9, 9, 8, 9); ctx.fillRect(2, 9, 8, 9);
        } else {
            ctx.fillStyle = '#c9d6ea';
            ctx.fillRect(-10, -8, 20, 18);
            ctx.fillStyle = '#d4a017';
            ctx.fillRect(-11, -15, 22, 9);
            ctx.fillStyle = '#f1c27d';
            ctx.fillRect(-7, -15, 16, 4);
            ctx.fillStyle = '#1c2541';
            ctx.fillRect(3, -14, 3, 3);
            ctx.fillStyle = '#8d99ae';
            ctx.fillRect(-9, 10, 8, 9 + Math.abs(legSwing));
            ctx.fillRect(2, 10, 8, 9 + Math.abs(legSwing));
            ctx.fillStyle = '#d4a017';
            ctx.fillRect(-14, -12, 5, 19);
        }
        if (p.attack > 0) {
            ctx.strokeStyle = '#fff3b0';
            ctx.lineWidth = 4;
            ctx.beginPath();
            ctx.arc(17, 0, 22, -0.75, 0.75);
            ctx.stroke();
        }
        ctx.restore();
    }

    drawGoal(goal) {
        const ctx = this.ctx;
        const theme = this.s.theme;
        ctx.fillStyle = '#d9e2f2';
        ctx.fillRect(goal.x + 12, goal.y, 6, goal.h);
        const wave = Math.sin(this.s.time * 4) * 4;
        ctx.fillStyle = theme.accent;
        ctx.beginPath();
        ctx.moveTo(goal.x + 18, goal.y + 7);
        ctx.lineTo(goal.x + 72 + wave, goal.y + 20);
        ctx.lineTo(goal.x + 18, goal.y + 36);
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = '#ffffff';
        ctx.font = 'bold 13px monospace';
        ctx.textAlign = 'center';
        ctx.fillText(this.mode === 'quest' ? 'SANTUÁRIO' : 'GOAL', goal.x + 42, goal.y + 24);
    }

    drawSigil(sigil) {
        if (!sigil || sigil.collected) return;
        const ctx = this.ctx;
        ctx.save();
        ctx.translate(sigil.x, sigil.y + Math.sin(this.s.time * 4 + sigil.phase) * 4);
        ctx.rotate(this.s.time * 1.6 + sigil.phase);
        ctx.strokeStyle = 'rgba(255,209,102,0.45)';
        ctx.lineWidth = 7;
        ctx.beginPath();
        ctx.arc(0, 0, 18, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = '#ffd166';
        ctx.beginPath();
        ctx.moveTo(0, -13);
        ctx.lineTo(9, 0);
        ctx.lineTo(0, 13);
        ctx.lineTo(-9, 0);
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = '#fff6c7';
        ctx.fillRect(-2, -6, 4, 12);
        ctx.restore();
    }

    drawQuestGate() {
        const s = this.s;
        if (!s.gate) return;
        const ctx = this.ctx;
        const gate = s.gate;
        ctx.save();
        ctx.fillStyle = '#3a2b4f';
        ctx.fillRect(gate.x - 8, gate.y - 16, gate.w + 16, 16);
        ctx.fillStyle = '#8874a8';
        ctx.fillRect(gate.x - 4, gate.y - 12, gate.w + 8, 6);
        if (!gate.open) {
            const pulse = 0.45 + Math.sin(s.time * 5) * 0.18;
            ctx.fillStyle = `rgba(255,209,102,${pulse})`;
            ctx.fillRect(gate.x, gate.y, gate.w, gate.h);
            ctx.strokeStyle = '#ffe9a8';
            ctx.lineWidth = 2;
            for (let y = gate.y + 12; y < gate.y + gate.h; y += 24) {
                ctx.beginPath();
                ctx.moveTo(gate.x - 4, y);
                ctx.lineTo(gate.x + gate.w + 4, y - 10);
                ctx.stroke();
            }
            this.text(`${s.sigilCount}/3`, gate.x + gate.w / 2, gate.y - 26, 18, '#ffd166', 'center');
        } else {
            ctx.fillStyle = 'rgba(117,231,255,0.2)';
            ctx.fillRect(gate.x, gate.y, gate.w, gate.h);
            ctx.strokeStyle = 'rgba(117,231,255,0.75)';
            ctx.lineWidth = 3;
            ctx.strokeRect(gate.x, gate.y, gate.w, gate.h);
        }
        ctx.restore();
    }

    drawSage(sage) {
        if (!sage) return;
        const ctx = this.ctx;
        ctx.save();
        ctx.translate(sage.x, sage.y);
        ctx.fillStyle = '#2f4858';
        ctx.fillRect(-10, 4, 20, 22);
        ctx.fillStyle = '#f1c27d';
        ctx.beginPath();
        ctx.arc(0, -5, 9, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#d9e2f2';
        ctx.fillRect(-11, -16, 22, 5);
        ctx.fillRect(-7, -12, 14, 7);
        ctx.fillStyle = '#ffd166';
        ctx.fillRect(12, -12, 4, 34);
        ctx.beginPath();
        ctx.arc(14, -14, 5, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
    }

    drawStoryBanner(text, color = '#ffe9a8') {
        if (!text) return;
        const ctx = this.ctx;
        const words = String(text).split(' ');
        const lines = [];
        let line = '';
        for (const word of words) {
            if ((line + ' ' + word).trim().length > 82 && line) {
                lines.push(line);
                line = word;
            } else {
                line = (line + ' ' + word).trim();
            }
        }
        if (line) lines.push(line);
        ctx.fillStyle = 'rgba(7,12,26,0.8)';
        ctx.fillRect(18, 426, 604, 48);
        ctx.strokeStyle = 'rgba(255,255,255,0.12)';
        ctx.strokeRect(18, 426, 604, 48);
        lines.slice(0, 2).forEach((entry, index) => {
            this.text(entry, 320, 445 + index * 18, 14, color, 'center', 'normal');
        });
    }

    drawAdventureRopes(s) {
        const ctx = this.ctx;
        for (const rope of s.ropes || []) {
            const attached = s.player.ropeState && s.player.ropeState.rope === rope;
            const sway = attached ? 0 : Math.sin(s.time * 2 + rope.phase) * 7;
            const endX = attached ? s.player.x + s.player.w / 2 : rope.x + sway;
            const endY = attached ? s.player.y + s.player.h / 2 : rope.y + rope.length;
            ctx.strokeStyle = '#8b5a2b'; ctx.lineWidth = 7; ctx.beginPath(); ctx.moveTo(rope.x, rope.y); ctx.lineTo(endX, endY); ctx.stroke();
            ctx.strokeStyle = '#c48a48'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(rope.x - 2, rope.y); ctx.lineTo(endX - 2, endY); ctx.stroke();
            ctx.fillStyle = '#55a64b'; ctx.beginPath(); ctx.ellipse(rope.x - 8, rope.y + 12, 8, 4, -0.6, 0, Math.PI * 2); ctx.ellipse(rope.x + 8, rope.y + 20, 8, 4, 0.6, 0, Math.PI * 2); ctx.fill();
        }
    }

    renderPlatformer() {
        const s = this.s;
        const ctx = this.ctx;
        const shakeX = s.shake > 0 ? (Math.random() - 0.5) * s.shake * 18 : 0;
        const shakeY = s.shake > 0 ? (Math.random() - 0.5) * s.shake * 12 : 0;
        this.drawBackground(s.themeName, s.camera);
        ctx.save();
        ctx.translate(-Math.floor(s.camera) + shakeX, shakeY);
        s.platforms.forEach(platform => this.drawPlatform(platform, s.theme));
        if (s.mode === 'action') this.drawAdventureRopes(s);
        if (s.mode === 'quest') {
            this.drawSage(s.sage);
            this.drawQuestGate();
            s.sigils.forEach(sigil => this.drawSigil(sigil));
        }
        s.coins.forEach(coin => { if (!coin.collected) this.drawCoin(coin, s.time); });
        s.powerups.forEach(powerup => {
            if (powerup.collected) return;
            ctx.save();
            ctx.translate(powerup.x, powerup.y + Math.sin(s.time * 4 + powerup.phase) * 4);
            ctx.rotate(s.time * 2);
            ctx.fillStyle = '#75e7ff';
            ctx.beginPath();
            for (let i = 0; i < 10; i++) {
                const radius = i % 2 === 0 ? 15 : 6;
                const angle = -Math.PI / 2 + i * Math.PI / 5;
                const x = Math.cos(angle) * radius;
                const y = Math.sin(angle) * radius;
                if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
            }
            ctx.closePath();
            ctx.fill();
            ctx.restore();
        });
        this.drawGoal(s.goal);
        s.enemies.forEach(enemy => this.drawEnemy(enemy));
        s.hazards.forEach(hazard => this.drawHazard(hazard));
        this.drawHero(s.player);
        s.particles.forEach(particle => {
            ctx.globalAlpha = Math.max(0, particle.life / particle.maxLife);
            ctx.fillStyle = particle.color;
            ctx.fillRect(particle.x - 2, particle.y - 2, 4, 4);
        });
        ctx.globalAlpha = 1;
        ctx.restore();

        const stageName = ['COLINAS', 'POR DO SOL', 'CAVERNA', 'GELEIRA', 'CASTELO', 'NOITE', 'SELVA', 'PRAIA'][['grass','sunset','cave','ice','castle','night','jungle','beach'].indexOf(s.themeName)] || 'AVENTURA';
        if (s.mode === 'action') {
            this.text(`${this.game.title.toUpperCase().slice(0, 24)}  FASE ${s.stage}/${this.stageCount}`, 18, 26, 18, '#ffffff');
            this.text(`FRUTAS ${s.collectedCoins}/${s.totalCoins}`, 622, 26, 18, '#ffe066', 'right');
        } else if (s.mode === 'quest') {
            this.text(`${this.game.title.toUpperCase().slice(0, 24)}  CAP. ${s.stage}`, 18, 26, 18, '#ffffff');
            this.text(`${this.profile.questItem || 'SELOS'} ${s.sigilCount}/${s.sigils.length}`, 622, 26, 20, '#ffd166', 'right');
            this.text(`${this.profile.questGate || 'AVENTURA'} ${s.stage}/${this.stageCount}`, 320, 26, 19, '#bde0fe', 'center');
        } else {
            this.text(`MUNDO ${s.stage}-1  ${stageName}`, 18, 26, 20, '#ffffff');
            this.text(`MOEDAS ${s.collectedCoins}/${s.totalCoins}`, 622, 26, 20, '#ffe066', 'right');
            this.text(`FASE ${s.stage}/${this.stageCount}`, 320, 26, 20, '#bde0fe', 'center');
        }
        const progress = this.clamp(s.player.x / Math.max(1, s.goal.x), 0, 1);
        ctx.fillStyle = 'rgba(6,15,20,0.62)';
        ctx.fillRect(20, 43, 600, 7);
        ctx.fillStyle = '#75e7ff';
        ctx.fillRect(20, 43, 600 * progress, 7);
        const banner = s.messageTimer > 0 ? s.message : (s.storyTimer > 0 ? s.story : '');
        this.drawStoryBanner(banner, s.messageTimer > 0 ? '#ffe9a8' : '#bde0fe');
    }

    initClimb() {
        const stage = Math.max(1, this.e.level);
        const themeName = this.profile.themes[(stage - 1) % this.profile.themes.length] || 'jungle';
        const theme = SNES_THEMES[themeName] || SNES_THEMES.jungle;
        const rand = this.rngFrom(this.hashSeed(`${this.game.id}:climb:${stage}`));
        const width = 640;
        const height = 1480 + stage * 135;
        const platforms = [{ x: 0, y: height - 64, w: width, h: 64, ground: true }];
        let y = height - 134;
        let center = 320;
        let guard = 0;
        while (y > 175 && guard < 90) {
            const w = 92 + Math.floor(rand() * 82);
            center = this.clamp(center + (rand() * 2 - 1) * 78, 30 + w / 2, width - 30 - w / 2);
            platforms.push({ x: center - w / 2, y, w, h: 16, ground: false, vine: rand() < 0.52 });
            y -= 64 + Math.floor(rand() * 14);
            guard++;
        }
        const topPlatform = platforms[platforms.length - 1];
        const templeY = Math.max(40, topPlatform.y - 72);
        const templeW = 172;
        const templeX = this.clamp(topPlatform.x + topPlatform.w / 2 - templeW / 2, 20, width - 20 - templeW);
        platforms.push({ x: templeX, y: templeY, w: templeW, h: 18, ground: false, temple: true });
        const goal = { x: templeX + templeW / 2 - 50, y: templeY - 82, w: 100, h: 82 };
        const bananas = [];
        platforms.forEach((platform, index) => {
            if (platform.ground || index % 2 !== 0) return;
            bananas.push({ x: platform.x + platform.w / 2, y: platform.y - 22, phase: rand() * 6, collected: false });
        });
        const ammoPickups = [];
        platforms.forEach((platform, index) => {
            if (platform.ground || index % 5 !== 0) return;
            ammoPickups.push({ x: platform.x + 18, y: platform.y - 22, w: 18, h: 18, collected: false });
        });
        const stories = SNES_STORIES[this.game.id] || ['A escalada começa.'];
        this.s = {
            stage,
            themeName,
            theme,
            width,
            height,
            time: 0,
            cameraY: Math.max(0, height - 480),
            shake: 0,
            particles: [],
            platforms,
            bananas,
            collectedBananas: 0,
            ammoPickups,
            ammo: 3,
            barrels: [],
            projectiles: [],
            spawnTimer: 1.2,
            maxBarrels: 3 + Math.floor(stage / 2),
            goal,
            story: stories[(stage - 1) % stories.length],
            storyTimer: 8,
            message: 'SUBA ATÉ O TEMPLO DOURADO',
            messageTimer: 4,
            player: {
                x: 300,
                y: height - 104,
                w: 24,
                h: 36,
                vx: 0,
                vy: 0,
                onGround: true,
                jumps: 0,
                facing: 1,
                anim: 0,
                attack: 0,
                power: 0
            }
        };
    }

    updateClimb(dt) {
        const s = this.s;
        const p = s.player;
        const profile = this.profile;
        s.time += dt;
        s.shake = Math.max(0, s.shake - dt * 3.2);
        if (s.storyTimer > 0) s.storyTimer = Math.max(0, s.storyTimer - dt);
        if (s.messageTimer > 0) s.messageTimer = Math.max(0, s.messageTimer - dt);
        p.attack = Math.max(0, p.attack - dt);
        p.anim += dt * (1 + Math.abs(p.vx) / 150);

        const left = this.e.isPressed('ArrowLeft') || this.e.isPressed('KeyA');
        const right = this.e.isPressed('ArrowRight') || this.e.isPressed('KeyD');
        const acceleration = p.onGround ? 1500 : 940;
        if (left && !right) {
            p.vx -= acceleration * dt;
            p.facing = -1;
        } else if (right && !left) {
            p.vx += acceleration * dt;
            p.facing = 1;
        } else {
            p.vx *= Math.pow(0.002, dt);
        }
        p.vx = this.clamp(p.vx, -profile.speed, profile.speed);

        if (this.e.justPressed('Space') || this.e.justPressed('ArrowUp') || this.e.justPressed('KeyW')) {
            if (p.onGround) {
                p.vy = -profile.jump;
                p.onGround = false;
                p.jumps = 1;
                this.addParticles(p.x + p.w / 2, p.y + p.h, '#ffffff', 5, 70);
                if (window.retroAudio) window.retroAudio.playJump();
            }
        }
        if ((this.e.justPressed('KeyV') || this.e.justPressed('KeyB')) && s.ammo > 0) {
            s.ammo--;
            p.attack = 0.2;
            s.projectiles.push({
                x: p.x + p.w / 2 + p.facing * 16,
                y: p.y + p.h / 2,
                vx: p.facing * 330,
                vy: -40,
                life: 2.2
            });
            this.addParticles(p.x + p.w / 2, p.y + p.h / 2, '#c98b4a', 4, 80);
            if (window.retroAudio) window.retroAudio.playHit(180);
        }

        p.vy = Math.min(960, p.vy + profile.gravity * dt);
        const previousBottom = p.y + p.h;
        p.y += p.vy * dt;
        p.x += p.vx * dt;
        p.x = this.clamp(p.x, 0, s.width - p.w);
        p.onGround = false;

        s.platforms.forEach(platform => {
            if (p.x + p.w > platform.x && p.x < platform.x + platform.w &&
                previousBottom <= platform.y + 5 && p.y + p.h >= platform.y && p.vy >= 0) {
                p.y = platform.y - p.h;
                p.vy = 0;
                p.onGround = true;
                p.jumps = 0;
            }
        });

        if (p.y > s.height + 40) {
            this.hitClimb();
            return;
        }

        s.spawnTimer -= dt;
        if (s.spawnTimer <= 0 && s.barrels.length < s.maxBarrels) {
            s.barrels.push({
                x: 50 + Math.random() * (s.width - 100),
                y: s.cameraY - 50,
                vy: 25 + Math.random() * 35,
                spin: Math.random() * 6
            });
            s.spawnTimer = 1.1 + Math.random() * 1.05;
        }
        for (let i = s.barrels.length - 1; i >= 0; i--) {
            const barrel = s.barrels[i];
            barrel.vy = Math.min(520, barrel.vy + 510 * dt);
            barrel.y += barrel.vy * dt;
            barrel.spin += dt * 5;
            if (barrel.y > s.height + 70) {
                s.barrels.splice(i, 1);
                continue;
            }
            if (Math.abs(barrel.x - (p.x + p.w / 2)) < 28 && Math.abs(barrel.y - (p.y + p.h / 2)) < 30) {
                s.barrels.splice(i, 1);
                this.hitClimb();
                return;
            }
        }

        for (let i = s.projectiles.length - 1; i >= 0; i--) {
            const projectile = s.projectiles[i];
            projectile.life -= dt;
            projectile.vy += 360 * dt;
            projectile.x += projectile.vx * dt;
            projectile.y += projectile.vy * dt;
            if (projectile.life <= 0 || projectile.x < -40 || projectile.x > s.width + 40) {
                s.projectiles.splice(i, 1);
                continue;
            }
            let hit = false;
            for (let j = s.barrels.length - 1; j >= 0; j--) {
                const barrel = s.barrels[j];
                if (Math.hypot(projectile.x - barrel.x, projectile.y - barrel.y) < 28) {
                    s.barrels.splice(j, 1);
                    this.e.addScore(180);
                    this.addParticles(barrel.x, barrel.y, '#e0a45c', 10, 120);
                    if (window.retroAudio) window.retroAudio.playExplosion();
                    hit = true;
                    break;
                }
            }
            if (hit) s.projectiles.splice(i, 1);
        }

        for (const banana of s.bananas) {
            if (banana.collected) continue;
            if (Math.abs(p.x + p.w / 2 - banana.x) < 26 && Math.abs(p.y + p.h / 2 - banana.y) < 28) {
                banana.collected = true;
                s.collectedBananas++;
                this.e.addScore(125);
                this.addParticles(banana.x, banana.y, '#ffd166', 6, 90);
                if (window.retroAudio) window.retroAudio.playCoin();
            }
        }
        for (const pickup of s.ammoPickups) {
            if (pickup.collected) continue;
            if (this.overlap(p, pickup)) {
                pickup.collected = true;
                s.ammo = Math.min(6, s.ammo + 2);
                s.message = 'BARRIS RECUPERADOS!';
                s.messageTimer = 1.4;
                this.addParticles(pickup.x + 9, pickup.y + 9, '#bde0fe', 8, 100);
                if (window.retroAudio) window.retroAudio.playPowerup();
            }
        }

        for (let i = s.particles.length - 1; i >= 0; i--) {
            const particle = s.particles[i];
            particle.life -= dt;
            particle.x += particle.vx * dt;
            particle.y += particle.vy * dt;
            particle.vy += 260 * dt;
            if (particle.life <= 0) s.particles.splice(i, 1);
        }

        if (this.overlap(p, s.goal)) {
            this.completeStage();
            return;
        }

        const targetCamera = this.clamp(p.y - 290, 0, Math.max(0, s.height - 480));
        s.cameraY += (targetCamera - s.cameraY) * Math.min(1, dt * 6);
    }

    hitClimb() {
        if (this.cleared || this.e.gameOver) return;
        const lostLife = this.e.loseLife();
        if (lostLife && !this.e.gameOver) {
            this.addParticles(this.s.player.x + this.s.player.w / 2, this.s.player.y + this.s.player.h / 2, '#ff4d6d', 14, 150);
            this.initClimb();
        }
    }

    drawClimbPlatform(platform) {
        const ctx = this.ctx;
        const theme = this.s.theme;
        ctx.fillStyle = platform.temple ? '#d4a017' : theme.ground;
        ctx.fillRect(platform.x, platform.y, platform.w, platform.h);
        ctx.fillStyle = platform.temple ? '#ffe066' : theme.top;
        ctx.fillRect(platform.x, platform.y, platform.w, 5);
        ctx.fillStyle = 'rgba(0,0,0,0.2)';
        ctx.fillRect(platform.x + 7, platform.y + 7, platform.w - 14, 3);
        if (platform.vine) {
            ctx.strokeStyle = '#2f8a4c';
            ctx.lineWidth = 3;
            ctx.beginPath();
            ctx.moveTo(platform.x + 12, platform.y);
            ctx.quadraticCurveTo(platform.x - 8, platform.y + 40, platform.x + 7, platform.y + 82);
            ctx.moveTo(platform.x + platform.w - 16, platform.y);
            ctx.quadraticCurveTo(platform.x + platform.w + 10, platform.y + 36, platform.x + platform.w - 5, platform.y + 70);
            ctx.stroke();
            ctx.fillStyle = '#4fbd59';
            ctx.beginPath();
            ctx.arc(platform.x - 3, platform.y + 38, 8, 0, Math.PI * 2);
            ctx.arc(platform.x + platform.w + 4, platform.y + 30, 7, 0, Math.PI * 2);
            ctx.fill();
        }
    }

    drawClimbBarrel(barrel) {
        const ctx = this.ctx;
        ctx.save();
        ctx.translate(barrel.x, barrel.y);
        ctx.rotate(barrel.spin);
        ctx.fillStyle = '#9b5b28';
        ctx.beginPath();
        ctx.arc(0, 0, 16, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#4f2d16';
        ctx.lineWidth = 4;
        ctx.beginPath();
        ctx.arc(0, 0, 10, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = '#e0a45c';
        ctx.fillRect(-2, -15, 4, 30);
        ctx.restore();
    }

    drawClimbTemple(goal) {
        const ctx = this.ctx;
        const time = this.s.time;
        ctx.fillStyle = '#d4a017';
        ctx.fillRect(goal.x - 18, goal.y, 16, goal.h);
        ctx.fillRect(goal.x + goal.w + 2, goal.y, 16, goal.h);
        ctx.fillStyle = '#ffe066';
        ctx.fillRect(goal.x - 28, goal.y - 8, goal.w + 56, 12);
        ctx.fillStyle = 'rgba(255,224,102,0.22)';
        ctx.beginPath();
        ctx.arc(goal.x + goal.w / 2, goal.y + 40, 42 + Math.sin(time * 3) * 5, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#ffe066';
        ctx.beginPath();
        ctx.arc(goal.x + goal.w / 2, goal.y + 42, 20, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#8b5a2b';
        ctx.beginPath();
        ctx.arc(goal.x + goal.w / 2, goal.y + 40, 10, Math.PI, 0);
        ctx.fill();
    }

    renderClimb() {
        const s = this.s;
        const ctx = this.ctx;
        const theme = s.theme;
        const shakeX = s.shake > 0 ? (Math.random() - 0.5) * s.shake * 14 : 0;
        const shakeY = s.shake > 0 ? (Math.random() - 0.5) * s.shake * 14 : 0;
        const gradient = ctx.createLinearGradient(0, 0, 0, 480);
        gradient.addColorStop(0, theme.sky2);
        gradient.addColorStop(0.55, theme.sky);
        gradient.addColorStop(1, theme.haze);
        ctx.fillStyle = gradient;
        ctx.fillRect(0, 0, 640, 480);
        ctx.fillStyle = 'rgba(255,255,255,0.18)';
        ctx.beginPath();
        ctx.arc(530, 76, 34, 0, Math.PI * 2);
        ctx.fill();
        for (let i = 0; i < 12; i++) {
            const x = ((i * 73 + Math.sin(i) * 20) % 680 + 680) % 680 - 20;
            const h = 80 + (i % 4) * 45;
            const offset = (s.cameraY * (0.08 + (i % 3) * 0.03)) % 800;
            ctx.fillStyle = i % 2 === 0 ? 'rgba(20,80,52,0.5)' : 'rgba(12,55,40,0.4)';
            ctx.fillRect(x, 170 - offset + (i % 3) * 80, 18 + (i % 3) * 12, h);
            ctx.beginPath();
            ctx.arc(x + 16, 190 - offset + (i % 3) * 80, 38, 0, Math.PI * 2);
            ctx.fill();
        }
        ctx.save();
        ctx.translate(shakeX, -Math.floor(s.cameraY) + shakeY);
        s.platforms.forEach(platform => this.drawClimbPlatform(platform));
        this.drawClimbTemple(s.goal);
        s.bananas.forEach(banana => {
            if (banana.collected) return;
            ctx.fillStyle = '#ffd166';
            ctx.beginPath();
            ctx.arc(banana.x, banana.y + Math.sin(s.time * 4 + banana.phase) * 3, 10, 0.25, Math.PI - 0.25);
            ctx.arc(banana.x - 9, banana.y + 5, 6, Math.PI, Math.PI * 2);
            ctx.arc(banana.x + 9, banana.y + 5, 6, Math.PI, Math.PI * 2);
            ctx.fill();
            ctx.fillStyle = '#8b5a2b';
            ctx.fillRect(banana.x - 2, banana.y - 12, 4, 5);
        });
        s.ammoPickups.forEach(pickup => {
            if (pickup.collected) return;
            ctx.fillStyle = '#9b5b28';
            ctx.fillRect(pickup.x, pickup.y, 18, 18);
            ctx.strokeStyle = '#ffe066';
            ctx.lineWidth = 3;
            ctx.strokeRect(pickup.x + 2, pickup.y + 2, 14, 14);
            ctx.fillStyle = '#ffe066';
            ctx.fillRect(pickup.x + 7, pickup.y + 4, 4, 10);
        });
        s.barrels.forEach(barrel => this.drawClimbBarrel(barrel));
        s.projectiles.forEach(projectile => {
            ctx.save();
            ctx.translate(projectile.x, projectile.y);
            ctx.rotate(s.time * 9 * Math.sign(projectile.vx || 1));
            ctx.fillStyle = '#b46a2d';
            ctx.fillRect(-10, -6, 20, 12);
            ctx.fillStyle = '#ffe066';
            ctx.fillRect(-2, -6, 4, 12);
            ctx.restore();
        });
        this.drawHero(s.player);
        s.particles.forEach(particle => {
            ctx.globalAlpha = Math.max(0, particle.life / particle.maxLife);
            ctx.fillStyle = particle.color;
            ctx.fillRect(particle.x - 2, particle.y - 2, 4, 4);
        });
        ctx.globalAlpha = 1;
        ctx.restore();

        const climbed = this.clamp((s.height - s.player.y) / s.height, 0, 1);
        this.text(`SELVA  EXP. ${s.stage}`, 18, 26, 20, '#ffffff');
        this.text(`BANANAS ${s.collectedBananas}/${s.bananas.length}`, 622, 26, 20, '#ffd166', 'right');
        this.text(`ALTURA ${Math.round(climbed * 100)}%`, 320, 26, 20, '#bde0fe', 'center');
        ctx.fillStyle = 'rgba(6,15,20,0.62)';
        ctx.fillRect(20, 43, 600, 7);
        ctx.fillStyle = '#ffd166';
        ctx.fillRect(20, 43, 600 * climbed, 7);
        this.text(`BARRIS ${s.ammo}  [V/LANÇAR]`, 20, 420, 17, '#ffe9a8');
        const banner = s.messageTimer > 0 ? s.message : (s.storyTimer > 0 ? s.story : '');
        this.drawStoryBanner(banner, s.messageTimer > 0 ? '#ffe9a8' : '#bde0fe');
    }

    initStealth() {
        const stage = Math.max(1, this.e.level);
        const themeName = this.profile.themes[(stage - 1) % this.profile.themes.length] || 'night';
        const theme = SNES_THEMES[themeName] || SNES_THEMES.night;
        const rand = this.rngFrom(this.hashSeed(`${this.game.id}:stealth:${stage}`));
        const room = { x: 32, y: 82, w: 576, h: 366 };
        const wallSpots = [
            { x: 166, y: 132, w: 38, h: 78 },
            { x: 296, y: 132, w: 38, h: 78 },
            { x: 426, y: 132, w: 38, h: 78 },
            { x: 166, y: 286, w: 38, h: 78 },
            { x: 296, y: 286, w: 38, h: 78 },
            { x: 426, y: 286, w: 38, h: 78 },
            { x: 290, y: 218, w: 72, h: 32 }
        ];
        const wallCount = 4 + (stage % 2);
        const walls = [];
        const pool = [...wallSpots];
        while (walls.length < wallCount && pool.length) {
            const index = Math.floor(rand() * pool.length);
            walls.push(pool.splice(index, 1)[0]);
        }
        const scrollSpots = [
            { x: 120, y: 118 },
            { x: 548, y: 118 },
            { x: 120, y: 394 },
            { x: 548, y: 394 },
            { x: 320, y: 92 }
        ];
        const scrolls = [];
        for (let i = 0; i < 3; i++) {
            const spot = scrollSpots[(stage - 1 + i * 2) % scrollSpots.length];
            scrolls.push({ x: spot.x, y: spot.y, phase: i * 1.4, collected: false });
        }
        const patrols = [
            [{ x: 100, y: 102 }, { x: 540, y: 102 }],
            [{ x: 552, y: 124 }, { x: 552, y: 418 }],
            [{ x: 100, y: 396 }, { x: 540, y: 396 }],
            [{ x: 88, y: 130 }, { x: 88, y: 410 }]
        ];
        const guardCount = Math.min(4, 2 + Math.floor((stage - 1) / 2));
        const guards = [];
        for (let i = 0; i < guardCount; i++) {
            const patrol = patrols[(i + stage - 1) % patrols.length];
            guards.push({
                x: patrol[0].x,
                y: patrol[0].y,
                w: 22,
                h: 26,
                speed: 42 + stage * 2.5,
                patrol,
                target: 1,
                facingX: patrol[1].x >= patrol[0].x ? 1 : -1,
                facingY: 0,
                stun: 0,
                anim: rand() * 5
            });
        }
        const stories = SNES_STORIES[this.game.id] || ['A sombra espera.'];
        this.s = {
            stage,
            themeName,
            theme,
            room,
            walls,
            time: 0,
            shake: 0,
            particles: [],
            scrolls,
            collectedScrolls: 0,
            guards,
            shurikens: 3,
            projectiles: [],
            detection: 0,
            caughtFlash: 0,
            exit: { x: 578, y: 238, w: 24, h: 58, open: false },
            story: stories[(stage - 1) % stories.length],
            storyTimer: 8,
            message: 'ROUBE OS 3 PERGAMINHOS E ESCAPE',
            messageTimer: 4,
            player: {
                x: 70,
                y: 380,
                w: 22,
                h: 28,
                speed: 158,
                facingX: 1,
                facingY: 0,
                hidden: false,
                anim: 0
            }
        };
    }

    stealthWallAt(x, y) {
        return this.s.walls.some(wall => x > wall.x && x < wall.x + wall.w && y > wall.y && y < wall.y + wall.h);
    }

    guardSeesPlayer(guard) {
        if (guard.stun > 0) return false;
        const s = this.s;
        const p = s.player;
        const gx = guard.x + guard.w / 2;
        const gy = guard.y + guard.h / 2;
        const px = p.x + p.w / 2;
        const py = p.y + p.h / 2;
        const dx = px - gx;
        const dy = py - gy;
        const distance = Math.hypot(dx, dy);
        if (distance > 185) return false;
        if (p.hidden && distance > 52) return false;
        const dot = (dx * guard.facingX + dy * guard.facingY) / Math.max(1, distance);
        if (dot < 0.48) return false;
        for (let t = 0.16; t < 0.96; t += 0.16) {
            if (this.stealthWallAt(gx + dx * t, gy + dy * t)) return false;
        }
        return true;
    }

    moveStealthPlayer(dt) {
        const s = this.s;
        const p = s.player;
        const room = s.room;
        const hidden = this.e.isPressed('Space') || this.e.isPressed('KeyZ');
        p.hidden = hidden;
        if (hidden) {
            p.anim += dt * 2;
            return;
        }
        let dx = 0;
        let dy = 0;
        if (this.e.isPressed('ArrowLeft') || this.e.isPressed('KeyA')) dx -= 1;
        if (this.e.isPressed('ArrowRight') || this.e.isPressed('KeyD')) dx += 1;
        if (this.e.isPressed('ArrowUp') || this.e.isPressed('KeyW')) dy -= 1;
        if (this.e.isPressed('ArrowDown') || this.e.isPressed('KeyS')) dy += 1;
        if (dx && dy) {
            dx *= 0.7071;
            dy *= 0.7071;
        }
        if (dx || dy) {
            p.facingX = Math.abs(dx) > Math.abs(dy) ? Math.sign(dx) : 0;
            p.facingY = Math.abs(dy) >= Math.abs(dx) ? Math.sign(dy) : 0;
            p.anim += dt * 7;
        }
        const stepX = dx * p.speed * dt;
        const stepY = dy * p.speed * dt;
        p.x = this.clamp(p.x + stepX, room.x + 4, room.x + room.w - p.w - 4);
        if (s.walls.some(wall => this.overlap(p, wall))) p.x -= stepX;
        p.y = this.clamp(p.y + stepY, room.y + 4, room.y + room.h - p.h - 4);
        if (s.walls.some(wall => this.overlap(p, wall))) p.y -= stepY;
    }

    updateStealth(dt) {
        const s = this.s;
        const p = s.player;
        s.time += dt;
        s.shake = Math.max(0, s.shake - dt * 3);
        s.caughtFlash = Math.max(0, s.caughtFlash - dt);
        if (s.storyTimer > 0) s.storyTimer = Math.max(0, s.storyTimer - dt);
        if (s.messageTimer > 0) s.messageTimer = Math.max(0, s.messageTimer - dt);
        this.moveStealthPlayer(dt);

        s.guards.forEach(guard => {
            guard.stun = Math.max(0, guard.stun - dt);
            guard.anim += dt * (guard.stun > 0 ? 2 : 4);
            if (guard.stun > 0) return;
            const target = guard.patrol[guard.target];
            const dx = target.x - guard.x;
            const dy = target.y - guard.y;
            const distance = Math.hypot(dx, dy);
            if (distance < 3) {
                guard.target = (guard.target + 1) % guard.patrol.length;
                return;
            }
            guard.facingX = Math.abs(dx) > Math.abs(dy) ? Math.sign(dx) : 0;
            guard.facingY = Math.abs(dy) >= Math.abs(dx) ? Math.sign(dy) : 0;
            guard.x += (dx / distance) * guard.speed * dt;
            guard.y += (dy / distance) * guard.speed * dt;
        });

        let seen = false;
        for (const guard of s.guards) {
            if (this.guardSeesPlayer(guard)) {
                seen = true;
                break;
            }
        }
        if (seen) {
            s.detection = Math.min(100, s.detection + dt * (38 + s.stage * 3));
        } else {
            s.detection = Math.max(0, s.detection - dt * (p.hidden ? 42 : 25));
        }
        if (s.detection >= 100) {
            s.detection = 100;
            s.caughtFlash = 0.8;
            s.shake = 0.8;
            if (window.retroAudio) window.retroAudio.playHit(150);
            this.hitStealth();
            return;
        }

        if (this.e.justPressed('KeyV') || this.e.justPressed('KeyB')) {
            if (s.shurikens > 0) {
                s.shurikens--;
                const length = Math.hypot(p.facingX, p.facingY) || 1;
                const vx = (p.facingX / length) * 365;
                const vy = (p.facingY / length) * 365;
                s.projectiles.push({ x: p.x + p.w / 2 + vx * 0.03, y: p.y + p.h / 2 + vy * 0.03, vx, vy, life: 1.35, angle: Math.atan2(vy, vx) });
                if (window.retroAudio) window.retroAudio.playLaser();
            }
        }

        for (let i = s.projectiles.length - 1; i >= 0; i--) {
            const projectile = s.projectiles[i];
            projectile.life -= dt;
            projectile.x += projectile.vx * dt;
            projectile.y += projectile.vy * dt;
            if (projectile.life <= 0 || this.stealthWallAt(projectile.x, projectile.y) ||
                projectile.x < s.room.x || projectile.x > s.room.x + s.room.w ||
                projectile.y < s.room.y || projectile.y > s.room.y + s.room.h) {
                s.projectiles.splice(i, 1);
                continue;
            }
            let hit = false;
            for (const guard of s.guards) {
                if (guard.stun > 0) continue;
                if (projectile.x > guard.x && projectile.x < guard.x + guard.w &&
                    projectile.y > guard.y && projectile.y < guard.y + guard.h) {
                    guard.stun = 3.8;
                    s.detection = Math.max(0, s.detection - 24);
                    this.e.addScore(220);
                    this.addParticles(guard.x + guard.w / 2, guard.y + guard.h / 2, '#b388ff', 10, 110);
                    s.message = 'GUARDA NOCAUTEADO';
                    s.messageTimer = 1.4;
                    if (window.retroAudio) window.retroAudio.playHit(420);
                    hit = true;
                    break;
                }
            }
            if (hit) s.projectiles.splice(i, 1);
        }

        for (const scroll of s.scrolls) {
            if (scroll.collected) continue;
            const box = { x: scroll.x - 12, y: scroll.y - 14, w: 24, h: 28 };
            if (this.overlap(p, box)) {
                scroll.collected = true;
                s.collectedScrolls++;
                s.shurikens = Math.min(6, s.shurikens + 1);
                this.e.addScore(650);
                this.addParticles(scroll.x, scroll.y, '#ffd166', 10, 110);
                if (window.retroAudio) window.retroAudio.playCoin();
                if (s.collectedScrolls >= s.scrolls.length) {
                    s.exit.open = true;
                    s.message = 'OS TRÊS PERGAMINHOS SÃO SEUS. FUJA PELA PORTA!';
                    s.messageTimer = 3.2;
                } else {
                    s.message = `PERGAMINHO ${s.collectedScrolls}/3`;
                    s.messageTimer = 1.6;
                }
            }
        }

        for (let i = s.particles.length - 1; i >= 0; i--) {
            const particle = s.particles[i];
            particle.life -= dt;
            particle.x += particle.vx * dt;
            particle.y += particle.vy * dt;
            particle.vy += 220 * dt;
            if (particle.life <= 0) s.particles.splice(i, 1);
        }

        if (s.exit.open && this.overlap(p, s.exit)) {
            this.completeStage();
        }
    }

    hitStealth() {
        if (this.cleared || this.e.gameOver) return;
        const lostLife = this.e.loseLife();
        if (lostLife && !this.e.gameOver) {
            this.addParticles(this.s.player.x + this.s.player.w / 2, this.s.player.y + this.s.player.h / 2, '#ff4d6d', 14, 150);
            this.initStealth();
        }
    }

    drawStealthFloor(theme) {
        const ctx = this.ctx;
        const room = this.s.room;
        ctx.fillStyle = '#090b16';
        ctx.fillRect(0, 0, 640, 480);
        ctx.fillStyle = theme.ground2;
        ctx.fillRect(room.x, room.y, room.w, room.h);
        for (let y = room.y; y < room.y + room.h; y += 32) {
            for (let x = room.x; x < room.x + room.w; x += 32) {
                const odd = (Math.floor((x - room.x) / 32) + Math.floor((y - room.y) / 32)) % 2 === 0;
                ctx.fillStyle = odd ? 'rgba(255,255,255,0.045)' : 'rgba(0,0,0,0.055)';
                ctx.fillRect(x, y, 32, 32);
            }
        }
        ctx.strokeStyle = theme.top;
        ctx.lineWidth = 4;
        ctx.strokeRect(room.x, room.y, room.w, room.h);
        ctx.strokeStyle = 'rgba(255,255,255,0.12)';
        ctx.lineWidth = 1;
        for (let x = room.x + 32; x < room.x + room.w; x += 32) {
            ctx.beginPath();
            ctx.moveTo(x, room.y);
            ctx.lineTo(x, room.y + room.h);
            ctx.stroke();
        }
        for (let y = room.y + 32; y < room.y + room.h; y += 32) {
            ctx.beginPath();
            ctx.moveTo(room.x, y);
            ctx.lineTo(room.x + room.w, y);
            ctx.stroke();
        }
    }

    drawStealthWalls(theme) {
        const ctx = this.ctx;
        this.s.walls.forEach(wall => {
            ctx.fillStyle = 'rgba(0,0,0,0.28)';
            ctx.fillRect(wall.x + 5, wall.y + 7, wall.w, wall.h);
            ctx.fillStyle = theme.mid;
            ctx.fillRect(wall.x, wall.y, wall.w, wall.h);
            ctx.fillStyle = theme.far;
            ctx.fillRect(wall.x, wall.y, wall.w, 5);
            ctx.fillStyle = 'rgba(255,255,255,0.12)';
            ctx.fillRect(wall.x + 4, wall.y + 8, wall.w - 8, 2);
            ctx.fillStyle = 'rgba(0,0,0,0.22)';
            for (let y = wall.y + 14; y < wall.y + wall.h; y += 17) ctx.fillRect(wall.x, y, wall.w, 2);
        });
    }

    drawScroll(scroll) {
        if (scroll.collected) return;
        const ctx = this.ctx;
        const bob = Math.sin(this.s.time * 3.2 + scroll.phase) * 3;
        ctx.save();
        ctx.translate(scroll.x, scroll.y + bob);
        ctx.fillStyle = 'rgba(255,209,102,0.2)';
        ctx.beginPath();
        ctx.arc(0, 0, 22, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#f4e7c4';
        ctx.fillRect(-8, -13, 16, 26);
        ctx.fillStyle = '#d9c28f';
        ctx.fillRect(-8, -13, 16, 3);
        ctx.fillRect(-8, 10, 16, 3);
        ctx.fillStyle = '#c1121f';
        ctx.fillRect(-9, -5, 18, 5);
        ctx.fillStyle = '#7a3b3b';
        ctx.fillRect(-2, 3, 4, 7);
        ctx.restore();
    }

    drawStealthExit() {
        const ctx = this.ctx;
        const exit = this.s.exit;
        ctx.fillStyle = exit.open ? '#ffd166' : '#3b2a38';
        ctx.fillRect(exit.x - 6, exit.y - 10, exit.w + 12, exit.h + 10);
        ctx.fillStyle = exit.open ? '#fff3b0' : '#17101f';
        ctx.fillRect(exit.x, exit.y, exit.w, exit.h);
        ctx.strokeStyle = exit.open ? '#ffe066' : '#6d4763';
        ctx.lineWidth = 3;
        ctx.strokeRect(exit.x, exit.y, exit.w, exit.h);
        if (!exit.open) {
            ctx.fillStyle = '#ffd166';
            ctx.fillRect(exit.x + 9, exit.y + 24, 6, 10);
        } else {
            ctx.fillStyle = '#bde0fe';
            ctx.fillRect(exit.x + 8, exit.y + 22, 8, 14);
        }
    }

    drawStealthGuard(guard) {
        const ctx = this.ctx;
        const stun = guard.stun > 0;
        ctx.save();
        ctx.translate(guard.x + guard.w / 2, guard.y + guard.h / 2);
        ctx.fillStyle = stun ? '#58456b' : '#7b2cbf';
        ctx.fillRect(-10, -4, 20, 17);
        ctx.fillStyle = stun ? '#8d99ae' : '#f1c27d';
        ctx.beginPath();
        ctx.arc(0, -9, 8, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = stun ? '#3d314a' : '#2b1d3a';
        ctx.fillRect(-10, -16, 20, 6);
        ctx.fillStyle = '#ffdf6b';
        if (!stun) {
            ctx.fillRect(guard.facingX >= 0 ? 2 : -5, -10, 3, 3);
        } else {
            ctx.fillRect(-7, -22, 3, 3);
            ctx.fillRect(4, -23, 3, 3);
            ctx.fillRect(-1, -26, 3, 3);
        }
        ctx.fillStyle = '#3b1f55';
        ctx.fillRect(-9, 12, 7, 5);
        ctx.fillRect(2, 12, 7, 5);
        ctx.restore();
    }

    drawStealthPlayer() {
        const ctx = this.ctx;
        const p = this.s.player;
        ctx.save();
        ctx.translate(p.x + p.w / 2, p.y + p.h / 2);
        ctx.globalAlpha = p.hidden ? 0.55 : 1;
        ctx.fillStyle = '#141324';
        ctx.fillRect(-9, -7, 18, 18);
        ctx.fillStyle = '#5a189a';
        ctx.fillRect(-10, -14, 20, 7);
        ctx.fillStyle = '#f1c27d';
        ctx.fillRect(-6, -15, 14, 4);
        ctx.fillStyle = '#c77dff';
        ctx.fillRect(p.facingX >= 0 ? 2 : -6, -13, 3, 3);
        ctx.fillStyle = '#7b2cbf';
        ctx.fillRect(-11, -2, 22, 4);
        ctx.fillStyle = '#141324';
        ctx.fillRect(-8, 10, 6, 4);
        ctx.fillRect(2, 10, 6, 4);
        if (p.hidden) {
            ctx.strokeStyle = 'rgba(185,136,255,0.55)';
            ctx.lineWidth = 2;
            ctx.beginPath();
            ctx.arc(0, 0, 20, 0, Math.PI * 2);
            ctx.stroke();
        }
        ctx.restore();
    }

    renderStealth() {
        const s = this.s;
        const ctx = this.ctx;
        const theme = s.theme;
        const shakeX = s.shake > 0 ? (Math.random() - 0.5) * s.shake * 20 : 0;
        const shakeY = s.shake > 0 ? (Math.random() - 0.5) * s.shake * 14 : 0;
        ctx.save();
        ctx.translate(shakeX, shakeY);
        this.drawStealthFloor(theme);
        if (s.caughtFlash > 0) {
            ctx.fillStyle = `rgba(255,40,70,${s.caughtFlash * 0.28})`;
            ctx.fillRect(0, 0, 640, 480);
        }
        const coneColor = s.detection > 55 ? 'rgba(255,85,102,0.18)' : 'rgba(255,224,102,0.13)';
        s.guards.forEach(guard => {
            if (guard.stun > 0) return;
            const gx = guard.x + guard.w / 2;
            const gy = guard.y + guard.h / 2;
            const angle = Math.atan2(guard.facingY, guard.facingX);
            ctx.fillStyle = coneColor;
            ctx.beginPath();
            ctx.moveTo(gx, gy);
            ctx.arc(gx, gy, 185, angle - 0.6, angle + 0.6);
            ctx.closePath();
            ctx.fill();
        });
        this.drawStealthWalls(theme);
        this.drawStealthExit();
        s.scrolls.forEach(scroll => this.drawScroll(scroll));
        s.guards.forEach(guard => this.drawStealthGuard(guard));
        this.drawStealthPlayer();
        s.projectiles.forEach(projectile => {
            ctx.save();
            ctx.translate(projectile.x, projectile.y);
            ctx.rotate(projectile.angle);
            ctx.fillStyle = '#e8fbff';
            ctx.beginPath();
            ctx.moveTo(-9, -3);
            ctx.lineTo(9, 0);
            ctx.lineTo(-9, 3);
            ctx.closePath();
            ctx.fill();
            ctx.restore();
        });
        s.particles.forEach(particle => {
            ctx.globalAlpha = Math.max(0, particle.life / particle.maxLife);
            ctx.fillStyle = particle.color;
            ctx.fillRect(particle.x - 2, particle.y - 2, 4, 4);
        });
        ctx.globalAlpha = 1;
        ctx.restore();

        this.text(`${this.game.title.toUpperCase().slice(0, 24)}  MISSÃO ${s.stage}/${this.stageCount}`, 18, 26, 18, '#ffffff');
        this.text(`PERGAMINHOS ${s.collectedScrolls}/${s.scrolls.length}`, 622, 26, 20, '#ffd166', 'right');
        this.text(`SHURIKENS ${s.shurikens}  [V]`, 320, 26, 18, '#bde0fe', 'center');
        ctx.fillStyle = 'rgba(6,15,20,0.62)';
        ctx.fillRect(20, 43, 600, 7);
        ctx.fillStyle = s.detection > 60 ? '#ff557f' : '#ffd166';
        ctx.fillRect(20, 43, 600 * (s.detection / 100), 7);
        this.text(s.player.hidden ? 'OCULTO' : 'ESPAÇO/Z: ESCONDER', 320, 70, 15, '#bde0fe', 'center', 'normal');
        const banner = s.messageTimer > 0 ? s.message : (s.storyTimer > 0 ? s.story : '');
        this.drawStoryBanner(banner, s.detection > 60 ? '#ff9aa9' : '#ffe9a8');
    }

    initRpg() {
        const stage = Math.max(1, this.e.level);
        const themeName = this.profile.themes[(stage - 1) % this.profile.themes.length] || 'grass';
        const theme = SNES_THEMES[themeName] || SNES_THEMES.grass;
        const rand = this.rngFrom(this.hashSeed(`${this.game.id}:rpg:${stage}`));
        const bossNames = ['Guardião da Floresta', 'Guardião das Pontes', 'Dragão dos Ecos', 'Golem de Vareth', 'Cavaleiro Negro', 'Rei da Coroa'];
        const bossKinds = ['knight', 'knight', 'dragon', 'golem', 'dark', 'king'];
        const room = { x: 32, y: 82, w: 576, h: 366 };
        const decor = [];
        const spots = [
            [110, 140], [210, 120], [310, 150], [480, 120], [540, 300],
            [160, 320], [270, 330], [380, 360], [520, 210]
        ];
        spots.forEach((spot, index) => {
            if (index === 4 && stage < 3) return;
            decor.push({
                x: spot[0] + (rand() * 18 - 9),
                y: spot[1] + (rand() * 14 - 7),
                kind: index % 3 === 0 ? 'pine' : index % 3 === 1 ? 'rock' : 'pillar'
            });
        });
        const stories = SNES_STORIES[this.game.id] || ['A coroa espera.'];
        const maxHp = 48 + stage * 8;
        const maxMp = 10 + stage * 2;
        this.s = {
            stage,
            themeName,
            theme,
            room,
            decor,
            time: 0,
            shake: 0,
            particles: [],
            phase: 'explore',
            battle: null,
            bossDefeated: false,
            story: stories[(stage - 1) % stories.length],
            storyTimer: 8,
            message: 'ENCONTRE O GUARDIÃO E RECUPERE A COROA',
            messageTimer: 4,
            portal: { x: 566, y: 176, w: 28, h: 58, open: false },
            boss: {
                x: 408,
                y: 248,
                w: 42,
                h: 52,
                name: bossNames[(stage - 1) % bossNames.length],
                kind: bossKinds[(stage - 1) % bossKinds.length],
                alive: true,
                maxHp: 30 + stage * 8,
                atk: 5 + stage * 2
            },
            player: {
                x: 86,
                y: 360,
                w: 24,
                h: 30,
                speed: 150,
                facing: 1,
                anim: 0,
                hp: maxHp,
                maxHp,
                mp: maxMp,
                maxMp,
                potions: 2
            }
        };
    }

    startRpgBattle() {
        const s = this.s;
        if (!s || s.phase !== 'explore' || !s.boss.alive) return;
        s.phase = 'battle';
        s.battle = {
            enemyHp: s.boss.maxHp,
            turn: 'player',
            menu: 0,
            timer: 0,
            guard: false,
            log: `${s.boss.name} bloqueia o caminho!`,
            won: false,
            lost: false
        };
        if (window.retroAudio) window.retroAudio.playPowerup();
    }

    updateRpg(dt) {
        const s = this.s;
        s.time += dt;
        s.shake = Math.max(0, s.shake - dt * 3);
        if (s.storyTimer > 0) s.storyTimer = Math.max(0, s.storyTimer - dt);
        if (s.messageTimer > 0) s.messageTimer = Math.max(0, s.messageTimer - dt);
        if (s.phase === 'battle') {
            this.updateRpgBattle(dt);
            return;
        }
        const p = s.player;
        let dx = 0;
        let dy = 0;
        if (this.e.isPressed('ArrowLeft') || this.e.isPressed('KeyA')) dx -= 1;
        if (this.e.isPressed('ArrowRight') || this.e.isPressed('KeyD')) dx += 1;
        if (this.e.isPressed('ArrowUp') || this.e.isPressed('KeyW')) dy -= 1;
        if (this.e.isPressed('ArrowDown') || this.e.isPressed('KeyS')) dy += 1;
        if (dx && dy) {
            dx *= 0.7071;
            dy *= 0.7071;
        }
        if (dx || dy) {
            p.facing = dx >= 0 ? 1 : -1;
            p.anim += dt * 6;
        }
        p.x = this.clamp(p.x + dx * p.speed * dt, s.room.x + 6, s.room.x + s.room.w - p.w - 6);
        p.y = this.clamp(p.y + dy * p.speed * dt, s.room.y + 6, s.room.y + s.room.h - p.h - 6);

        if (s.boss.alive && this.overlap(p, s.boss)) {
            this.startRpgBattle();
            return;
        }
        if (!s.boss.alive && !s.portal.open) s.portal.open = true;
        if (s.portal.open && this.overlap(p, s.portal)) {
            this.completeStage();
            return;
        }
        for (let i = s.particles.length - 1; i >= 0; i--) {
            const particle = s.particles[i];
            particle.life -= dt;
            particle.x += particle.vx * dt;
            particle.y += particle.vy * dt;
            particle.vy += 220 * dt;
            if (particle.life <= 0) s.particles.splice(i, 1);
        }
    }

    updateRpgBattle(dt) {
        const s = this.s;
        const b = s.battle;
        if (!b) return;
        b.timer += dt;
        if (b.turn === 'player') {
            let dir = 0;
            if (this.e.justPressed('ArrowLeft') || this.e.justPressed('ArrowUp') || this.e.justPressed('KeyA') || this.e.justPressed('KeyW')) dir = -1;
            if (this.e.justPressed('ArrowRight') || this.e.justPressed('ArrowDown') || this.e.justPressed('KeyD') || this.e.justPressed('KeyS')) dir = 1;
            if (dir) {
                b.menu = (b.menu + dir + 4) % 4;
                if (window.retroAudio) window.retroAudio.playNav();
            }
            if (this.e.justPressed('Space')) this.rpgPlayerAction(b.menu);
            return;
        }
        if (b.turn === 'enemy' && b.timer >= 0.65) {
            let damage = 5 + s.stage * 2 + Math.floor(Math.random() * 4);
            if (b.guard) damage = Math.max(2, Math.floor(damage * 0.35));
            b.guard = false;
            s.player.hp = Math.max(0, s.player.hp - damage);
            s.shake = 0.28;
            b.log = `${s.boss.name} causa ${damage} de dano.`;
            if (window.retroAudio) window.retroAudio.playHit(180);
            if (s.player.hp <= 0) {
                b.log = 'O Cavaleiro caiu... A escuridão avança.';
                b.lost = true;
                b.turn = 'lost';
                b.timer = 0;
            } else {
                b.turn = 'player';
                b.menu = 0;
                b.timer = 0;
            }
            return;
        }
        if (b.turn === 'won' && b.timer >= 1.15) {
            this.finishRpgVictory();
        } else if (b.turn === 'lost' && b.timer >= 1.15) {
            this.s.battle = null;
            this.s.phase = 'explore';
            this.hitRpg();
        }
    }

    rpgPlayerAction(index) {
        const s = this.s;
        const b = s.battle;
        const p = s.player;
        if (!b || b.turn !== 'player') return;
        if (index === 0) {
            const damage = 7 + s.stage * 2 + Math.floor(Math.random() * 5);
            b.enemyHp = Math.max(0, b.enemyHp - damage);
            b.log = `Golpe da Coroa: ${damage} de dano!`;
            s.shake = 0.2;
            if (window.retroAudio) window.retroAudio.playHit(620);
        } else if (index === 1) {
            if (p.mp < 3) {
                b.log = 'Mana insuficiente para a magia.';
                return;
            }
            p.mp -= 3;
            const damage = 14 + s.stage * 3 + Math.floor(Math.random() * 7);
            b.enemyHp = Math.max(0, b.enemyHp - damage);
            b.log = `Luz de Arcadia: ${damage} de dano!`;
            s.shake = 0.35;
            if (window.retroAudio) window.retroAudio.playLaser();
        } else if (index === 2) {
            b.guard = true;
            p.mp = Math.min(p.maxMp, p.mp + 2);
            b.log = 'Postura defensiva: o próximo dano será reduzido.';
            if (window.retroAudio) window.retroAudio.playCoin();
        } else {
            if (p.potions <= 0) {
                b.log = 'Não há poções na mochila.';
                return;
            }
            if (p.hp >= p.maxHp) {
                b.log = 'A vida já está completa.';
                return;
            }
            p.potions--;
            p.hp = Math.min(p.maxHp, p.hp + 20);
            b.log = 'Poção de Eldoria: +20 de vida.';
            if (window.retroAudio) window.retroAudio.playPowerup();
        }
        if (b.enemyHp <= 0) {
            b.won = true;
            b.turn = 'won';
            b.timer = 0;
            b.log = `${s.boss.name} foi derrotado!`;
            this.e.addScore(1400 + s.stage * 260);
            this.addParticles(320, 245, '#ffd166', 22, 180);
            return;
        }
        b.turn = 'enemy';
        b.timer = 0;
    }

    finishRpgVictory() {
        const s = this.s;
        s.boss.alive = false;
        s.bossDefeated = true;
        s.portal.open = true;
        s.phase = 'explore';
        s.battle = null;
        s.player.hp = Math.min(s.player.maxHp, s.player.hp + 12);
        s.message = `A COROA SE FORTALECE! SIGA PARA O PORTAL DO CAPÍTULO ${s.stage}.`;
        s.messageTimer = 4;
        if (window.retroAudio) window.retroAudio.playPowerup();
    }

    hitRpg() {
        if (this.cleared || this.e.gameOver) return;
        const lostLife = this.e.loseLife();
        if (lostLife && !this.e.gameOver) this.initRpg();
    }

    drawRpgMap() {
        const s = this.s;
        const ctx = this.ctx;
        const room = s.room;
        ctx.fillStyle = '#070b18';
        ctx.fillRect(0, 0, 640, 480);
        const gradient = ctx.createLinearGradient(0, room.y, 0, room.y + room.h);
        gradient.addColorStop(0, s.theme.sky2);
        gradient.addColorStop(0.5, s.theme.ground);
        gradient.addColorStop(1, s.theme.ground2);
        ctx.fillStyle = gradient;
        ctx.fillRect(room.x, room.y, room.w, room.h);
        for (let y = room.y; y < room.y + room.h; y += 38) {
            for (let x = room.x; x < room.x + room.w; x += 38) {
                ctx.fillStyle = (Math.floor(x / 38) + Math.floor(y / 38)) % 2 ? 'rgba(255,255,255,0.025)' : 'rgba(0,0,0,0.035)';
                ctx.fillRect(x, y, 38, 38);
            }
        }
        ctx.fillStyle = 'rgba(255,255,255,0.09)';
        ctx.beginPath();
        ctx.moveTo(room.x + 90, room.y + room.h);
        ctx.lineTo(room.x + 180, room.y + 120);
        ctx.lineTo(room.x + 240, room.y + 120);
        ctx.lineTo(room.x + 200, room.y + room.h);
        ctx.closePath();
        ctx.fill();
        ctx.strokeStyle = s.theme.top;
        ctx.lineWidth = 4;
        ctx.strokeRect(room.x, room.y, room.w, room.h);
        s.decor.forEach(item => {
            if (item.kind === 'pine') {
                ctx.fillStyle = '#4a2d1b';
                ctx.fillRect(item.x - 3, item.y, 6, 18);
                ctx.fillStyle = s.themeName === 'ice' ? '#d9f4ff' : '#2f8a4c';
                ctx.beginPath();
                ctx.moveTo(item.x, item.y - 28);
                ctx.lineTo(item.x + 15, item.y + 3);
                ctx.lineTo(item.x - 15, item.y + 3);
                ctx.closePath();
                ctx.fill();
            } else if (item.kind === 'rock') {
                ctx.fillStyle = s.themeName === 'ice' ? '#b6d9ec' : '#6d5a4a';
                ctx.beginPath();
                ctx.ellipse(item.x, item.y, 12, 8, 0, 0, Math.PI * 2);
                ctx.fill();
                ctx.fillStyle = 'rgba(255,255,255,0.16)';
                ctx.beginPath();
                ctx.ellipse(item.x - 3, item.y - 3, 5, 3, 0, 0, Math.PI * 2);
                ctx.fill();
            } else {
                ctx.fillStyle = s.theme.far;
                ctx.fillRect(item.x - 5, item.y - 26, 10, 26);
                ctx.fillStyle = s.theme.top;
                ctx.fillRect(item.x - 8, item.y - 30, 16, 5);
            }
        });
        this.drawRpgPortal(s.portal);
        if (s.boss.alive) this.drawRpgBoss(s.boss, s.boss.x + s.boss.w / 2, s.boss.y + s.boss.h, 1);
        this.drawRpgHero(s.player);
    }

    drawRpgPortal(portal) {
        const ctx = this.ctx;
        ctx.save();
        ctx.translate(portal.x + portal.w / 2, portal.y + portal.h / 2);
        const active = portal.open;
        ctx.strokeStyle = active ? '#75e7ff' : '#31415c';
        ctx.lineWidth = 4;
        ctx.beginPath();
        ctx.ellipse(0, 0, 16, 28 + Math.sin(this.s.time * 3) * 2, 0, 0, Math.PI * 2);
        ctx.stroke();
        ctx.strokeStyle = active ? '#b388ff' : '#263248';
        ctx.beginPath();
        ctx.ellipse(0, 0, 9, 20, this.s.time, 0, Math.PI * 2);
        ctx.stroke();
        if (active) {
            ctx.fillStyle = 'rgba(117,231,255,0.2)';
            ctx.beginPath();
            ctx.ellipse(0, 0, 12, 26, 0, 0, Math.PI * 2);
            ctx.fill();
        }
        ctx.restore();
    }

    drawRpgBoss(boss, x, y, scale = 1) {
        const ctx = this.ctx;
        ctx.save();
        ctx.translate(x, y);
        ctx.scale(scale, scale);
        if (boss.kind === 'dragon') {
            ctx.fillStyle = '#4b1d55';
            ctx.beginPath();
            ctx.moveTo(-20, -24);
            ctx.lineTo(-38, -44);
            ctx.lineTo(-30, -10);
            ctx.closePath();
            ctx.fill();
            ctx.beginPath();
            ctx.moveTo(20, -24);
            ctx.lineTo(38, -44);
            ctx.lineTo(30, -10);
            ctx.closePath();
            ctx.fill();
            ctx.fillStyle = '#a23e48';
            ctx.beginPath();
            ctx.ellipse(0, -20, 22, 26, 0, 0, Math.PI * 2);
            ctx.fill();
            ctx.fillStyle = '#d85b5b';
            ctx.beginPath();
            ctx.arc(0, -44, 14, 0, Math.PI * 2);
            ctx.fill();
            ctx.fillStyle = '#ffd166';
            ctx.fillRect(-8, -48, 4, 4);
            ctx.fillRect(4, -48, 4, 4);
            ctx.fillStyle = '#f1c27d';
            ctx.beginPath();
            ctx.moveTo(-14, -54);
            ctx.lineTo(-20, -68);
            ctx.lineTo(-5, -58);
            ctx.closePath();
            ctx.fill();
            ctx.beginPath();
            ctx.moveTo(14, -54);
            ctx.lineTo(20, -68);
            ctx.lineTo(5, -58);
            ctx.closePath();
            ctx.fill();
        } else if (boss.kind === 'golem') {
            ctx.fillStyle = '#6d5a4a';
            ctx.fillRect(-24, -42, 48, 42);
            ctx.fillStyle = '#8d99ae';
            ctx.fillRect(-28, -18, 12, 22);
            ctx.fillRect(16, -18, 12, 22);
            ctx.fillStyle = '#b6d9ec';
            ctx.fillRect(-10, -36, 7, 7);
            ctx.fillRect(3, -36, 7, 7);
            ctx.fillStyle = '#d9f4ff';
            ctx.fillRect(-4, -22, 8, 6);
        } else if (boss.kind === 'dark') {
            ctx.fillStyle = '#1b1428';
            ctx.beginPath();
            ctx.moveTo(-24, -10);
            ctx.lineTo(0, -52);
            ctx.lineTo(24, -10);
            ctx.closePath();
            ctx.fill();
            ctx.fillStyle = '#3d314a';
            ctx.fillRect(-16, -40, 32, 30);
            ctx.fillStyle = '#ff557f';
            ctx.fillRect(-11, -34, 5, 4);
            ctx.fillRect(6, -34, 5, 4);
            ctx.fillStyle = '#b388ff';
            ctx.fillRect(-3, -44, 6, 6);
            ctx.fillStyle = '#241b33';
            ctx.fillRect(-20, -10, 8, 30);
            ctx.fillRect(12, -10, 8, 30);
        } else if (boss.kind === 'king') {
            ctx.fillStyle = '#d4a017';
            ctx.fillRect(-20, -42, 40, 40);
            ctx.fillStyle = '#ffd166';
            ctx.beginPath();
            ctx.moveTo(-24, -46);
            ctx.lineTo(-16, -60);
            ctx.lineTo(-6, -48);
            ctx.lineTo(0, -62);
            ctx.lineTo(6, -48);
            ctx.lineTo(16, -60);
            ctx.lineTo(24, -46);
            ctx.closePath();
            ctx.fill();
            ctx.fillStyle = '#5e4f68';
            ctx.fillRect(-16, -34, 32, 26);
            ctx.fillStyle = '#ff557f';
            ctx.fillRect(-5, -44, 10, 8);
            ctx.fillStyle = '#ffd166';
            ctx.fillRect(-5, -28, 10, 20);
        } else {
            ctx.fillStyle = '#8d99ae';
            ctx.fillRect(-16, -38, 32, 34);
            ctx.fillStyle = '#d4a017';
            ctx.fillRect(-18, -46, 36, 9);
            ctx.fillStyle = '#3d314a';
            ctx.fillRect(-11, -33, 22, 10);
            ctx.fillStyle = '#ff557f';
            ctx.fillRect(-6, -31, 4, 4);
            ctx.fillRect(3, -31, 4, 4);
            ctx.fillStyle = '#d4a017';
            ctx.fillRect(18, -36, 5, 32);
        }
        ctx.restore();
    }

    drawRpgHero(player) {
        const ctx = this.ctx;
        ctx.save();
        ctx.translate(player.x + player.w / 2, player.y + player.h / 2);
        ctx.fillStyle = '#c9d6ea';
        ctx.fillRect(-10, -14, 20, 22);
        ctx.fillStyle = '#d4a017';
        ctx.fillRect(-11, -22, 22, 7);
        ctx.fillStyle = '#f1c27d';
        ctx.fillRect(-7, -20, 14, 6);
        ctx.fillStyle = '#1c2541';
        ctx.fillRect(player.facing >= 0 ? 2 : -5, -19, 3, 3);
        ctx.fillStyle = '#8d99ae';
        ctx.fillRect(-9, 8, 8, 8);
        ctx.fillRect(2, 8, 8, 8);
        ctx.fillStyle = '#d4a017';
        ctx.fillRect(player.facing >= 0 ? 12 : -16, -14, 4, 24);
        ctx.fillStyle = '#bde0fe';
        ctx.fillRect(player.facing >= 0 ? 15 : -19, -16, 2, 28);
        ctx.restore();
    }

    renderRpg() {
        const s = this.s;
        if (s.phase === 'battle') {
            this.renderRpgBattle();
            return;
        }
        this.drawRpgMap();
        const ctx = this.ctx;
        this.text(`${this.game.title.toUpperCase().slice(0, 24)}  CAP. ${s.stage}/${this.stageCount}`, 18, 26, 18, '#ffffff');
        this.text(`HP ${s.player.hp}/${s.player.maxHp}   MP ${s.player.mp}/${s.player.maxMp}`, 622, 26, 17, '#bde0fe', 'right');
        this.text(`POÇÕES ${s.player.potions}`, 320, 26, 18, '#ffd166', 'center');
        ctx.fillStyle = 'rgba(6,15,20,0.62)';
        ctx.fillRect(20, 43, 600, 7);
        ctx.fillStyle = s.boss.alive ? '#ff557f' : '#75e7ff';
        ctx.fillRect(20, 43, 600 * (s.player.hp / s.player.maxHp), 7);
        const banner = s.messageTimer > 0 ? s.message : (s.storyTimer > 0 ? s.story : '');
        this.drawStoryBanner(banner, s.boss.alive ? '#ffe9a8' : '#bde0fe');
    }

    renderRpgBattle() {
        const s = this.s;
        const b = s.battle;
        const ctx = this.ctx;
        const gradient = ctx.createLinearGradient(0, 0, 0, 480);
        gradient.addColorStop(0, '#090d20');
        gradient.addColorStop(0.55, s.theme.sky);
        gradient.addColorStop(1, '#0c1324');
        ctx.fillStyle = gradient;
        ctx.fillRect(0, 0, 640, 480);
        ctx.fillStyle = 'rgba(0,0,0,0.24)';
        ctx.beginPath();
        ctx.ellipse(320, 388, 270, 32, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = 'rgba(255,255,255,0.05)';
        for (let i = 0; i < 14; i++) ctx.fillRect(40 + i * 42, 80 + (i % 3) * 12, 2, 2);
        this.drawRpgBoss(s.boss, 458, 300, 1.7);
        this.drawRpgHero({ x: 166, y: 306, w: 24, h: 30, facing: 1 });
        this.text(s.boss.name.toUpperCase(), 458, 86, 22, '#ff9aa9', 'center');
        this.text('CAVALEIRO DE ARCADIA', 166, 86, 18, '#bde0fe', 'center');
        ctx.fillStyle = 'rgba(4,8,20,0.78)';
        ctx.fillRect(44, 104, 552, 18);
        ctx.fillStyle = '#ff557f';
        ctx.fillRect(46, 106, 548 * (b.enemyHp / s.boss.maxHp), 14);
        this.text(`INIMIGO ${b.enemyHp}/${s.boss.maxHp}`, 76, 144, 18, '#ff9aa9');
        ctx.fillStyle = 'rgba(4,8,20,0.78)';
        ctx.fillRect(44, 158, 260, 14);
        ctx.fillStyle = '#75e7ff';
        ctx.fillRect(46, 160, 256 * (s.player.hp / s.player.maxHp), 10);
        this.text(`HP ${s.player.hp}/${s.player.maxHp}`, 52, 151, 16, '#bde0fe');
        ctx.fillStyle = 'rgba(4,8,20,0.78)';
        ctx.fillRect(330, 158, 180, 14);
        ctx.fillStyle = '#b388ff';
        ctx.fillRect(332, 160, 176 * (s.player.mp / s.player.maxMp), 10);
        this.text(`MP ${s.player.mp}/${s.player.maxMp}`, 338, 151, 16, '#d9c2ff');
        this.text(`POÇÕES ${s.player.potions}`, 520, 171, 17, '#ffd166', 'right');
        ctx.fillStyle = 'rgba(5,10,24,0.92)';
        ctx.fillRect(24, 372, 592, 88);
        ctx.strokeStyle = 'rgba(255,255,255,0.16)';
        ctx.strokeRect(24, 372, 592, 88);
        const actions = ['ATACAR', 'MAGIA 3MP', 'GUARDAR', 'POÇÃO'];
        actions.forEach((action, index) => {
            const x = 48 + index * 140;
            ctx.fillStyle = index === b.menu ? '#ffd166' : 'rgba(255,255,255,0.1)';
            ctx.fillRect(x, 386, 126, 24);
            this.text(action, x + 63, 403, 16, index === b.menu ? '#17111f' : '#f4e7c4', 'center');
        });
        this.text(b.log, 320, 442, 16, '#f4e7c4', 'center', 'normal');
        if (b.turn === 'player') this.text('SETAS ESCOLHEM • ESPAÇO CONFIRMA', 320, 460, 13, '#8fa3c8', 'center', 'normal');
    }

    initFighter() {
        const stage = Math.max(1, this.e.level), themeName = this.profile.themes[(stage - 1) % this.profile.themes.length];
        const rand = this.rngFrom(this.hashSeed(`${this.game.id}:fight:${stage}`));
        const stories = SNES_STORIES[this.game.id] || ['Uma nova luta comeca.'];
        const enemies = [];
        for (let i = 0; i < 4 + Math.min(4, Math.floor(stage / 2)); i++) {
            const x = 220 + i * 68 + rand() * 35;
            const boss = i === 4 + Math.min(4, Math.floor(stage / 2)) - 1;
            enemies.push({ x, y: boss ? 360 : 368, w: boss ? 42 : 28, h: boss ? 48 : 38, vx: 0, minX: 80, maxX: 590, alive: true, hp: boss ? 3 + Math.floor(stage / 4) : stage >= 5 ? 2 : 1, anim: rand() * 6, kind: boss ? 'boss' : i % 3 === 0 ? 'ninja' : 'knight', boss, ranged: !boss && (i % 3 === 1), cooldown: 0.4 + rand(), fireCooldown: 1.0 + rand(), hitThisSwing: false });
        }
        this.s = { stage, themeName, theme: SNES_THEMES[themeName] || SNES_THEMES.night, time: 0, camera: 0, shake: 0, particles: [], enemies,
            player: { x: 62, y: 368, w: 24, h: 40, vx: 0, vy: 0, onGround: true, jumps: 0, facing: 1, anim: 0, attack: 0, power: 0, crouching: false },
            goal: { x: 582, y: 320, w: 28, h: 88 }, story: stories[(stage - 1) % stories.length], storyTimer: 8,
            message: 'A/ESPACO GOLPEIA  |  CIMA PULA  |  BAIXO AGACHA  |  LB/RB/B DISPARA ENERGIA', messageTimer: 7, playerShots: [], enemyShots: [], specialCooldown: 0 };
    }

    updateFighter(dt) {
        const s = this.s, p = s.player;
        s.time += dt; if (s.storyTimer > 0) s.storyTimer -= dt; if (s.messageTimer > 0) s.messageTimer -= dt;
        p.anim += dt * (1 + Math.abs(p.vx) / 90); p.attack = Math.max(0, p.attack - dt); s.specialCooldown = Math.max(0, s.specialCooldown - dt);
        if (p.attack <= 0) s.enemies.forEach(enemy => { enemy.hitThisSwing = false; });
        const left = this.e.isPressed('ArrowLeft') || this.e.isPressed('KeyA'), right = this.e.isPressed('ArrowRight') || this.e.isPressed('KeyD');
        const down = this.e.isPressed('ArrowDown') || this.e.isPressed('KeyS');
        if (down && p.onGround) { if (!p.crouching) { p.y += 18; p.h = 22; p.crouching = true; } }
        else if (p.crouching) { p.y -= 18; p.h = 40; p.crouching = false; }
        if (left && !right) { p.vx -= 1250 * dt; p.facing = -1; }
        else if (right && !left) { p.vx += 1250 * dt; p.facing = 1; }
        else p.vx *= Math.pow(0.002, dt);
        p.vx = this.clamp(p.vx, -this.profile.speed * (p.crouching ? .45 : 1), this.profile.speed * (p.crouching ? .45 : 1));
        const jump = this.e.justPressed('ArrowUp') || this.e.justPressed('KeyW');
        if (jump && p.onGround && !p.crouching) { p.vy = -445; p.onGround = false; p.jumps = 1; if (window.retroAudio) window.retroAudio.playJump(); }
        if ((this.e.justPressed('Space') || this.e.justPressed('KeyV') || this.e.justPressed('KeyB')) && p.attack <= 0) { p.attack = .24; if (window.retroAudio) window.retroAudio.playHit(220); }
        if ((this.e.justPressed('KeyV') || this.e.justPressed('KeyB')) && s.specialCooldown <= 0) { s.playerShots.push({ x: p.x + p.w / 2 + p.facing * 18, y: p.y + p.h / 2, vx: p.facing * 420, life: 1.3 }); s.specialCooldown = .55; }
        p.vy = Math.min(900, p.vy + 1080 * dt); p.x += p.vx * dt; p.y += p.vy * dt; p.x = this.clamp(p.x, 32, 610);
        if (p.y + p.h >= 408) { p.y = 408 - p.h; p.vy = 0; p.onGround = true; p.jumps = 0; } else p.onGround = false;
        for (const enemy of s.enemies) {
            if (!enemy.alive) continue;
            enemy.anim += dt * 4; enemy.cooldown = Math.max(0, enemy.cooldown - dt); enemy.fireCooldown = Math.max(0, enemy.fireCooldown - dt);
            const dx = p.x - enemy.x;
            if (Math.abs(dx) > 36) { enemy.vx = Math.sign(dx) * (42 + s.stage * 3); enemy.x = this.clamp(enemy.x + enemy.vx * dt, enemy.minX, enemy.maxX); }
            else enemy.vx = 0;
            enemy.y = enemy.boss ? 360 : 368;
            if (enemy.ranged && Math.abs(dx) < 390 && enemy.fireCooldown <= 0) { const dy = (p.y + p.h / 2) - (enemy.y + 18); const angle = Math.atan2(dy, dx); s.enemyShots.push({ x: enemy.x + enemy.w / 2, y: enemy.y + 18, vx: Math.cos(angle) * 260, vy: Math.sin(angle) * 260, life: 2.1 }); enemy.fireCooldown = 1.7 + (enemy.x % 5) * .1; }
            const attackBox = { x: p.facing > 0 ? p.x + p.w : p.x - 42, y: p.y + 2, w: 44, h: p.h - 4 };
            if (p.attack > 0 && !enemy.hitThisSwing && this.overlap(attackBox, enemy)) {
                enemy.hitThisSwing = true; enemy.hp--; this.addParticles(enemy.x + enemy.w / 2, enemy.y + 18, '#ffe07a', 8, 110);
                if (enemy.hp <= 0) { enemy.alive = false; this.e.addScore(300); if (window.retroAudio) window.retroAudio.playExplosion(); }
            } else if (this.overlap(p, enemy) && enemy.cooldown <= 0 && !p.crouching && p.y + p.h > enemy.y + 5) {
                enemy.cooldown = 1.15; this.e.loseLife(); p.vx = -p.facing * 170; s.shake = .2;
            }
        }
        for (let i = s.playerShots.length - 1; i >= 0; i--) { const shot = s.playerShots[i]; shot.life -= dt; shot.x += shot.vx * dt; let hit = false; for (const enemy of s.enemies) if (enemy.alive && Math.abs(shot.x - (enemy.x + enemy.w / 2)) < 24 && Math.abs(shot.y - (enemy.y + enemy.h / 2)) < 27) { enemy.hp--; hit = true; this.addParticles(shot.x, shot.y, '#69e4ff', 6, 90); if (enemy.hp <= 0) { enemy.alive = false; this.e.addScore(enemy.boss ? 1200 : 300); } break; } if (hit || shot.life <= 0 || shot.x < 0 || shot.x > 640) s.playerShots.splice(i, 1); }
        for (let i = s.enemyShots.length - 1; i >= 0; i--) { const shot = s.enemyShots[i]; shot.life -= dt; shot.x += shot.vx * dt; shot.y += shot.vy * dt; if (shot.life <= 0 || shot.x < -10 || shot.x > 650 || shot.y < 0 || shot.y > 480) { s.enemyShots.splice(i, 1); continue; } if (Math.abs(shot.x - (p.x + p.w / 2)) < 20 && Math.abs(shot.y - (p.y + p.h / 2)) < (p.crouching ? 13 : 24)) { s.enemyShots.splice(i, 1); this.e.loseLife(); s.shake = .25; } }
        s.shake = Math.max(0, s.shake - dt * 3);
        for (let i = s.particles.length - 1; i >= 0; i--) { const particle = s.particles[i]; particle.life -= dt; particle.x += particle.vx * dt; particle.y += particle.vy * dt; particle.vy += 240 * dt; if (particle.life <= 0) s.particles.splice(i, 1); }
        const enemiesRemain = s.enemies.some(enemy => enemy.alive);
        if (!enemiesRemain && this.overlap(p, s.goal)) { this.completeStage(); return; }
    }

    renderFighter() {
        const s = this.s, ctx = this.ctx;
        this.drawBackground(s.themeName, 0);
        ctx.fillStyle = '#151b2a'; ctx.fillRect(0, 230, 640, 178);
        for (let i = 0; i < 8; i++) { const x = i * 88; ctx.fillStyle = i % 2 ? '#283044' : '#20283b'; ctx.fillRect(x, 136 + (i % 3) * 16, 72, 220); ctx.fillStyle = s.theme.accent; for (let row = 0; row < 4; row++) for (let col = 0; col < 3; col++) ctx.fillRect(x + 12 + col * 18, 158 + (i % 3) * 16 + row * 36, 8, 13); }
        ctx.fillStyle = '#363749'; ctx.fillRect(0, 408, 640, 72); ctx.fillStyle = '#8b7893'; ctx.fillRect(0, 408, 640, 5);
        for (let i = 0; i < 7; i++) { ctx.fillStyle = '#f3ba54'; ctx.fillRect(i * 105 + (s.stage % 2) * 18, 438, 42, 4); }
        const remain = s.enemies.some(enemy => enemy.alive);
        if (!remain) { ctx.fillStyle = '#61e4c0'; ctx.fillRect(s.goal.x, s.goal.y, s.goal.w, s.goal.h); ctx.fillStyle = '#eafff7'; ctx.fillRect(s.goal.x + 7, s.goal.y + 10, 14, 68); }
        s.enemies.forEach(enemy => { if (!enemy.alive) return; if (enemy.boss) { ctx.fillStyle = '#b62f68'; ctx.fillRect(enemy.x, enemy.y, enemy.w, enemy.h); ctx.fillStyle = '#ffd166'; ctx.fillRect(enemy.x + 7, enemy.y + 9, 7, 7); ctx.fillRect(enemy.x + 28, enemy.y + 9, 7, 7); ctx.fillStyle = '#311832'; ctx.fillRect(enemy.x + 10, enemy.y + 30, 22, 6); ctx.fillStyle = '#ff9bac'; ctx.fillRect(enemy.x + 2, enemy.y - 12, enemy.w * (enemy.hp / (3 + Math.floor(s.stage / 4))), 5); } else this.drawEnemy(enemy); });
        s.playerShots.forEach(shot => { ctx.fillStyle = '#72efff'; ctx.fillRect(shot.x - 8, shot.y - 3, 16, 6); });
        s.enemyShots.forEach(shot => { ctx.fillStyle = '#ff547d'; ctx.beginPath(); ctx.arc(shot.x, shot.y, 7, 0, Math.PI * 2); ctx.fill(); ctx.fillStyle = '#ffd166'; ctx.fillRect(shot.x - 10, shot.y - 2, 6, 4); });
        this.drawHero(s.player);
        s.particles.forEach(p => { ctx.globalAlpha = Math.max(0, p.life / p.maxLife); ctx.fillStyle = p.color; ctx.fillRect(p.x - 2, p.y - 2, 5, 5); }); ctx.globalAlpha = 1;
        this.text(`PUNHOS DE NEON  DISTRITO ${s.stage}/${this.stageCount}`, 320, 32, 19, '#fff', 'center');
        this.text(`INIMIGOS ${s.enemies.filter(enemy => enemy.alive).length}`, 320, 62, 17, '#ffe07a', 'center');
        this.drawStoryBanner(s.messageTimer > 0 ? s.message : (s.storyTimer > 0 ? s.story : ''), s.messageTimer > 0 ? '#ffe9a8' : '#bde0fe');
    }

    initExpedition() {
        const stage = Math.max(1, this.e.level);
        const dive = this.mode === 'dive';
        const themeName = this.profile.themes[(stage - 1) % this.profile.themes.length] || (dive ? 'beach' : 'sunset');
        const rand = this.rngFrom(this.hashSeed(`${this.game.id}:${this.mode}:${stage}`));
        const target = 2200 + stage * 190;
        const items = [], hazards = [];
        for (let i = 0; i < 10 + stage; i++) items.push({ x: 320 + i * 215 + rand() * 80, y: 80 + rand() * 320, got: false });
        for (let i = 0; i < 8 + stage; i++) hazards.push({ x: 430 + i * 250 + rand() * 120, y: 90 + rand() * 310, kind: i % 3, alive: true, fireCooldown: 1.0 + rand() * 2 });
        const stories = SNES_STORIES[this.game.id] || ['Uma nova expedicao comeca.'];
        this.s = { stage, themeName, theme: SNES_THEMES[themeName] || SNES_THEMES.beach, time: 0, distance: 0, target, speed: this.profile.speed * (1 + Math.min(0.14, (stage - 1) * 0.02)), px: 112, py: 240, items, hazards, collected: 0, destroyed: 0, story: stories[(stage - 1) % stories.length], storyTimer: 8, message: dive ? 'SEGURE A/ESPACO OU LB/RB PARA DISPARAR TORPEDOS' : 'SEGURE A/ESPACO OU LB/RB PARA ATIRAR', messageTimer: 5, cooldown: 0, playerBullets: [], enemyBullets: [], particles: [] };
    }

    updateExpedition(dt) {
        const s = this.s, dive = this.mode === 'dive';
        s.time += dt; s.distance += s.speed * dt; s.cooldown = Math.max(0, s.cooldown - dt);
        if (s.storyTimer > 0) s.storyTimer = Math.max(0, s.storyTimer - dt);
        if (s.messageTimer > 0) s.messageTimer = Math.max(0, s.messageTimer - dt);
        const left = this.e.isPressed('ArrowLeft') || this.e.isPressed('KeyA');
        const right = this.e.isPressed('ArrowRight') || this.e.isPressed('KeyD');
        const up = this.e.isPressed('ArrowUp') || this.e.isPressed('KeyW');
        const down = this.e.isPressed('ArrowDown') || this.e.isPressed('KeyS');
        const move = (dive ? 210 : 235) * dt;
        if (left) s.px -= move; if (right) s.px += move; if (up) s.py -= move; if (down) s.py += move;
        s.px = this.clamp(s.px, 55, 500); s.py = this.clamp(s.py, 72, 425);
        const firing = this.e.isPressed('Space') || this.e.isPressed('KeyV') || this.e.isPressed('KeyB') || this.e.isPressed('KeyZ') || this.e.isPressed('KeyX');
        if (firing && s.cooldown <= 0) { s.playerBullets.push({ x: s.px + 24, y: s.py, vx: 460, life: 1.5 }); s.cooldown = .16; if (window.retroAudio) window.retroAudio.playHit(dive ? 150 : 520); }
        for (let i = s.playerBullets.length - 1; i >= 0; i--) {
            const shot = s.playerBullets[i]; shot.x += shot.vx * dt; shot.life -= dt; let hit = false;
            for (const hazard of s.hazards) { const hx = hazard.x - s.distance + 190; if (hazard.alive && Math.abs(shot.x - hx) < 25 && Math.abs(shot.y - hazard.y) < 28) { hazard.alive = false; s.destroyed++; hit = true; this.e.addScore(dive ? 220 : 200); this.addParticles(hx, hazard.y, dive ? '#77f4ef' : '#ffca6a', 10, 120); if (window.retroAudio) window.retroAudio.playExplosion(); break; } }
            if (hit || shot.life <= 0 || shot.x > 660) s.playerBullets.splice(i, 1);
        }
        for (const item of s.items) {
            if (item.got) continue;
            const x = item.x - s.distance + 190;
            if (Math.abs(x - s.px) < 34 && Math.abs(item.y - s.py) < 35) { item.got = true; s.collected++; this.e.addScore(dive ? 160 : 120); this.addParticles(s.px, s.py, dive ? '#9ff7ff' : '#ffe28a', 7, 90); if (window.retroAudio) window.retroAudio.playCoin(); }
        }
        for (const hazard of s.hazards) {
            if (!hazard.alive) continue;
            const x = hazard.x - s.distance + 190;
            hazard.fireCooldown -= dt;
            if (hazard.fireCooldown <= 0 && x > 90 && x < 620 && (!dive || hazard.kind !== 1)) {
                const dy = s.py - hazard.y, angle = Math.atan2(dy, s.px - x);
                const shotSpeed = (dive ? 205 : 235) * (1 + Math.min(0.16, (s.stage - 1) * 0.02));
                s.enemyBullets.push({ x, y: hazard.y, vx: Math.cos(angle) * shotSpeed, vy: Math.sin(angle) * shotSpeed, life: 2.4 });
                hazard.fireCooldown = Math.max(1.05, 1.8 - s.stage * 0.06) + (hazard.kind % 2) * .7;
            }
            if (Math.abs(x - s.px) < 30 && Math.abs(hazard.y - s.py) < 28) { hazard.alive = false; this.hitExpedition(); return; }
        }
        for (let i = s.enemyBullets.length - 1; i >= 0; i--) { const shot = s.enemyBullets[i]; shot.x += shot.vx * dt; shot.y += shot.vy * dt; shot.life -= dt; if (shot.life <= 0 || shot.x < -20 || shot.x > 660 || shot.y < 0 || shot.y > 480) { s.enemyBullets.splice(i, 1); continue; } if (Math.abs(shot.x - s.px) < 20 && Math.abs(shot.y - s.py) < 20) { s.enemyBullets.splice(i, 1); this.hitExpedition(); return; } }
        for (let i = s.particles.length - 1; i >= 0; i--) { const p = s.particles[i]; p.life -= dt; p.x += p.vx * dt; p.y += p.vy * dt; p.vy += 100 * dt; if (p.life <= 0) s.particles.splice(i, 1); }
        if (s.distance >= s.target) this.completeStage();
    }

    hitExpedition() {
        const lost = this.e.loseLife();
        if (lost && !this.e.gameOver) this.init(this.type);
    }

    renderExpedition() {
        const s = this.s, ctx = this.ctx, dive = this.mode === 'dive', theme = s.theme;
        const grad = ctx.createLinearGradient(0, 0, 0, 480); grad.addColorStop(0, theme.sky); grad.addColorStop(1, theme.sky2); ctx.fillStyle = grad; ctx.fillRect(0, 0, 640, 480);
        const starship = this.game.id === 'snes_star_wing';
        if (dive) {
            ctx.fillStyle = theme.mid; ctx.fillRect(0, 405, 640, 75);
            for (let i = 0; i < 11; i++) { const x = (i * 73 - s.distance * 0.15) % 700; ctx.fillStyle = i % 2 ? '#31b6a4' : '#ed8c78'; ctx.fillRect((x + 700) % 700, 366 - (i % 3) * 22, 11, 55 + (i % 3) * 16); }
            for (let i = 0; i < 28; i++) { const x = (i * 91 - s.distance * 0.3 + 640) % 640; const y = 25 + (i * 43 + Math.floor(s.time * 22)) % 320; ctx.strokeStyle = 'rgba(220,250,255,.45)'; ctx.beginPath(); ctx.arc(x, 430 - y, 2 + i % 3, 0, Math.PI * 2); ctx.stroke(); }
        } else if (starship) {
            for (let i = 0; i < 72; i++) { const x = (i * 97 - s.distance * (0.12 + (i % 4) * 0.04) + 6400) % 640; const y = 24 + (i * 53) % 405; ctx.fillStyle = i % 9 === 0 ? '#ffe58a' : 'rgba(211,226,255,.82)'; ctx.fillRect(x, y, i % 9 === 0 ? 3 : 2, i % 9 === 0 ? 3 : 2); }
            ctx.fillStyle = '#6c4c9a'; ctx.beginPath(); ctx.arc(520, 132, 57, 0, Math.PI * 2); ctx.fill(); ctx.fillStyle = '#bf7da5'; ctx.beginPath(); ctx.ellipse(520, 142, 79, 18, -.18, 0, Math.PI * 2); ctx.fill(); ctx.fillStyle = 'rgba(19,25,58,.85)'; ctx.fillRect(0, 445, 640, 35);
        } else {
            ctx.fillStyle = 'rgba(255,255,255,.8)';
            for (let i = 0; i < 9; i++) { const x = (i * 103 - s.distance * 0.34 + 900) % 900; const y = 55 + (i * 37) % 150; ctx.beginPath(); ctx.arc(x, y, 18, 0, Math.PI * 2); ctx.arc(x + 20, y - 7, 24, 0, Math.PI * 2); ctx.arc(x + 46, y, 18, 0, Math.PI * 2); ctx.fill(); }
            ctx.fillStyle = theme.mid; ctx.fillRect(0, 435, 640, 45);
        }
        const offset = s.distance - 190;
        s.items.forEach(item => { if (item.got) return; const x = item.x - offset; if (x < -30 || x > 670) return; ctx.fillStyle = dive ? '#9ff7ff' : '#ffdf72'; ctx.beginPath(); ctx.arc(x, item.y, 10, 0, Math.PI * 2); ctx.fill(); ctx.fillStyle = '#fff'; ctx.fillRect(x - 2, item.y - 6, 4, 12); });
        s.hazards.forEach(h => { if (!h.alive) return; const x = h.x - offset; if (x < -50 || x > 690) return; ctx.fillStyle = dive ? ['#744d73','#596a78','#bb6347'][h.kind] : ['#d94d48','#a85062','#606b82'][h.kind];
            if (dive) { ctx.beginPath(); ctx.arc(x, h.y, h.kind === 1 ? 16 : 20, 0, Math.PI * 2); ctx.fill(); if (h.kind === 1) { ctx.strokeStyle = '#e6f9ff'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(x - 12, h.y - 12); ctx.lineTo(x + 12, h.y + 12); ctx.moveTo(x + 12, h.y - 12); ctx.lineTo(x - 12, h.y + 12); ctx.stroke(); } else { ctx.fillStyle = '#fbdfab'; ctx.fillRect(x + 8, h.y - 4, 19, 8); ctx.fillStyle = '#f8f3d9'; ctx.fillRect(x - 4, h.y - 8, 4, 4); } }
            else { ctx.beginPath(); ctx.moveTo(x - 24, h.y); ctx.lineTo(x + 14, h.y - 11); ctx.lineTo(x + 28, h.y); ctx.lineTo(x + 8, h.y + 8); ctx.closePath(); ctx.fill(); ctx.fillRect(x - 10, h.y - 15, 12, 15); }
        });
        s.playerBullets.forEach(shot => { ctx.fillStyle = dive ? '#8efff3' : '#8ef5ff'; ctx.fillRect(shot.x, shot.y - 3, 19, 6); ctx.fillStyle = '#fff'; ctx.fillRect(shot.x + 3, shot.y - 1, 12, 2); });
        s.enemyBullets.forEach(shot => { ctx.fillStyle = dive ? '#ff9b69' : '#ff5a6f'; ctx.beginPath(); ctx.arc(shot.x, shot.y, 7, 0, Math.PI * 2); ctx.fill(); ctx.fillStyle = '#ffe58a'; ctx.beginPath(); ctx.arc(shot.x, shot.y, 3, 0, Math.PI * 2); ctx.fill(); });
        if (dive) { ctx.fillStyle = '#1e7180'; ctx.fillRect(s.px - 24, s.py - 14, 44, 28); ctx.fillStyle = '#a7f2f0'; ctx.beginPath(); ctx.arc(s.px + 9, s.py, 8, 0, Math.PI * 2); ctx.fill(); ctx.fillStyle = '#e7fcff'; ctx.fillRect(s.px - 30, s.py - 3, 7, 6); ctx.fillStyle = '#155766'; ctx.fillRect(s.px - 13, s.py - 19, 22, 6); }
        else if (starship) { ctx.fillStyle = '#c9e6ff'; ctx.beginPath(); ctx.moveTo(s.px + 34, s.py); ctx.lineTo(s.px - 17, s.py - 18); ctx.lineTo(s.px - 9, s.py); ctx.lineTo(s.px - 17, s.py + 18); ctx.closePath(); ctx.fill(); ctx.fillStyle = '#6386f5'; ctx.beginPath(); ctx.moveTo(s.px - 4, s.py - 4); ctx.lineTo(s.px - 24, s.py - 23); ctx.lineTo(s.px - 16, s.py - 4); ctx.moveTo(s.px - 4, s.py + 4); ctx.lineTo(s.px - 24, s.py + 23); ctx.lineTo(s.px - 16, s.py + 4); ctx.fill(); ctx.fillStyle = '#62e9ff'; ctx.beginPath(); ctx.ellipse(s.px + 3, s.py, 7, 5, 0, 0, Math.PI * 2); ctx.fill(); ctx.fillStyle = '#ffad55'; ctx.fillRect(s.px - 27, s.py - 4, 10, 8); }
        else { ctx.fillStyle = '#e7edf7'; ctx.beginPath(); ctx.moveTo(s.px - 26, s.py); ctx.lineTo(s.px + 17, s.py - 7); ctx.lineTo(s.px + 30, s.py); ctx.lineTo(s.px + 8, s.py + 7); ctx.closePath(); ctx.fill(); ctx.fillStyle = '#e84c50'; ctx.beginPath(); ctx.moveTo(s.px - 4, s.py); ctx.lineTo(s.px - 18, s.py - 18); ctx.lineTo(s.px + 12, s.py - 5); ctx.fill(); ctx.beginPath(); ctx.moveTo(s.px - 4, s.py); ctx.lineTo(s.px - 18, s.py + 18); ctx.lineTo(s.px + 12, s.py + 5); ctx.fill(); ctx.fillStyle = '#54bde8'; ctx.fillRect(s.px + 4, s.py - 5, 9, 5); }
        s.particles.forEach(p => { ctx.globalAlpha = Math.max(0, p.life / p.maxLife); ctx.fillStyle = p.color; ctx.fillRect(p.x - 2, p.y - 2, 5, 5); }); ctx.globalAlpha = 1;
        const pct = this.clamp(s.distance / s.target, 0, 1); ctx.fillStyle = 'rgba(3,10,25,.7)'; ctx.fillRect(20, 18, 600, 8); ctx.fillStyle = dive ? '#67e0dc' : '#ffe27b'; ctx.fillRect(20, 18, 600 * pct, 8);
        this.text(`${(this.game.title || (dive ? 'MERGULHO' : starship ? 'SETOR' : 'VOO')).toUpperCase().slice(0, 24)}  ${s.stage}/${this.stageCount}`, 20, 50, 18, '#fff'); this.text(`${dive ? 'ACHADOS' : 'ALVOS'}` + ` ${dive ? s.collected : s.destroyed}`, 620, 50, 19, '#ffe28a', 'right');
        this.drawStoryBanner(s.messageTimer > 0 ? s.message : (s.storyTimer > 0 ? s.story : ''), s.messageTimer > 0 ? '#ffe9a8' : '#bde0fe');
    }

    initSport() {
        const stage = Math.max(1, this.e.level), stories = SNES_STORIES[this.game.id] || ['O campeonato comeca.'];
        this.s = { stage, sport: this.profile.sport, themeName: this.profile.themes[(stage - 1) % this.profile.themes.length], time: 0, playerX: 320, attempts: 0, score: 0, pointsPerStage: 5, feedback: 'PREPARE-SE PARA O DESAFIO', feedbackTimer: 3, story: stories[(stage - 1) % stories.length], storyTimer: 8, ballX: 320, ballY: 250, particles: [] };
    }

    updateSport(dt) {
        const s = this.s; s.time += dt; if (s.storyTimer > 0) s.storyTimer -= dt; if (s.feedbackTimer > 0) s.feedbackTimer -= dt;
        if (this.e.isPressed('ArrowLeft') || this.e.isPressed('KeyA')) s.playerX -= 300 * dt;
        if (this.e.isPressed('ArrowRight') || this.e.isPressed('KeyD')) s.playerX += 300 * dt;
        s.playerX = this.clamp(s.playerX, 45, 595);
        s.ballX = s.sport === 'volleyball' ? 320 + Math.sin(s.time * 2.5) * 230 : 320;
        s.ballY = s.sport === 'volleyball' ? 235 + Math.sin(s.time * 4.1) * 95 : 350;
        if (!(this.e.justPressed('Space') || this.e.justPressed('Enter') || this.e.justPressed('KeyV'))) return;
        let success = false;
        const precision = Math.min(24, (s.stage - 1) * 3);
        if (s.sport === 'basketball') success = Math.abs(s.playerX - (320 + Math.sin(s.time * 0.7 + s.stage) * 180)) < 100 - precision;
        else if (s.sport === 'soccer') success = Math.abs(s.playerX - (320 + Math.sin(s.time * 1.8 + s.stage) * 150)) > 105 + precision;
        else if (s.sport === 'volleyball') success = Math.abs(s.playerX - s.ballX) < 98 - precision && Math.abs(s.ballY - 235) < 105 - precision;
        else success = Math.abs(s.playerX - 320) < 110 - precision;
        s.attempts++; if (success) { s.score += s.sport === 'bowling' ? 2 + (s.attempts % 2) : 1; this.e.addScore(250); if (window.retroAudio) window.retroAudio.playCoin(); }
        s.feedback = success ? ['PONTO!','OTIMA JOGADA!','DESAFIO SUPERADO!'][s.attempts % 3] : 'TENTE OUTRA VEZ!'; s.feedbackTimer = 1.3;
        if (s.attempts >= s.pointsPerStage) {
            const required = s.sport === 'bowling' ? 7 : 3;
            if (s.score >= required) this.completeStage();
            else { s.attempts = 0; s.score = 0; s.feedback = `PRECISA DE ${required} PONTOS. TENTE NOVAMENTE!`; s.feedbackTimer = 2.2; }
        }
    }

    renderSport() {
        const s = this.s, ctx = this.ctx, type = s.sport;
        const theme = SNES_THEMES[s.themeName] || SNES_THEMES.sunset;
        const sky = ctx.createLinearGradient(0, 0, 0, 480); sky.addColorStop(0, theme.sky); sky.addColorStop(1, theme.sky2); ctx.fillStyle = sky; ctx.fillRect(0, 0, 640, 480);
        ctx.fillStyle = theme.far; ctx.fillRect(0, 132, 640, 118);
        ctx.fillStyle = theme.mid;
        for (let i = 0; i < 10; i++) ctx.fillRect(i * 70 - 6, 150 + (i % 3) * 18, 48, 88 - (i % 3) * 10);
        ctx.fillStyle = type === 'basketball' ? '#b96d3c' : type === 'soccer' ? '#25834e' : type === 'volleyball' ? '#e4c17b' : '#262d47'; ctx.fillRect(0, 250, 640, 230);
        ctx.fillStyle = theme.accent; ctx.globalAlpha = 0.22; ctx.fillRect(0, 245, 640, 4); ctx.globalAlpha = 1;
        ctx.fillStyle = 'rgba(255,255,255,.18)'; ctx.fillRect(0, 345, 640, 4); ctx.strokeStyle = 'rgba(255,255,255,.55)'; ctx.lineWidth = 3;
        if (type === 'basketball') { ctx.strokeRect(465, 250, 125, 130); ctx.fillStyle = '#f4f0e6'; ctx.fillRect(548, 220, 7, 75); ctx.strokeStyle = '#ffdc77'; ctx.beginPath(); ctx.arc(525, 303, 23, 0, Math.PI); ctx.stroke(); ctx.fillStyle = '#f0a238'; ctx.beginPath(); ctx.arc(320 + Math.sin(s.time * .7 + s.stage) * 180, 340, 11, 0, Math.PI * 2); ctx.fill(); }
        else if (type === 'soccer') { ctx.strokeRect(250, 118, 140, 35); ctx.fillStyle = '#eee'; ctx.fillRect(250, 150, 6, 85); ctx.fillRect(384, 150, 6, 85); const kx = 320 + Math.sin(s.time * 1.8 + s.stage) * 150; ctx.fillStyle = '#fa6678'; ctx.fillRect(kx - 16, 150, 32, 46); ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(320, 338, 10, 0, Math.PI * 2); ctx.fill(); }
        else if (type === 'volleyball') { ctx.fillStyle = '#fff'; ctx.fillRect(318, 185, 5, 178); ctx.fillRect(292, 184, 58, 4); ctx.fillStyle = '#f4d541'; ctx.beginPath(); ctx.arc(s.ballX, s.ballY, 13, 0, Math.PI * 2); ctx.fill(); }
        else { ctx.fillStyle = '#cfaa78'; ctx.beginPath(); ctx.moveTo(250, 480); ctx.lineTo(390, 480); ctx.lineTo(350, 180); ctx.lineTo(290, 180); ctx.closePath(); ctx.fill(); for (let i = 0; i < 5; i++) { ctx.fillStyle = '#f5f0df'; ctx.beginPath(); ctx.arc(320 + (i - 2) * 17, 180 + Math.abs(i - 2) * 9, 10, 0, Math.PI * 2); ctx.fill(); } }
        ctx.fillStyle = '#253959'; ctx.fillRect(s.playerX - 17, 360, 34, 54); ctx.fillStyle = '#ffd166'; ctx.beginPath(); ctx.arc(s.playerX, 345, 12, 0, Math.PI * 2); ctx.fill();
        this.text(`${(this.game.title || type).toUpperCase().slice(0, 26)}  ETAPA ${s.stage}/${this.stageCount}`, 320, 48, 19, '#fff', 'center'); this.text(`PONTOS ${s.score}   TENTATIVAS ${Math.max(0, s.pointsPerStage - s.attempts)}`, 320, 82, 17, '#fff', 'center');
        this.drawStoryBanner(s.feedbackTimer > 0 ? s.feedback : (s.storyTimer > 0 ? s.story : ''), s.feedbackTimer > 0 ? '#ffe9a8' : '#bde0fe');
    }

    init3D() {
        const stage = Math.max(1, this.e.level);
        const themeName = this.profile.themes[(stage - 1) % this.profile.themes.length] || 'crystal';
        const rand = this.rngFrom(this.hashSeed(`${this.game.id}:3d:${stage}`));
        const target = 1750 + stage * 180;
        const obstacles = [];
        for (let z = 310; z < target - 120; z += 205 + rand() * 125) {
            const type = this.profile.slide ? (rand() < 0.38 ? 'beam' : rand() < 0.52 ? 'rock' : 'gate') : (rand() < 0.55 ? 'rock' : 'gate');
            obstacles.push({ z, lane: [-0.68, 0, 0.68][Math.floor(rand() * 3)], type, alive: true });
        }
        const gems = [];
        for (let z = 190; z < target - 60; z += 95 + rand() * 55) {
            gems.push({ z, lane: [-0.72, -0.36, 0, 0.36, 0.72][Math.floor(rand() * 5)], got: false });
        }
        const stories = SNES_STORIES[this.game.id] || ['O portal de cristal espera.'];
        this.s = {
            themeName,
            stage,
            target,
            distance: 0,
            speed: 155,
            lane: 0,
            jumpY: 0,
            jumpV: 0,
            jumping: false,
            obstacles,
            gems,
            crystals: 0,
            boost: 0,
            boosting: 0,
            sliding: false,
            time: 0,
            shake: 0,
            particles: [],
            story: stories[(stage - 1) % stories.length],
            storyTimer: 8,
            message: this.profile.slide ? 'CIMA/A PULA AS ROCHAS  |  BAIXO DESLIZA SOB TRONCOS  |  LB/RB/B TURBO' : 'COLETE GEMAS E ATIVE O TURBO DE CRISTAL COM V',
            messageTimer: 4.5
        };
    }

    update3D(dt) {
        const s = this.s;
        s.time += dt;
        s.shake = Math.max(0, s.shake - dt * 3);
        if (s.storyTimer > 0) s.storyTimer = Math.max(0, s.storyTimer - dt);
        if (s.messageTimer > 0) s.messageTimer = Math.max(0, s.messageTimer - dt);
        s.boosting = Math.max(0, s.boosting - dt);
        const left = this.e.isPressed('ArrowLeft') || this.e.isPressed('KeyA');
        const right = this.e.isPressed('ArrowRight') || this.e.isPressed('KeyD');
        const down = this.e.isPressed('ArrowDown') || this.e.isPressed('KeyS');
        s.sliding = !!(this.profile.slide && down && s.jumpY < 20);
        const braking = down && !this.profile.slide;
        if (left) s.lane = Math.max(-0.82, s.lane - 2.05 * dt);
        if (right) s.lane = Math.min(0.82, s.lane + 2.05 * dt);
        if ((this.e.justPressed('KeyV') || this.e.justPressed('KeyB')) && s.boost >= 100 && s.boosting <= 0) {
            s.boost = 0;
            s.boosting = 2.4;
            s.message = 'TURBO DE CRISTAL ATIVADO!';
            s.messageTimer = 2;
            this.addParticles(320, 410, '#75e7ff', 18, 170);
            if (window.retroAudio) window.retroAudio.playPowerup();
        }
        const boostSpeed = s.boosting > 0 ? 92 : 0;
        const targetSpeed = braking ? 92 : 170 + s.stage * 10 + boostSpeed;
        s.speed += (targetSpeed - s.speed) * Math.min(1, dt * 1.8);
        const jumpPressed = this.e.justPressed('Space') || this.e.justPressed('ArrowUp') || this.e.justPressed('KeyW');
        if (jumpPressed && !s.jumping) {
            s.jumping = true;
            s.jumpV = 265;
            if (window.retroAudio) window.retroAudio.playJump();
        }
        if (s.jumping) {
            s.jumpV -= 720 * dt;
            s.jumpY += s.jumpV * dt;
            if (s.jumpY <= 0) {
                s.jumpY = 0;
                s.jumpV = 0;
                s.jumping = false;
            }
        }
        s.distance += s.speed * dt;

        for (const gem of s.gems) {
            if (gem.got) continue;
            const remaining = gem.z - s.distance;
            if (Math.abs(remaining) < 34 && Math.abs(s.lane - gem.lane) < 0.34) {
                gem.got = true;
                s.crystals++;
                s.boost = Math.min(100, s.boost + 22);
                this.e.addScore(125);
                this.addParticles(320 + gem.lane * 230, 410, '#ff6ee7', 7, 90);
                if (window.retroAudio) window.retroAudio.playCoin();
            }
        }

        for (const obstacle of s.obstacles) {
            if (!obstacle.alive) continue;
            const remaining = obstacle.z - s.distance;
            const collides = obstacle.type === 'beam' ? (!s.sliding && s.jumpY < 52) : s.jumpY < 28;
            if (Math.abs(remaining) < 28 && Math.abs(s.lane - obstacle.lane) < 0.32 && collides) {
                obstacle.alive = false;
                if (s.boosting > 0) {
                    this.e.addScore(260);
                    this.addParticles(320 + obstacle.lane * 230, 405, '#75e7ff', 16, 180);
                    if (window.retroAudio) window.retroAudio.playExplosion();
                    continue;
                }
                s.shake = 0.7;
                this.addParticles(320 + obstacle.lane * 230, 405, '#ff557f', 15, 160);
                this.hitPlayer3D();
                return;
            }
        }

        for (let i = s.particles.length - 1; i >= 0; i--) {
            const particle = s.particles[i];
            particle.life -= dt;
            particle.x += particle.vx * dt;
            particle.y += particle.vy * dt;
            particle.vy += 210 * dt;
            if (particle.life <= 0) s.particles.splice(i, 1);
        }

        if (s.distance >= s.target) this.completeStage3D();
    }

    hitPlayer3D() {
        if (this.cleared || this.e.gameOver) return;
        const lostLife = this.e.loseLife();
        if (lostLife && !this.e.gameOver) this.init3D();
    }

    completeStage3D() {
        if (this.cleared) return;
        this.cleared = true;
        this.e.addScore(1400 + this.s.stage * 220 + this.s.crystals * 95);
        if (window.retroAudio) window.retroAudio.playPowerup();
        if (this.s.stage >= this.stageCount) {
            this.e.triggerVictory();
            return;
        }
        this.e.advanceLevel();
        this.init3D();
    }

    project3D(lane, z) {
        const scale = 1 / (1 + Math.max(0, z) / 270);
        return { x: 320 + lane * 320 * scale, y: 196 + 284 * scale, scale };
    }

    render3D() {
        const s = this.s;
        const ctx = this.ctx;
        const theme = SNES_THEMES[s.themeName] || SNES_THEMES.crystal;
        const shakeX = s.shake > 0 ? (Math.random() - 0.5) * s.shake * 26 : 0;
        const shakeY = s.shake > 0 ? (Math.random() - 0.5) * s.shake * 20 : 0;
        ctx.save();
        ctx.translate(shakeX, shakeY);
        const sky = ctx.createLinearGradient(0, 0, 0, 480);
        sky.addColorStop(0, theme.sky);
        sky.addColorStop(0.7, theme.sky2);
        sky.addColorStop(1, theme.haze);
        ctx.fillStyle = sky;
        ctx.fillRect(0, 0, 640, 480);

        ctx.fillStyle = theme.far;
        ctx.beginPath();
        ctx.moveTo(0, 205);
        for (let i = 0; i <= 6; i++) ctx.lineTo(i * 128, 145 + Math.sin(i * 1.9 + s.stage) * 42);
        ctx.lineTo(640, 205);
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = theme.mid;
        ctx.beginPath();
        ctx.moveTo(0, 215);
        for (let i = 0; i <= 8; i++) ctx.lineTo(i * 92, 177 + Math.cos(i * 1.4) * 28);
        ctx.lineTo(640, 215);
        ctx.closePath();
        ctx.fill();

        for (let i = 0; i < 34; i++) {
            const x = (i * 83 + s.distance * 0.08) % 660 - 10;
            const y = 28 + (i * 47) % 160;
            ctx.fillStyle = i % 3 === 0 ? '#ff6ee7' : 'rgba(160,240,255,0.8)';
            ctx.fillRect(640 - x, y, i % 5 === 0 ? 3 : 1, i % 5 === 0 ? 3 : 1);
        }

        ctx.fillStyle = theme.ground2;
        ctx.beginPath();
        ctx.moveTo(0, 480);
        ctx.lineTo(224, 480);
        ctx.lineTo(306, 196);
        ctx.lineTo(334, 196);
        ctx.lineTo(416, 480);
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = '#11192f';
        ctx.beginPath();
        ctx.moveTo(0, 480);
        ctx.lineTo(258, 480);
        ctx.lineTo(313, 196);
        ctx.lineTo(327, 196);
        ctx.lineTo(382, 480);
        ctx.closePath();
        ctx.fill();
        ctx.strokeStyle = theme.top;
        ctx.lineWidth = 4;
        ctx.beginPath();
        ctx.moveTo(249, 480);
        ctx.lineTo(311, 196);
        ctx.moveTo(391, 480);
        ctx.lineTo(329, 196);
        ctx.stroke();

        for (let i = 0; i < 15; i++) {
            const z = ((i * 74 - s.distance * 0.82) % 1110 + 1110) % 1110 + 12;
            const projected = this.project3D(0, z);
            const dashLength = 14 + projected.scale * 24;
            ctx.fillStyle = i % 2 === 0 ? '#f8f5d6' : '#ffd166';
            ctx.fillRect(projected.x - 12 * projected.scale, projected.y - projected.scale * 4, 24 * projected.scale, dashLength);
        }

        s.gems.forEach(gem => {
            if (gem.got) return;
            const remaining = gem.z - s.distance;
            if (remaining < 5 || remaining > 760) return;
            const projected = this.project3D(gem.lane, remaining);
            const size = 12 * projected.scale;
            ctx.save();
            ctx.translate(projected.x, projected.y - 18 * projected.scale);
            ctx.rotate(s.time * 3);
            ctx.fillStyle = '#ff6ee7';
            ctx.beginPath();
            ctx.moveTo(0, -size);
            ctx.lineTo(size * 0.7, 0);
            ctx.lineTo(0, size);
            ctx.lineTo(-size * 0.7, 0);
            ctx.closePath();
            ctx.fill();
            ctx.fillStyle = '#ffffff';
            ctx.fillRect(-size * 0.12, -size * 0.55, size * 0.24, size * 1.1);
            ctx.restore();
        });

        s.obstacles.forEach(obstacle => {
            if (!obstacle.alive) return;
            const remaining = obstacle.z - s.distance;
            if (remaining < 5 || remaining > 760) return;
            const projected = this.project3D(obstacle.lane, remaining);
            const size = 43 * projected.scale;
            if (obstacle.type === 'rock') {
                ctx.fillStyle = theme.enemy;
                ctx.beginPath();
                ctx.moveTo(projected.x - size * 0.55, projected.y);
                ctx.lineTo(projected.x - size * 0.3, projected.y - size);
                ctx.lineTo(projected.x + size * 0.2, projected.y - size * 1.25);
                ctx.lineTo(projected.x + size * 0.6, projected.y - size * 0.5);
                ctx.lineTo(projected.x + size * 0.5, projected.y);
                ctx.closePath();
                ctx.fill();
                ctx.fillStyle = 'rgba(255,255,255,0.25)';
                ctx.fillRect(projected.x - size * 0.26, projected.y - size * 0.82, size * 0.32, size * 0.1);
            } else if (obstacle.type === 'beam') {
                ctx.fillStyle = '#7c5432'; ctx.fillRect(projected.x - size * .75, projected.y - size * .48, size * 1.5, size * .18);
                ctx.fillStyle = '#d7b16b'; ctx.fillRect(projected.x - size * .68, projected.y - size * .5, size * 1.36, size * .06);
                ctx.fillStyle = '#294d32'; ctx.fillRect(projected.x - size * .8, projected.y - size * .72, size * .18, size * .42); ctx.fillRect(projected.x + size * .62, projected.y - size * .72, size * .18, size * .42);
            } else {
                ctx.fillStyle = '#f1f1ff';
                ctx.fillRect(projected.x - size * 0.62, projected.y - size * 1.15, size * 1.24, size * 0.2);
                ctx.fillRect(projected.x - size * 0.62, projected.y - size * 0.75, size * 1.24, size * 0.2);
                ctx.fillStyle = '#ff557f';
                ctx.fillRect(projected.x - size * 0.12, projected.y - size * 1.15, size * 0.24, size * 1.15);
            }
        });

        const portalRemaining = s.target - s.distance;
        if (portalRemaining < 820) {
            const projected = this.project3D(0, portalRemaining);
            const size = 65 * projected.scale;
            ctx.strokeStyle = '#75e7ff';
            ctx.lineWidth = Math.max(2, 7 * projected.scale);
            ctx.beginPath();
            ctx.ellipse(projected.x, projected.y - size, size * 0.62, size, 0, 0, Math.PI * 2);
            ctx.stroke();
            ctx.fillStyle = 'rgba(117,231,255,0.25)';
            ctx.beginPath();
            ctx.ellipse(projected.x, projected.y - size, size * 0.52, size * 0.9, 0, 0, Math.PI * 2);
            ctx.fill();
        }

        const playerX = 320 + s.lane * 175;
        const playerY = 412 - s.jumpY;
        ctx.save();
        ctx.translate(playerX, playerY);
        if (s.sliding) ctx.scale(1, .52);
        ctx.fillStyle = 'rgba(0,0,0,0.3)';
        ctx.beginPath();
        ctx.ellipse(0, 31, 25 - s.jumpY * 0.08, 7, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#e8fbff';
        ctx.fillRect(-11, -20, 22, 39);
        ctx.fillStyle = '#00d9ff';
        ctx.fillRect(-13, -24, 26, 10);
        ctx.fillStyle = '#ff6ee7';
        ctx.fillRect(-4, -9, 8, 17);
        ctx.fillStyle = '#f1c27d';
        ctx.beginPath();
        ctx.arc(0, -31, 10, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#1c2541';
        ctx.fillRect(3, -33, 3, 3);
        ctx.fillStyle = '#00d9ff';
        ctx.fillRect(-12, 18, 8, 12);
        ctx.fillRect(4, 18, 8, 12);
        ctx.restore();

        s.particles.forEach(particle => {
            ctx.globalAlpha = Math.max(0, particle.life / particle.maxLife);
            ctx.fillStyle = particle.color;
            ctx.fillRect(particle.x - 2, particle.y - 2, 5, 5);
        });
        ctx.globalAlpha = 1;
        ctx.restore();

        this.text(`${(this.game.title || (this.profile.slide ? 'VALE' : 'CRISTAL')).toUpperCase().slice(0, 24)} ${s.stage}/${this.stageCount}`, 18, 27, 17, '#ffffff');
        this.text(`GEMAS ${s.crystals}`, 622, 27, 21, '#ff6ee7', 'right');
        this.text(`${Math.round(s.speed)} KM/H${s.boosting > 0 ? '  TURBO!' : ''}`, 320, 27, 19, s.boosting > 0 ? '#75e7ff' : '#bde0fe', 'center');
        const progress = this.clamp(s.distance / s.target, 0, 1);
        ctx.fillStyle = 'rgba(6,12,35,0.72)';
        ctx.fillRect(20, 45, 600, 8);
        ctx.fillStyle = '#75e7ff';
        ctx.fillRect(20, 45, 600 * progress, 8);
        ctx.fillStyle = 'rgba(6,12,35,0.72)';
        ctx.fillRect(20, 59, 240, 7);
        ctx.fillStyle = '#ff6ee7';
        ctx.fillRect(20, 59, 240 * (s.boost / 100), 7);
        this.text(s.boosting > 0 ? 'TURBO ATIVO' : `TURBO ${s.boost}%  [V]`, 270, 67, 14, '#ff9ae8');
        this.text('PORTAL', 620, 72, 15, '#bde0fe', 'right');
        const banner = s.messageTimer > 0 ? s.message : (s.storyTimer > 0 ? s.story : '');
        this.drawStoryBanner(banner, s.messageTimer > 0 ? '#ffe9a8' : '#bde0fe');
    }
}

window.RetroSnesGames = RetroSnesGames;
