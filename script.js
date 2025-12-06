document.addEventListener('DOMContentLoaded', () => {
    // Variables globales (NO MOVER 😅)
    const FILAS = 6;
    const COLUMNAS = 7;
    // VARIABLES DE ESTADO LÓGICO
    const board = Array(FILAS).fill(0).map(() => Array(COLUMNAS).fill(0)); // Crea una matriz 6x7 (vacia).
    let jugadorActual = 1; // Comienza el ROJO
    let juegoActivo = true;
    let victoriasJ1 = 0; 
    let victoriasJ2 = 0; 

    // CONSTANTES HTML
    const tablero = document.querySelector(".tablero");
    const message = document.querySelector(".message"); 
    const resetBtn = document.querySelector(".reset-btn"); 
    const scoreJ1 = document.querySelector(".score-j1"); 
    const scoreJ2 = document.querySelector(".score-j2"); 
    const resetScoreBtn = document.querySelector(".reset-score-btn");

    // Funciones para mejorar la estetica

    function actualizarMarcador() {
        scoreJ1.innerText = `JUGADOR 1 = ${victoriasJ1}`;
        scoreJ2.innerText = `JUGADOR 2 = ${victoriasJ2}`;
        const ficheros = document.querySelectorAll(".fichero"); 
        ficheros.forEach(fichero => {
        fichero.addEventListener('click', reinicioGlobal);
        })
        // reiniciarPartida() // Permite volver a jugar de inmediato, pero borra la ultima jugada 😐
    };

    function mostrarMensaje(mensaje) {
        message.classList.remove('j1-turn', 'j2-turn'); // Evita cambios inesperados.
        message.innerText = mensaje;
            if (jugadorActual === 1) {
                message.classList.toggle('j1-turn');  // Le da el color del jugador.
            } else {
                message.classList.toggle('j2-turn');
            }
    }
    
    // Bucle que genera los espacios "ficheros" del tablero.
    function generarTablero() {
        for (let r = 0; r < FILAS; r++) { 
            for (let c = 0; c < COLUMNAS; c++) {
                const fichero = document.createElement("div"); 
                fichero.classList.add("fichero"); 
                fichero.dataset.col = c; // Identificador de columna "c"
                fichero.dataset.row = r; // Identificador de fila "r"
                
                const intento = document.createElement("div"); 
                intento.classList.add("intento"); 

                fichero.appendChild(intento); 
                tablero.appendChild(fichero); 
            }
        }
    }

    // Les agrega la actividad a los "ficheros"
    function agregarEventosFicheros() {
        const ficheros = document.querySelectorAll(".fichero"); 
        ficheros.forEach(fichero => {
            fichero.addEventListener('click', manejarClickColumna);
        });
    }

    // función accesoria
    function encontrarFilaDisponible(c) {
        for (let r = FILAS - 1; r >= 0; r--) {
            if (board[r][c] === 0) {
                return r;
            }
        }
        return -1;
    }

    // Actualiza la visualización de la ficha (fila, columna y jugador)
    function actualizarDOM(r, c, jugador) {
        const selector = `.fichero[data-row="${r}"][data-col="${c}"] .intento`;
        const intentoElemento = document.querySelector(selector);
        intentoElemento.classList.add(`jugador${jugador}`);  // Aplicar color del jugador
        intentoElemento.classList.remove('rastreo'); // Evita la animación y fija el color
    }

    // Función de fin del juego (logica de victoria)
    function comprobarVictoria(r, c) {
        const jugador = board[r][c]; 
        const direcciones = [
            [0, 1],   // Horizontal
            [1, 0],   // Vertical
            [1, 1],   // Diagonal \
            [1, -1]   // Diagonal /
        ];

        for (const [dr, dc] of direcciones) {
            let countTotal = 1; 

            // Busqueda negativa 
            for (let i = 1; i < 4; i++) {
                const newR = r - dr * i;
                const newC = c - dc * i;
                
                if (newR >= 0 && newR < FILAS && newC >= 0 && newC < COLUMNAS && board[newR][newC] === jugador) {
                    countTotal++;
                } else {
                    break;
                }
            }

            // Busqueda positiva
            for (let i = 1; i < 4; i++) {
                const newR = r + dr * i;
                const newC = c + dc * i;
                
                if (newR >= 0 && newR < FILAS && newC >= 0 && newC < COLUMNAS && board[newR][newC] === jugador) {
                    countTotal++;
                } else {
                    break;
                }
            }

            if (countTotal >= 4) { // 4 en linea
                return true;       // victoria
            }
        }
        return false;
    }

    // Funciones de juego
    function soltarFicha(columna) {
        const filaDisponible = encontrarFilaDisponible(columna); // Saber donde caera la ficha
        if (filaDisponible === -1) { 
            return;                    // No quedan espacios
        } 

        const r = filaDisponible;
        const c = columna;

        board[r][c] = jugadorActual; // Array de posiciones del jugador

        actualizarDOM(r, c, jugadorActual); // Se muestran los cambios

        if (comprobarVictoria(r, c)) {  // Se comprueba la jugada
            juegoActivo = false;
            
            if (jugadorActual === 1) {
                victoriasJ1++;
            } else {
                victoriasJ2++;
            }
            actualizarMarcador();      // Se cuenta la victoria y reinicia el tablero, ver JS:25
            mostrarMensaje(`¡Jugador ${jugadorActual} ha ganado la RONDA! 🎉`);
            return; 
        }
        const tableroLleno = board[0].every(celda => celda !== 0);     // Comprobar empate
        if (tableroLleno) {
            juegoActivo = false;
            mostrarMensaje("¡Empate! Tablero lleno. 🤝");
            return;
        }
        jugadorActual = (jugadorActual === 1) ? 2 : 1;          // Sigue el juego, cambio de jugador
        mostrarMensaje(`Turno del Jugador ${jugadorActual}`);
    }

    // Funcion que calcula y gestiona la animación al hacer click
    function manejarClickColumna(event) {
        if (!juegoActivo) return; 

        const c = parseInt(event.currentTarget.dataset.col); // obtenemos la columna
        const filaDisponible = encontrarFilaDisponible(c);   // calculamos hasta que fila
        
        if (filaDisponible === -1) { return; }     // sin espacio, se bloquea el intento
        juegoActivo = false;                       // se bloquea el juego mientras dura la animación.
        let r = 0; 
        const INTERVALO_MS = 75;                   // Aqui se puede cambiar la velocidad

        const animationInterval = setInterval(() => {

            const currentSelector = `.fichero[data-row="${r}"][data-col="${c}"] .intento`;
            const intentoElemento = document.querySelector(currentSelector);     // Ingresamos al interior del fichero
            
            if (intentoElemento) {
                intentoElemento.classList.add('rastreo', `jugador${jugadorActual}`); // Aplicamos rastro con color del jugador
            }

            if (r > 0) {
                const prevSelector = `.fichero[data-row="${r - 1}"][data-col="${c}"] .intento`; // Ultimo elemento animado
                const prevElemento = document.querySelector(prevSelector);
                if (prevElemento) {
                    prevElemento.classList.remove('rastreo', `jugador${jugadorActual}`); // Limpiamos la clase rastreo y el color
                }
            }
            if (r === filaDisponible) {
                clearInterval(animationInterval); // Finalizamos la animación
                soltarFicha(c);                   // jugada REAL (LOGICA)
                juegoActivo = true;               // se desbloquea el juego
            } else {
                r++;                              // Mover a la siguiente fila
            }
        }, INTERVALO_MS);   // cambiar en JS:182
    }

    //Función que limpia todo el tablero
    function reiniciarPartida() {
        juegoActivo = true;
        
        for (let r = 0; r < FILAS; r++) {
            for (let c = 0; c < COLUMNAS; c++) {
                board[r][c] = 0;                                       // Tablero logico
            }
        }
        
        const ficheros = document.querySelectorAll(".fichero");
        ficheros.forEach(fichero => {
            fichero.removeEventListener('click', manejarClickColumna); // Listeners
        });
        tablero.innerHTML = '';                                        // Elementos
        
        generarTablero();                                              // Regenerar todo
        agregarEventosFicheros();
        mostrarMensaje(`Turno del Jugador ${jugadorActual}. ¡Nueva Ronda!`);
    };

    function resetearMarcadorTotal() {
        victoriasJ1 = 0;
        victoriasJ2 = 0;
        actualizarMarcador();
        reiniciarPartida();                                            // reiniciamos la partida actual
        mostrarMensaje("Marcadores reiniciados. ¡A jugar!");
    };

    function reinicioGlobal(event) {
        reiniciarPartida();
    };

    //  Inicialización del todo
    generarTablero();
    agregarEventosFicheros();
    actualizarMarcador(); 
    mostrarMensaje(`Turno del Jugador ${jugadorActual}`);
    
    // Configuración de los botones reset
    resetBtn.addEventListener('click', reiniciarPartida);
    resetScoreBtn.addEventListener('click', resetearMarcadorTotal);
});