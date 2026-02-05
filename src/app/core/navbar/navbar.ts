import { Component, inject } from '@angular/core';
import { ThemeService } from '../../shared/services/theme-service';

@Component({
  selector: 'app-navbar',
  imports: [],
  templateUrl: './navbar.html',
  styleUrl: './navbar.css',
})
export class Navbar {
private themeService = inject(ThemeService);

  toggle(): void {
    this.themeService.toggleTheme();
  }
}
