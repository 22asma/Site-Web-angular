import { Component, OnInit } from '@angular/core';
import { Router, NavigationEnd } from '@angular/router';
import { filter } from 'rxjs/operators';

@Component({
  selector: 'app-homme',
  standalone: false,
  templateUrl: './homme.html',
  styleUrls: ['./homme.css']
})
export class Homme implements OnInit {
  currentSubcategory: string = 'Parfums Homme';
  
  // Mapping des routes vers les noms affichés
  private subcategoryNames: { [key: string]: string } = {
    'eau-de-toilette': 'Eau de Toilette',
    'extrait-parfum': 'Extrait de Parfum', 
    'deodorant': 'Déodorant'
  };

  constructor(private router: Router) {
    this.router.events
      .pipe(filter(event => event instanceof NavigationEnd))
      .subscribe((event: NavigationEnd) => {
        this.updateSubcategoryTitle(event.urlAfterRedirects);
      });
  }

  ngOnInit() {
    // Initialiser avec l'URL actuelle
    this.updateSubcategoryTitle(this.router.url);
  }

  private updateSubcategoryTitle(url: string) {
    const segments = url.split('/');
    const lastSegment = segments[segments.length - 1];
    
    if (this.subcategoryNames[lastSegment]) {
      this.currentSubcategory = `Parfums Homme / ${this.subcategoryNames[lastSegment]}`;
    } else {
      this.currentSubcategory = 'Parfums Homme';
    }
  }
}