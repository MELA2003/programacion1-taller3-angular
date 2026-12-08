import { Routes } from '@angular/router';

import { Inicio } from './pages/inicio/inicio';
import { Productos } from './pages/productos/productos';
import { ProductoFormulario } from './pages/producto-formulario/producto-formulario';
import { ProductoDetalle } from './pages/producto-detalle/producto-detalle';
import { ProductosApi } from './pages/productos-api/productos-api';

export const routes: Routes = [ 
    { path: '', component: Inicio },
    { path: 'productos', component: Productos },
    { path: 'productos/nuevo', component: ProductoFormulario },
    { path: 'productos/editar/:id', component: ProductoFormulario },
    { path: 'productos/:id', component: ProductoDetalle },
    { path: 'productos-api', component: ProductosApi },
    { path: 'productos-api/nuevo', component: ProductoFormulario },
    { path: 'productos-api/editar/:id', component: ProductoFormulario },
    { path: '**', redirectTo: '' }
];