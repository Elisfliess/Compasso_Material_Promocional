# Compasso · Materiais promocionais

Site interativo com os dois materiais promocionais da Compasso:

- **Cartas das Profissões** — seis cartas que viram ao passar o mouse, tocar ou usar o teclado, mostrando a dor típica e a solução Compasso.
- **Caderno “Antes do Compasso”** — a mesma semana anotada à mão e organizada no sistema, com o fluxo em cinco passos e espaço para o QR Code do protótipo.

Feito com HTML, CSS e JavaScript puros. Não precisa de build, instalação ou dependências externas.

## Arquivos

```
index.html   → estrutura e conteúdo
style.css    → identidade visual e responsividade
script.js    → cartas, abas e interações
logo.png     → logo da Compasso (usada no cabeçalho, cartas e rodapé)
README.md    → este arquivo
```

## Ver no seu computador

Abra o `index.html` com dois cliques. O site funciona direto no navegador, sem servidor.

## Publicar no GitHub Pages

1. Crie um repositório no GitHub (por exemplo, `compasso-materiais`).
2. Envie **todos os arquivos** para a raiz do repositório, com o `index.html` na raiz.
3. No repositório, abra **Settings → Pages**.
4. Em **Build and deployment**:
   - **Source:** `Deploy from a branch`
   - **Branch:** `main`
   - **Folder:** `/ (root)`
5. Clique em **Save** e aguarde de 1 a 2 minutos.
6. O site ficará em `https://SEU-USUARIO.github.io/NOME-DO-REPOSITORIO/`.

Depois é só compartilhar esse link — qualquer pessoa abre pelo navegador, sem baixar nada.

## Trocar o QR Code

O espaço reservado está em `index.html`, no comentário **QR CODE DO PROTÓTIPO** (seção do caderno).

1. Salve a imagem do QR como `qr.png` na mesma pasta.
2. Substitua o bloco `<svg class="qr">…</svg>` por:

```html
<img class="qr" src="qr.png" alt="QR Code do protótipo do Compasso">
```

O tamanho e a moldura já estão definidos no CSS (`.qr` e `.qr-caixa`).

## Editar os textos

- **Cartas:** abra `script.js` e altere o array `PROFISSOES` (`nome`, `dor`, `solucao`). Os ícones ficam em `ICONES`.
- **Caderno e demais textos:** edite diretamente o `index.html`.
- **Cores:** no início de `style.css`, em `:root`, estão as variáveis `--verde`, `--ouro`, `--off` e outras.

## Detalhes técnicos

- Layout responsivo: uma carta por linha no celular, duas/três no tablet e seis no computador.
- No celular, as abas **Antes / Depois** mostram uma página do caderno por vez; no computador, as duas aparecem lado a lado.
- Navegação por teclado (Tab, Enter e setas nas abas) e respeito à preferência **reduzir movimento** do sistema.
- Sem bibliotecas, fontes externas ou requisições de terceiros.
