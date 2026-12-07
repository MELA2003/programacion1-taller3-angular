
import {Component, inject, OnInit, signal} from '@angular/core';

import { Producto } from '../../models/producto';
import { ProductosApiService } from '../../services/productos-api';

@Component({
  selector: 'app-productos-api',
  standalone: true,
  templateUrl: './productos-api.html',
  styleUrl: './productos-api.css'
})
export class ProductosApi implements OnInit {

  private servicio = inject(ProductosApiService);

  // SEÑALES DE ANGULAR
  productos = signal<Producto[]>([]);
  cargando = signal(true);
  error = signal('');

  ngOnInit(): void {

    console.log('Iniciando consulta a FastAPI...');

    this.servicio.listar().subscribe({

      next: (datos) => {

        console.log('Productos recibidos:', datos);

        this.productos.set(datos);
        this.cargando.set(false);
        this.error.set('');

      },

      error: (err) => {

        console.error('Error al consultar FastAPI:', err);

        this.error.set('No se pudieron cargar los productos.');
        this.cargando.set(false);

      }

    });
  }
}
