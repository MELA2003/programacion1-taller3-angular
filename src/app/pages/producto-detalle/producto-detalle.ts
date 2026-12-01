import { Component, inject } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { ProductosService } from '../../services/productos';

@Component({
  selector: 'app-producto-detalle',
  standalone: true,
  imports: [RouterLink],
  template: `
    @if (producto) {
      <h2>{{ producto.nombre }}</h2>
      <p>Categoría: {{ producto.categoria }}</p>
      <p>Precio: USD {{ producto.precio }}</p>
      <p>Stock: {{ producto.stock }}</p>
    } @else { <p>Producto no encontrado.</p> }
    <a routerLink="/productos">Volver</a>
  `
})

export class ProductoDetalle {
  //OBTENER LA RUTA Y EL SERVICIO
  private ruta = inject(ActivatedRoute);
  private servicio = inject(ProductosService);

  //OBTENER EL ID DESDE LA URL
  id = Number(this.ruta.snapshot.paramMap.get('id'));

  //BUSCAR EL PRODUCTO POR SU ID
  producto = this.servicio.buscar(this.id);
}