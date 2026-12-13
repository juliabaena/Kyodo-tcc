# Fotos dos 13 temakis que faltam

O site já está pronto para receber estas fotos. Hoje esses 13 ficam **escondidos** no site. Quando tiver a foto: salve em `img/` com o nome exato da tabela e, em `js/data/cardapio.js`, troque `foto: null` daquele temaki pelo nome do arquivo (por exemplo, `foto: 'kyodo.jpg'`). Foto gerada por IA também leva `fotoIlustrativa: true`.

## O jeito que fica mais parecido com as fotos do Kyodo

Para a imagem nova ficar **igual às fotos que já estão no site** (mesma mão, mesmo fundo, mesma luz), gere cada uma **a partir de uma foto real do Kyodo**, trocando só o recheio. A tabela abaixo diz qual foto usar como referência para cada temaki. Essas fotos estão na pasta `img/`.

### Passo a passo (ChatGPT, que aceita foto de referência)
1. Abra o **ChatGPT** e comece uma conversa nova.
2. Clique no **clipe 📎** e envie a **foto de referência** da tabela (por exemplo, `img/salmon_cream.jpg`).
3. Cole o **texto abaixo**, trocando `{RECHEIO}` pelo recheio da tabela:

```
Use esta foto como referência e crie uma nova foto realista no mesmo estilo.
Mantenha exatamente: a mesma mão, a mesma posição, o mesmo cone de alga nori,
o mesmo fundo desfocado com pratos brancos, a mesma luz e o mesmo enquadramento vertical.
Troque apenas o recheio do temaki por: {RECHEIO}.
O recheio deve ser farto, saindo da boca do cone. Sem texto, sem logo, sem marca d'água.
```

4. Se não ficar bom, peça ajustes na mesma conversa (por exemplo: *"o atum precisa ser vermelho mais escuro, em cubos"* ou *"mais recheio"*).
5. Baixe a imagem, **renomeie com o nome do arquivo** da tabela e salve em `img/`.
6. Repita para os 13. Dá para fazer vários na mesma conversa, enviando a referência de novo a cada um.

> O **Gemini** também aceita foto de referência e funciona do mesmo jeito.

## Já resolvidos com fotos reais
Salmon Chef, Salmon Gourmet, Tuna Roast, Kyodo Sea e Squid já têm **foto real**, tirada dos vídeos do Instagram do Kyodo (o temaki aparece no suporte de metal). Esses não levam a etiqueta.

> **Tuna Cream** também aparece num vídeo, mas pequeno e de longe. Não deu para aproveitar.

## Os 13 temakis

| Temaki | Nome do arquivo | Foto de referência | {RECHEIO} para o texto |
|---|---|---|---|
| Kyodo | `kyodo.jpg` | `kyodo_hot.jpg` | salmão em cubos, cebolinha e cream cheese, coberto com nachos (igual à foto, só que sem limão e sem tabasco) |
| Salmon Grill | `salmon_grill.jpg` | `kyodo_grill.jpg` | salmão grelhado desfiado, cebolinha, cream cheese e molho tarê escuro (igual à foto, só que sem nachos) |
| Camarão Chipotle | `camarao_chipotle.jpg` | `ebi_firesauce.jpg` | camarão empanado crocante com molho chipotle laranja defumado |
| Salmon | `salmon.jpg` | `salmon_cream.jpg` | salmão cru em cubos com cebolinha picada, sem cream cheese |
| Salmon Maionese | `salmon_maionese.jpg` | `salmon_cream.jpg` | salmão cru em cubos misturado com maionese e cebolinha picada |
| Tuna Cream | `tuna_cream.jpg` | `salmon_cream.jpg` | atum cru vermelho em cubos misturado com cream cheese e cebolinha |
| Kyodo Tuna | `kyodo_tuna.jpg` | `salmon_cream.jpg` | atum cru vermelho em cubos coberto com caviar de wasabi verde (ovas verdes) |
| White Tartufo | `white_tartufo.jpg` | `salmon_cream.jpg` | tilápia crua branca em cubos com azeite trufado e lascas finas de limão siciliano |
| Kyodo White | `kyodo_white.jpg` | `salmon_cream.jpg` | peixe branco cru em cubos temperado com ervas |
| White Shimeji | `white_shimeji.jpg` | `salmon_shimeji.jpg` | peixe branco com cogumelos shimeji refogados, cream cheese, cebolinha e molho tarê |
| Kyodo Crab | `kyodo_crab.jpg` | `california.jpg` | kani desfiado com sour cream, lascas de alho frito crocante e flor de sal |
| Tmac Fish | `tmac_fish.jpg` | `chipotle.jpg` | peixe empanado dourado com molho tártaro cremoso |
| Kyodo Skin | `kyodo_skin.jpg` | `kyodo_grill.jpg` | pele de salmão grelhada e crocante com cream cheese e molho tarê brilhante |

## Etiqueta "Imagem ilustrativa"
Imagem gerada por IA **não é o prato real**. Por isso, ao colocar uma foto gerada por IA, acrescente `fotoIlustrativa: true` ao temaki em `js/data/cardapio.js`: ele aparece com a etiqueta **"Imagem ilustrativa"**. Isso protege em dois pontos:
- **Lei:** o Código de Defesa do Consumidor proíbe propaganda que leve o cliente a erro.
- **TCC:** o trabalho diz que as fotos vêm do acervo do Kyodo e que os itens que faltam serão fotografados (10.3.1.5). Na banca: *"são imagens ilustrativas do protótipo, a serem trocadas pelas fotos da sessão prevista no plano"*.

Quando chegar a **foto real** de um temaki, salve com o mesmo nome em `img/` e **apague** o trecho `fotoIlustrativa: true` daquele temaki.

## Tamanho das imagens
- Vertical, com cerca de **640 px de altura**, igual às outras.
- Até **300 KB** cada. O site [squoosh.app](https://squoosh.app) diminui de graça: arraste a imagem, escolha **MozJPEG** e qualidade **75**.
- Nome em **letras minúsculas** e terminado em **`.jpg`**, exatamente como na tabela.

## Enviar para o site
1. No GitHub, entre na pasta **img** do repositório.
2. **Add file** → **Upload files** → arraste as fotos → **Commit changes**.
3. Espere uns 10 minutos e abra o site com **Ctrl + F5**.
