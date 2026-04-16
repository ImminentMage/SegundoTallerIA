# Segundo Taller IA - CINVESTAV

Sitio web del **2º Taller de Inteligencia Artificial y Aprendizaje Automático para la Medicina de Precisión y de Sistemas**, desarrollado como una landing page informativa para presentar el programa, los temas, las ponencias y la información general del evento.

La página fue realizada en colaboración con el **Dr. Jose Matias Alvarado Mentado**.

## Descripción

La página incluye secciones como:

- portada principal del evento
- descripción general del taller
- temas de interés
- ponentes y charlas
- preguntas frecuentes
- información logística y de contacto

El sitio está construido como una aplicación frontend con **React**, **TypeScript** y **Vite**, con una estética orientada a ciencia, tecnología e inteligencia artificial.

## Demo

Demo disponible en:

- http://62.72.27.188:8083
- URL objetivo institucional: `https://cinvestav.mx/Tallerdeinteligenciaartificialyaprendizajeautomáticoparalamedicinadeprecisiónydesistemas`

## Tecnologías

- React 18
- TypeScript
- Vite
- Tailwind CSS
- componentes UI basados en Radix
- iconografía con Lucide

## Estructura general

- `src/app`: composición principal de la aplicación y secciones de la página
- `src/app/components`: componentes visuales y secciones del landing
- `src/styles`: estilos globales, tema y tipografías
- `public`: recursos públicos del proyecto
- `Ponentes` y `src/imports`: materiales visuales y documentos de apoyo utilizados como referencia

## Ejecución local

1. Instala las dependencias:

```bash
npm install
```

2. Inicia el servidor de desarrollo:

```bash
npm run dev
```

3. Para generar la versión de producción:

```bash
npm run build
```

Si el sitio se va a publicar en una subruta, compílalo indicando `BASE_PATH`.

Para este caso:

```bash
$env:BASE_PATH="/Tallerdeinteligenciaartificialyaprendizajeautomáticoparalamedicinadeprecisiónydesistemas/"; npm run build
```

Esto hace que los archivos compilados en `dist/` apunten correctamente a:

- `/Tallerdeinteligenciaartificialyaprendizajeautomáticoparalamedicinadeprecisiónydesistemas/assets/...`
- `/Tallerdeinteligenciaartificialyaprendizajeautomáticoparalamedicinadeprecisiónydesistemas/favicon-cinvestav.png`

## Publicación en `cinvestav.mx`

Para dejar de usar `http://62.72.27.188:8083`, hacen falta dos cosas:

1. Configurar en el servidor web de `cinvestav.mx` la ruta:
   `/Tallerdeinteligenciaartificialyaprendizajeautomáticoparalamedicinadeprecisiónydesistemas/`
2. Subir ahí el contenido generado dentro de `dist/`

Opciones comunes de publicación:

- `Nginx` o `Apache` sirviendo la carpeta `dist/` directamente en esa ruta
- un `reverse proxy` desde `cinvestav.mx` hacia el VPS actual `62.72.27.188:8083`

La opción más limpia para este proyecto es servir los archivos estáticos de `dist/` directamente desde `cinvestav.mx`.

## Estado del proyecto

Actualmente el repositorio contiene la base del sitio informativo del taller y puede seguir evolucionando con más detalles de registro, agenda final, sedes y materiales complementarios.
