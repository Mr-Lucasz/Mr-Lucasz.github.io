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

## Deploy

Um push na `master` publica no GitHub Pages. O formulário do currículo usa EmailJS e lê
`VITE_EMAILJS_SERVICE_ID`, `VITE_EMAILJS_TEMPLATE_ID`, `VITE_EMAILJS_PUBLIC_KEY` e `VITE_CONTACT_EMAIL`.
Variáveis `VITE_` ficam visíveis no navegador, então não coloque segredos nelas.
