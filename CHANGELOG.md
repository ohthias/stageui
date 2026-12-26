# Changelog

Antes da 1.0, uma mudança que quebra sobe o número do meio.

## 0.12.0

### Texturas
- Novo `<html data-texture="balanced">`: uma camada de textura por vez. Seções coloridas continuam com papel
  e grão; cards, botões, campos e áreas de leitura ficam lisos. A prop `texture`, quando passada em `Section`
  ou `Card`, continua valendo.
- Novo `data-texture="on"`, que devolve a textura normal a um bloco.
- Sem `data-texture`, nada muda.

## 0.11.0

### Texturas
- Novo **papel amassado**: `texture="crumpled"` ou a classe `stage-crumpled` (imagem de 45 KB, baixada só
  onde é usada).
- Papel e grão refeitos: relevo com luz de lado e ladrilhos que fecham sem emenda.
- Saiu o `mix-blend-mode`. Cada textura traz sombra e luz com transparência própria e funciona igual em fundo
  claro, escuro, colorido ou translúcido. `--stage-noise-blend` e `--stage-paper-blend` deixaram de existir.

### Bordas de seção
- As 15 foram redesenhadas com as mesmas regras de módulo, altura, tira de base e raio.
- As repetidas usam um número inteiro de módulos: começam e terminam iguais em qualquer largura. As
  irregulares (rasgo, pincelada, tinta) não esticam mais em tela larga.
- A borda usa a mesma textura da seção, recortada por máscara: a emenda some.
- `torn` mostra a fibra clara do papel; `wave`, `cloud`, `curve` e `slant` têm uma segunda camada
  (`echo={false}` desliga). Nova variante `bowl`.
- `<Section tone="muted">` e a borda dela agora têm a mesma cor (antes havia um degrau).

### Capas
- 12 desenhos novos: dunas, montanhas, arcos, Bauhaus, granilite, folhagem, recortes, fluxo, nascer do sol,
  azulejos, flores e trama. Cada cor tem uma paleta fechada (`COVER_PALETTES`).
- **Mudança que quebra:** os nomes em `CoverPattern` mudaram. `resolveCoverPattern()` converte um valor
  antigo guardado no banco, e `CoverArt` já faz isso sozinho.
- O véu sob o título usa a cor escura da própria capa. `Cover` ganhou `texture` (padrão: papel).

## 0.10.0

Primeira versão como pacote. Antes a Stage UI era a pasta `components/stage` do RoboStage, copiada à mão
para o ShowLive.

- Componentes em `@robostage/stageui` e em `@robostage/stageui/<pasta>/<arquivo>`; CSS em
  `@robostage/stageui/styles.css`.
- `NavigationProgress` ganhou `ignorePattern`. Antes ignorava `/scouting` por conta própria.
- Os keyframes da `NavigationProgress` vêm no `styles.css`.
- Saíram da biblioteca, por dependerem do app: `LeagueLogo`, `CompetitionLogo` e `MobileNotUse`.
- `layout/Logo` (export default) saiu: use `Logo`.
- `scripts/migrate-imports.mjs` troca os imports de uma cópia local pelos do pacote.

### Para quem vem da cópia do ShowLive (v0.8.2)

- As bordas de `<Section edgeTop edgeBottom>` agora se sobrepõem à seção vizinha. Se a `<Section>` tiver
  `overflow-hidden` no `className`, a borda some: passe para o `innerClassName`.
