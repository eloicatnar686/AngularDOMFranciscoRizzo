import { Injectable } from '@angular/core';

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
}
