import { Component, OnInit } from '@angular/core';
import { Router, NavigationEnd } from '@angular/router';
import { filter } from 'rxjs/operators';

@Component({
  selector: 'app-header',
  standalone: false,
  templateUrl: './header.html',
  styleUrl: './header.css'
})
export class Header implements OnInit {
  searchQuery: string = '';
  isMenuOpen: boolean = false;
  cartItemCount: number = 0;
  favoriteCount: number = 2;
  isLoggedIn: boolean = false;
  activeSubmenu: string | null = null;
  currentRoute: string = '';
  isConnexionModalOpen: boolean = false; // Nouvelle variable

  constructor(private router: Router) { }

  ngOnInit() {
    // Surveiller les changements de route
    this.router.events
      .pipe(
        filter(event => event instanceof NavigationEnd)
      )
      .subscribe((event: any) => {
        this.currentRoute = event.urlAfterRedirects || event.url;
        console.log('Route actuelle:', this.currentRoute);
      });
  }

  // Vérifier si un lien est actif
  isLinkActive(route: string): boolean {
    if (route === 'accueil') {
      return this.currentRoute === '/' || this.currentRoute === '/accueil';
    }
    return this.currentRoute.includes(route);
  }

  onSearch(): void {
    if (this.searchQuery.trim()) {
      console.log('Recherche:', this.searchQuery);
    }
  }

  onSearchInput(event: any): void {
    this.searchQuery = event.target.value;
  }

  toggleMenu(): void {
    this.isMenuOpen = !this.isMenuOpen;
    if (!this.isMenuOpen) {
      this.activeSubmenu = null;
    }
  }

  navigateTo(section: string, subcategory?: string): void {
    console.log('Navigation vers:', section, subcategory ? `- ${subcategory}` : '');

    let route: string[] = [];

    switch (section) {
      case 'accueil':
        route = ['/'];
        break;

      case 'parfums-homme':
        route = subcategory ? ['/homme', subcategory] : ['/homme'];
        break;

      case 'parfums-femme':
        route = subcategory ? ['/femme', subcategory] : ['/femme'];
        break;

      case 'unisex':
        route = ['/unisex'];
        break;

      case 'nouveautes':
        route = ['/nouveautes'];
        break;

      case 'marques':
        route = ['/marques'];
        break;

      case 'offres':
        route = ['/offres-speciales'];
        break;

      default:
        route = ['/'];
    }

    this.router.navigate(route);
    this.isMenuOpen = false;
    this.activeSubmenu = null;
  }

  toggleSubmenu(submenu: string): void {
    if (this.activeSubmenu === submenu) {
      this.activeSubmenu = null;
    } else {
      this.activeSubmenu = submenu;
    }
  }

  openCart(): void {
    this.router.navigate(['/panier']);
  }

  openFavorites(): void {
    console.log('Ouvrir les favoris');
  }

  // Nouvelle méthode pour ouvrir le modal de connexion
  openConnexionModal(): void {
    this.isConnexionModalOpen = true;
  }

  // Nouvelle méthode pour fermer le modal de connexion
  closeConnexionModal(): void {
    this.isConnexionModalOpen = false;
  }

  onSubmenuMouseEnter(submenu: string): void {
    this.activeSubmenu = submenu;
  }

  onSubmenuMouseLeave(): void {
    this.activeSubmenu = null;
  }
}