
import { Component, signal } from '@angular/core';
import { RouterOutlet, RouterLink, RouterLinkActive } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, RouterLink, RouterLinkActive, CommonModule],
  templateUrl: './app.component.html',
  styles: [`
    .nav-overlay {
      position: fixed;
      bottom: 20px;
      right: 20px;
      z-index: 9999;
    }
    .nav-menu {
      max-height: 400px;
      overflow-y: auto;
    }
  `]
})
export class AppComponent {
  menuOpen = signal(false);

  toggleMenu() {
    this.menuOpen.update(v => !v);
  }
}
