import { Component } from '@angular/core';
import { SegonEx11 } from '../segon-ex11/segon-ex11';

@Component({
  selector: 'app-primer-ex11',
  imports: [SegonEx11],
  templateUrl: './primer-ex11.html',
  styleUrl: './primer-ex11.css'
})
export class PrimerEx11 {

  texto: string = 'Texto enviado desde el primer componente con @Input!';

}
