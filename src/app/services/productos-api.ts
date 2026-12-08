import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, map } from 'rxjs';

import { Producto } from '../models/producto';

// DATOS QUE DEVUELVE FASTAPI
interface ProductoApi {
  id: number;
  Nombre: string;
  Categoria: string;
  Precio: number;
  Stock: number;
}

// DATOS QUE ENVIAMOS A FASTAPI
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

  // CONVERTIR RESPUESTA DE FASTAPI A ANGULAR
  private convertir(p: ProductoApi): Producto {
    return {
      id: p.id,
      nombre: p.Nombre,
      categoria: p.Categoria,
      precio: p.Precio,
      stock: p.Stock
    };
  }

  // CONVERTIR DATOS DE ANGULAR A FASTAPI
  private preparar(p: Omit<Producto, 'id'>): ProductoCrearApi {
    return {
      Nombre: p.nombre,
      Categoria: p.categoria,
      Precio: p.precio,
      Stock: p.stock
    };
  }

  // GET: CONSULTAR TODOS
  listar(): Observable<Producto[]> {
    return this.http.get<ProductoApi[]>(this.apiUrl).pipe(
      map(datos => datos.map(p => this.convertir(p)))
    );
  }

  // GET: CONSULTAR POR ID
  buscar(id: number): Observable<Producto> {
    return this.http.get<ProductoApi>(
      `${this.apiUrl}/${id}`
    ).pipe(
      map(datos => this.convertir(datos))
    );
  }

  // POST: REGISTRAR
  crear(producto: Omit<Producto, 'id'>): Observable<Producto> {
    return this.http.post<ProductoApi>(
      this.apiUrl,
      this.preparar(producto)
    ).pipe(
      map(datos => this.convertir(datos))
    );
  }

  // PUT: ACTUALIZAR PRODUCTO
  actualizar(
    id: number,
    producto: Omit<Producto, 'id'>
  ): Observable<Producto> {

    return this.http.put<ProductoApi>(
      `${this.apiUrl}/${id}`,
      this.preparar(producto)
    ).pipe(
      map(datos => this.convertir(datos))
    );
  }

  // DELETE: ELIMINAR PRODUCTO
  eliminar(id: number): Observable<{ mensaje: string }> {
    
    return this.http.delete<{ mensaje: string }>(
      `${this.apiUrl}/${id}`
    );
  }
}
