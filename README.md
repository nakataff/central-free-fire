# Central Free Fire — Next.js 14

Projeto migrado do HTML original para Next.js 14 com App Router.

## 🚀 Como rodar

### 1. Instalar dependências

```bash
npm install
```

### 2. Iniciar em desenvolvimento

```bash
npm run dev
```

Acesse: [http://localhost:3000](http://localhost:3000)

### 3. Build para produção

```bash
npm run build
npm start
```

---

## 📁 Estrutura do Projeto

```
central-free-fire/
├── app/
│   ├── layout.tsx          # Layout raiz (metadados, providers)
│   └── page.tsx            # Entry point → MainApp
│
├── components/
│   ├── MainApp.tsx         # Shell SPA com roteamento de páginas
│   ├── layout/
│   │   ├── Navbar.tsx      # Navbar desktop + mobile
│   │   └── Sidebar.tsx     # Menu lateral
│   ├── pages/
│   │   ├── HomePage.tsx
│   │   ├── TeamsPage.tsx
│   │   ├── PlayersPage.tsx
│   │   ├── TeamsListPage.tsx
│   │   ├── SchedulePage.tsx
│   │   ├── HistoryPage.tsx
│   │   ├── MapsPage.tsx
│   │   ├── ComparePage.tsx
│   │   ├── SelectionPage.tsx
│   │   ├── RecordsPage.tsx
│   │   ├── OutrosTorneiosPage.tsx
│   │   ├── OutrasEquipesPage.tsx
│   │   ├── TeamProfilePage.tsx
│   │   └── PlayerProfilePage.tsx
│   └── ui/
│       └── LivesWidget.tsx  # Widget de lives ao vivo
│
├── data/
│   └── staticData.ts       # Todos os dados estáticos (times, jogadores, títulos...)
│
├── lib/
│   └── AppContext.tsx       # Context global: estado, navegação, dados externos
│
├── styles/
│   └── globals.css         # Todo o CSS original convertido
│
└── public/                 # Imagens e assets (copiar do projeto original)
```

---

## 🖼️ Assets (Imagens)

Copie todas as imagens do projeto HTML original para a pasta `public/`:

```bash
# Exemplo: copiar todos os .webp do projeto original
cp *.webp central-free-fire/public/
```

Imagens necessárias:
- `central free fire.webp` — Logo principal
- `lupa.webp` — Ícone de busca
- `escudo.webp` — Logo fallback para times
- `lbff.webp`, `wb.webp`, `copaff.webp` — Ícones de torneios
- Logos dos times (ex: `fluxow7m.webp`, `los.webp`, etc.)

---

## ⚙️ Configurações

### Planilhas Google Sheets

Edite as URLs em `data/staticData.ts`:

```ts
export const SHEETS_URLS = {
  LIVES:      'https://docs.google.com/spreadsheets/...',
  NOTICIAS:   'https://docs.google.com/spreadsheets/...',
  FOTOS:      'https://docs.google.com/spreadsheets/...',
  SOCIAIS:    'https://docs.google.com/spreadsheets/...',
  CAMPEONATOS: 'https://docs.google.com/spreadsheets/...',
};
```

### Dados de Pontuação

Para habilitar a tabela de classificação dinâmica, os dados de quedas (`dbQuedas`) precisam ser migrados de `staticData.ts`. O arquivo HTML original tem esses dados no objeto `dbQuedas` — você pode importá-los diretamente.

---

## 🛠️ O que foi resolvido vs. HTML original

| Problema | Solução |
|---|---|
| Erros de TypeScript | `strict: false` no tsconfig + tipagem gradual |
| CSS quebrado | Todo o CSS original está em `globals.css` com variáveis CSS preservadas |
| Navegação quebrada | Context API com `navigate()` substituindo `document.getElementById` |
| `window.onload` | `useEffect` nos componentes |
| Eventos inline (`onclick=`) | Event handlers React (`onClick`) |
| `innerHTML` direto | Componentes React |
| Dados das planilhas | `useEffect` + `fetch` no AppContext |

---

## 📝 Próximos Passos

1. **Migrar dbQuedas** — os dados de quedas (partidas) estão no HTML original. Mova-os para `data/staticData.ts` e implemente a lógica de `autoCalculateTotals()` em React.
2. **Staff profiles** — implementar `StaffProfilePage` similar ao `PlayerProfilePage`.
3. **Dados dinâmicos** — considerar usar API Routes do Next.js para buscar as planilhas server-side (melhor performance e sem CORS).
