import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';

import { SideleftComponent } from "./layout/sideleft/sideleft.component";


@Component({
  selector: 'app-root',
  imports: [RouterOutlet, SideleftComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  title = 'online-exam';
  
}
