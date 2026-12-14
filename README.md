# War of the Ring — Solo Companion (2nd Edition)

Um companion web app responsivo (PWA-ready) com identidade visual da Terra-média e ícones SVG exclusivos de *O Senhor dos Anéis* para auxiliar partidas solo de **War of the Ring (2ª Edição)** na mesa física.

## Funcionalidades

- **Queller Bot v3.2 Guiado (10 fluxogramas completos):**
  - Estratégias **Corruption** e **Military** com rolagem inicial (1d6) e alerta automático de troca de estratégia nas Fases 1 e 2.
  - Fluxos passo a passo para Fases 1–4, Fase 5 (com alerta de uso de Anel Élfico nas condições em negrito), Character, Army, Muster, Event, Battle e suporte opcional a **Warriors of Middle-Earth (WoME)**.
  - Análise contextual automática baseada no estado real da partida (Corrupção, VP, Progresso, Minions, Mão da Sombra, Will of the West).
- **Dados de Ação & Caçada pelo Anel (Dice & Hunt):**
  - Bandeja interativa de Action Dice para Povos Livres (4–6 dados azuis) e Sombra (7–10 dados vermelhos) com ícones SVG temáticos fiéis às faces oficiais.
  - Conversão com os **Três Anéis Élficos (Vilya, Narya, Nenya)** seguindo as regras oficiais.
  - **Hunt Box** + simulador de **Hunt Roll** (teto 5 dados, +1 por dado FP, até 3 re-rolagens por Stronghold/Army/Nazgûl).
  - **Saco Digital de Hunt Tiles (24 tiles oficiais):** 16 Standard (bege) + 8 Special (4 azuis dos Povos Livres e 4 vermelhas da Sombra), com transição automática para Mordor e probabilidades ao vivo.
- **Sociedade, Corrupção & Companheiros:**
  - Trilhas de Progresso (0–12, Hidden/Revealed, Declarar/Curar), Mordor Track (0–5 Fendas da Perdição) e Corrupção (0–12).
  - Gestão dos 7 Companheiros + promoção de **Gandalf, o Branco** e **Aragorn – Herdeiro de Isildur** + entrada automática de **Gollum** + sorteador de baixa aleatória da Caçada.
- **Guerra, Política & Crônica:**
  - Trilha Política completa das 8 Nações (5 Povos Livres + 3 Sombra) com controle Ativa/Passiva e travas de entrada em *At War*.
  - Pontos de Vitória (detecção automática de todas as 4 condições de vitória), Minions da Sombra (ativação automática das Nações FP ao recrutar o Rei-Bruxo) e Crônica do jogo.
- **Calculadora Queller v3.2 (Army Value / Mobile / Aggressive / Threat) + Rolador de Combate:**
  - Implementa exatamente a fórmula do Glossário do Queller v3.2 (incluindo multiplicador ×1.5 em Stronghold apenas nas 5 unidades mais fortes, exclusão de Saruman para Mobile e ×0.5 para Sortie), com presets do Cheat Sheet inicial.
- **Baralho Solo da Sombra (Variante de Cartas):**
  - Alternativa rápida ao Queller Bot com baralhos embaralhados por face de dado, injeção dinâmica de cartas de Anéis Élficos e remoção automática de cartas Diplomáticas.
- **Códice & Referência Rápida (Bilíngue PT-BR / EN):**
  - Checklist interativo de Setup, Queller Cheat Sheet, Glossário e Regras Gerais pesquisáveis, Tabelas de Batalha/Cerco/Assentamentos e FAQ oficial da 2ª Edição.
- **Persistência & Utilidades:** Auto-save em `localStorage`, pilha de Undo (30 passos) e Export/Import de save em JSON.

## Como executar localmente

```bash
npm install
npm run dev
```

O app roda em `http://localhost:5173/war-of-the-ring/` (respeitando o base path do GitHub Pages).

## PWA, Suporte Offline & GitHub Pages

O projeto usa `vite-plugin-pwa` com estratégia `autoUpdate` e `base: '/war-of-the-ring/'` para funcionar em modo **standalone** (tela cheia) e **offline** em Android, iOS e Desktop quando publicado em `https://<usuario>.github.io/war-of-the-ring/`.

Para testar o Service Worker e a instalação PWA localmente (build de produção):

```bash
npm run build
npm run preview
```

Em seguida abra `http://localhost:4173/war-of-the-ring/` no Chrome/Edge e verifique **DevTools → Application → Manifest / Service Workers** (e o ícone de instalar na barra de endereços).

### Substituindo ícones (opcional)
Os ícones PNG gerados com a arte do Um Anel + Olho de Sauron ficam em `public/icons/`:
- `public/icons/pwa-192x192.png` (192×192, `any`)
- `public/icons/pwa-512x512.png` (512×512, `any`)
- `public/icons/pwa-maskable-192x192.png` (192×192, `maskable`)
- `public/icons/pwa-maskable-512x512.png` (512×512, `maskable`)
- `public/icons/apple-touch-icon-180x180.png` (180×180, iOS)

## Validação e Testes

```bash
npm run lint
npm run typecheck
npm test
npm run build
```

## Créditos & Aviso Legal

- **Queller Bot v3.2** por Quitch, licenciado sob [Creative Commons Attribution-NonCommercial 4.0 International (CC BY-NC 4.0)](https://creativecommons.org/licenses/by-nc/4.0/).
- **War of the Ring™** é marca registrada da Ares Games / Sophisticated Games. Este projeto é um auxiliar *fan-made* sem fins comerciais e não contém PDFs oficiais ou artes com direitos autorais do jogo.
