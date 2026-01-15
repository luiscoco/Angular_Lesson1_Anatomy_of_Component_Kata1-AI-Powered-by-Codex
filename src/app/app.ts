import { Component } from '@angular/core';
import { FullComponent } from './full-component';

@Component({
  selector: 'app-root',
  imports: [FullComponent],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  title = 'Kata 1 - The Irreducible Component';
}
