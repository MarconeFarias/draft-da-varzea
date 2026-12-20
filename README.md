# ⚽ Draft da Várzea
![Capa do projeto Draft da Várzea](./docs/Capa-README.jpg)

MVP desenvolvido para a disciplina de **Desenvolvimento Front-end Avançado** (Pós-Graduação PUC-Rio).

O **Draft da Várzea** é uma plataforma com identidade visual retrô/pixel-art que conecta **jogadores amadores de futebol de várzea** a **olheiros e treinadores**. Cada atleta pode criar sua própria *skin* (carta estilo jogo retrô com foto, posição, bairro, idade, jogos, gols e assistências) e entrar na vitrine para ser descoberto e convocado.

---

## Funcionalidades

- **Página Inicial (`/`):** Apresentação da plataforma com identidade visual autoral e atalhos para a vitrine e cadastro de skin.
- **Vitrine de Jogadores (`/vitrine`):** Catálogo interativo para olheiros com simulação de carregamento de dados a partir de um JSON local (`src/data/jogadores.json`), busca por nome/bairro e filtro por posição.
- **Skin Completa do Jogador (`/jogador/:id`):** Tela detalhada em estilo arcade exibindo OVR, atributos, estatísticas com tooltip explicativa, convocação com modal de confirmação e opção de excluir a skin.
- **Criar Minha Skin (`/cadastro`):** Formulário controlado com **pré-visualização ao vivo** do card pixel-art, cálculo automático de OVR e persistência no `localStorage`.
- **Página 404 (`*`):** Rota personalizada temática (*"Bola Fora! Página não encontrada"*) exibindo o endereço acessado via `useLocation`.

---
![Telas do Draft da Várzea](./docs/meio-do-README.jpg)

## Componentes Reutilizáveis

O projeto aplica componentização reutilizando componentes em múltiplas páginas:

- `Navbar` — Barra de navegação responsiva presente em todas as rotas (usa `useLocation` para destacar a rota ativa).
- `PlayerCard` — Carta pixel-art do atleta reutilizada na **Vitrine** e na **pré-visualização ao vivo do Cadastro**.
- `CustomButton` — Botão customizado com variantes (`primary`, `secondary`, `danger`) e estado de carregamento, usado em todas as páginas.
- `FeedbackAlert` — Alertas contextuais de sucesso, aviso e erro usados na Vitrine, Detalhes e Cadastro.
- `Loader` — Indicador animado de carregamento reutilizado na Vitrine e na tela de Detalhes.
- `Tooltip` — Balão explicativo exibido em estatísticas no `PlayerCard` e em `PlayerDetails`.
- `SearchBar` — Barra de busca e filtro por posição utilizada na Vitrine.

---

## Roteamento e Hooks Utilizados

- **React Hooks:** `useState`, `useEffect` (simulação de requisição ao JSON local com `setTimeout` + persistência em `localStorage`).
- **React Router (`react-router`):**
  - `useNavigate` — Navegação programática entre páginas e redirecionamento após cadastro/exclusão.
  - `useParams` — Captura dinâmica do parâmetro `:id` na rota `/jogador/:id`.
  - `useLocation` — Destaque da rota ativa na `Navbar` e exibição do caminho inválido na página `404`.

---

## Estrutura de Pastas

```text
draft-da-varzea/
├── public/
│   ├── jogadores/           # Fotos dos atletas iniciais
│   ├── bg-bolinhas.png
│   ├── hero-jogador.png
│   ├── jogador-correndo-bola.png
│   ├── image-pixelart-juiz-cartao-vermelho.png
│   ├── logo-draft.png
│   └── moldura-card.png
├── src/
│   ├── components/          # Componentes reutilizáveis
│   │   ├── CustomButton.jsx
│   │   ├── FeedbackAlert.jsx
│   │   ├── Loader.jsx
│   │   ├── Navbar.jsx
│   │   ├── PlayerCard.jsx
│   │   ├── SearchBar.jsx
│   │   └── Tooltip.jsx
│   ├── data/
│   │   └── jogadores.json   # Base local simulando resposta de API
│   ├── pages/               # Páginas da aplicação
│   │   ├── Home.jsx
│   │   ├── Vitrine.jsx
│   │   ├── PlayerDetails.jsx
│   │   ├── RegisterPlayer.jsx
│   │   └── NotFound.jsx
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
├── index.html
├── package.json
└── README.md
```
---
![Requisitos](./docs/requisitos-README.jpg)

## Tecnologias Utilizadas

- [React](https://react.dev/)
- [Vite](https://vite.dev/)
- [React Router](https://reactrouter.com/)
- CSS3 (CSS Grid, Flexbox, variáveis CSS e Media Queries para responsividade)

---



## Como Executar o Projeto Localmente

### Pré-requisitos

Antes de começar, certifique-se de ter instalados no seu computador:
- [Node.js](https://nodejs.org/) (versão LTS recomendada)
- [Git](https://git-scm.com/)

### Passo a passo de instalação

1. **Clone o repositório:**
   ```bash
   git clone https://github.com/MarconeFarias/draft-da-varzea.git
   ```

2. **Acesse a pasta do projeto:**
   ```bash
   cd draft-da-varzea
   ```

3. **Instale as dependências:**
   ```bash
   npm install
   ```

4. **Inicie o servidor de desenvolvimento:**
   ```bash
   npm run dev
   ```

5. **Abra no navegador:**
   Acesse o endereço exibido no terminal (por padrão `http://localhost:5173`).

### Outros comandos úteis

- **Gerar build de produção:**
  ```bash
  npm run build
  ```
- **Verificar linting do código:**
  ```bash
  npm run lint
  ```
  ![Encerramento do Draft da Várzea](./docs/obrigado-README.jpg)
