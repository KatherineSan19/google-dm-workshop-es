<h1 align="center">El ascensor que te entiende</h1>

<p align="center">
  <img src=".github/readme/gemma.svg" alt="Gemma" height="56">
  &nbsp;&nbsp;&nbsp;&nbsp;
  <img src=".github/readme/gemini.svg" alt="Gemini" height="56">
</p>

<p align="center">Un taller sobre modelos de decisión con Gemma en Chrome y Gemini en la nube.</p>

Decile al ascensor a dónde necesitás ir con tus propias palabras, como "me duele una muela" si buscás al dentista, y va a entender lo que querés decir y te va a llevar al piso correcto.

## Lo que vas a escribir

Vas a escribir los tres archivos de la carpeta `workshop`.

| Archivo | Qué tiene |
|---|---|
| `workshop/local-model.js` | La llamada a EmbeddingGemma. Se ejecuta en Chrome, en tu computadora. |
| `workshop/cloud-model.js` | La llamada a Gemini Decision 1. Se ejecuta en la nube de Google. |
| `workshop/rules.js` | Lo que hace el ascensor con la respuesta del modelo. |

La rama `solution` tiene el código terminado.

## Cómo ejecutarlo

Necesitás Node 22 o posterior y Google Chrome +157.

```bash
npm install
```

```bash
npm run dev
```

Después abrí http://localhost:3000 en Chrome.

## La llave de la API de Gemini

Copiá `.env.example` como `.env` y pegá tu llave después de `GEMINI_API_KEY=`.

## El stack

Node, Express, el SDK `@google/genai` de Google y lit-html.
No hay que compilar nada.

<sub>Un taller de Agustin Barrientos para la temporada de DevFest 2026. Disponible en <a href="https://agustinbarrientos.com" target="_blank">agustinbarrientos.com</a>.</sub>
