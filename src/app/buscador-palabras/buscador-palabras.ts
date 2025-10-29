import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-buscador-palabras',
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: './buscador-palabras.html',
  styleUrls: ['./buscador-palabras.css']
})
export class BuscadorPalabras {
  oracion = '';
  palabra = '';
  mensaje = '';

 buscar() {
    const palabraTrim = this.palabra?.trim() ?? '';
    if (!palabraTrim) {
      this.mensaje = 'Ingrese una palabra';
      return;
    }

    const encontrada = (this.oracion || '').toLowerCase().includes(palabraTrim.toLowerCase());
    this.mensaje = encontrada ? '✅ palabra encontrada' : '❌ palabra no encontrada';
  }

  limpiar() {
    this.oracion = '';
    this.palabra = '';
    this.mensaje = '';
  }
}