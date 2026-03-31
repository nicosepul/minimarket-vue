# Web Ventas Colun (Vue + Tailwind)

Proyecto Vue 3 con Vite y TailwindCSS para mostrar productos de venta en un catalogo responsive.

## Requisitos

- Node.js 18 o superior
- npm

## Ejecutar local

1. Instalar dependencias:

   npm install

2. Iniciar modo desarrollo:

   npm run dev

3. Compilar para produccion:

   npm run build

## Subir a GitHub

1. Crear un repositorio vacio en GitHub (sin README).
2. En la carpeta del proyecto, ejecutar:

   git init
   git add .
   git commit -m "feat: proyecto inicial vue catalogo colun"
   git branch -M main
   git remote add origin https://github.com/TU-USUARIO/TU-REPO.git
   git push -u origin main

## Publicar en GitHub Pages (automatico)

Este proyecto ya incluye el workflow en .github/workflows/deploy.yml.

1. En GitHub, entrar a Settings > Pages.
2. En Build and deployment, seleccionar Source: GitHub Actions.
3. Hacer push a main.
4. Esperar que termine el workflow Deploy to GitHub Pages.

La URL final quedara en la seccion de Pages del repositorio.

## Publicar manualmente (alternativa)

Tambien puedes publicar manual usando el script:

npm run deploy

Este comando sube la carpeta dist a la rama gh-pages usando el paquete gh-pages.
