import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Navbar } from "./core/navbar/navbar";
import { Mainpage } from "./feature/mainpage/component/mainpage/mainpage";

@Component({
  selector: 'app-root',
  imports: [ Navbar, Mainpage],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('weatherSite');
}
