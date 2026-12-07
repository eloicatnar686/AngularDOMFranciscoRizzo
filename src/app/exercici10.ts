import { Injectable } from '@angular/core';
import { Llibre } from './llibre';

@Injectable({
  providedIn: 'root'
})
export class Exercici10 {

  texto: string = '';

  setTexto(texto: string): void {
    this.texto = texto;
  }

  getTexto(): string {
    return this.texto;
  }

  // Ejercicio 12

  llibre: Llibre = new Llibre(
    'Aprender Angular',
    ['Programación', 'JavaScript', 'Desarrollo web']
  );

  getLlibre(): Llibre {
    return this.llibre;
  }

}
