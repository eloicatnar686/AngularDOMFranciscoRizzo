import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-segon-ex11',
  imports: [],
  templateUrl: './segon-ex11.html',
  styleUrl: './segon-ex11.css'
})
export class SegonEx11 {

  @Input() texto: string = '';

}
