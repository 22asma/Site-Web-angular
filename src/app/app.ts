import { Component } from '@angular/core';
import { NavigationEnd, Router } from '@angular/router';
import { filter } from 'rxjs';

@Component({
  selector: 'app-root',
  templateUrl: './app.html',
  standalone: false,
  styleUrl: './app.css'
})
export class App {
  protected title = 'projet';

   isHomePage = false;

  constructor(private router: Router) {
    // On écoute les changements de route
    this.router.events
      .pipe(filter(event => event instanceof NavigationEnd))
      .subscribe((event: NavigationEnd) => {
        // Vérifie si la route actuelle est la page d'accueil
        this.isHomePage = event.url === '/' || event.url === '/accueil';
      });
  }
}
