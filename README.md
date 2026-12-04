# TURNO ZERO — Protótipo jogável de terror

Protótipo solo/offline para navegador, PC e Android. Abra `index.html` em um navegador moderno.

## Controles
- PC: WASD para mover, mouse para olhar, Shift para correr, E para interagir, F para lanterna, Esc para pausar.
- Celular: joystick à esquerda; arraste a área de jogo para olhar; botões de correr, usar e lanterna.

## Objetivo
Recupere três evidências, encontre o cartão de acesso, restaure o gerador e escape do Hospital Santa Augusta.

## Sistemas implementados
- Renderização pseudo-3D por raycasting, sem bibliotecas externas.
- Movimento, colisão, corrida, lanterna e bateria.
- Três arquétipos de ameaça: Caçador, Imitador e Aparição.
- IA com estados de patrulha, investigação, perseguição e busca.
- Objetivos, interações, HUD, áudio procedural, pausa, vitória/derrota.
- Controles touch, configurações e qualidade visual persistida.

## Limitações conhecidas
- Offline e single-player: não há multiplayer online, servidor ou matchmaking.
- Visual 2.5D procedural, sem modelos 3D finais ou animações.
- O modo Sobrevivência ainda reutiliza o loop de missão; modo infinito completo pendente.
- Desempenho depende do navegador e do aparelho; não há garantia universal de 60 FPS.
- Testes em dispositivos Android físicos ainda precisam ser executados.

## Próximas etapas
Validar ciclo principal, expandir mapas e objetivos, criar progressão e inventário, implementar companheiros IA, depois rede real e conteúdo artístico final.
