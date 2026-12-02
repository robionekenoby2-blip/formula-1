import { Component } from '@angular/core';
import { ListaPiloti } from './pages/lista-piloti/lista-piloti';

@Component({
  imports: [ListaPiloti],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {}