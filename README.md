# Trivial Pursuit — Edición Familia

Aplicación web progresiva (**PWA**) diseñada para jugar al Trivial en familia desde móviles, tablets u ordenadores (tanto en vertical como en horizontal), con una estética elegante, guardado automático de partida y soporte **offline**.

## Enlace de la app
Disponible en GitHub Pages:  
`https://jppeiro.github.io/trivial-familia/`

---

## Características principales

- **Cartas interactivas en 3D:** Pulsa la carta o el botón **Ver Respuestas / Ver Preguntas** para girarla con una animación fluida.
- **6 categorías clásicas:**
  - Geografía
  - Entretenimiento
  - Historia
  - Arte y Literatura
  - Ciencias y Naturaleza
  - Deportes y Pasatiempos
- **3 niveles de dificultad:** *Fácil*, *Normal* y *Difícil*.
- **558 preguntas incluidas:** 31 preguntas por categoría en cada nivel de dificultad (186 por dificultad), enfocadas en cultura general internacional y España, equilibrando referencias de distintas generaciones.
- **Sin repeticiones:** En cada partida se barajan los mazos de forma aleatoria. Cuando se agota una categoría, se vuelve a barajar automáticamente.
- **Guardado automático:** Si cierras la app o recargas la página, se guarda el estado de la partida (dificultad original, cartas vistas, preguntas ya usadas y tiempo activo). Al volver a pulsar **Jugar**, te permite *Continuar partida* o empezar una *Nueva partida*.
- **Cronómetro inteligente:** Solo contabiliza el tiempo cuando la aplicación está abierta y la pantalla encendida.
- **Estadísticas al terminar:** Confirmación previa y resumen con tiempo activo, cartas vistas y dificultad jugada.
- **Personalización en Opciones:**
  - Tema **Oscuro** y **Claro** (aplicado a toda la interfaz y a ambas caras de la carta).
  - **Tamaño de letra** ajustable (*Pequeño*, *Normal*, *Grande*, *Muy grande*).
  - **Fuente de las preguntas** (*Inter*, *Playfair Display*, *Lora*, *DM Sans*).
- **Instalable como App (PWA):** Funciona a pantalla completa y sin conexión gracias a `manifest.json` y `sw.js`.

---

## Estructura del repositorio

| Archivo | Descripción |
| --- | --- |
| `index.html` | Interfaz completa, estilos, animaciones y lógica del juego. |
| `questions.js` | Banco de preguntas organizado por dificultad y categoría. |
| `manifest.json` | Configuración de la aplicación instalable (nombre, colores e icono). |
| `sw.js` | Service Worker para caché y funcionamiento sin conexión. |
| `icon.svg` | Icono vectorial de la aplicación. |

---

## Cómo instalarla en el móvil o tablet

1. Abre el enlace de GitHub Pages en el navegador del móvil.
2. **Android (Chrome):** Pulsa los tres puntos (arriba a la derecha) → **Instalar aplicación** o **Añadir a pantalla de inicio**.
3. **iPhone / iPad (Safari):** Pulsa **Compartir** → **Añadir a pantalla de inicio** → **Añadir**.

---

## Cómo añadir más preguntas

1. Abre `questions.js` y añade nuevos objetos con el formato `{ q: "Pregunta", a: "Respuesta" }` dentro de la dificultad y categoría que quieras.
2. Abre `sw.js` y sube el número de versión en `CACHE_NAME` (por ejemplo, de `trivial-familia-v2` a `trivial-familia-v3`) para que los móviles actualicen la caché automáticamente.
3. Guarda los cambios en GitHub.