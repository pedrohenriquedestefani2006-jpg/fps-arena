# TURNO ZERO — Relatório de QA do protótipo

Data da verificação: 04/12/2026

## Escopo verificado
- Sintaxe JavaScript com `node --check`.
- Estrutura estática do HTML.
- IDs do DOM duplicados.
- Dimensões do mapa.
- Células de spawn, evidências, cartão, gerador, saída e monstro.
- Conectividade do mapa por busca em largura (BFS).
- Revisão de lógica do loop de pausa.

## Resultados

| Teste | Resultado | Observação |
|---|---|---|
| Sintaxe JavaScript | APROVADO | `node --check` sem erros |
| IDs do DOM | APROVADO | 45 IDs, todos únicos |
| Dimensões do mapa | APROVADO | 16 linhas de 16 células |
| Células de missão | APROVADO | Todos os pontos em células caminháveis |
| Conectividade BFS | APROVADO | 158 células alcançáveis; todos os objetivos alcançáveis |
| Pausa/retomada | CORRIGIDO | Loop agora para quando pausado, evitando múltiplos requestAnimationFrame |
| Inicialização em Chromium headless | NÃO CONCLUÍDO | Processo do navegador ficou preso no ambiente de execução e expirou; não classificar como aprovado |
| Android físico | NÃO EXECUTADO | Exige aparelho físico e teste manual |
| Multiplayer | NÃO IMPLEMENTADO | Protótipo é offline e single-player |

## Correções realizadas
1. Corrigida uma linha do mapa que tinha 17 células enquanto as demais tinham 16.
2. Movida a terceira evidência para uma célula caminhável.
3. Movido o gerador para uma célula caminhável.
4. Corrigido o estado de pausa para interromper o loop de jogo e evitar loops duplicados ao retomar.

## Limitações e riscos ainda abertos
- O renderizador é pseudo-3D por raycasting, não uma implementação 3D física.
- Os três monstros são arquétipos iniciais e usam arte procedural.
- O modo Sobrevivência ainda não possui progressão infinita própria.
- Não há multiplayer online, servidor, matchmaking ou reconexão.
- Não foi possível confirmar FPS, consumo térmico ou bateria em Android físico.
- O teste de execução em navegador headless não foi concluído neste ambiente.

## Conclusão
Os testes estáticos executados passaram após as correções. Isso não equivale a uma validação completa de todos os sistemas em dispositivos reais. Antes de chamar a versão de release, executar testes manuais de gameplay no Android e PC, validar o fluxo completo de missão e corrigir qualquer falha observada.
