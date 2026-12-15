# 🧉 Antonio "Tony" Crespo — Personal Website & Un Junior en Apuros Hub

Sitio personal bilingüe (**Español Rioplatense** & **English**) pensado como carta de presentación viva (en lugar de un CV tradicional en PDF), con foco principal en el framework **[M.A.T.E. (`mate-sdt`)](https://github.com/mate-sdt/mate-sdt)** y el ecosistema de contenido **Un Junior en Apuros** (Blog + YouTube + Spotify).

🌐 **Live URL:** [https://crespoantonio.github.io/](https://crespoantonio.github.io/)  
🇺🇸 **English URL:** [https://crespoantonio.github.io/en/](https://crespoantonio.github.io/en/)

---

## ⚡ Desarrollo Local

```bash
npm install
npm run dev      # Levanta en http://localhost:4321
npm run build    # Genera el sitio 100% estático en ./dist
```

---

## ✍️ Cómo Publicar Contenido Nuevo en *Un Junior en Apuros*

Todo el contenido del blog, YouTube y Spotify vive en archivos Markdown dentro de `src/content/`. No hace falta tocar componentes HTML para publicar.

### 1. Nuevo artículo del Blog (`src/content/blog/es/` y/o `src/content/blog/en/`)

Creá un archivo `.md` (por ejemplo `src/content/blog/es/mi-nuevo-post.md`):

```markdown
---
title: "Título del artículo"
description: "Resumen corto para la tarjeta y redes sociales."
pubDate: 2026-12-20
lang: "es"
slugId: "mi-nuevo-post"
translationSlug: "my-new-post" # Opcional: conecta el botón EN con su versión en inglés
category: "AI Quality & SDD"
readingTime: "6 min de lectura"
tags: ["MATE", "Playwright", "Testing"]
youtubeId: ""        # Opcional: si pegás el ID de un video de YouTube, se embebe arriba del post
spotifyEpisodeId: "" # Opcional: si pegás el ID de un episodio de Spotify, embebe el reproductor oficial
---

Acá escribís el artículo en Markdown común...
```

### 2. Activar o sumar un Video de YouTube (`src/content/media/`)

Editá cualquiera de los archivos `.md` en `src/content/media/` (o creá uno nuevo) cambiando `status: "published"` y agregando el `youtubeId`:

```markdown
---
title: "5 Conceptos en 5 Minutos — Ep. 01"
description: "Descripción corta del episodio."
platform: "youtube"
lang: "es"
status: "published"
seriesOrTag: "Serie · 5 Conceptos en 5 Minutos"
youtubeId: "TU_VIDEO_ID_ACA"
order: 1
---
```

### 3. Activar o sumar un Episodio de Spotify (`src/content/media/`)

Cuando publiques el episodio en Spotify (`https://open.spotify.com/episode/ABC123XYZ`), copiá el ID (`ABC123XYZ`) y poné `status: "published"`:

```markdown
---
title: "Ep. 01 — El Día a Día Real en IT"
description: "Descripción corta del episodio."
platform: "spotify"
lang: "es"
status: "published"
seriesOrTag: "Podcast · Temporada 1"
spotifyEpisodeId: "ABC123XYZ"
order: 1
---
```

Al hacer `git push origin main`, el workflow `.github/workflows/deploy.yml` compila Astro y publica automáticamente en **GitHub Pages**.
