import { Component, AfterViewInit } from '@angular/core';
import { yellowSubmarine, changeSize, countWords, addImage } from './funcions.js';

@Component({
  selector: 'app-root',
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App implements AfterViewInit {

  ngAfterViewInit(): void {

    // Ejercicio 1
    let texto = document.getElementById('texto');

    if (texto) {
      texto.innerText = texto.innerText.toUpperCase();
    }

    // Ejercicio 2
    let url = document.getElementById('url');

    if (url) {
      url.innerText = document.URL;
    }

    // Ejercicio 3
    yellowSubmarine('titulo');

    // Ejercicio 4
    changeSize('tabla');

    // Ejercicio 6
    countWords('parrafo');

    // Ejercicio 7
    addImage();
  }
}
