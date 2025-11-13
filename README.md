# Simon Says - Juego Web

Trabajo Final Integrador de **Introducción a la Programación Web - LGTI 2025**.

El proyecto implementa una versión del juego **Simon Says** usando **HTML5 + CSS3 (Flexbox) + JavaScript ES5**, publicado en **Github Pages**.

## Funcionalidad del juego

- El jugador debe ingresar su **nombre** (mínimo 3 letras) para iniciar la partida.
- El juego muestra una **secuencia de luces de colores** que el jugador debe repetir.
- Por cada botón presionado correctamente se suma **1 punto** al marcador.
- Se muestra en pantalla:
  - Nombre del jugador
  - Nivel actual (longitud de la secuencia)
  - Puntaje
  - Tiempo transcurrido
- Si el jugador se equivoca en la secuencia:
  - Se detiene el juego
  - Se calcula el **puntaje final** = puntos obtenidos menos una penalización por tiempo (1 punto cada 5 segundos)
  - Se muestra un **modal** con el resultado y un botón para **jugar de nuevo**

## Ranking y almacenamiento

- Cada partida jugada se guarda en **LocalStorage**, con:
  - Nombre del jugador
  - Puntaje final
  - Nivel alcanzado
  - Fecha y hora
- Hay un botón **"Ver ranking"** que muestra un popup con la lista de partidas.
- El ranking se puede ordenar por:
  - **Puntaje**
  - **Fecha**

## Página de contacto

- Página `contacto.html` con formulario que incluye:
  - Nombre (alfanumérico, mínimo 3 caracteres)
  - Correo electrónico (formato válido)
  - Mensaje (mínimo 6 caracteres)
- Al enviar el formulario, se realiza la validación y se abre la herramienta de correo electrónico predeterminada usando `mailto:`.

## Tecnologías

- HTML5
- CSS3 (Flexbox)
- JavaScript ES5 (`'use strict'`, sin `let`, `const`, ni arrow functions)
- LocalStorage
- Github Pages

## Estructura

- `index.html`: juego Simon Says
- `contacto.html`: formulario de contacto
- `css/reset.css`: normalización de estilos
- `css/estilos.css`: estilos principales del sitio
- `js/juego.js`: lógica del juego y ranking
- `js/contacto.js`: validaciones y envío del formulario de contacto
