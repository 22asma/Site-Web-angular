import { Component, OnInit } from '@angular/core';

interface Product {
  id: number;
  name: string;
  price: number;
  image: string;
  category: string;
  brand: string;
  volume: string;
  stock: string;
  isNew: boolean;
  quantity: number;
}

@Component({
  selector: 'app-deodorant',
  standalone: false,
  templateUrl: './deodorant.html',
  styleUrl: './deodorant.css'
})
export class Deodorant implements OnInit {
  // Titre de la page
  pageTitle: string = 'Déodorants';
  
  // Tous les produits déodorants
  allProducts: Product[] = [
    {
      id: 1,
      name: 'C\'Fresh - Déodorant Spray 200ml - Escapade Exotique',
      price: 5620,
      image: 'assets/images/deodorant-homme/1.jpg',
      category: 'Déodorant Femme',
      brand: 'C\'Fresh',
      volume: '200ml',
      stock: 'En stock',
      isNew: false,
      quantity: 1
    },
    {
      id: 2,
      name: 'Epic Adventure 150ml',
      price: 5250,
      image: 'assets/images/deodorant-homme/2.jpg',
      category: 'Déodorant Homme',
      brand: 'Nivea',
      volume: '150ml',
      stock: 'En stock',
      isNew: false,
      quantity: 1
    },
    {
      id: 3,
      name: 'Rexona Déodorant Spray Men 150ml',
      price: 6890,
      image: 'assets/images/deodorant-homme/3.jpg',
      category: 'Déodorant Homme',
      brand: 'Rexona',
      volume: '150ml',
      stock: 'En stock',
      isNew: true,
      quantity: 1
    },
    {
      id: 4,
      name: 'Nivea Fresh Pure Déodorant Femme 150ml',
      price: 7200,
      image: 'assets/images/deodorant-homme/4.jpg',
      category: 'Déodorant Femme',
      brand: 'Nivea',
      volume: '150ml',
      stock: 'Disponible',
      isNew: false,
      quantity: 1
    },
    {
      id: 5,
      name: 'Rexona Motion Sense Déodorant 150ml',
      price: 6500,
      image: 'assets/images/deodorant-homme/5.jpg',
      category: 'Déodorant Homme',
      brand: 'Rexona',
      volume: '150ml',
      stock: 'En stock',
      isNew: true,
      quantity: 1
    },
    {
      id: 6,
      name: 'Nivea Black & White Déodorant Roll-On 50ml',
      price: 5800,
      image: 'assets/images/deodorant-homme/6.jpg',
      category: 'Déodorant Femme',
      brand: 'Nivea',
      volume: '50ml',
      stock: 'En stock',
      isNew: false,
      quantity: 1
    },
    {
      id: 7,
      name: 'Axe Dark Temptation Déodorant 150ml',
      price: 6200,
      image: 'assets/images/deodorant-homme/7.jpg',
      category: 'Déodorant Homme',
      brand: 'Axe',
      volume: '150ml',
      stock: 'Disponible',
      isNew: false,
      quantity: 1
    },
    {
      id: 8,
      name: 'Dove Original Déodorant Spray 150ml',
      price: 7500,
      image: 'assets/images/deodorant-homme/8.jpg',
      category: 'Déodorant Femme',
      brand: 'Dove',
      volume: '150ml',
      stock: 'En stock',
      isNew: true,
      quantity: 1
    }
  ];

  // Produits filtrés
  filteredProducts: Product[] = [];
  
  // Produits paginés
  paginatedProducts: Product[] = [];
  
  // Pagination
  currentPage: number = 1;
  itemsPerPage: number = 8;
  totalPages: number = 1;
  pages: number[] = [];

  // Filtres actifs
  activeFilters: any = {
    categories: [],
    disponibilite: [],
    selections: [],
    marques: [],
    volumes: [],
    prix: { min: 1000, max: 268000 }
  };

  ngOnInit() {
    // Filtrer uniquement les déodorants au démarrage
    this.applyFilters();
  }

  // Gérer les changements de filtres depuis la navbar
  onFiltersChanged(filters: any) {
    this.activeFilters = filters;
    this.currentPage = 1;
    this.applyFilters();
  }

  // Appliquer les filtres
  private applyFilters() {
    this.filteredProducts = this.allProducts.filter(product => {
      // Filtre catégorie
      if (this.activeFilters.categories.length > 0) {
        const categoryMatch = this.activeFilters.categories.some(
          (cat: any) => cat.name === product.category
        );
        if (!categoryMatch) return false;
      }

      // Filtre marque
      if (this.activeFilters.marques.length > 0) {
        const brandMatch = this.activeFilters.marques.some(
          (marque: any) => marque.name === product.brand
        );
        if (!brandMatch) return false;
      }

      // Filtre volume
      if (this.activeFilters.volumes.length > 0) {
        const volumeMatch = this.activeFilters.volumes.some(
          (vol: any) => vol.name === product.volume
        );
        if (!volumeMatch) return false;
      }

      // Filtre disponibilité
      if (this.activeFilters.disponibilite.length > 0) {
        const stockMatch = this.activeFilters.disponibilite.some(
          (disp: any) => disp.name === product.stock
        );
        if (!stockMatch) return false;
      }

      // Filtre nouveau produit
      if (this.activeFilters.selections.length > 0) {
        const isNewMatch = this.activeFilters.selections.some(
          (sel: any) => sel.name === 'Nouveau produit' && product.isNew
        );
        if (!isNewMatch) return false;
      }

      // Filtre prix
      if (product.price < this.activeFilters.prix.min || 
          product.price > this.activeFilters.prix.max) {
        return false;
      }

      return true;
    });

    this.updatePagination();
  }

  // Mettre à jour la pagination
  private updatePagination() {
    this.totalPages = Math.ceil(this.filteredProducts.length / this.itemsPerPage);
    this.pages = Array.from({ length: this.totalPages }, (_, i) => i + 1);
    this.updatePaginatedProducts();
  }

  // Mettre à jour les produits paginés
  private updatePaginatedProducts() {
    const startIndex = (this.currentPage - 1) * this.itemsPerPage;
    const endIndex = startIndex + this.itemsPerPage;
    this.paginatedProducts = this.filteredProducts.slice(startIndex, endIndex);
  }

  // Changer de page
  goToPage(page: number) {
    if (page >= 1 && page <= this.totalPages) {
      this.currentPage = page;
      this.updatePaginatedProducts();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }

  // Formater le prix
  formatPrice(price: number): string {
    return price.toLocaleString('fr-TN') + ' TND';
  }

  // Incrémenter la quantité
  incrementQuantity(product: Product) {
    product.quantity++;
  }

  // Décrémenter la quantité
  decrementQuantity(product: Product) {
    if (product.quantity > 1) {
      product.quantity--;
    }
  }

  // Ajouter au panier
  addToCart(product: Product) {
    console.log('Ajout au panier:', product.name, 'Quantité:', product.quantity);
    // TODO: Implémenter la logique d'ajout au panier
    alert(`${product.name} ajouté au panier (Quantité: ${product.quantity})`);
  }

  // Obtenir les pages visibles pour la pagination
  getVisiblePages(): (number | string)[] {
    const visible: (number | string)[] = [];
    const showEllipsis = this.totalPages > 7;

    if (!showEllipsis) {
      return this.pages;
    }

    // Toujours afficher la première page
    visible.push(1);

    if (this.currentPage <= 3) {
      visible.push(2, 3, 4, '...', this.totalPages);
    } else if (this.currentPage >= this.totalPages - 2) {
      visible.push('...', this.totalPages - 3, this.totalPages - 2, this.totalPages - 1, this.totalPages);
    } else {
      visible.push('...', this.currentPage - 1, this.currentPage, this.currentPage + 1, '...', this.totalPages);
    }

    return visible;
  }
}