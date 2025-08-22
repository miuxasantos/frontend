import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Toolbar } from './componentes/toolbar/toolbar';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Toolbar],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss'
})
export class AppComponent {
  title = 'frontend';
}
