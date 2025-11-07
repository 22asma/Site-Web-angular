import { Component, Output, EventEmitter, HostListener } from '@angular/core';

@Component({
  selector: 'app-navbar',
  standalone: false,
  templateUrl: './navbar.html',
  styleUrl: './navbar.css'
})
export class Navbar {
  @Output() filtersChanged = new EventEmitter<any>();

  // Données pour les filtres
  categories = [
    { name: 'Brume Cheveux Corps', count: 71, checked: false },
    { name: 'Coffrets Femme', count: 30, checked: false },
    { name: 'Coffrets Homme', count: 17, checked: false },
    { name: 'Déodorant Femme', count: 51, checked: false },
    { name: 'Déodorant Homme', count: 38, checked: false },
    { name: 'Eau de Parfum Femme', count: 107, checked: false },
    { name: 'Eau de Parfum Homme', count: 38, checked: false },
    { name: 'Eau de Toilette Femme', count: 12, checked: false }
  ];

  disponibilite = [
    { name: 'En stock', count: 594, checked: false },
    { name: 'Disponible', count: 635, checked: false },
    { name: 'Non disponible', count: 14, checked: false }
  ];

  selections = [
    { name: 'Nouveau produit', count: 31, checked: false }
  ];

  marques = [
    { name: 'Mirada', count: 5, checked: false },
    { name: 'Nivea', count: 7, checked: false },
    { name: 'NUXE', count: 2, checked: false },
    { name: 'Parfums SAPHIR', count: 22, checked: false },
    { name: 'QUEEN LIFE', count: 1, checked: false },
    { name: 'Rexona', count: 7, checked: false },
    { name: 'Sence Beauty', count: 9, checked: false },
    { name: 'Souplesse', count: 7, checked: false }
  ];

  volumes = [
    { name: '30 ml', count: 207, checked: false },
    { name: '50ml', count: 269, checked: false },
    { name: '100 ml', count: 269, checked: false }
  ];

  minPrice: number = 1000;
  maxPrice: number = 268000;
  selectedMinPrice: number = 1000;
  selectedMaxPrice: number = 268000;

  // Méthodes pour gérer les changements de filtres
  onCategoryChange(category: any) {
    category.checked = !category.checked;
    this.emitFilters();
  }

  onDisponibiliteChange(item: any) {
    item.checked = !item.checked;
    this.emitFilters();
  }

  onSelectionChange(item: any) {
    item.checked = !item.checked;
    this.emitFilters();
  }

  onMarqueChange(marque: any) {
    marque.checked = !marque.checked;
    this.emitFilters();
  }

  onVolumeChange(volume: any) {
    volume.checked = !volume.checked;
    this.emitFilters();
  }

  onPriceChange() {
    this.emitFilters();
  }

  // Émettre les filtres sélectionnés
  private emitFilters() {
    const filters = {
      categories: this.categories.filter(cat => cat.checked),
      disponibilite: this.disponibilite.filter(disp => disp.checked),
      selections: this.selections.filter(sel => sel.checked),
      marques: this.marques.filter(marque => marque.checked),
      volumes: this.volumes.filter(vol => vol.checked),
      prix: {
        min: this.selectedMinPrice,
        max: this.selectedMaxPrice
      }
    };

    this.filtersChanged.emit(filters);
  }

  // Réinitialiser tous les filtres
  resetFilters() {
    this.categories.forEach(cat => cat.checked = false);
    this.disponibilite.forEach(disp => disp.checked = false);
    this.selections.forEach(sel => sel.checked = false);
    this.marques.forEach(marque => marque.checked = false);
    this.volumes.forEach(vol => vol.checked = false);
    this.selectedMinPrice = this.minPrice;
    this.selectedMaxPrice = this.maxPrice;
    this.emitFilters();
  }

  // Formater le prix pour l'affichage
  formatPrice(price: number): string {
    return price.toLocaleString('fr-TN') + ' TND';
  }

  // Méthode pour ouvrir/fermer les sections INDÉPENDAMMENT
  toggleSection(sectionId: string) {
    const section = document.getElementById(sectionId);
    if (section) {
      // Toggle uniquement cette section sans affecter les autres
      section.classList.toggle('active');
      
      // Trouver le header correspondant et toggle sa classe active aussi
      const header = section.previousElementSibling as HTMLElement;
      if (header) {
        header.classList.toggle('active');
      }
    }
  }

  @HostListener('window:resize', ['$event'])
  onResize(event: any) {
    this.adjustNavbarHeight();
  }

  ngOnInit() {
    this.adjustNavbarHeight();
    
    // Ouvrir toutes les sections après un court délai
    setTimeout(() => {
      this.openAllSections();
    }, 100);
  }

  // Ajuster la hauteur de la navbar
  private adjustNavbarHeight() {
    const navbar = document.querySelector('.navbar-filters') as HTMLElement;
    if (navbar) {
      const headerHeight = 100; // Ajustez selon la hauteur de votre header
      const viewportHeight = window.innerHeight;
      navbar.style.maxHeight = `${viewportHeight - headerHeight - 50}px`;
    }
  }

  // Ouvrir toutes les sections au démarrage
  private openAllSections() {
    const sections = ['categories', 'disponibilite', 'selections', 'marques', 'prix', 'volumes'];
    sections.forEach(section => {
      const element = document.getElementById(section);
      if (element && !element.classList.contains('active')) {
        element.classList.add('active');
        const header = element.previousElementSibling as HTMLElement;
        if (header) {
          header.classList.add('active');
        }
      }
    });
  }
}