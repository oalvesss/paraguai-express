# 🇵🇾 Paraguai Express

E-commerce fictício de "achadinhos" duvidosos, feito como piada em HTML, CSS e JavaScript puro. Sem build, sem dependências, sem frameworks — só abrir o `index.html` e rir.

> Este site é uma piada. Nenhum produto foi contrabandeado durante a criação desta página. 😇

## Conteúdo

- Vitrine com 8 produtos "originais" (nome, foto, preço antigo, preço atual, selo e descrição engraçada)
- Sacola de compras lateral com contador, quantidades, remoção de itens e total
- Toasts com mensagens aleatórias ao adicionar produtos
- Carrinho persistente apenas em memória (recarregar a página esvazia)
- Página secreta (`oculto.html`) com efeito de digitação e cupom escondido

## Estrutura

```
.
├── index.html      # Loja principal
├── oculto.html     # Página secreta
├── css/
│   ├── style.css   # Estilos da loja
│   └── oculto.css  # Estilos da página secreta
├── js/
│   ├── script.js   # Produtos, carrinho, toasts e finalização
│   └── oculto.js   # Efeito de digitação
└── img/            # Imagens dos produtos (.webp)
```

## Como rodar

Não é necessário instalar nada. Basta abrir o `index.html` no navegador:

```bash
xdg-open index.html   # Linux
```

Ou, se preferir servir localmente (recomendado para evitar restrições de alguns navegadores):

```bash
python3 -m http.server 8000
# depois acesse http://localhost:8000
```

## Personalizando

- **Produtos:** edite o array `produtos` em `js/script.js` (`id`, `nome`, `foto`, `de`, `por`, `selo`, `frase`).
- **Mensagens:** ajuste os arrays `frasesToast` e `frasesFinal` em `js/script.js`.
- **Cores e layout:** as variáveis `--amarelo`, `--azul`, `--vermelho` e `--texto` ficam no topo de `css/style.css`.
- **Cupom secreto:** está em `js/oculto.js`.

## Aviso

Projeto de humor. Marcas citadas (com nomes propositalmente errados) pertencem aos seus respectivos donos, e nenhum dos produtos é real. Não use como base para uma loja de verdade.
