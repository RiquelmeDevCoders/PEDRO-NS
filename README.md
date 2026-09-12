# PEDRO-NS

Site de portfólio de **Pedro NS** — Videomaker • Storymaker • Social Media (Recife, PE).

Stack: HTML, CSS e JavaScript puro (GSAP + ScrollTrigger via CDN para animações). Sem build — basta abrir o `index.html` ou hospedar em qualquer serviço estático (Netlify, Hostinger, Vercel, GitHub Pages).

## Estrutura

```
index.html
style.css
script.js
assets/   # logo, foto, favicon, og image, logo da parceria
```

## Como editar

Tudo que muda com frequência está no topo do `script.js`:

- `CONFIG` — nome, Instagram, `WHATSAPP_NUMBER`, mensagem do WhatsApp, link da parceria.
- `SERVICES` — os três serviços (título, descrição, tags).
- `PROJECTS` — os trabalhos. Preencha `cover` (imagem) e `video` (embed do YouTube/Vimeo ou `.mp4`) para substituir os placeholders.

Desenvolvido por [@riquelme.dev](https://instagram.com/riquelme.dev)
