import { Component } from '@angular/core';
import { BuscadorPalabras } from './buscador-palabras/buscador-palabras';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [BuscadorPalabras],
  template: `<app-buscador-palabras></app-buscador-palabras>`,
})

export class App {}
