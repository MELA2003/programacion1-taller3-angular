
import { Component, inject, signal } from '@angular/core';
import {
  FormControl,
  FormGroup,
  ReactiveFormsModule,
  Validators
} from '@angular/forms';

import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { ProductosService } from '../../services/productos';
import { ProductosApiService } from '../../services/productos-api';

@Component({
  selector: 'app-producto-formulario',
  standalone: true,
  imports: [ReactiveFormsModule, RouterLink],
  templateUrl: './producto-formulario.html'
})
export class ProductoFormulario {

  private servicioLocal = inject(ProductosService);
  private servicioApi = inject(ProductosApiService);
  private ruta = inject(ActivatedRoute);
  private router = inject(Router);

  // DETERMINAR SI TRABAJAMOS CON FASTAPI
  esApi = this.router.url.startsWith('/productos-api/');

  id = Number(this.ruta.snapshot.paramMap.get('id'));
  editando = this.id > 0;

  error = '';
  guardando = signal(false);

  formulario = new FormGroup({
    nombre: new FormControl('', {
      nonNullable: true,
      validators: [Validators.required, Validators.minLength(2)]
    }),

    categoria: new FormControl('', {
      nonNullable: true,
      validators: [Validators.required]
    }),

    precio: new FormControl(1, {
      nonNullable: true,
      validators: [
        Validators.required,
        Validators.min(0.01)
      ]
    }),

    stock: new FormControl(0, {
      nonNullable: true,
      validators: [
        Validators.required,
        Validators.min(0),
        Validators.pattern(/^\d+$/)
      ]
    })
  });

  constructor() {

    if (!this.editando) {
      return;
    }

    // EDITAR PRODUCTO DE FASTAPI
    if (this.esApi) {
      this.servicioApi.buscar(this.id).subscribe({
        next: (producto) => {
          this.formulario.patchValue(producto);
        },
        error: () => {
          this.error = 'No se pudo consultar el producto.';
        }
      });

      return;
    }

    // EDITAR PRODUCTO LOCAL
    const producto = this.servicioLocal.buscar(this.id);

    if (producto) {
      this.formulario.patchValue(producto);
    } else {
      this.error = 'El producto no existe.';
    }
  }

  guardar(): void {

    if (this.formulario.invalid || this.guardando() || this.error) {
      this.formulario.markAllAsTouched();
      return;
    }

    const datos = this.formulario.getRawValue();

    // REGISTRAR O EDITAR EN FASTAPI
    if (this.esApi) {
      this.guardando.set(true);

      const solicitud = this.editando
        ? this.servicioApi.actualizar(this.id, datos)
        : this.servicioApi.crear(datos);

      solicitud.subscribe({
        next: () => {
          this.guardando.set(false);
          this.router.navigate(['/productos-api']);
        },
        error: (err) => {
          console.error('Error al guardar en FastAPI:', err);

          this.error = err.status === 409
            ? 'Ya existe un producto con ese nombre.'
            : 'No se pudo guardar el producto en la base de datos.';

          this.guardando.set(false);
        }
      });

      return;
    }

    // CONSERVAR EL CRUD ORIGINAL EN LOCALSTORAGE
    const nombreNuevo = datos.nombre.trim().toLowerCase();

    const existe = this.servicioLocal.listar().some(producto =>
      producto.nombre.trim().toLowerCase() === nombreNuevo &&
      producto.id !== this.id
    );

    if (existe) {
      this.error = 'Ya existe un producto con ese nombre.';
      return;
    }

    if (this.editando) {
      this.servicioLocal.actualizar(this.id, datos);
    } else {
      this.servicioLocal.crear(datos);
    }

    this.router.navigate(['/productos']);
  }
}
