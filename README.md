# 🔴 Conecta 4 - JavaScript Game

Un juego de estrategia clásico "Conecta 4" desarrollado con tecnologías web estándar.
Este proyecto demuestra el manejo del DOM, lógica de algoritmos para detección de victorias y diseño responsivo.

## 🚀 Características

- **Interfaz Fluida:** Transiciones suaves y feedback visual para cada movimiento.
- **Diseño Responsivo:** Adaptado para jugar en escritorio y dispositivos móviles.
- **Lógica de Juego:** Implementación de algoritmos para verificar victorias horizontales, verticales y diagonales.
- **Reset Instantáneo:** Funcionalidad para reiniciar la partida o los marcadores sin recargar la página.

## 🛠️ Tecnologías Usadas

- **HTML5:** Estructura semántica del tablero.
- **CSS3:** Estilo moderno y animaciones de las fichas.
- **JavaScript (Vanilla):** Motor de lógica del juego y manipulación dinámica de la interfaz.

## 🎮 Cómo Jugar

1. Prueba la [demo aqui](https://cuackzoide.github.io/Conecta-4/)
2. El mensaje superior indica dinamicamente que jugador está en turno.
3. Haz click en algún lugar del fichero, la ficha caerá en dicha columna hasta la última fila disponible.
4. Automaticamente es turno del otro jugador, cambiaran el mensaje superior y el color de la ficha.
5. El objetivo es colocar 4 fichas del mismo jugador en linea recta (vertical, horizontal o diagonales).
6. Se detendra el juego en caso de victoria y se sumará un punto en el marcador inferior.
7. El jugador vencedor puede iniciar una nueva partida haciendo click donde quiera realizar su primera jugada.
8. En cualquier momento se puede reiniciar una partida con el boton inferior "reiniciar partida".
9. De la misma forma, se puede reiniciar el marcador de victorias con el boton inferior "reiniciar marcadores".

## 📂 Estructura del Proyecto

El proyecto sigue una organización limpia separando la lógica, los estilos y los recursos:

- **assets/**: Carpeta contenedora de recursos estáticos.
  - **CSS/**: Contiene `style.css` (estilos y diseño responsivo).
  - **JS/**: Contiene `script.js` (lógica del juego y motor de validación).
- **index.html**: Punto de entrada principal y estructura del DOM.
- **README.md**: Documentación del proyecto.

## 🖋️ Autor

- **Cuackzoide** - [GitHub Profile](https://github.com/Cuackzoide)
