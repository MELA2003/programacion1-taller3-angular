import { Component, inject, OnInit, signal } from '@angular/core';
import { Router, RouterLink } from '@angular/router';

import { Producto } from '../../models/producto';
import { ProductosApiService } from '../../services/productos-api';

@Component({
  selector: 'app-productos-api',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './productos-api.html',
  styleUrl: './productos-api.css'
})
export class ProductosApi implements OnInit {

  private servicio = inject(ProductosApiService);
  private router = inject(Router);

  // SEÑALES DE ANGULAR
  productos = signal<Producto[]>([]);
  cargando = signal(true);
  error = signal('');
  eliminando = signal<number | null>(null);

  // AL ABRIR LA PÁGINA, CONSULTAR LOS PRODUCTOS
  ngOnInit(): void {
    this.cargarProductos();
  }

  // GET: LISTAR PRODUCTOS DE FASTAPI
  cargarProductos(): void {

    this.cargando.set(true);
    this.error.set('');

    this.servicio.listar().subscribe({

      next: (datos) => {
        this.productos.set(datos);
        this.cargando.set(false);
      },

      error: (err) => {
        console.error('Error al consultar FastAPI:', err);

        this.error.set('No se pudieron cargar los productos.');
        this.cargando.set(false);
      }

    });
  }

  // ABRIR FORMULARIO DE EDICIÓN
  editar(id: number): void {
    this.router.navigate(['/productos-api/editar', id]);
  }

  // DELETE: ELIMINAR PRODUCTO EN SQLITE
  eliminar(id: number): void {

    const confirmar = confirm(
      '¿Estás seguro de que deseas eliminar este producto?'
    );

    if (!confirmar) {
      return;
    }

    if (this.eliminando() !== null) {
      return;
    }

    this.eliminando.set(id);
    this.error.set('');

    this.servicio.eliminar(id).subscribe({

      next: () => {

        this.eliminando.set(null);

        // ACTUALIZAR EL LISTADO DESDE FASTAPI
        this.cargarProductos();

      },

      error: (err) => {
        console.error('Error al eliminar producto:', err);

        this.error.set(
          'No se pudo eliminar el producto de la base de datos.'
        );

        this.eliminando.set(null);
      }

    });
  }
}
