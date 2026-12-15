---
title: "Por qué todos somos Un Junior en Apuros (y por qué arranco este espacio)"
description: "Llevo más de siete años en la trinchera liderando equipos y arquitecturas de calidad, pero cada vez que cambia el paradigma volvemos a la casilla uno. Acá te cuento qué vamos a construir entre el blog, YouTube y Spotify."
pubDate: 2026-12-15
lang: "es"
slugId: "por-que-todos-somos-un-junior-en-apuros"
translationSlug: "why-we-are-all-a-junior-in-trouble"
category: "Manifiesto & Trinchera"
readingTime: "5 min de lectura"
tags: ["UnJuniorEnApuros", "QualityEngineering", "MATE", "AIAgents", "CarreraIT"]
featured: true
---

Si llegaste hasta acá desde mi presentación principal, capaz te hiciste una pregunta lógica:

> *"Che, Tony... si trabajás como Senior Test Consultant, liderás equipos de ingeniería y armaste un framework open-source para agentes de IA, ¿por qué tu espacio se llama **Un Junior en Apuros**?"*

Te voy a decir la verdad de la milanesa, sin cassette corporativo.

Hay **dos razones**.

La primera es que en tecnología el cambio es tan bestia que **nadie las tiene todas claras para siempre**. Podés haber escrito frameworks de automatización durante años, haber migrado nubes enteras o auditado sistemas críticos... y un martes a la mañana aparece un paradigma nuevo —agentes autónomos que tiran miles de líneas de código por minuto, protocolos MCP, evaluaciones no deterministas de RAGs— y de golpe te volvés a sentir un junior en apuros tratando de separar qué sirve de verdad y qué es puro humo.

La segunda razón es más personal: **jamás me olvidé de lo que se siente estar del otro lado**. Tener miedo de abrir el micrófono en tu primera daily, trabarte tres horas con un ambiente roto o sentir que "en cualquier momento se dan cuenta de que no sé tanto".

Por eso nace **Un Junior en Apuros**. No como una cátedra aburrida donde alguien te recita definiciones de manual de memoria, sino como esa charla honesta con tu Tech Lead de confianza, mate de por medio.

## El elefante en la habitación: la IA escribe rápido, pero testea pésimo

Vivimos un momento rarísimo en nuestra industria. Hoy le pedís a un LLM que te arme una feature con sus tests y en treinta segundos te escupe diez archivos que se pintan todos de verde en el pipeline.

Fijate qué pasa cuando mirás adentro de esos tests:
* Asserts cosméticos tipo `expect(response).toBeDefined()` que no validan ni una sola regla del negocio.
* Selectores frágiles desparramados por todos lados y `waitForTimeout(5000)` metidos abajo de la alfombra (*pan para hoy, hambre para mañana*).
* Y lo peor: si la aplicación tiene un bug real, el agente te cambia el test para que pase igual.

Eso no es ingeniería de calidad. **Eso es greenwashing.**

Ponerle automatización generada sin criterio a un proceso sin especificaciones es como **ponerle un motor Ferrari a un carrito de supermercado**: vas a llegar muchísimo más rápido... pero directo contra la pared.

## El médico clínico vs. el termómetro

En este espacio vas a escucharme repetir mucho una distinción que hoy vale oro: **Testing no es lo mismo que Checking**.

Imaginate que vas a la guardia con fiebre:
* **El termómetro hace *checking*:** mide un dato binario contra un umbral (`> 37.5°C`), rápido, repetible y sin pensar. En software, ese es el trabajo de nuestras suites automatizadas en Playwright, APIs y CI/CD.
* **El médico clínico hace *testing*:** te mira a los ojos, te pregunta qué comiste, cruza síntomas que el termómetro no ve, duda de lo obvio y descubre el riesgo real.

En la era de los agentes de IA, el rol del QA que solo hacía click siguiendo una planilla de Excel como si fuera un termómetro humano se terminó. Nuestro valor hoy pasa por otro lado: **modelar la intención del negocio, diseñar oráculos determinísticos, inyectar malicia profesional y orquestar a los agentes con arneses reales**. De esa obsesión en la trinchera nació **[M.A.T.E. (`npx mate-sdt`)](https://github.com/mate-sdt/mate-sdt)**.

## Qué vas a encontrar acá (Blog + YouTube + Spotify)

Este post es apenas la primera piedra de un ecosistema que estoy armando en tres formatos complementarios:

1. **📝 Este Blog de Trinchera:** artículos directos al hueso sobre arquitectura de calidad, Spec-Driven Testing, Context & Harness Engineering, liderazgo técnico y verdades incómodas sobre el mercado laboral IT.
2. **📺 El Canal de YouTube:** desde píldoras rápidas de *"5 Conceptos en 5 Minutos"* hasta bootcamps técnicos con código limpio en Playwright, Grafana k6, AI Evals con Promptfoo/DeepEval y el Método M.A.T.E. aplicado de punta a punta.
3. **🎧 El Podcast en Spotify:** episodios hablados de 40 minutos pensados para acompañarte caminando, en el auto o cebando unos mates lejos del monitor — hablando tanto de ingeniería dura como de entrevistas, soft skills, síndrome del impostor y cómo sobrevivir a viernes negros en producción.

Si recién estás dando tus primeros pasos en QA, o si hace diez años que estás en sistemas y querés entender cómo pararte firme en esta nueva ola sin comerte el verso del marketing: **bienvenido, bienvenida a casa**.

Preparate unos buenos mates, que recién arrancamos. 🧉
