# TURNO ZERO — Protótipo jogável de terror

Protótipo solo/offline para navegador, PC e Android. Abra `index.html` em um navegador moderno.

## Controles
- PC: WASD para mover, mouse para olhar, Shift para correr, E para interagir, F para lanterna, Esc para pausar.
- Celular: joystick à esquerda; arraste a área de jogo para olhar; botões de correr, usar e lanterna.

## Objetivo
Recupere três evidências, encontre o cartão de acesso, restaure o gerador e escape do Hospital Santa Augusta.

## Sistemas implementados
- Renderização pseudo-3D por raycasting, sem bibliotecas externas.
- Movimento, colisão, corrida com fôlego/stamina, lanterna e bateria.
- Três arquétipos de ameaça: Caçador, Imitador e Aparição, com reações distintas.
- IA com percepção direcional, investigação, perseguição, busca e pathfinding em grade para contornar paredes.
- Armários para esconder-se; correr gera mais ruído e consome fôlego.
- Objetivos, interações, HUD, áudio procedural, pausa, vitória/derrota.
- Oclusão de sprites por paredes, controles touch, configurações e qualidade visual persistida.

## Limitações conhecidas
- Offline e single-player: não há multiplayer online, servidor ou matchmaking.
- Visual 2.5D procedural, sem modelos 3D finais ou animações.
- Modo Sobrevivência tem rodada de 2 minutos, pressão crescente e esconderijos; modo infinito completo com ondas e pontuação ainda pendente.
- Desempenho depende do navegador e do aparelho; não há garantia universal de 60 FPS.
- Testes em dispositivos Android físicos ainda precisam ser executados.

## Testes
Execute `node tests/smoke-check.js` para validar sintaxe JavaScript, IDs únicos, dimensões do mapa, rotas de pathfinding e presença dos sistemas centrais.

## Próximas etapas
Validar gameplay em Android e PC reais, expandir mapas/objetivos, criar progressão e inventário, implementar companheiros IA, depois rede real e conteúdo artístico final.