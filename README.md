# Bitácora del proyecto

### Trabajo realizado

Se creó `js/main.js` para declarar las variables del perfil (datos constantes y datos que pueden cambiar) y mostrar en la consola una tarjeta de presentación con esos valores. También se agregó una tabla con cada dato y su tipo, usando `console.table()`. El archivo quedó enlazado desde `index.html` con `defer`, para que el navegador lo ejecute al cargar la página.

### Evidencia

La captura muestra la página del portafolio y la consola del navegador con la tarjeta de presentación y la tabla de variables:

![Página y resultados de la consola](img/captura_console.png)

### Cómo se probó

Se abrió `index.html` en el navegador mediante el servidor local de VS Code (Live Server) y se revisó la pestaña **Console** de las herramientas de desarrollador. Se comprobó que aparecieran los datos del perfil y la tabla con sus tipos de dato, sin errores de ejecución. Adicionalmente, se verificó en la pestaña de network que su status estuviera en 200. 
