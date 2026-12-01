import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';

import { Producto } from '../../models/producto';
import { ProductosService } from '../../services/productos';
import { ProductoTarjeta } from '../../components/producto-tarjeta/producto-tarjeta';

@Component({
  selector: 'app-productos',
  standalone: true,
  imports: [FormsModule, RouterLink, ProductoTarjeta],
  templateUrl: './productos.html'
})

export class Productos {
  //INYECTAR EL SERVICIO Y EL ROUTER
  private servicio = inject(ProductosService);
  private router = inject(Router);
  //ARREGLO DE PRODUCTOS
  productos: Producto[] = [];

  //TEXTO PARA FILTRAR PRODUCTOS
  filtro = '';
  categoriaSeleccionada = 'Todas';
  ordenPrecio = 'ninguno';

  //CARGAR PRODUCTOS AL INICIAR LA PÁGINA
  constructor() { this.recargar(); }

  //OBTENER PRODUCTOS DESDE EL SERVICIO
  recargar(): void { this.productos = this.servicio.listar(); }
  
  // Filtrado con arreglos y condicionales.
  
get visibles(): Producto[] {
  const texto = this.filtro.toLowerCase().trim();

  // FILTRAR POR NOMBRE Y CATEGORÍA
  const resultado = this.productos.filter(p => {
    const coincideNombre =
      p.nombre.toLowerCase().includes(texto);

    const coincideCategoria =
      this.categoriaSeleccionada === 'Todas' ||
      p.categoria === this.categoriaSeleccionada;

    return coincideNombre && coincideCategoria;
  });

  // ORDENAR POR PRECIO
  if (this.ordenPrecio === 'ascendente') {
    return resultado.sort((a, b) => a.precio - b.precio);
  }

  if (this.ordenPrecio === 'descendente') {
    return resultado.sort((a, b) => b.precio - a.precio);
  }

  return resultado;
}


  //CALCULAR EL VALOR TOTAL DEL INVENTARIO
  get valorTotal(): number {
    return this.productos.reduce((a, p) => a + p.precio * p.stock, 0);
  }

  get productosStockBajo(): number {
    return this.productos.filter(p => p.stock < 5).length;
  }


  //IR AL FORMULARIO PARA EDITAR
  irEditar(id: number): void {
    this.router.navigate(['/productos/editar', id]);
  }

  //ELIMINAR UN PRODUCTO
  eliminar(id: number): void {
    if (!confirm('¿Eliminar este producto?')) return;
    this.servicio.eliminar(id);
    
    //ACTUALIZAR LA LISTA
    this.recargar();
  }
}
