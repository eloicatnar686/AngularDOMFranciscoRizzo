import { Component, OnInit } from '@angular/core';
import { Exercici10 } from '../exercici10';

@Component({
  selector: 'app-segon-ex10',
  imports: [],
  templateUrl: './segon-ex10.html',
  styleUrl: './segon-ex10.css'
})
export class SegonEx10 implements OnInit {

  texto: string = '';

  constructor(private servicio: Exercici10) {}

  ngOnInit(): void {
    this.texto = this.servicio.getTexto();
  }
}
