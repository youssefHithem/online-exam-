import { Component } from '@angular/core';
import { RouterOutlet } from "@angular/router";
import { SideleftComponent } from "../sideleft/sideleft.component";

@Component({
  selector: 'app-main-layout',
  imports: [RouterOutlet, SideleftComponent],
  templateUrl: './main-layout.component.html',
  styleUrl: './main-layout.component.css'
})
export class MainLayoutComponent {

}
