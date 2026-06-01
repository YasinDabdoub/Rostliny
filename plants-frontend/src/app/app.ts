import { Component } from '@angular/core';
import { PlantListComponent } from './plant-list/plant-list.component';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [PlantListComponent, RouterOutlet],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  title = 'plants-frontend';
}
