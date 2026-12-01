
# Taller 3 - CRUD completo en Angular y decoradores

## Descripción

Aplicación web de inventario de productos desarrollada con Angular

El proyecto permite administrar productos mediante operaciones CRUD
(Crear, Leer, Actualizar y Eliminar), utilizando componentes,
servicios, rutas, formularios y decoradores de Angular.

La información se almacena en localStorage, por lo que los productos
se conservan al actualizar la página.

## Funcionalidades

### CRUD de productos

- Registrar nuevos productos.
- Visualizar el listado de productos.
- Consultar el detalle de cada producto.
- Editar productos existentes.
- Eliminar productos mediante confirmación.

### Búsqueda y filtros

- Buscar productos por nombre.
- Filtrar productos por categoría.
- Ordenar productos por precio de menor a mayor.
- Ordenar productos por precio de mayor a menor.

### Validaciones

- Verificar los campos obligatorios.
- Impedir precios negativos o iguales a cero.
- Impedir cantidades de stock negativas.
- Evitar nombres de productos duplicados.

## Conceptos de Angular utilizados

- Componentes standalone.
- Decorador @Component.
- Decorador @Injectable.
- Decorador @Input.
- Decorador @Output.
- Servicios e inyección de dependencias.
- Enrutamiento con RouterLink.
- Formularios reactivos y sus validaciones.
- Enlace de datos con ngModel.
- Directivas de control de flujo @if y @for.

## Instalación

### 1. Clonar el repositorio

git clone URL_DEL_REPOSITORIO

### 2. Ingresar al proyecto

cd inventario-p1

### 3. Instalar las dependencias

npm install

### 4. Ejecutar la aplicación

ng serve --open

### 5. Abrir en el navegador

http://localhost:4200

## Compilación

Para comprobar que el proyecto compile correctamente:

npm run build

## Almacenamiento

Los datos se almacenan en localStorage.
