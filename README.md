# Comunidad Inteligente

Portal vecinal en versión móvil. Está hecho con HTML5, CSS3 y JavaScript puro, y replica las pantallas del diseño de Figma.

## Cómo abrirlo

1. Descomprime el archivo `Proyecto_Semestral_Completo.zip`.
2. Abre la carpeta `Comunidad_Inteligente` en VS Code.
3. Haz doble clic en `index.html` **o** usa la extensión *Live Server* y pulsa "Open with Live Server".

No necesita servidor ni base de datos: todo corre en el navegador.

## Diseño responsivo (computadora y celular)

- **En computadora** (ancho de 900 px o más): menú horizontal arriba, varias columnas y el contenido centrado.
- **En celular** (menos de 900 px): menú de hamburguesa y barra de navegación inferior, con una sola columna.

Para ver el formato celular desde una computadora, reduce el ancho de la ventana por debajo de 900 px, o pulsa F12 y activa el modo de dispositivo (el icono de celular).

## Acceso de demostración

- **Vecino:** pantalla "Iniciar sesión" (`login.html`). Cualquier correo válido y una contraseña de al menos 6 caracteres. Es solo demostración, no hay autenticación real.
- **Administrador:** `admin/index.html`. Usuario `admin`, contraseña `admin123`. Las credenciales están en `js/config.js` (`CI.config.adminUsuario` y `CI.config.adminClave`) y conviene cambiarlas antes de entregar.

## Estructura de carpetas

```
Comunidad_Inteligente/
├── index.html            Bienvenida (pantalla 01)
├── opcion.html           Elegir opción (pantalla 02)
├── login.html            Iniciar sesión (pantalla 03)
├── inicio.html           Inicio (pantalla 04)
├── novedades.html        Novedades
├── reuniones.html        Reuniones y comités
├── servicios.html        Servicios
├── recoleccion.html      Recolección de basura
├── reporte.html          Reportar incidencia
├── mapa.html             Mapa de incidencias
├── perfil.html           Perfil
├── tienda.html           Paquetes y productos (carrito)
├── juego.html            Juego de memoria
├── nosotros.html         Nosotros
├── contacto.html         Contacto y preguntas frecuentes
├── admin/
│   ├── index.html        Acceso de administración
│   └── panel.html        Panel: resumen, productos, publicaciones, reportes
├── css/
│   ├── base.css          Variables de color, tipografía y diseño general
│   ├── componentes.css   Botones, tarjetas, formularios, menú, barra inferior, chat
│   ├── paginas.css       Estilos propios de cada pantalla
│   ├── escritorio.css    Diseño para computadora (a partir de 900 px de ancho)
│   └── admin.css         Estilos del panel de administración
└── js/
    ├── config.js         Configuración y utilidades generales (CI.config, CI.utiles)
    ├── datos.js          Datos de ejemplo (publicaciones, productos, preguntas, chatbot)
    ├── almacenamiento.js Guardado en el navegador (CI.almacen)
    ├── validaciones.js   Validación de formularios (CI.validar)
    ├── interfaz.js       Cabecera, menú, barra inferior, avisos y ventanas emergentes
    ├── slider.js         Carrusel de destacados
    ├── chatbot.js        Chat de ayuda por palabras clave
    ├── app.js            Punto de entrada: arranca cada pantalla
    └── (un archivo por pantalla: inicio.js, novedades.js, reuniones.js, ...)
```

Cada pantalla tiene un atributo `data-pagina` en `<body>`. `app.js` usa ese nombre para ejecutar solo el código de esa pantalla.

## Dónde se guardan los datos

Los datos se guardan con `localStorage` del navegador (claves `ci_*`, listadas en `js/config.js`). Por eso son propios de cada navegador: si borras los datos del sitio, vuelven los ejemplos iniciales.

## Cómo cambiar los datos de ejemplo

- Textos, publicaciones, productos, preguntas y respuestas del chat: `js/datos.js`.
- Colores y medidas: variables al inicio de `css/base.css`.

## Pendientes conocidos

- Las fotografías del diseño no se incluyeron; se usan bloques de color como marcador de imagen.
- El logotipo se reemplazó por texto y un emoji porque el archivo original no estaba disponible.
- Los textos marcados como `[Completar …]` (misión, visión, objetivos, integrantes, descripción del proyecto) deben llenarse con la información real.
- El registro, el inicio con Google o Facebook, la recuperación de contraseña, las notificaciones y la configuración no están en el diseño; muestran un aviso de demostración.
