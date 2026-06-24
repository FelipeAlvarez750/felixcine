# FELIXCINE

FELIXCINE es una landing page responsive para una plataforma ficticia de streaming. El proyecto esta pensado como pieza de portfolio frontend: combina una interfaz visual de cine, animaciones suaves, tarjetas dinamicas, carrusel de series, secciones promocionales y un sistema centralizado para administrar imagenes.

## Vista general

- Hero responsive con texto, estadisticas animadas y posters destacados.
- Navbar sticky con menu hamburguesa en pantallas pequenas.
- Grilla dinamica de peliculas generada con JavaScript.
- Carrusel de series usando Swiper.
- Animaciones de entrada con AOS.
- Iconos con Lucide.
- Archivo `js/media.js` para centralizar las imagenes del sitio.
- Diseno adaptable para escritorio, tablet y movil.

## Tecnologias

- HTML5
- CSS3
- JavaScript
- Swiper.js
- AOS
- Lucide Icons

## Estructura

```text
Cinemax/
├── css/
│   └── style.css
├── js/
│   ├── media.js
│   └── main.js
├── index.html
└── README.md
```

## Imagenes

Las imagenes se configuran desde:

```text
js/media.js
```

Puedes usar URLs externas o rutas locales. Por ejemplo:

```js
Oppenheimer: 'assets/img/oppenheimer.webp'
```

Si quieres usar imagenes locales, crea una carpeta como:

```text
assets/img/
```

y reemplaza las URLs dentro de `js/media.js`.

## Como ejecutar

Este proyecto es estatico. Puedes abrir `index.html` directamente en el navegador o usar una extension como Live Server.

Con Python instalado:

```bash
python -m http.server 5500
```

Luego abre:

```text
http://localhost:5500
```

## Publicacion en GitHub Pages

1. Crea un repositorio en GitHub, por ejemplo `felixcine`.
2. Sube este proyecto al repositorio.
3. En GitHub, entra a `Settings > Pages`.
4. En `Build and deployment`, selecciona la rama principal.
5. Guarda los cambios y espera a que GitHub genere la URL publica.

## Autor

Felipe Alvarez  
GitHub: https://github.com/FelipeAlvarez750
