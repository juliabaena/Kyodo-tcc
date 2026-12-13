# Kyodo Temaki House · Protótipo do site

Protótipo navegável do novo site do **Kyodo Temaki House**, o primeiro rodízio de temaki de São Paulo (Osasco/SP).

> **Projeto acadêmico.** Proposta da **Agência Kamaleão** desenvolvida como Trabalho de Conclusão de Curso (TCC, 2026). O protótipo mantém a estrutura do site atual do restaurante e reorganiza o conteúdo: Festival, cardápio com fotos, contato e história da casa.

---

## Sumário

- [Funcionalidades](#funcionalidades)
- [Como executar](#como-executar)
- [Estrutura de pastas](#estrutura-de-pastas)
- [Como o código funciona](#como-o-código-funciona)
- [Como editar o conteúdo](#como-editar-o-conteúdo)
- [Imagens necessárias](#imagens-necessárias)
- [Padrões de código](#padrões-de-código)
- [Pendências com o proprietário](#pendências-com-o-proprietário)
- [Tecnologias](#tecnologias)

---

## Funcionalidades

- **5 páginas** em um único arquivo HTML, com navegação pela URL (`#inicio`, `#festival`, `#cardapio`, `#contato`, `#sobre`).
- **Cardápio com fotos** dividido em Festival e combos, Temakis (por categoria), Entradas e Bebidas.
- **Etiquetas** nos pratos: Vegano, Sem arroz, Picante, Fora do Festival no almoço e Novo.
- **Quadro “O que mudou”** no cardápio (o que entrou, saiu e mudou no mês).
- **Horário de hoje** calculado automaticamente pelo dia da semana.
- **Layout responsivo**: coluna lateral com foto de fundo no desktop; cabeçalho fixo, menu horizontal e cards em lista no celular.
- **Formulário de contato** de demonstração, com consentimento LGPD (não envia dados).
- **Acessibilidade**: rótulos nos campos, `aria-current` no menu, textos alternativos nas fotos e HTML semântico.

## Como executar

Não precisa instalar nada. Há três formas:

**1. Arquivo único (mais fácil, para apresentar ou enviar)**

Dê dois cliques em `dist/kyodo-site-completo.html`. Esse arquivo já tem os estilos, os scripts e as fotos dentro dele, então abre em qualquer computador, mesmo sozinho, sem as outras pastas.

**2. Abrir a versão em pastas**

Extraia o .zip (botão direito → **Extrair tudo**) e dê dois cliques no `index.html`. O `index.html` precisa estar ao lado das pastas `css/`, `js/` e `img/`. Se você abrir de dentro do .zip, sem extrair, o site aparece sem estilo e sem fotos.

**3. Servidor local**

Na pasta do projeto, rode um destes comandos e acesse `http://localhost:8000`:

```bash
python -m http.server 8000
```

```bash
npx serve -l 8000
```

> As fotos ficam na pasta `img/`, ao lado do `index.html` (veja [Imagens necessárias](#imagens-necessárias)). Se alguma faltar, o site mostra um quadro “Foto em produção” no lugar, sem quebrar o layout.

## Estrutura de pastas

```text
.
├── index.html               # Estrutura (HTML) de todas as páginas
├── README.md
├── .editorconfig            # Padrão de indentação e codificação
├── img/                     # Logo, fotos dos pratos e fundos das páginas
├── dist/
│   └── kyodo-site-completo.html  # Site inteiro em um arquivo (gerado, não editar)
├── scripts/
│   └── gerar-arquivo-unico.ps1   # Gera o arquivo de dist/
├── css/
│   ├── variables.css        # Cores, medidas e fontes (identidade visual)
│   ├── base.css             # Reset, elementos HTML e classes utilitárias
│   ├── layout.css           # Fundo, coluna lateral, conteúdo, menu e grades
│   ├── components.css       # Botões, cards, tags, tabelas de preço, FAQ etc.
│   ├── responsive.css       # Ajustes para telas de até 900px
│   └── pages/
│       ├── inicio.css
│       ├── cardapio.css
│       ├── contato.css
│       └── sobre.css
└── js/
    ├── data/                # CONTEÚDO do site (edite aqui)
    │   ├── config.js        # Pasta das imagens e texto de preço pendente
    │   ├── festival.js      # Preços do Festival e tabelas de preço
    │   ├── horarios.js      # Horário de funcionamento
    │   └── cardapio.js      # Combos, temakis, entradas, bebidas e etiquetas
    ├── utils.js             # Funções auxiliares (formatar preço, escapar HTML)
    ├── ilustracoes.js       # Desenha os temakis que ainda não têm foto
    ├── render.js            # Transforma os dados em HTML
    ├── router.js            # Troca de páginas pelo endereço (#)
    ├── interacoes.js        # Categorias, formulário e faixa de aviso
    └── app.js               # Ponto de entrada: inicia tudo
```

## Como o código funciona

O site separa **conteúdo**, **apresentação** e **comportamento**:

```text
js/data/*.js  ──►  render.js  ──►  index.html (elementos com data-*)
  (conteúdo)       (gera HTML)          │
                                        ▼
                     router.js mostra a página certa conforme o #hash
```

1. Os arquivos de `js/data/` guardam os dados em um objeto global `KYODO` (ex.: `KYODO.cardapio`, `KYODO.festival`).
2. `render.js` procura no HTML os elementos marcados com atributos `data-*` e os preenche:

   | Atributo no HTML               | O que é gerado                         |
   | ------------------------------ | -------------------------------------- |
   | `data-tabela-precos="resumo"`  | Tabela de preços do Festival           |
   | `data-preco="almoco"`          | Um preço avulso (usado no FAQ)         |
   | `data-total-temakis`           | Total de sabores (soma das categorias) |
   | `data-lista-temakis`           | Seções e cards de temaki               |
   | `data-lista-categorias`        | Botões de categoria da lateral         |
   | `data-lista-combos`, `data-lista-entradas`, `data-lista-bebidas` | Cards do cardápio |
   | `data-legenda-tags`            | Legenda das etiquetas                  |
   | `data-tabela-horarios`         | Tabela de horários                     |
   | `data-horario-hoje`            | Horário do dia atual                   |

3. `router.js` lê o endereço (ex.: `#cardapio/entradas`) e mostra a página, a lateral e a foto de fundo correspondentes.
4. `app.js` chama tudo na ordem certa.

Os scripts são carregados com `defer` e sem módulos ES, para o site funcionar também quando aberto direto do disco (`file://`).

## Como editar o conteúdo

Quase tudo se edita em `js/data/`, sem mexer no HTML.

### Mudar o preço do Festival

Em `js/data/festival.js`:

```js
precos: {
  almoco: 99.9,
  jantar: 139.9,
  casal: 239.9,
},
```

O novo valor aparece em todas as páginas (lateral, cardápio e perguntas frequentes).

### Adicionar ou alterar um temaki

Em `js/data/cardapio.js`, dentro da categoria:

```js
{
  nome: 'White Tartufo',
  preco: 35,                    // número; null = "R$ 00,00" (a confirmar)
  descricao: 'Tilápia fresca + azeite trufado + lascas de limão siciliano',
  foto: 'white_tartufo.jpg',    // arquivo em img/; null = "Foto em produção"
  tags: ['novo'],               // vegano, sem-arroz, picante, fora-almoco, novo
},
```

Os temakis, o menu à la carte e as bebidas seguem o site atual (kyodotemaki.com.br), e os combos seguem o Quadro 4 do TCC. Os dados têm **todos** os itens. No cardápio:

- **Fotos que faltam:** o guia [`docs/fotos-dos-temakis.md`](docs/fotos-dos-temakis.md) lista os 13 temakis, o nome de arquivo de cada foto e um prompt pronto para gerar imagens no mesmo estilo. Foto gerada por IA leva `fotoIlustrativa: true` e aparece com a etiqueta "Imagem ilustrativa".
- **Temakis:** aparecem só os **23** que têm foto; os 13 sem foto estão nos dados com `foto: null` e ficam escondidos. As abas "Mais pedidos" e "Atum" do site atual ficariam com um sabor só, então os sabores delas foram para "Especiais" (e o Camarão Chipotle para "Camarão"). Se quiser mostrar os 36 com uma **ilustração** feita pelo código (`js/ilustracoes.js`) no lugar da foto, mude `ilustrarTemakisSemFoto` para `true` em `js/data/config.js`.
- **Combos, entradas e bebidas:** só aparecem os que têm foto. Para mostrar todos, mude `mostrarItensSemFoto` para `true`.

Quando chegar uma foto, envie-a para `img/` e troque `foto: null` pelo nome do arquivo (o nome está no guia de fotos): o item volta a aparecer.

O total “36 sabores” conta todos os temakis dos dados. A contagem de cada categoria conta só os que aparecem no site.

### Mudar horários

Em `js/data/horarios.js`. A tabela da página Contato e o “Hoje” da página inicial usam os mesmos dados.

### Prévia do link ao compartilhar

As tags `og:` no `<head>` do `index.html` definem o cartão que aparece quando o link é colado no WhatsApp, no Instagram ou no LinkedIn: título, frase e a imagem `img/og-image.jpg`. As URLs ali são **completas** (`https://juliabaena.github.io/Kyodo-tcc/...`). Se o endereço do site mudar, troque as duas. O WhatsApp guarda a prévia antiga por um tempo, então a nova pode demorar a aparecer.

### Mudar cores ou fontes

Em `css/variables.css`.

### Atualizar o arquivo único

O arquivo `dist/kyodo-site-completo.html` não muda sozinho. Depois de editar qualquer coisa em `css/`, `js/`, `img/` ou no `index.html`, gere de novo, na pasta do projeto:

```bash
powershell -ExecutionPolicy Bypass -File scripts\gerar-arquivo-unico.ps1
```

Não edite o arquivo de `dist/` à mão: ele é sobrescrito a cada geração.

## Imagens necessárias

Coloque os arquivos abaixo em `img/` (o nome precisa ser exatamente este, com letras minúsculas). Para usar outra pasta, altere `caminhoImagens` em `js/data/config.js`.

| Uso                 | Arquivos |
| ------------------- | -------- |
| Logo                | `logo.png` |
| Fundos das páginas  | `bg_home.jpg`, `bg_festival.jpg`, `bg_cardapio.jpg`, `bg_contato.jpg`, `bg_sobre.jpg` |
| Festival e salão    | `rodizio.jpg`, `p02.jpg` |
| Fundador            | `ale.jpg` |
| Ícone da aba e do celular | `favicon.png` (64×64), `apple-touch-icon.png` (180×180) |
| Prévia do link (WhatsApp etc.) | `og-image.jpg` (1200×630) |
| Temakis             | `chipotle.jpg`, `kyodo_ebi.jpg`, `ebi_firesauce.jpg`, `ebi_ponzu.jpg`, `kyodo_grill.jpg`, `salmon_arab.jpg`, `kyodo_hot.jpg`, `spicy_candy.jpg`, `salmon_roast.jpg`, `fit_poke.jpg`, `salmon_cream.jpg`, `salmon_mix.jpg`, `salmon_shimeji.jpg`, `california.jpg`, `kyodo_croc.jpg`, `shimeji_crispy.jpg`, `shimeji.jpg`, `tofu_chef.jpg` |
| Entradas e sobremesas | `hot_roll.jpg`, `sunomono.jpg`, `kyodo_ball.jpg`, `pudim.jpg` |

## Padrões de código

- **HTML semântico**: `header`, `nav`, `main`, `aside`, `section`, `article`, `blockquote`, `address`.
- **Nenhum estilo ou script inline**: todo CSS está em `css/` e todo JavaScript em `js/`.
- **CSS no padrão BEM simplificado**: `bloco`, `bloco__elemento`, `bloco--variação` (ex.: `card__title`, `btn--primary`).
- **Estado com `is-active`**: classe usada para página, menu e submenu ativos.
- **`data-*` para o JavaScript**: o JS nunca depende de classes de estilo, então é possível mudar o visual sem quebrar o comportamento.
- **Fonte única de dados**: preços, horários e cardápio ficam em um só lugar (sem repetição no HTML).
- **Nomes em português** no JavaScript e nos dados, para facilitar a manutenção pela equipe.
- **Indentação** de 2 espaços, UTF-8 (ver `.editorconfig`).

## Pendências com o proprietário

O site não tem mais textos provisórios. Falta, para a versão final:

- [ ] Fotos dos 13 temakis que hoje ficam escondidos por falta de foto (Salmon Chef, Salmon Gourmet, Tuna Roast, Kyodo Sea e Squid já têm foto real, tirada dos vídeos do Instagram).
- [ ] Fotos dos itens escondidos: 6 itens à la carte, Kyodo Singles e as bebidas.
- [ ] Confirmar o horário de feriados (hoje: “Consulte pelo WhatsApp”).
- [ ] Origem do peixe e dos ingredientes, só se confirmada pelo proprietário.
- [ ] Fotos e nomes da equipe, só com autorização de uso de imagem.
- [ ] Foto do preparo ou dos sushimen para a seção "Quem faz o Kyodo".

## Tecnologias

- HTML5
- CSS3 (variáveis CSS, Grid e Flexbox)
- JavaScript puro (ES2015+), sem bibliotecas ou etapa de build

---

**Agência Kamaleão** · TCC 2026 · Protótipo acadêmico, sem fins comerciais.
