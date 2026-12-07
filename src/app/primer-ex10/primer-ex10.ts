import { Component, OnInit } from '@angular/core';
import { Exercici10 } from '../exercici10';

@Component({
  selector: 'app-primer-ex10',
  imports: [],
  templateUrl: './primer-ex10.html',
  styleUrl: './primer-ex10.css'
})
export class PrimerEx10 implements OnInit {

  texto: string = 'Texto enviado desde el primer componente!';

  constructor(private servicio: Exercici10) {}

  ngOnInit(): void {
    this.servicio.setTexto(this.texto);
  }
}
