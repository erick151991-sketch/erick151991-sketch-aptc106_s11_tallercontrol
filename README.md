# TallerControl Movil

Prototipo movil de **TallerControl**, construido con **Ionic React** y
**Capacitor**, que es un framework de desarrollo hibrido: el mismo codigo se
publica como aplicacion web y se empaqueta como aplicacion nativa de Android
y de iOS.

Asignatura: APTC106 Taller de Desarrollo Web y Movil, Universidad Andres
Bello. Semana 11, Sumativa 4. Integrantes: Eric Amigo, Luis Almarza Aguilera y Nicolas
Tobar Gonzalez.

## Aplicacion desplegada

https://erick151991-sketch.github.io/erick151991-sketch-aptc106_s11_tallercontrol/

Credenciales de demostracion: `jefetaller` / `taller2026`. Tambien existe un
acceso sin conexion, en modo de solo lectura, para revisar el prototipo sin
levantar el servicio web.

## Que resuelve esta version

El prototipo de la semana 9 construia las vistas y la navegacion, pero los
filtros y el formulario no operaban sobre los datos. Esta version cierra esa
brecha:

| Funcion | Semana 9 | Semana 11 |
|---------|----------|-----------|
| Navegacion entre las siete vistas | Si | Si |
| Ingreso con validacion de credenciales | No | Si |
| Busqueda de ordenes por folio, patente, mecanico o motivo | No | Si |
| Filtro por estado | Cambiaba de color | Filtra de verdad |
| Alta de una orden nueva | No | Si, con validacion |
| Cambio de estado de una orden | No | Si |
| Busqueda en vehiculos y en clientes | No | Si |
| Resumen de ordenes por estado | No | Si |
| Sincronizacion con el servicio web de Django | No | No, queda planificada |

## Estructura del proyecto

```
.
├── src/
│   ├── main.tsx            Punto de entrada y hojas de estilo de Ionic
│   ├── App.tsx             Rutas y barra de pestanas inferior
│   ├── estado.tsx          Estado compartido: sesion y ordenes
│   ├── datos.ts            Datos de demostracion y tipos del dominio
│   ├── theme/variables.css Tema del proyecto
│   └── paginas/            Las siete vistas de la aplicacion
├── docs/                   Salida de la compilacion, publicada en Pages
├── capacitor.config.ts     Configuracion de Capacitor
├── vite.config.ts          Configuracion de la compilacion
├── COMPILAR.bat            Instala dependencias y compila, en Windows
└── VISTA_PREVIA.bat        Levanta la vista previa local
```

## Requisitos

- Node.js 18 o superior
- npm
- Un navegador actualizado

Para generar los proyectos nativos se necesita ademas Android Studio para
Android y Xcode sobre macOS para iOS.

## Pasos para ejecutar el proyecto en un sistema externo

1. Clonar el repositorio y entrar a la carpeta:

   ```
   git clone https://github.com/erick151991-sketch/erick151991-sketch-aptc106_s11_tallercontrol
   cd aptc106_s11_tallercontrol
   ```

2. Instalar las dependencias:

   ```
   npm install
   ```

3. Levantar el servidor de desarrollo, con recarga automatica:

   ```
   npm run dev
   ```

   y abrir `http://localhost:5173/`.

4. Compilar la version de produccion. La salida queda en `docs/`, que es la
   carpeta que publica GitHub Pages:

   ```
   npm run build
   ```

5. Revisar localmente la version compilada:

   ```
   npm run preview
   ```

En Windows los pasos 2 y 4 se resuelven con doble clic en `COMPILAR.bat`, y
el paso 5 con doble clic en `VISTA_PREVIA.bat`.

## Empaquetado nativo con Capacitor

La misma compilacion que se publica en la web es la que Capacitor copia
dentro de los proyectos nativos:

```
npm install @capacitor/android @capacitor/ios
npx cap add android
npx cap add ios
npm run build
npx cap sync
npx cap open android
```

El identificador de la aplicacion es `cl.unab.aptc106.tallercontrol` y el
nombre visible es TallerControl, ambos definidos en `capacitor.config.ts`.
Las carpetas `android/` y `ios/` no se versionan porque las genera el propio
comando `cap add`.

## Decisiones tecnicas

- **Ionic React en lugar de HTML plano.** La pauta pide un framework hibrido.
  Ionic aporta los componentes con comportamiento nativo y Capacitor es la
  capa que permite empaquetar para Android y iOS sin reescribir la interfaz.
- **Enrutador por hash.** La aplicacion se publica como sitio estatico en
  GitHub Pages, donde recargar sobre una ruta como `/ordenes` devolveria un
  error 404 porque ese archivo no existe en el servidor. El enrutador por
  hash mantiene toda la navegacion del lado del navegador.
- **Estado en memoria con Context de React.** Permite que el formulario y el
  listado compartan los mismos datos sin instalar una libreria de estado
  adicional. Cuando se conecte el servicio web, solo cambia `estado.tsx`.
- **Salida de la compilacion en `docs/`.** GitHub Pages publica esa carpeta
  directamente desde la rama principal, de modo que no hace falta una rama
  aparte ni un flujo de integracion continua.

## Estado del prototipo

Los datos son los mismos que carga el comando `cargar_datos` del servicio web
de TallerControl construido en la semana 6, pero viven en el navegador: lo
que se crea en el prototipo no se guarda en la base de datos del servicio y
se pierde al recargar la pagina. La sincronizacion con la API de Django es el
paso siguiente del proyecto.

## Licencia

Trabajo academico. Se publica para la revision de la asignatura APTC106.
