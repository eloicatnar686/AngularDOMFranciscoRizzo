import { Component, AfterViewInit } from '@angular/core';

@Component({
  selector: 'app-root',
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App implements AfterViewInit {

  ngAfterViewInit(): void {

    let texto = document.getElementById('texto');

    if (texto) {
      texto.innerText = texto.innerText.toUpperCase();
    }

  }
}
