import { Component, OnInit } from '@angular/core';
import { Exercici10 } from '../exercici10';
import { Llibre } from '../llibre';

@Component({
  selector: 'app-segon-ex10',
  imports: [],
  templateUrl: './segon-ex10.html',
  styleUrl: './segon-ex10.css'
})
export class SegonEx10 implements OnInit {

  texto: string = '';
  llibre!: Llibre;

  constructor(private servicio: Exercici10) {}

  ngOnInit(): void {
    this.texto = this.servicio.getTexto();
    this.llibre = this.servicio.getLlibre();
  }

}
