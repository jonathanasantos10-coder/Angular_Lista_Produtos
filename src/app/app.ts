import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { LisaProdutos } from './lisa-produtos/lisa-produtos';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, LisaProdutos],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('listaProdutos');
}
