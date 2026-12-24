# Prumo7: portfólio

Site comercial da Prumo7 e currículo do Lucas Rodrigues, em React e Vite.

| Endereço | O que é | Código |
|---|---|---|
| `/` | Home comercial: cases, demos, serviços e contato | `index.html`, `src/prumo7/` |
| `/lucas/` | Currículo em modo jogo | `lucas/index.html`, `src/Global.jsx` |

## Rodar

```powershell
yarn install
yarn dev
```

`yarn build` gera a versão de produção, `yarn preview` abre essa versão e `yarn lint` confere o código.

## Publicar um produto novo

1. Salve a capa em `public/showcase/` (WebP, 960 x 600). Vídeo é opcional (MP4, 540 x 960).
2. Acrescente um item em `PRODUCTS`, no arquivo `src/prumo7/content.js`.

Use só telas com dados fictícios e links públicos que funcionam. Cases com nome de cliente dependem da autorização dele.

## Vídeo de abertura

Feito com Remotion na pasta `showreel/`, a partir das capas de `public/showcase/`.

```powershell
cd showreel
npm install
npm run studio   # editar com pré-visualização
npm run render   # gera public/showcase/showreel.mp4
npm run poster   # gera a imagem de espera do vídeo
npm run social   # gera a imagem de compartilhamento (og-prumo7.png)
```

## Vídeos curtos dos produtos

O roteiro fica em `showreel/src/demos.js` e as telas a fotografar, em `showreel/capture.mjs`.

```powershell
cd showreel
npm run capture -- alpendre   # fotografa as telas de um produto
npm run demo -- alpendre      # gera public/showcase/demo-alpendre.mp4
```

Sem o nome do produto, os comandos fazem todos. As telas do RCA e do Palavra foram salvas à mão em `showreel/captures/`.

## Demos com marca fictícia

A empresa de energia solar Telhado Claro fica em `public/demos/solar/` e a loja Áurea Moda, em `public/demos/aurea/`. Na Áurea, a loja é o `index.html`; aplicativos e painel ficam em `sistema/`.

Outras sete demos seguem o mesmo padrão, cada uma em um `index.html` dentro de `public/demos/`: `clinica`, `oficina`, `garagem`, `moto-eletrica`, `estetica`, `veterinaria` e `agro`. A barra do topo e as funções comuns ficam em `public/demos/kit/`, junto com a origem das fotos (`fotos.md`), todas em domínio público. Os dados são fictícios e voltam ao início quando a página recarrega.

## Deploy

Um push na `master` publica no GitHub Pages. O formulário do currículo usa EmailJS e lê
`VITE_EMAILJS_SERVICE_ID`, `VITE_EMAILJS_TEMPLATE_ID`, `VITE_EMAILJS_PUBLIC_KEY` e `VITE_CONTACT_EMAIL`.
Variáveis `VITE_` ficam visíveis no navegador, então não coloque segredos nelas.
