# TURNO ZERO — Relatório de QA do protótipo

Data: 04/12/2026

## Escopo desta rodada
Revisão do código após a adição de pathfinding, esconderijos, fôlego, percepção direcional e oclusão de sprites.

## Resultados automatizados
- Sintaxe JavaScript: aprovada com `node --check`.
- IDs do DOM: 47 IDs, sem duplicatas.
- Mapa: 16 × 16 células.
- Posições de missão e monstros: células caminháveis e conectadas.
- Pathfinding: rotas testadas do setor inicial para nove destinos; passos adjacentes e sem atravessar paredes.
- Sistemas centrais: stamina, armários, ocultação, pathfinding e oclusão de sprites presentes no código.

## Melhorias e correções desta rodada
1. Adicionado pathfinding em grade para Caçador e Imitador investigarem/perseguirem sem tentar atravessar paredes.
2. Adicionada percepção direcional com linha de visão para tornar a detecção menos injusta.
3. Adicionados dois armários funcionais; esconder-se interrompe a detecção e a movimentação.
4. Adicionada barra de fôlego; correr consome stamina e ela se recupera em repouso.
5. A Aparição agora recua quando a lanterna a ilumina, em vez de aplicar dano direto por estar iluminada.
6. Sprites de objetivos e monstros agora são ocultados por paredes usando o buffer de profundidade do raycaster.
7. Modo Sobrevivência separado da missão: rodada de 2 minutos, cronômetro regressivo e monstro progressivamente mais rápido.

## Limitações e riscos em aberto
- Não foi possível confirmar execução completa em navegador real nesta rodada.
- Não há teste em Android físico, medição de FPS, temperatura ou consumo de bateria.
- O protótipo segue offline e single-player; multiplayer, matchmaking, servidores e reconexão não existem.
- O renderizador é pseudo-3D 2.5D procedural, sem modelos 3D e animações finais.
- Sobrevivência já tem uma rodada temporizada de 2 minutos; ondas, pontuação e escalonamento infinito ainda não existem.
- Pathfinding é em grade 4-direções e pode parecer menos natural que navegação 3D com NavMesh.
- A validação automatizada não substitui testes de gameplay com mouse/toque.

## Conclusão
Os testes estáticos e as rotas de navegação verificadas passaram. A versão ainda é um protótipo técnico; não declarar release final até concluir testes manuais em PC e Android, validar o fluxo completo da missão e medir desempenho em aparelhos-alvo.