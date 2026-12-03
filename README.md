# Aventura Pokémon (PokéPoly) — web de partida compartida

## 1. Firebase (ya tienes el proyecto "pokepoly")
1. Consola de Firebase > Compilación > **Firestore Database** > Crear base de datos
   (ubicación europea, **modo de prueba**).
2. Las claves ya están en `config.js`. El dinero inicial también (`START_MONEY`).

## 2. Subir a GitHub Pages
1. Crea un repositorio nuevo en GitHub (por ejemplo `pokepoly`), público.
2. Sube **todo el contenido** de esta carpeta (index.html, app.js, store.js, config.js,
   pokes.js, rocket*.png y las carpetas `sprites` e `items`).
   Con "Add file > Upload files" arrastrando todo vale.
3. Settings > Pages > Source: "Deploy from a branch", rama `main`, carpeta `/ (root)`.
4. En un par de minutos tendrás un enlace tipo `https://TU-USUARIO.github.io/pokepoly/`.

## 3. Jugar
Cada jugador abre el enlace, escribe su nombre y el **mismo código de partida**.
Para probar sin conexión: añade `?local=1` al final del enlace.
