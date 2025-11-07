import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-home',
  standalone: false,
  templateUrl: './home.html',
  styleUrl: './home.css'
})
export class Home implements OnInit {
  
  // Données pour le carousel hero
  heroSlides = [
    {
      id: 1,
      image: 'assets/images/1.jpg',
      title: 'Nouvelle Collection Été',
      subtitle: 'Découvrez nos fragrances rafraîchissantes',
      description: 'Des senteurs uniques pour illuminer votre été',
      buttonText: 'Découvrir',
      category: 'nouveautes'
    },
    {
      id: 2,
      image: 'assets/images/2.jpg',
      title: 'Parfums de Luxe',
      subtitle: 'L élégance à l état pur',
      description: 'Des compositions exclusives pour les connaisseurs',
      buttonText: 'Explorer',
      category: 'luxe'
    },
    {
      id: 3,
      image: 'assets/images/3.jpg',
      title: 'Offres Spéciales',
      subtitle: 'Jusqu à -30% sur les best-sellers',
      description: 'Profitez de nos promotions exceptionnelles',
      buttonText: 'Acheter',
      category: 'promotions'
    }
  ];

  currentSlideIndex = 0;
  autoSlideInterval: any;

  // Parfums populaires
  featuredPerfumes = [
    {
      id: 1,
      name: 'Santal Noble',
      brand: 'Maison Francis',
      price: 89.99,
      originalPrice: 119.99,
      image: 'assets/images/goodgirl.jpg',
      category: 'homme',
      rating: 4.8,
      isNew: true
    },
    {
      id: 2,
      name: 'Rose Velvet',
      brand: 'Chloé',
      price: 75.50,
      originalPrice: 95.50,
      image: 'assets/images/black-opium.jpg',
      category: 'femme',
      rating: 4.6,
      isNew: false
    },
    {
      id: 3,
      name: 'Oud Wood',
      brand: 'Tom Ford',
      price: 210.00,
      originalPrice: 250.00,
      image: 'assets/images/amiratArab.jpg',
      category: 'unisex',
      rating: 4.9,
      isNew: true
    },
    {
      id: 4,
      name: 'Light Blue',
      brand: 'Dolce & Gabbana',
      price: 65.00,
      originalPrice: 85.00,
      image: 'assets/images/si.jpg',
      category: 'femme',
      rating: 4.5,
      isNew: false
    }
  ];

  ngOnInit() {
    this.startAutoSlide();
  }

  // Navigation du carousel
  nextSlide() {
    this.currentSlideIndex = (this.currentSlideIndex + 1) % this.heroSlides.length;
  }

  prevSlide() {
    this.currentSlideIndex = this.currentSlideIndex === 0 ? 
      this.heroSlides.length - 1 : this.currentSlideIndex - 1;
  }

  goToSlide(index: number) {
    this.currentSlideIndex = index;
  }

  startAutoSlide() {
    this.autoSlideInterval = setInterval(() => {
      this.nextSlide();
    }, 5000);
  }

  stopAutoSlide() {
    if (this.autoSlideInterval) {
      clearInterval(this.autoSlideInterval);
    }
  }

  // Navigation
  navigateToCategory(category: string) {
    console.log('Navigation vers:', category);
    // Implémentez la navigation vers la catégorie
  }

  viewProduct(productId: number) {
    console.log('Voir produit:', productId);
    // Implémentez la navigation vers le détail du produit
  }

  addToCart(productId: number) {
    console.log('Ajouter au panier:', productId);
    // Implémentez l'ajout au panier
  }

  // Gestion des favoris
  toggleFavorite(productId: number) {
    console.log('Toggle favori:', productId);
    // Implémentez la gestion des favoris
  }
}