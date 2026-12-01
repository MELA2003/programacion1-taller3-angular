
import { Injectable } from '@angular/core';
import { Producto, ProductoEntrada } from '../models/producto';
import { environment } from '../../environments/environment';

// @Injectable permite compartir una instancia entre páginas.
@Injectable({providedIn: 'root' })
export class ProductosService { 
  // CLAVE PARA GUARDAR LOS PRODUCTOS
  private readonly clave = environment.storageKey;

  // Productos de ejemplo para el primer arranque.
  private iniciales: Producto[] = [
    { id: 1, nombre: 'Laptop', categoria: 'Computadoras', precio: 750, stock: 10 },
    { id: 2, nombre: 'Mouse', categoria: 'Perifericos', precio: 18, stock: 3 },
    { id: 3, nombre: 'Teclado', categoria: 'Perifericos', precio: 30, stock: 15 },
    { id: 4, nombre: 'Monitor', categoria: 'Computadoras', precio: 190, stock: 4 },
    { id: 5, nombre: 'Router', categoria: 'Redes', precio: 65, stock: 8 },
    
    // ACCESORIOS
    { id: 6, nombre: 'Audífonos', categoria: 'Accesorios', precio: 35, stock: 10 },
    { id: 7, nombre: 'Webcam', categoria: 'Accesorios', precio: 45, stock: 7 },
    { id: 8, nombre: 'Micrófono', categoria: 'Accesorios', precio: 55, stock: 3 },
    { id: 9, nombre: 'Cable HDMI', categoria: 'Accesorios', precio: 12, stock: 20 },
    { id: 10, nombre: 'Memoria USB', categoria: 'Accesorios', precio: 15, stock: 14 },
    
    // ALMACENAMIENTO
    { id: 11, nombre: 'Disco SSD', categoria: 'Almacenamiento', precio: 85, stock: 6 },
    { id: 12, nombre: 'Disco HDD', categoria: 'Almacenamiento', precio: 60, stock: 9 },
    { id: 13, nombre: 'Tarjeta SD', categoria: 'Almacenamiento', precio: 20, stock: 12 },
    { id: 14, nombre: 'Disco externo', categoria: 'Almacenamiento', precio: 110, stock: 5 },
    { id: 15, nombre: 'Pendrive 128GB', categoria: 'Almacenamiento', precio: 28, stock: 18 }
  ];

  constructor() {
    //Se ejecuta al crear el servicio por primera vez.
    if (localStorage.getItem(this.clave) === null) {
      this.guardar(this.iniciales);
    }
  }

  // GUARDAR PRODUCTOS
  private guardar(productos: Producto[]): void {
    localStorage.setItem(this.clave, JSON.stringify(productos));
  }

  // LISTAR PRODUCTOS
  listar(): Producto[] {
    const texto = localStorage.getItem(this.clave);
    return texto ? JSON.parse(texto) as Producto[] : [];
  }

  // BUSCAR PRODUCTO POR ID
  buscar(id: number): Producto | undefined {
    return this.listar().find(p => p.id === id);
  }

  // CREAR PRODUCTO
  crear(datos: ProductoEntrada): Producto {
    const productos = this.listar();
    const id = Math.max(0, ...productos.map(p => p.id)) + 1;
    const nuevo: Producto = { id, ...datos };
    productos.push(nuevo);
    this.guardar(productos);
    return nuevo;
  }

  // ACTUALIZAR PRODUCTO
  actualizar(id: number, datos: ProductoEntrada): boolean {
    const productos = this.listar();
    const posicion = productos.findIndex(p => p.id === id);
    if (posicion === -1) {return false;}
    productos[posicion] = { id, ...datos };
    this.guardar(productos);
    return true;
  }

  // ELIMINAR PRODUCTO
  eliminar(id: number): boolean {
    const productos = this.listar();
    const restantes = productos.filter(p => p.id !== id);
    if (restantes.length === productos.length) {return false;}
    this.guardar(restantes);
    return true;
  }
}
