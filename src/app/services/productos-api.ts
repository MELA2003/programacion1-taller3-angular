
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, map } from 'rxjs';

import { Producto } from '../models/producto';

// ESTRUCTURA QUE DEVUELVE FASTAPI
interface ProductoApi {
  id: number;
  Nombre: string;
  Precio: number;
  Categoria: string;
  Stock: number;
}

interface ProductoCrearApi {
  Nombre: string;
  Categoria: string;
  Precio: number;
  Stock: number;
}

@Injectable({
  providedIn: 'root'
})
export class ProductosApiService {

  private http = inject(HttpClient);

  private apiUrl = 'http://127.0.0.1:8000/productos';

  // CONSULTAR LOS PRODUCTOS DE FASTAPI
  listar(): Observable<Producto[]> {

    return this.http.get<ProductoApi[]>(this.apiUrl).pipe(

      // CONVERTIR LOS CAMPOS DE FASTAPI A ANGULAR
      map(productos => productos.map(p => ({
        id: p.id,
        nombre: p.Nombre,
        precio: p.Precio,
        categoria: p.Categoria,
        stock: p.Stock
      })))

    );
  }

  // REGISTRAR UN PRODUCTO EN FASTAPI
  crear(producto: Omit<Producto, 'id'>): Observable<ProductoApi> {

    const datos: ProductoCrearApi = {
      Nombre: producto.nombre,
      Categoria: producto.categoria,
      Precio: producto.precio,
      Stock: producto.stock
    };

    return this.http.post<ProductoApi>(
      this.apiUrl,
      datos
    );
  }

}
