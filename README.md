# Mini-Elements

Mini-Elements es un juego 2D arcade en navegador (HTML/CSS/JS) con estilo pixel y enfoque en partidas rápidas.

## Mejoras incluidas (versión más pro)

- **HUD completo** con puntaje, vida y multiplicador de racha.
- **Loop de juego mejorado** con `delta time` para movimientos más estables.
- **Escalado de dificultad**: más enemigos y más velocidad con el tiempo.
- **Sistema de daño y game over** con mejor puntaje persistente en `localStorage`.
- **Overlay de estado** para inicio, pausa y final de partida.
- **Controles multiplataforma**: teclado + táctil (y click de mouse sobre botones).
- **UI responsive** y separación de estilos en `styles.css`.

## Estructura principal

- `proyecto de maxi/index.html`: layout principal y HUD.
- `proyecto de maxi/styles.css`: diseño visual, responsive y componentes UI.
- `proyecto de maxi/game.js`: lógica del juego, físicas, colisiones, spawning y render.

## Cómo correrlo

1. Abre `proyecto de maxi/index.html` en el navegador.
2. (Opcional recomendado) usa un servidor local:

```bash
python -m http.server 5500
```

Luego entra a:

```text
http://localhost:5500/proyecto%20de%20maxi/index.html
```

## Controles

- Mover: `A / D` o `← / →`
- Saltar: `W / ↑ / Espacio`
- Disparar: `J`
- Pausar: `P`
- Reiniciar: botón en pantalla
