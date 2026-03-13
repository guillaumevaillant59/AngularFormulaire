import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { RegisterPage } from "./components/register-page/register-page";

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, RegisterPage],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  
}
