import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';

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
}

@Component({
  selector: 'app-products-page-component',
  standalone: false,
  templateUrl: './products-page-component.html',
  styleUrl: './products-page-component.css'
})
export class ProductsPageComponent implements OnInit {
  // Titre de la page (sera modifié selon la route)
  pageTitle: string = 'Tous les Produits';
  
  // Tous les produits
  allProducts: Product[] = [
    {
      id: 1,
      name: 'Eau De Toilette Pour Homme 100ml',
      price: 164500,
      image: 'assets/products/product1.jpg',
      category: 'Eau de Toilette Homme',
      brand: 'Parfums SAPHIR',
      volume: '100 ml',
      stock: 'En stock',
      isNew: false
    },
    {
      id: 2,
      name: 'Perfumes Privé Brume Corporelle Parfumé',
      price: 14890,
      image: 'assets/products/product2.jpg',
      category: 'Brume Cheveux Corps',
      brand: 'Sence Beauty',
      volume: '50ml',
      stock: 'En stock',
      isNew: true
    },
    {
      id: 3,
      name: '50ml Pour Homme',
      price: 39000,
      image: 'assets/products/product3.jpg',
      category: 'Eau de Parfum Homme',
      brand: 'Mirada',
      volume: '50ml',
      stock: 'Disponible',
      isNew: false
    },
    {
      id: 4,
      name: 'Epic Adventure 150ml',
      price: 5250,
      image: 'assets/products/product4.jpg',
      category: 'Déodorant Homme',
      brand: 'Nivea',
      volume: '30 ml',
      stock: 'En stock',
      isNew: false
    },
    {
      id: 5,
      name: 'Aventus Creed - Extrait De Parfum Pour Homme',
      price: 10000,
      image: 'assets/products/product5.jpg',
      category: 'Eau de Parfum Homme',
      brand: 'NUXE',
      volume: '100 ml',
      stock: 'En stock',
      isNew: false
    },
    {
      id: 6,
      name: 'Ameerat Al Arab Asdaaf - Extrait De Parfum Pour Femme',
      price: 10000,
      image: 'assets/products/product6.jpg',
      category: 'Eau de Parfum Femme',
      brand: 'Parfums SAPHIR',
      volume: '100 ml',
      stock: 'En stock',
      isNew: false
    },
    {
      id: 7,
      name: 'Dream Parfum - Simply Wild - Coffret Eau De Toilette 100ml + Body Spray 200ml',
      price: 45000,
      image: 'assets/products/product7.jpg',
      category: 'Coffrets Homme',
      brand: 'Souplesse',
      volume: '100 ml',
      stock: 'Disponible',
      isNew: true
    },
    {
      id: 8,
      name: 'Lella Belle Eau De Parfum 90ml',
      price: 33250,
      image: 'assets/products/product8.jpg',
      category: 'Eau de Parfum Femme',
      brand: 'Sence Beauty',
      volume: '50ml',
      stock: 'En stock',
      isNew: false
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

  constructor(private route: ActivatedRoute) {}

  ngOnInit() {
    // Écouter les changements de route
    this.route.params.subscribe(params => {
      this.loadProductsForRoute(params);
    });

    // Initialiser l'affichage
    this.applyFilters();
  }

  // Charger les produits selon la route
  private loadProductsForRoute(params: any) {
    const category = params['category'];
    const subcategory = params['subcategory'];

    if (subcategory) {
      this.pageTitle = this.formatTitle(subcategory);
    } else if (category) {
      this.pageTitle = this.formatTitle(category);
    } else {
      this.pageTitle = 'Tous les Produits';
    }

    // Réinitialiser les filtres
    this.currentPage = 1;
    this.applyFilters();
  }

  // Formater le titre
  private formatTitle(str: string): string {
    return str.replace(/-/g, ' ')
      .split(' ')
      .map(word => word.charAt(0).toUpperCase() + word.slice(1))
      .join(' ');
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
    // Logique pour incrémenter
    console.log('Increment quantity for:', product.name);
  }

  // Décrémenter la quantité
  decrementQuantity(product: Product) {
    // Logique pour décrémenter
    console.log('Decrement quantity for:', product.name);
  }

  // Ajouter au panier
  addToCart(product: Product) {
    console.log('Add to cart:', product.name);
    // Implémenter la logique d'ajout au panier
  }

  // Découvrir le produit
  discoverProduct(product: Product) {
    console.log('Discover product:', product.name);
    // Implémenter la logique de découverte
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